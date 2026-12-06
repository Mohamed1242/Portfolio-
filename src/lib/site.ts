export const site = {
  name: 'Mohamed Alaa Noureldin',
  shortName: 'Mohamed Alaa',
  firstName: 'Mohamed',
  middleName: 'Alaa',
  lastName: '',
  handle: 'Mohamed1242',
  brand: 'mohamedalaa.dev',
  role: 'Frontend Engineer',
  specialization: 'React.js, TypeScript, Next.js, SaaS Applications',
  email: 'mohalaa.124@gmail.com',
  phone: '+201025105047',
  location: 'Cairo, Egypt',
  availability: 'Open to international relocation',
  relocationNote: 'Open to international relocation; requires visa sponsorship.',
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
  ],
  timeZone: 'Africa/Cairo',
  timeZoneLabel: 'EET',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mohamedalaa.dev',
  cvPath: '/Mohamed-Alaa-CV.pdf',
  portraitPath: '/images/mohamed-alaa.webp',
  tagline:
    'Frontend Engineer with 2+ years of experience building modular web applications and multi-tenant SaaS products with React.js, TypeScript, and Next.js.',
  roles: [
    'Frontend Engineer',
    'React.js & TypeScript',
    'Next.js & Multi-Tenant SaaS',
    'Open to International Relocation',
  ],
} as const;

export type SocialKey = 'linkedin' | 'github' | 'email';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohamed-alaa-608570292',
  },
  github: {
    label: 'GitHub',
    href: 'https://github.com/Mohamed1242',
  },
  email: {
    label: 'Email',
    href: `mailto:${site.email}`,
  },
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.linkedin,
  socials.github,
];

export const navLinks = [
  { name: 'Home', href: '/#top', menuOnly: true },
  { name: 'About', href: '/#about' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Skills', href: '/#tech-stack' },
  { name: 'WordPress', href: '/#wordpress' },
  { name: 'Contact', href: '/#contact' },
] as const;
