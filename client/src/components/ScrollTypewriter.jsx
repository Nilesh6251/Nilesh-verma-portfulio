import { useEffect, useRef, useState } from 'react';
import { observeViewport } from '../utils/viewportObserver';

const getTypingDelay = (text, speed) => {
  const requested = Number.isFinite(Number(speed)) ? Number(speed) : 24;
  const accelerated = Math.round(requested * 0.5);
  const isLongParagraph = text.length > 120;
  return isLongParagraph
    ? Math.max(5, Math.min(12, accelerated))
    : Math.max(15, Math.min(20, accelerated));
};

const getRevealDelay = (delay) => Math.max(0, Math.round(Number(delay || 0) * 0.5));
const activeTypewriters = new Set();
let typewriterFrame = 0;
let visibilityListenerAdded = false;

const renderTypewriters = (now) => {
  typewriterFrame = 0;
  if (document.hidden) return;

  for (const task of activeTypewriters) {
    if (now < task.nextAt) continue;
    const elapsedSteps = Math.max(1, Math.floor((now - task.nextAt) / task.interval) + 1);
    task.index = Math.min(task.text.length, task.index + Math.min(elapsedSteps, 12));
    task.output.textContent = task.text.slice(0, task.index);

    if (task.index >= task.text.length) {
      task.cursor?.classList.remove('is-active');
      activeTypewriters.delete(task);
      task.onComplete?.();
    } else {
      task.nextAt += Math.min(elapsedSteps, 12) * task.interval;
    }
  }

  if (activeTypewriters.size > 0) typewriterFrame = window.requestAnimationFrame(renderTypewriters);
};

const scheduleTypewriters = () => {
  if (typewriterFrame || document.hidden || activeTypewriters.size === 0) return;
  typewriterFrame = window.requestAnimationFrame(renderTypewriters);
};

const handleVisibilityChange = () => {
  if (document.hidden) {
    if (typewriterFrame) window.cancelAnimationFrame(typewriterFrame);
    typewriterFrame = 0;
    return;
  }

  const now = performance.now();
  activeTypewriters.forEach((task) => { task.nextAt = now + task.interval; });
  scheduleTypewriters();
};

const addTypewriter = (output, cursor, text, interval, delay, onComplete) => {
  output.textContent = '';
  cursor?.classList.add('is-active');
  const task = { output, cursor, text, interval, index: 0, nextAt: performance.now() + delay, onComplete };
  activeTypewriters.add(task);
  if (!visibilityListenerAdded) {
    document.addEventListener('visibilitychange', handleVisibilityChange);
    visibilityListenerAdded = true;
  }
  scheduleTypewriters();
  return () => {
    activeTypewriters.delete(task);
    if (activeTypewriters.size === 0 && typewriterFrame) {
      window.cancelAnimationFrame(typewriterFrame);
      typewriterFrame = 0;
    }
  };
};

const ScrollTypewriter = ({ text, as: Tag = 'span', speed = 24, delay = 0, className = '', cursor = true }) => {
  const ref = useRef(null);
  const outputRef = useRef(null);
  const cursorRef = useRef(null);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [started, setStarted] = useState(reduced);
  const [isTyping, setIsTyping] = useState(false);
  const typingDelay = getTypingDelay(text, speed);
  const revealDelay = getRevealDelay(delay);

  useEffect(() => {
    if (started || reduced) return undefined;
    return observeViewport(ref.current, (inViewport) => {
      if (inViewport) {
        setStarted(true);
        if (cursor && revealDelay === 0) setIsTyping(true);
      }
    }, { once: true });
  }, [started, reduced, cursor, revealDelay]);

  useEffect(() => {
    if (!started || reduced || !outputRef.current) return undefined;
    let cleanupTypewriter;
    let startFrame = 0;
    let delayTimer = 0;
    const start = () => {
      if (cursor && revealDelay > 0) setIsTyping(true);
      startFrame = window.requestAnimationFrame(() => {
      if (!outputRef.current) return;
      cleanupTypewriter = addTypewriter(outputRef.current, cursorRef.current, text, typingDelay, 0, () => {
        if (cursor) setIsTyping(false);
      });
      });
    };
    if (cursor && revealDelay > 0) delayTimer = window.setTimeout(start, revealDelay);
    else if (cursor) start();
    else {
      startFrame = window.requestAnimationFrame(() => {
        cleanupTypewriter = addTypewriter(outputRef.current, null, text, typingDelay, revealDelay, undefined);
      });
    }
    return () => {
      if (delayTimer) window.clearTimeout(delayTimer);
      if (startFrame) window.cancelAnimationFrame(startFrame);
      cleanupTypewriter?.();
    };
  }, [started, reduced, text, typingDelay, revealDelay, cursor]);

  const layoutClass = Tag === 'span' ? 'scroll-typewriter-inline' : 'scroll-typewriter-block';
  return <Tag ref={ref} className={`${className} scroll-typewriter ${layoutClass}`} aria-label={text}>
    <span className="typewriter-layer typewriter-reserve" aria-hidden="true">{text}</span>
    <span className="typewriter-layer typewriter-output" aria-hidden="true">
      <span ref={outputRef}>{reduced ? text : ''}</span>
      {cursor && isTyping && <span ref={cursorRef} className="typewriter-cursor is-active" aria-hidden="true">▌</span>}
    </span>
    <span className="sr-only">{text}</span>
  </Tag>;
};

export default ScrollTypewriter;
