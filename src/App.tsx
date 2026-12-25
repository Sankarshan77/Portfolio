import { useCallback, useState } from 'react';
import { About } from './components/About/About';
import { Certifications } from './components/Certifications/Certifications';
import { Contact } from './components/Contact/Contact';
import { CustomCursor } from './components/Cursor/CustomCursor';
import { Experience } from './components/Experience/Experience';
import { Footer } from './components/Footer/Footer';
import { Hero } from './components/Hero/Hero';
import { Navbar } from './components/Navbar/Navbar';
import { NotFound } from './components/NotFound/NotFound';
import { Preloader } from './components/Preloader/Preloader';
import { Projects } from './components/Projects/Projects';
import { Skills } from './components/Skills/Skills';
import { Marquee } from './components/UI/Marquee';
import { ScrollProgress } from './components/UI/ScrollProgress';
import { useLenis } from './hooks/useLenis';

export function App() {
  const [ready, setReady] = useState(false);
  const { scrollTo } = useLenis();

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const handleScrollTop = useCallback(() => {
    scrollTo(0, 0);
  }, [scrollTo]);

  const isUnknownRoute =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/index.html';

  if (isUnknownRoute) {
    return (
      <>
        <CustomCursor />
        <NotFound
          onGoHome={() => {
            window.history.pushState({}, '', '/');
            window.location.reload();
          }}
        />
      </>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
      {/* Noise Texture Overlay */}
      <div aria-hidden="true" className="noise-overlay pointer-events-none fixed inset-0 z-30" />

      <Preloader onComplete={handlePreloaderComplete} />
      <CustomCursor />
      <ScrollProgress onScrollTop={handleScrollTop} />
      <Navbar onNavigate={(target) => scrollTo(target)} />

      <main>
        <Hero ready={ready} onNavigate={(target) => scrollTo(target)} />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <Footer onScrollTop={handleScrollTop} />
    </div>
  );
}

export default App;
