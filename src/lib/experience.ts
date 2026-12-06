export interface ExperienceLink {
  label: string;
  slug: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  category: 'SaaS & Frontend' | 'WordPress & CMS' | 'Leadership' | 'Education & Training';
  highlights: string[];
  products?: ExperienceLink[];
  extraNote?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'gostack',
    role: 'Frontend Developer',
    company: 'GoStack',
    period: 'May 2026 – Present',
    category: 'SaaS & Frontend',
    highlights: [
      'Develop and maintain frontend applications and multi-tenant SaaS platforms using React.js, TypeScript, and Next.js.',
      'Build modular frontend architecture, reusable components, and shared design-system elements across multiple products.',
      'Integrate REST APIs and implement authentication flows, role-based permissions, and API error handling.',
      'Develop responsive interfaces and manage server and client state using TanStack Query, Zustand, and React Context.',
      'Contribute to web and mobile product experiences, including React Native applications.',
      'Write unit and component tests to support application reliability and maintainability.',
    ],
    products: [
      { label: 'GoEstate', slug: 'goestate' },
      { label: 'Nota', slug: 'nota' },
      { label: 'Compare', slug: 'compare' },
      { label: 'GoWhatsApp', slug: 'gowhatsapp' },
      { label: 'Zagxim', slug: 'zagxim' },
      { label: 'Meayar', slug: 'meayar' },
    ],
  },
  {
    id: 'house-of-emarketing',
    role: 'Software Engineer',
    company: 'House of eMarketing',
    period: 'May 2025 – Present',
    location: 'Bahrain',
    category: 'WordPress & CMS',
    highlights: [
      'Develop and customize WordPress websites and e-commerce solutions for clients across different industries.',
      'Build and customize WordPress themes, plugins, responsive page layouts, and content-management experiences.',
      'Implement and customize WooCommerce functionality based on client and business requirements.',
      'Troubleshoot website issues, resolve bugs, and provide ongoing technical support and maintenance.',
    ],
    products: [
      { label: 'SUBAS Consultancy', slug: 'subas-consultancy' },
      { label: 'Arados', slug: 'arados' },
      { label: 'ACE', slug: 'ace' },
      { label: 'Natural', slug: 'natural' },
      { label: 'Arabella', slug: 'arabella' },
      { label: 'AIWA Wealth', slug: 'aiwa-wealth' },
    ],
    extraNote: 'Includes a custom-developed WordPress theme for a project development company (staging environment).',
  },
  {
    id: 'sbs-cto',
    role: 'Chief Technology Officer (CTO)',
    company: 'SBS Student Activity',
    period: 'October 2025 – May 2026',
    location: 'Cairo',
    category: 'Leadership',
    highlights: [
      'Lead technical teams across Web Development, Flutter, and AI tracks.',
      'Guide technical direction and oversee the development of internal systems and digital initiatives.',
      'Mentor developers, coordinate technical teams, and support project delivery.',
      'Promote effective development workflows and collaboration across technical departments.',
    ],
  },
  {
    id: 'black-horse',
    role: 'React.js Instructor',
    company: 'Black Horse Courses',
    period: 'June 2024 – December 2025',
    location: 'Cairo',
    category: 'Education & Training',
    highlights: [
      'Designed and delivered practical React.js training for students and aspiring developers.',
      'Prepared course materials, hands-on projects, and technical assessments.',
      'Mentored students and supported their learning through practical exercises and technical guidance.',
      "Delivered training as part of the Shababna initiative, supported by Egypt's Ministry of Social Solidarity.",
    ],
  },
  {
    id: 'alt-pm',
    role: 'React.js Developer',
    company: 'ALT Project Management Company',
    period: 'November 2024 – March 2025',
    location: 'Cairo',
    category: 'SaaS & Frontend',
    highlights: [
      'Developed and maintained web application interfaces using React.js and related frontend technologies.',
      'Collaborated with cross-functional teams to integrate frontend features with backend services.',
      'Improved application usability, responsiveness, and frontend performance.',
    ],
  },
  {
    id: 'sbs-head',
    role: 'Programming Head',
    company: 'SBS Student Activity',
    period: 'October 2024 – August 2025',
    location: 'Cairo',
    category: 'Leadership',
    highlights: [
      'Led the programming team and organized coding workshops and technical activities.',
      'Mentored students and supported frontend and backend development initiatives.',
      'Coordinated with other departments to deliver student activities and technical projects.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Faculty of Graduate Studies for Statistical Research, Cairo University',
    degree: 'Diploma in Computer Science',
    period: 'Expected 2026',
  },
  {
    institution: 'Faculty of Commerce, Cairo University',
    degree: 'Bachelor of Commerce',
    period: '2025',
  },
];
