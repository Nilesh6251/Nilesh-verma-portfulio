import { useEffect, useState } from 'react';
import { playCyberBeep } from '../utils/audio';
import { resumeData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';

const rotatingRoles = [
  'AI & Full Stack Developer',
  'AI & ML Developer',
  'Web Developer',
  'Mobile App Developer',
  'PR head @devlinkhub',
  'Tech Community Organizer',
];

const Hero = () => {
  const [typedRole, setTypedRole] = useState(() => {
    if (typeof window === 'undefined') return rotatingRoles[0];
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? rotatingRoles[0] : '';
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return undefined;

    let titleIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timerId;
    let stopped = false;

    const step = () => {
      if (stopped) return;
      const title = rotatingRoles[titleIndex];

      if (!deleting) {
        characterIndex += 1;
        setTypedRole(title.slice(0, characterIndex));
        if (characterIndex === title.length) {
          timerId = window.setTimeout(() => {
            deleting = true;
            step();
          }, 2200);
        } else {
          timerId = window.setTimeout(step, 80);
        }
        return;
      }

      characterIndex -= 1;
      setTypedRole(title.slice(0, characterIndex));
      if (characterIndex === 0) {
        titleIndex = (titleIndex + 1) % rotatingRoles.length;
        deleting = false;
        timerId = window.setTimeout(step, 350);
      } else {
        timerId = window.setTimeout(step, 40);
      }
    };

    step();
    return () => {
      stopped = true;
      window.clearTimeout(timerId);
    };
  }, []);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const photo = event.currentTarget.querySelector('.hero-photo-shell');
    if (!photo) return;
    const photoBounds = photo.getBoundingClientRect();
    const x = ((event.clientX - photoBounds.left) / photoBounds.width - 0.5) * 2;
    const y = ((event.clientY - photoBounds.top) / photoBounds.height - 0.5) * 2;
    photo.style.setProperty('--hero-tilt-x', `${Math.max(-1, Math.min(1, x)) * 2.2}deg`);
    photo.style.setProperty('--hero-tilt-y', `${Math.max(-1, Math.min(1, y)) * -2.2}deg`);
  };

  const resetPointer = () => {
    const photo = document.querySelector('#home .hero-photo-shell');
    photo?.style.setProperty('--hero-tilt-x', '0deg');
    photo?.style.setProperty('--hero-tilt-y', '0deg');
  };

  return (
    <section
      id="home"
      className="hero-shell relative min-h-screen flex flex-col justify-center pt-24 pb-16"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero-background-grid" aria-hidden="true" />
      <div className="hero-pointer-crosshair" aria-hidden="true"><span>+</span></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="hero-layout grid gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Bio */}
          <ScrollReveal className="hero-copy" style={{ '--panel-accent': '#3b82f6' }}>
            {/* Availability Pill */}
            <div className="hero-availability inline-flex items-center gap-2 mb-6 px-3 py-1.5 border-2 border-[#10b981] bg-[#10b981] text-black font-['Fira_Code'] font-bold text-xs uppercase shadow-[3px_3px_0px_#000]">
              <span className="w-2 h-2 rounded-full bg-black animate-ping"></span>
              SEEKING SOFTWARE DEVELOPMENT INTERNSHIPS
            </div>

            {/* Main Headline */}
            <h1 className="hero-name mb-4" aria-label="Nilesh Verma">
              <span className="hero-name-line hero-name-first" aria-hidden="true">NILESH</span>
              <span className="hero-name-line hero-name-last" aria-hidden="true">
                <span className="hero-name-last-layer hero-name-shadow" aria-hidden="true">VERMA<span className="hero-name-period" /></span>
                <span className="hero-name-last-layer hero-name-foreground" aria-hidden="true">VERMA<span className="hero-name-period" /></span>
              </span>
            </h1>

            {/* Stable typewriter title */}
            <div className="hero-role h-14 sm:h-16 flex items-center mb-6 overflow-visible" aria-label="Rotating professional title">
              <span className="hero-role-text text-2xl sm:text-4xl font-extrabold text-[#3b82f6] text-outline font-['Space_Grotesk'] tracking-wide" aria-hidden="true">
                {typedRole || '\u00a0'}<span className="hero-role-cursor" aria-hidden="true" />
              </span>
              <span className="sr-only">AI & Full Stack Developer, AI & ML Developer, Web Developer, Mobile App Developer, PR head @devlinkhub, Tech Community Organizer</span>
            </div>

            {/* Clean Bio without college overload */}
            <ScrollTypewriter as="p" text="B.Tech Information Technology student building production-grade, cloud-deployed systems with Next.js, React, Node.js, Express, FastAPI, and Google Cloud Vertex AI." speed={8} delay={180} className="hero-description text-gray-300 text-base sm:text-lg font-medium mb-8 max-w-xl leading-relaxed" />

            {/* Primary Action Buttons */}
            <div className="hero-actions flex flex-wrap gap-4 mb-10">
              <a 
                href="#projects" 
                onClick={() => playCyberBeep(700, 'sine')}
                className="hero-action neo-btn px-7 py-4 text-sm font-black"
              >
                EXPLORE PROJECTS <i className="fa-solid fa-arrow-down ml-1"></i>
              </a>

              <a 
                href="#contact" 
                onClick={() => playCyberBeep(850, 'sine')}
                className="hero-action neo-btn-outline px-7 py-4 text-sm font-black border-[#10b981] text-[#10b981] !shadow-[4px_4px_0px_#10b981] hover:!bg-[#10b981] hover:!text-black"
              >
                GET IN TOUCH <i className="fa-regular fa-paper-plane ml-1"></i>
              </a>

              <a 
                href={resumeData.personal.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                onClick={() => playCyberBeep(1000, 'sine')}
                className="hero-action neo-btn-outline px-5 py-4 text-sm font-bold border-white text-white !shadow-[4px_4px_0px_#fff] hover:!bg-white hover:!text-black"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin text-lg"></i>
              </a>

              <a 
                href={resumeData.personal.github} 
                target="_blank" 
                rel="noreferrer" 
                onClick={() => playCyberBeep(1100, 'sine')}
                className="hero-action neo-btn-outline px-5 py-4 text-sm font-bold border-white text-white !shadow-[4px_4px_0px_#fff] hover:!bg-white hover:!text-black"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github text-lg"></i>
              </a>
            </div>

          </ScrollReveal>

          {/* Right Column: Photo Card */}
          <ScrollReveal className="hero-visual-column flex flex-col items-center justify-center" delay={140} style={{ '--panel-accent': '#3b82f6' }}>
            
            {/* Nilesh Profile Photo with Neo-Brutalist Frame */}
            <div className="hero-photo-shell relative group w-full max-w-[360px]">
              {/* Corner crosshairs */}
              <div className="hero-photo-crosshair absolute -top-3 -left-3 text-[#3b82f6] font-mono font-bold text-lg select-none z-10" aria-hidden="true">+</div>
              <div className="hero-photo-crosshair absolute -top-3 -right-3 text-[#3b82f6] font-mono font-bold text-lg select-none z-10" aria-hidden="true">+</div>
              <div className="hero-photo-crosshair absolute -bottom-3 -left-3 text-[#3b82f6] font-mono font-bold text-lg select-none z-10" aria-hidden="true">+</div>
              <div className="hero-photo-crosshair absolute -bottom-3 -right-3 text-[#3b82f6] font-mono font-bold text-lg select-none z-10" aria-hidden="true">+</div>

              {/* Photo Box */}
              <div className="hero-photo-frame p-2">
                <span className="hero-frame-runner" aria-hidden="true" />
                <div className="hero-photo-surface relative border-2 border-black overflow-hidden bg-[#0f0f13]">
                  <img 
                    src="/nilesh.jpeg" 
                    alt="Nilesh Verma" 
                    className="hero-profile-image w-full h-auto object-cover contrast-110"
                    onError={(e) => { 
                      if (!e.target.dataset.tried) {
                        e.target.dataset.tried = 'true';
                        e.target.src = '/nilesh.jpg';
                      }
                    }} 
                  />
                </div>
              </div>
            </div>

          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};

export default Hero;
