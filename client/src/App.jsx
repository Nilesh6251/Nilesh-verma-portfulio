import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Services from './components/Services';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import FasalSathiiCaseStudy from './components/FasalSathiiCaseStudy';
import KisanSetuCaseStudy from './components/KisanSetuCaseStudy';
import SafeRideGuardianCaseStudy from './components/SafeRideGuardianCaseStudy';
import MediSyncCaseStudy from './components/MediSyncCaseStudy';
import ServiceDetailsPage from './components/ServiceDetailsPage';
import { getServiceBySlug } from './data/servicesData';

function App() {
  const siteRef = useRef(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const normalizedPath = window.location.pathname.replace(/\/$/, '');
  const isFasalCaseStudy = normalizedPath === '/projects/fasalsathii';
  const isKisanCaseStudy = normalizedPath === '/projects/kisansetu';
  const isSafeRideCaseStudy = normalizedPath === '/projects/safe-ride-guardian';
  const isMediSyncCaseStudy = normalizedPath === '/projects/medisync';
  const serviceSlug = normalizedPath.startsWith('/services/') ? normalizedPath.split('/')[2] : '';
  const servicePage = getServiceBySlug(serviceSlug);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch' || !siteRef.current) return;
    siteRef.current.style.setProperty('--hero-pointer-x', `${event.clientX}px`);
    siteRef.current.style.setProperty('--hero-pointer-y', `${event.clientY}px`);
    siteRef.current.style.setProperty('--hero-spotlight-opacity', '1');
  };

  const resetPointer = () => {
    siteRef.current?.style.setProperty('--hero-spotlight-opacity', '0');
  };

  useEffect(() => {
    if (isFasalCaseStudy || isKisanCaseStudy || isSafeRideCaseStudy || isMediSyncCaseStudy || servicePage || window.location.hash !== '#contact') return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [isFasalCaseStudy, isKisanCaseStudy, isSafeRideCaseStudy, isMediSyncCaseStudy, servicePage]);

  return (
    <div
      ref={siteRef}
      className="site-shell relative min-h-screen bg-[#0a0a0c] bg-grid-pattern selection:bg-[#3b82f6] selection:text-black"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero-pointer-crosshair" aria-hidden="true"><span>+</span></div>
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />
      {isFasalCaseStudy ? <FasalSathiiCaseStudy /> : isKisanCaseStudy ? <KisanSetuCaseStudy /> : isSafeRideCaseStudy ? <SafeRideGuardianCaseStudy /> : isMediSyncCaseStudy ? <MediSyncCaseStudy /> : servicePage ? <ServiceDetailsPage service={servicePage} /> : <>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </>}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}

export default App;
