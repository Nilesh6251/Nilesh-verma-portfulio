import { useEffect } from 'react';
import { playCyberBeep } from '../utils/audio';
import { navigateToContact } from '../utils/navigation';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';

const ServiceDetailsPage = ({ service }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [service.slug]);

  return (
    <main className="service-page relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="service-page-hero">
          <div className="service-page-hero-copy">
            <span className="service-page-kicker">SERVICE FILE // {service.number}</span>
            <h1><ScrollTypewriter text={service.title} speed={38} /></h1>
            <ScrollTypewriter as="p" text={service.intro} speed={8} delay={120} className="service-page-intro" />
            <div className="service-page-actions">
              <a href="/#contact" onClick={(event) => { playCyberBeep(850, 'sine', 0.04); navigateToContact(event); }} className="neo-btn service-page-primary">DISCUSS A PROJECT ↗</a>
              <a href="/#services" onClick={() => playCyberBeep(700, 'sine', 0.04)} className="service-page-back">← BACK TO SERVICES</a>
            </div>
          </div>
          <div className="service-page-signal" style={{ '--service-accent': service.accent }} aria-hidden="true">
            <span>{service.number}</span>
            <strong>{service.title}</strong>
            <i />
            <i />
            <i />
          </div>
        </ScrollReveal>

        <div className="service-page-grid">
          <ScrollReveal className="service-page-panel" delay={90} style={{ '--service-accent': service.accent }}>
            <span className="service-page-panel-kicker">01 // CLIENT EXPERIENCE</span>
            <h2>WHAT CLIENTS CAN EXPECT</h2>
            <div className="service-page-list">
              {service.expect.map((item) => <div key={item}><span>→</span><p>{item}</p></div>)}
            </div>
          </ScrollReveal>
          <ScrollReveal className="service-page-panel" delay={180} style={{ '--service-accent': service.accent }}>
            <span className="service-page-panel-kicker">02 // HANDOFF SCOPE</span>
            <h2>AVAILABLE DELIVERABLES</h2>
            <div className="service-page-list">
              {service.deliverables.map((item) => <div key={item}><span>→</span><p>{item}</p></div>)}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="service-workflow-panel" delay={240} style={{ '--service-accent': service.accent }}>
          <div className="service-page-panel-heading">
            <span className="service-page-panel-kicker">03 // WORKFLOW</span>
            <h2>HOW THE WORK MOVES</h2>
          </div>
          <div className="service-workflow">
            {service.workflow.map((step, index) => <div className="service-workflow-step" key={step}><span>0{index + 1}</span><strong>{step}</strong>{index < service.workflow.length - 1 && <b aria-hidden="true">→</b>}</div>)}
          </div>
        </ScrollReveal>

        <ScrollReveal className="service-related-panel" delay={300}>
          <div>
            <span className="service-page-panel-kicker">04 // RELEVANT BUILDS</span>
            <h2>EXISTING PORTFOLIO WORK</h2>
          </div>
          {service.related.length > 0 ? (
            <div className="service-related-grid">
              {service.related.map((project) => <a key={project.title} href={project.url} className="service-related-link" onClick={() => playCyberBeep(760, 'sine', 0.03)}><span><strong>{project.title}</strong><small>{project.note}</small></span><b aria-hidden="true">↗</b></a>)}
            </div>
          ) : <p className="service-no-related">No directly mapped project is presented for this service yet. The deliverables above describe the service scope without inventing a client case study.</p>}
        </ScrollReveal>

        <ScrollReveal className="service-page-bottom-cta" delay={360}>
          <h2>READY TO BUILD SOMETHING USEFUL?</h2>
          <p>Share the problem, the idea or the next version you have in mind.</p>
          <a href="/#contact" onClick={(event) => { playCyberBeep(850, 'sine', 0.04); navigateToContact(event); }} className="neo-btn service-page-primary">DISCUSS A PROJECT ↗</a>
        </ScrollReveal>
      </div>
    </main>
  );
};

export default ServiceDetailsPage;
