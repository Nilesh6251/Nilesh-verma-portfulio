import { resumeData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';
import { navigateToSection } from '../utils/navigation';
import nileshProfileImage from '../assets/nilesh-profile-transparent.png';

const Hero = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      className="hero-shell relative min-h-screen flex flex-col justify-center pt-24 pb-16"
    >
      <div className="hero-background-grid" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="hero-layout grid gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Headlines & Bio */}
          <ScrollReveal className="hero-copy" style={{ '--panel-accent': '#3b82f6' }}>
            <span className="hero-handwritten-note">my name is</span>
            {/* Availability Pill */}
            <div className="hero-availability inline-flex items-center gap-2 mb-6 px-3 py-1.5 border-2 border-[#10b981] bg-[#10b981] text-black font-['Fira_Code'] font-bold text-xs uppercase shadow-[3px_3px_0px_#000]">
              <span className="w-2 h-2 rounded-full bg-black animate-ping"></span>
              SEEKING SOFTWARE DEVELOPMENT INTERNSHIPS
            </div>

            {/* Main Headline */}
            <h1 className="hero-name mb-4" aria-label="Nilesh Verma">
              <span className="hero-name-line hero-name-first" aria-hidden="true">NILESH</span>
              <span className="hero-name-line hero-name-last" aria-hidden="true">
                <span className="hero-name-last-layer hero-name-foreground" aria-hidden="true">VERMA<span className="hero-name-period" /></span>
              </span>
            </h1>

            <div className="hero-role h-14 sm:h-16 flex items-center mb-6 overflow-visible" aria-label="Professional title">
              <span className="hero-role-text text-2xl sm:text-4xl font-extrabold text-[#3b82f6] text-outline font-['Space_Grotesk'] tracking-wide" aria-hidden="true">
                AI &amp; Full Stack Developer
              </span>
            </div>

            {/* Clean Bio without college overload */}
            <p className="hero-description text-gray-300 text-base sm:text-lg font-medium mb-8 max-w-xl leading-relaxed">I build full-stack and AI products with React, Next.js, Node.js, FastAPI and Google Cloud.</p>

            {/* Primary Action Buttons */}
            <div className="hero-actions flex flex-wrap gap-4 mb-10">
              <a 
                href="#projects" 
                onClick={(event) => navigateToSection(event, 'projects')}
                className="hero-action neo-btn px-7 py-4 text-sm font-black"
              >
                EXPLORE WORK <i className="fa-solid fa-arrow-down ml-1"></i>
              </a>

              <a 
                href="#contact" 
                onClick={(event) => navigateToSection(event, 'contact')}
                className="hero-action neo-btn-outline px-7 py-4 text-sm font-black border-[#10b981] text-[#10b981] !shadow-[4px_4px_0px_#10b981] hover:!bg-[#10b981] hover:!text-black"
              >
                GET IN TOUCH <i className="fa-regular fa-paper-plane ml-1"></i>
              </a>

              <button type="button" onClick={onOpenResume} className="hero-action hero-resume-button">
                VIEW RESUME <i className="fa-regular fa-file-lines ml-1" aria-hidden="true"></i>
              </button>

              <a 
                href={resumeData.personal.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="hero-action hero-social-link hero-social-link-linkedin neo-btn-outline px-5 py-4 text-sm font-bold border-white text-white !shadow-[4px_4px_0px_#fff]"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin text-lg"></i>
              </a>

              <a 
                href={resumeData.personal.github} 
                target="_blank" 
                rel="noreferrer" 
                className="hero-action hero-social-link hero-social-link-github neo-btn-outline px-5 py-4 text-sm font-bold border-white text-white !shadow-[4px_4px_0px_#fff]"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github text-lg"></i>
              </a>
            </div>

          </ScrollReveal>

          {/* Right Column: Photo Card */}
          <ScrollReveal className="hero-visual-column flex flex-col items-center justify-start" delay={140} style={{ '--panel-accent': '#3b82f6' }}>
            
            {/* Nilesh Profile Photo with Neo-Brutalist Frame */}
            <div className="hero-photo-shell relative group w-full max-w-[360px]">
              <div className="hero-photo-frame">
                <div className="hero-photo-surface relative">
                  <img 
                    src={nileshProfileImage}
                    alt="Nilesh Verma" 
                    width={874}
                    height={1399}
                    fetchPriority="high"
                    decoding="async"
                    className="hero-profile-image w-full h-auto object-contain"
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
