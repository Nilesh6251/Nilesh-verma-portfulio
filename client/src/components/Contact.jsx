import { useState } from 'react';
import { playCyberBeep, playSuccessBeep } from '../utils/audio';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';

const Contact = () => {
  const [copied, setCopied] = useState('');

  const copyToClipboard = async (text, type) => {
    playSuccessBeep();
    setCopied(type);
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(text);
    } catch {
      const fallback = document.createElement('textarea');
      fallback.value = text;
      fallback.setAttribute('readonly', '');
      fallback.style.position = 'fixed';
      fallback.style.opacity = '0';
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand('copy');
      fallback.remove();
    } finally {
      setTimeout(() => setCopied(''), 2500);
    }
  };

  const rows = [
    { id: 'email', number: '01', label: 'EMAIL ADDRESS', value: 'nileshverma0052@gmail.com', icon: 'fa-envelope', color: 'yellow', action: 'COPY' },
    { id: 'phone', number: '02', label: 'PHONE & WHATSAPP', value: '+91 9754512932', icon: 'fa-phone', color: 'green', action: 'COPY' },
    { id: 'github', number: '03', label: 'GITHUB PROFILE', value: 'Nilesh6251', icon: 'fa-github', color: 'white', href: 'https://github.com/Nilesh6251', action: 'OPEN' },
    { id: 'linkedin', number: '04', label: 'LINKEDIN PROFILE', value: 'nilesh-verma', icon: 'fa-linkedin', color: 'blue', href: 'https://www.linkedin.com/in/nilesh-verma-9845a3266', action: 'OPEN' },
  ];

  const colors = {
    yellow: 'bg-[#facc15] text-black',
    green: 'bg-[#10b981] text-black',
    blue: 'bg-[#3b82f6] text-black',
    white: 'bg-white text-black',
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10">
          <div className="font-['Fira_Code'] text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
            DIRECT COMMS // CONTACT DIRECTORY
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white"><ScrollTypewriter text="GET IN TOUCH" speed={42} /><span className="text-[#3b82f6]"><ScrollTypewriter text="." speed={42} delay={420} /></span></h2>
          <ScrollTypewriter as="p" text="Available for full-stack and AI developer opportunities, freelance work, and meaningful collaborations." speed={10} delay={100} className="mt-4 max-w-2xl text-gray-400 font-['Fira_Code'] text-sm leading-relaxed" />
        </ScrollReveal>

        <ScrollReveal className="portfolio-reveal" style={{ '--panel-accent': '#3b82f6' }}>
        <div className="border-2 border-white bg-[#0f0f13] shadow-[8px_8px_0px_#3b82f6]">
          {rows.map((row, index) => (
            <div key={row.id} className={`flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 p-4 sm:p-5 ${index < rows.length - 1 ? 'border-b-2 border-zinc-700' : ''}`}>
              <div className={`w-14 h-14 shrink-0 flex items-center justify-center border-2 border-black text-xl ${colors[row.color]}`}>
                <i className={`${row.icon === 'fa-github' || row.icon === 'fa-linkedin' ? 'fa-brands' : 'fa-solid'} ${row.icon}`}></i>
              </div>
              <div className="sm:w-36 shrink-0">
                <div className="font-['Fira_Code'] text-xs font-bold text-[#3b82f6]">{row.number}</div>
                <div className="font-['Fira_Code'] text-xs font-bold text-gray-400 uppercase">{row.label}</div>
              </div>
              <ScrollTypewriter text={row.value} speed={18} delay={120 + index * 100} className="flex-1 min-w-0 font-black text-base sm:text-xl text-white break-words" />
              {row.href ? (
                <a href={row.href} target="_blank" rel="noreferrer" onClick={() => playCyberBeep(850, 'sine')} className="border-2 border-white px-4 py-2 font-['Fira_Code'] text-xs font-bold text-white text-center">{row.action} ↗</a>
              ) : (
                <button onClick={() => copyToClipboard(row.id === 'email' ? row.value : '+919754512932', row.id)} className="border-2 border-[#facc15] px-4 py-2 font-['Fira_Code'] text-xs font-bold text-[#facc15]">{copied === row.id ? 'COPIED' : row.action}</button>
              )}
            </div>
          ))}
        </div>
        </ScrollReveal>

        <ScrollReveal className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8" delay={120}>
          <a href="mailto:nileshverma0052@gmail.com" onClick={() => playCyberBeep(900, 'sine')} className="border-2 border-[#3b82f6] bg-[#3b82f6] text-black px-5 py-4 text-center font-black text-sm shadow-[4px_4px_0px_#fff]">SEND EMAIL <i className="fa-solid fa-paper-plane ml-2"></i></a>
          <a href="https://wa.me/919754512932" target="_blank" rel="noreferrer" onClick={() => playCyberBeep(950, 'sine')} className="border-2 border-[#10b981] bg-[#10b981] text-black px-5 py-4 text-center font-black text-sm shadow-[4px_4px_0px_#fff]">LET&apos;S CHAT <i className="fa-brands fa-whatsapp ml-2"></i></a>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default Contact;
