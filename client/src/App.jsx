import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { getServiceBySlug } from './data/servicesData';

const ResumeModal = lazy(() => import('./components/ResumeModal'));
const FasalSathiiCaseStudy = lazy(() => import('./components/FasalSathiiCaseStudy'));
const KisanSetuCaseStudy = lazy(() => import('./components/KisanSetuCaseStudy'));
const SafeRideGuardianCaseStudy = lazy(() => import('./components/SafeRideGuardianCaseStudy'));
const MediSyncCaseStudy = lazy(() => import('./components/MediSyncCaseStudy'));
const ServiceDetailsPage = lazy(() => import('./components/ServiceDetailsPage'));

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const normalizedPath = window.location.pathname.replace(/\/$/, '');
  const isFasalCaseStudy = normalizedPath === '/projects/fasalsathii';
  const isKisanCaseStudy = normalizedPath === '/projects/kisansetu';
  const isSafeRideCaseStudy = normalizedPath === '/projects/safe-ride-guardian';
  const isMediSyncCaseStudy = normalizedPath === '/projects/medisync';
  const serviceSlug = normalizedPath.startsWith('/services/') ? normalizedPath.split('/')[2] : '';
  const servicePage = getServiceBySlug(serviceSlug);

  useEffect(() => {
    if (servicePage) return undefined;
    let frameId = 0;
    let timeoutId = 0;
    const scrollToHash = () => {
      const sectionId = decodeURIComponent(window.location.hash.replace(/^#/, ''));
      if (!sectionId) return;

      let attempts = 0;
      const findAndScroll = () => {
        const section = document.getElementById(sectionId);
        if (!section && attempts < 60) {
          attempts += 1;
          frameId = window.requestAnimationFrame(findAndScroll);
          return;
        }
        if (!section) return;

        timeoutId = window.setTimeout(() => {
          const navigation = document.querySelector('nav');
          const offset = (navigation?.getBoundingClientRect().height || 0) + 8;
          const top = Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset);
          window.scrollTo({ top, behavior: 'smooth' });
        }, 0);
      };

      findAndScroll();
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    window.addEventListener('popstate', scrollToHash);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      window.removeEventListener('hashchange', scrollToHash);
      window.removeEventListener('popstate', scrollToHash);
    };
  }, [isFasalCaseStudy, isKisanCaseStudy, isSafeRideCaseStudy, isMediSyncCaseStudy, servicePage, normalizedPath]);

  return (
    <div
      className="site-shell relative min-h-screen bg-[#0a0a0c] bg-grid-pattern selection:bg-[#3b82f6] selection:text-black"
    >
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />
      <Suspense fallback={<div className="min-h-[40vh] pt-32 text-center font-['Fira_Code'] text-xs font-bold uppercase text-gray-400" aria-live="polite">Loading page…</div>}>
      {isFasalCaseStudy ? <FasalSathiiCaseStudy /> : isKisanCaseStudy ? <KisanSetuCaseStudy /> : isSafeRideCaseStudy ? <SafeRideGuardianCaseStudy /> : isMediSyncCaseStudy ? <MediSyncCaseStudy /> : servicePage ? <ServiceDetailsPage service={servicePage} /> : <>
        <Hero />
        <About />
        <Services />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </>}
      </Suspense>
      <Footer onOpenResume={() => setIsResumeOpen(true)} />
      {isResumeOpen && <Suspense fallback={null}><ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} /></Suspense>}
    </div>
  );
}

export default App;
