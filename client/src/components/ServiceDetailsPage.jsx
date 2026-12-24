import WebScene from './WebScene'
import { useEffect, useRef, useState } from 'react';
import { playCyberBeep } from '../utils/audio';
import { navigateToContact, navigateToSection } from '../utils/navigation';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import AppDevelopmentVisual from './AppDevelopmentVisual';
import SocialMediaCreativeStudio from './SocialMediaCreativeStudio';

const WebsiteOfferIcon = ({ index }) => {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'square', strokeLinejoin: 'miter' };
  const icons = [
    <><rect {...common} x="8" y="11" width="48" height="40" /><path {...common} d="M8 21h48M16 16h1M22 16h1M28 16h1M18 31h27M18 38h19M18 45h12" /></>,
    <><path {...common} d="M12 53V18l20-9 20 9v35M8 53h48M21 28h8v8h-8zM35 28h8v8h-8zM21 41h8v8h-8zM35 41h8v8h-8z" /></>,
    <><rect {...common} x="8" y="12" width="21" height="18" /><rect {...common} x="35" y="12" width="21" height="18" /><rect {...common} x="8" y="36" width="21" height="16" /><rect {...common} x="35" y="36" width="21" height="16" /><path {...common} d="M13 18h11M40 18h11M13 42h11M40 42h11" /></>,
    <><rect {...common} x="10" y="12" width="44" height="39" /><path {...common} d="M10 24h44M18 8v10M46 8v10M22 35h20M32 29v12" /></>,
    <><rect {...common} x="8" y="10" width="48" height="45" /><path {...common} d="M8 22h48M17 42l8-8 7 5 12-14M17 48h30" /></>,
    <><rect {...common} x="10" y="16" width="21" height="30" /><rect {...common} x="33" y="16" width="21" height="30" /><path {...common} d="M31 31h-8M33 31h8M36 28l5 3-5 3M28 28l-5 3 5 3" /></>,
    <><path {...common} d="M32 16c-8 0-14 6-14 14v7l-6 7h40l-6-7v-7c0-8-6-14-14-14ZM27 51h10" /><path {...common} d="m44 16 5 5M49 16l-5 5" /><path {...common} d="M32 24v8M28 28h8" /></>,
    <><path {...common} d="M38 18a16 16 0 0 0-18 2l-5-5M20 20l-5-5 1 9" /><path {...common} d="M26 48a16 16 0 0 0 18-2l5 5M44 46l5 5-1-9" /><circle {...common} cx="32" cy="32" r="7" /><path {...common} d="M32 25v14M25 32h14" /></>,
    <><path {...common} d="M17 42a16 16 0 0 1 0-24h22a16 16 0 0 1 0 24H17Z" /><path {...common} d="M32 34V9M26 15l6-6 6 6M32 34l-8-8M32 34l8-8" /><path {...common} d="M12 51h40" /></>,
  ];
  return <svg className="website-offer-svg" viewBox="0 0 64 64" aria-hidden="true">{icons[index] || icons[0]}</svg>;
};

const WebsiteDevelopmentVisual = () => {
  const visualRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = visualRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEntered(true);
        setInView(true);
      } else setInView(false);
    }, { threshold: 0.18 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !visualRef.current) return;
    const bounds = visualRef.current.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    const px = Math.max(-1, Math.min(1, x));
    const py = Math.max(-1, Math.min(1, y));
    visualRef.current.style.setProperty('--website-image-x', `${px * 1.1}deg`);
    visualRef.current.style.setProperty('--website-image-y', `${py * -0.8}deg`);
    visualRef.current.style.setProperty('--website-browser-x', `${px * 2}px`);
    visualRef.current.style.setProperty('--website-browser-y', `${py * 1.2}px`);
    visualRef.current.style.setProperty('--website-phone-x', `${px * -2.8}px`);
    visualRef.current.style.setProperty('--website-phone-y', `${py * -1.8}px`);
    visualRef.current.style.setProperty('--website-code-x', `${px * -1.4}px`);
    visualRef.current.style.setProperty('--website-code-y', `${py * -1.6}px`);
  };

  const resetPointer = () => {
    visualRef.current?.style.setProperty('--website-image-x', '0deg');
    visualRef.current?.style.setProperty('--website-image-y', '0deg');
    visualRef.current?.style.setProperty('--website-browser-x', '0px');
    visualRef.current?.style.setProperty('--website-browser-y', '0px');
    visualRef.current?.style.setProperty('--website-phone-x', '0px');
    visualRef.current?.style.setProperty('--website-phone-y', '0px');
    visualRef.current?.style.setProperty('--website-code-x', '0px');
    visualRef.current?.style.setProperty('--website-code-y', '0px');
  };

  return (
    <div
      ref={visualRef}
      className={`website-image-visual${hasEntered ? ' is-entered' : ''}${inView ? ' is-in-view' : ''}`}
      aria-label="Layered 3D browser and responsive smartphone showing a modern website"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <span className="website-image-frame" aria-hidden="true" />
      <span className="website-image-border-runner" aria-hidden="true" />
      <WebScene />
      <div className="website-service-label"><b>01</b><strong>// WEBSITE DEVELOPMENT</strong><i /><i /><i /></div>
    </div>
  );
};

const SaaSPlatformsVisual = () => {
  const visualRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !visualRef.current) return;
    const bounds = visualRef.current.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
    visualRef.current.style.setProperty('--saas-px', `${x * 3}px`);
    visualRef.current.style.setProperty('--saas-py', `${y * -2}px`);
    visualRef.current.style.setProperty('--saas-tilt', `${x * 1.2}deg`);
  };

  const resetPointer = () => {
    visualRef.current?.style.setProperty('--saas-px', '0px');
    visualRef.current?.style.setProperty('--saas-py', '0px');
    visualRef.current?.style.setProperty('--saas-tilt', '0deg');
  };

  return (
    <div
      ref={visualRef}
      className="service-page-signal saas-visual"
      aria-label="Illustrative SaaS ecosystem with dashboard, cloud, API and database modules"
      role="img"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <svg className="saas-visual-svg" viewBox="0 0 620 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <pattern id="saas-visual-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" className="saas-grid-line" />
          </pattern>
        </defs>
        <rect width="620" height="360" fill="url(#saas-visual-grid)" className="saas-grid-surface" />
        <rect x="1" y="1" width="618" height="358" className="saas-visual-runner" aria-hidden="true" />

        <text x="16" y="22" className="saas-visual-kicker">SAAS PLATFORM // SYSTEM OVERVIEW</text>
        <text x="604" y="22" textAnchor="end" className="saas-visual-demo">DEMO DATA</text>

        <g className="saas-connection-layer" aria-hidden="true">
          <path d="M126 140 H150 V156 H166" className="saas-connection" />
          <path d="M486 85 H462 V111 H448" className="saas-connection" />
          <path d="M486 286 H458 V236 H448" className="saas-connection" />
          <path d="M132 296 H154 V236 H166" className="saas-connection" />
          <circle cx="150" cy="140" r="4" className="saas-packet" />
          <circle cx="462" cy="111" r="4" className="saas-packet saas-packet-delay" />
          <circle cx="458" cy="236" r="4" className="saas-packet saas-packet-delay-two" />
          <circle cx="154" cy="236" r="4" className="saas-packet saas-packet-delay-three" />
        </g>

        <g className="saas-platform-stage" aria-hidden="true">
          <path d="M110 278 H492 L550 309 H154 Z" className="saas-platform-top" />
          <path d="M154 309 H550 V328 H154 Z" className="saas-platform-side" />
          <path d="M154 328 H550 L520 341 H184 Z" className="saas-platform-shadow" />
        </g>

        <g className="saas-dashboard-parallax" aria-hidden="true">
          <g className="saas-dashboard-entry">
            <g className="saas-dashboard">
              <path d="M153 61 H470 L482 71 V237 H153 Z" className="saas-dashboard-depth" />
              <rect x="140" y="67" width="330" height="170" className="saas-dashboard-shell" />
              <rect x="140" y="67" width="330" height="24" className="saas-dashboard-header" />
              <circle cx="153" cy="79" r="3" className="saas-ui-dot" /><circle cx="163" cy="79" r="3" className="saas-ui-dot-alt" /><circle cx="173" cy="79" r="3" className="saas-ui-dot" />
              <text x="198" y="82" className="saas-dashboard-brand">NEXUS // ADMIN</text>
              <rect x="408" y="75" width="48" height="10" className="saas-dashboard-status" />
              <text x="432" y="83" textAnchor="middle" className="saas-status-text">LIVE DEMO</text>

              <rect x="152" y="103" width="54" height="121" className="saas-dashboard-sidebar" />
              <path d="M163 116 H193 M163 128 H193 M163 140 H187 M163 163 H193 M163 175 H193 M163 187 H187" className="saas-sidebar-line" />
              <circle cx="174" cy="207" r="7" className="saas-avatar" />
              <path d="M166 219 H182" className="saas-sidebar-line" />

              <text x="220" y="116" className="saas-panel-label">OVERVIEW</text>
              <text x="220" y="131" className="saas-panel-title">Workspace health</text>
              <rect x="220" y="140" width="70" height="36" className="saas-stat-card" />
              <rect x="297" y="140" width="70" height="36" className="saas-stat-card" />
              <rect x="374" y="140" width="78" height="36" className="saas-stat-card" />
              <text x="228" y="151" className="saas-stat-label">USERS</text><text x="228" y="168" className="saas-stat-value">ACTIVE</text>
              <text x="305" y="151" className="saas-stat-label">API</text><text x="305" y="168" className="saas-stat-value">READY</text>
              <text x="382" y="151" className="saas-stat-label">DATA</text><text x="382" y="168" className="saas-stat-value">SYNCED</text>

              <rect x="220" y="187" width="150" height="37" className="saas-chart-card" />
              <rect x="229" y="211" width="9" height="9" className="saas-bar" /><rect x="246" y="205" width="9" height="15" className="saas-bar saas-bar-two" /><rect x="263" y="198" width="9" height="22" className="saas-bar saas-bar-three" /><rect x="280" y="203" width="9" height="17" className="saas-bar" />
              <path d="M231 214 L245 202 L257 208 L272 194 L285 205 L302 197 L318 210 L336 191 L358 202" className="saas-chart-line" />
              <path d="M231 217 H358" className="saas-chart-base" />
              <rect x="380" y="187" width="72" height="37" className="saas-progress-card" />
              <circle cx="416" cy="205" r="13" className="saas-progress-track" />
              <circle cx="416" cy="205" r="13" className="saas-progress-ring" />
              <text x="416" y="209" textAnchor="middle" className="saas-progress-text">84%</text>
            </g>
          </g>
        </g>

        <g className="saas-module saas-api-module" aria-hidden="true">
          <rect x="16" y="105" width="110" height="70" className="saas-module-surface" />
          <rect x="16" y="105" width="110" height="9" className="saas-module-bar" />
          <text x="27" y="132" className="saas-module-title">REST API</text>
          <path d="M27 147 H97 M27 157 H82" className="saas-module-line" />
          <circle cx="110" cy="162" r="4" className="saas-status-dot" />
          <text x="27" y="168" className="saas-module-caption">CONNECTED</text>
        </g>

        <g className="saas-module saas-cloud-module" aria-hidden="true">
          <path d="M480 70 H603 V136 H480 Z" className="saas-module-surface" />
          <path d="M480 70 H603 V79 H480 Z" className="saas-module-bar" />
          <path d="M510 113 C503 113 500 107 503 102 C506 97 513 98 516 101 C519 92 532 90 538 100 C547 96 556 102 555 111 H563 C570 111 573 120 568 125 H510 C502 125 500 116 510 113 Z" className="saas-cloud" />
          <text x="526" y="92" textAnchor="middle" className="saas-module-title">CLOUD</text>
          <circle cx="590" cy="92" r="4" className="saas-status-dot" />
        </g>

        <g className="saas-module saas-database-module" aria-hidden="true">
          <path d="M480 258 H603 V322 H480 Z" className="saas-module-surface" />
          <path d="M480 258 H603 V267 H480 Z" className="saas-module-bar" />
          <ellipse cx="541" cy="284" rx="36" ry="10" className="saas-db-top" />
          <path d="M505 284 V307 C505 313 521 318 541 318 C561 318 577 313 577 307 V284" className="saas-db-body" />
          <path d="M505 296 C505 302 521 307 541 307 C561 307 577 302 577 296" className="saas-db-line" />
          <text x="541" y="276" textAnchor="middle" className="saas-module-title">DATABASE</text>
          <circle cx="590" cy="276" r="4" className="saas-status-dot" />
        </g>

        <g className="saas-module saas-auth-module" aria-hidden="true">
          <rect x="16" y="266" width="116" height="58" className="saas-module-surface" />
          <rect x="16" y="266" width="116" height="9" className="saas-module-bar" />
          <path d="M29 290 H48 M29 301 H48 M57 290 H112 M57 301 H98" className="saas-module-line" />
          <rect x="102" y="286" width="18" height="21" className="saas-auth-badge" />
          <path d="M107 297 L111 301 L117 293" className="saas-auth-check" />
          <text x="27" y="316" className="saas-module-caption">AUTH / USERS</text>
        </g>

        <text x="18" y="349" className="saas-visual-footer">CONNECTED PRODUCT SYSTEM</text>
        <text x="604" y="349" textAnchor="end" className="saas-visual-footer">DASHBOARD · API · DATA</text>
      </svg>
    </div>
  );
};

const BrandIdentityVisual = () => {
  const visualRef = useRef(null);
  const [activeSwatch, setActiveSwatch] = useState('#f97316');
  const swatches = [
    { label: 'ORANGE', value: '#F97316' },
    { label: 'CORAL', value: '#FB923C' },
    { label: 'PEACH', value: '#FDBA74' },
    { label: 'INK', value: '#111115' },
  ];

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !visualRef.current) return;
    const bounds = visualRef.current.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
    visualRef.current.style.setProperty('--brand-px', `${x * 3}px`);
    visualRef.current.style.setProperty('--brand-py', `${y * -2}px`);
    visualRef.current.style.setProperty('--brand-tilt', `${x * 1.1}deg`);
  };

  const resetPointer = () => {
    visualRef.current?.style.setProperty('--brand-px', '0px');
    visualRef.current?.style.setProperty('--brand-py', '0px');
    visualRef.current?.style.setProperty('--brand-tilt', '0deg');
  };

  return (
    <div
      ref={visualRef}
      className="service-page-signal brand-visual"
      style={{ '--brand-highlight': activeSwatch }}
      aria-label="Illustrative brand identity system with logo, stationery, palette and packaging"
      role="img"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <svg className="brand-visual-svg" viewBox="0 0 620 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <pattern id="brand-visual-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" className="brand-grid-line" />
          </pattern>
        </defs>
        <rect width="620" height="360" fill="url(#brand-visual-grid)" className="brand-grid-surface" />
        <rect x="1" y="1" width="618" height="358" className="brand-visual-runner" aria-hidden="true" />

        <text x="16" y="22" className="brand-visual-kicker">BRAND IDENTITY // VISUAL SYSTEM</text>
        <text x="604" y="22" textAnchor="end" className="brand-visual-demo">DEMO BRAND</text>

        <g className="brand-platform-stage" aria-hidden="true">
          <path d="M128 279 H490 L548 308 H158 Z" className="brand-platform-top" />
          <path d="M158 308 H548 V329 H158 Z" className="brand-platform-side" />
          <path d="M158 329 H548 L520 342 H185 Z" className="brand-platform-shadow" />
        </g>

        <g className="brand-logo-parallax" aria-hidden="true">
          <g className="brand-logo-entry">
            <g className="brand-logo">
              <path d="M276 101 L310 78 L344 101 V171 L310 194 L276 171 Z" className="brand-logo-depth" />
              <path d="M268 94 L310 68 L352 94 V163 L310 188 L268 163 Z" className="brand-logo-surface" />
              <path d="M284 151 V104 L310 88 L336 104 V151 L310 168 Z" className="brand-logo-core" />
              <path d="M292 143 V109 L310 98 L328 109 V143" className="brand-logo-mark" />
              <path d="M282 91 L310 74 L338 91" className="brand-logo-reflection" />
              <text x="310" y="210" textAnchor="middle" className="brand-logo-caption">ABSTRACT MARK // CORE IDENTITY</text>
            </g>
          </g>
        </g>

        <g className="brand-material brand-card-left" aria-hidden="true">
          <path d="M26 72 L148 72 L160 80 V145 L38 145 L26 137 Z" className="brand-card-depth" />
          <path d="M18 64 H140 L152 72 V137 H30 L18 129 Z" className="brand-card-surface" />
          <path d="M38 91 L54 81 L70 91 V116 L54 126 L38 116 Z" className="brand-card-mark" />
          <text x="84" y="94" className="brand-card-title">NORTH / FORM</text>
          <text x="84" y="108" className="brand-card-caption">IDENTITY STUDIO</text>
          <path d="M38 132 H116" className="brand-card-line" />
        </g>

        <g className="brand-material brand-booklet" aria-hidden="true">
          <path d="M33 194 L118 194 L133 202 V261 L48 261 L33 253 Z" className="brand-book-depth" />
          <path d="M26 186 H111 L126 194 V253 H41 L26 245 Z" className="brand-book-surface" />
          <path d="M41 206 H111 M41 218 H97 M41 230 H105" className="brand-book-line" />
          <text x="42" y="244" className="brand-book-title">GUIDELINES</text>
        </g>

        <g className="brand-material brand-type-panel" aria-hidden="true">
          <rect x="444" y="45" width="156" height="76" className="brand-panel-surface" />
          <rect x="444" y="45" width="156" height="10" className="brand-panel-bar" />
          <text x="460" y="86" className="brand-type-aa">Aa</text>
          <text x="512" y="75" className="brand-panel-title">TYPE SYSTEM</text>
          <text x="512" y="91" className="brand-panel-caption">DISPLAY / GROTESK</text>
          <path d="M512 103 H580 M512 111 H565" className="brand-panel-line" />
        </g>

        <g className="brand-material brand-packaging" aria-hidden="true">
          <path d="M460 171 L520 158 L584 178 V248 L520 264 L460 244 Z" className="brand-package-depth" />
          <path d="M452 161 L512 148 L576 168 V238 L512 254 L452 234 Z" className="brand-package-surface" />
          <path d="M512 148 V254 M452 161 L512 181 L576 168" className="brand-package-fold" />
          <path d="M480 191 L512 173 L544 191 V225 L512 241 L480 225 Z" className="brand-package-mark" />
          <text x="512" y="274" textAnchor="middle" className="brand-package-caption">PRODUCT PACKAGING</text>
        </g>

        <g className="brand-material brand-palette" aria-hidden="true">
          <rect x="176" y="253" width="148" height="42" className="brand-palette-panel" />
          <text x="188" y="268" className="brand-palette-title">PALETTE</text>
          {swatches.map((swatch, index) => (
            <g
              key={swatch.value}
              className={`brand-swatch ${activeSwatch === swatch.value ? 'is-active' : ''}`}
              style={{ '--swatch-color': swatch.value, '--swatch-index': index }}
              tabIndex="0"
              role="button"
              aria-label={`Select ${swatch.label} ${swatch.value}`}
              onPointerEnter={() => setActiveSwatch(swatch.value)}
              onFocus={() => setActiveSwatch(swatch.value)}
            >
              <rect x={188 + index * 27} y="276" width="18" height="12" />
            </g>
          ))}
          <text x="278" y="268" textAnchor="end" className="brand-palette-code">{activeSwatch}</text>
        </g>

        <text x="18" y="349" className="brand-visual-footer">BRAND LANGUAGE / FORM / TONE</text>
        <text x="604" y="349" textAnchor="end" className="brand-visual-footer">LOGO · TYPE · COLOR · PACK</text>
      </svg>
    </div>
  );
};

const UIUXDesignStudio = () => {
  const visualRef = useRef(null);
  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !visualRef.current) return;
    const bounds = visualRef.current.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
    visualRef.current.style.setProperty('--uiux-pointer-x', `${x * 3}px`);
    visualRef.current.style.setProperty('--uiux-pointer-y', `${y * -2}px`);
    visualRef.current.style.setProperty('--uiux-tilt-x', `${y * -1.2}deg`);
    visualRef.current.style.setProperty('--uiux-tilt-y', `${x * 1.8}deg`);
  };
  const resetPointer = () => {
    visualRef.current?.style.setProperty('--uiux-pointer-x', '0px');
    visualRef.current?.style.setProperty('--uiux-pointer-y', '0px');
    visualRef.current?.style.setProperty('--uiux-tilt-x', '0deg');
    visualRef.current?.style.setProperty('--uiux-tilt-y', '0deg');
  };

  return (
    <div ref={visualRef} className="service-page-signal uiux-design-studio" style={{ '--uiux-accent': '#818cf8' }} role="img" aria-label="Interactive UI and UX product design workspace showing a polished SaaS dashboard, layers, design tokens, a mobile preview and prototype flow" onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <span className="uiux-frame-runner" aria-hidden="true" />
      <div className="uiux-studio-meta"><span>DESIGN SYSTEM / PRODUCT INTERFACE</span><b>DEMO CANVAS · 1440 × 900</b></div>
      <div className="uiux-wireframe" aria-hidden="true"><i /><i /><i /><i /><i /></div>

      <div className="uiux-dashboard-layer">
        <div className="uiux-dashboard-edge" aria-hidden="true" />
        <div className="uiux-dashboard">
          <aside className="uiux-dashboard-sidebar"><div className="uiux-brand-mark">N</div><b className="uiux-sidebar-brand">NORTHSTAR</b><small>WORKSPACE</small><span className="is-current"><i>◫</i> Overview</span><span><i>▦</i> Projects</span><span><i>◉</i> Insights</span><span><i>◈</i> Components</span><span><i>⚙</i> Settings</span><div className="uiux-sidebar-foot"><b>NV</b><span>Design team<small>Personal space</small></span></div></aside>
          <main className="uiux-dashboard-main"><header className="uiux-dashboard-top"><span>Workspace&nbsp; / &nbsp;<b>Overview</b></span><span className="uiux-top-actions"><i>⌕</i><i>◌</i><b>NV</b></span></header><div className="uiux-dashboard-heading"><div><small>MONDAY, 24 JUNE</small><h3>Good morning, Nilesh</h3><p>Here’s a clear view of your design work.</p></div><button type="button" tabIndex={-1}>+ New project</button></div>
            <div className="uiux-stat-grid"><article><small>ACTIVE PROJECTS</small><strong>08</strong><span>Across 3 teams</span><i className="uiux-stat-glyph">▤</i></article><article><small>DESIGN REVIEWS</small><strong>12</strong><span>Ready for feedback</span><i className="uiux-stat-glyph">◷</i></article><article><small>COMPONENTS</small><strong>46</strong><span>In your library</span><i className="uiux-stat-glyph">◈</i></article></div>
            <div className="uiux-dashboard-lower"><section className="uiux-chart-card"><div><b>PROJECT ACTIVITY</b><small>Last 7 days</small></div><svg viewBox="0 0 190 58" preserveAspectRatio="none" aria-hidden="true"><path className="uiux-chart-grid" d="M0 14H190 M0 30H190 M0 46H190" /><path className="uiux-chart-area" d="M0 48 C20 44 23 39 40 42 S61 19 79 30 S103 39 120 24 S149 15 163 20 S181 8 190 10 V58 H0Z" /><path className="uiux-chart-line" d="M0 48 C20 44 23 39 40 42 S61 19 79 30 S103 39 120 24 S149 15 163 20 S181 8 190 10" /></svg></section><section className="uiux-component-card"><b>QUICK COMPONENTS</b><button type="button" tabIndex={-1}>Primary action <i>↗</i></button><span><i />Search components</span><label><i />Remember preference</label></section></div>
            <div className="uiux-wireframe-overlay" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
            <span className="uiux-selection-box" aria-hidden="true"><i /><i /><i /><i /><b>Card / 04</b></span>
          </main>
          <aside className="uiux-properties"><b>DESIGN</b><small>Frame</small><span>1440 <i>×</i> 900</span><small>Appearance</small><label>Fill <i>#FFFFFF</i></label><label>Radius <i>04 px</i></label><small>Spacing</small><div className="uiux-property-space"><i /><i /><i /><i /></div><small>Auto layout</small><span className="uiux-property-toggle"><i /> Horizontal</span></aside>
        </div>
      </div>

      <div className="uiux-layer-panel"><header><span>LAYERS</span><b>＋</b></header><div className="uiux-layer-row is-selected"><i>▱</i> Dashboard <b>⌄</b></div><div className="uiux-layer-row nested"><i>▱</i> Overview page</div><div className="uiux-layer-row nested"><i>▦</i> Analytics cards</div><div className="uiux-layer-row nested"><i>⌁</i> Activity chart</div><div className="uiux-layer-row"><i>▱</i> Navigation</div><div className="uiux-layer-row"><i>▧</i> Component set</div><small>6 LAYERS · ORGANIZED</small></div>

      <div className="uiux-token-panel"><div className="uiux-token-title"><span>DESIGN TOKENS</span><b>LIBRARY / 01</b></div><div className="uiux-swatches"><i title="Indigo" /><i title="Mist" /><i title="Ink" /><i title="Lavender" /><i title="White" /></div><div className="uiux-type-sample"><strong>Aa</strong><span><b>INTER / SEMIBOLD</b><small>24 / 32 · LABEL / BODY</small></span></div></div>

      <div className="uiux-mobile-layer"><div className="uiux-mobile-phone"><div className="uiux-mobile-notch" /><header><b>northstar</b><i>•••</i></header><small>MONDAY, 24 JUNE</small><h4>Your work,<br /><em>in focus.</em></h4><div className="uiux-mobile-highlight"><span>ACTIVE PROJECTS</span><b>08</b><i>↗</i></div><div className="uiux-mobile-task"><i>◈</i><span>Dashboard refresh<small>Product design · In progress</small></span></div><div className="uiux-mobile-task"><i>▦</i><span>Design system<small>Component library</small></span></div><button type="button" tabIndex={-1}>View workspace <b>↗</b></button></div><span className="uiux-mobile-tag">RESPONSIVE / 390 PX</span></div>

      <div className="uiux-prototype-flow"><span>PROTOTYPE FLOW</span><b>Dashboard</b><i>→</i><b>Project view</b><i>→</i><b>Mobile</b><span className="uiux-prototype-pulse" /></div>
      <div className="uiux-designer-cursor" aria-hidden="true"><svg viewBox="0 0 24 30"><path d="M3 2 3 23 8.8 17.3 13.2 27 16.6 25.5 12.3 15.9 20 15.2Z" /><path d="m12.2 15.8 5.5 6.1" /></svg><b>Designer</b></div>
      <div className="uiux-phase-rail"><b>PROCESS</b><span>WIREFRAME</span><i /><span>VISUAL DESIGN</span><i /><span>COMPONENTS</span><i /><span>RESPONSIVE</span><i /><span>PROTOTYPE</span></div>
    </div>
  );
};

const ExtendedServiceVisual = ({ type }) => {
  const visualRef = useRef(null);
  const isVideo = type === 'video';
  const isAi = type === 'ai';
  const accent = isVideo ? '#ef4444' : isAi ? '#06b6d4' : '#818cf8';
  const label = isVideo ? '04 // VIDEO EDITING & MOTION GRAPHICS' : isAi ? 'AI // AUTOMATION SYSTEM' : 'UI/UX // INTERFACE SYSTEM';
  const title = isVideo ? 'EDIT / ANIMATE / DELIVER' : isAi ? 'MODELS / DATA / ACTIONS' : 'STRUCTURE / FLOW / DETAIL';
  const footer = isVideo ? 'OBJECTIVE: REFINE / MOTION / CUT / AUDIO' : title;
  const footerRight = isVideo ? 'EXPORT / DELIVERY' : 'BUILD / TEST / REFINE';

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !visualRef.current) return;
    const bounds = visualRef.current.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
    visualRef.current.style.setProperty('--extended-px', `${x * 3}px`);
    visualRef.current.style.setProperty('--extended-py', `${y * -2}px`);
    visualRef.current.style.setProperty('--extended-tilt', `${x * 1.2}deg`);
  };

  const resetPointer = () => {
    visualRef.current?.style.setProperty('--extended-px', '0px');
    visualRef.current?.style.setProperty('--extended-py', '0px');
    visualRef.current?.style.setProperty('--extended-tilt', '0deg');
  };

  return (
    <div
      ref={visualRef}
      className={`service-page-signal extended-service-visual extended-service-visual-${type}`}
      style={{ '--extended-accent': accent }}
      aria-label={`${title} illustrative service system`}
      role="img"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <svg className="extended-service-svg" viewBox="0 0 620 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <pattern id={`extended-grid-${type}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" className="extended-grid-line" />
          </pattern>
        </defs>
        <rect width="620" height="360" fill={`url(#extended-grid-${type})`} className="extended-grid-surface" />
        <rect x="1" y="1" width="618" height="358" className="extended-service-runner" aria-hidden="true" />
        <text x="16" y="22" className="extended-service-kicker">{label}</text>
        <text x="604" y="22" textAnchor="end" className="extended-service-demo">ILLUSTRATIVE DEMO</text>

        {isVideo ? (
          <>
            <g className="video-workflow-connections" aria-hidden="true">
              <path d="M192 82 H218 V116 H244" /><path d="M428 82 H402 V116 H376" /><path d="M192 258 H218 V201 H244" /><path d="M428 258 H402 V201 H376" /><path d="M310 274 V231" />
              <circle cx="218" cy="116" r="3.5" className="video-workflow-packet" /><circle cx="402" cy="116" r="3.5" className="video-workflow-packet video-workflow-packet-delay" /><circle cx="218" cy="201" r="3.5" className="video-workflow-packet video-workflow-packet-delay-two" /><circle cx="402" cy="201" r="3.5" className="video-workflow-packet" /><circle cx="310" cy="248" r="3.5" className="video-workflow-packet video-workflow-packet-delay" />
            </g>

            <g className="video-edit-core" aria-hidden="true">
              <circle cx="310" cy="155" r="78" className="video-core-ring video-core-ring-primary" /><circle cx="310" cy="155" r="64" className="video-core-ring video-core-ring-inner" /><circle cx="310" cy="155" r="87" className="video-core-ring video-core-ring-dashed" />
              <circle cx="310" cy="155" r="48" className="video-core-disc" />
              <path d="M287 131 H333 V173 H287 Z" className="video-clapper-body" /><path d="M287 131 H333 L338 139 H287 Z" className="video-clapper-top" /><path d="M294 131 L301 139 M308 131 L315 139 M322 131 L329 139" className="video-clapper-stripes" /><path d="M306 148 L306 163 L318 155 Z" className="video-clapper-play" />
              <text x="310" y="107" textAnchor="middle" className="video-core-label">EDITX CORE</text><text x="310" y="199" textAnchor="middle" className="video-core-micro">CUT · ANIMATE · DELIVER</text>
            </g>
            <path d="M80 176 H222 L238 176 L251 142 L267 209 L283 176 H300 L316 151 L332 201 L348 176 H540" className="video-audio-wave video-audio-wave-base" aria-hidden="true" />
            <path d="M80 176 H222 L238 176 L251 142 L267 209 L283 176 H300 L316 151 L332 201 L348 176 H540" className="video-audio-wave video-audio-wave-highlight" aria-hidden="true" />
            <circle cx="80" cy="176" r="4" className="video-audio-pulse" aria-hidden="true" />

            <g className="video-workflow-panel video-panel-edit" aria-hidden="true"><rect x="16" y="48" width="176" height="68" className="video-panel-surface" /><rect x="16" y="48" width="176" height="7" className="video-panel-bar" /><path d="M29 68 H55 V88 H29 Z M35 68 V88 M43 68 V88 M51 68 V88" className="video-filmstrip" /><text x="68" y="72" className="video-panel-title">VIDEO EDITING</text><text x="68" y="86" className="video-panel-copy">CUT / TRIM / ENHANCE</text><circle cx="179" cy="63" r="3.5" className="video-panel-status" /></g>
            <g className="video-workflow-panel video-panel-motion" aria-hidden="true"><rect x="428" y="48" width="176" height="68" className="video-panel-surface" /><rect x="428" y="48" width="176" height="7" className="video-panel-bar" /><path d="M441 87 L452 68 L463 87 L474 68" className="video-layer-icon" /><path d="M446 92 L457 73 L468 92 L479 73" className="video-layer-icon video-layer-icon-offset" /><text x="492" y="72" className="video-panel-title">MOTION GRAPHICS</text><text x="492" y="86" className="video-panel-copy">ANIMATE / DESIGN / COMPOSE</text><circle cx="591" cy="63" r="3.5" className="video-panel-status" /></g>
            <g className="video-workflow-panel video-panel-grade" aria-hidden="true"><rect x="16" y="224" width="176" height="68" className="video-panel-surface" /><rect x="16" y="224" width="176" height="7" className="video-panel-bar" /><circle cx="34" cy="260" r="10" className="video-grade-wheel video-grade-wheel-red" /><circle cx="57" cy="260" r="10" className="video-grade-wheel video-grade-wheel-white" /><circle cx="80" cy="260" r="10" className="video-grade-wheel video-grade-wheel-deep" /><path d="M34 260 L39 254 M57 260 L62 254 M80 260 L85 254" className="video-grade-needle" /><text x="101" y="252" className="video-panel-title">COLOR GRADING</text><text x="101" y="266" className="video-panel-copy">BALANCE / MATCH / GRADE</text><circle cx="179" cy="239" r="3.5" className="video-panel-status" /></g>
            <g className="video-workflow-panel video-panel-transitions" aria-hidden="true"><rect x="428" y="224" width="176" height="68" className="video-panel-surface" /><rect x="428" y="224" width="176" height="7" className="video-panel-bar" /><path d="M441 252 H469 M461 244 L469 252 L461 260 M474 268 H502 M494 260 L502 268 L494 276" className="video-transition-icon" /><text x="515" y="252" className="video-panel-title">TRANSITIONS</text><text x="515" y="266" className="video-panel-copy">SMOOTH / CINEMATIC / DYNAMIC</text><circle cx="591" cy="239" r="3.5" className="video-panel-status" /></g>
            <g className="video-workflow-panel video-panel-export" aria-hidden="true"><rect x="233" y="273" width="154" height="50" className="video-panel-surface" /><rect x="233" y="273" width="154" height="7" className="video-panel-bar" /><path d="M253 304 V288 M247 294 L253 288 L259 294 M244 306 H262" className="video-export-icon" /><text x="275" y="298" className="video-panel-title">EXPORT &amp; DELIVERY</text><text x="275" y="311" className="video-panel-copy">RENDER / SHARE / PUBLISH</text><circle cx="374" cy="287" r="3.5" className="video-panel-status" /></g>
          </>
        ) : isAi ? (
          <>
            <g className="extended-platform ai-hero-platform" aria-hidden="true"><path d="M142 284 H478 L548 313 H166 Z" className="extended-platform-top" /><path d="M166 313 H548 V331 H166 Z" className="extended-platform-side" /><path d="M166 331 H548 L514 344 H198 Z" className="extended-platform-shadow" /></g>

            <g className="ai-hero-connection-layer" aria-hidden="true">
              <path d="M198 91 H216 V121 H230" /><path d="M422 91 H404 V121 H390" /><path d="M198 267 H216 V214 H230" /><path d="M422 267 H404 V214 H390" /><path d="M310 72 V49" />
              <circle cx="216" cy="121" r="3.5" className="ai-hero-packet" /><circle cx="404" cy="121" r="3.5" className="ai-hero-packet ai-hero-packet-delay" /><circle cx="216" cy="214" r="3.5" className="ai-hero-packet ai-hero-packet-delay-two" /><circle cx="404" cy="214" r="3.5" className="ai-hero-packet" /><circle cx="310" cy="49" r="3.5" className="ai-hero-packet ai-hero-packet-delay" />
            </g>

            <g className="ai-hero-core-parallax extended-parallax" aria-hidden="true">
              <circle cx="310" cy="155" r="92" className="ai-hero-ring ai-hero-ring-outer" /><circle cx="310" cy="155" r="76" className="ai-hero-ring ai-hero-ring-inner" />
              <path d="M220 105 L310 59 L400 105 V220 L310 264 L220 220 Z" className="ai-hero-core-depth" /><path d="M230 95 L310 54 L390 95 V209 L310 250 L230 209 Z" className="ai-hero-core-surface" /><path d="M252 83 L310 53 L368 83" className="ai-hero-core-edge" />
              <g className="ai-hero-pins"><path d="M242 112 H220 M242 128 H214 M242 144 H220 M242 160 H214 M242 176 H220 M242 192 H214" /><path d="M378 112 H400 M378 128 H406 M378 144 H400 M378 160 H406 M378 176 H400 M378 192 H406" /><path d="M274 74 V56 M290 66 V48 M306 60 V42 M322 66 V48 M338 74 V56" /></g>
              <rect x="257" y="104" width="106" height="96" className="ai-hero-chip-screen" />
              <path d="M274 125 C281 113 289 113 296 125 C303 137 311 137 318 125 C325 113 333 113 340 125 M274 154 C281 142 289 142 296 154 C303 166 311 166 318 154 C325 142 333 142 340 154" className="ai-hero-brain" />
              <text x="310" y="184" textAnchor="middle" className="ai-hero-core-ai">AI</text><text x="310" y="223" textAnchor="middle" className="ai-hero-core-label">AUTOMATION CORE</text><circle cx="310" cy="155" r="5" className="ai-hero-core-node" />
            </g>

            <g className="ai-hero-hologram" aria-hidden="true"><rect x="256" y="25" width="108" height="30" className="ai-hero-holo-surface" /><text x="266" y="37" className="ai-hero-holo-title">MODEL FLOW</text><path d="M266 47 L278 42 L287 46 L300 38 L311 43 L324 35 L338 40 L352 33" className="ai-hero-holo-chart" /><circle cx="278" cy="42" r="2" className="ai-hero-holo-dot" /><circle cx="324" cy="35" r="2" className="ai-hero-holo-dot" /></g>

            <g className="ai-hero-panel ai-hero-chat-panel" aria-hidden="true"><rect x="10" y="48" width="188" height="86" className="ai-hero-panel-depth" /><rect x="10" y="44" width="188" height="86" className="ai-hero-panel-surface" /><rect x="10" y="44" width="188" height="8" className="ai-hero-panel-bar" /><path d="M28 73 H45 V87 H28 Z M32 87 L32 92 L38 87" className="ai-hero-robot" /><circle cx="33" cy="80" r="1.8" className="ai-hero-robot-eye" /><circle cx="40" cy="80" r="1.8" className="ai-hero-robot-eye" /><text x="55" y="70" className="ai-hero-panel-title">AI CHATBOT</text><text x="55" y="84" className="ai-hero-panel-copy">HOW CAN I HELP?</text><path d="M55 98 H152 M55 108 H128" className="ai-hero-panel-line" /><circle cx="158" cy="112" r="2.5" className="ai-hero-typing-dot" /><circle cx="168" cy="112" r="2.5" className="ai-hero-typing-dot ai-hero-typing-dot-delay" /><circle cx="178" cy="112" r="2.5" className="ai-hero-typing-dot ai-hero-typing-dot-delay-two" /><circle cx="181" cy="61" r="3.5" className="ai-hero-status" /></g>

            <g className="ai-hero-panel ai-hero-rag-panel" aria-hidden="true"><rect x="422" y="48" width="188" height="86" className="ai-hero-panel-depth" /><rect x="422" y="44" width="188" height="86" className="ai-hero-panel-surface" /><rect x="422" y="44" width="188" height="8" className="ai-hero-panel-bar" /><path d="M440 74 H470 V91 H440 Z M444 70 H474 V87" className="ai-hero-doc" /><path d="M488 76 C488 72 500 69 512 69 C524 69 536 72 536 76 V94 C536 98 524 101 512 101 C500 101 488 98 488 94Z" className="ai-hero-db" /><path d="M488 76 C488 80 500 83 512 83 C524 83 536 80 536 76 M488 85 C488 89 500 92 512 92 C524 92 536 89 536 85" className="ai-hero-db-line" /><text x="548" y="70" className="ai-hero-panel-title">RAG / DOCS</text><text x="548" y="84" className="ai-hero-panel-copy">INGEST</text><text x="548" y="96" className="ai-hero-panel-copy">EMBED · RETRIEVE</text><text x="548" y="108" className="ai-hero-panel-copy">GENERATE</text><path d="M474 98 H484 M536 84 H544" className="ai-hero-transfer" /><circle cx="593" cy="61" r="3.5" className="ai-hero-status" /></g>

            <g className="ai-hero-panel ai-hero-agents-panel" aria-hidden="true"><rect x="10" y="226" width="188" height="84" className="ai-hero-panel-depth" /><rect x="10" y="222" width="188" height="84" className="ai-hero-panel-surface" /><rect x="10" y="222" width="188" height="8" className="ai-hero-panel-bar" /><text x="22" y="247" className="ai-hero-panel-title">AI AGENTS</text><circle cx="77" cy="274" r="13" className="ai-hero-agent-core" /><path d="M70 273 H84 M77 266 V282" className="ai-hero-agent-mark" /><path d="M64 274 H39 M90 274 H115 M77 261 V248" className="ai-hero-agent-link" /><rect x="24" y="264" width="22" height="18" className="ai-hero-agent-node" /><path d="M28 269 H42 M28 274 H38" className="ai-hero-agent-node-line" /><circle cx="122" cy="274" r="9" className="ai-hero-agent-node" /><path d="M118 274 L121 277 L127 269" className="ai-hero-agent-check" /><rect x="66" y="238" width="22" height="13" className="ai-hero-agent-node" /><path d="M70 247 L75 242 L79 247 L84 241" className="ai-hero-agent-node-line" /><text x="136" y="272" className="ai-hero-panel-copy">TOOLS</text><text x="136" y="284" className="ai-hero-panel-copy">DATA / ACTION</text><circle cx="181" cy="239" r="3.5" className="ai-hero-status" /></g>

            <g className="ai-hero-panel ai-hero-auto-panel" aria-hidden="true"><rect x="422" y="226" width="188" height="84" className="ai-hero-panel-depth" /><rect x="422" y="222" width="188" height="84" className="ai-hero-panel-surface" /><rect x="422" y="222" width="188" height="8" className="ai-hero-panel-bar" /><text x="434" y="247" className="ai-hero-panel-title">AUTOMATION</text><circle cx="449" cy="274" r="12" className="ai-hero-auto-node" /><path d="M449 266 V274 L455 278" className="ai-hero-auto-mark" /><path d="M464 274 H492 M519 274 H546" className="ai-hero-auto-link" /><circle cx="506" cy="274" r="14" className="ai-hero-gear" /><path d="M506 266 V282 M498 274 H514 M500 268 L512 280 M512 268 L500 280" className="ai-hero-gear-mark" /><circle cx="558" cy="274" r="12" className="ai-hero-complete" /><path d="M552 274 L557 279 L565 268" className="ai-hero-complete-mark" /><text x="436" y="296" className="ai-hero-panel-copy">TRIGGER</text><text x="493" y="296" className="ai-hero-panel-copy">PROCESS</text><text x="542" y="296" className="ai-hero-panel-copy">COMPLETE</text><circle cx="593" cy="239" r="3.5" className="ai-hero-status" /></g>

            <g className="ai-hero-particles" aria-hidden="true"><circle cx="205" cy="45" r="2" /><circle cx="416" cy="154" r="2" /><circle cx="205" cy="184" r="2" /><circle cx="414" cy="184" r="2" /><circle cx="310" cy="276" r="2" /></g>
          </>
        ) : (
          <>
            <g className="extended-platform" aria-hidden="true"><path d="M140 280 H486 L546 309 H168 Z" className="extended-platform-top" /><path d="M168 309 H546 V330 H168 Z" className="extended-platform-side" /><path d="M168 330 H546 L514 343 H196 Z" className="extended-platform-shadow" /></g>
            <g className="extended-ui-phone extended-parallax" aria-hidden="true"><path d="M250 65 H370 Q378 65 378 73 V262 Q378 270 370 270 H250 Q242 270 242 262 V73 Q242 65 250 65Z" className="extended-phone-depth" /><rect x="248" y="58" width="122" height="207" rx="6" className="extended-phone-surface" /><rect x="258" y="80" width="102" height="150" className="extended-phone-screen" /><rect x="290" y="66" width="38" height="7" className="extended-phone-notch" /><text x="268" y="99" className="extended-ui-title">PROJECT UI</text><rect x="268" y="111" width="82" height="33" className="extended-ui-card" /><path d="M276 134 L292 117 L307 130 L326 114 L344 134 Z" className="extended-ui-art" /><rect x="268" y="153" width="38" height="26" className="extended-ui-card" /><rect x="312" y="153" width="38" height="26" className="extended-ui-card" /><path d="M274 190 H344 M274 202 H325" className="extended-ui-line" /><text x="309" y="248" textAnchor="middle" className="extended-ui-caption">RESPONSIVE FLOW</text></g>
            <g className="extended-module extended-ui-left" aria-hidden="true"><rect x="16" y="75" width="178" height="74" className="extended-module-surface" /><rect x="16" y="75" width="178" height="9" className="extended-module-bar" /><text x="28" y="102" className="extended-module-title">WIREFRAME</text><path d="M28 117 H168 M28 128 H139" className="extended-module-line" /><circle cx="171" cy="98" r="4" className="extended-status-dot" /></g>
            <g className="extended-module extended-ui-right" aria-hidden="true"><rect x="426" y="75" width="178" height="74" className="extended-module-surface" /><rect x="426" y="75" width="178" height="9" className="extended-module-bar" /><text x="438" y="102" className="extended-module-title">DESIGN SYSTEM</text><path d="M438 117 H578 M438 128 H549" className="extended-module-line" /><circle cx="581" cy="98" r="4" className="extended-status-dot" /></g>
            <g className="extended-module extended-ui-tools" aria-hidden="true"><rect x="16" y="224" width="178" height="74" className="extended-module-surface" /><rect x="16" y="224" width="178" height="9" className="extended-module-bar" /><text x="28" y="251" className="extended-module-title">PROTOTYPE</text><path d="M28 266 H168 M28 277 H139" className="extended-module-line" /><circle cx="171" cy="247" r="4" className="extended-status-dot" /></g>
            <g className="extended-module extended-ui-palette" aria-hidden="true"><rect x="426" y="224" width="178" height="74" className="extended-module-surface" /><rect x="426" y="224" width="178" height="9" className="extended-module-bar" /><circle cx="446" cy="255" r="10" className="extended-swatch-red" /><circle cx="472" cy="255" r="10" className="extended-swatch-purple" /><circle cx="498" cy="255" r="10" className="extended-swatch-blue" /><text x="523" y="258" className="extended-module-caption">PALETTE</text><path d="M438 279 H580" className="extended-module-line" /></g>
          </>
        )}

        {isVideo ? (
          <text x="310" y="258" textAnchor="middle" className="video-reference-objective">{footer}</text>
        ) : (
          <>
            <text x="16" y="349" className="extended-service-footer">{footer}</text>
            <text x="604" y="349" textAnchor="end" className="extended-service-footer">{footerRight}</text>
          </>
        )}
      </svg>
    </div>
  );
};

const appProjectMeta = {
  MediSync: { accent: '#a855f7', category: 'AI HEALTHCARE', visual: 'medisync' },
  'Safe Ride Guardian': { accent: '#f97316', shadow: '#c2410c', category: 'IOT // RIDER SAFETY', visual: 'safe-ride' },
  FasalSathii: { accent: '#10b981', category: 'AGRITECH // AI', visual: 'fasalsathii' },
  KisanSetu: { accent: '#facc15', category: 'SMART PROCUREMENT', visual: 'kisansetu' },
};

const AppProjectVisual = ({ type }) => {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'square', strokeLinejoin: 'miter' };
  const gridId = `app-project-grid-${type}`;

  return (
    <svg className={`app-project-visual-svg app-project-visual-${type}`} viewBox="0 0 360 190" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeWidth=".45" opacity=".22" />
        </pattern>
      </defs>
      <rect width="360" height="190" fill="#0b0b0d" />
      <rect width="360" height="190" fill={`url(#${gridId})`} className="app-project-grid" />

      {type === 'medisync' && <>
        <g className="app-project-core app-project-float-slow">
          <circle cx="180" cy="91" r="34" className="app-project-ring" />
          <circle cx="180" cy="91" r="45" className="app-project-ring app-project-ring-outer" />
          <path d="M171 63h18v19h19v18h-19v19h-18V100h-19V82h19z" fill="currentColor" opacity=".18" {...common} />
          <path d="M92 91h52l8-16 11 35 12-50 11 55 10-25 8 1h55" className="app-project-ecg" {...common} />
        </g>
        <path d="M64 43H122L145 68M296 43H238L215 68M64 140H122L145 115M296 140H238L215 115" className="app-project-connection" {...common} />
        <circle cx="64" cy="43" r="4" className="app-project-node" /><circle cx="296" cy="43" r="4" className="app-project-node" /><circle cx="64" cy="140" r="4" className="app-project-node" /><circle cx="296" cy="140" r="4" className="app-project-node" />
        <rect x="25" y="28" width="62" height="30" className="app-project-module" /><path d="M40 37h28M40 45h18" className="app-project-module-line" {...common} />
        <rect x="273" y="28" width="62" height="30" className="app-project-module" /><path d="M287 38h30M287 46h21" className="app-project-module-line" {...common} />
        <rect x="25" y="125" width="62" height="30" className="app-project-module" /><path d="M40 140h28M48 133v14" className="app-project-module-line" {...common} />
        <rect x="273" y="125" width="62" height="30" className="app-project-module" /><path d="M289 140l6 6 12-13" className="app-project-module-line" {...common} />
        <path d="M135 165h90l-12 10h-66z" fill="currentColor" opacity=".55" className="app-project-platform" />
      </>}

      {type === 'safe-ride' && <>
        <g className="app-project-helmet app-project-float-slow">
          <path d="M101 112c3-36 31-59 69-59s66 23 69 59v18h-20v-13h-23v13h-52v-13h-23v13h-20z" fill="currentColor" opacity=".16" {...common} />
          <path d="M119 111c8-27 27-42 51-42 26 0 43 15 51 42M169 69v43M131 91h76" className="app-project-helmet-line" {...common} />
          <circle cx="149" cy="88" r="5" className="app-project-sensor" /><circle cx="190" cy="88" r="5" className="app-project-sensor" />
        </g>
        <rect x="235" y="52" width="62" height="92" className="app-project-phone" /><rect x="244" y="66" width="44" height="24" className="app-project-phone-screen" /><path d="M246 106h32M246 114h25M246 122h31" className="app-project-phone-line" {...common} />
        <path d="M72 66H103M257 47l-20-14M214 91h21M214 109h21" className="app-project-connection" {...common} />
        <circle cx="71" cy="66" r="4" className="app-project-node" /><circle cx="235" cy="47" r="4" className="app-project-node" />
        <rect x="28" y="50" width="50" height="25" className="app-project-module" /><path d="M39 62h26M51 55v14" className="app-project-module-line" {...common} />
        <rect x="273" y="22" width="50" height="25" className="app-project-module app-project-alert" /><path d="M287 35h22M298 28v14" className="app-project-module-line" {...common} />
        <path d="M110 165h145l-13 10H123z" fill="currentColor" opacity=".55" className="app-project-platform" />
      </>}

      {type === 'fasalsathii' && <>
        <g className="app-project-leaf app-project-float-slow">
          <path d="M178 126c-9-27-6-57 22-78 24 23 29 53 6 75-10 9-19 13-28 15Z" fill="currentColor" opacity=".16" {...common} />
          <path d="M178 138c6-28 15-54 22-90M179 121l-17-17M185 104l22-21M190 89l-7-16" className="app-project-leaf-line" {...common} />
        </g>
        <rect x="98" y="46" width="164" height="106" className="app-project-scan-frame" />
        <path d="M98 73h18M98 73v18M244 73h18M262 73v18M98 125h18M98 125v-18M244 125h18M262 125v-18" className="app-project-brackets" {...common} />
        <path d="M67 91H146M214 91H293M78 149H282" className="app-project-connection" {...common} />
        <circle cx="67" cy="91" r="4" className="app-project-node" /><circle cx="293" cy="91" r="4" className="app-project-node" />
        <path d="M119 165h122l-13 10H132z" fill="currentColor" opacity=".55" className="app-project-platform" />
        <path d="M280 37v24M272 49h16" className="app-project-weather" {...common} />
      </>}

      {type === 'kisansetu' && <>
        <g className="app-project-procurement app-project-float-slow">
          <circle cx="180" cy="94" r="38" className="app-project-ring" />
          <path d="M158 92l22-18 22 18v27h-44zM168 119v-17h24v17M151 92h58" className="app-project-warehouse" {...common} />
        </g>
        <path d="M180 28V56M180 132v30M80 94h62M218 94h62M111 45l33 25M249 45l-33 25M111 143l33-25M249 143l-33-25" className="app-project-connection" {...common} />
        <g className="app-project-workflow-node"><rect x="48" y="30" width="54" height="25" className="app-project-module" /><path d="M62 42h25M75 35v14" className="app-project-module-line" {...common} /></g>
        <g className="app-project-workflow-node app-project-workflow-node-delay"><rect x="258" y="30" width="54" height="25" className="app-project-module" /><path d="M272 42h26M272 48h17" className="app-project-module-line" {...common} /></g>
        <g className="app-project-workflow-node app-project-workflow-node-delay-two"><rect x="48" y="132" width="54" height="25" className="app-project-module" /><path d="M62 144h25M62 150h18" className="app-project-module-line" {...common} /></g>
        <g className="app-project-workflow-node app-project-workflow-node-delay-three"><rect x="258" y="132" width="54" height="25" className="app-project-module" /><path d="M272 144l6 6 13-14" className="app-project-module-line" {...common} /></g>
        <path d="M125 165h110l-13 10h-84z" fill="currentColor" opacity=".55" className="app-project-platform" />
      </>}
    </svg>
  );
};

const AppSelectedWorkCard = ({ project, index }) => {
  const meta = appProjectMeta[project.title] || { accent: '#a855f7', category: 'PROJECT BUILD', visual: 'medisync' };
  const isInternal = project.url.startsWith('/projects/');
  return (
    <a
      href={project.url}
      target={isInternal ? undefined : '_blank'}
      rel={isInternal ? undefined : 'noreferrer'}
      className="app-selected-work-card"
      style={{ '--project-accent': meta.accent, '--project-shadow': meta.shadow || meta.accent, '--work-index': index }}
      onClick={() => playCyberBeep(760, 'sine', 0.03)}
    >
      <div className="app-selected-work-card-visual"><AppProjectVisual type={meta.visual} /></div>
      <div className="app-selected-work-card-copy">
        <div className="app-selected-work-card-kicker"><span>0{index + 1} / {meta.category}</span><b aria-hidden="true">↗</b></div>
        <h3>{project.title}</h3>
        <p>{project.note}</p>
      </div>
    </a>
  );
};

const CreativeDesignVisualV2 = () => {
  const visualRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !visualRef.current) return;
    const bounds = visualRef.current.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    visualRef.current.style.setProperty('--creative-image-x', `${Math.max(-1, Math.min(1, x)) * 1.6}deg`);
    visualRef.current.style.setProperty('--creative-image-y', `${Math.max(-1, Math.min(1, y)) * -1.1}deg`);
  };

  const resetPointer = () => {
    visualRef.current?.style.setProperty('--creative-image-x', '0deg');
    visualRef.current?.style.setProperty('--creative-image-y', '0deg');
  };

  return (
    <div
      ref={visualRef}
      className="creative-design-visual"
      role="img"
      aria-label="3D creative design workstation with posters, social previews and design tools"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <span className="creative-design-frame" aria-hidden="true"><i className="creative-corner creative-corner-tl" /><i className="creative-corner creative-corner-tr" /><i className="creative-corner creative-corner-bl" /><i className="creative-corner creative-corner-br" /></span>
      <span className="creative-border-runner" aria-hidden="true" />
      <svg className="creative-design-svg" viewBox="0 0 360 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path d="M48 177 286 177 322 195 91 195Z" className="creative-platform-shadow" />
        <path d="m48 168 238 0 36 18-231 0Z" className="creative-platform-top" />
        <path d="m91 186 231-18v10L91 204Z" className="creative-platform-side" />
        <path d="M53 166 306 166" className="creative-connect creative-connect-one" />
        <path d="M62 69 101 94M300 64 245 90M295 129 250 120" className="creative-connect" />

        <g className="creative-toolbar creative-float-delay">
          <path d="M19 55h50v81H19z" className="creative-panel-surface" />
          <path d="M19 55h50v12H19z" className="creative-panel-accent" />
          <path d="M29 79h30M29 91h22M29 103h28M29 115h18" className="creative-tool-line" />
          <circle cx="30" cy="61" r="2" className="creative-dot" /><circle cx="38" cy="61" r="2" className="creative-dot" /><circle cx="46" cy="61" r="2" className="creative-dot" />
        </g>

        <g className="creative-poster creative-poster-back">
          <path d="m83 38 7-5 83 0 7 5v117l-7 5H90l-7-5Z" className="creative-poster-depth" />
          <rect x="83" y="32" width="90" height="117" className="creative-poster-surface" />
          <rect x="94" y="44" width="68" height="31" className="creative-poster-art" />
          <path d="m98 69 19-16 12 10 13-12 16 18Z" className="creative-art-shape" />
          <text x="96" y="94" className="creative-poster-label">EVENT / 01</text>
          <path d="M96 105h52M96 113h43M96 121h31" className="creative-poster-line" />
        </g>

        <g className="creative-poster creative-poster-front">
          <path d="m127 26 8-5h111l8 5v128l-8 6H135l-8-6Z" className="creative-poster-depth" />
          <rect x="127" y="21" width="119" height="128" className="creative-poster-surface creative-poster-main" />
          <rect x="140" y="35" width="93" height="49" className="creative-poster-art creative-poster-art-main" />
          <path d="m143 77 25-27 16 16 21-24 25 35Z" className="creative-art-shape creative-art-shape-main" />
          <circle cx="217" cy="48" r="7" className="creative-art-dot" />
          <text x="141" y="103" className="creative-poster-title">MAKE IT</text>
          <text x="141" y="116" className="creative-poster-title creative-poster-title-accent">VISIBLE.</text>
          <path d="M141 130h75" className="creative-poster-line creative-poster-line-accent" />
        </g>

        <g className="creative-poster creative-poster-story">
          <path d="m264 57 5-4h51l5 4v84l-5 4h-51l-5-4Z" className="creative-poster-depth" />
          <rect x="264" y="53" width="56" height="88" className="creative-poster-surface" />
          <rect x="272" y="64" width="40" height="26" className="creative-poster-art" />
          <path d="m275 86 11-13 8 8 9-9v14Z" className="creative-art-shape" />
          <path d="M273 101h34M273 108h27M273 115h20" className="creative-poster-line" />
          <rect x="274" y="123" width="20" height="5" className="creative-poster-art" />
        </g>

        <g className="creative-palette creative-float-delay">
          <rect x="265" y="13" width="76" height="31" className="creative-panel-surface" />
          <rect x="265" y="13" width="76" height="7" className="creative-panel-accent" />
          <circle cx="276" cy="31" r="5" className="creative-swatch creative-swatch-yellow" /><circle cx="290" cy="31" r="5" className="creative-swatch creative-swatch-blue" /><circle cx="304" cy="31" r="5" className="creative-swatch creative-swatch-pink" /><circle cx="318" cy="31" r="5" className="creative-swatch creative-swatch-white" />
        </g>
      </svg>
    </div>
  );
};


const ServiceDetailsPage = ({ service }) => {
  const isWebsiteDevelopment = service.slug === 'website-development';
  const isAppDevelopment = service.slug === 'app-development';
  const isCreativeDesign = service.slug === 'creative-design';
  const isVideoEditing = service.slug === 'video-editing-motion-graphics';
  const videoPortfolio = service.related?.find((project) => project.title === 'Apex Photo Club' && project.url?.includes('instagram.com')) || {
    title: 'Apex Photo Club',
    handle: '@apexphotoclub',
    category: 'Video Editing & Creative Production',
    url: 'https://www.instagram.com/apexphotoclub/',
    note: 'Explore my cinematic reels, professionally edited videos, creative transitions, event highlights and motion graphics.',
    action: 'VIEW VIDEO EDITING WORK',
  };
  const relatedProjects = isVideoEditing ? [videoPortfolio] : service.related;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [service.slug]);

  return (
    <main className={`service-page relative py-24 sm:py-28 ${isWebsiteDevelopment ? 'service-page-website' : ''} ${isCreativeDesign ? 'service-page-creative' : ''}`} style={{ '--service-accent': service.accent }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className={`service-page-hero ${isWebsiteDevelopment ? 'service-page-hero-website' : ''} ${isCreativeDesign ? 'service-page-hero-creative' : ''}`} style={{ '--service-accent': service.accent }}>
          <div className="service-page-hero-copy">
            <span className="service-page-kicker service-page-entry-kicker">{isCreativeDesign ? 'SERVICE 04 / 06' : `SERVICE FILE // ${service.number}`}</span>
            <h1 className={isWebsiteDevelopment || isCreativeDesign ? 'service-page-entry-heading' : ''}><ScrollTypewriter text={isCreativeDesign ? 'POSTERS & CREATIVE DESIGN.' : service.title} speed={38} /></h1>
            <ScrollTypewriter as="p" text={service.intro} speed={8} delay={120} className="service-page-intro service-page-entry-intro" />
            <div className={`service-page-actions ${isWebsiteDevelopment || isCreativeDesign ? 'service-page-entry-actions' : ''}`}>
              <a href="/#contact" onClick={(event) => { playCyberBeep(850, 'sine', 0.04); navigateToContact(event); }} className="neo-btn service-page-primary">DISCUSS A PROJECT ↗</a>
              <a href={isWebsiteDevelopment ? '#service-related-work' : isCreativeDesign ? '#creative-offer' : '/#services'} onClick={(event) => { playCyberBeep(700, 'sine', 0.04); navigateToSection(event, isWebsiteDevelopment ? 'service-related-work' : isCreativeDesign ? 'creative-offer' : 'services'); }} className="service-page-back">{isWebsiteDevelopment ? 'VIEW WORK ↗' : isCreativeDesign ? 'WHAT I OFFER' : '← BACK TO SERVICES'}</a>
            </div>
          </div>
          {service.slug === 'website-development' ? <WebsiteDevelopmentVisual key="web-scene" /> : service.slug === 'app-development' ? <AppDevelopmentVisual /> : service.slug === 'creative-design' ? <CreativeDesignVisualV2 /> : service.slug === 'saas-platforms' ? <SaaSPlatformsVisual /> : service.slug === 'brand-identity' ? <BrandIdentityVisual /> : service.slug === 'ui-ux-design' ? <UIUXDesignStudio /> : service.slug === 'social-media-management' ? <SocialMediaCreativeStudio /> : ['video-editing-motion-graphics', 'ai-solutions-automation'].includes(service.slug) ? <ExtendedServiceVisual type={service.slug === 'video-editing-motion-graphics' ? 'video' : 'ai'} /> : (
            <div className="service-page-signal" style={{ '--service-accent': service.accent }} aria-hidden="true">
              <span>{service.number}</span>
              <strong>{service.title}</strong>
              <i />
              <i />
              <i />
            </div>
          )}
        </ScrollReveal>

        <div id={isCreativeDesign ? 'creative-offer' : undefined} className={`service-page-grid ${isWebsiteDevelopment ? 'service-page-grid-website' : ''} ${isCreativeDesign ? 'service-page-grid-creative' : ''}`}>
          <ScrollReveal className={`service-page-panel ${isWebsiteDevelopment ? 'service-offer-panel' : ''}`} delay={90} style={{ '--service-accent': service.accent }}>
            <span className="service-page-panel-kicker">01 // CLIENT EXPERIENCE</span>
            <h2>{isWebsiteDevelopment || isCreativeDesign ? 'WHAT I OFFER' : 'WHAT CLIENTS CAN EXPECT'}</h2>
            <div className={`service-page-list ${isWebsiteDevelopment ? 'service-offer-list' : ''} ${isCreativeDesign ? 'creative-offer-list' : ''}`}>
              {service.expect.map((item, index) => isWebsiteDevelopment ? (
                <div key={item} className="service-offer-card" style={{ '--offer-index': index }}>
                  <span className="service-offer-index">0{index + 1}</span>
                  <span className="service-offer-icon"><WebsiteOfferIcon index={index} /></span>
                  <p><ScrollTypewriter text={item} speed={7} delay={index * 70} /></p>
                </div>
              ) : isCreativeDesign ? (
                <div key={item.title} className="creative-offer-card" style={{ '--offer-index': index }}><span className="creative-offer-index">0{index + 1}</span><div><strong>{item.title}</strong><ScrollTypewriter as="p" text={item.description} speed={6} delay={index * 55} /></div></div>
              ) : <div key={item}><span>→</span><p>{item}</p></div>)}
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

        <ScrollReveal className={`service-workflow-panel ${isWebsiteDevelopment ? 'service-workflow-panel-website' : ''}`} delay={240} style={{ '--service-accent': service.accent }}>
          <div className="service-page-panel-heading">
            <span className="service-page-panel-kicker">03 // WORKFLOW</span>
            <h2>HOW THE WORK MOVES</h2>
          </div>
          <div className={`service-workflow ${isCreativeDesign ? 'creative-workflow' : ''}`}>
            {service.workflow.map((step, index) => { const title = typeof step === 'string' ? step : step.title; const description = typeof step === 'string' ? '' : step.description; return <div className="service-workflow-step" style={isWebsiteDevelopment || isCreativeDesign ? { '--workflow-index': index } : undefined} key={title}><span>0{index + 1}</span><strong>{title}</strong>{description && <p>{description}</p>}{index < service.workflow.length - 1 && <b aria-hidden="true">→</b>}</div>; })}
          </div>
        </ScrollReveal>

        <ScrollReveal id="service-related-work" className={`service-related-panel ${isWebsiteDevelopment ? 'service-related-panel-website' : ''} ${isAppDevelopment ? 'service-related-panel-app app-selected-work-panel' : ''} ${isVideoEditing ? 'service-related-panel-video' : ''}`} delay={300}>
          <div className="selected-work-heading" style={{ '--selected-accent': service.accent }}>
            <div className="selected-work-heading-copy">
              <ScrollTypewriter as="span" className="service-page-panel-kicker" text="04 // RELEVANT BUILDS" speed={24} />
              <h2 aria-label="Selected Work."><span className="selected-work-word-selected">SELECTED</span> <span className="selected-work-word-work">WORK.</span></h2>
              <p>A showcase of ideas transformed into digital experiences.</p>
            </div>
            <span className="selected-work-stripes" aria-hidden="true" />
          </div>
          {isAppDevelopment ? (
            <div className="app-selected-work-grid">
              {service.related.map((project, index) => <AppSelectedWorkCard key={project.title} project={project} index={index} />)}
            </div>
          ) : <>
            {relatedProjects.length > 0 ? (
              <div className="service-related-grid">
                {relatedProjects.map((project, index) => project.url ? (
                  isVideoEditing ? (
                    <a key={project.title} href={project.url} target="_blank" rel="noreferrer" className="service-related-link service-related-link-video" style={{ '--related-index': index }} onClick={() => playCyberBeep(760, 'sine', 0.03)}>
                      <span className="service-related-instagram-identity">
                        <svg className="service-related-instagram-icon" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="video-instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#f9ce34" /><stop offset="48%" stopColor="#ee2a7b" /><stop offset="100%" stopColor="#6228d7" /></linearGradient></defs><rect x="7" y="7" width="34" height="34" rx="9" fill="none" stroke="url(#video-instagram-gradient)" strokeWidth="3" /><circle cx="24" cy="24" r="8" fill="none" stroke="url(#video-instagram-gradient)" strokeWidth="3" /><circle cx="34" cy="14" r="2.3" fill="#f9ce34" /></svg>
                        <span><span className="service-related-index">01 // INSTAGRAM PORTFOLIO</span><strong>{project.title}</strong><small>{project.handle}</small><small className="service-related-category">{project.category || 'Video Editing & Creative Production'}</small><small>{project.note}</small></span>
                      </span>
                      <span className="service-related-instagram-cta">{project.action || 'VIEW VIDEO EDITING WORK'}<b aria-hidden="true">↗</b></span>
                    </a>
                  ) : (
                    <a key={project.title} href={project.url} target={project.url.startsWith('/') ? undefined : '_blank'} rel={project.url.startsWith('/') ? undefined : 'noreferrer'} className={`service-related-link ${isWebsiteDevelopment ? 'service-related-link-website' : ''}`} style={{ '--related-index': index }} onClick={() => playCyberBeep(760, 'sine', 0.03)}><span><span className="service-related-index">{String(index + 1).padStart(2, '0')}</span><strong>{project.title}</strong><small>{project.note}</small></span><b aria-hidden="true">↗</b></a>
                  )
                ) : (
                  <div key={project.title} className="service-related-link service-related-static"><span><span className="service-related-index">{String(index + 1).padStart(2, '0')}</span><strong>{project.title}</strong><small>{project.note}</small></span></div>
                ))}
              </div>
            ) : <p className="service-no-related">No directly mapped project is presented for this service yet. The deliverables above describe the service scope without inventing a client case study.</p>}
          </>}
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
