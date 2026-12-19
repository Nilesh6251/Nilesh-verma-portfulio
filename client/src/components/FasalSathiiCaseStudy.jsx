import { useEffect, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import { FasalSathiiVisualization } from './FasalSathiiShowcase';
import { navigateToContact } from '../utils/navigation';

const studySections = [
  {
    id: 'field-to-mandi', number: '01', title: 'FROM THE FIELD TO THE MANDI', eyebrow: 'FIELD CONTEXT', accent: '#10b981',
    content: 'Farmers make decisions across a chain of changing conditions: soil moisture, weather, crop health, treatment guidance and the price available at the mandi. FasalSathii brings these signals into one farmer-facing workflow so that technical information can become a practical next action.',
    details: ['Reduce fragmented crop-care decisions', 'Surface understandable, farmer-first guidance', 'Keep regional-language assistance in the product direction'],
  },
  {
    id: 'soil-irrigation', number: '02', title: 'SOIL CHECKS AND AUTOMATIC IRRIGATION', eyebrow: 'PLANNED CAPABILITY', accent: '#facc15',
    content: 'The soil workflow is designed as a future extension: sensor or manual readings can be normalized, compared against crop water requirements and passed through an irrigation decision layer. Automatic irrigation hardware is not presented as shipped functionality in the current project scope; the architecture keeps a clear path for that capability.',
    details: ['Soil readings → crop water requirements → irrigation decision', 'Weather context can refine the recommendation', 'Hardware control remains a planned integration'],
    flow: ['SOIL READINGS', 'CROP WATER REQUIREMENTS', 'IRRIGATION DECISION'],
  },
  {
    id: 'fertiliser-water', number: '03', title: 'FERTILISER REMINDERS AND EXCESS WATER', eyebrow: 'CROP CARE LOGIC', accent: '#3b82f6',
    content: 'Fertiliser timing and excess water can damage a crop when they are treated as isolated events. FasalSathii frames reminders around crop context and rainfall signals, helping a farmer decide when to pause, continue or seek more guidance. Notification automation and rainfall-triggered reminders are described as roadmap behavior unless connected to a deployed data source.',
    details: ['Reminder logic is designed around crop context', 'Rainfall analysis can warn against waterlogging', 'Advisories should remain explainable and actionable'],
  },
  {
    id: 'disease-detection', number: '04', title: 'CROP QUALITY AND DISEASE DETECTION', eyebrow: 'IMPLEMENTED AI WORKFLOW', accent: '#10b981',
    content: 'The implemented computer-vision workflow lets a farmer submit a crop photograph for AI-assisted disease analysis. The project data documents TensorFlow CNN models and OpenCV preprocessing for botanical leaf disease detection, followed by crop recommendations and localized farmer advisories through the platform.',
    details: ['Crop photo → AI disease analysis → treatment suggestions', 'TensorFlow and OpenCV are documented in the current project stack', 'FastAPI services connect the model workflow to the farmer portal'],
    flow: ['CROP PHOTO', 'AI DISEASE ANALYSIS', 'TREATMENT SUGGESTIONS'],
  },
  {
    id: 'unclear-photo', number: '05', title: 'WHEN A PHOTO IS UNCLEAR', eyebrow: 'MODEL LIMITATIONS', accent: '#a855f7',
    content: 'A model should not turn a poor image into false confidence. Blurred, dark, distant or partially hidden crop areas can make a prediction uncertain. The experience should ask for a clearer image, communicate uncertainty and encourage the farmer to capture the affected area in good light before acting on a recommendation.',
    details: ['Ask for a closer, well-lit crop image', 'Keep uncertain predictions visibly uncertain', 'Use human or local agricultural guidance for high-impact decisions'],
  },
  {
    id: 'treatment-stores', number: '06', title: 'TREATMENT OPTIONS AND STORES', eyebrow: 'ASSISTIVE GUIDANCE', accent: '#3b82f6',
    content: 'Treatment guidance should be understandable, localized and careful about the difference between an informational suggestion and professional agricultural advice. Regional-language responses are part of the product direction. Nearby supply-store discovery is a planned extension and should only surface verified, location-aware results when a reliable source is connected.',
    details: ['Translate technical guidance into farmer-friendly language', 'Keep recommendations connected to the detected crop context', 'Treat store discovery as a planned data integration'],
  },
  {
    id: 'mandi-prices', number: '07', title: 'CHECKING MANDI PRICES', eyebrow: 'PLANNED DATA EXTENSION', accent: '#facc15',
    content: 'Market prices can support better selling decisions when they are timely, location-aware and tied to the right crop and grade. FasalSathii is designed to make that information accessible inside the same assistant, but live mandi-price feeds are not claimed as a completed feature without a connected source and validation process.',
    details: ['Crop and market context should be explicit', 'Price freshness and source quality must be visible', 'Selling decisions remain with the farmer and local context'],
  },
  {
    id: 'what-i-built', number: '08', title: 'WHAT I BUILT', eyebrow: 'IMPLEMENTED OUTCOME', accent: '#10b981',
    content: 'The current FasalSathi build is an AI-powered agriculture platform with a React farmer portal, FastAPI services, a TensorFlow and OpenCV disease-detection pipeline, crop recommendations, weather insights, MongoDB persistence and Google Cloud deployment context. It turns a complex agriculture workflow into a clearer interface while keeping future hardware, notification and market-data integrations separate from the shipped scope.',
    details: ['React farmer-facing experience', 'FastAPI service layer and MongoDB data model', 'TensorFlow + OpenCV disease-detection workflow', 'Google Cloud deployment context and advisory direction'],
  },
];

const FasalFlowDiagram = ({ items }) => (
  <div className="fasal-flow-diagram" aria-label={items.join(' to ')}>
    <svg className="fasal-flow-svg" viewBox="0 0 600 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M30 45 H570" className="fasal-flow-path" />
      <circle cx="30" cy="45" r="5" className="fasal-flow-dot" />
      <circle cx="300" cy="45" r="5" className="fasal-flow-dot fasal-flow-dot-delay" />
      <circle cx="570" cy="45" r="5" className="fasal-flow-dot fasal-flow-dot-delay-2" />
    </svg>
    <div className="fasal-flow-nodes">
      {items.map((item, index) => <div key={item} className="fasal-flow-node"><span>0{index + 1}</span><strong>{item}</strong></div>)}
    </div>
  </div>
);

const FasalSathiiCaseStudy = () => {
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
    <main className="fasal-case-page pt-28 pb-20">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="portfolio-reveal" style={{ '--panel-accent': '#10b981' }}>
          <div className="fasal-case-hero border-2 border-[#10b981] bg-[#0f0f13] p-4 shadow-[8px_8px_0px_#10b981] sm:p-7">
            <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
              <div>
                <div className="inline-flex items-center gap-2 border-2 border-black bg-[#10b981] px-3 py-1 font-['Fira_Code'] text-xs font-bold uppercase text-black shadow-[3px_3px_0px_#000]">
                  <i className="fa-solid fa-seedling"></i> CASE FILE // 03
                </div>
                <h1 className="fasal-case-title mt-6 text-5xl font-black uppercase leading-[.9] text-white sm:text-7xl">FASALSATHII</h1>
                <p className="mt-4 max-w-2xl font-['Fira_Code'] text-sm leading-relaxed text-gray-300 sm:text-base">An intelligent agricultural assistant that brings crop health, weather context and farmer-first guidance into one practical interface.</p>
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[['BUILT FOR', 'FARMERS'], ['FOCUS', 'CROP CARE'], ['SCOPE', 'AI + ADVISORY'], ['STATUS', 'ACTIVE BUILD']].map(([label, value]) => <div key={label} className="border-2 border-zinc-700 bg-[#0a0a0c] p-3 shadow-[3px_3px_0px_#000]"><span className="block font-['Fira_Code'] text-[9px] font-bold uppercase text-gray-500">{label}</span><strong className="mt-1 block text-xs uppercase text-[#10b981]">{value}</strong></div>)}
                </div>
              </div>
              <FasalSathiiVisualization />
            </div>
          </div>
        </ScrollReveal>
      </section>

      <div className="mx-auto mt-14 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8">
        <aside className="fasal-page-nav h-max border-2 border-zinc-800 bg-[#0f0f13] p-3 shadow-[6px_6px_0px_#000] lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-3 border-b-2 border-zinc-800 pb-3"><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-widest text-[#10b981]">ON THIS PAGE</span><span className="font-['Fira_Code'] text-[10px] text-gray-500">{Math.round(progress)}%</span></div>
          <div className="fasal-progress-track mt-3"><span style={{ width: `${progress}%` }}></span></div>
          <nav className="mt-3 grid gap-1.5" aria-label="FasalSathii case study sections">
            {studySections.map((section) => <a key={section.id} href={`#${section.id}`} className={`fasal-page-nav-link ${activeSection === section.id ? 'is-active' : ''}`} style={{ '--section-accent': section.accent }}><span>{section.number}</span><strong>{section.title}</strong></a>)}
          </nav>
          <a href="/#projects" className="mt-4 flex items-center justify-center border-2 border-[#facc15] px-3 py-2 font-['Fira_Code'] text-[10px] font-bold uppercase text-[#facc15] shadow-[3px_3px_0px_#facc15] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">← BACK TO PROJECTS</a>
        </aside>

        <div className="grid gap-6">
          {studySections.map((section, index) => (
            <ScrollReveal key={section.id} className="portfolio-reveal" delay={index * 70} style={{ '--panel-accent': section.accent }}>
              <article id={section.id} className="fasal-study-section scroll-mt-28 border-2 border-zinc-800 bg-[#0f0f13] p-5 shadow-[6px_6px_0px_#000] sm:p-7" style={{ '--section-accent': section.accent }}>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-zinc-800 pb-4">
                  <div><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: section.accent }}>{section.eyebrow}</span><h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl"><ScrollTypewriter text={section.title} speed={28} /></h2></div>
                  <span className="fasal-section-index" style={{ color: section.accent }}>{section.number}</span>
                </div>
                <ScrollTypewriter as="p" text={section.content} speed={7} delay={100} className="mt-5 text-sm leading-relaxed text-gray-300 sm:text-base" />
                {section.flow && <FasalFlowDiagram items={section.flow} />}
                <div className="mt-5 grid gap-2 sm:grid-cols-3">{section.details.map((detail) => <div key={detail} className="border-l-4 bg-[#14151f] px-3 py-2 text-xs leading-relaxed text-gray-300" style={{ borderColor: section.accent }}>{detail}</div>)}</div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="portfolio-reveal" style={{ '--panel-accent': '#facc15' }}>
          <div className="border-2 border-[#facc15] bg-[#0f0f13] p-5 shadow-[7px_7px_0px_#facc15] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-7">
            <div><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em] text-[#facc15]">NEXT BUILD // COLLABORATION</span><h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl">HAVE SOMETHING SIMILAR IN MIND?</h2><p className="mt-2 text-sm text-gray-400">Let&apos;s build intelligent digital solutions together.</p></div>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-0"><a href="/#contact" onClick={navigateToContact} className="neo-btn bg-[#facc15] px-4 py-3 text-xs font-black">DISCUSS A PROJECT ↗</a><a href="/#contact" className="neo-btn-outline border-[#10b981] px-4 py-3 text-xs font-black text-[#10b981]">CONTACT DIRECTORY</a></div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
};

export default FasalSathiiCaseStudy;
