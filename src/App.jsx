import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, Check } from 'lucide-react';
import { NAV_LINKS } from './data/portfolio.js';
import { useTheme } from './hooks/useTheme.js';
import { useScrollSpy } from './hooks/useScrollSpy.js';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Stats } from './components/Stats.jsx';
import { CaseStudies } from './components/CaseStudies.jsx';
import { CaseStudyModal } from './components/CaseStudyModal.jsx';
import { ProcessSection } from './components/ProcessSection.jsx';
import { DesignSystemSection } from './components/DesignSystemSection.jsx';
import { SkillsSection } from './components/SkillsSection.jsx';
import { ContactSection } from './components/ContactSection.jsx';
import { Footer } from './components/Footer.jsx';

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export default function App() {
  const { theme, toggleTheme, accent, setAccent } = useTheme();
  const { activeId, scrolled, progress } = useScrollSpy(SECTION_IDS);
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [toast, setToast] = useState('');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 520);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  const handleCopy = useCallback(
    async (text, message) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          showToast(message);
          return;
        }
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(ok ? message : 'Could not copy automatically');
      } catch {
        showToast('Could not copy automatically');
      }
    },
    [showToast]
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        activeId={activeId}
        scrolled={scrolled}
        progress={progress}
      />

      <main id="main">
        <Hero />
        <Stats />
        <CaseStudies onOpenCase={setSelectedCaseId} />
        <ProcessSection />
        <DesignSystemSection
          theme={theme}
          accent={accent}
          setAccent={setAccent}
          onCopy={handleCopy}
        />
        <SkillsSection />
        <ContactSection onCopy={handleCopy} />
      </main>

      <Footer />

      <CaseStudyModal
        projectId={selectedCaseId}
        onClose={() => setSelectedCaseId(null)}
        onSelectProject={setSelectedCaseId}
      />

      <button
        type="button"
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
      >
        <ArrowUp size={18} />
      </button>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={15} aria-hidden="true" />
          {toast}
        </div>
      )}
    </>
  );
}
