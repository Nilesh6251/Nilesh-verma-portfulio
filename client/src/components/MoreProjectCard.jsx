import apexHeroPhoto from '../assets/apex-showroom-hero.webp';
import apexWeddingPhoto from '../assets/apex-showroom-wedding.webp';
import apexEventPhoto from '../assets/apex-showroom-event.webp';
import { playCyberBeep } from '../utils/audio';
import ProjectActionButtons from './ProjectActionButtons';

const SafeRideVisualization = () => (
  <svg className="more-project-viz-svg safe-ride-v2-svg" viewBox="0 0 640 390" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <pattern id="safe-ride-v2-grid" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M32 0H0V32" className="safe-ride-v2-grid-line" />
      </pattern>
    </defs>
    <rect width="640" height="390" fill="#0b0b0d" />
    <rect width="640" height="390" fill="url(#safe-ride-v2-grid)" />

    <text x="14" y="22" className="safe-ride-v2-topline">SAFE RIDE GUARDIAN // CONNECTED SYSTEM</text>
    <text x="624" y="22" textAnchor="end" className="safe-ride-v2-demo-label">IOT // DEMO</text>

    <g className="safe-ride-v2-connections" aria-hidden="true">
      <path d="M154 111 H214 V178 H226" className="safe-ride-v2-connection" />
      <path d="M154 252 H226 V216" className="safe-ride-v2-connection" />
      <path d="M398 178 H447 V126 H496" className="safe-ride-v2-connection" />
      <path d="M398 216 H458 V258 H496" className="safe-ride-v2-connection" />
      <path d="M356 292 V318 H470" className="safe-ride-v2-connection-green" />
      <circle cx="214" cy="178" r="5" className="safe-ride-v2-packet" />
      <circle cx="438" cy="258" r="5" className="safe-ride-v2-packet safe-ride-v2-packet-delay" />
      <circle cx="470" cy="318" r="5" className="safe-ride-v2-status" />
    </g>

    <g className="safe-ride-v2-panel safe-ride-v2-panel-motion">
      <rect x="14" y="64" width="140" height="82" />
      <text x="27" y="88" className="safe-ride-v2-panel-title">MOTION SENSOR</text>
      <path d="M27 121 H48 L60 96 L78 121 H104 L118 121 H142" className="safe-ride-v2-wave" />
      <circle cx="148" cy="121" r="4" className="safe-ride-v2-status" />
    </g>

    <g className="safe-ride-v2-panel safe-ride-v2-panel-controller">
      <rect x="14" y="214" width="140" height="82" />
      <text x="27" y="238" className="safe-ride-v2-panel-title">ESP32 // BLE</text>
      <circle cx="29" cy="267" r="5" className="safe-ride-v2-status" />
      <text x="43" y="271" className="safe-ride-v2-panel-subtitle">LINK DEMO</text>
      <path d="M104 252 H138 M104 265 H130 M104 278 H142" className="safe-ride-v2-panel-line" />
    </g>

    <g className="safe-ride-v2-platform" aria-hidden="true">
      <path d="M115 293 H494 L548 322 H166 Z" className="safe-ride-v2-platform-top" />
      <path d="M166 322 H548 V345 H166 Z" className="safe-ride-v2-platform-side" />
      <path d="M166 345 H548 L520 358 H194 Z" className="safe-ride-v2-platform-shadow" />
    </g>

    <g className="safe-ride-v2-helmet" aria-hidden="true">
      <path d="M222 218 C210 179 219 129 248 98 C277 67 319 55 355 61 C397 68 424 99 435 139 L407 163 L391 218 Z" className="safe-ride-v2-helmet-shell" />
      <path d="M245 139 C259 99 293 81 335 81 C367 81 397 94 418 122 L352 151 L277 153 Z" className="safe-ride-v2-helmet-visor" />
      <path d="M247 139 C265 105 300 92 338 92 C367 92 391 101 409 122" className="safe-ride-v2-helmet-visor-highlight" />
      <path d="M221 179 L246 204 L246 237 L300 276 L364 271 L392 224 L407 163" className="safe-ride-v2-helmet-structure" />
      <path d="M248 203 L272 180 L310 202 L299 245" className="safe-ride-v2-helmet-detail" />
      <path d="M300 245 L337 259 L365 271" className="safe-ride-v2-helmet-detail" />
      <path d="M222 218 L248 204" className="safe-ride-v2-helmet-orange-edge" />
      <circle cx="261" cy="185" r="24" className="safe-ride-v2-sensor-housing" />
      <circle cx="261" cy="185" r="9" className="safe-ride-v2-sensor-core" />
      <circle cx="367" cy="214" r="4" className="safe-ride-v2-status" />
      <circle cx="315" cy="251" r="4" className="safe-ride-v2-packet" />
    </g>

    <g className="safe-ride-v2-phone-stage safe-ride-static-transform" transform="translate(494 48)" aria-hidden="true">
      <g className="safe-ride-static-transform" transform="rotate(7 60 137)">
        <g className="safe-ride-v2-phone">
          <path d="M11 6 Q60 0 109 7 L124 252 Q60 263 -4 252 Z" className="safe-ride-v2-phone-depth" />
          <rect x="0" y="0" width="116" height="250" rx="12" className="safe-ride-v2-phone-body" />
          <rect x="9" y="18" width="98" height="222" rx="5" className="safe-ride-v2-phone-screen" />
          <rect x="39" y="7" width="38" height="11" rx="4" className="safe-ride-v2-phone-notch" />
          <circle cx="95" cy="12" r="2" className="safe-ride-v2-phone-camera" />
          <text x="20" y="48" className="safe-ride-v2-phone-heading">Safe Ride</text>
          <text x="20" y="63" className="safe-ride-v2-phone-subheading">SMART HELMET SYSTEM</text>
          <rect x="18" y="78" width="80" height="48" className="safe-ride-v2-phone-green-panel" />
          <circle cx="28" cy="92" r="4" className="safe-ride-v2-status" />
          <text x="38" y="95" className="safe-ride-v2-phone-small">HELMET LINK</text>
          <text x="25" y="113" className="safe-ride-v2-phone-small">Demo connection</text>
          <rect x="18" y="137" width="80" height="48" className="safe-ride-v2-phone-orange-panel" />
          <text x="25" y="156" className="safe-ride-v2-phone-small">RIDE MONITOR</text>
          <path d="M26 173 H43 L50 163 L57 178 L67 169 H91" className="safe-ride-v2-phone-wave" />
          <rect x="18" y="196" width="80" height="31" className="safe-ride-v2-phone-sos" />
          <text x="58" y="217" textAnchor="middle" className="safe-ride-v2-phone-sos-label">SOS</text>
        </g>
      </g>
    </g>

    <text x="18" y="378" className="safe-ride-v2-footer">CONNECTED RIDER SAFETY</text>
    <text x="622" y="378" textAnchor="end" className="safe-ride-v2-footer">IOT // DEMO</text>
  </svg>
);

const GenericProjectVisualization = () => (
  <svg className="more-project-viz-svg" viewBox="0 0 520 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <g className="apex-gallery-frames"><rect x="30" y="30" width="84" height="60" /><rect x="406" y="30" width="84" height="60" /><path d="M38 78 L58 55 L76 70 L92 48 L106 78 Z" /><path d="M414 78 L434 52 L454 70 L472 46 L482 78 Z" /></g>
    <g className="apex-shutter" transform="translate(260 78)"><circle r="48" /><circle r="35" /><path d="M0-35 L18-12 L8 15 L-20 28 L-34 4 L-18-22 Z" /><circle r="13" /></g>
    <path className="apex-gallery-link" d="M114 60 H198 M322 60 H406" />
    <text className="more-project-svg-label" x="260" y="145">VISUAL PORTFOLIO SYSTEM</text>
  </svg>
);

const ApexVisualization = () => {
  return (
    <div className="apex-showroom" aria-label="Apex Photo Club project preview using original wedding, pre-wedding and event photographs">
      <div className="apex-showroom-coordinate">APEX PHOTO CLUB / PROJECT PHOTOGRAPHY</div>
      <div className="apex-collection-grid">
        <figure><img src={apexHeroPhoto} alt="Apex Photo Club wedding photography" loading="lazy" decoding="async" /><figcaption><b>01</b> WEDDINGS</figcaption></figure>
        <figure><img src={apexWeddingPhoto} alt="Apex Photo Club pre-wedding photography" loading="lazy" decoding="async" /><figcaption><b>02</b> PRE-WEDDINGS</figcaption></figure>
        <figure><img src={apexEventPhoto} alt="Apex Photo Club event photography" loading="lazy" decoding="async" /><figcaption><b>03</b> EVENTS</figcaption></figure>
      </div>
      <p className="apex-showroom-caption">Original project images · Apex Photo Club</p>
    </div>
  );
};

const MoreProjectCard = ({ project, index, onOpenModal }) => {
  const isSafeRide = project.title === 'Safe Ride Guardian';
  const isApex = project.title === 'Apex Photo Club';
  const accent = isSafeRide ? '#f97316' : '#a855f7';
  const category = isSafeRide ? 'IOT & INTELLIGENT RIDER SAFETY' : 'WEBSITE DEVELOPMENT';
  const hasCaseStudy = isSafeRide;

  return (
    <article id={`project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className={`more-project-card ${isSafeRide ? 'more-project-card-safe-ride' : ''} ${isApex ? 'more-project-card-apex' : ''}`} style={{ '--more-accent': accent, '--more-shadow': isSafeRide ? '#c2410c' : accent, '--more-delay': `${index * 120}ms` }}>
      <div className="more-project-border-runner" aria-hidden="true"></div>
      <div className="more-project-window-header">
        <span><i className={`fa-solid ${isSafeRide ? 'fa-shield-halved' : 'fa-camera'} mr-2`}></i>{category}</span>
        <span className="more-project-controls" aria-hidden="true"><i></i><i></i><i></i></span>
      </div>
      <div className="more-project-visual">
        {isSafeRide ? <SafeRideVisualization /> : isApex ? <ApexVisualization /> : <GenericProjectVisualization />}
      </div>
      <div className="more-project-body">
        <div className="more-project-category">{category}</div>
        <h3>{project.title}</h3>
        <div className="more-project-subtitle">{project.sub}</div>
        <p>{project.desc}</p>
        <ProjectActionButtons className={`more-project-actions ${hasCaseStudy ? 'project-actions-featured' : ''}`} accent={accent} actions={[
          hasCaseStudy
            ? { kind: 'case-study', label: 'EXPLORE CASE STUDY', href: '/projects/safe-ride-guardian', onClick: () => { playCyberBeep(850, 'sine', 0.04); window.scrollTo(0, 0); } }
            : { kind: 'view-project', label: 'VIEW PROJECT', onClick: () => { playCyberBeep(800, 'sine', 0.04); onOpenModal(project); } },
          project.github && { kind: 'github', label: 'GITHUB', href: project.github, external: true, onClick: () => playCyberBeep(900, 'sine', 0.03) },
        ]} />
      </div>
    </article>
  );
};

export default MoreProjectCard;
export { SafeRideVisualization, ApexVisualization };
