import { useEffect, useRef, useState } from 'react';
import { playCyberBeep } from '../utils/audio';
import ScrollTypewriter from './ScrollTypewriter';

const workflowNodes = [
  { short: '01', label: 'FARMER', sublabel: 'REGISTRATION', type: 'profile', x: 104, y: 72, path: 'M 278 153 L 146 99' },
  { short: '02', label: 'SMART SLOT', sublabel: 'BOOKING', type: 'calendar', x: 536, y: 72, path: 'M 362 153 L 494 99' },
  { short: '03', label: 'DIGITAL', sublabel: 'QUEUE', type: 'queue', x: 555, y: 195, path: 'M 386 195 L 491 195' },
  { short: '04', label: 'PAYMENT', sublabel: 'TRACKING', type: 'payment', x: 500, y: 318, path: 'M 362 237 L 458 291' },
  { short: '05', label: 'CROP', sublabel: 'VERIFICATION', type: 'verify', x: 140, y: 318, path: 'M 278 237 L 182 291' },
  { short: '06', label: 'PROCUREMENT', sublabel: 'COMPLETE', type: 'complete', x: 84, y: 195, path: 'M 254 195 L 149 195' },
];

const renderNodeIcon = (type) => {
  if (type === 'profile') return <><circle cx="0" cy="-8" r="5" /><path d="M-10 9 Q0 0 10 9" /></>;
  if (type === 'calendar') return <><rect x="-11" y="-10" width="22" height="20" /><path d="M-11-3 H11 M-6-14 V-7 M6-14 V-7" /><circle cx="-4" cy="3" r="1" /><circle cx="3" cy="3" r="1" /></>;
  if (type === 'queue') return <><path d="M-10-8 H10 M-10 0 H10 M-10 8 H10" /><circle cx="-14" cy="-8" r="1.5" /><circle cx="-14" cy="0" r="1.5" /><circle cx="-14" cy="8" r="1.5" /></>;
  if (type === 'payment') return <><rect x="-12" y="-9" width="24" height="18" /><path d="M-8-3 H8 M-8 3 H3" /><circle cx="8" cy="3" r="1" /></>;
  if (type === 'verify') return <><path d="M-12 0 L-3 9 L13-10" /><path d="M0-14 V-10" /></>;
  return <><path d="M-12 0 L-4 8 L13-10" /><circle cx="0" cy="0" r="13" /></>;
};

const KisanSetuVisualization = () => {
  const ref = useRef(null);
  const svgRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!ref.current) return undefined;
    const node = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEntered(true);
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    }, { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;
    if (isActive) svgRef.current.unpauseAnimations?.();
    else svgRef.current.pauseAnimations?.();
  }, [isActive]);

  const handlePointerMove = (event) => {
    if (!window.matchMedia('(pointer: fine)').matches || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
    ref.current.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
    ref.current.style.setProperty('--spotlight-opacity', '1');
  };

  return (
    <div ref={ref} onPointerMove={handlePointerMove} onPointerLeave={() => ref.current?.style.setProperty('--spotlight-opacity', '0')} className={`kisan-visualization ${hasEntered ? 'kisan-has-entered' : ''} ${isActive ? 'kisan-is-active' : ''}`} role="img" aria-label="KisanSetu animated radial agricultural procurement network">
      <span className="kisan-cursor-spotlight" aria-hidden="true"></span>
      <div className="kisan-viz-topline">
        <span><i className="fa-solid fa-circle"></i> PROCUREMENT NETWORK</span>
        <i className="fa-solid fa-route" aria-hidden="true"></i>
      </div>
      <div className="kisan-viz-stage">
        <div className="kisan-viz-wordmark">
          <strong>KISANSETU</strong>
          <span>CONNECTED AGRICULTURAL SYSTEM</span>
        </div>
        <svg ref={svgRef} className="kisan-viz-svg" viewBox="0 0 640 390" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <g className="kisan-grid-lines">
            <path d="M24 54 H616 M24 108 H616 M24 162 H616 M24 216 H616 M24 270 H616 M24 324 H616" />
            <path d="M50 30 V350 M101 30 V350 M152 30 V350 M203 30 V350 M254 30 V350 M305 30 V350 M356 30 V350 M407 30 V350 M458 30 V350 M509 30 V350 M560 30 V350 M611 30 V350" />
          </g>
          <g className="kisan-grid-intersections" aria-hidden="true">
            {[50, 152, 254, 356, 458, 560].map((x) => [54, 162, 270, 324].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />))}
          </g>
          <g className="kisan-scan-beam" aria-hidden="true"><rect x="36" y="40" width="568" height="2" /></g>
          <g className="kisan-radar-rings" aria-hidden="true">
            <circle cx="320" cy="195" r="74" />
            <circle cx="320" cy="195" r="92" />
            <circle cx="320" cy="195" r="111" />
          </g>
          <g className="kisan-network-connections" aria-hidden="true">
            {workflowNodes.map((node, index) => (
              <g key={node.short} className={`kisan-network-connection-group connection-${index + 1}`}>
                <path className="kisan-network-connection" d={node.path} />
                <circle className="kisan-network-packet" r="4" cx="0" cy="0">
                  <animateMotion dur="3.4s" begin={`${index * 0.28}s`} repeatCount="indefinite" path={node.path} />
                </circle>
              </g>
            ))}
          </g>
          <g className="kisan-central-system" transform="translate(320 195)">
            <circle className="kisan-central-halo" r="70" />
            <circle className="kisan-central-ring" r="60" />
            <path className="kisan-central-roof" d="M-31-4 L0-29 L31-4" />
            <path className="kisan-central-building" d="M-25-3 V25 H25 V-3 M-15 25 V7 H15 V25" />
            <path className="kisan-central-door" d="M-7 25 V11 H7 V25" />
            <text className="kisan-central-label" x="0" y="45">PROCUREMENT</text>
            <text className="kisan-central-micro" x="0" y="57">CENTER</text>
          </g>
          <g className="kisan-network-nodes">
            {workflowNodes.map((node, index) => (
              <g key={node.short} className={`kisan-network-node node-${index + 1}`} transform={`translate(${node.x} ${node.y})`}>
                <rect className="kisan-network-node-halo" x="-68" y="-36" width="136" height="72" />
                <rect className="kisan-network-node-card" x="-62" y="-30" width="124" height="60" />
                <g className={`kisan-node-icon kisan-node-icon-${node.type}`}>{renderNodeIcon(node.type)}</g>
                <text className="kisan-network-node-label" x="0" y="17">{node.label}</text>
                <text className="kisan-network-node-label" x="0" y="28">{node.sublabel}</text>
              </g>
            ))}
          </g>
          <g className="kisan-viz-labels"><text x="320" y="374">REGISTER · BOOK · VERIFY · COMPLETE</text></g>
        </svg>
      </div>
      <div className="kisan-viz-footer">
        <span><i className="fa-solid fa-circle"></i> CONNECTED WORKFLOW</span>
        <span className="kisan-footer-complete">QUEUE STATUS // PROCUREMENT READY</span>
      </div>
    </div>
  );
};

const KisanSetuShowcase = ({ project }) => (
  <article id="project-kisansetu" className="kisan-showcase neo-card">
    <span className="kisan-border-draw" aria-hidden="true"></span>
    <span className="kisan-border-runner" aria-hidden="true"></span>
    <span className="kisan-border-sides" aria-hidden="true"></span>
    <div className="medisync-window-header kisan-window-header bg-[#facc15] text-black">
      <span><i className="fa-solid fa-warehouse mr-2"></i>03 / AGRITECH PROCUREMENT</span>
      <span className="medisync-window-controls" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
    <div className="kisan-showcase-body">
      <div className="kisan-showcase-grid">
        <div className="kisan-showcase-info">
          <span className="kisan-project-category font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.15em] text-[#facc15]">AGRITECH / SMART PROCUREMENT &amp; DIGITAL QUEUE MANAGEMENT</span>
          <h3 className="mt-4 text-4xl font-black leading-none text-white sm:text-5xl"><ScrollTypewriter text="KisanSetu" speed={36} /><span className="kisan-title-period">.</span></h3>
          <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base"><ScrollTypewriter text={project.desc} speed={7} /></p>
          <div className="mt-6 border-y-2 border-zinc-800 py-4">
            <span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-widest text-[#facc15]">TECHNOLOGY STACK</span>
            <div className="mt-3 flex flex-wrap gap-2">{project.tags.map((skill, index) => <span key={skill} className="kisan-stack-tag" style={{ '--tag-delay': `${index * 65}ms` }}>{skill}</span>)}</div>
          </div>
          <div className="mt-5 border-l-4 border-[#facc15] bg-[#14151f] px-3 py-2"><span className="font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">PROJECT FOCUS</span><strong className="mt-1 block text-sm uppercase text-white">DIGITAL PROCUREMENT, SMART SLOT BOOKING &amp; QUEUE MANAGEMENT.</strong></div>
          <div className="mt-6 flex flex-wrap gap-3"><a href="/projects/kisansetu" onClick={() => { playCyberBeep(850, 'sine', 0.04); window.scrollTo(0, 0); }} className="kisan-case-study neo-btn bg-[#facc15] px-4 py-3 text-xs font-black">EXPLORE CASE STUDY <span aria-hidden="true">↗</span></a><a href={project.github} target="_blank" rel="noreferrer" onClick={() => playCyberBeep(900, 'sine', 0.03)} className="kisan-github neo-btn-outline px-4 py-3 text-xs font-black">GITHUB REPOSITORY <i className="fa-brands fa-github"></i></a></div>
        </div>
        <KisanSetuVisualization />
      </div>
    </div>
  </article>
);

export { KisanSetuVisualization };
export default KisanSetuShowcase;
