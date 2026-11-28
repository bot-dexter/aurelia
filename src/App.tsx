import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { FloatingConcierge } from './components/sections/FloatingConcierge';
import { Footer } from './components/sections/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { Navbar } from './components/sections/Navbar';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { StatsSection } from './components/sections/StatsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { WhyChooseUsSection } from './components/sections/WhyChooseUsSection';
import { CustomCursor } from './components/ui/CustomCursor';
import { Preloader } from './components/ui/Preloader';
import { EVENT_TYPES } from './data/siteConfig';
import { CursorProvider } from './context/CursorContext';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [introReady, setIntroReady] = useState(false);
  const [selectedEventType, setSelectedEventType] = useState<string>(EVENT_TYPES[0]);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigateSection = useCallback((href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -24 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedEventType(serviceTitle);
      handleNavigateSection('#contact');
    },
    [handleNavigateSection]
  );

  return (
    <CursorProvider>
      <div className="relative min-h-screen bg-[#08080A] text-[#F5F1EA]">
        {/* Atmospheric film grain */}
        <div aria-hidden="true" className="grain-overlay" />

        <CustomCursor />
        <Preloader onComplete={() => setIntroReady(true)} />
        <Navbar onNavigateSection={handleNavigateSection} />

        <main>
          <HeroSection
            ready={introReady}
            onNavigateSection={handleNavigateSection}
          />
          <AboutSection onNavigateSection={handleNavigateSection} />
          <ServicesSection onSelectService={handleSelectService} />
          <PortfolioSection onPlanSimilar={handleSelectService} />
          <WhyChooseUsSection />
          <ProcessSection />
          <StatsSection />
          <TestimonialsSection />
          <ContactSection
            selectedEventType={selectedEventType}
            onChangeEventType={setSelectedEventType}
          />
        </main>

        <Footer
          onNavigateSection={handleNavigateSection}
          onSelectService={handleSelectService}
        />
        <FloatingConcierge />
      </div>
    </CursorProvider>
  );
}

export default App;
