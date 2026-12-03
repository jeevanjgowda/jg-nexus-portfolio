export interface SiteConfig {
  brandMark: string;
  brandSubtitle: string;
  fullName: string;
  location: string;
  focus: string;
  status: string;
  githubUrl: string;
  linkedinUrl: string;
  /**
   * Configure a verified direct email address here when ready to publish it.
   * Keep empty string when no public address is configured so no unverified placeholder is exposed.
   */
  contactEmail: string;
}

export const SITE_CONFIG: SiteConfig = {
  brandMark: 'JG / NEXUS',
  brandSubtitle: 'The Architecture of Intelligence',
  fullName: 'Jeevan J Gowda',
  location: 'Bengaluru, Karnataka, India',
  focus: 'AI / ML',
  status: 'Learning & Building',
  githubUrl: 'https://github.com/jeevanjgowda',
  linkedinUrl: 'https://www.linkedin.com/in/jeevan-j-gowda-267360383',
  contactEmail: '',
};
