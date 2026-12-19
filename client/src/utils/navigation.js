export const navigateToContact = (event) => {
  event?.preventDefault();

  const isHomepage = window.location.pathname === '/' || window.location.pathname === '';
  if (!isHomepage) {
    window.location.assign('/#contact');
    return;
  }

  const contactSection = document.getElementById('contact');
  if (!contactSection) {
    window.location.assign('/#contact');
    return;
  }

  window.history.pushState({}, '', '/#contact');
  contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
