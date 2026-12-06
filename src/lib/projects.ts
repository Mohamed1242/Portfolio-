export type ProjectCategory = 'gostack' | 'house-of-emarketing';

export interface Project {
  id: number;
  slug: string;
  title: string;
  company: string;
  category: ProjectCategory;
  categoryLabel: string;
  location?: string;
  domain: string;
  role: string;
  period: string;
  tech: string[];
  description: string;
  overview: string;
  problemAndPurpose: string;
  roleSummary: string;
  myRole: string[];
  implementedFeatures: string[];
  images: string[];
  hoverImage: string;
  liveUrl?: string;
  environmentLabel: 'Live Product' | 'Staging Environment';
}

const projects: Project[] = [
  // =========================================================================
  // GOSTACK — REACT.JS / TYPESCRIPT / NEXT.JS SAAS APPLICATIONS
  // =========================================================================
  {
    id: 1,
    slug: 'goestate',
    title: 'GoEstate',
    company: 'GoStack',
    category: 'gostack',
    categoryLabel: 'React / TypeScript SaaS',
    domain: 'Real Estate SaaS Platform',
    role: 'Frontend Developer',
    period: 'May 2026 – Present',
    tech: ['React.js', 'TypeScript', 'Next.js', 'TanStack Query', 'Zustand', 'REST APIs', 'RBAC', 'Tailwind CSS'],
    description:
      'Real estate web platform developed at GoStack using modular React.js and TypeScript architecture, shared design-system components, and role-based workflows.',
    overview:
      'GoEstate is a real estate SaaS product within the GoStack ecosystem, built to support structured property workflows and multi-role user interactions through a responsive web interface.',
    problemAndPurpose:
      'Real estate SaaS products require consistent data presentation, authenticated access control across distinct user roles, and resilient API integration so operations remain reliable across desktop and mobile screens.',
    roleSummary:
      'As a Frontend Developer at GoStack, I contribute to developing and maintaining the GoEstate frontend application, connecting REST APIs with modular UI components and predictable client/server state management.',
    myRole: [
      'Developed and maintained responsive frontend interfaces using React.js, TypeScript, and Next.js.',
      'Built modular UI components and integrated shared design-system elements across product views.',
      'Integrated REST APIs alongside structured API error handling and loading state management.',
      'Implemented authentication flows and role-based permission checks across protected routes and views.',
      'Managed server and client state using TanStack Query, Zustand, and React Context.',
    ],
    implementedFeatures: [
      'Modular frontend architecture with reusable design-system components.',
      'Authenticated user flows with role-based access control (RBAC).',
      'Server-state synchronization and caching powered by TanStack Query and REST API integration.',
      'Responsive user interface designed across desktop and mobile viewports.',
      'Unit and component tests supporting maintainability and UI reliability.',
    ],
    images: ['/Projects/goestate/screenshot.webp'],
    hoverImage: '/Projects/goestate/screenshot.webp',
    liveUrl: 'https://goestate.co/goestate',
    environmentLabel: 'Live Product',
  },
  {
    id: 2,
    slug: 'gowhatsapp',
    title: 'GoWhatsApp',
    company: 'GoStack',
    category: 'gostack',
    categoryLabel: 'React / TypeScript SaaS',
    domain: 'Business Messaging Platform',
    role: 'Frontend Developer',
    period: 'May 2026 – Present',
    tech: ['React.js', 'TypeScript', 'Next.js', 'TanStack Query', 'Zustand', 'REST APIs', 'Tailwind CSS'],
    description:
      'Business messaging SaaS application at GoStack focused on responsive workflows, predictable API state management, and reusable frontend architecture.',
    overview:
      'GoWhatsApp is a business messaging SaaS product under GoStack designed to give organizations a centralized web workspace for structured customer communication workflows.',
    problemAndPurpose:
      'Business messaging applications handle frequent API updates and multi-user permissions, requiring clear state separation between server responses and client UI state while handling API errors gracefully.',
    roleSummary:
      'As part of the GoStack frontend team, I work on the application architecture, state synchronization, API integration, and reusable UI components powering the platform.',
    myRole: [
      'Built and maintained interactive product views using React.js, TypeScript, and Next.js.',
      'Managed server state and asynchronous mutations with TanStack Query alongside Zustand client state.',
      'Integrated backend REST endpoints with consistent API error handling patterns.',
      'Applied shared design-system components and role-based access controls.',
    ],
    implementedFeatures: [
      'Authenticated SaaS workspace with role-based permissions.',
      'REST API integration with structured error handling and feedback states.',
      'Server and client state orchestration via TanStack Query and Zustand.',
      'Reusable component architecture aligned with GoStack design-system standards.',
      'Responsive layouts tested across screen sizes and backed by component tests.',
    ],
    images: ['/Projects/gowhatsapp/screenshot.webp'],
    hoverImage: '/Projects/gowhatsapp/screenshot.webp',
    liveUrl: 'https://gowhatsap.com/',
    environmentLabel: 'Live Product',
  },
  {
    id: 3,
    slug: 'compare',
    title: 'Compare',
    company: 'GoStack',
    category: 'gostack',
    categoryLabel: 'React / TypeScript SaaS',
    domain: 'Comparison & Service Platform',
    role: 'Frontend Developer',
    period: 'May 2026 – Present',
    tech: ['React.js', 'TypeScript', 'Next.js', 'TanStack Query', 'React Context API', 'REST APIs', 'Tailwind CSS'],
    description:
      'Web application in the GoStack product suite built with React.js, TypeScript, and Next.js, emphasizing clean component composition and responsive UX.',
    overview:
      'Compare is a web product built at GoStack that delivers structured comparison and service discovery workflows through a fast, responsive frontend.',
    problemAndPurpose:
      'Users comparing options need clear hierarchy, responsive navigation across devices, and fast, reliable data fetching backed by maintainable TypeScript code.',
    roleSummary:
      'I contribute to the frontend implementation of Compare, building reusable TypeScript components, integrating REST APIs, and ensuring consistent styling and state behavior.',
    myRole: [
      'Developed responsive UI views with React.js, TypeScript, and Next.js.',
      'Connected REST APIs and managed data fetching states with TanStack Query and React Context.',
      'Utilized shared modular components to maintain visual consistency across pages.',
      'Supported application reliability through unit and component testing.',
    ],
    implementedFeatures: [
      'Type-safe React.js and Next.js frontend architecture.',
      'Reusable UI components styled with Tailwind CSS.',
      'Structured REST API integration with graceful error handling.',
      'Responsive multi-device layouts and accessible interactive controls.',
    ],
    images: ['/Projects/compare/screenshot.webp'],
    hoverImage: '/Projects/compare/screenshot.webp',
    liveUrl: 'https://compareapro.co.uk/',
    environmentLabel: 'Live Product',
  },
  {
    id: 4,
    slug: 'zagxim',
    title: 'Zagxim',
    company: 'GoStack',
    category: 'gostack',
    categoryLabel: 'React / TypeScript SaaS',
    domain: 'Multi-Tenant SaaS Platform',
    role: 'Frontend Developer',
    period: 'May 2026 – Present',
    tech: ['React.js', 'TypeScript', 'Next.js', 'Multi-tenant Architecture', 'RBAC', 'TanStack Query', 'Zustand'],
    description:
      'Multi-tenant SaaS application engineered at GoStack featuring tenant-aware architecture, role-based access control, and shared design-system components.',
    overview:
      'Zagxim is a multi-tenant SaaS platform in the GoStack suite designed to support separate tenant environments and role-scoped workflows within a unified codebase.',
    problemAndPurpose:
      'Multi-tenant SaaS systems require strict separation of tenant context, reliable authentication and role-based permissions, and modular UI patterns that scale across tenants without duplication.',
    roleSummary:
      'At GoStack, I develop and maintain Zagxim frontend modules with a focus on multi-tenant UI architecture, RBAC enforcement, and clean state management.',
    myRole: [
      'Built modular frontend features tailored for multi-tenant SaaS operations using React.js, TypeScript, and Next.js.',
      'Implemented authentication workflows and role-based access control (RBAC) across tenant interfaces.',
      'Managed tenant-scoped server and client state via TanStack Query and Zustand.',
      'Shared reusable UI primitives and design-system patterns across product modules.',
    ],
    implementedFeatures: [
      'Multi-tenant frontend architecture supporting tenant-scoped application experiences.',
      'Authentication and role-based permission handling.',
      'REST API integration with centralized error handling.',
      'Shared design-system components and responsive layouts.',
      'Unit and component tests for core UI reliability.',
    ],
    images: ['/Projects/zagxim/screenshot.webp'],
    hoverImage: '/Projects/zagxim/screenshot.webp',
    liveUrl: 'https://tenant1.zagxim.io/',
    environmentLabel: 'Live Product',
  },
  {
    id: 5,
    slug: 'nota',
    title: 'Nota',
    company: 'GoStack',
    category: 'gostack',
    categoryLabel: 'React / TypeScript SaaS',
    domain: 'Legal Technology Application',
    role: 'Frontend Developer',
    period: 'May 2026 – Present',
    tech: ['React.js', 'TypeScript', 'Next.js', 'Authentication', 'REST APIs', 'TanStack Query', 'Tailwind CSS'],
    description:
      'Legal technology web application developed at GoStack with structured React.js and TypeScript workflows, authentication, and responsive UI.',
    overview:
      'Nota is a legal technology product built within GoStack, providing web-based workflows tailored to legal processes and structured user roles.',
    problemAndPurpose:
      'Legal technology interfaces demand clarity, dependable authentication and role boundaries, and accurate REST API state synchronization with clear feedback when errors occur.',
    roleSummary:
      'I contribute to Nota as a Frontend Developer at GoStack, building type-safe React/Next.js views, API integrations, and shared component systems.',
    myRole: [
      'Developed structured frontend workflows using React.js, TypeScript, and Next.js.',
      'Implemented authentication flows, role-based permissions, and API error handling.',
      'Integrated REST APIs and managed client/server state with TanStack Query and React Context.',
      'Built responsive user interfaces using reusable component patterns.',
    ],
    implementedFeatures: [
      'Role-based access control and authenticated session handling.',
      'TypeScript-driven modular UI components.',
      'Consistent REST API integration and error handling.',
      'Responsive interface across desktop and mobile devices.',
    ],
    images: ['/Projects/nota/screenshot.webp'],
    hoverImage: '/Projects/nota/screenshot.webp',
    liveUrl: 'https://notaapp.online/',
    environmentLabel: 'Live Product',
  },
  {
    id: 6,
    slug: 'meayar',
    title: 'Meayar',
    company: 'GoStack',
    category: 'gostack',
    categoryLabel: 'React / TypeScript SaaS',
    domain: 'Enterprise Management Platform',
    role: 'Frontend Developer',
    period: 'May 2026 – Present',
    tech: ['React.js', 'TypeScript', 'Next.js', 'Design Systems', 'Zustand', 'TanStack Query', 'Unit Testing'],
    description:
      'Enterprise management SaaS product at GoStack built with modular React.js architecture, reusable design-system components, and tested state flows.',
    overview:
      'Meayar is an enterprise management application in the GoStack portfolio, engineered to streamline organizational operations through a structured SaaS frontend.',
    problemAndPurpose:
      'Enterprise management tools span dense workflows and multiple user permissions, requiring modular frontend architecture, shared design-system consistency, and reliable component testing.',
    roleSummary:
      'I work on Meayar at GoStack, contributing reusable components, REST API integration, state management, and unit/component tests.',
    myRole: [
      'Developed enterprise frontend modules using React.js, TypeScript, and Next.js.',
      'Built reusable design-system elements and modular frontend architecture.',
      'Integrated REST APIs with TanStack Query, Zustand, and structured error handling.',
      'Wrote unit and component tests to support long-term maintainability.',
    ],
    implementedFeatures: [
      'Modular SaaS architecture and shared design-system components.',
      'Authentication and role-based access control.',
      'Server and client state management via TanStack Query and Zustand.',
      'Unit and component test coverage for key frontend behaviors.',
    ],
    images: ['/Projects/meayar/screenshot.webp'],
    hoverImage: '/Projects/meayar/screenshot.webp',
    liveUrl: 'https://meayar.site/',
    environmentLabel: 'Live Product',
  },

  // =========================================================================
  // HOUSE OF EMARKETING — WORDPRESS & WOOCOMMERCE DEVELOPMENT (BAHRAIN)
  // =========================================================================
  {
    id: 7,
    slug: 'subas-consultancy',
    title: 'SUBAS Consultancy',
    company: 'House of eMarketing',
    category: 'house-of-emarketing',
    categoryLabel: 'WordPress & CMS',
    location: 'Bahrain',
    domain: 'Corporate Consultancy Website',
    role: 'Software Engineer (WordPress)',
    period: 'May 2025 – Present',
    tech: ['WordPress', 'Custom Themes', 'Plugins', 'Responsive Layout', 'HTML5', 'CSS3', 'PHP'],
    description:
      'Custom WordPress website developed and maintained at House of eMarketing (Bahrain) with responsive layouts and client-friendly content management.',
    overview:
      'SUBAS Consultancy is a corporate consultancy web presence developed for a client through House of eMarketing in Bahrain, structured for clear service presentation and ongoing content updates.',
    problemAndPurpose:
      'Consultancy clients need a professional, responsive website where non-technical team members can manage content easily without sacrificing layout consistency or reliability.',
    roleSummary:
      'As a Software Engineer at House of eMarketing, I handled WordPress development, theme and plugin customization, responsive page layouts, and ongoing maintenance.',
    myRole: [
      'Developed and customized the WordPress theme and page layouts to match client requirements.',
      'Configured and customized plugins to support content-management workflows.',
      'Ensured responsive layout behavior across desktop, tablet, and mobile devices.',
      'Handled bug fixes, troubleshooting, and ongoing technical support.',
    ],
    implementedFeatures: [
      'Customized WordPress theme and structured page templates.',
      'Responsive layouts adapted across mobile and desktop screens.',
      'Maintainable WordPress CMS workflow for client content updates.',
      'Ongoing technical maintenance and issue resolution.',
    ],
    images: ['/Projects/subas-consultancy/screenshot.webp'],
    hoverImage: '/Projects/subas-consultancy/screenshot.webp',
    liveUrl: 'https://subasconsultancy.com/',
    environmentLabel: 'Live Product',
  },
  {
    id: 8,
    slug: 'arados',
    title: 'Arados',
    company: 'House of eMarketing',
    category: 'house-of-emarketing',
    categoryLabel: 'WordPress & CMS',
    location: 'Bahrain',
    domain: 'Commercial WordPress Platform',
    role: 'Software Engineer (WordPress)',
    period: 'May 2025 – Present',
    tech: ['WordPress', 'Theme Customization', 'Plugin Integration', 'Responsive UI', 'CSS3'],
    description:
      'WordPress client website engineered at House of eMarketing (Bahrain) featuring customized theme layouts, plugin configuration, and responsive design.',
    overview:
      'Arados is a commercial WordPress website delivered through House of eMarketing in Bahrain, customized around the client’s branding and content-management requirements.',
    problemAndPurpose:
      'The client required a dependable, responsive WordPress site tailored to business requirements, with clean content management and ongoing technical maintenance.',
    roleSummary:
      'I built and customized the WordPress theme, layouts, and plugins while providing bug resolution and ongoing technical maintenance.',
    myRole: [
      'Built and customized WordPress page layouts and theme styling.',
      'Configured WordPress plugins aligned with business requirements.',
      'Tested responsiveness and resolved layout or functional bugs.',
      'Provided ongoing technical support and site maintenance.',
    ],
    implementedFeatures: [
      'Custom-configured WordPress theme and responsive layouts.',
      'Tailored content-management structure for client teams.',
      'Bug fixes and ongoing maintenance support.',
    ],
    images: ['/Projects/arados/screenshot.webp'],
    hoverImage: '/Projects/arados/screenshot.webp',
    liveUrl: 'https://arados1.com/',
    environmentLabel: 'Live Product',
  },
  {
    id: 9,
    slug: 'ace',
    title: 'ACE',
    company: 'House of eMarketing',
    category: 'house-of-emarketing',
    categoryLabel: 'WordPress & CMS',
    location: 'Bahrain',
    domain: 'Business & Services Website',
    role: 'Software Engineer (WordPress)',
    period: 'May 2025 – Present',
    tech: ['WordPress', 'Custom Layouts', 'Plugins', 'Responsive Design', 'Maintenance'],
    description:
      'Responsive WordPress business website delivered at House of eMarketing (Bahrain), customized for structured content management and reliable uptime.',
    overview:
      'ACE is a client WordPress website developed and maintained through House of eMarketing in Bahrain to present business offerings cleanly across devices.',
    problemAndPurpose:
      'Needed a customized WordPress experience with reliable responsive layouts, plugin stability, and straightforward content editing for internal teams.',
    roleSummary:
      'I worked on theme and plugin customization, responsive layout engineering, troubleshooting, and ongoing technical support.',
    myRole: [
      'Customized WordPress theme components and responsive page layouts.',
      'Managed plugin customization and CMS configuration.',
      'Troubleshot website issues and resolved frontend and WordPress bugs.',
    ],
    implementedFeatures: [
      'Customized WordPress theme and responsive page architecture.',
      'Tailored CMS editing experience.',
      'Ongoing troubleshooting and technical maintenance.',
    ],
    images: ['/Projects/ace/screenshot.webp'],
    hoverImage: '/Projects/ace/screenshot.webp',
    liveUrl: 'https://ace1bh.com/',
    environmentLabel: 'Live Product',
  },
  {
    id: 10,
    slug: 'natural',
    title: 'Natural',
    company: 'House of eMarketing',
    category: 'house-of-emarketing',
    categoryLabel: 'WordPress & WooCommerce',
    location: 'Bahrain',
    domain: 'WooCommerce E-Commerce Storefront',
    role: 'Software Engineer (WordPress / WooCommerce)',
    period: 'May 2025 – Present',
    tech: ['WordPress', 'WooCommerce', 'Theme Customization', 'Plugins', 'Responsive UI'],
    description:
      'WooCommerce e-commerce storefront developed and customized at House of eMarketing (Bahrain) to support online catalog and store operations.',
    overview:
      'Natural is a WooCommerce-powered online store developed through House of eMarketing in Bahrain, built to deliver a responsive shopping experience backed by WordPress.',
    problemAndPurpose:
      'E-commerce clients need customized WooCommerce functionality, responsive storefront layouts, and dependable store maintenance aligned with day-to-day business workflows.',
    roleSummary:
      'I implemented and customized WooCommerce functionality, responsive storefront layouts, and theme/plugin configurations, alongside ongoing bug fixes and maintenance.',
    myRole: [
      'Implemented and customized WooCommerce store functionality based on business requirements.',
      'Built responsive WordPress storefront and product page layouts.',
      'Customized themes and plugins for smooth content and catalog management.',
      'Troubleshot e-commerce issues and delivered ongoing technical support.',
    ],
    implementedFeatures: [
      'Customized WooCommerce storefront and catalog management.',
      'Responsive product and checkout layouts.',
      'WordPress theme and plugin customization.',
      'Ongoing troubleshooting and store maintenance.',
    ],
    images: ['/Projects/natural/screenshot.webp'],
    hoverImage: '/Projects/natural/screenshot.webp',
    liveUrl: 'https://natural.bh/',
    environmentLabel: 'Live Product',
  },
  {
    id: 11,
    slug: 'arabella',
    title: 'Arabella',
    company: 'House of eMarketing',
    category: 'house-of-emarketing',
    categoryLabel: 'WordPress & WooCommerce',
    location: 'Bahrain',
    domain: 'Brand & Commerce Experience',
    role: 'Software Engineer (WordPress / WooCommerce)',
    period: 'May 2025 – Present',
    tech: ['WordPress', 'WooCommerce', 'Custom Layouts', 'Plugins', 'Responsive Design'],
    description:
      'WordPress and WooCommerce solution built at House of eMarketing (Bahrain) with customized storefront layouts, plugins, and ongoing technical support.',
    overview:
      'Arabella is a WordPress and WooCommerce website created for a client at House of eMarketing in Bahrain, combining branded page design with e-commerce capabilities.',
    problemAndPurpose:
      'Required a tailored WordPress + WooCommerce implementation that aligns with client branding while keeping store administration and responsive browsing straightforward.',
    roleSummary:
      'I developed and customized the WordPress theme, WooCommerce features, responsive layouts, and ongoing maintenance.',
    myRole: [
      'Customized WordPress themes, plugins, and responsive page layouts.',
      'Implemented and tailored WooCommerce functionality to business needs.',
      'Resolved website bugs and provided ongoing technical maintenance.',
    ],
    implementedFeatures: [
      'Tailored WordPress theme and responsive storefront layouts.',
      'WooCommerce integration and business-specific customization.',
      'Clean CMS structure and continuous technical support.',
    ],
    images: ['/Projects/arabella/screenshot.webp'],
    hoverImage: '/Projects/arabella/screenshot.webp',
    liveUrl: 'https://arabella.bh/',
    environmentLabel: 'Live Product',
  },
  {
    id: 12,
    slug: 'aiwa-wealth',
    title: 'AIWA Wealth',
    company: 'House of eMarketing',
    category: 'house-of-emarketing',
    categoryLabel: 'Custom WordPress Theme',
    location: 'Bahrain',
    domain: 'Project Development Company (Staging)',
    role: 'Software Engineer (WordPress)',
    period: 'May 2025 – Present',
    tech: ['WordPress', 'Custom Theme Development', 'HTML5', 'CSS3', 'PHP', 'Responsive Design'],
    description:
      'Custom-developed WordPress theme built from the ground up at House of eMarketing for a project development company (staging environment).',
    overview:
      'AIWA Wealth is a custom-developed WordPress theme created at House of eMarketing for a project development company, currently maintained in a staging environment.',
    problemAndPurpose:
      'Rather than adapting an off-the-shelf template, the project required a custom WordPress theme built around specific branding, layout structure, and content-management requirements.',
    roleSummary:
      'I built and customized the bespoke WordPress theme, responsive page templates, and CMS controls within the staging environment.',
    myRole: [
      'Developed a custom WordPress theme tailored for a project development company.',
      'Built responsive page layouts and customized content-management templates.',
      'Configured supporting plugins and resolved staging bugs during development.',
    ],
    implementedFeatures: [
      'Bespoke custom WordPress theme development.',
      'Responsive page templates tailored to project-development content.',
      'Structured WordPress content-management experience.',
    ],
    images: ['/Projects/aiwa-wealth/cover.webp'],
    hoverImage: '/Projects/aiwa-wealth/cover.webp',
    environmentLabel: 'Staging Environment',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((p) => p.category === category);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
