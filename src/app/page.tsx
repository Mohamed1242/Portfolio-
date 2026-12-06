import HomeBanner from '@/components/sections/HomeBanner';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import MarqueeStrip from '@/components/sections/MarqueeStrip';
import TechStack from '@/components/sections/TechStack';
import WordPressDevelopment from '@/components/sections/WordPressDevelopment';
import CurvedSectionDivider from '@/components/ui/CurvedSectionDivider';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/shared/Footer';
import Navbar from '@/components/shared/Navbar';
import HomeScrollOrchestrator from '@/components/home/HomeScrollOrchestrator';

export default function Home() {
  return (
    <>
      <Navbar />
      <HomeScrollOrchestrator
        banner={<HomeBanner />}
        about={<About />}
      >
        <CurvedSectionDivider curveColor="var(--color-surface)" bottomColor="var(--color-ink)" />
        <section className="relative z-20 bg-ink">
          <Projects />
        </section>
        <MarqueeStrip />
        <div className="relative z-20 bg-surface">
          <TechStack />
        </div>
        <div className="relative z-20 bg-ink">
          <WordPressDevelopment />
        </div>
        <CurvedSectionDivider curveColor="var(--color-ink)" bottomColor="var(--color-surface)" />
        <div className="relative z-25 bg-ink overflow-hidden">
          <Contact />
          <Footer />
        </div>
      </HomeScrollOrchestrator>
    </>
  );
}
