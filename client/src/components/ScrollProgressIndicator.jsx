import { useEffect, useRef } from 'react';

const ScrollProgressIndicator = ({ label = 'ON THIS PAGE', labelClassName = '', trackClassName = '' }) => {
  const valueRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    let frameId = 0;
    let lastValue = -1;
    const update = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
        const rounded = Math.round(progress);
        if (rounded !== lastValue && valueRef.current) {
          lastValue = rounded;
          valueRef.current.textContent = `${rounded}%`;
        }
        if (barRef.current) barRef.current.style.transform = `scaleX(${progress / 100})`;
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <div>
    <div className="flex items-center justify-between gap-3 border-b-2 border-zinc-800 pb-3">
      <span className={`font-['Fira_Code'] text-[10px] font-bold uppercase tracking-widest ${labelClassName}`}>{label}</span>
      <span ref={valueRef} className="font-['Fira_Code'] text-[10px] text-gray-500">0%</span>
    </div>
    <span className={`fasal-progress-track mt-3 block ${trackClassName}`}><span ref={barRef} className="fasal-progress-fill" /></span>
  </div>;
};

export default ScrollProgressIndicator;
