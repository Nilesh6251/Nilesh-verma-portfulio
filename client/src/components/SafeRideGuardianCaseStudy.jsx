import { useEffect, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import { SafeRideVisualization } from './MoreProjectCard';
import { navigateToContact } from '../utils/navigation';

const studySections = [
  { id: 'safety-challenge', number: '01', title: 'UNDERSTANDING THE RIDER SAFETY CHALLENGE', eyebrow: 'FIELD CONTEXT', accent: '#3b82f6', content: 'Motorcycle riders face significant safety challenges, particularly when accidents occur in isolated areas or when immediate assistance is unavailable. Traditional helmets provide physical protection but generally cannot detect accidents, communicate with emergency contacts or share the rider’s location. I designed Safe Ride Guardian to explore how IoT hardware and intelligent software can work together to support faster emergency communication and proactive safety monitoring. The objective is to create a connected safety ecosystem that extends beyond conventional helmet protection.', details: ['Connect helmet hardware with a rider-facing application', 'Explore faster emergency communication after a potential accident', 'Treat the prototype as an engineering exploration, not a certified device'] },
  { id: 'helmet-hardware', number: '02', title: 'INTELLIGENT SMART HELMET HARDWARE', eyebrow: 'HARDWARE LAYER', accent: '#10b981', content: 'The hardware system is centered around an ESP32 microcontroller that communicates with multiple sensors and processes riding-related information. Each component contributes to a specific safety function while the rechargeable battery system provides portable power for the connected hardware.', details: ['ESP32 — central processing and Bluetooth communication unit', 'MPU6050 — acceleration, orientation and sudden motion sensing', 'MQ-3 — alcohol vapour safety monitoring, not a certified breathalyser', 'IR sensor — helmet-wearing detection support', 'Buzzer + LED — local audible and visual alerts', 'Rechargeable battery — portable hardware power'] },
  { id: 'accident-detection', number: '03', title: 'ACCIDENT DETECTION SYSTEM', eyebrow: 'MOTION WORKFLOW', accent: '#facc15', content: 'Safe Ride Guardian uses motion sensor readings to identify unusual acceleration, sudden impacts and abnormal changes in helmet orientation. When a potential accident is detected, the system communicates the event to the connected mobile application. The proposed emergency workflow includes a 60-second confirmation countdown, allowing the rider to indicate whether assistance is required. If the rider does not respond, the application is designed to initiate the configured emergency assistance workflow. Sensor-based accident detection can produce false positives and requires calibration and real-world validation.', details: ['Potential accident events require a rider confirmation step', 'A countdown is an illustrative product workflow only', 'Real-world calibration is required before safety-critical use'], flow: ['MOTION SENSORS', 'ESP32 PROCESSING', 'POTENTIAL ACCIDENT', 'BLE COMMUNICATION', 'MOBILE APP', 'SAFETY CONFIRMATION'] },
  { id: 'alcohol-monitoring', number: '04', title: 'ALCOHOL DETECTION AND SAFETY MONITORING', eyebrow: 'PREVENTIVE SAFETY', accent: '#ef4444', content: 'The MQ-3 sensor is used to monitor the presence of alcohol vapour around the rider. When the configured detection threshold is exceeded, the system can generate a safety warning through the connected hardware and mobile application. The objective is to encourage responsible riding and explore preventive safety mechanisms. The prototype is not presented as a certified breathalyser and does not claim legally accurate intoxication detection.', details: ['Threshold-based warning workflow', 'Local buzzer/LED feedback plus application notification concept', 'Not a certified or legally accurate alcohol measurement device'] },
  { id: 'helmet-detection', number: '05', title: 'HELMET-WEARING DETECTION', eyebrow: 'COMPLIANCE SIGNAL', accent: '#10b981', content: 'The IR sensor supports helmet-wearing detection by monitoring the configured sensing area. The system communicates the helmet status to the connected application and can generate a reminder when the helmet is not detected as properly worn. This feature is designed to encourage consistent helmet usage and keep the rider aware of the connected hardware state.', details: ['IR sensing area supports a helmet-present signal', 'Application can show a reminder when the status is not detected', 'Sensor placement and calibration affect reliability'] },
  { id: 'ble-integration', number: '06', title: 'BLUETOOTH HARDWARE AND SOFTWARE INTEGRATION', eyebrow: 'COMMUNICATION LAYER', accent: '#3b82f6', content: 'Bluetooth Low Energy provides the communication layer between the ESP32-powered helmet and the mobile application. The hardware collects sensor readings and safety events, while the mobile application receives and processes the information. The communication workflow supports device pairing, connection status, sensor information, accident detection events, emergency alerts, battery status and hardware monitoring.', details: ['Device pairing and connection status', 'Sensor and accident event transport', 'Battery and hardware monitoring signals', 'BLE packets are treated as illustrative project flows'], flow: ['IOT SENSORS', 'ESP32', 'BLE COMMUNICATION', 'MOBILE APPLICATION', 'BACKEND SERVICES'] },
  { id: 'emergency-sos', number: '07', title: 'EMERGENCY RESPONSE AND SOS', eyebrow: 'ASSISTANCE WORKFLOW', accent: '#ef4444', content: 'The emergency response workflow is designed to help riders communicate their situation after a potential accident. When an accident event is received, the mobile application can display a confirmation countdown with two options: I Am Safe and Call Help Now. The planned workflow includes sharing the rider’s location with configured emergency contacts and initiating emergency communication where supported by device permissions and platform capabilities. The application also includes a manual SOS workflow for situations where the rider needs assistance without an automatically detected accident.', details: ['I AM SAFE — dismiss the illustrative alert', 'CALL HELP NOW — show the configured assistance path', 'Manual SOS remains available as a separate user action', 'This portfolio demo never initiates real calls or messages'] },
  { id: 'gps-navigation', number: '08', title: 'GPS LOCATION AND VOICE NAVIGATION', eyebrow: 'LOCATION LAYER', accent: '#a855f7', content: 'Safe Ride Guardian uses the connected smartphone’s GPS capabilities rather than requiring a separate GPS module inside the helmet. The mobile application is designed to support location tracking, emergency location sharing and voice-guided navigation. Location information can help emergency contacts understand where assistance may be required while navigation support can help the rider follow a route.', details: ['Smartphone GPS supplies location context', 'Emergency location sharing depends on device permissions', 'Voice navigation is represented as an application capability'] },
  { id: 'mobile-application', number: '09', title: 'CONNECTED MOBILE APPLICATION', eyebrow: 'APPLICATION LAYER', accent: '#3b82f6', content: 'The mobile application serves as the primary software interface for interacting with the smart helmet. It is designed to provide riders with a centralized environment for managing safety features and monitoring hardware connectivity. The application modules cover user registration and login, rider safety, pairing, Bluetooth status, accident alerts, SOS, emergency contacts, accident history, GPS sharing, voice navigation, battery monitoring, sensor health, profile and settings.', details: ['User registration and login', 'Rider safety dashboard and smart helmet pairing', 'Bluetooth connection status and accident alerts', 'Emergency contacts, SOS and accident history', 'GPS location sharing and voice navigation', 'Battery, sensor health, profile and settings'] },
  { id: 'sensor-health', number: '10', title: 'SENSOR HEALTH AND BATTERY MONITORING', eyebrow: 'DEVICE READINESS', accent: '#facc15', content: 'The monitoring system is designed to help riders understand the operational condition of the connected helmet hardware. The mobile application can present available sensor status, battery information and Bluetooth connectivity. This helps identify potential hardware or communication issues before relying on the system during a ride. These indicators represent product states, not live telemetry inside this portfolio case study.', details: ['Sensor availability and connection status', 'Battery information for pre-ride checks', 'Bluetooth readiness before a ride begins'] },
  { id: 'system-architecture', number: '11', title: 'SYSTEM ARCHITECTURE AND DATA FLOW', eyebrow: 'REFERENCE ARCHITECTURE', accent: '#10b981', content: 'Safe Ride Guardian follows a modular architecture connecting embedded hardware, wireless communication, mobile software and backend services. The hardware layer includes ESP32, MPU6050, MQ-3, IR sensor, buzzer and LED. BLE provides the communication layer. React Native forms the application layer, while Node.js, Express.js, REST APIs and MongoDB support the documented backend direction. Smartphone GPS and supported navigation services provide the location layer.', details: ['Hardware → ESP32 → BLE → mobile application', 'Mobile application → backend API → MongoDB', 'GPS, notifications and assistance modules connect to the application', 'Reference architecture, not a claim that every module is production-ready'] },
  { id: 'what-i-built', number: '12', title: 'WHAT I BUILT', eyebrow: 'ENGINEERING OUTCOME', accent: '#3b82f6', content: 'Safe Ride Guardian demonstrates how embedded systems, IoT communication and full-stack software development can be combined to address practical rider safety challenges. The project brings together smart helmet hardware, sensor processing, Bluetooth connectivity, mobile application workflows and emergency assistance concepts within a connected safety ecosystem. The system is intended as an engineering prototype exploring intelligent rider protection rather than a certified commercial safety device.', details: ['Connected smart helmet concept and sensor layer', 'BLE communication between hardware and mobile software', 'React Native safety application direction', 'Node.js, Express.js, MongoDB and REST API support'] },
  { id: 'future-possibilities', number: '13', title: 'FUTURE POSSIBILITIES', eyebrow: 'NEXT ITERATION', accent: '#a855f7', content: 'Safe Ride Guardian can be extended with additional intelligent safety capabilities: AI-powered accident classification, rider fatigue detection, gesture-based controls, group rider communication, advanced emergency response integration, heart rate and health monitoring, intelligent voice assistance, cloud-based safety analytics, fleet safety management, over-the-air firmware updates and predictive hardware maintenance. The long-term vision is to develop a more intelligent and connected rider safety ecosystem.', details: ['AI-powered accident classification', 'Rider fatigue and health monitoring', 'Group rider communication and fleet safety', 'OTA firmware updates and predictive maintenance'] },
];

const SafeRideFlow = ({ items }) => (
  <div className="safe-case-flow" aria-label={items.join(' to ')}>
    <svg viewBox="0 0 600 90" preserveAspectRatio="none" aria-hidden="true"><path d="M24 45 H576" className="safe-case-flow-path" /><circle cx="24" cy="45" r="5" className="safe-case-flow-dot" /><circle cx="300" cy="45" r="5" className="safe-case-flow-dot safe-case-flow-dot-delay" /><circle cx="576" cy="45" r="5" className="safe-case-flow-dot safe-case-flow-dot-delay-2" /></svg>
    <div className="safe-case-flow-nodes">{items.map((item, index) => <div key={item} className="safe-case-flow-node"><span>0{index + 1}</span><strong>{item}</strong></div>)}</div>
  </div>
);

const HardwareCards = () => {
  const cards = [
    ['ESP32', 'fa-microchip', 'Central controller for sensor processing and BLE communication.'],
    ['MPU6050', 'fa-arrows-to-circle', 'Accelerometer and gyroscope for motion and orientation signals.'],
    ['MQ-3', 'fa-wind', 'Alcohol-vapour safety monitoring; not a certified breathalyser.'],
    ['IR SENSOR', 'fa-eye', 'Supports helmet-wearing detection through a configured sensing area.'],
    ['BLE', 'fa-bluetooth', 'Low-energy communication link between helmet hardware and mobile app.'],
    ['BUZZER + LED', 'fa-bell', 'Local audible and visual feedback for safety events.'],
    ['BATTERY', 'fa-battery-three-quarters', 'Portable power layer for the connected helmet prototype.'],
  ];
  return <div className="safe-hardware-grid">{cards.map(([title, icon, detail], index) => <div key={title} className="safe-hardware-card" style={{ '--hardware-delay': `${index * 70}ms` }}><span className="safe-hardware-icon"><i className={`fa-solid ${icon}`}></i></span><strong>{title}</strong><p>{detail}</p></div>)}</div>;
};

const EmergencyDemo = () => {
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => setSeconds((current) => {
      if (current <= 1) { window.clearInterval(timer); setRunning(false); return 0; }
      return current - 1;
    }), 120);
    return () => window.clearInterval(timer);
  }, [running]);

  const reset = () => { setSeconds(60); setRunning(true); };
  return <div className="safe-emergency-demo"><div><span className="safe-demo-label">ILLUSTRATIVE EMERGENCY CONFIRMATION</span><strong>{String(seconds).padStart(2, '0')}s</strong><small>NO CALLS OR MESSAGES ARE SENT</small></div><div className="safe-demo-actions"><button type="button" onClick={() => { setRunning(false); setSeconds(60); }}>I AM SAFE</button><button type="button" onClick={reset}>RUN DEMO</button></div></div>;
};

const SafeArchitecture = () => {
  const nodes = [
    ['SENSORS', 'ESP32 · MPU6050 · MQ-3 · IR'],
    ['ESP32', 'PROCESS + BLE'],
    ['BLE', 'WIRELESS LINK'],
    ['MOBILE APP', 'REACT NATIVE'],
    ['BACKEND API', 'NODE · EXPRESS · REST'],
    ['DATABASE', 'MONGODB RECORDS'],
  ];
  const [selected, setSelected] = useState(3);
  return <div className="safe-architecture"><div className="safe-architecture-track" aria-hidden="true"><span></span></div><div className="safe-architecture-nodes">{nodes.map(([title, detail], index) => <button type="button" key={title} className={selected === index ? 'is-selected' : ''} onClick={() => setSelected(index)}><span>0{index + 1}</span><strong>{title}</strong><small>{detail}</small></button>)}</div><div className="safe-architecture-detail"><span>SELECTED NODE // {String(selected + 1).padStart(2, '0')}</span><strong>{nodes[selected][0]}</strong><p>{nodes[selected][1]}</p></div></div>;
};

const SafeMapVisual = () => <div className="safe-map-visual"><svg viewBox="0 0 620 220" preserveAspectRatio="none" aria-hidden="true"><path d="M0 48 H620 M0 112 H620 M0 176 H620 M80 0 V220 M210 0 V220 M340 0 V220 M470 0 V220" /><path className="safe-map-route" d="M90 180 C180 150 180 55 300 85 S440 170 535 42" /><g className="safe-map-pin"><path d="M300 58 C300 42 326 42 326 58 C326 76 313 88 313 88 S300 76 300 58 Z" /><circle cx="313" cy="58" r="4" /></g></svg><span>GPS LOCATION // ILLUSTRATIVE MAP</span></div>;

const SafePhoneShowcase = () => <div className="safe-phone-showcase"><span className="safe-phone-caption">ILLUSTRATIVE INTERFACE MOCKUPS</span><div className="safe-phone-row">{[['PAIR', 'BLE CONNECTED', 'fa-bluetooth'], ['ALERT', 'SOS READY', 'fa-triangle-exclamation'], ['STATUS', 'SENSOR HEALTH', 'fa-heart-pulse']].map(([label, value, icon]) => <div className="safe-phone" key={label}><div className="safe-phone-speaker"></div><div className="safe-phone-screen"><span><i className={`fa-solid ${icon}`}></i> {label}</span><strong>{value}</strong><div className="safe-phone-meter"><i></i><i></i><i></i></div><small>GUARDIAN // DEMO STATE</small></div></div>)}</div></div>;

const SafeRideGuardianCaseStudy = () => {
  const [activeSection, setActiveSection] = useState(studySections[0].id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const elements = studySections.map((section) => document.getElementById(section.id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, { rootMargin: '-22% 0px -62% 0px', threshold: [0, .2] });
    elements.forEach((element) => observer.observe(element));
    let frameId;
    const updateProgress = () => { cancelAnimationFrame(frameId); frameId = requestAnimationFrame(() => { const maxScroll = document.documentElement.scrollHeight - window.innerHeight; setProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0); }); };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => { observer.disconnect(); cancelAnimationFrame(frameId); window.removeEventListener('scroll', updateProgress); };
  }, []);

  return (
    <main className="safe-case-page pt-28 pb-20">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="portfolio-reveal" style={{ '--panel-accent': '#3b82f6' }}>
          <div className="safe-case-hero border-2 border-[#3b82f6] bg-[#0f0f13] p-4 shadow-[8px_8px_0px_#3b82f6] sm:p-7"><div className="grid items-center gap-8 lg:grid-cols-[.95fr_1.05fr]"><div><div className="inline-flex items-center gap-2 border-2 border-black bg-[#3b82f6] px-3 py-1 font-['Fira_Code'] text-xs font-bold uppercase text-black shadow-[3px_3px_0px_#000]"><i className="fa-solid fa-helmet-safety"></i> CASE FILE // IOT SAFETY</div><h1 className="safe-case-title mt-6 text-5xl font-black uppercase leading-[.9] text-white sm:text-7xl">SAFE RIDE<br />GUARDIAN</h1><p className="mt-4 max-w-2xl font-['Fira_Code'] text-sm leading-relaxed text-gray-300 sm:text-base">I designed Safe Ride Guardian to improve motorcycle rider safety by connecting intelligent helmet hardware with a mobile application. The project combines embedded systems, IoT sensors, Bluetooth communication and software engineering to create a connected safety ecosystem capable of monitoring riding conditions and supporting emergency response.</p><div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">{[['BUILT FOR', 'RIDERS'], ['FOCUS', 'IOT SAFETY'], ['LINK', 'BLE'], ['STATUS', 'PROTOTYPE']].map(([label, value]) => <div key={label} className="border-2 border-zinc-700 bg-[#0a0a0c] p-3 shadow-[3px_3px_0px_#000]"><span className="block font-['Fira_Code'] text-[9px] font-bold uppercase text-gray-500">{label}</span><strong className="mt-1 block text-xs uppercase text-[#3b82f6]">{value}</strong></div>)}</div></div><SafeRideVisualization /></div></div>
        </ScrollReveal>
      </section>

      <div className="mx-auto mt-14 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-8">
        <aside className="fasal-page-nav safe-page-nav h-max border-2 border-zinc-800 bg-[#0f0f13] p-3 shadow-[6px_6px_0px_#000] lg:sticky lg:top-24"><div className="flex items-center justify-between gap-3 border-b-2 border-zinc-800 pb-3"><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-widest text-[#3b82f6]">ON THIS PAGE</span><span className="font-['Fira_Code'] text-[10px] text-gray-500">{Math.round(progress)}%</span></div><div className="fasal-progress-track safe-progress-track mt-3"><span style={{ width: `${progress}%` }}></span></div><nav className="mt-3 grid gap-1.5" aria-label="Safe Ride Guardian case study sections">{studySections.map((section) => <a key={section.id} href={`#${section.id}`} className={`fasal-page-nav-link ${activeSection === section.id ? 'is-active' : ''}`} style={{ '--section-accent': section.accent }}><span>{section.number}</span><strong>{section.title}</strong></a>)}</nav><a href="/#projects" className="mt-4 flex items-center justify-center border-2 border-[#3b82f6] px-3 py-2 font-['Fira_Code'] text-[10px] font-bold uppercase text-[#3b82f6] shadow-[3px_3px_0px_#3b82f6] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">← BACK TO ALL PROJECTS</a></aside>

        <div className="grid gap-6">
          {studySections.map((section, index) => <ScrollReveal key={section.id} className="portfolio-reveal" delay={index * 55} style={{ '--panel-accent': section.accent }}><article id={section.id} className="fasal-study-section safe-study-section scroll-mt-28 border-2 border-zinc-800 bg-[#0f0f13] p-5 shadow-[6px_6px_0px_#000] sm:p-7" style={{ '--section-accent': section.accent }}><div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-zinc-800 pb-4"><div><span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: section.accent }}>{section.eyebrow}</span><h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl"><ScrollTypewriter text={section.title} speed={26} /></h2></div><span className="fasal-section-index" style={{ color: section.accent }}>{section.number}</span></div><ScrollTypewriter as="p" text={section.content} speed={6} delay={100} className="mt-5 text-sm leading-relaxed text-gray-300 sm:text-base" />{section.id === 'helmet-hardware' && <HardwareCards />}{section.id === 'accident-detection' && <><SafeRideFlow items={section.flow} /><EmergencyDemo /></>}{section.id === 'ble-integration' && <SafeRideFlow items={section.flow} />}{section.id === 'emergency-sos' && <EmergencyDemo />}{section.id === 'gps-navigation' && <SafeMapVisual />}{section.id === 'mobile-application' && <SafePhoneShowcase />}{section.id === 'system-architecture' && <SafeArchitecture />}<div className="mt-5 grid gap-2 sm:grid-cols-3">{section.details.map((detail) => <div key={detail} className="border-l-4 bg-[#14151f] px-3 py-2 text-xs leading-relaxed text-gray-300" style={{ borderColor: section.accent }}>{detail}</div>)}</div></article></ScrollReveal>)}
        </div>
      </div>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8"><ScrollReveal className="portfolio-reveal" style={{ '--panel-accent': '#3b82f6' }}><div className="safe-case-cta border-2 border-[#3b82f6] bg-[#0f0f13] p-5 shadow-[7px_7px_0px_#3b82f6] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-7"><div><span className="font-['Fira_Code'] text-[10px] font-bold tracking-[0.18em] text-[#3b82f6]">WORK TOGETHER</span><h2 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl">HAVE SOMETHING SIMILAR IN MIND?</h2><p className="mt-2 text-sm text-gray-400">Let&apos;s build intelligent hardware and software solutions that solve real-world problems.</p></div><a href="/#contact" onClick={navigateToContact} className="neo-btn mt-5 bg-[#3b82f6] px-4 py-3 text-xs font-black sm:mt-0">DISCUSS A PROJECT ↗</a></div></ScrollReveal></section>
    </main>
  );
};

export default SafeRideGuardianCaseStudy;
