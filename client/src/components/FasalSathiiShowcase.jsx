import { useEffect, useRef } from 'react';
import { playCyberBeep } from '../utils/audio';
import ProjectActionButtons from './ProjectActionButtons';

export const FasalSathiiVisualV2 = ({ compact = false }) => {
  const visualRef = useRef(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      visual.classList.toggle('fasal-v2-is-active', entry.isIntersecting);
      if (entry.isIntersecting) visual.classList.add('fasal-v2-has-entered');
    }, { threshold: 0.12 });

    observer.observe(visual);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={visualRef}
      className={`fasal-v2-visualization ${compact ? 'fasal-v2-compact' : ''}`}
      role="img"
      aria-label="FasalSathii illustrative AI crop scanning workflow"
    >
      <span className="fasal-v2-border" aria-hidden="true" />
      <div className="fasal-v2-topline"><span>● AGRITECH SYSTEM // AI CROP VISION</span><span>DEMO MODE</span></div>
      <div className="fasal-v2-wordmark"><strong>FASALSATHII</strong><span>INTELLIGENT AGRICULTURE</span></div>
      <svg className="fasal-v2-svg" viewBox="0 0 500 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs><pattern id="fasal-v2-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" className="fasal-v2-grid-line" /></pattern></defs>
        <rect width="500" height="300" fill="url(#fasal-v2-grid)" className="fasal-v2-grid-fill" />
        <path d="M80 245h340l-34 25H114z" className="fasal-v2-platform-shadow" />
        <path d="M95 232h310l25 15H70z" className="fasal-v2-platform-top" />
        <path d="M70 247h360v11H104z" className="fasal-v2-platform-side" />
        <path d="M90 84h110M300 84h110M91 205h100M309 205h100" className="fasal-v2-data-path" />
        <circle cx="90" cy="84" r="4" className="fasal-v2-data-node" /><circle cx="410" cy="84" r="4" className="fasal-v2-data-node" /><circle cx="91" cy="205" r="4" className="fasal-v2-data-node" /><circle cx="409" cy="205" r="4" className="fasal-v2-data-node" />
        <g className="fasal-v2-analysis-panel"><rect x="26" y="62" width="110" height="48" /><text x="38" y="80">AI DETECTION</text><text x="38" y="96">CROP VISION // READY</text><path d="M38 102h74" /></g>
        <g className="fasal-v2-progress-panel"><rect x="364" y="62" width="110" height="48" /><text x="376" y="80">SCAN PROGRESS</text><path d="M376 95h82" /><path d="M376 95h52" className="fasal-v2-progress" /><text x="376" y="103">DEMO ANALYSIS</text></g>
        <rect x="146" y="55" width="208" height="150" className="fasal-v2-scan-frame" />
        <path d="M146 79V55h24M330 55h24v24M146 181v24h24M330 205h24v-24" className="fasal-v2-bracket" />
        <g className="fasal-v2-radar"><circle cx="250" cy="131" r="72" /><circle cx="250" cy="131" r="58" /></g>
        <g className="fasal-v2-leaf fasal-v2-leaf-float">
          <path className="fasal-v2-leaf-shadow" d="M248 196c-39-22-66-59-59-99 8-42 44-66 92-78 21 40 24 78 5 111-11 19-25 40-38 66Z" />
          <path className="fasal-v2-leaf-body" d="M248 193c-39-22-66-59-59-99 8-42 44-66 92-78 21 40 24 78 5 111-11 19-25 40-38 66Z" />
          <path className="fasal-v2-leaf-stem" d="M248 210c5-46 15-103 33-194" />
          <path className="fasal-v2-leaf-vein" d="M252 188c-19-14-37-32-52-52M257 165c26-14 44-30 58-51M262 139c-20-13-34-27-47-43M267 113c20-12 32-25 43-42M272 84c-14-10-23-20-30-32" />
          <circle cx="252" cy="165" r="4" className="fasal-v2-detection-marker" /><circle cx="267" cy="113" r="4" className="fasal-v2-detection-marker" />
        </g>
        <g className="fasal-v2-scan-beam"><rect x="148" y="57" width="204" height="18" /><line x1="148" y1="66" x2="352" y2="66" /><circle cx="350" cy="66" r="4" /></g>
        <circle cx="250" cy="131" r="5" className="fasal-v2-core-pulse" />
        <circle cx="90" cy="84" r="3" className="fasal-v2-packet fasal-v2-packet-one" /><circle cx="410" cy="84" r="3" className="fasal-v2-packet fasal-v2-packet-two" />
      </svg>
      <div className="fasal-v2-caption"><strong>SMART CROP ANALYSIS</strong><span>DETECT · ANALYSE · ADVISE</span></div>
      <div className="fasal-v2-footer"><span>● CROP MONITORING</span><span>AI ASSISTED</span></div>
    </div>
  );
};

export const FasalSathiiVisualization = FasalSathiiVisualV2;

const FasalSathiiShowcase = ({ project }) => (
  <article id="project-fasalsathi" className="fasal-showcase">
    <span className="fasal-border-draw" aria-hidden="true"></span>
    <span className="fasal-border-runner" aria-hidden="true"></span>
    <span className="fasal-border-sides" aria-hidden="true"></span>
    <div className="medisync-window-header fasal-window-header bg-[#10b981] text-black">
      <span><i className="fa-solid fa-seedling mr-2"></i>03 / AGRITECH &amp; ARTIFICIAL INTELLIGENCE</span>
      <span className="medisync-window-controls" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
    <div className="fasal-showcase-body">
      <div className="grid min-w-0 fasal-showcase-grid">
        <a href="/projects/fasalsathii" onClick={() => { playCyberBeep(850, 'sine', 0.04); window.scrollTo(0, 0); }} className="fasal-visualization-link" aria-label="Open FasalSathii case study">
          <FasalSathiiVisualV2 />
        </a>
        <div className="fasal-showcase-info min-w-0 px-3 py-1 sm:px-4 lg:pl-4 lg:pr-1">
        <span className="fasal-project-category font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em] text-[#10b981]">03 / AGRITECH &amp; ARTIFICIAL INTELLIGENCE</span>
        <h3 className="mt-4 text-3xl font-black leading-none text-white sm:text-4xl">
          FasalSathii.
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-gray-300">
          AI farming tools for crop monitoring, irrigation guidance, disease detection and market information.
        </p>

        <div className="fasal-focus-line mt-5">
          <strong>FOCUS:</strong> Smart irrigation, crop care &amp; mandi prices.
        </div>

        <ProjectActionButtons className="mt-5 project-actions-fasal" accent="#10b981" actions={[
          { kind: 'case-study', label: 'EXPLORE CASE STUDY', href: '/projects/fasalsathii', onClick: () => { playCyberBeep(850, 'sine', 0.04); window.scrollTo(0, 0); } },
          project.github && { kind: 'github', label: 'GITHUB', href: project.github, external: true, onClick: () => playCyberBeep(900, 'sine', 0.03) },
        ]} />
        </div>
      </div>
    </div>
  </article>
);

export default FasalSathiiShowcase;
