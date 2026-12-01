document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const tabs = [...document.querySelectorAll('.practice-tab')];
  const cards = [...document.querySelectorAll('.practice-card')];
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    const filter = tab.dataset.filter;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
    cards.forEach((card) => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
  }));

  const story = document.querySelector('#notre-histoire');
  if (story) {
    story.innerHTML = `
      <p class="eyebrow"><span class="eyebrow-dot"></span> Notre histoire</p>
      <h2>Derrière Cevapaysage</h2>
      <p>Dans Cevapaysage se trouve une passion pour le paysage, la nature et l’aménagement extérieur.</p>
      <p>Animés par l’envie de créer, de construire et de transformer les espaces, nous avons développé un savoir-faire dans les domaines du paysage, de la maçonnerie et du terrassement.</p>
      <p>Au fil des projets, notre ambition reste la même : proposer un travail de qualité, soigné et durable, tout en étant à l’écoute des envies de chaque client.</p>
      <p>Aujourd’hui, Cevapaysage met son savoir-faire et son engagement au service de vos projets pour donner vie à des extérieurs qui vous ressemblent.</p>
      <p class="story-signature"><strong>Cevapaysage, la passion du travail bien fait et le respect de la nature.</strong></p>
      <a class="text-link" href="#contact">Parlons de votre projet <span>↗</span></a>`;
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
});
