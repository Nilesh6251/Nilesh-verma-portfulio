import { useEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';

const EMAIL = 'nileshverma0052@gmail.com';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);

  const copyEmail = async () => {
    let success = false;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(EMAIL);
      success = true;
    } catch {
      try {
        const fallback = document.createElement('textarea');
        fallback.value = EMAIL;
        fallback.setAttribute('readonly', '');
        fallback.style.position = 'fixed';
        fallback.style.opacity = '0';
        document.body.appendChild(fallback);
        fallback.select();
        success = document.execCommand('copy');
        fallback.remove();
      } catch {
        success = false;
      }
    }

    if (!success) return;
    setCopied(true);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="contact-section relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_.98fr] lg:gap-14">
          <ScrollReveal className="contact-intro" style={{ '--panel-accent': '#3b82f6' }}>
            <span className="contact-kicker">CONTACT / LET&apos;S TALK</span>
            <h2 className="contact-title mt-4 font-black uppercase">
              <span className="contact-title-line"><ScrollTypewriter text={"LET'S WORK"} speed={34} /></span>
              <span className="contact-title-line text-[#3b82f6]"><ScrollTypewriter text="TOGETHER." speed={34} delay={120} /></span>
            </h2>
            <span className="contact-title-underline" aria-hidden="true" />
            <ScrollTypewriter
              as="p"
              text="Open to meaningful projects, professional opportunities and innovative collaborations. Let’s turn ideas into impactful digital experiences."
              speed={8}
              delay={100}
              className="mt-5 max-w-xl font-['Fira_Code'] text-sm leading-relaxed text-gray-300 sm:text-base"
            />

            <div className="contact-availability mt-6 inline-flex items-center gap-2 border border-emerald-500/50 px-3 py-2 font-['Fira_Code'] text-[10px] font-bold text-gray-200 sm:text-xs">
              <span className="contact-availability-dot" aria-hidden="true" />
              Open to opportunities &amp; collaborations
            </div>

            <div className="contact-location mt-8 flex items-start gap-3 font-['Fira_Code'] text-xs leading-relaxed text-gray-400">
              <i className="fa-solid fa-location-dot mt-0.5 text-[#3b82f6]" aria-hidden="true" />
              <div>
                <strong className="block font-bold text-white">Bhopal, Madhya Pradesh, India</strong>
                <span>Available for remote collaboration</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="contact-cards min-w-0">
            <ScrollReveal className="contact-email-reveal" style={{ '--panel-accent': '#3b82f6' }}>
              <article className="contact-email-card">
                <div className="flex items-start justify-between gap-4">
                  <span className="contact-card-kicker">01 / DIRECT CONTACT</span>
                  <span className="contact-email-icon" aria-hidden="true"><i className="fa-regular fa-envelope" /></span>
                </div>
                <h3 className="mt-5 text-2xl font-black uppercase text-white sm:text-3xl">Have something in mind?</h3>
                <a className="contact-email-address mt-3 inline-block break-all font-['Fira_Code'] text-sm font-bold text-[#93c5fd] sm:text-base" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${EMAIL}`} className="contact-send-button" aria-label={`Send email to ${EMAIL}`}>
                    SEND EMAIL <i className="fa-solid fa-arrow-up-right-from-square ml-2" aria-hidden="true" />
                  </a>
                  <button type="button" onClick={copyEmail} className="contact-copy-button" aria-live="polite">
                    <i className={`fa-regular ${copied ? 'fa-circle-check' : 'fa-copy'} mr-2`} aria-hidden="true" />
                    {copied ? 'COPIED' : 'COPY EMAIL'}
                  </button>
                </div>
              </article>
            </ScrollReveal>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ScrollReveal className="h-full" delay={90} style={{ '--panel-accent': '#0077b5' }}>
                <a className="contact-social-card contact-linkedin-card" href="https://www.linkedin.com/in/nilesh-verma-9845a3266" target="_blank" rel="noreferrer" aria-label="Connect with Nilesh on LinkedIn, opens in a new tab">
                  <span className="contact-social-icon"><i className="fa-brands fa-linkedin-in" aria-hidden="true" /></span>
                  <strong>LinkedIn</strong>
                  <span className="contact-social-description">Professional network</span>
                  <span className="contact-social-cta">LET&apos;S CONNECT <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /></span>
                </a>
              </ScrollReveal>
              <ScrollReveal className="h-full" delay={150} style={{ '--panel-accent': '#fff' }}>
                <a className="contact-social-card contact-github-card" href="https://github.com/Nilesh6251" target="_blank" rel="noreferrer" aria-label="Explore Nilesh's GitHub work, opens in a new tab">
                  <span className="contact-social-icon"><i className="fa-brands fa-github" aria-hidden="true" /></span>
                  <strong>GitHub</strong>
                  <span className="contact-social-description">Code &amp; open-source work</span>
                  <span className="contact-social-cta">EXPLORE MY WORK <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /></span>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
