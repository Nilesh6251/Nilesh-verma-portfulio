import { useEffect, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import { KisanSetuVisualization } from './KisanSetuShowcase';
import { navigateToContact } from '../utils/navigation';

const studySections = [
  {
    id: 'procurement-challenge', number: '01', title: 'THE PROCUREMENT CHALLENGE', eyebrow: 'FIELD CONTEXT', accent: '#facc15',
    content: 'Agricultural procurement can force farmers to repeat the same manual steps: register with a center, travel to check availability, wait without a clear queue position and follow up again for procurement or payment status. KisanSetu frames those touchpoints as one connected digital workflow designed to reduce unnecessary travel, waiting and fragmented updates.',
    details: ['Bring farmer registration into one access point', 'Make slot and queue status easier to understand', 'Keep procurement and payment status visible in the same journey'],
  },
  {
    id: 'farmer-registration', number: '02', title: 'FARMER REGISTRATION', eyebrow: 'IDENTITY + ACCESS', accent: '#3b82f6',
    content: 'The journey starts with a digital registration flow that gives the farmer a clear entry into the procurement system. Authentication and authorization are handled through JWT-protected REST API workflows, while the service layer is structured around FastAPI, SQLAlchemy and PostgreSQL.',
    details: ['Register once before requesting a procurement slot', 'Use protected access for farmer-facing actions', 'Keep the core record model ready for procurement tracking'],
    flow: ['FARMER DETAILS', 'SECURE ACCESS', 'PROCUREMENT PROFILE'],
  },
  {
    id: 'slot-booking', number: '03', title: 'SMART SLOT BOOKING', eyebrow: 'RESERVATION FLOW', accent: '#a855f7',
    content: 'Slot booking turns an uncertain visit into a planned request. A farmer can select an available procurement window, receive a booking reference and arrive with a clearer expectation of when the crop can be submitted. The interface keeps this step separate from the queue so the reservation remains easy to review.',
    details: ['Choose a procurement window', 'Create a traceable booking reference', 'Show the next action instead of another manual visit'],
    flow: ['AVAILABLE SLOTS', 'BOOK A WINDOW', 'CONFIRM VISIT'],
  },
  {
    id: 'digital-queue', number: '04', title: 'DIGITAL QUEUE MANAGEMENT', eyebrow: 'WAITING TIME VISIBILITY', accent: '#10b981',
    content: 'Once a slot is booked, KisanSetu represents the procurement queue as a visible system state. Farmers can follow their queue position and center status rather than relying only on physical line updates. The workflow is designed to give procurement teams a shared operational view as well.',
    details: ['Connect booking state to queue state', 'Surface center updates in a readable format', 'Keep status language direct for field use'],
    flow: ['BOOKED SLOT', 'QUEUE POSITION', 'CENTER STATUS'],
  },
  {
    id: 'crop-verification', number: '05', title: 'CROP VERIFICATION', eyebrow: 'CENTER WORKFLOW', accent: '#f97316',
    content: 'At the procurement center, crop verification is represented as a distinct step before completion. This keeps the operational workflow clear: a booking is not automatically the same as an accepted procurement. The platform can record the verification state and connect it to the farmer’s procurement history.',
    details: ['Review the crop at the procurement center', 'Record verification as an explicit state', 'Keep farmer and center updates aligned'],
  },
  {
    id: 'completion-payment', number: '06', title: 'PROCUREMENT COMPLETION & PAYMENT STATUS', eyebrow: 'TRACEABLE OUTCOME', accent: '#facc15',
    content: 'After verification, the procurement record moves to completion and the farmer can follow the associated payment status. KisanSetu makes that outcome part of the same digital journey, reducing the need to repeat the original registration, booking and queue context when checking what happened next.',
    details: ['Mark procurement completion clearly', 'Keep payment status connected to the record', 'Preserve a history that can be checked later'],
  },
  {
    id: 'what-i-built', number: '07', title: 'WHAT I BUILT', eyebrow: 'SYSTEM DIRECTION', accent: '#10b981',
    content: 'KisanSetu is presented as a centralized procurement platform with farmer registration, smart slot booking, digital queue management, crop verification, procurement tracking and payment status monitoring. Its documented backend direction uses Python, FastAPI, PostgreSQL, SQLAlchemy, REST APIs and JWT to keep the workflow modular and secure.',
    details: ['Python + FastAPI service layer', 'PostgreSQL persistence through SQLAlchemy', 'REST API workflows with JWT-protected access', 'Farmer-to-center procurement journey in one interface'],
  },
];

const KisanFlowDiagram = ({ items }) => (
  <div className="kisan-flow-diagram" aria-label={items.join(' to ')}>
    <svg className="kisan-flow-svg" viewBox="0 0 600 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M30 45 H570" className="kisan-study-flow-path" />
      <circle cx="30" cy="45" r="5" className="kisan-study-flow-dot" />
      <circle cx="300" cy="45" r="5" className="kisan-study-flow-dot kisan-study-flow-dot-delay" />
      <circle cx="570" cy="45" r="5" className="kisan-study-flow-dot kisan-study-flow-dot-delay-2" />
    </svg>
    <div className="kisan-flow-nodes">
      {items.map((item, index) => <div key={item} className="kisan-flow-node"><span>0{index + 1}</span><strong>{item}</strong></div>)}
    </div>
  </div>
);

const KisanSetuCaseStudy = () => {
  const [activeSection, setActiveSection] = useState(studySections[0].id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const sectionElements = studySections.map((section) => document.getElementById(section.id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, { rootMargin: '-22% 0px -62% 0px', threshold: [0, .2] });
    sectionElements.forEach((element) => observer.observe(element));

    let frameId;
    const updateProgress = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0);
      });
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  return (
    <main className="kisan-case-page pt-28 pb-20">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="portfolio-reveal" style={{ '--panel-accent': '#facc15' }}>
          <div className="kisan-case-hero border-2 border-[#facc15] bg-[#0f0f13] p-4 shadow-[8px_8px_0px_#facc15] sm:p-7">
            <div className="grid items-center gap-8 lg:grid-cols-[.95fr_1.05fr]">
              <div>
                <div className="inline-flex items-center gap-2 border-2 border-black bg-[#facc15] px-3 py-1 font-['Fira_Code'] text-xs font-bold uppercase text-black shadow-[3px_3px_0px_#000]"><i className="fa-solid fa-warehouse"></i> CASE FILE // KISANSETU</div>
                <h1 className="kisan-case-title mt-6 text-5xl font-black uppercase leading-[.9] text-white sm:text-7xl">KISANSETU</h1>
                <p className="mt-4 max-w-2xl font-['Fira_Code'] text-sm leading-relaxed text-gray-300 sm:text-base">A centralized agricultural procurement platform connecting farmers and procurement centers through registration, smart slot booking, queue management, procurement tracking and payment status monitoring.</p>
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[['BUILT FOR', 'FARMERS'], ['FOCUS', 'PROCUREMENT'], ['FLOW', 'SLOT + QUEUE'], ['ACCESS', 'JWT API']].map(([label, value]) => <div key={label} className="border-2 border-zinc-700 bg-[#0a0a0c] p-3 shadow-[3px_3px_0px_#000]"><span className="block font-['Fira_Code'] text-[9px] font-bold uppercase text-gray-500">{label}</span><strong className="mt-1 block text-xs uppercase text-[#facc15]">{value}</strong></div>)}
                </div>
              </div>
              <KisanSetuVisualization />
            </div>
          </div>
        </ScrollReveal>
      </section>

      <div className="mx-auto mt-14 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8">
        <aside className="fasal-page-nav kisan-page-nav h-max border-2 border-zinc-800 bg-[#0f0f13] p-3 shadow-[6px_6px_0px_#000] lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-3 border-b-2 border-zinc-800 pb-3"><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-widest text-[#facc15]">ON THIS PAGE</span><span className="font-['Fira_Code'] text-[10px] text-gray-500">{Math.round(progress)}%</span></div>
          <div className="fasal-progress-track kisan-progress-track mt-3"><span style={{ width: `${progress}%` }}></span></div>
          <nav className="mt-3 grid gap-1.5" aria-label="KisanSetu case study sections">
            {studySections.map((section) => <a key={section.id} href={`#${section.id}`} className={`fasal-page-nav-link ${activeSection === section.id ? 'is-active' : ''}`} style={{ '--section-accent': section.accent }}><span>{section.number}</span><strong>{section.title}</strong></a>)}
          </nav>
          <a href="/#projects" className="mt-4 flex items-center justify-center border-2 border-[#facc15] px-3 py-2 font-['Fira_Code'] text-[10px] font-bold uppercase text-[#facc15] shadow-[3px_3px_0px_#facc15] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">← BACK TO PROJECTS</a>
        </aside>

        <div className="grid gap-6">
          {studySections.map((section, index) => (
            <ScrollReveal key={section.id} className="portfolio-reveal" delay={index * 70} style={{ '--panel-accent': section.accent }}>
              <article id={section.id} className="fasal-study-section kisan-study-section scroll-mt-28 border-2 border-zinc-800 bg-[#0f0f13] p-5 shadow-[6px_6px_0px_#000] sm:p-7" style={{ '--section-accent': section.accent }}>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-zinc-800 pb-4"><div><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: section.accent }}>{section.eyebrow}</span><h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl"><ScrollTypewriter text={section.title} speed={28} /></h2></div><span className="fasal-section-index" style={{ color: section.accent }}>{section.number}</span></div>
                <ScrollTypewriter as="p" text={section.content} speed={7} delay={100} className="mt-5 text-sm leading-relaxed text-gray-300 sm:text-base" />
                {section.flow && <KisanFlowDiagram items={section.flow} />}
                <div className="mt-5 grid gap-2 sm:grid-cols-3">{section.details.map((detail) => <div key={detail} className="border-l-4 bg-[#14151f] px-3 py-2 text-xs leading-relaxed text-gray-300" style={{ borderColor: section.accent }}>{detail}</div>)}</div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="portfolio-reveal" style={{ '--panel-accent': '#facc15' }}>
          <div className="border-2 border-[#facc15] bg-[#0f0f13] p-5 shadow-[7px_7px_0px_#facc15] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-7"><div><span className="font-['Fira_Code'] text-[10px] font-bold tracking-[0.18em] text-[#facc15]">NEXT BUILD // COLLABORATION</span><h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl">HAVE SOMETHING SIMILAR IN MIND?</h2><p className="mt-2 text-sm text-gray-400">Let&apos;s build intelligent digital solutions together.</p></div><div className="mt-5 flex flex-wrap gap-3 sm:mt-0"><a href="/#contact" onClick={navigateToContact} className="neo-btn bg-[#facc15] px-4 py-3 text-xs font-black">DISCUSS A PROJECT ↗</a><a href="/#contact" className="neo-btn-outline border-[#facc15] px-4 py-3 text-xs font-black text-[#facc15]">CONTACT DIRECTORY</a></div></div>
        </ScrollReveal>
      </section>
    </main>
  );
};

export default KisanSetuCaseStudy;
