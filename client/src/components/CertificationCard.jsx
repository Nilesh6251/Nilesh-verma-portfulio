import { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import ScrollTypewriter from './ScrollTypewriter';
import CertificatePreviewModal from './CertificatePreviewModal';

const iconClasses = {
  'fa-aws': 'fa-brands fa-aws',
  'fa-brain': 'fa-solid fa-brain',
  'fa-database': 'fa-solid fa-database',
  'fa-cloud': 'fa-solid fa-cloud',
  'fa-google': 'fa-brands fa-google',
};

const accentColors = {
  'text-[#a855f7]': '#a855f7',
  'text-[#facc15]': '#facc15',
  'text-[#10b981]': '#10b981',
  'text-[#3b82f6]': '#3b82f6',
};

const CertificationCard = ({ certification, index }) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const icon = iconClasses[certification.icon] || 'fa-solid fa-certificate';
  const accent = accentColors[certification.textColor] || '#3b82f6';

  return (
    <>
      <ScrollReveal
        delay={index * 120}
        className={`certification-reveal h-full ${certification.textColor || 'text-[#3b82f6]'}`}
        style={{ '--cert-accent': accent, '--cert-delay': `${index * 120}ms` }}
      >
        <article className="certification-card h-full bg-[#0f0f13] border-2 p-4 sm:p-5 flex flex-col">
          <div className="certification-corner" aria-hidden="true"></div>
          <div className="flex items-start justify-between gap-3 mb-6">
            <div className="certification-icon w-11 h-11 shrink-0 flex items-center justify-center bg-[#0a0a0c] border-2 border-current" aria-hidden="true">
              <i className={`${icon} text-lg`}></i>
            </div>
            <span className="certification-index font-['Fira_Code'] text-[10px] font-bold">0{index + 1}</span>
          </div>

          <span className="mb-2 font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">CREDENTIAL // VERIFIED RECORD</span>
          <h4 className="w-full min-w-0 break-words text-base font-black leading-tight text-white">
            <ScrollTypewriter text={certification.title} speed={14} className="w-full min-w-0" />
          </h4>
          <p className={`w-full min-w-0 break-words font-['Fira_Code'] text-[11px] leading-relaxed mt-3 ${certification.role ? 'font-bold text-[#3b82f6]' : 'text-gray-400'}`}>
            {certification.subtitle || 'Professional credential'}
          </p>

          <div className="mt-auto pt-5 border-t border-zinc-800">
            <div className="min-w-0">
              <span className="block font-['Fira_Code'] text-[10px] font-bold text-gray-500 uppercase">ISSUED BY</span>
              <span className="block text-sm font-bold text-white mt-1 break-words">{certification.issuer}</span>
              <span className="block font-['Fira_Code'] text-[10px] leading-relaxed text-gray-400 mt-1">{certification.date}</span>
            </div>
            <div className="mt-3 flex w-full flex-wrap items-center gap-2">
              {certification.preview && (
                <button type="button" onClick={() => setPreviewOpen(true)} className="certification-verify inline-flex items-center gap-1 border-2 border-zinc-500 px-2.5 py-1.5 font-['Fira_Code'] text-[10px] font-bold uppercase whitespace-nowrap text-gray-200">
                  {certification.previewLabel || 'PREVIEW'} <span aria-hidden="true">⌕</span>
                </button>
              )}
              {certification.verificationUrl ? (
                <a href={certification.verificationUrl} target="_blank" rel="noreferrer" className="certification-verify inline-flex items-center gap-1 border-2 border-current px-2.5 py-1.5 font-['Fira_Code'] text-[10px] font-bold uppercase whitespace-nowrap">
                  {certification.verificationLabel || 'VERIFY'} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className={`font-['Fira_Code'] text-[10px] font-bold uppercase ${certification.textColor || 'text-[#3b82f6]'}`}>CREDENTIAL</span>
              )}
            </div>
          </div>
        </article>
      </ScrollReveal>
      {previewOpen && <CertificatePreviewModal certification={certification} onClose={() => setPreviewOpen(false)} />}
    </>
  );
};

export default CertificationCard;
