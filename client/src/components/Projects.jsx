import { useState } from 'react';
import { playCyberBeep, playSuccessBeep } from '../utils/audio';
import { resumeData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import MediSyncShowcase from './MediSyncShowcase';
import FasalSathiiShowcase from './FasalSathiiShowcase';
import KisanSetuShowcase from './KisanSetuShowcase';
import MoreProjectCard from './MoreProjectCard';
import ProjectActionButtons from './ProjectActionButtons';

const getProjectAccent = (project) => project?.headerBg?.match(/#[\da-f]{6}/i)?.[0] || '#3b82f6';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    playSuccessBeep();
    setSelectedProject(project);
  };

  const closeModal = () => {
    playCyberBeep(500, 'sine', 0.05);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal className="mb-10 sm:mb-12">
          <h2 className="tools-skills-title">
            <ScrollTypewriter text="WORK" speed={42} /><span className="tools-skills-title-dot" aria-hidden="true">.</span>
          </h2>
        </ScrollReveal>

        {/* Featured Projects */}
        <ScrollReveal className="projects-subheading mb-5" style={{ '--panel-accent': '#facc15' }}>
          <h3><ScrollTypewriter text="FEATURED WORK" speed={34} /></h3>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-8">
          {resumeData.projects.filter((project) => ['MediSync', 'FasalSathi', 'KisanSetu'].includes(project.title)).map((project, index) => {
            const showcase = project.title === 'MediSync'
              ? <MediSyncShowcase project={project} />
              : project.title === 'FasalSathi'
                ? <FasalSathiiShowcase project={project} />
                : <KisanSetuShowcase project={project} />;
            const accent = project.title === 'MediSync' ? '#a855f7' : project.title === 'FasalSathi' ? '#10b981' : '#facc15';
            return <ScrollReveal key={project.id} className="h-full md:col-span-2 portfolio-reveal" delay={index * 65} style={{ '--panel-accent': accent }}>{showcase}</ScrollReveal>;
          })}
        </div>

        {/* More Projects */}
        <div className="more-projects-section">
          <ScrollReveal className="projects-subheading more-projects-heading" style={{ '--panel-accent': '#a855f7' }}>
            <h3><ScrollTypewriter text="MORE WORK" speed={34} /></h3>
            <p>Exploring more ideas through software, intelligent systems and digital experiences.</p>
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-2">
            {resumeData.projects.filter((project) => !['MediSync', 'FasalSathi', 'KisanSetu'].includes(project.title)).map((project, index) => (
              <ScrollReveal key={project.id} className="h-full" delay={index * 120}>
                <MoreProjectCard project={project} index={index} onOpenModal={openModal} />
              </ScrollReveal>
            ))}
          </div>
        </div>

      </div>

      {/* Interactive System Specs Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div className="neo-card p-0 border-2 border-white max-w-3xl w-full !shadow-[12px_12px_0px_#fff] bg-[#0f0f13] max-h-[90vh] flex flex-col overflow-hidden">
            
            {/* Modal Header */}
            <div className={`${selectedProject.headerBg} ${selectedProject.headerText} px-6 py-4 border-b-2 border-black flex items-center justify-between shrink-0`}>
              <div className="flex items-center gap-2 font-black uppercase text-base sm:text-lg">
                <i className="fa-solid fa-terminal"></i>
                <span>{selectedProject.title} // DEEP ARCHITECTURE SPEC</span>
              </div>
              <button 
                onClick={closeModal}
                className="w-7 h-7 bg-black text-white font-bold flex items-center justify-center hover:bg-red-600 transition-colors border-2 border-black"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
              <div>
                <span className="font-['Fira_Code'] text-xs font-bold text-[#facc15] uppercase tracking-wider block mb-1">
                  SYSTEM OVERVIEW & CLASSIFICATION
                </span>
                <h4 className="text-2xl font-black uppercase text-white mb-2">{selectedProject.sub}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{selectedProject.desc}</p>
              </div>

              {/* Full Tech Stack */}
              <div className="bg-[#0a0a0c] border-2 border-zinc-700 p-4">
                <div className="font-['Fira_Code'] font-bold text-xs text-[#3b82f6] uppercase mb-1 flex items-center gap-2">
                  <i className="fa-solid fa-code"></i>
                  <span>COMPLETE STACK LIST:</span>
                </div>
                <p className="font-['Fira_Code'] text-xs text-white leading-relaxed">
                  {selectedProject.techStackText}
                </p>
              </div>

              {/* Engineering Highlights */}
              <div className="bg-[#0a0a0c] border-2 border-zinc-800 p-4">
                <div className="font-['Fira_Code'] font-bold text-xs text-[#10b981] uppercase mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-microchip"></i>
                  <span>TECHNICAL ARCHITECTURE BREAKDOWN:</span>
                </div>
                <div className="space-y-3">
                  {selectedProject.techDeepDive.map((td, i) => (
                    <div key={i} className="text-xs border-l-2 border-[#10b981] pl-3 py-1 text-gray-300">
                      <strong className="text-white block font-['Fira_Code'] text-xs mb-0.5">
                        {td.label}:
                      </strong>
                      <span>{td.detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t-2 border-zinc-800 flex flex-wrap items-start gap-4">
                <ProjectActionButtons className="flex-1" accent={getProjectAccent(selectedProject)} actions={[
                  selectedProject.github && { kind: 'github', label: 'VIEW GITHUB REPOSITORY', href: selectedProject.github, external: true },
                ]} />
                <button 
                  onClick={closeModal}
                  className="px-6 py-3 border-2 border-zinc-700 text-gray-400 hover:text-white font-['Fira_Code'] font-bold text-xs uppercase"
                >
                  CLOSE
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;
