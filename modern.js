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

    if (!nav.querySelector('a[href="#equipe"]')) {
      const teamLink = document.createElement('a');
      teamLink.href = '#equipe';
      teamLink.textContent = 'Équipe';
      nav.insertBefore(teamLink, nav.querySelector('.nav-cta'));
    }

    if (!nav.querySelector('a[href="#evan-ouairy"]')) {
      const evanLink = document.createElement('a');
      evanLink.href = '#evan-ouairy';
      evanLink.textContent = 'Evan Ouairy';
      nav.insertBefore(evanLink, nav.querySelector('.nav-cta'));
    }
  }

  const hero = document.querySelector('.hero');
  if (hero) {
    if (!document.querySelector('#equipe')) {
      hero.insertAdjacentHTML('afterend', `
      <section class="intro section-pad reveal" id="equipe">
        <div class="intro-label"><span class="eyebrow">Notre équipe</span><span class="intro-line"></span></div>
        <div class="intro-text">
          <h2>Une équipe à vos côtés.</h2>
          <p><strong>10 paysagistes confirmés</strong>, dont <strong>6 maçons</strong>, assurent nos chantiers avec savoir-faire et exigence.</p>
          <p><strong>4 apprenties</strong> complètent l’équipe, dont <strong>2 en paysage</strong>.</p>
          <a class="text-link" href="#contact">Rencontrer l’équipe <span>↗</span></a>
        </div>
      </section>`);
    }

    if (!document.querySelector('#evan-ouairy')) {
      const teamSection = document.querySelector('#equipe');
      teamSection.insertAdjacentHTML('afterend', `
      <section class="intro section-pad reveal" id="evan-ouairy">
        <div class="intro-label"><span class="eyebrow">À propos</span><span class="intro-line"></span></div>
        <div class="intro-text">
          <h2>Evan Ouairy</h2>
          <p>Je suis le PDG et le créateur de l’entreprise CEVA Paysage. Passionné par le paysage, j’ai fondé l’entreprise en 2017 pour mettre cette passion au service de vos projets.</p>
          <a class="text-link" href="#contact">Prendre contact <span>↗</span></a>
        </div>
      </section>`);
    }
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

  const phone = '06 10 02 99 37';
  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.href = 'tel:+33610029937';
    link.textContent = `${phone} — Evan Ouairy, PDG`;
  });

  const address = '20 La Haute Charrouille, 44330 Vallet';
  const mapSection = document.querySelector('.map-section');
  if (mapSection) {
    const description = mapSection.querySelector('.map-copy > p:not(.eyebrow):not(.map-areas)');
    if (description) description.textContent = `Siège social : ${address}.`;
    const areas = mapSection.querySelector('.map-areas');
    if (areas) areas.textContent = address;
    const query = encodeURIComponent(`${address}, France`);
    const mapLink = mapSection.querySelector('.text-link');
    if (mapLink) mapLink.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
    const mapFrame = mapSection.querySelector('iframe');
    if (mapFrame) {
      mapFrame.src = `https://maps.google.com/maps?q=${query}&output=embed`;
      mapFrame.title = `Carte du siège social de CEVA Paysage à ${address}`;
    }
  }

  const structuredData = document.querySelector('script[type="application/ld+json"]');
  if (structuredData) {
    try {
      const business = JSON.parse(structuredData.textContent);
      business.telephone = '+33 6 10 02 99 37';
      business.address = {
        '@type': 'PostalAddress',
        streetAddress: '20 La Haute Charrouille',
        postalCode: '44330',
        addressLocality: 'Vallet',
        addressCountry: 'FR'
      };
      structuredData.textContent = JSON.stringify(business);
    } catch (error) {
      console.error('Les données structurées de contact n’ont pas pu être actualisées.', error);
    }
  }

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
