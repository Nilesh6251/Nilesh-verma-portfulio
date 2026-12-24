import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';

const experienceAccentHex = {
  'text-[#2f8d46]': '#2f8d46',
  'text-[#3b82f6]': '#3b82f6',
  'text-[#a855f7]': '#a855f7',
  'text-[#10b981]': '#10b981',
  'text-[#ff9900]': '#ff9900',
};

const journey = [
  {
    year: 'CURRENT',
    icon: 'fa-bullhorn',
    label: 'PUBLIC RELATIONS & LEADERSHIP',
    title: 'PUBLIC RELATIONS HEAD (PR HEAD)',
    organization: 'DEVLINKHUB · DEVELOPER COMMUNITY',
    color: 'border-[#3b82f6]',
    accent: 'text-[#3b82f6]',
    shadow: '#3b82f6',
    detail: 'Lead PR, partnerships, sponsorship outreach and brand communication, connecting technology organizations with DevLinkHub events and initiatives.',
    skills: ['Public Relations', 'Strategic Partnerships', 'Sponsorship Outreach', 'Brand Communication', 'Corporate Outreach', 'Event Promotion'],
    website: 'https://devlinkhub.in',
  },
  {
    year: 'UNDATED',
    icon: 'fa-code',
    logo: 'https://cdn.simpleicons.org/geeksforgeeks/2F8D46',
    label: 'COMMUNITY LEADERSHIP',
    title: 'GEEKSFORGEEKS CAMPUS AMBASSADOR',
    organization: 'GEEKSFORGEEKS · CAMPUS MANTRI PROGRAM',
    color: 'border-[#2f8d46]',
    accent: 'text-[#2f8d46]',
    shadow: '#2f8d46',
    detail: 'Represented GeeksforGeeks on campus, promoting technical learning and student participation in developer initiatives.',
    skills: ['Leadership', 'Community Building', 'Technical Outreach', 'Student Engagement'],
  },
  {
    year: '2025', icon: 'fa-cloud', label: 'INDUSTRY INTERNSHIP', title: 'Google Cloud Generative AI Virtual Internship', organization: 'SmartBridge · Supported by Google Cloud · Remote', color: 'border-[#3b82f6]', accent: 'text-[#3b82f6]',
    detail: 'Built generative AI applications with Vertex AI and completed labs in prompt engineering and LLM fundamentals.',
    skills: ['Python', 'Vertex AI', 'BigQuery', 'Cloud Functions'],
  },
  {
    year: 'MAY 2025',
    icon: 'fa-cloud',
    label: 'CLOUD EDUCATION & TRAINING',
    title: 'AWS ACADEMY CLOUD FOUNDATIONS',
    organization: 'AMAZON WEB SERVICES (AWS) · AWS ACADEMY',
    color: 'border-[#ff9900]',
    accent: 'text-[#ff9900]',
    shadow: '#ff9900',
    detail: 'Completed AWS Academy Cloud Foundations training in core services, architecture, security, networking, storage and pricing.',
    skills: ['AWS Cloud', 'Cloud Computing', 'Cloud Security', 'Cloud Architecture', 'AWS Core Services'],
  },
  {
    year: '2024–2028', icon: 'fa-graduation-cap', label: 'UNDERGRADUATE DEGREE', title: 'B.Tech in Information Technology', organization: 'Bansal Institute of Science & Technology · Bhopal', color: 'border-[#a855f7]', accent: 'text-[#a855f7]',
    detail: 'Current academic standing: CGPA 6.8 / 10.0 through Semester III, with focus on AI, cloud computing, and full-stack web architecture.',
    skills: ['B.Tech IT', 'CGPA 6.8', 'DSA', 'SQL'],
  },
];

const achievements = [
  { icon: 'fa-trophy', title: '4th Position — Internal Smart India Hackathon (SIH) 2025', detail: 'Awarded for engineering FasalSathi, an AI-powered smart agriculture platform with computer vision disease detection and localized farmer advisories.', color: 'border-[#facc15]', accent: 'text-[#facc15]' },
  { icon: 'fa-cloud', title: 'Google Cloud Skill Boost Badges', detail: 'Earned verified badges across Generative AI, prompt engineering, large language models, and cloud architecture.', color: 'border-[#3b82f6]', accent: 'text-[#3b82f6]' },
];

const Experience = () => (
  <section id="experience" className="py-20 sm:py-24 relative">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <ScrollReveal className="mb-10">
        <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-[#10b981] text-black font-['Fira_Code'] font-bold text-xs uppercase border-2 border-black shadow-[3px_3px_0px_#000]"><i className="fa-solid fa-timeline"></i> PROFESSIONAL JOURNEY</div>
        <h2 className="tools-skills-title experience-section-title mb-3"><ScrollTypewriter text="EXPERIENCE & EDUCATION" speed={42} /><span className="tools-skills-title-dot" aria-hidden="true">.</span></h2>
        <p className="text-gray-400 font-['Fira_Code'] text-sm uppercase tracking-wider">A concise record of verified work, learning, and technical milestones.</p>
      </ScrollReveal>

      <div className="relative border-l-2 border-zinc-800 ml-3 sm:ml-5 pl-6 sm:pl-8 space-y-5">
        {journey.map((item, index) => (
          <ScrollReveal key={item.title} className="relative portfolio-reveal" delay={index * 110} style={{ '--panel-accent': experienceAccentHex[item.accent] || '#10b981' }}>
          <article className={`experience-card relative bg-[#0f0f13] border-2 ${item.color} p-4 sm:p-5 shadow-[5px_5px_0px_#000]`} style={{ '--experience-accent': experienceAccentHex[item.accent] || '#10b981', '--experience-shadow': item.shadow || '#000', boxShadow: `5px 5px 0 ${item.shadow || '#000'}` }}>
            <div className={`experience-timeline-icon absolute -left-[35px] sm:-left-[43px] top-5 w-8 h-8 bg-[#0a0a0c] border-2 ${item.color} flex items-center justify-center ${item.accent}`} style={{ boxShadow: `3px 3px 0 ${item.shadow || '#000'}` }}>
              {item.logo ? <><img src={item.logo} alt="GeeksforGeeks logo" className="h-5 w-5 object-contain" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'block'; }} /><i className={`fa-solid ${item.icon} hidden text-xs`}></i></> : <i className={`fa-solid ${item.icon} text-xs`}></i>}
            </div>
            <div className="flex flex-col md:flex-row md:items-start gap-4">
              <div className="md:w-28 shrink-0"><span className={`font-['Fira_Code'] text-xs font-bold ${item.accent}`}>{item.year}</span><span className="experience-card-label block font-['Fira_Code'] text-gray-400 uppercase mt-1">{item.label}</span></div>
              <div className="flex-1"><h3 className="font-black uppercase text-white">{item.title}</h3><p className={`experience-organization font-['Fira_Code'] font-bold uppercase mt-1 ${item.accent}`}>{item.website ? <a href={item.website} target="_blank" rel="noreferrer" className="experience-organization-link" aria-label={`${item.organization}, opens in a new tab`}>{item.organization}<i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /></a> : item.organization}</p><p className="experience-detail text-gray-300 leading-relaxed mt-3">{item.detail}</p><div className="flex flex-wrap gap-1.5 mt-3">{item.skills.map(skill => <span key={skill} className="font-['Fira_Code'] text-xs text-gray-300 border border-zinc-700 px-2 py-1">{skill}</span>)}</div></div>
            </div>
          </article>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal className="mt-12" delay={180}>
        <div className="flex items-center gap-3 mb-4"><h3 className="selected-achievement-heading font-black uppercase text-white">ACHIEVEMENT<span className="text-[#facc15]">.</span></h3></div>
        <div className="grid md:grid-cols-2 gap-4">{achievements.map((item, index) => <ScrollReveal key={item.title} className="h-full portfolio-reveal" delay={index * 60} style={{ '--panel-accent': item.accent === 'text-[#facc15]' ? '#facc15' : '#3b82f6' }}><article className={`h-full bg-[#0f0f13] border-2 ${item.color} p-4 shadow-[4px_4px_0px_#000]`}><div className="flex gap-3"><span className={`w-9 h-9 shrink-0 border-2 border-black bg-[#0a0a0c] flex items-center justify-center ${item.accent}`}><i className={`fa-solid ${item.icon}`}></i></span><div><h4 className="text-base font-bold text-white leading-snug">{item.title}</h4><p className="text-base text-gray-300 leading-relaxed mt-2">{item.detail}</p></div></div></article></ScrollReveal>)}</div>
      </ScrollReveal>
    </div>
  </section>
);

export default Experience;
