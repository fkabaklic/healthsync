// HealthSync — FAQ accordion
// Each .faq-cont has a .faq-text trigger (a real <button>) and a .faq-answer panel.
// Uses class/relative lookups instead of IDs, so duplicate-ID problems are gone
// and every item works independently.

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');

      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const items = document.querySelectorAll('.faq-cont');

  items.forEach((item) => {
    const trigger = item.querySelector('.faq-text');
    const panel = item.querySelector('.faq-answer');
    if (!trigger || !panel) return;

    trigger.setAttribute('aria-expanded', 'false');

    const toggle = () => {
      const willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    };

    trigger.addEventListener('click', toggle);
  });
});
