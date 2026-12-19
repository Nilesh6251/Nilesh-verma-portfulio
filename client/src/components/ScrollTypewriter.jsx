import { useEffect, useRef, useState } from 'react';

const ScrollTypewriter = ({ text, as: Tag = 'span', speed = 24, delay = 0, className = '', cursor = true }) => {
  const ref = useRef(null);
  const timer = useRef(null);
  const [started, setStarted] = useState(false);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [count, setCount] = useState(() => reduced ? text.length : 0);

  useEffect(() => {
    if (!ref.current || started) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setStarted(true);
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return undefined;
    if (reduced) return undefined;
    let index = 0;
    const run = () => {
      index += 1;
      setCount(index);
      if (index < text.length) timer.current = window.setTimeout(run, speed);
    };
    timer.current = window.setTimeout(run, delay);
    return () => window.clearTimeout(timer.current);
  }, [started, text, speed, delay, reduced]);

  const complete = count >= text.length;
  const layoutClass = Tag === 'span' ? 'scroll-typewriter-inline' : 'scroll-typewriter-block';
  return <Tag ref={ref} className={`${className} scroll-typewriter ${layoutClass}`} aria-label={text}>
    <span className="typewriter-layer typewriter-reserve" aria-hidden="true">{text}</span>
    <span className="typewriter-layer typewriter-output" aria-hidden="true">{started ? text.slice(0, count) : ''}{started && cursor && !complete && <span className="typewriter-cursor">▌</span>}</span>
    <span className="sr-only">{text}</span>
  </Tag>;
};

export default ScrollTypewriter;
