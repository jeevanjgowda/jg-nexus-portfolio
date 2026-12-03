import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Info, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | {
      status: 'success';
      delivered: boolean;
      referenceId: string;
      message: string;
    }
  | { status: 'error'; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<FormState>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const validate = (): boolean => {
    const errs: Partial<FormState> = {};
    if (form.name.trim().length < 2) errs.name = 'Enter your name (at least 2 characters).';
    if (!EMAIL_RE.test(form.email.trim())) errs.email = 'Enter a valid email address.';
    if (form.subject.trim().length < 3) errs.subject = 'Enter a clear subject.';
    if (form.message.trim().length < 10)
      errs.message = 'Enter a message (at least 10 characters).';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        referenceId?: string;
        note?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitState({
          status: 'error',
          message: data.error || 'Submission could not be completed. Please try again.',
        });
        return;
      }

      setSubmitState({
        status: 'success',
        delivered: Boolean(data.delivered),
        referenceId: data.referenceId || 'REF',
        message: data.delivered
          ? 'Your message has been delivered via the configured mail relay.'
          : data.note ||
            'Message validated on the server. Direct inbox relay is not configured on this preview instance; please connect via LinkedIn or GitHub.',
      });

      if (data.delivered) {
        setForm({ name: '', email: '', subject: '', message: '' });
      }
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Network error reaching the server. Please connect via GitHub or LinkedIn.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#B8C1CC]/10 bg-[#080A0E] py-24 text-[#F4F6F8] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Direct Engineering Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[#69DFFF]">
              Contact &amp; Collaboration
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#F4F6F8] sm:text-5xl">
              Let&apos;s Engineer Something Meaningful.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#B8C1CC]">
              Open to technical collaboration, innovative ideas, meaningful projects, and
              opportunities to grow as an engineer.
            </p>

            <div className="mt-10 space-y-5 border-t border-[#B8C1CC]/12 pt-8">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#69DFFF]" />
                <div>
                  <div className="font-mono-tabular text-xs text-[#858F9C]">Location</div>
                  <div className="mt-0.5 text-sm font-medium text-[#F4F6F8]">
                    {SITE_CONFIG.location}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Github className="mt-1 h-4 w-4 shrink-0 text-[#69DFFF]" />
                <div className="min-w-0">
                  <div className="font-mono-tabular text-xs text-[#858F9C]">GitHub</div>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex min-h-[44px] sm:min-h-0 items-center gap-1 break-all sm:break-normal text-sm font-medium text-[#F4F6F8] hover:text-[#69DFFF]"
                  >
                    <span>github.com/jeevanjgowda</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Linkedin className="mt-1 h-4 w-4 shrink-0 text-[#69DFFF]" />
                <div className="min-w-0">
                  <div className="font-mono-tabular text-xs text-[#858F9C]">LinkedIn</div>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex min-h-[44px] sm:min-h-0 items-center gap-1 break-all sm:break-normal text-sm font-medium text-[#F4F6F8] hover:text-[#69DFFF]"
                  >
                    <span>linkedin.com/in/jeevan-j-gowda-267360383</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              {SITE_CONFIG.contactEmail ? (
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A65B]" />
                  <div>
                    <div className="font-mono-tabular text-xs text-[#858F9C]">Direct Email</div>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="mt-0.5 block text-sm font-medium text-[#F4F6F8] hover:text-[#69DFFF]"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#858F9C]" />
                  <div>
                    <div className="font-mono-tabular text-xs text-[#858F9C]">Direct Email</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#858F9C]">
                      Configurable via <code className="text-[#B8C1CC]">siteConfig.ts</code>. Use
                      LinkedIn, GitHub, or the form to initiate contact.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column — Validated Contact Form */}
          <div className="rounded-lg border border-[#B8C1CC]/14 bg-[#101318] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tabular text-xs font-medium text-[#B8C1CC]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-md border border-[#B8C1CC]/16 bg-[#080A0E] px-3.5 py-2.5 text-sm text-[#F4F6F8] placeholder:text-[#858F9C]/60 focus:border-[#387BFF] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-[#D9A65B]">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tabular text-xs font-medium text-[#B8C1CC]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="mt-2 w-full rounded-md border border-[#B8C1CC]/16 bg-[#080A0E] px-3.5 py-2.5 text-sm text-[#F4F6F8] placeholder:text-[#858F9C]/60 focus:border-[#387BFF] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-[#D9A65B]">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tabular text-xs font-medium text-[#B8C1CC]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project collaboration, internship, or engineering inquiry"
                  className="mt-2 w-full rounded-md border border-[#B8C1CC]/16 bg-[#080A0E] px-3.5 py-2.5 text-sm text-[#F4F6F8] placeholder:text-[#858F9C]/60 focus:border-[#387BFF] focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-[#D9A65B]">{fieldErrors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tabular text-xs font-medium text-[#B8C1CC]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share context on what you're building or exploring..."
                  className="mt-2 w-full rounded-md border border-[#B8C1CC]/16 bg-[#080A0E] px-3.5 py-2.5 text-sm text-[#F4F6F8] placeholder:text-[#858F9C]/60 focus:border-[#387BFF] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-[#D9A65B]">{fieldErrors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#387BFF] px-6 py-2.5 text-sm font-semibold text-[#F4F6F8] transition-colors hover:bg-[#2968E6] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
              </div>

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className={`rounded-md border p-4 text-xs leading-relaxed ${
                    submitState.delivered
                      ? 'border-[#387BFF]/40 bg-[#387BFF]/10 text-[#F4F6F8]'
                      : 'border-[#D9A65B]/40 bg-[#D9A65B]/10 text-[#F4F6F8]'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono-tabular font-semibold">
                    {submitState.delivered ? (
                      <CheckCircle2 className="h-4 w-4 text-[#69DFFF]" />
                    ) : (
                      <Info className="h-4 w-4 text-[#D9A65B]" />
                    )}
                    <span>
                      {submitState.delivered
                        ? `Delivered · ${submitState.referenceId}`
                        : `Validated (${submitState.referenceId}) · No Mail Relay Active`}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[#B8C1CC]">{submitState.message}</p>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="rounded-md border border-[#D9A65B]/50 bg-[#D9A65B]/10 p-4 text-xs text-[#F4F6F8]"
                >
                  {submitState.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
