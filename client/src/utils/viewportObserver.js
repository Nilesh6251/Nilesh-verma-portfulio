const subscribers = new Map();
let sharedObserver = null;

const getObserver = () => {
  if (sharedObserver || typeof IntersectionObserver === 'undefined') return sharedObserver;
  sharedObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const targetSubscribers = subscribers.get(entry.target);
      if (!targetSubscribers) continue;
      for (const subscription of [...targetSubscribers]) {
        if (subscription.once && !entry.isIntersecting) continue;
        subscription.callback(entry.isIntersecting, entry);
        if (subscription.once && entry.isIntersecting) targetSubscribers.delete(subscription);
      }
      if (targetSubscribers.size === 0) {
        subscribers.delete(entry.target);
        sharedObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.1 });
  return sharedObserver;
};

export const observeViewport = (element, callback, { once = false } = {}) => {
  if (!element) return () => {};
  const observer = getObserver();
  if (!observer) {
    callback(true, null);
    return () => {};
  }

  let targetSubscribers = subscribers.get(element);
  if (!targetSubscribers) {
    targetSubscribers = new Set();
    subscribers.set(element, targetSubscribers);
    observer.observe(element);
  }
  const subscription = { callback, once };
  targetSubscribers.add(subscription);

  return () => {
    targetSubscribers.delete(subscription);
    if (targetSubscribers.size === 0) {
      subscribers.delete(element);
      observer.unobserve(element);
    }
  };
};
