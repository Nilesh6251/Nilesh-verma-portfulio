import ScrollReveal from './ScrollReveal';
import { architectureNodes } from '../data/technicalData';

const ArchitectureDiagram = ({ selectedNode, onSelect }) => {
  const activeNode = architectureNodes.find((node) => node.id === selectedNode) || architectureNodes[0];

  return (
    <ScrollReveal className="neo-card portfolio-reveal border-[#3b82f6] !shadow-[7px_7px_0px_#3b82f6] p-4 sm:p-6" delay={120} style={{ '--panel-accent': '#3b82f6' }}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em] text-[#3b82f6]">ILLUSTRATIVE SYSTEM MAP</span>
          <h3 className="mt-2 text-xl font-black uppercase text-white sm:text-2xl">Full-Stack Development Architecture</h3>
        </div>
        <span className="border-2 border-[#10b981] px-2 py-1 font-['Fira_Code'] text-[10px] font-bold uppercase text-[#10b981]">NOT ONE PROJECT / REFERENCE FLOW</span>
      </div>

      <p className="mb-6 max-w-3xl font-['Fira_Code'] text-xs leading-relaxed text-gray-400">
        A practical reference architecture showing how the skills connect across a complete intelligent product. Individual projects use different subsets of this system.
      </p>

      <div className="architecture-diagram relative overflow-hidden border-2 border-zinc-800 bg-[#08080a] p-3 sm:p-5">
        <svg className="architecture-flow-svg pointer-events-none absolute inset-0 hidden h-full w-full md:block" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
          <path className="architecture-flow-line" style={{ '--flow-accent': activeNode.accent }} d="M92 86 H908" />
          <path className="architecture-flow-line" style={{ '--flow-accent': activeNode.accent }} d="M220 86 V250 H780 V86" />
          <path className="architecture-flow-line" style={{ '--flow-accent': activeNode.accent }} d="M500 86 V250" />
          <circle className="architecture-packet" style={{ '--flow-accent': activeNode.accent }} cx="92" cy="86" r="4" />
          <circle className="architecture-packet architecture-packet-delay" style={{ '--flow-accent': activeNode.accent }} cx="500" cy="86" r="4" />
          <circle className="architecture-packet architecture-packet-reverse" style={{ '--flow-accent': activeNode.accent }} cx="780" cy="250" r="4" />
        </svg>

        <div className="relative z-10 grid gap-3 sm:grid-cols-2 md:min-h-[330px] md:grid-cols-4 md:items-start md:gap-5">
          {architectureNodes.map((node, index) => (
            <button
              type="button"
              key={node.id}
              aria-pressed={selectedNode === node.id}
              onClick={() => onSelect(node.id)}
              className={`architecture-node text-left ${index > 3 ? 'md:mt-24' : ''} ${selectedNode === node.id ? 'architecture-node-active' : ''}`}
              style={{ '--node-accent': node.accent, '--node-delay': `${index * 110}ms` }}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="architecture-node-icon" aria-hidden="true"><i className={`fa-solid ${node.icon}`}></i></span>
                <span className="font-['Fira_Code'] text-[10px] font-bold text-gray-600">0{index + 1}</span>
              </span>
              <span className="mt-4 block text-sm font-black uppercase text-white">{node.title}</span>
              <span className="mt-2 block font-['Fira_Code'] text-[10px] leading-relaxed text-gray-400">{node.stack}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 border-t-2 border-zinc-800 pt-4 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-widest" style={{ color: activeNode.accent }}>SELECTED NODE // {activeNode.title}</span>
          <p className="mt-1 text-sm leading-relaxed text-gray-300">{activeNode.detail}</p>
        </div>
        <span className="border-2 border-zinc-700 px-3 py-2 font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-400">{activeNode.stack}</span>
      </div>
    </ScrollReveal>
  );
};

export default ArchitectureDiagram;
