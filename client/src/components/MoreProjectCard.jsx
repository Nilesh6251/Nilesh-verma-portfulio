import { playCyberBeep } from '../utils/audio';
import ScrollTypewriter from './ScrollTypewriter';

const SafeRideVisualization = () => (
  <svg className="more-project-viz-svg" viewBox="0 0 520 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <g className="safe-ride-grid"><path d="M20 32 H500 M20 80 H500 M20 128 H500" /><path d="M70 18 V142 M170 18 V142 M270 18 V142 M370 18 V142 M470 18 V142" /></g>
    <g className="safe-ride-signals"><circle cx="80" cy="80" r="8" /><circle cx="80" cy="80" r="24" /><circle cx="80" cy="80" r="42" /></g>
    <path className="safe-ride-helmet" d="M187 91 Q190 39 260 32 Q330 39 333 91 H187 M202 91 Q210 61 260 56 Q310 61 318 91 M260 33 V56" />
    <path className="safe-ride-chin" d="M218 91 V108 Q260 130 302 108 V91" />
    <path className="safe-ride-link" d="M112 80 H187 M333 80 H408" />
    <g className="safe-ride-beacon"><circle cx="440" cy="80" r="8" /><path d="M440 58 V45 M440 115 V102 M418 80 H405 M475 80 H462" /></g>
    <text className="more-project-svg-label" x="260" y="145">CONNECTED RIDER SAFETY</text>
  </svg>
);

const ApexVisualization = () => (
  <svg className="more-project-viz-svg" viewBox="0 0 520 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <g className="apex-gallery-frames"><rect x="30" y="30" width="84" height="60" /><rect x="406" y="30" width="84" height="60" /><path d="M38 78 L58 55 L76 70 L92 48 L106 78 Z" /><path d="M414 78 L434 52 L454 70 L472 46 L482 78 Z" /></g>
    <g className="apex-shutter" transform="translate(260 78)"><circle r="48" /><circle r="35" /><path d="M0-35 L18-12 L8 15 L-20 28 L-34 4 L-18-22 Z" /><circle r="13" /></g>
    <path className="apex-gallery-link" d="M114 60 H198 M322 60 H406" />
    <text className="more-project-svg-label" x="260" y="145">VISUAL PORTFOLIO SYSTEM</text>
  </svg>
);

const MoreProjectCard = ({ project, index, onOpenModal }) => {
  const isSafeRide = project.title === 'Safe Ride Guardian';
  const accent = isSafeRide ? '#3b82f6' : '#a855f7';
  const category = isSafeRide ? 'IOT & INTELLIGENT RIDER SAFETY' : 'WEBSITE DEVELOPMENT';
  const hasCaseStudy = isSafeRide;

  return (
    <article id={`project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="more-project-card" style={{ '--more-accent': accent, '--more-delay': `${index * 120}ms` }}>
      <div className="more-project-border-runner" aria-hidden="true"></div>
      <div className="more-project-window-header">
        <span><i className={`fa-solid ${isSafeRide ? 'fa-shield-halved' : 'fa-camera'} mr-2`}></i>{category}</span>
        <span className="more-project-controls" aria-hidden="true"><i></i><i></i><i></i></span>
      </div>
      <div className="more-project-visual">
        {isSafeRide ? <SafeRideVisualization /> : <ApexVisualization />}
      </div>
      <div className="more-project-body">
        <div className="more-project-category">{category}</div>
        <h3><ScrollTypewriter text={project.title} speed={30} /></h3>
        <div className="more-project-subtitle"><ScrollTypewriter text={project.sub} speed={18} /></div>
        <p><ScrollTypewriter text={project.desc} speed={7} /></p>
        <div className="more-project-tags" aria-label={`${project.title} technology stack`}>
          {project.tags.map((tag, tagIndex) => <span key={tag} style={{ '--tag-delay': `${tagIndex * 55}ms` }}>{tag}</span>)}
        </div>
        <div className="more-project-actions">
          {hasCaseStudy ? (
            <a href="/projects/safe-ride-guardian" onClick={() => { playCyberBeep(850, 'sine', 0.04); window.scrollTo(0, 0); }} className="more-project-primary">EXPLORE CASE STUDY <span aria-hidden="true">↗</span></a>
          ) : (
            <button type="button" onClick={() => { playCyberBeep(800, 'sine', 0.04); onOpenModal(project); }} className="more-project-primary">VIEW PROJECT <span aria-hidden="true">↗</span></button>
          )}
          <a href={project.github} target="_blank" rel="noreferrer" onClick={() => playCyberBeep(900, 'sine', 0.03)} className="more-project-github">GITHUB <i className="fa-brands fa-github"></i></a>
        </div>
      </div>
    </article>
  );
};

export default MoreProjectCard;
export { SafeRideVisualization, ApexVisualization };
