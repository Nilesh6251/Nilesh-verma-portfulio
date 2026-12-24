import { playCyberBeep } from '../utils/audio';
import { servicesData } from '../data/servicesData';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';

const ServiceIcon = ({ type }) => {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'square', strokeLinejoin: 'miter' };
  if (type === 'browser') return <svg viewBox="0 0 64 64" aria-hidden="true"><rect {...common} x="8" y="11" width="48" height="40" /><path {...common} d="M8 21h48M16 16h1M22 16h1M28 16h1M18 31h27M18 38h19M18 45h12" /></svg>;
  if (type === 'mobile') return <svg viewBox="0 0 64 64" aria-hidden="true"><rect {...common} x="19" y="7" width="26" height="50" /><path {...common} d="M28 13h8M26 48h12M26 22h12M26 28h12M26 34h7" /><circle {...common} cx="32" cy="52" r="1.5" /></svg>;
  if (type === 'dashboard') return <svg viewBox="0 0 64 64" aria-hidden="true"><rect {...common} x="8" y="9" width="48" height="46" /><path {...common} d="M8 21h48M17 31h10v14H17zM34 31h13v6H34zM34 42h13v3H34z" /></svg>;
  if (type === 'creative') return <svg viewBox="0 0 64 64" aria-hidden="true"><path {...common} d="M12 48 29 31M18 54l-6-6 24-24 6 6-24 24zM40 13l4-4 11 11-4 4zM42 38h13M48 32v13" /></svg>;
  if (type === 'social') return <svg viewBox="0 0 64 64" aria-hidden="true"><rect {...common} x="9" y="12" width="46" height="39" /><circle {...common} cx="20" cy="23" r="4" /><path {...common} d="M29 22h17M29 29h12M16 38h31M16 44h21" /></svg>;
  if (type === 'video') return <svg viewBox="0 0 64 64" aria-hidden="true"><path {...common} d="M9 18h46v34H9zM9 27h46M18 18v9M30 18v9M42 18v9M22 38l14 7-14 7z" /></svg>;
  if (type === 'brain') return <svg viewBox="0 0 64 64" aria-hidden="true"><path {...common} d="M27 13c-7-5-15 1-13 8-7 2-7 12-1 15-4 8 4 15 11 12 3 7 13 5 14-2V19c0-4-5-7-11-6Z" /><path {...common} d="M37 19c2-7 12-7 14 0 7 0 9 9 4 13 5 6 0 15-7 14-3 7-12 5-13-2V19ZM25 22h7M20 31h12M24 42h8M39 28h9M38 39h10M32 18v30" /></svg>;
  if (type === 'pen-tool') return <svg viewBox="0 0 64 64" aria-hidden="true"><path {...common} d="m18 46 5-14L45 10l9 9-22 22-14 5zM36 19l9 9M18 46l9-9" /><circle {...common} cx="45" cy="19" r="3" /><path {...common} d="M12 54h40" /></svg>;
  return <svg viewBox="0 0 64 64" aria-hidden="true"><path {...common} d="M32 8 38 22 53 23 42 33 45 48 32 40 19 48 22 33 11 23 26 22z" /><path {...common} d="M32 18v22M23 29h18" /></svg>;
};

const Services = () => (
  <section id="services" className="services-section relative py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <ScrollReveal className="mb-10 sm:mb-12">
        <h2 className="text-4xl font-black uppercase tracking-tight text-white sm:text-6xl md:text-7xl">
          <ScrollTypewriter text="DIGITAL SOLUTIONS." speed={38} />
        </h2>
        <ScrollTypewriter as="p" text="I build websites, apps and SaaS platforms, design creative assets and brand identities, and manage social media." speed={8} delay={120} className="mt-4 max-w-3xl font-['Fira_Code'] text-sm leading-relaxed text-gray-400 sm:text-base" />
      </ScrollReveal>

      <div className="services-grid">
        {servicesData.map((service, index) => (
          <ScrollReveal key={service.slug} delay={index * 90} className="h-full">
            <article className="service-card group h-full" style={{ '--service-accent': service.accent, '--service-tint': service.tint }}>
              <div className="service-card-corner" aria-hidden="true" />
              <div className="service-card-head">
                <span className="service-card-index">{service.number}</span>
                <span className="service-card-icon"><ServiceIcon type={service.icon} /></span>
              </div>
              <div className="service-card-body">
                <h3><ScrollTypewriter text={service.title} speed={27} delay={index * 90} /></h3>
                <p><ScrollTypewriter text={service.description} speed={8} delay={index * 90 + 120} /></p>
              </div>
              <a href={`/services/${service.slug}`} onClick={() => { playCyberBeep(760, 'sine', 0.04); window.scrollTo(0, 0); }} className="service-card-link">
                <span>{service.button}</span><span aria-hidden="true">↗</span>
              </a>
            </article>
          </ScrollReveal>
        ))}
      </div>

    </div>
  </section>
);

export default Services;
