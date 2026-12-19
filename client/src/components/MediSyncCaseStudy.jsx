import { useEffect, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import { MediSyncVisualization } from './MediSyncShowcase';
import { navigateToContact } from '../utils/navigation';

const studySections = [
  {
    id: 'healthcare-challenge', number: '01', title: 'UNDERSTANDING THE HEALTHCARE CHALLENGE', eyebrow: 'CARE CONTEXT', accent: '#a855f7',
    content: 'Healthcare does not end when a patient leaves the doctor\'s consultation room. Patients often need to manage multiple medications, understand prescription instructions, remember treatment schedules and communicate with caregivers. Traditional healthcare workflows can make this information difficult to organize, especially when prescriptions are handwritten or medication schedules become complex. I designed MediSync to address these challenges by connecting healthcare information, medication management and digital assistance within a single platform. The objective is to improve accessibility, organization and continuity of care.',
    details: ['Organize care beyond the consultation room', 'Make prescription and medication information easier to access', 'Support continuity between patients, doctors and caregivers'],
  },
  {
    id: 'connected-ecosystem', number: '02', title: 'CONNECTED HEALTHCARE ECOSYSTEM', eyebrow: 'ROLE-BASED CARE', accent: '#3b82f6',
    content: 'MediSync brings doctors, patients and caregivers into a unified digital environment. Doctors manage supported patient information and prescriptions, patients access prescriptions and medication schedules, and caregivers receive relevant follow-up information. The product is designed to improve coordination between healthcare participants while keeping access sensitive to role, consent and the project\'s implemented scope.',
    details: ['Doctors → prescriptions and treatment instructions', 'Patients → schedules, reminders and AI Nurse access', 'Caregivers → authorized follow-up and care coordination'],
    flow: ['DOCTOR', 'DIGITAL PRESCRIPTION', 'PATIENT DASHBOARD', 'CAREGIVER FOLLOW-UP'],
  },
  {
    id: 'prescription-management', number: '03', title: 'DIGITAL PRESCRIPTION MANAGEMENT', eyebrow: 'STRUCTURED RECORDS', accent: '#10b981',
    content: 'MediSync provides a structured approach to managing medical prescriptions digitally. Instead of relying entirely on physical prescription documents, patients can access available prescription information through their dashboard. The workflow is designed to organize medication details, dosage instructions and treatment schedules in an accessible format while preserving the original document as the source for verification.',
    details: ['Prescription image upload', 'Digital prescription records and history', 'Medication information and treatment instruction display'],
  },
  {
    id: 'prescription-ocr', number: '04', title: 'PRESCRIPTION OCR AND AI ENHANCEMENT', eyebrow: 'IMPLEMENTED AI WORKFLOW', accent: '#a855f7',
    content: 'Handwritten and printed prescriptions can be difficult to digitize manually. MediSync uses Optical Character Recognition to extract available text from prescription images, with AI-assisted processing helping organize the extracted information into a structured format. OCR and AI can make mistakes, especially with handwritten or unclear prescriptions. Extracted medication names, dosages and instructions must be checked against the original prescription; AI must not independently change prescribed treatment.',
    details: ['Prescription image → OCR processing → AI-assisted structuring', 'Review and verification before a digital prescription is used', 'Unclear scans should be re-captured instead of treated as certain'],
    flow: ['PRESCRIPTION IMAGE', 'OCR PROCESSING', 'AI STRUCTURING', 'REVIEW & VERIFY'],
  },
  {
    id: 'medication-adherence', number: '05', title: 'MEDICATION REMINDERS AND ADHERENCE', eyebrow: 'DAILY CARE ROUTINE', accent: '#facc15',
    content: 'Following a medication schedule consistently can be challenging, particularly when patients have multiple prescriptions. MediSync supports automated medication reminders based on verified prescription information. Patients can review their schedule and treatment instructions through the application, then use reminder and status information to keep an accessible record of their daily routine. Any missed-medication escalation is presented as a supported workflow only where it exists in the implementation.',
    details: ['Daily medication schedules and automated reminders', 'Medication history and status tracking', 'Verified prescription information remains the source of truth'],
    flow: ['VERIFIED PRESCRIPTION', 'MEDICATION SCHEDULE', 'REMINDER', 'PATIENT CONFIRMATION'],
  },
  {
    id: 'patient-dashboard', number: '06', title: 'PATIENT DASHBOARD', eyebrow: 'PATIENT EXPERIENCE', accent: '#3b82f6',
    content: 'The patient dashboard provides a centralized interface for accessing healthcare information and application features. It is designed to simplify the patient\'s everyday healthcare routine by bringing prescriptions, medication schedules, reminder notifications and the AI Nurse into one navigable experience. The showcase below is an illustrative interface mockup, not fabricated patient data or a claim about a production clinical record.',
    details: ['Personal healthcare profile and digital prescriptions', 'Medication schedules, reminders and history', 'AI Nurse, caregiver information and supported emergency options'],
  },
  {
    id: 'doctor-dashboard', number: '07', title: 'DOCTOR DASHBOARD', eyebrow: 'PROVIDER WORKFLOW', accent: '#a855f7',
    content: 'The doctor dashboard is designed to help healthcare professionals manage supported patient and prescription workflows. It provides an organized digital environment for patient record management, prescription creation, treatment instructions and prescription history. Features are described as completed only where they are present in the actual project implementation; the remaining ideas stay clearly separated as product direction.',
    details: ['Patient record and prescription management', 'Treatment instruction and medication information views', 'Patient history and follow-up information where implemented'],
  },
  {
    id: 'caregiver-coordination', number: '08', title: 'CAREGIVER COORDINATION', eyebrow: 'AUTHORIZED FOLLOW-UP', accent: '#10b981',
    content: 'Patients and caregivers require different types of healthcare information. While patients receive medication reminders, caregivers can receive relevant follow-up alerts that encourage them to check in with the patient. MediSync is designed to support this coordination without requiring caregivers to manually track every medication schedule. Consent, privacy and authorized access remain essential requirements for any caregiver workflow.',
    details: ['Medication reminder → patient follow-up → caregiver notification', 'Keep caregiver information scoped to authorized access', 'Coordinate care without exposing unnecessary health information'],
    flow: ['MEDICATION REMINDER', 'PATIENT FOLLOW-UP', 'CAREGIVER ALERT', 'CARE COORDINATION'],
  },
  {
    id: 'ai-nurse', number: '09', title: 'INTELLIGENT AI NURSE', eyebrow: 'CONVERSATIONAL ASSISTANCE', accent: '#a855f7',
    content: 'The AI Nurse is a conversational assistant designed to help users interact with MediSync more naturally. It can help users locate prescription information, understand application features and navigate to relevant screens. It is presented as an application assistant, not a replacement for qualified medical professionals, and it does not claim autonomous diagnosis or treatment recommendations.',
    details: ['Conversational application assistance', 'Prescription and medication schedule navigation', 'Context-aware responses and supported screen actions'],
  },
  {
    id: 'emergency-assistance', number: '10', title: 'EMERGENCY ASSISTANCE', eyebrow: 'ILLUSTRATIVE SAFETY FLOW', accent: '#ef4444',
    content: 'MediSync is designed to make existing emergency assistance options easier to access. Users can navigate to supported emergency features through the application interface or the AI Nurse. The objective is to reduce unnecessary navigation when someone needs urgent assistance. The portfolio demonstration is illustrative only: it does not initiate real emergency calls or messages and does not present MediSync as a certified emergency response service.',
    details: ['User request → emergency option discovery', 'Show a clear emergency assistance interface', 'No real calls or messages are triggered by this demo'],
    flow: ['USER REQUEST', 'OPTION DISCOVERY', 'ASSISTANCE INTERFACE'],
  },
  {
    id: 'system-architecture', number: '11', title: 'SYSTEM ARCHITECTURE AND SECURITY', eyebrow: 'FULL-STACK BLUEPRINT', accent: '#3b82f6',
    content: 'MediSync follows a modular full-stack architecture connecting user interfaces, backend services, database management and AI-assisted processing. React Native, Python and FastAPI support the application and API layers, MongoDB is documented in the current project data layer, and OCR plus generative-AI services support prescription and conversational workflows. The security direction includes authenticated access, role-aware permissions, validation and protection of sensitive healthcare information. HIPAA compliance, medical certification and production-grade security are not claimed without verification.',
    details: ['Frontend → REST API → FastAPI backend → MongoDB', 'OCR processing, AI Nurse and medication modules connect as supporting services', 'Authentication, authorization and validation are core security boundaries'],
  },
  {
    id: 'what-i-built', number: '12', title: 'WHAT I BUILT', eyebrow: 'ENGINEERING OUTCOME', accent: '#10b981',
    content: 'MediSync demonstrates how full-stack development, artificial intelligence and digital healthcare workflows can be combined within a connected platform. The project brings together prescription digitization, medication management, conversational assistance and caregiver coordination. My objective was to create a healthcare experience that extends beyond the consultation and supports patients throughout their everyday medication routines.',
    details: ['Full-stack application and REST API development', 'OCR-based document processing and AI integration', 'Database-backed healthcare workflow and interface design'],
  },
  {
    id: 'future-possibilities', number: '13', title: 'FUTURE POSSIBILITIES', eyebrow: 'ROADMAP / NOT CURRENT SCOPE', accent: '#facc15',
    content: 'MediSync can be extended into a more comprehensive digital healthcare ecosystem through additional capabilities such as a multilingual AI Nurse, voice-enabled healthcare assistance, telemedicine integration, appointment booking, wearable-device integration, secure electronic health records, pharmacy connectivity, refill reminders, advanced analytics and accessibility improvements for elderly patients. These are future possibilities rather than completed features.',
    details: ['Multilingual and voice-enabled healthcare assistance', 'Telemedicine, pharmacy and wearable integrations', 'Accessibility and healthcare analytics improvements'],
  },
];

const MediFlowDiagram = ({ items }) => (
  <div className="fasal-flow-diagram medi-flow-diagram" aria-label={items.join(' to ')}>
    <svg className="fasal-flow-svg" viewBox="0 0 720 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M24 45 H696" className="medi-flow-path" />
      {items.map((item, index) => <circle key={item} cx={24 + (672 / Math.max(items.length - 1, 1)) * index} cy="45" r="5" className="medi-flow-dot" style={{ '--flow-delay': `${index * 180}ms` }} />)}
    </svg>
    <div className="fasal-flow-nodes medi-flow-nodes">
      {items.map((item, index) => <div key={item} className="fasal-flow-node medi-flow-node"><span>0{index + 1}</span><strong>{item}</strong></div>)}
    </div>
  </div>
);

const PrescriptionScanner = () => (
  <div className="medi-prescription-scanner" role="img" aria-label="Illustrative prescription OCR scanning workflow">
    <div className="medi-scanner-label"><i className="fa-solid fa-file-prescription"></i> ILLUSTRATIVE OCR DEMO</div>
    <svg viewBox="0 0 720 240" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs><pattern id="medi-scan-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#2a1c3b" strokeWidth="1" /></pattern></defs>
      <rect width="720" height="240" fill="url(#medi-scan-grid)" />
      <rect x="70" y="32" width="205" height="176" className="medi-paper" />
      <path d="M98 74 H242 M98 103 H220 M98 132 H242 M98 161 H194" className="medi-paper-lines" />
      <rect x="55" y="22" width="235" height="196" className="medi-scan-frame" />
      <path d="M55 62 H290" className="medi-scan-beam" />
      <circle cx="55" cy="62" r="5" className="medi-scan-pulse" />
      <path d="M350 74 H444 M350 104 H466 M350 134 H430 M350 164 H476" className="medi-output-lines" />
      <rect x="328" y="48" width="290" height="142" className="medi-output-box" />
      <text x="350" y="70" className="medi-svg-label">STRUCTURED MEDICATION DATA</text>
      <text x="350" y="100" className="medi-svg-micro">MEDICATION NAME // REVIEW REQUIRED</text>
      <text x="350" y="130" className="medi-svg-micro">DOSAGE / TIMING // EXTRACTED TEXT</text>
      <text x="350" y="160" className="medi-svg-micro">VERIFICATION // ORIGINAL PRESCRIPTION</text>
      <path d="M290 120 H328" className="medi-connector" />
      <circle cx="308" cy="120" r="4" className="medi-data-packet" />
    </svg>
    <span>OCR OUTPUT IS ASSISTIVE — VERIFY AGAINST THE ORIGINAL PRESCRIPTION</span>
  </div>
);

const MedicationTimeline = () => (
  <div className="medi-medication-timeline" aria-label="Illustrative medication reminder timeline">
    {['VERIFIED', 'SCHEDULED', 'REMINDER', 'CONFIRMED'].map((step, index) => <div key={step} className="medi-med-step"><span className="medi-med-time">0{index + 1}</span><i className={`fa-solid ${['fa-file-circle-check', 'fa-calendar-check', 'fa-bell', 'fa-check-double'][index]}`}></i><strong>{step}</strong><small>{['PRESCRIPTION', 'DAILY PLAN', 'NOTIFICATION', 'PATIENT STATUS'][index]}</small></div>)}
  </div>
);

const DashboardMockup = ({ role }) => (
  <div className="medi-dashboard-mockup" aria-label={`Illustrative ${role} dashboard interface`}>
    <div className="medi-dashboard-top"><span><i className="fa-solid fa-heart-pulse"></i> MEDISYNC</span><b>ILLUSTRATIVE {role.toUpperCase()} UI</b></div>
    <div className="medi-dashboard-grid">
      <div className="medi-dashboard-sidebar"><span className="is-active">OVERVIEW</span><span>PRESCRIPTIONS</span><span>MEDICATIONS</span><span>MESSAGES</span></div>
      <div className="medi-dashboard-main"><div className="medi-dashboard-kpis"><span><small>CARE STATUS</small><strong>CONNECTED</strong></span><span><small>ACTIVE ITEMS</small><strong>04</strong></span><span><small>AI NURSE</small><strong>READY</strong></span></div><div className="medi-dashboard-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div className="medi-dashboard-table"><span>MEDICATION SCHEDULE</span><em>REVIEWED INFORMATION</em><em>FOLLOW-UP READY</em></div></div>
    </div>
  </div>
);

const AiNurseChat = () => (
  <div className="medi-ai-chat" aria-label="Illustrative AI Nurse conversation">
    <div className="medi-ai-chat-top"><span><i className="fa-solid fa-sparkles"></i> AI NURSE</span><small>APPLICATION ASSISTANT</small></div>
    <div className="medi-ai-chat-body"><div className="medi-chat-bubble medi-chat-user">Where can I find my prescription?</div><div className="medi-chat-bubble medi-chat-ai">You can view it in the Prescription section. I can open that screen for you.</div><div className="medi-chat-action"><i className="fa-solid fa-arrow-up-right-from-square"></i> OPEN PRESCRIPTION</div></div>
  </div>
);

const EmergencyDemo = () => {
  const [status, setStatus] = useState('READY FOR DEMO');
  return <div className="medi-emergency-demo"><div><span className="medi-emergency-eyebrow"><i className="fa-solid fa-triangle-exclamation"></i> ILLUSTRATIVE ONLY</span><strong>EMERGENCY ASSISTANCE INTERFACE</strong><p>{status === 'READY FOR DEMO' ? 'No real call or message will be initiated from this portfolio demo.' : `Demo state: ${status}. No external action was performed.`}</p></div><div className="medi-emergency-actions"><button type="button" onClick={() => setStatus('RIDER MARKED SAFE')}>I AM SAFE</button><button type="button" onClick={() => setStatus('HELP OPTION OPENED')}>CALL HELP NOW</button></div></div>;
};

const MediArchitecture = () => {
  const [selectedNode, setSelectedNode] = useState('frontend');
  const nodes = [
    { id: 'frontend', label: 'REACT NATIVE', detail: 'Mobile interface for supported patient, doctor and caregiver workflows.', accent: '#a855f7' },
    { id: 'api', label: 'REST API', detail: 'Application contract connecting the client experience to backend services.', accent: '#3b82f6' },
    { id: 'backend', label: 'FASTAPI + PYTHON', detail: 'Service layer for supported prescription, reminder and assistant workflows.', accent: '#10b981' },
    { id: 'ocr', label: 'OCR + AI', detail: 'Assistive extraction and structuring for prescription images and conversational guidance.', accent: '#a855f7' },
    { id: 'database', label: 'MONGODB', detail: 'Document data layer documented in the current MediSync project stack.', accent: '#facc15' },
    { id: 'auth', label: 'AUTH + ROLES', detail: 'Access boundaries, validation and role-aware healthcare information handling.', accent: '#ef4444' },
  ];
  const selected = nodes.find((node) => node.id === selectedNode) || nodes[0];
  return <div className="medi-architecture"><div className="medi-architecture-canvas"><svg viewBox="0 0 720 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="M88 150 H224 M244 150 H350 M370 150 H506 M526 150 H650" className="medi-architecture-path" /><path d="M350 150 V70 M350 150 V230" className="medi-architecture-branch" /><circle cx="150" cy="150" r="5" className="medi-architecture-packet" /><circle cx="314" cy="150" r="5" className="medi-architecture-packet packet-two" /><circle cx="432" cy="150" r="5" className="medi-architecture-packet packet-three" /><circle cx="350" cy="70" r="5" className="medi-architecture-packet packet-four" /><circle cx="350" cy="230" r="5" className="medi-architecture-packet packet-five" /></svg><div className="medi-architecture-node node-client">CLIENT<br /><strong>DOCTOR / PATIENT / CAREGIVER</strong></div><div className="medi-architecture-node node-api">REST API</div><div className="medi-architecture-node node-backend">FASTAPI<br /><strong>PYTHON</strong></div><div className="medi-architecture-node node-db">MONGODB</div><div className="medi-architecture-node node-ocr">OCR + AI<br /><strong>ASSISTIVE ENGINE</strong></div><div className="medi-architecture-node node-auth">AUTH<br /><strong>ROLES</strong></div></div><div className="medi-architecture-controls">{nodes.map((node) => <button key={node.id} type="button" className={selectedNode === node.id ? 'is-selected' : ''} style={{ '--node-accent': node.accent }} onClick={() => setSelectedNode(node.id)}>{node.label}</button>)}</div><div className="medi-architecture-detail" style={{ borderColor: selected.accent }}><span style={{ color: selected.accent }}>SELECTED MODULE</span><strong>{selected.label}</strong><p>{selected.detail}</p></div></div>;
};

const MediSyncCaseStudy = () => {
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
    return () => { observer.disconnect(); cancelAnimationFrame(frameId); window.removeEventListener('scroll', updateProgress); };
  }, []);

  return (
    <main className="fasal-case-page medisync-case-page pt-28 pb-20">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="portfolio-reveal" style={{ '--panel-accent': '#a855f7' }}>
          <div className="fasal-case-hero medisync-case-hero border-2 border-[#a855f7] bg-[#0f0f13] p-4 shadow-[8px_8px_0px_#a855f7] sm:p-7">
            <div className="grid items-center gap-8 lg:grid-cols-[.95fr_1.05fr]">
              <div><div className="inline-flex items-center gap-2 border-2 border-black bg-[#a855f7] px-3 py-1 font-['Fira_Code'] text-xs font-bold uppercase text-black shadow-[3px_3px_0px_#000]"><i className="fa-solid fa-heart-pulse"></i> CASE FILE // 02</div><h1 className="fasal-case-title mt-6 text-5xl font-black uppercase leading-[.9] text-white sm:text-7xl">MEDISYNC</h1><p className="mt-4 max-w-2xl font-['Fira_Code'] text-sm leading-relaxed text-gray-300 sm:text-base">I built MediSync to connect doctors, patients and caregivers through a unified healthcare platform. The system simplifies prescription processing using OCR and artificial intelligence, supports medication adherence through automated reminders, enables caregiver follow-up and provides an intelligent AI Nurse for application workflows.</p><div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">{[['BUILT FOR', 'CARE TEAMS'], ['FOCUS', 'MEDICATION'], ['LINK', 'AI + OCR'], ['STATUS', 'PROTOTYPE']].map(([label, value]) => <div key={label} className="border-2 border-zinc-700 bg-[#0a0a0c] p-3 shadow-[3px_3px_0px_#000]"><span className="block font-['Fira_Code'] text-[9px] font-bold uppercase text-gray-500">{label}</span><strong className="mt-1 block text-xs uppercase text-[#a855f7]">{value}</strong></div>)}</div></div><MediSyncVisualization /></div>
          </div>
        </ScrollReveal>
      </section>

      <div className="mx-auto mt-14 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8">
        <aside className="fasal-page-nav h-max border-2 border-zinc-800 bg-[#0f0f13] p-3 shadow-[6px_6px_0px_#000] lg:sticky lg:top-24"><div className="flex items-center justify-between gap-3 border-b-2 border-zinc-800 pb-3"><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-widest text-[#a855f7]">ON THIS PAGE</span><span className="font-['Fira_Code'] text-[10px] text-gray-500">{Math.round(progress)}%</span></div><div className="fasal-progress-track medi-progress-track mt-3"><span style={{ width: `${progress}%` }}></span></div><nav className="mt-3 grid gap-1.5" aria-label="MediSync case study sections">{studySections.map((section) => <a key={section.id} href={`#${section.id}`} className={`fasal-page-nav-link ${activeSection === section.id ? 'is-active' : ''}`} style={{ '--section-accent': section.accent }}><span>{section.number}</span><strong>{section.title}</strong></a>)}</nav><a href="/#projects" className="mt-4 flex items-center justify-center border-2 border-[#facc15] px-3 py-2 font-['Fira_Code'] text-[10px] font-bold uppercase text-[#facc15] shadow-[3px_3px_0px_#facc15] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">← BACK TO ALL PROJECTS</a></aside>

        <div className="grid gap-6">{studySections.map((section, index) => <ScrollReveal key={section.id} className="portfolio-reveal" delay={index * 65} style={{ '--panel-accent': section.accent }}><article id={section.id} className="fasal-study-section medi-study-section scroll-mt-28 border-2 border-zinc-800 bg-[#0f0f13] p-5 shadow-[6px_6px_0px_#000] sm:p-7" style={{ '--section-accent': section.accent }}><div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-zinc-800 pb-4"><div><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: section.accent }}>{section.eyebrow}</span><h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl"><ScrollTypewriter text={section.title} speed={28} /></h2></div><span className="fasal-section-index" style={{ color: section.accent }}>{section.number}</span></div><ScrollTypewriter as="p" text={section.content} speed={6} delay={100} className="mt-5 text-sm leading-relaxed text-gray-300 sm:text-base" />{section.flow && <MediFlowDiagram items={section.flow} />}{section.id === 'prescription-ocr' && <PrescriptionScanner />}{section.id === 'medication-adherence' && <MedicationTimeline />}{section.id === 'patient-dashboard' && <DashboardMockup role="patient" />}{section.id === 'doctor-dashboard' && <DashboardMockup role="doctor" />}{section.id === 'ai-nurse' && <AiNurseChat />}{section.id === 'emergency-assistance' && <EmergencyDemo />}{section.id === 'system-architecture' && <MediArchitecture />}<div className="mt-5 grid gap-2 sm:grid-cols-3">{section.details.map((detail) => <div key={detail} className="border-l-4 bg-[#14151f] px-3 py-2 text-xs leading-relaxed text-gray-300" style={{ borderColor: section.accent }}>{detail}</div>)}</div></article></ScrollReveal>)}</div>
      </div>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8"><ScrollReveal className="portfolio-reveal" style={{ '--panel-accent': '#a855f7' }}><div className="border-2 border-[#a855f7] bg-[#0f0f13] p-5 shadow-[7px_7px_0px_#a855f7] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-7"><div><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em] text-[#a855f7]">NEXT BUILD // COLLABORATION</span><h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl">WORK TOGETHER</h2><p className="mt-2 text-sm text-gray-400">Let&apos;s build intelligent digital solutions that make a meaningful difference.</p></div><div className="mt-5 flex flex-wrap gap-3 sm:mt-0"><a href="/#contact" onClick={navigateToContact} className="neo-btn bg-[#a855f7] px-4 py-3 text-xs font-black">DISCUSS A PROJECT ↗</a><a href="/#projects" className="neo-btn-outline border-[#facc15] px-4 py-3 text-xs font-black text-[#facc15]">BACK TO ALL PROJECTS</a></div></div></ScrollReveal></section>
    </main>
  );
};

export default MediSyncCaseStudy;
