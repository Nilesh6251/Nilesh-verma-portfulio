import { useEffect } from 'react';

const CertificatePreviewModal = ({ certification, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto border-2 border-[#3b82f6] bg-[#0f0f13] p-4 shadow-[8px_8px_0px_#000] sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-preview-title"
      >
        <div className="mb-4 flex items-start justify-between gap-4 border-b-2 border-zinc-800 pb-4">
          <div>
            <span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.2em] text-[#3b82f6]">CERTIFICATE PREVIEW</span>
            <h3 id="certificate-preview-title" className="mt-2 text-xl font-black text-white sm:text-2xl">{certification.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border-2 border-white px-3 py-2 font-['Fira_Code'] text-xs font-bold text-white transition-colors hover:bg-white hover:text-black"
            aria-label="Close certificate preview"
          >
            ESC ×
          </button>
        </div>

        {certification.image ? (
          <img src={certification.image} alt={`${certification.title} certificate`} className="mb-5 max-h-[52vh] w-full border-2 border-white bg-white object-contain" />
        ) : (
          <div className="border-2 border-[#3b82f6] bg-[#08080a] p-5 shadow-[5px_5px_0px_#3b82f6] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b-2 border-zinc-800 pb-5">
              <div className="flex h-12 w-12 items-center justify-center border-2 border-[#3b82f6] text-xl text-[#3b82f6]" aria-hidden="true">
                <i className="fa-brands fa-google"></i>
              </div>
              <span className="font-['Fira_Code'] text-right text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">Google for Developers<br />Build with AI</span>
            </div>
            <div className="py-8 text-center sm:py-12">
              <span className="font-['Fira_Code'] text-[10px] font-bold uppercase tracking-[0.25em] text-[#3b82f6]">CERTIFICATE OF APPRECIATION</span>
              <h4 className="mt-4 text-3xl font-black text-white sm:text-5xl">PromptWars × DevLinkHub</h4>
              <p className="mt-5 font-['Fira_Code'] text-xs uppercase tracking-widest text-gray-500">Presented to</p>
              <p className="mt-2 text-2xl font-black text-[#3b82f6] sm:text-3xl">{certification.recipient}</p>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-gray-300">{certification.description}</p>
            </div>
            <div className="grid gap-3 border-t-2 border-zinc-800 pt-5 text-left sm:grid-cols-3">
              <div><span className="block font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">ROLE</span><span className="mt-1 block text-sm font-bold text-white">{certification.role}</span></div>
              <div><span className="block font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">DATE</span><span className="mt-1 block text-sm font-bold text-white">{certification.date}</span></div>
              <div><span className="block font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">CREDENTIAL ID</span><span className="mt-1 block break-words font-['Fira_Code'] text-[11px] font-bold text-[#3b82f6]">{certification.credentialId}</span></div>
            </div>
          </div>
        )}

        <div className="mt-5 grid gap-3 border-t-2 border-zinc-800 pt-4 text-xs text-gray-300 sm:grid-cols-2">
          <p><span className="font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">ISSUED BY</span><br />{certification.issuer}</p>
          <p><span className="font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">DATE</span><br />{certification.date}</p>
          {certification.programme && <p><span className="font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">PROGRAMME</span><br />{certification.programme}</p>}
          {certification.location && <p><span className="font-['Fira_Code'] text-[10px] font-bold uppercase text-gray-500">LOCATION</span><br />{certification.location}</p>}
        </div>
      </div>
    </div>
  );
};

export default CertificatePreviewModal;
