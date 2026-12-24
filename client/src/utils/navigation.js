const isHomepage = () => window.location.pathname === '/' || window.location.pathname === '';

const scrollToSection = (section) => {
  const navigation = document.querySelector('nav');
  const offset = (navigation?.getBoundingClientRect().height || 0) + 8;
  const top = Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset);
  window.scrollTo({ top, behavior: 'smooth' });
};

export const navigateToSection = (event, sectionId) => {
  event?.preventDefault();

  const hash = `#${sectionId}`;
  const section = document.getElementById(sectionId);
  if (section) {
    const nextUrl = `${window.location.pathname}${hash}`;
    if (window.location.hash !== hash) window.history.pushState({}, '', nextUrl);
    scrollToSection(section);
    return;
  }

  if (isHomepage()) {
    window.location.assign(`/${hash}`);
    return;
  }

  // The destination section is on the homepage. App.jsx resolves this hash
  // only after the homepage has rendered, so the scroll target is reliable.
  window.location.assign(`/${hash}`);
};

export const navigateToContact = (event) => navigateToSection(event, 'contact');
