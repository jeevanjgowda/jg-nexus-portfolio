import { jsPDF } from 'jspdf';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  CAPABILITIES,
  EDUCATION_DATA,
  HACKATHON_EXPERIENCE,
  MAJOR_PROJECTS,
  RESUME_DATA,
} from '../data/portfolioData';

/**
 * Generates a clean, single-page, ATS-friendly A4 PDF with selectable vector text.
 * All fields stay synced automatically with portfolioData.ts and siteConfig.ts.
 */
export function downloadResumePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const marginLeft = 16;
  const pageWidth = 210;
  const contentWidth = pageWidth - marginLeft * 2;
  let y = 18;

  const addSectionHeader = (title: string) => {
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(56, 123, 255);
    doc.text(title.toUpperCase(), marginLeft, y);
    y += 1.5;
    doc.setDrawColor(210, 215, 222);
    doc.setLineWidth(0.3);
    doc.line(marginLeft, y, pageWidth - marginLeft, y);
    y += 4.5;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(8, 10, 14);
  doc.text(SITE_CONFIG.fullName, marginLeft, y);

  y += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(55, 65, 81);
  doc.text(
    'B.Tech — Artificial Intelligence & Machine Learning  |  Software Engineering & System Design',
    marginLeft,
    y,
  );

  y += 4.8;
  doc.setFontSize(8.5);
  const contactParts = [
    SITE_CONFIG.location,
    `GitHub: ${SITE_CONFIG.githubUrl}`,
    `LinkedIn: ${SITE_CONFIG.linkedinUrl}`,
  ];
  if (SITE_CONFIG.contactEmail) {
    contactParts.push(`Email: ${SITE_CONFIG.contactEmail}`);
  }
  const contactLines = doc.splitTextToSize(contactParts.join('  ·  '), contentWidth) as string[];
  doc.text(contactLines, marginLeft, y);
  y += contactLines.length * 4;

  // Professional Summary
  addSectionHeader('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(28, 34, 43);
  const summaryLines = doc.splitTextToSize(RESUME_DATA.summary, contentWidth) as string[];
  doc.text(summaryLines, marginLeft, y);
  y += summaryLines.length * 4.2;

  // Education
  addSectionHeader('Education');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(8, 10, 14);
  doc.text(
    `${EDUCATION_DATA.institution} — ${EDUCATION_DATA.degree} in ${EDUCATION_DATA.specialization}`,
    marginLeft,
    y,
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(85, 95, 110);
  doc.text(EDUCATION_DATA.period, pageWidth - marginLeft, y, { align: 'right' });

  y += 4.2;
  doc.setTextColor(55, 65, 81);
  doc.text(
    `${EDUCATION_DATA.location}  ·  Registration No: ${EDUCATION_DATA.registrationNumber}`,
    marginLeft,
    y,
  );
  y += 4.2;
  const courseLine = `Relevant Coursework: ${EDUCATION_DATA.coursework.join(', ')}`;
  const courseWrapped = doc.splitTextToSize(courseLine, contentWidth) as string[];
  doc.text(courseWrapped, marginLeft, y);
  y += courseWrapped.length * 4;

  // Hackathon Participation
  addSectionHeader('Hackathon Participation');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(8, 10, 14);
  doc.text(
    `${HACKATHON_EXPERIENCE.event} — Team ${HACKATHON_EXPERIENCE.team} (${HACKATHON_EXPERIENCE.problemStatementId})`,
    marginLeft,
    y,
  );
  y += 4.2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(28, 34, 43);
  const hackLines = doc.splitTextToSize(
    `${HACKATHON_EXPERIENCE.projectTitle}: ${HACKATHON_EXPERIENCE.summary}`,
    contentWidth,
  ) as string[];
  doc.text(hackLines, marginLeft, y);
  y += hackLines.length * 4;

  // Technical Skills
  addSectionHeader('Technical Skills');
  const groups = [
    {
      label: 'Programming',
      list: CAPABILITIES.filter((c) => c.category === 'programming').map((c) => c.name),
    },
    {
      label: 'Frameworks',
      list: CAPABILITIES.filter((c) => c.category === 'frameworks').map((c) => c.name),
    },
    {
      label: 'Data & Tools',
      list: CAPABILITIES.filter((c) => c.category === 'data-tools').map((c) => c.name),
    },
    {
      label: 'Core Domains',
      list: CAPABILITIES.filter((c) => c.category === 'core-domains').map((c) => c.name),
    },
  ];
  groups.forEach((grp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(8, 10, 14);
    const prefix = `${grp.label}: `;
    doc.text(prefix, marginLeft, y);
    const prefixWidth = doc.getTextWidth(prefix);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(28, 34, 43);
    const lineText = grp.list.join(', ');
    const wrapped = doc.splitTextToSize(lineText, contentWidth - prefixWidth) as string[];
    doc.text(wrapped, marginLeft + prefixWidth, y);
    y += wrapped.length * 4;
  });

  // Projects
  addSectionHeader('Selected Engineering Projects');
  MAJOR_PROJECTS.forEach((proj) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(8, 10, 14);
    doc.text(`${proj.title}  (${proj.technologies.join(' · ')})`, marginLeft, y);

    y += 3.8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(28, 34, 43);
    const descLines = doc.splitTextToSize(proj.description, contentWidth) as string[];
    doc.text(descLines, marginLeft, y);
    y += descLines.length * 3.8;

    doc.setFontSize(8);
    doc.setTextColor(56, 123, 255);
    doc.text(`Source: ${proj.githubUrl}`, marginLeft, y);
    y += 4.6;
  });

  // Certifications (only render verified entries if present)
  if (RESUME_DATA.certifications.length > 0) {
    addSectionHeader('Certifications');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(28, 34, 43);
    RESUME_DATA.certifications.forEach((cert) => {
      doc.text(`${cert.title} — ${cert.issuer} (${cert.year})`, marginLeft, y);
      y += 4.2;
    });
  }

  doc.save('Jeevan_J_Gowda_Resume.pdf');
}
