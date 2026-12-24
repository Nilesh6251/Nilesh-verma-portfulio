import { resumeData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import CertificationCard from './CertificationCard';

const expertise = [
  { icon: 'fa-layer-group', title: 'FULL-STACK DEVELOPMENT', summary: 'Responsive products from interface to API.', color: 'border-[#3b82f6]', accent: 'text-[#3b82f6]', shadow: '!shadow-[4px_4px_0px_#3b82f6]' },
  { icon: 'fa-brain', title: 'ARTIFICIAL INTELLIGENCE', summary: 'Practical AI features, retrieval and agents.', color: 'border-[#a855f7]', accent: 'text-[#a855f7]', shadow: '!shadow-[4px_4px_0px_#a855f7]' },
  { icon: 'fa-cloud', title: 'CLOUD TECHNOLOGIES', summary: 'Reliable deployment and cloud foundations.', color: 'border-[#10b981]', accent: 'text-[#10b981]', shadow: '!shadow-[4px_4px_0px_#10b981]' },
  { icon: 'fa-server', title: 'BACKEND ENGINEERING', summary: 'APIs, data models and application services.', color: 'border-[#facc15]', accent: 'text-[#facc15]', shadow: '!shadow-[4px_4px_0px_#facc15]' },
];

const credentials = [
  ...resumeData.certifications,
  {
    title: 'PromptWars × DevLinkHub',
    subtitle: 'Certificate of Appreciation · Organiser',
    issuer: 'Google for Developers',
    date: '15 December 2026',
    icon: 'fa-google',
    cardColor: 'border-[#3b82f6]',
    textColor: 'text-[#3b82f6]',
    verificationUrl: 'https://certificate.hack2skill.com/verify/2026H2S08PWC-032-O00004',
    verificationLabel: 'VERIFY CERTIFICATE',
    preview: true,
    recipient: 'Nilesh Verma',
    role: 'Organiser',
    programme: 'Google for Developers — Build with AI',
    location: 'Bhopal, Madhya Pradesh, India',
    credentialId: '2026H2S08PWC-032-O00004',
    description: 'Recognized for exceptional efforts in organizing and successfully delivering the PromptWars Community Programme, contributing to its smooth execution and overall success.',
  },
];

const About = () => (
  <section id="about" className="py-20 sm:py-24 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <ScrollReveal className="mb-10">
        <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-[#a855f7] text-black font-['Fira_Code'] font-bold text-xs uppercase border-2 border-black shadow-[3px_3px_0px_#000]">
          <i className="fa-solid fa-user-astronaut"></i> PROFILE &amp; CREDENTIALS
        </div>
        <h2 className="portfolio-main-heading mb-3 font-black uppercase tracking-tight text-white">
          <ScrollTypewriter text="ABOUT ME" speed={42} />
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">AI and full-stack developer building practical, cloud-deployed products.</p>
      </ScrollReveal>

      <div className="grid lg:grid-cols-12 gap-7 items-start">
        <ScrollReveal className="lg:col-span-5 portfolio-reveal" style={{ '--panel-accent': '#3b82f6' }}>
          <article className="neo-card p-5 sm:p-6 border-[#3b82f6] !shadow-[7px_7px_0px_#3b82f6]">
            <div className="about-profile-copy pt-0 pb-5">
              <p>I build full-stack and AI products with React, Python APIs and cloud tools, turning complex workflows into clear user experiences.</p>
              <p>As DevLinkHub’s PR Head, I lead partnerships and outreach for developer events.</p>
            </div>
            <div className="grid grid-cols-2 border-t-2 border-zinc-800">
              <div className="py-3 pr-3 border-r-2 border-zinc-800"><span className="about-info-label block text-[#a855f7] font-['Fira_Code'] font-bold uppercase">EDUCATION</span><span className="text-base font-bold text-white">B.Tech IT</span></div>
              <div className="py-3 pl-3"><span className="about-info-label block text-[#a855f7] font-['Fira_Code'] font-bold uppercase">GRADUATION</span><span className="text-base font-bold text-white">Expected 2028</span></div>
              <div className="py-3 pr-3 border-r-2 border-t-2 border-zinc-800"><span className="about-info-label block text-[#10b981] font-['Fira_Code'] font-bold uppercase">LOCATION</span><span className="text-base font-bold text-white">Bhopal, India</span></div>
              <div className="py-3 pl-3 border-t-2 border-zinc-800"><span className="about-info-label block text-[#10b981] font-['Fira_Code'] font-bold uppercase">FOCUS</span><span className="text-base font-bold text-white">AI · Cloud · Web</span></div>
            </div>
          </article>
        </ScrollReveal>

        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-['Fira_Code'] text-xs font-bold text-gray-400 uppercase tracking-widest">CORE EXPERTISE</h3>
            <span className="text-[#3b82f6] font-['Fira_Code'] text-xs">04 SYSTEMS</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {expertise.map((item, index) => (
              <ScrollReveal key={item.title} className="h-full portfolio-reveal" delay={index * 90} style={{ '--panel-accent': item.accent === 'text-[#3b82f6]' ? '#3b82f6' : item.accent === 'text-[#a855f7]' ? '#a855f7' : item.accent === 'text-[#10b981]' ? '#10b981' : '#facc15' }}>
              <article className={`h-full neo-card p-4 border-2 ${item.color} ${item.shadow}`}>
                <div className="flex items-start justify-between gap-3 mb-5">
                  <span className={`w-10 h-10 flex items-center justify-center border-2 border-black bg-[#0a0a0c] ${item.accent} text-lg`}><i className={`fa-solid ${item.icon}`}></i></span>
                  <span className="font-['Fira_Code'] text-xs text-gray-400">0{index + 1}</span>
                </div>
                <h4 className="text-base sm:text-lg font-black text-white uppercase mb-2">{item.title}</h4>
                <p className="text-sm leading-relaxed text-gray-300">{item.summary}</p>
              </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 border-t-2 border-zinc-800 pt-7">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h3 className="portfolio-large-section-heading font-black uppercase text-white">CERTIFICATIONS<span className="text-[#818cf8]">.</span></h3>
            <p className="mt-2 text-base leading-relaxed text-gray-300">Professional certifications, credentials and continuous learning.</p>
          </div>
          <i className="fa-solid fa-certificate text-[#facc15] text-2xl"></i>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
          {credentials.map((certification, index) => (
            <CertificationCard key={certification.title} certification={certification} index={index} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
