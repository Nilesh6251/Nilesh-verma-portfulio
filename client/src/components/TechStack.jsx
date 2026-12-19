import { useEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import { toolsSkillsCategories } from '../data/toolsSkillsData';

const SkillCategory = ({ category, index }) => {
  const categoryRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!categoryRef.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
      if (entry.isIntersecting) setHighlightedIndex((current) => current < 0 ? 0 : current);
    }, { threshold: 0.2 });
    observer.observe(categoryRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isHovering || reduced) return undefined;
    const interval = window.setInterval(() => {
      setHighlightedIndex((current) => (current + 1) % category.skills.length);
    }, 1900);
    return () => window.clearInterval(interval);
  }, [category.skills.length, isHovering, isVisible, reduced]);

  return (
    <ScrollReveal className={`tools-skill-category tools-skill-category-${category.id}`} delay={index * 90} style={{ '--skill-accent': category.accent }}>
      <div ref={categoryRef} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
        <div className="tools-skill-divider" aria-hidden="true"></div>
        <h3 className="tools-skill-category-title"><ScrollTypewriter text={category.title} speed={25} /></h3>
        <div className="tools-skill-pills" aria-label={`${category.title} skills`}>
          {category.skills.map((skill, skillIndex) => <span key={skill} className={`tools-skill-pill ${highlightedIndex === skillIndex && !isHovering ? 'is-auto-highlighted' : ''}`} style={{ '--pill-delay': `${skillIndex * 65}ms` }}>{skill}</span>)}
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
