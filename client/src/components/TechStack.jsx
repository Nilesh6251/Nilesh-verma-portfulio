import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import { toolsSkillsCategories } from '../data/toolsSkillsData';

const SkillCategory = ({ category, index }) => {
  return (
    <ScrollReveal className={`tools-skill-category tools-skill-category-${category.id}`} delay={index * 55} style={{ '--skill-accent': category.accent }}>
      <div>
        <div className="tools-skill-divider" aria-hidden="true"></div>
        <h3 className="tools-skill-category-title"><i className={`fa-solid ${category.icon}`} aria-hidden="true" />{category.title}</h3>
        <div className="tools-skill-pills" aria-label={`${category.title} skills`}>
          {category.skills.map((skill, skillIndex) => <span key={skill} className="tools-skill-pill" style={{ '--pill-delay': `${skillIndex * 25}ms` }}>{skill}</span>)}
        </div>
      </div>
    </ScrollReveal>
  );
};

const TechStack = () => (
  <section id="stack" className="tools-skills-section relative py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <ScrollReveal className="tools-skills-header" style={{ '--skill-accent': '#6366f1' }}>
        <div className="tools-skills-heading-wrap">
          <div className="tools-skills-kicker">03 / TOOLS &amp; SKILLS</div>
          <h2 className="tools-skills-title"><ScrollTypewriter text="TOOLS & SKILLS" speed={42} /><span className="tools-skills-title-dot">.</span></h2>
        </div>
        <p className="tools-skills-intro">The tools and technologies I use across web development, mobile applications, artificial intelligence, cloud and community leadership.</p>
      </ScrollReveal>

      <div className="tools-skills-grid">
        {toolsSkillsCategories.map((category, index) => <SkillCategory key={category.id} category={category} index={index} />)}
      </div>
    </div>
  </section>
);

export default TechStack;
