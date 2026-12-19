import { useEffect, useRef, useState } from 'react';
import { playCyberBeep } from '../utils/audio';
import ScrollTypewriter from './ScrollTypewriter';

const showcaseStack = ['React', 'Python', 'FastAPI', 'TensorFlow'];

export const FasalSathiiVisualization = ({ compact = false }) => {
  const visualizationRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !visualizationRef.current) return;
    const node = visualizationRef.current;
    const bounds = node.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    const tiltX = (((event.clientX - bounds.left) / bounds.width) - 0.5) * 2.4;
    const tiltY = (((event.clientY - bounds.top) / bounds.height) - 0.5) * -2.4;
    node.style.setProperty('--spotlight-x', `${x.toFixed(2)}%`);
    node.style.setProperty('--spotlight-y', `${y.toFixed(2)}%`);
    node.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
    node.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
    node.classList.add('fasal-pointer-active');
  };

  const handlePointerLeave = () => {
    if (!visualizationRef.current) return;
    visualizationRef.current.classList.remove('fasal-pointer-active');
    visualizationRef.current.style.setProperty('--spotlight-x', '50%');
    visualizationRef.current.style.setProperty('--spotlight-y', '50%');
    visualizationRef.current.style.setProperty('--tilt-x', '0deg');
    visualizationRef.current.style.setProperty('--tilt-y', '0deg');
  };

  useEffect(() => {
    if (!visualizationRef.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setIsActive(entry.isIntersecting);
      if (entry.isIntersecting) setHasEntered(true);
    }, { threshold: 0.15 });
    observer.observe(visualizationRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={visualizationRef}
      className={`fasal-visualization ${compact ? 'fasal-visualization-compact' : ''} ${hasEntered ? 'fasal-has-entered' : ''} ${isActive ? 'fasal-is-active' : ''}`}
      role="img"
      aria-label="Animated FasalSathii intelligent agriculture visualization"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className="fasal-cursor-spotlight" aria-hidden="true"></span>
      <div className="fasal-viz-topline"><span><i className="fa-solid fa-circle"></i> AGRITECH SYSTEM</span><i className="fa-solid fa-seedling" aria-hidden="true"></i></div>
      <div className="fasal-viz-stage">
        <div className="fasal-viz-wordmark">
          <ScrollTypewriter as="strong" text="FASALSATHII" speed={28} />
          <span>INTELLIGENT AGRICULTURE</span>
        </div>
        <svg className="fasal-viz-svg" viewBox="0 0 500 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <g className="fasal-grid-lines">
            <path className="fasal-grid-horizontal" d="M26 22 H474 M26 62 H474 M26 102 H474 M26 142 H474 M26 182 H474 M26 222 H474 M26 262 H474" />
            <path className="fasal-grid-vertical" d="M46 12 V288 M106 12 V288 M166 12 V288 M226 12 V288 M286 12 V288 M346 12 V288 M406 12 V288 M466 12 V288" />
          </g>
          <g className="fasal-grid-nodes" aria-hidden="true">
            <circle className="fasal-grid-node" cx="106" cy="102" r="2" />
            <circle className="fasal-grid-node" cx="286" cy="142" r="2" />
            <circle className="fasal-grid-node" cx="406" cy="222" r="2" />
            <circle className="fasal-grid-node" cx="166" cy="262" r="2" />
          </g>
          <g className="fasal-corner-brackets">
            <path className="fasal-bracket fasal-bracket-tl" d="M130 52 V30 H152" />
            <path className="fasal-bracket fasal-bracket-tr" d="M348 30 H370 V52" />
            <path className="fasal-bracket fasal-bracket-bl" d="M130 248 V270 H152" />
            <path className="fasal-bracket fasal-bracket-br" d="M348 270 V248 H370" />
          </g>
          <rect className="fasal-scan-box" x="130" y="30" width="240" height="240" />
          <g className="fasal-radar-waves" aria-hidden="true">
            <circle className="fasal-radar-wave fasal-radar-wave-one" cx="250" cy="149" r="62" />
            <circle className="fasal-radar-wave fasal-radar-wave-two" cx="250" cy="149" r="62" />
          </g>
          <g className="fasal-leaf">
            <path
              className="fasal-leaf-outline"
              d="M248 270 C200 244 165 205 165 155 C166 99 205 58 259 34 C294 72 330 114 325 164 C320 216 280 255 248 270 Z"
            />
            <path className="fasal-leaf-vein fasal-leaf-stem" d="M248 270 C252 215 256 140 259 34" />
            <path className="fasal-leaf-vein fasal-vein-one" d="M251 245 C226 224 198 199 180 175" />
            <path className="fasal-leaf-vein fasal-vein-two" d="M254 220 C280 198 304 174 320 147" />
            <path className="fasal-leaf-vein fasal-vein-three" d="M255 192 C230 175 207 153 188 129" />
            <path className="fasal-leaf-vein fasal-vein-four" d="M257 162 C282 143 302 118 313 95" />
            <path className="fasal-leaf-vein fasal-vein-five" d="M258 132 C241 116 224 98 214 79" />
            <path className="fasal-leaf-vein fasal-vein-six" d="M259 98 C272 83 282 67 287 54" />
            <g className="fasal-energy-pulses" aria-hidden="true">
              <circle className="fasal-energy-pulse fasal-energy-pulse-one" cx="249" cy="251" r="3" />
              <circle className="fasal-energy-pulse fasal-energy-pulse-two" cx="253" cy="209" r="3" />
              <circle className="fasal-energy-pulse fasal-energy-pulse-three" cx="256" cy="166" r="3" />
            </g>
          </g>
          <line className="fasal-scan-axis" x1="130" y1="149" x2="370" y2="149" />
          <circle className="fasal-scan-axis-dot" cx="370" cy="149" r="4" />
          <g className="fasal-scan-sweep" aria-hidden="true">
            <rect className="fasal-scan-trail" x="131" y="30" width="238" height="24" />
            <line className="fasal-scan-line" x1="131" y1="30" x2="369" y2="30" />
            <circle className="fasal-scan-pulse" cx="369" cy="30" r="4" />
          </g>
        </svg>
        <div className="fasal-data-particles" aria-hidden="true">
          <i className="fasal-data-particle fasal-data-particle-one"></i>
          <i className="fasal-data-particle fasal-data-particle-two"></i>
          <i className="fasal-data-particle fasal-data-particle-three"></i>
        </div>
        <strong className="fasal-viz-caption">SMART CROP ANALYSIS</strong>
        <span className="fasal-viz-microcopy">DETECT · ANALYSE · ADVISE</span>
      </div>
      <div className="fasal-viz-footer">
        <span><i className="fa-solid fa-circle"></i> CROP MONITORING</span>
        <span>AI ASSISTED</span>
      </div>
    </div>
  );
};

const handleMagneticButtonMove = (event) => {
  if (event.pointerType !== 'mouse') return;
  const button = event.currentTarget;
  const bounds = button.getBoundingClientRect();
  const x = ((event.clientX - (bounds.left + bounds.width / 2)) / bounds.width) * 8;
  const y = ((event.clientY - (bounds.top + bounds.height / 2)) / bounds.height) * 8;
  button.style.setProperty('--magnetic-x', `${x.toFixed(2)}px`);
  button.style.setProperty('--magnetic-y', `${y.toFixed(2)}px`);
};

const resetMagneticButton = (event) => {
  event.currentTarget.style.setProperty('--magnetic-x', '0px');
  event.currentTarget.style.setProperty('--magnetic-y', '0px');
};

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
          <FasalSathiiVisualization />
        </a>
        <div className="fasal-showcase-info min-w-0 px-3 py-1 sm:px-4 lg:pl-4 lg:pr-1">
        <span className="fasal-project-category font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em] text-[#10b981]"><ScrollTypewriter text="03 / AGRITECH & ARTIFICIAL INTELLIGENCE" speed={18} /></span>
        <h3 className="mt-4 text-4xl font-black leading-none text-white sm:text-5xl">
          <ScrollTypewriter text="FasalSathii." speed={36} />
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-gray-300">
          <ScrollTypewriter text="An intelligent farming assistant designed to help farmers monitor soil conditions, manage irrigation, detect crop diseases and access agricultural market information." speed={7} />
        </p>

        <div className="fasal-stack-divider mt-5 border-b-2 border-zinc-800 pb-5">
          <div className="flex flex-wrap gap-2">
            {showcaseStack.map((skill, index) => <span key={skill} className="fasal-stack-tag" style={{ '--tag-delay': `${index * 65}ms` }}>{skill}</span>)}
          </div>
        </div>

        <div className="fasal-focus-line mt-5">
          <strong>FOCUS:</strong> Smart irrigation, crop care &amp; mandi prices.
        </div>

        <div className="mt-5">
          <a href="/projects/fasalsathii" onPointerMove={handleMagneticButtonMove} onPointerLeave={resetMagneticButton} onClick={() => { playCyberBeep(850, 'sine', 0.04); window.scrollTo(0, 0); }} className="fasal-case-study">
            EXPLORE CASE STUDY <span aria-hidden="true">↗</span>
          </a>
          <a href={project.github} target="_blank" rel="noreferrer" onClick={() => playCyberBeep(900, 'sine', 0.03)} className="fasal-github mt-3 justify-end font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">
            GITHUB REPOSITORY ↗
          </a>
        </div>
        </div>
      </div>
    </div>
  </article>
);

export default FasalSathiiShowcase;
