import { useEffect, useRef, useState } from 'react';
import { observeViewport } from '../utils/viewportObserver';

const ScrollReveal = ({ children, className = '', delay = 0, style = {}, id }) => {
  const ref = useRef(null);
  const [visibility, setVisibility] = useState({ entered: false, inViewport: false });

  useEffect(() => {
    return observeViewport(ref.current, (inViewport) => {
      setVisibility((current) => current.entered === (current.entered || inViewport) && current.inViewport === inViewport
        ? current
        : { entered: current.entered || inViewport, inViewport });
    });
  }, []);

  return <div ref={ref} id={id} className={`scroll-reveal ${visibility.entered ? 'is-visible' : ''} ${visibility.inViewport ? 'is-in-viewport' : ''} ${className}`} style={{ '--reveal-delay': `${delay}ms`, ...style }}>{children}</div>;
};

export default ScrollReveal;
