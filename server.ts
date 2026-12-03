import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 5;
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (entry.count >= maxRequests) {
    return true;
  }

  entry.count += 1;
  return false;
}

function isSafeHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const hasResend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
    const hasWebhook = Boolean(
      process.env.CONTACT_WEBHOOK_URL && isSafeHttpsUrl(process.env.CONTACT_WEBHOOK_URL),
    );
    res.json({
      ok: true,
      relayConfigured: hasResend || hasWebhook,
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please wait a minute before trying again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ ok: false, error: 'Name must be between 2 and 100 characters.' });
      return;
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (subject.length < 3 || subject.length > 160) {
      res.status(400).json({ ok: false, error: 'Subject must be between 3 and 160 characters.' });
      return;
    }
    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({
        ok: false,
        error: 'Message must be between 10 and 3000 characters.',
      });
      return;
    }

    const submission: ContactSubmission = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      name,
      email,
      subject,
      message,
      submittedAt: new Date().toISOString(),
    };

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    if (resendKey && toEmail && EMAIL_RE.test(toEmail)) {
      try {
        const relayResp = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'JG Nexus Portfolio <onboarding@resend.dev>',
            to: [toEmail],
            reply_to: email,
            subject: `[JG / NEXUS] ${subject}`,
            text: `From: ${name} <${email}>\nSubmitted: ${submission.submittedAt}\n\n${message}`,
          }),
        });

        if (!relayResp.ok) {
          res.status(502).json({
            ok: false,
            delivered: false,
            error: 'External email relay declined the request. Please connect via GitHub or LinkedIn.',
          });
          return;
        }

        res.json({
          ok: true,
          delivered: true,
          deliveryMode: 'email-relay',
          referenceId: submission.id,
        });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          delivered: false,
          error: 'Could not reach the email relay service. Please try again later.',
        });
        return;
      }
    }

    if (webhookUrl && isSafeHttpsUrl(webhookUrl)) {
      try {
        const hookResp = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submission),
        });

        if (!hookResp.ok) {
          res.status(502).json({
            ok: false,
            delivered: false,
            error: 'Configured webhook endpoint returned an error.',
          });
          return;
        }

        res.json({
          ok: true,
          delivered: true,
          deliveryMode: 'webhook-relay',
          referenceId: submission.id,
        });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          delivered: false,
          error: 'Configured webhook endpoint could not be reached.',
        });
        return;
      }
    }

    // No external mail/webhook relay is configured in environment secrets.
    // Return an honest, explicit status rather than falsely claiming external delivery.
    res.status(200).json({
      ok: true,
      delivered: false,
      deliveryMode: 'validation-only',
      referenceId: submission.id,
      note: 'Form validated on server. External email delivery is not configured on this preview instance; please reach out directly via LinkedIn or GitHub, or configure RESEND_API_KEY / CONTACT_WEBHOOK_URL.',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JG / NEXUS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
