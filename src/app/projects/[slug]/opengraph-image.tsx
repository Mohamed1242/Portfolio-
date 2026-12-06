import { ImageResponse } from 'next/og';
import { getAllProjects, getProjectBySlug } from '@/lib/projects';
import { site } from '@/lib/site';

export const alt = 'Project preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const title = project?.title ?? 'Project';
  const subtitle = project ? `${project.company} · ${project.categoryLabel}` : '';
  const tech = (project?.tech ?? []).slice(0, 5).join('  ·  ');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#171717',
          color: '#F5F0E8',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 24, letterSpacing: 4, color: '#D7FF64', textTransform: 'uppercase' }}>
          {subtitle}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            {title}
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 28, color: '#A3A3A3' }}>{tech}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, alignItems: 'center' }}>
          <div style={{ display: 'flex' }}>{site.name}</div>
          <div style={{ display: 'flex', color: '#D7FF64' }}>{site.role}</div>
        </div>
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: '100%', height: 10, background: '#D7FF64', display: 'flex' }} />
      </div>
    ),
    size
  );
}
