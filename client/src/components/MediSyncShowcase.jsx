import { playCyberBeep } from '../utils/audio';
import ScrollTypewriter from './ScrollTypewriter';

const ecgPath = 'M 106 176 H 222 L 242 176 L 258 132 L 278 224 L 300 176 H 320 L 338 150 L 356 208 L 374 176 H 534';

const showcaseStack = ['React Native', 'FastAPI', 'MongoDB', 'OCR', 'Generative AI', 'REST APIs'];

const MediSyncVisualization = () => (
  <div className="medisync-visualization" role="img" aria-label="Animated illustrative MediSync healthcare intelligence system with OCR, AI Nurse, medication and caregiver modules">
    <div className="medisync-viz-corner medisync-viz-corner-tl" aria-hidden="true"></div>
    <div className="medisync-viz-corner medisync-viz-corner-br" aria-hidden="true"></div>
    <div className="medisync-viz-tech-header">
      <span>MEDISYNC // HEALTHCARE INTELLIGENCE</span>
      <span><i className="fa-solid fa-circle"></i> DEMO SYSTEM READY</span>
    </div>
    <svg className="medisync-viz-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g className="medisync-health-grid">
        <path d="M20 32 H620 M20 72 H620 M20 112 H620 M20 152 H620 M20 192 H620 M20 232 H620 M20 272 H620 M20 312 H620" />
        <path d="M40 24 V324 M80 24 V324 M120 24 V324 M160 24 V324 M200 24 V324 M240 24 V324 M280 24 V324 M320 24 V324 M360 24 V324 M400 24 V324 M440 24 V324 M480 24 V324 M520 24 V324 M560 24 V324 M600 24 V324" />
      </g>

      <g className="medisync-technical-crosshair" aria-hidden="true">
        <path d="M320 40 V76 M320 274 V306 M182 176 H214 M426 176 H458" />
        <circle cx="320" cy="176" r="3" />
      </g>

      <g className="medisync-connections" aria-hidden="true">
        <path d="M111 118 V142 H234" />
        <path d="M529 118 V142 H406" />
        <path d="M111 232 V210 H234" />
        <path d="M529 232 V210 H406" />
        <path d="M320 286 V258" />
      </g>
      <g className="medisync-circuit-junctions" aria-hidden="true">
        <circle cx="111" cy="142" r="4" /><circle cx="529" cy="142" r="4" /><circle cx="111" cy="210" r="4" /><circle cx="529" cy="210" r="4" /><circle cx="320" cy="258" r="4" />
      </g>
      <g className="medisync-data-packets" aria-hidden="true">
        <circle className="medisync-data-packet packet-one" cx="156" cy="142" r="3" />
        <circle className="medisync-data-packet packet-two" cx="484" cy="142" r="3" />
        <circle className="medisync-data-packet packet-three" cx="156" cy="210" r="3" />
        <circle className="medisync-data-packet packet-four" cx="484" cy="210" r="3" />
        <circle className="medisync-data-packet packet-five" cx="320" cy="270" r="3" />
      </g>

      <g className="medisync-health-core" transform="translate(320 176)">
        <circle className="medisync-core-ring medisync-core-ring-primary" r="57" />
        <circle className="medisync-core-ring medisync-core-ring-secondary" r="72" />
        <circle className="medisync-core-ring medisync-core-ring-dashed" r="82" />
        <path className="medisync-core-cross" d="M-14 -45 H14 V-14 H45 V14 H14 V45 H-14 V14 H-45 V-14 H-14 Z" />
        <path className="medisync-core-cross-inner" d="M-7 -34 H7 V-7 H34 V7 H7 V34 H-7 V7 H-34 V-7 H-7 Z" />
        <circle className="medisync-core-node" r="5" />
      </g>

      <path className="medisync-health-ecg" d={ecgPath} />
      <path className="medisync-health-ecg-trail" d={ecgPath} />
      <circle className="medisync-health-ecg-pulse" cx="106" cy="176" r="4" aria-hidden="true" />

      <g className="medisync-module medisync-module-ocr" style={{ '--module-delay': '620ms' }}>
        <rect className="medisync-module-box" x="28" y="48" width="166" height="70" />
        <circle className="medisync-module-status" cx="180" cy="60" r="3" />
        <text className="medisync-module-title" x="40" y="68">OCR SCANNER</text>
        <text className="medisync-module-subtitle" x="40" y="82">PRESCRIPTION PROCESSING</text>
        <g className="medisync-icon-document" transform="translate(40 91)"><rect x="0" y="0" width="22" height="18" /><path d="M5 5 H17 M5 10 H17 M5 15 H13" /><path className="medisync-icon-scan" d="M-3 10 H25" /></g>
      </g>

      <g className="medisync-module medisync-module-ai" style={{ '--module-delay': '760ms' }}>
        <rect className="medisync-module-box" x="446" y="48" width="166" height="70" />
        <circle className="medisync-module-status" cx="598" cy="60" r="3" />
        <text className="medisync-module-title" x="458" y="68">AI NURSE</text>
        <text className="medisync-module-subtitle" x="458" y="82">INTELLIGENT ASSISTANCE</text>
        <g className="medisync-icon-chat" transform="translate(458 91)"><path d="M0 0 H22 V16 H9 L4 21 V16 H0 Z" /><path d="M5 6 H17 M5 11 H14" /><circle cx="29" cy="5" r="2" /><circle cx="36" cy="5" r="2" /><circle cx="43" cy="5" r="2" /></g>
      </g>

      <g className="medisync-module medisync-module-medication" style={{ '--module-delay': '900ms' }}>
        <rect className="medisync-module-box" x="28" y="218" width="166" height="66" />
        <circle className="medisync-module-status" cx="180" cy="230" r="3" />
        <text className="medisync-module-title" x="40" y="238">MEDICATION</text>
        <text className="medisync-module-subtitle" x="40" y="252">REMINDER SYSTEM</text>
        <g className="medisync-icon-calendar" transform="translate(40 260)"><rect x="0" y="0" width="22" height="17" /><path d="M0 5 H22 M5 -3 V4 M17 -3 V4 M6 11 L10 14 L17 8" /></g>
      </g>

      <g className="medisync-module medisync-module-caregiver" style={{ '--module-delay': '1040ms' }}>
        <rect className="medisync-module-box" x="446" y="218" width="166" height="66" />
        <circle className="medisync-module-status" cx="598" cy="230" r="3" />
        <text className="medisync-module-title" x="458" y="238">CAREGIVER</text>
        <text className="medisync-module-subtitle" x="458" y="252">CONNECTED CARE</text>
        <g className="medisync-icon-caregiver" transform="translate(458 260)"><circle cx="7" cy="4" r="4" /><circle cx="20" cy="4" r="4" /><path d="M0 18 C0 10 14 10 14 18 M14 18 C14 10 28 10 28 18" /><path className="medisync-notification-wave" d="M35 4 C41 8 41 14 35 18 M40 0 C49 7 49 15 40 22" /></g>
      </g>

      <g className="medisync-module medisync-module-data" style={{ '--module-delay': '1180ms' }}>
        <rect className="medisync-module-box" x="240" y="292" width="160" height="34" />
        <circle className="medisync-module-status" cx="386" cy="304" r="3" />
        <text className="medisync-module-title" x="252" y="307">PATIENT DATA</text>
        <text className="medisync-module-subtitle" x="252" y="318">ILLUSTRATIVE FLOW</text>
        <g className="medisync-icon-data" transform="translate(365 301)"><path d="M0 0 C0 -5 12 -5 12 0 V15 C12 20 0 20 0 15 Z M0 0 C0 5 12 5 12 0 M0 7 C0 12 12 12 12 7" /></g>
      </g>

      <text className="medisync-core-label" x="320" y="90" textAnchor="middle">MEDISYNC CORE</text>
      <text className="medisync-core-micro" x="320" y="274" textAnchor="middle">ILLUSTRATIVE WORKFLOW // NO PATIENT DATA</text>
    </svg>
    <div className="medisync-viz-footer">
      <span>OCR → AI → MEDICATION → CARE</span>
      <span><i className="fa-solid fa-circle"></i> DEMO VISUALIZATION</span>
    </div>
  </div>
);

const MediSyncShowcase = ({ project }) => (
  <article id="project-medisync" className="medisync-showcase neo-card border-[#a855f7] !shadow-[8px_8px_0px_#a855f7]">
    <div className="medisync-window-header bg-[#a855f7] text-black">
      <span><i className="fa-solid fa-heart-pulse mr-2"></i>02 / AI HEALTHCARE &amp; FULL-STACK DEVELOPMENT</span>
      <span className="medisync-window-controls" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
    <div className="grid min-w-0 lg:grid-cols-[45fr_55fr]">
      <div className="medisync-showcase-info p-5 sm:p-7">
        <span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em] text-[#a855f7]">PROJECT 02 // AI HEALTHCARE &amp; FULL-STACK DEVELOPMENT</span>
        <h3 className="mt-4 text-4xl font-black uppercase leading-none text-white sm:text-5xl">
          <ScrollTypewriter text="MediSync" speed={36} />
        </h3>
        <p className="mt-2 font-['Fira_Code'] text-xs font-bold uppercase tracking-[0.12em] text-[#a855f7]">Intelligent Healthcare. Connected Care.</p>
        <p className="mt-4 text-sm leading-relaxed text-gray-300">
          <ScrollTypewriter text="MediSync is an AI-powered healthcare platform designed to connect doctors, patients and caregivers through a unified digital ecosystem. It simplifies prescription management using OCR and AI-assisted processing, supports medication adherence through automated reminders, enables caregiver coordination and provides an intelligent AI Nurse for conversational support and application navigation." speed={7} />
        </p>

        <div className="mt-6 border-y-2 border-zinc-800 py-4">
          <span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-widest text-[#a855f7]">TECHNOLOGY STACK</span>
          <div className="mt-3 flex flex-wrap gap-2">
            {showcaseStack.map((skill, index) => <span key={skill} className="medisync-stack-tag" style={{ '--tag-delay': `${index * 70}ms` }}>{skill}</span>)}
          </div>
        </div>

        <div className="mt-5 border-l-4 border-[#a855f7] bg-[#14151f] px-3 py-2">
          <span className="font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">PROJECT FOCUS</span>
          <strong className="mt-1 block text-sm uppercase text-white">AI-powered healthcare, medication adherence &amp; connected care.</strong>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/projects/medisync" onClick={() => { playCyberBeep(850, 'sine', 0.04); window.scrollTo(0, 0); }} className="medisync-case-study neo-btn bg-[#a855f7] px-4 py-3 text-xs font-black">
            EXPLORE CASE STUDY <span aria-hidden="true">↗</span>
          </a>
          <a href={project.github} target="_blank" rel="noreferrer" onClick={() => playCyberBeep(900, 'sine', 0.03)} className="medisync-github neo-btn-outline px-4 py-3 text-xs font-black">
            GITHUB <i className="fa-brands fa-github"></i>
          </a>
        </div>
      </div>
      <MediSyncVisualization />
    </div>
  </article>
);

export { MediSyncVisualization };
export default MediSyncShowcase;
