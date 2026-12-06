import { Metadata } from 'next';
import { site } from '@/lib/site';

export const siteMetadata: Metadata = {
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.shortName}`,
  },
  description:
    'Frontend Engineer with 2+ years of experience building web applications and multi-tenant SaaS products using React.js, TypeScript, and Next.js. Based in Cairo, Egypt and open to international relocation.',
  keywords: [
    'Mohamed Alaa ',
    'Mohamed Alaa',
    'Frontend Engineer',
    'React.js Developer',
    'TypeScript',
    'Next.js',
    'SaaS Applications',
    'Multi-tenant Architecture',
    'React Native',
    'WordPress Developer',
    'Cairo Egypt',
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  metadataBase: new URL(site.url),
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description:
      'Frontend Engineer specializing in React.js, TypeScript, Next.js, and multi-tenant SaaS applications. Based in Cairo, Egypt — open to international relocation.',
    url: site.url,
    siteName: `${site.shortName} Portfolio`,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${site.name} | ${site.role}`,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.role}`,
    description:
      'Frontend Engineer specializing in React.js, TypeScript, Next.js, and multi-tenant SaaS applications.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};
