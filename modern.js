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

  // Contact et secteur géographique fournis par le propriétaire du site.
  const phone = '+33610029937';
  const phoneLabel = '06 10 02 99 37';
  const locationLabel = 'Vallet 20 — La Haute Charrouillere';
  const mapQuery = encodeURIComponent('Vallet 20 La Haute Charrouillere');

  document.querySelectorAll('.hero-phone').forEach((link) => {
    link.href = `tel:${phone}`;
    link.textContent = phoneLabel;
    link.setAttribute('aria-label', `Appeler Evan Ouairy au ${phoneLabel}`);
  });

  const contactActions = document.querySelector('.contact-actions');
  if (contactActions) {
    contactActions.replaceChildren();
    const callLink = document.createElement('a');
    callLink.className = 'call-button';
    callLink.href = `tel:${phone}`;
    callLink.textContent = `Appeler Evan Ouairy : ${phoneLabel}`;
    contactActions.append(callLink);
  }

  const address = document.querySelector('.contact-address');
  if (address) address.textContent = locationLabel;
  const mapAreas = document.querySelector('.map-areas');
  if (mapAreas) mapAreas.textContent = locationLabel;
  const mapDescription = document.querySelector('.map-copy > p:not(.eyebrow):not(.map-areas)');
  if (mapDescription) mapDescription.textContent = `CEVA Paysage intervient dans le secteur de ${locationLabel}.`;
  const mapFrame = document.querySelector('.map-frame');
  if (mapFrame) mapFrame.src = `https://maps.google.com/maps?q=${mapQuery}&z=11&output=embed`;
  const mapLink = document.querySelector('.map-copy a[href*="google.com/maps"]');
  if (mapLink) mapLink.href = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  const contactIntro = document.querySelector('.contact-side > p');
  if (contactIntro) contactIntro.textContent = `Pour un devis ou une question, contactez Evan Ouairy au ${phoneLabel}.`;

  const structuredData = document.querySelector('script[type="application/ld+json"]');
  if (structuredData) {
    try {
      const business = JSON.parse(structuredData.textContent);
      business.telephone = phone;
      business.address = {
        '@type': 'PostalAddress',
        streetAddress: 'La Haute Charrouillere',
        addressLocality: 'Vallet 20',
        addressCountry: 'FR'
      };
      business.areaServed = ['Vallet 20', 'La Haute Charrouillere'];
      structuredData.textContent = JSON.stringify(business);
    } catch (error) {
      console.warn('Impossible de mettre à jour les coordonnées structurées.', error);
    }
  }

  document.querySelectorAll('meta[name="description"], meta[property="og:description"]').forEach((meta) => {
    meta.content = 'CEVA Paysage, travaux de maçonnerie paysagère et aménagement extérieur à Vallet 20 — La Haute Charrouillere. Contact : Evan Ouairy, 06 10 02 99 37.';
  });
  const title = document.querySelector('title');
  if (title) title.textContent = 'CEVA Paysage | Vallet 20 — La Haute Charrouillere';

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
