import { useState, useEffect } from 'react';
import { playCyberBeep } from '../utils/audio';

const Navbar = ({ onOpenResume }) => {
  const isSubPage = window.location.pathname.startsWith('/projects/') || window.location.pathname.startsWith('/services/');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(isSubPage ? '' : 'home');

  useEffect(() => {
    const sections = ['home', 'about', 'services', 'stack', 'projects', 'experience', 'contact'];
    let frameId;

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 60);
        if (isSubPage) {
          setActiveSection('');
          return;
        }
        let current = 'home';
        sections.forEach((sectionId) => {
          const element = document.getElementById(sectionId);
          if (element && window.scrollY >= element.offsetTop - 220) current = sectionId;
        });
        setActiveSection(current);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isSubPage]);

  const navLinks = [
    { id: 'home', label: 'Home', accent: '#3b82f6', tint: 'rgba(59, 130, 246, .12)' },
    { id: 'about', label: 'About', accent: '#a855f7', tint: 'rgba(168, 85, 247, .12)' },
    { id: 'services', label: 'Services', accent: '#06b6d4', tint: 'rgba(6, 182, 212, .12)' },
    { id: 'stack', label: 'Tech Stack', accent: '#10b981', tint: 'rgba(16, 185, 129, .12)' },
    { id: 'projects', label: 'Projects', accent: '#facc15', tint: 'rgba(250, 204, 21, .12)' },
    { id: 'experience', label: 'Experience', accent: '#f97316', tint: 'rgba(249, 115, 22, .12)' },
    { id: 'contact', label: 'Contact', accent: '#ec4899', tint: 'rgba(236, 72, 153, .12)' },
  ];
  const sectionHref = (sectionId) => `${isSubPage ? '/' : ''}#${sectionId}`;

  const handleNavClick = (sectionId) => {
    playCyberBeep(700, 'sine', 0.04);
    setActiveSection(sectionId);
    setMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${scrolled ? 'bg-[#0a0a0c] border-b-2 border-zinc-800 shadow-[0_4px_20px_rgba(0,0,0,0.8)]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          
          {/* Logo */}
          <a 
            href={sectionHref('home')}
            onClick={() => playCyberBeep(900, 'sine', 0.05)}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 flex items-center justify-center bg-[#3b82f6] text-black font-black text-lg border-2 border-black shadow-[3px_3px_0px_#000] group-hover:scale-105 transition-transform">
              NV
            </div>
            <div className="hidden sm:block">
              <span className="font-extrabold text-white text-lg uppercase tracking-wider">
                Nilesh<span className="text-[#3b82f6]">.</span>Verma
              </span>
              <span className="block text-[10px] font-['Fira_Code'] font-bold text-gray-400">
                AI & FULL-STACK DEV
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-4">
            {navLinks.map(link => (
              <a 
                key={link.id} 
                href={sectionHref(link.id)}
                onClick={() => handleNavClick(link.id)}
                aria-current={activeSection === link.id ? 'page' : undefined}
                style={{ '--nav-accent': link.accent, '--nav-tint': link.tint }}
                className={`nav-link font-['Fira_Code'] font-bold uppercase tracking-wider text-xs px-3 py-1.5 ${activeSection === link.id ? 'nav-link-active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            {/* Resume Button */}
            <button 
              onClick={() => {
                playCyberBeep(800, 'triangle', 0.05);
                onOpenResume();
              }}
              className="px-3.5 py-1.5 border-2 border-[#facc15] bg-[#facc15]/10 text-[#facc15] font-['Fira_Code'] font-bold text-xs uppercase shadow-[2px_2px_0px_#facc15] hover:bg-[#facc15] hover:text-black transition-all flex items-center gap-1.5"
            >
              <i className="fa-regular fa-file-lines text-xs"></i>
              <span>RESUME</span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button 
              onClick={() => {
                playCyberBeep(600, 'sine', 0.03);
                setMenuOpen(!menuOpen);
              }} 
              className="lg:hidden p-2 text-white border-2 border-white hover:bg-white hover:text-black transition-colors" 
              aria-label="Toggle Menu"
            >
              <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0f0f13] border-b-4 border-[#3b82f6] p-4 flex flex-col gap-2">
          {navLinks.map(link => (
            <a 
              key={link.id} 
              href={sectionHref(link.id)}
              onClick={() => handleNavClick(link.id)} 
              aria-current={activeSection === link.id ? 'page' : undefined}
              style={{ '--nav-accent': link.accent, '--nav-tint': link.tint }}
              className={`nav-link w-full justify-between py-2.5 px-4 font-['Fira_Code'] font-bold uppercase tracking-wider text-xs ${activeSection === link.id ? 'nav-link-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
