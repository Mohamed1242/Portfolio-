export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core web standards and typed application logic',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'UI frameworks, SSR, mobile, and styling systems',
    skills: ['React.js', 'Next.js', 'React Native', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'state-data',
    title: 'State & Data',
    subtitle: 'Client/server state synchronization and API layers',
    skills: ['TanStack Query', 'Zustand', 'React Context API', 'REST API Integration'],
  },
  {
    id: 'architecture',
    title: 'Architecture',
    subtitle: 'Scalable SaaS patterns and UI component foundations',
    skills: [
      'Modular Architecture',
      'Multi-tenant Applications',
      'Role-Based Access Control',
      'Reusable Components',
      'Design Systems',
    ],
  },
  {
    id: 'engineering',
    title: 'Engineering',
    subtitle: 'Reliability, testing, security flows, and tooling',
    skills: [
      'Authentication',
      'API Error Handling',
      'Unit Testing',
      'Component Testing',
      'Git',
      'GitHub',
      'Vite',
    ],
  },
  {
    id: 'cms',
    title: 'CMS & E-commerce',
    subtitle: 'Custom client websites, themes, and online stores',
    skills: ['WordPress', 'WooCommerce', 'Custom WordPress Theme Development'],
  },
];
