import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { resumeData } from './data/portfolioData';
import { servicesData, getServiceBySlug } from './data/servicesData';
import { toolsSkillsCategories } from './data/toolsSkillsData';
import profilePhoto from './assets/nilesh-profile-transparent.png';
import apexHero from './assets/apex-showroom-hero.webp';
import apexWedding from './assets/apex-showroom-wedding.webp';
import apexEvent from './assets/apex-showroom-event.webp';
import apexMobile from './assets/apex-showroom-mobile.webp';

const projectSlugs = { MediSync: 'medisync', FasalSathi: 'fasalsathii', KisanSetu: 'kisansetu', 'Safe Ride Guardian': 'safe-ride-guardian', 'DairyGuard AI': 'dairyguard-ai', 'Apex Photo Club': 'apex-photo-club' };
const projectWebsites = { 'Apex Photo Club': 'https://apexphotoclub.in/' };
const narratives = {
  MediSync: { challenge: 'Prescription details, medication schedules and patient guidance can be hard to keep together. MediSync brings those needs into one connected healthcare application.', approach: 'The product combines prescription scanning, medication reminders and AI Nurse assistance across patient, doctor and caregiver workflows.', outcome: 'A connected-care application concept, with the project scope centered on clearer medication and support workflows.' },
  FasalSathi: { challenge: 'Crop health, weather context and farming recommendations are more useful when they can be considered together.', approach: 'FasalSathi combines crop disease detection, farming recommendations and weather updates in an agriculture-focused application.', outcome: 'An AI agriculture project presented around crop analysis and farmer guidance.' },
  KisanSetu: { challenge: 'Agricultural procurement involves several steps, from registration and slot selection to queue and payment status.', approach: 'KisanSetu brings farmer registration, smart slot booking, queue management and payment tracking into one digital platform.', outcome: 'A procurement workflow designed to make each step visible to the farmer.' },
  'Safe Ride Guardian': { challenge: 'Rider safety can depend on communicating useful information when a rider needs help.', approach: 'The IoT prototype connects smart-helmet hardware and a mobile application, with accident detection and emergency SOS as core features.', outcome: 'A connected rider-safety prototype; detection and emergency workflows are illustrative and require real-world validation.' },
  'DairyGuard AI': { challenge: 'Clinical mastitis indicators can be distributed across productive, reproductive, clinical and demographic livestock records, making useful patterns difficult to interpret.', approach: 'The credited research workflow assembles and prepares multi-source, time-windowed herd data, evaluates ensemble tree classifiers, then uses consensus feature ranking and interaction analysis to surface a smaller, interpretable indicator set.', outcome: 'A research-led, explainable mastitis detection workflow. The published evaluation figures belong to the original GSSI implementation and have not been independently reproduced for this portfolio entry.' },
  'Apex Photo Club': { challenge: 'A photography portfolio should make a broad collection of images easy to explore.', approach: 'The site presents photography through responsive galleries, category filters and an interactive lightbox.', outcome: 'A responsive photography portfolio that keeps the photographs central to the experience.' },
};
const accentFor = (title) => ({ MediSync: '#777486', FasalSathi: '#738372', KisanSetu: '#95845a', 'Safe Ride Guardian': '#9a765f', 'DairyGuard AI': '#788b73', 'Apex Photo Club': '#6f858d' }[title] || '#738372');
const routeFor = (project) => `/projects/${projectSlugs[project.title] || project.title.toLowerCase().replaceAll(' ', '-')}`;
const external = (url = '') => /^https?:\/\//i.test(url);
const homepageServices = servicesData.filter((service) => service.slug !== 'brand-identity');
const navSections = [['About', 'about'], ['Work', 'work'], ['Services', 'services'], ['Notes', 'skills'], ['Journey', 'journey'], ['Contact', 'contact']];
const credentialsForPortfolio = [
  ...resumeData.certifications,
  {
    title: 'PromptWars × DevLinkHub',
    issuer: 'Google for Developers',
    date: '15 December 2026',
    subtitle: 'Certificate of Appreciation · Organiser',
    verificationUrl: 'https://certificate.hack2skill.com/verify/2026H2S08PWC-032-O00004',
  },
];

function Eyebrow({ number, children }) { return <div className="cr-eyebrow"><span>{number}</span><b>{children}</b></div>; }

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(() => window.location.hash.slice(1));
  const href = (id) => window.location.pathname === '/' ? `#${id}` : `/#${id}`;
  useEffect(() => {
    const syncHash = () => setActiveId(window.location.hash.slice(1));
    window.addEventListener('hashchange', syncHash);
    const targets = navSections.map(([, id]) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window) || targets.length === 0) return () => window.removeEventListener('hashchange', syncHash);
    const syncViewport = () => {
      const marker = window.innerHeight * 0.42;
      const active = targets.map((target) => ({ target, rect: target.getBoundingClientRect() }))
        .filter(({ rect }) => rect.top <= marker && rect.bottom > window.innerHeight * 0.18)
        .sort((a, b) => b.rect.top - a.rect.top)[0];
      setActiveId(active?.target.id || (window.scrollY < 80 ? 'home' : ''));
    };
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight)) syncViewport();
    }, { rootMargin: '-18% 0px -65% 0px', threshold: [0, 0.15, 0.35] });
    targets.forEach((target) => observer.observe(target));
    syncViewport();
    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', syncHash);
    };
  }, []);
  return <header className="cr-header">
    <a className="cr-mark" href="/#home" aria-label="Nilesh Verma, home">NV</a>
    <nav id="creative-primary-nav" className={`cr-nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">{navSections.map(([label, id]) => <a className={activeId === id ? 'active' : ''} aria-current={activeId === id ? 'location' : undefined} href={href(id)} key={id} onClick={() => { setActiveId(id); setMenuOpen(false); }}>{label}</a>)}<a className="cr-resume-link" href="/resume/nilesh-verma-resume-2026.pdf" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Résumé</a></nav>
    <button className={`cr-menu-button ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation" aria-controls="creative-primary-nav" aria-expanded={menuOpen}><span /><span /></button>
  </header>;
}

function Footer() { return <footer className="cr-footer cr-wrap"><p className="cr-hand">Made with care, coffee and a few too many browser tabs.</p><a className="cr-footer-name" href="/#home">NILESH VERMA<span>.</span></a><div className="cr-footer-base"><span>© {new Date().getFullYear()} · PERSONAL PORTFOLIO</span><div><a href="https://github.com/Nilesh6251" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/nilesh-verma-9845a3266" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="/resume/nilesh-verma-resume-2026.pdf" target="_blank" rel="noreferrer">Resume ↗</a></div></div></footer>; }

function ProjectVisual({ project }) {
  if (project.title === 'Apex Photo Club') return <div className="cr-apex-visual"><img className="cr-apex-main" src={apexHero} alt="Apex Photo Club website preview" loading="lazy" /><div className="cr-apex-thumbs"><img src={apexWedding} alt="Apex wedding photography" loading="lazy" /><img src={apexEvent} alt="Apex event photography" loading="lazy" /><img src={apexMobile} alt="Apex mobile portfolio preview" loading="lazy" /></div><span className="cr-photo-caption">APEX PHOTO CLUB / PHOTOGRAPHY PORTFOLIO</span></div>;
  const colors = { MediSync: ['Prescription', 'Reminders', 'AI Nurse'], FasalSathi: ['Crop scan', 'Guidance', 'Weather'], KisanSetu: ['Register', 'Book slot', 'Track status'], 'Safe Ride Guardian': ['Helmet sensors', 'Mobile app', 'SOS support'], 'DairyGuard AI': ['Livestock Data', 'ML Detection', 'Explainable Insights'] };
  const script = project.title === 'DairyGuard AI' ? 'From livestock data to health insights' : 'from a real need, to a working flow';
  const footer = project.title === 'DairyGuard AI' ? 'PYTHON · LIGHTGBM · XGBOOST' : project.tags.slice(0, 3).join(' · ');
  return <div className="cr-project-diagram" style={{ '--project-accent': accentFor(project.title) }} aria-label={`${project.title} workflow overview`}><div className="cr-diagram-head"><span>PROJECT FIELD NOTES</span><span>{project.badge?.split('·')[0]?.trim()}</span></div><p className="cr-diagram-script">{script}</p><h3>{project.title}</h3><div className="cr-flow">{(colors[project.title] || ['Explore', 'Design', 'Build']).map((step, index) => <div key={step}><i>0{index + 1}</i><b>{step}</b>{index < 2 && <span aria-hidden="true">→</span>}</div>)}</div><div className="cr-diagram-base"><span>{footer}</span><span>PROJECT NOTES ↗</span></div></div>;
}

function ProjectSpread({ project, index }) {
  const href = routeFor(project);
  return <article className="cr-project-spread" style={{ '--project-paper': accentFor(project.title) }}>
    <div className="cr-project-copy"><div className="cr-project-meta"><span>{String(index + 1).padStart(2, '0')} / SELECTED WORK</span><span>{project.badge?.split('·')[0]?.trim()}</span></div><h3><a href={href}>{project.title}<i>.</i></a></h3><p className="cr-project-sub">{project.sub}</p><p>{project.desc}</p><div className="cr-project-actions"><a className="cr-underlined-link" href={href}>Read the case study <span>↗</span></a>{project.github && <a className="cr-project-secondary" href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}{projectWebsites[project.title] && <a className="cr-project-secondary" href={projectWebsites[project.title]} target="_blank" rel="noreferrer">Visit website ↗</a>}</div><div className="cr-project-tags">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div></div>
    <a className="cr-project-visual-link" href={href} aria-label={`Open ${project.title} case study`}><ProjectVisual project={project} /><span className="cr-tape" aria-hidden="true" /></a>
  </article>;
}

function AboutSection() {
  return <section className="cr-about cr-wrap" id="about"><div className="cr-about-heading"><div><Eyebrow number="02">a little more about me</Eyebrow><h2>ABOUT <span>ME.</span></h2></div></div><div className="cr-about-tabs"><a href="#about-bio">● MAIN BIO</a><a href="#about-story">◆ THE STORY</a><a href="#about-work">✳ WHAT I DO</a></div>
    <article className="cr-paper cr-bio-paper" id="about-bio"><span className="cr-sticker yellow">MAIN BIO</span><p className="cr-lead">I’m an AI &amp; Full-Stack Developer studying Information Technology, interested in making complex ideas practical, useful and easy to work with.</p><div className="cr-bio-columns"><p>I build across the product—from responsive interfaces and mobile apps to APIs, data layers and cloud deployment. My work explores computer vision, LLMs, retrieval systems and automation.</p><p>Outside software, I lead public relations at DevLinkHub, building partnerships and connecting technology organizations with developer communities through workshops and hackathons.</p></div><div className="cr-note-yellow">CURRENTLY EXPLORING<br /><strong>LLMs · RAG · AI AGENTS</strong></div><span className="cr-paper-number">Bhopal, India / 01</span></article>
    <div className="cr-about-bottom"><article className="cr-paper cr-story-paper" id="about-story"><span className="cr-sticker pink">THE STORY</span><p className="cr-hand">people before pixels ↗</p><h3>Start with the person on the other side.</h3><p>I like work that makes a real task feel clearer. That means asking better questions early, understanding the constraints around a problem and paying attention to the moments that are easy to skip.</p><p>I move between design and engineering, sketching a direction, testing the flow and refining it until the important details feel natural.</p></article><article className="cr-paper cr-work-paper" id="about-work"><span className="cr-sticker blue">WHAT I DO</span><h3>A few things I keep coming back to.</h3><ul><li>AI &amp; full-stack development</li><li>Real-world product engineering</li><li>Technical community building</li><li>Learning by making</li></ul><div className="cr-about-facts"><span><small>STUDYING</small>B.Tech · IT</span><span><small>GRADUATION</small>Expected 2028</span><span><small>BASED IN</small>Bhopal, India</span><span><small>FOCUS</small>AI · Full-stack · Cloud</span></div></article></div>
  </section>;
}

function ServicesSection() {
  const layoutRef = useRef(null);
  useEffect(() => {
    const node = layoutRef.current;
    if (!node) return undefined;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('is-in-view');
      return undefined;
    }
    node.classList.add('is-ready');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-in-view');
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <section className="cr-services cr-wrap" id="services"><div className="cr-services-layout" ref={layoutRef}>
    <div className="cr-services-heading"><span className="cr-services-kicker">SERVICES / DIGITAL PRODUCTS</span><h2>Digital<br /><em>solutions.</em></h2><p>Digital experiences, built with purpose.</p></div>
    <nav className="cr-service-list" aria-label="Digital services">{homepageServices.map((service, index) => <a href={`/services/${service.slug}`} className="cr-service-row" key={service.slug} style={{ '--row-index': index }}><span><b>{service.slug === 'video-editing-motion-graphics' ? 'Video Editing' : service.title}</b><small>{service.description}</small></span><i aria-hidden="true">↗</i></a>)}</nav>
  </div></section>;
}

function ExperienceSection() {
  const sectionRef = useRef(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const entries = [...section.querySelectorAll('.cr-timeline > article')];
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    section.classList.add('is-reveal-ready');
    const observer = new IntersectionObserver((observations) => {
      observations.forEach((observation) => {
        if (!observation.isIntersecting) return;
        observation.target.classList.add('is-visible');
        observer.unobserve(observation.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    entries.forEach((entry) => observer.observe(entry));
    return () => observer.disconnect();
  }, []);

  const entries = [
    { date: 'CURRENT', role: 'Public Relations Head (PR Head)', org: 'DevLinkHub · Developer Community', note: 'Leading public relations, partnerships, sponsorship outreach and brand communication for community events and initiatives.' },
    { date: 'COMMUNITY / TECH', role: 'Hackathon Participant & 2× Winner', org: 'Community & Technical Experience', highlight: true, note: 'Participated in 8+ hackathons, securing two victories through innovative problem-solving, rapid prototyping, technical implementation and team collaboration.' },
    ...resumeData.experience.map((item) => ({ date: item.period, role: item.role, org: item.company, note: item.highlights.join(' ') })),
    { date: 'UNDATED', role: 'GeeksforGeeks Campus Ambassador', org: 'GeeksforGeeks · Campus Mantri Program', note: 'Represented GeeksforGeeks on campus, promoting technical learning and student participation in developer initiatives.' },
    { date: 'MAY 2025', role: 'AWS Academy Cloud Foundations', org: 'Amazon Web Services (AWS) · AWS Academy', note: 'Completed foundations training in AWS core services, cloud architecture, security, networking, storage and pricing.' },
  ];

  return <section className="cr-journey cr-wrap" id="journey" ref={sectionRef}>
    <div className="cr-journey-intro"><Eyebrow number="06">roles, community &amp; learning</Eyebrow><h2>Experience<br /><em>&amp; education.</em></h2><p>Roles, learning and the communities that keep me moving.</p></div>
    <div className="cr-timeline">{entries.map((item, index) => <article key={`${item.role}-${index}`} style={{ '--entry-index': index }}><span className="cr-timeline-no">0{index + 1}</span><div><small>{item.date}</small><h3>{item.highlight ? <>Hackathon Participant &amp; <span className="cr-timeline-accent">2× Winner</span></> : item.role}</h3><b>{item.org}</b>{item.highlight && <strong className="cr-timeline-highlight"><span>8+</span> Hackathons <i>|</i> <span>2</span> Wins</strong>}<p>{item.note}</p></div></article>)}</div>
  </section>;
}

function CertificatePreview({ certification, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return createPortal(<div className="cr-certificate-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="cr-certificate-dialog" role="dialog" aria-modal="true" aria-labelledby="cr-certificate-title">
      <header><div><span>CREDENTIAL PREVIEW</span><h2 id="cr-certificate-title">{certification.title}</h2></div><button ref={closeRef} type="button" onClick={onClose} aria-label="Close certificate preview">Close ×</button></header>
      {certification.image ? <img className="cr-certificate-image" src={certification.image} alt={`${certification.title} certificate`} /> : <div className="cr-certificate-unavailable"><span>ORIGINAL DOCUMENT</span><p>The original certificate image is not included in the available portfolio files.</p></div>}
      <div className="cr-certificate-details"><p><small>ISSUED BY</small>{certification.issuer}</p><p><small>DATE</small>{certification.date}</p><p><small>DETAIL</small>{certification.subtitle}</p>{certification.verificationUrl && <a href={certification.verificationUrl} target="_blank" rel="noreferrer">Verify credential ↗</a>}</div>
    </section>
  </div>, document.body);
}

function CredentialsSection({ onView }) {
  return <section className="cr-credentials cr-wrap" id="credentials"><div className="cr-credentials-layout">
    <div className="cr-credentials-heading"><Eyebrow number="07">verified learning &amp; recognition</Eyebrow><h2>Certifications<br /><em>&amp; achievements.</em></h2><p>Formal learning and practical work, collected along the way.</p></div>
    <div className="cr-credential-list">{credentialsForPortfolio.map((item, index) => <article key={item.title}><span className="cr-credential-index">0{index + 1}</span><div className="cr-credential-copy"><small>{item.issuer} · {item.date}</small><h3>{item.title}</h3><p>{item.subtitle}</p></div><div className="cr-credential-actions"><button type="button" onClick={() => onView(item)}>View ↗</button>{item.verificationUrl && <a href={item.verificationUrl} target="_blank" rel="noreferrer">Verify</a>}</div></article>)}</div>
  </div><div className="cr-achievements"><h3>Also worth a note <span>↘</span></h3>{resumeData.achievements.map((item) => <article className={item.highlight ? 'cr-achievement-featured' : undefined} key={item.title}><strong>{item.highlight ? <><span className="cr-achievement-times">2×</span> Hackathon Winner</> : item.title}</strong><p>{item.desc}</p></article>)}</div></section>;
}

function HomePage() {
  const [copied, setCopied] = useState(false);
  const [openCertificate, setOpenCertificate] = useState(null);
  const copyEmail = async () => { try { await navigator.clipboard.writeText(resumeData.personal.email); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { window.location.href = `mailto:${resumeData.personal.email}`; } };
  return <main><section className="cr-hero cr-wrap" id="home"><div className="cr-hero-copy"><Eyebrow number="PORTFOLIO / 2026">a small introduction</Eyebrow><p className="cr-hand cr-hero-hand">Hi, I’m Nilesh <span>↙</span></p><h1>NILESH<br /><span>VERMA</span><i>.</i></h1><p className="cr-role">AI &amp; FULL-STACK DEVELOPER <span>·</span> B.TECH IT</p><p className="cr-hero-desc">I build useful digital products—web experiences, mobile applications and AI workflows that bring a complex idea into focus.</p><div className="cr-hero-buttons"><a className="cr-button dark" href="#work">Explore my work <span>↘</span></a><a className="cr-button paper" href="/resume/nilesh-verma-resume-2026.pdf" target="_blank" rel="noreferrer">View résumé <span>↗</span></a></div><div className="cr-hero-links"><a href="https://github.com/Nilesh6251" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/nilesh-verma-9845a3266" target="_blank" rel="noreferrer">LinkedIn ↗</a><span>Bhopal, India</span></div></div><div className="cr-portrait-column"><span className="cr-portrait-caption">THE PERSON BEHIND THE PIXELS</span><figure className="cr-portrait"><img src={profilePhoto} alt="Nilesh Verma" fetchPriority="high" /><figcaption>01 / NV · building with intention ↗</figcaption></figure><span className="cr-hand cr-portrait-note">WEB · AI · PRODUCT</span></div></section>
    <AboutSection />
    <section className="cr-work cr-wrap" id="work"><div className="cr-work-title"><div><p className="cr-hand">explore my work!</p><Eyebrow number="03">projects in focus</Eyebrow><h2>Work<span>.</span></h2></div><p>Experiments and community-minded tools. Open a project to see what went into building it.</p></div><div className="cr-project-list">{resumeData.projects.map((project, index) => <ProjectSpread key={project.title} project={project} index={index} />)}</div></section>
    <ServicesSection />
    <section className="cr-skills cr-wrap" id="skills"><div className="cr-section-intro"><Eyebrow number="05">tools I reach for</Eyebrow><h2>TOOLS &amp; <span>SKILLS.</span></h2><p>Technologies I use to move from an idea to a dependable product.</p></div><div className="cr-skills-grid">{toolsSkillsCategories.map((category, index) => <article className={`cr-skill-paper skill-${index}`} key={category.id}><span className="cr-skill-index">0{index + 1}</span><h3>{category.title.toLowerCase()}</h3><div>{category.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div></section>
    <ExperienceSection />
    <CredentialsSection onView={setOpenCertificate} />
    <section className="cr-contact cr-wrap" id="contact"><Eyebrow number="08">say hi</Eyebrow><div className="cr-contact-grid"><div><span className="cr-contact-label">LET’S TALK</span><h2>CONTACT<span>.</span></h2><p>Got a project, a hard problem, or want to talk about an opportunity? Send me a note—I’d be glad to hear what you’re working on.</p><span className="cr-availability"><i />Open to opportunities &amp; collaborations</span><div className="cr-contact-place">Bhopal, Madhya Pradesh, India<small>Available for remote collaboration</small></div></div><div className="cr-contact-paper"><span className="cr-paper-kicker">A NOTE IS A GOOD PLACE TO START</span><a className="cr-email" href={`mailto:${resumeData.personal.email}`}>{resumeData.personal.email} ↗</a><div className="cr-contact-actions"><a href={`mailto:${resumeData.personal.email}`}>Send email ↗</a><button onClick={copyEmail}>{copied ? 'Copied!' : 'Copy address'}</button></div><div className="cr-contact-social"><a href="https://www.linkedin.com/in/nilesh-verma-9845a3266" target="_blank" rel="noreferrer"><b>LinkedIn</b><span>Professional network ↗</span></a><a href="https://github.com/Nilesh6251" target="_blank" rel="noreferrer"><b>GitHub</b><span>Code &amp; open-source ↗</span></a></div></div></div></section>
    {openCertificate && <CertificatePreview certification={openCertificate} onClose={() => setOpenCertificate(null)} />}
  </main>;
}

function CaseStudy({ project }) {
  const index = resumeData.projects.findIndex((item) => item.title === project.title);
  const previous = resumeData.projects[(index - 1 + resumeData.projects.length) % resumeData.projects.length];
  const next = resumeData.projects[(index + 1) % resumeData.projects.length];
  const story = narratives[project.title];
  return <main className="cr-case cr-wrap"><a className="cr-back" href="/#work">← Back to selected work</a><section className="cr-case-intro"><Eyebrow number={`PROJECT / ${String(index + 1).padStart(2, '0')}`}>{project.badge?.split('·')[0]}</Eyebrow><p className="cr-hand">{project.sub}</p><h1>{project.title}<span>.</span></h1><p className="cr-case-desc">{project.desc}</p><div className="cr-case-actions">{project.github && <a className="cr-button dark" href={project.github} target="_blank" rel="noreferrer">GitHub repository ↗</a>}{projectWebsites[project.title] && <a className="cr-button paper" href={projectWebsites[project.title]} target="_blank" rel="noreferrer">Visit website ↗</a>}{project.title === 'Apex Photo Club' && <a className="cr-button paper" href="https://www.instagram.com/apexphotoclub/" target="_blank" rel="noreferrer">Instagram ↗</a>}</div></section><div className="cr-case-facts"><article><small>PROJECT</small><b>{project.title}</b></article><article><small>CATEGORY</small><b>{project.badge?.split('·')[0]}</b></article><article><small>PRODUCT FOCUS</small><b>{project.sub}</b></article><article><small>TECHNOLOGY</small><b>{project.techStackText}</b></article></div><figure className="cr-case-art"><ProjectVisual project={project} /><figcaption>{project.title === 'Apex Photo Club' ? 'Selected images from the live portfolio.' : 'Editorial workflow overview based on the project description; not a product screenshot.'}</figcaption></figure><section className="cr-case-section"><div><Eyebrow number="01">the challenge</Eyebrow><h2>What needed<br /><em>to work better?</em></h2></div><div><p className="cr-lead">{story.challenge}</p><h3>THE APPROACH</h3><p>{story.approach}</p></div></section><section className="cr-case-section cr-case-workflow"><div><Eyebrow number="02">the workflow</Eyebrow><h2>From need<br /><em>to a clear flow.</em></h2></div><div>{[story.approach, ...project.techDeepDive.map((item) => `${item.label}: ${item.detail}`)].map((line, i) => <article key={line}><span>0{i + 1}</span><p>{line}</p></article>)}</div></section>{project.researchCredit && <section className="cr-case-section cr-research-credit"><div><Eyebrow number="03">research attribution</Eyebrow><h2>Source<br /><em>&amp; context.</em></h2></div><div><p className="cr-lead">{project.researchCredit}</p><a className="cr-underlined-link" href={project.researchSource} target="_blank" rel="noreferrer">Read the original GSSI research ↗</a></div></section>}<section className="cr-case-outcome"><Eyebrow number={project.researchCredit ? '04' : '03'}>what came together</Eyebrow><p>{story.outcome}</p><div className="cr-case-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></section><nav className="cr-project-nav" aria-label="Project navigation"><a href={routeFor(previous)}><small>PREVIOUS PROJECT</small><b>← {previous.title}</b></a><a href={routeFor(next)}><small>NEXT PROJECT</small><b>{next.title} →</b></a></nav></main>;
}

function ServiceArtwork({ service }) {
  return <div className="cr-service-paper" style={{ '--service-accent': '#7b8978' }}><div><span>SERVICE NOTES / {service.number}</span><span>FIELD GUIDE ↗</span></div><p className="cr-hand">a few ways to make it useful</p><h2>{service.title}<i>.</i></h2><ul>{service.expect.slice(0, 4).map((item, index) => <li key={typeof item === 'string' ? item : item.title}><span>0{index + 1}</span>{typeof item === 'string' ? item : item.title}</li>)}</ul><footer>PLAN / MAKE / REFINE <span>{service.number} — {service.title.toUpperCase()}</span></footer></div>;
}

function ServicePage({ service }) {
  const offers = service.expect.map((item) => typeof item === 'string' ? { title: item, description: '' } : item);
  const steps = service.workflow.map((item) => typeof item === 'string' ? { title: item, description: '' } : item);
  return <main className="cr-service-page cr-wrap" style={{ '--service-accent': '#7b8978' }}><a className="cr-back" href="/#services">← All services</a><section className="cr-service-hero"><div><Eyebrow number={`SERVICE / ${service.number}`}>{service.title}</Eyebrow><h1>{service.title}<span>.</span></h1><p>{service.intro}</p><a className="cr-button dark" href="/#contact">Discuss a project ↗</a><aside><span>HOW I THINK ABOUT IT</span><p>{service.description}</p><b className="cr-hand">purpose · details · useful outcomes</b></aside></div><ServiceArtwork service={service} /></section><section className="cr-service-body"><div className="cr-service-block"><div><Eyebrow number="01">what I can do</Eyebrow><h2>Good work starts<br /><em>with a clear scope.</em></h2></div><div>{offers.map((item, index) => <article key={`${item.title}-${index}`}><span>0{index + 1}</span><div><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}</div></article>)}</div></div><div className="cr-service-block"><div><Eyebrow number="02">a useful handoff</Eyebrow><h2>What you’ll<br /><em>take with you.</em></h2></div><ul className="cr-deliverables">{service.deliverables.map((item) => <li key={item}>↗ &nbsp;{item}</li>)}</ul></div><div className="cr-service-block"><div><Eyebrow number="03">how the work moves</Eyebrow><h2>Make it<br /><em>real, step by step.</em></h2></div><div className="cr-process">{steps.map((step, index) => <article key={`${step.title}-${index}`}><span>0{index + 1}</span><h3>{step.title}</h3>{step.description && <p>{step.description}</p>}</article>)}</div></div></section>{service.related.length > 0 && <section className="cr-related"><Eyebrow number="04">related work</Eyebrow><h2>Relevant <em>examples.</em></h2>{service.related.map((item) => <a href={item.url} key={`${item.title}-${item.url}`} target={external(item.url) ? '_blank' : undefined} rel={external(item.url) ? 'noreferrer' : undefined}><b>{item.title}</b><span>{item.note || item.category}</span><i>↗</i></a>)}</section>}<section className="cr-service-cta"><p className="cr-hand">have a project in mind?</p><h2>Let’s talk it through.</h2><a className="cr-button dark" href="/#contact">Start a conversation ↗</a></section></main>;
}

function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const service = path.startsWith('/services/') ? getServiceBySlug(path.split('/')[2]) : null;
  const project = path.startsWith('/projects/') ? resumeData.projects.find((item) => projectSlugs[item.title] === path.split('/')[2]) : null;
  useEffect(() => {
    let frameId = 0;
    const navigateToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) { window.scrollTo({ top: 0, behavior: 'instant' }); return; }
      let attempts = 0;
      const findTarget = () => {
        const target = document.getElementById(id);
        if (!target && attempts < 60) { attempts += 1; frameId = window.requestAnimationFrame(findTarget); return; }
        target?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      };
      frameId = window.requestAnimationFrame(findTarget);
    };
    navigateToHash();
    window.addEventListener('hashchange', navigateToHash);
    window.addEventListener('popstate', navigateToHash);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('hashchange', navigateToHash);
      window.removeEventListener('popstate', navigateToHash);
    };
  }, [path]);
  return <div className="creative-site"><Header />{service ? <ServicePage service={service} /> : project ? <CaseStudy project={project} /> : <HomePage />}<Footer /></div>;
}

export default App;
