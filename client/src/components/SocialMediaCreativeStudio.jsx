import { useEffect, useRef, useState } from 'react';
import './SocialMediaCreativeStudio.css';

const SocialMediaCreativeStudio = () => {
  const visualRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const node = visualRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setIsActive(entry.isIntersecting), { threshold: 0.16 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !visualRef.current) return;
    const bounds = visualRef.current.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
    visualRef.current.style.setProperty('--social-x', `${x * 1.2}deg`);
    visualRef.current.style.setProperty('--social-y', `${y * -0.8}deg`);
    visualRef.current.style.setProperty('--social-shift-x', `${x * 2}px`);
    visualRef.current.style.setProperty('--social-shift-y', `${y * -1.5}px`);
    visualRef.current.style.setProperty('--social-left-x', `${x * 1.8}px`);
    visualRef.current.style.setProperty('--social-left-y', `${y * -1.2}px`);
    visualRef.current.style.setProperty('--social-main-x', `${x * -1.2}px`);
    visualRef.current.style.setProperty('--social-main-y', `${y * .9}px`);
    visualRef.current.style.setProperty('--social-right-x', `${x * -1.6}px`);
    visualRef.current.style.setProperty('--social-right-y', `${y * .8}px`);
  };
  const resetPointer = () => {
    const node = visualRef.current;
    if (!node) return;
    node.style.setProperty('--social-x', '0deg');
    node.style.setProperty('--social-y', '0deg');
    node.style.setProperty('--social-shift-x', '0px');
    node.style.setProperty('--social-shift-y', '0px');
    node.style.setProperty('--social-left-x', '0px');
    node.style.setProperty('--social-left-y', '0px');
    node.style.setProperty('--social-main-x', '0px');
    node.style.setProperty('--social-main-y', '0px');
    node.style.setProperty('--social-right-x', '0px');
    node.style.setProperty('--social-right-y', '0px');
  };

  return (
    <div ref={visualRef} className={`service-page-signal social-media-studio portfolio-depth-restore${isActive ? ' social-studio-active' : ''}`} style={{ '--service-accent': '#ec4899' }} aria-label="Social media creative campaign studio featuring three layered editorial campaign posters and social platform designs" onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <div className="social-studio-topline"><strong>05 // SOCIAL MEDIA <em>MANAGEMENT</em> ///</strong><span>STRATEGY / CONTENT / GROWTH</span></div>
      <span className="social-studio-frame-runner" aria-hidden="true" />
      <svg className="social-studio-svg" viewBox="0 0 620 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <radialGradient id="social-paper-light" cx=".2" cy=".1" r="1"><stop stopColor="#f7f3eb"/><stop offset="1" stopColor="#d8d2c6"/></radialGradient>
          <linearGradient id="social-pink-mark" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f472b6"/><stop offset="1" stopColor="#ec4899"/></linearGradient>
          <linearGradient id="social-lime-surface" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9ff79"/><stop offset="1" stopColor="#b3df4d"/></linearGradient>
          <linearGradient id="social-instagram" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#feda75"/><stop offset=".5" stopColor="#d62976"/><stop offset="1" stopColor="#4f5bd5"/></linearGradient>
        </defs>
        <g className="social-art-composition">

        <g className="social-poster social-poster-left" style={{ '--poster-x': 'var(--social-left-x, 0px)', '--poster-y': 'var(--social-left-y, 0px)' }}>
          <path d="m81 60 9-5h124l7 7v174l-8 6H89l-8-7z" fill="#aaa49a" stroke="#f0eae1" strokeWidth="1.5" transform="translate(5 5)"/>
          <path d="m81 60 9-5h124l7 7v174l-8 6H89l-8-7z" fill="url(#social-paper-light)" stroke="#f5f0e8" strokeWidth="1.7"/>
          <text x="98" y="81" className="social-poster-kicker social-ink">BRAND / 01</text>
          <circle className="social-awareness-orbit" cx="150" cy="139" r="45" fill="#25252a"/><circle cx="150" cy="139" r="9" fill="#ec4899"/>
          <path d="M106 139h88M150 95v88" stroke="#e8e4db" strokeWidth="1.2" opacity=".7"/>
          <text x="97" y="205" className="social-poster-title social-ink">BE SEEN.</text>
          <text x="98" y="222" className="social-poster-kicker social-ink">A BRAND THAT STAYS.</text>
        </g>

        <g className="social-poster social-poster-main" style={{ '--poster-x': 'var(--social-main-x, 0px)', '--poster-y': 'var(--social-main-y, 0px)' }}>
          <path d="m213 40 9-7h178l9 7v210l-8 8H222l-9-8z" fill="#0d0c12" stroke="#741b48" strokeWidth="2" transform="translate(8 9)"/>
          <path d="m213 40 9-7h178l9 7v210l-8 8H222l-9-8z" fill="#222128" stroke="#ec4899" strokeWidth="2"/>
          <path d="M229 50h166v191H229z" fill="none" stroke="#5a3049" strokeWidth=".8"/>
          <g className="social-main-rings"><circle cx="312" cy="146" r="70" fill="none" stroke="#41303c" strokeWidth="1"/><circle cx="312" cy="146" r="54" fill="none" stroke="#593246" strokeWidth="1"/><circle cx="312" cy="146" r="39" fill="none" stroke="#743854" strokeWidth="1"/></g>
          <text x="245" y="70" className="social-main-kicker">THE SOCIAL EDIT</text>
          <text x="246" y="115" className="social-main-title">MAKE</text>
          <text x="246" y="157" className="social-main-title">YOUR</text>
          <text x="246" y="199" className="social-main-title social-main-pink">MARK.</text>
          <text x="247" y="221" className="social-main-sub">CREATIVE THAT CONNECTS.</text>
          <path d="M247 230h118" stroke="#ec4899" strokeWidth="1.5"/>
          <text x="247" y="244" className="social-main-foot">STRATEGY / CONTENT / GROWTH</text>
          <path className="social-selection-frame" d="M222 40h-7v7m192-7h7v7m-192 201h-7v-7m192 7h7v-7" fill="none" stroke="#f472b6" strokeWidth="1.5"/>
        </g>

        <g className="social-poster social-poster-right" style={{ '--poster-x': 'var(--social-right-x, 0px)', '--poster-y': 'var(--social-right-y, 0px)' }}>
          <path d="m408 61 8-6h124l8 6v174l-8 7H416l-8-7z" fill="#5d6d29" stroke="#c6f36b" strokeWidth="1.6" transform="translate(5 6)"/>
          <path d="m408 61 8-6h124l8 6v174l-8 7H416l-8-7z" fill="url(#social-lime-surface)" stroke="#e2ff9a" strokeWidth="1.6"/>
          <text x="425" y="82" className="social-poster-kicker social-ink">CAMPAIGN / 03</text>
          <path className="social-starburst" d="m477 93 10 25 22-15-10 25 27 1-24 13 22 17-27-5-5 27-14-23-17 21 3-27-27 7 18-20-24-12 27-2-8-25 20 16z" fill="#17191b"/>
          <text x="478" y="139" textAnchor="middle" className="social-go-text">GO!</text>
          <text x="425" y="205" className="social-poster-title social-ink">STAND OUT.</text>
          <text x="425" y="222" className="social-poster-kicker social-ink">OWN THE MOMENT.</text>
        </g>

        <g className="social-secondary social-carousel">
          <rect x="106" y="262" width="178" height="44" fill="#15131a" stroke="#ec4899" strokeWidth="1.2"/>
          <text x="117" y="276" className="social-secondary-kicker">CONTENT SERIES</text>
          <g className="social-carousel-cards"><rect x="117" y="282" width="31" height="15" fill="#f2eee6"/><rect x="153" y="282" width="31" height="15" fill="#ec4899"/><rect x="189" y="282" width="31" height="15" fill="#c6f36b"/><rect x="225" y="282" width="31" height="15" fill="#393440"/><text x="132" y="293" textAnchor="middle" className="social-carousel-number">01</text><text x="168" y="293" textAnchor="middle" className="social-carousel-number">02</text><text x="204" y="293" textAnchor="middle" className="social-carousel-number">03</text><text x="240" y="293" textAnchor="middle" className="social-carousel-number">04</text></g>
        </g>
        <g className="social-secondary social-reels">
          <rect x="336" y="262" width="178" height="44" fill="#15131a" stroke="#ec4899" strokeWidth="1.2"/>
          <rect x="346" y="271" width="34" height="26" fill="#292630" stroke="#f472b6"/>
          <circle cx="363" cy="284" r="9" fill="none" stroke="#ec4899" strokeWidth="1.5"/><path className="social-reels-play" d="m361 279 8 5-8 5z" fill="#fff"/>
          <text x="390" y="280" className="social-secondary-kicker">REELS &amp; STORIES</text><text x="390" y="293" className="social-reels-copy">MOTION / CUT / SHARE</text>
        </g>

        <g className="social-brand-icons">
          <g className="social-brand-icon social-brand-instagram"><rect x="195" y="315" width="27" height="27" fill="url(#social-instagram)"/><rect x="201" y="321" width="15" height="15" rx="4"/><circle cx="208.5" cy="328.5" r="3.5"/><circle cx="213" cy="324" r="1" fill="#fff"/></g>
          <g className="social-brand-icon social-brand-facebook"><rect x="230" y="315" width="27" height="27" fill="#1877f2"/><text x="239" y="338" className="social-brand-facebook-f">f</text></g>
          <g className="social-brand-icon social-brand-linkedin"><rect x="265" y="315" width="27" height="27" fill="#0a66c2"/><text x="269" y="333" className="social-brand-in">in</text></g>
          <g className="social-brand-icon social-brand-youtube"><rect x="300" y="315" width="27" height="27" rx="5" fill="#ff0033"/><path d="m311 322 9 6-9 6z" fill="#fff"/></g>
        </g>
        <text x="310" y="355" textAnchor="middle" className="social-studio-footer">CREATE · CONNECT · GROW</text>
        </g>
      </svg>
    </div>
  );
};

export default SocialMediaCreativeStudio;
