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

  const intro = document.querySelector('.intro');

  if (intro && !document.querySelector('#evan-ouairy')) {
    const profile = document.createElement('section');
    profile.id = 'evan-ouairy';
    profile.className = 'evan-profile section-pad reveal';
    profile.setAttribute('aria-labelledby', 'evan-profile-title');
    profile.innerHTML = `
      <div class="evan-profile-inner">
        <div class="evan-profile-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> À propos de moi</p>
          <h2 id="evan-profile-title">Evan <em>Ouairy</em></h2>
          <p class="evan-profile-lead">Actuellement étudiant en première année de Bac Pro au Lycée Briacé, je découvre chaque jour les métiers du paysage et du bâtiment.</p>
          <p>Cette formation me permet d’apprendre les techniques essentielles de l’aménagement extérieur : travailler la terre, préparer les chantiers, réaliser des ouvrages et prendre soin des espaces naturels.</p>
          <p>Passionné par les jardins, la nature et le travail manuel, je souhaite mettre mes connaissances au service de Cevapaysage et participer à la création d’espaces extérieurs esthétiques, pratiques et durables.</p>
          <p>À travers chaque projet, j’apprends à allier précision, créativité, écoute et respect de l’environnement.</p>
          <a class="text-link" href="#contact">Discuter d’un projet <span>↗</span></a>
        </div>
        <div class="evan-profile-details" aria-label="Informations sur Evan Ouairy">
          <article><span>01</span><h3>Ma formation</h3><p>Première année de Bac Pro au Lycée Briacé.</p></article>
          <article><span>02</span><h3>Mes métiers</h3><p>Paysage, maçonnerie paysagère, terrassement et aménagement extérieur.</p></article>
          <article><span>03</span><h3>Ma motivation</h3><p>Apprendre, progresser et donner vie à des espaces qui vous ressemblent.</p></article>
        </div>
      </div>`;

    const contactSection = document.querySelector('#contact');
    if (contactSection) contactSection.before(profile);
    else document.querySelector('main')?.append(profile);

    const style = document.createElement('style');
    style.textContent = `
      .evan-profile{padding-top:100px;padding-bottom:100px;background:var(--sand,#E9E1D2)}
      .evan-profile-inner{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(280px,.75fr);gap:70px;align-items:start}
      .evan-profile h2{margin:14px 0 20px;color:var(--forest,#263D30);font:800 clamp(42px,5vw,64px)/1.05 var(--font-display,Manrope,sans-serif);letter-spacing:-.045em}
      .evan-profile h2 em{color:var(--sage,#66765A)}
      .evan-profile-copy>p:not(.eyebrow){max-width:700px;color:#52604f;line-height:1.82}
      .evan-profile-copy .evan-profile-lead{font-size:19px;font-weight:600;color:var(--forest,#263D30)!important}
      .evan-profile-details{display:grid;gap:12px}
      .evan-profile-details article{padding:22px 24px;background:rgba(248,246,240,.86);border-radius:5px}
      .evan-profile-details article>span{color:var(--sage,#66765A);font-size:12px;font-weight:800}
      .evan-profile-details h3{margin:7px 0 6px;font-size:18px;color:var(--forest,#263D30)}
      .evan-profile-details p{margin:0;color:#626b60;line-height:1.6}
      @media(max-width:850px){.evan-profile-inner{grid-template-columns:1fr;gap:38px}}
      @media(max-width:620px){.evan-profile{padding:70px 7%}.evan-profile h2{font-size:43px}}
    `;
    document.head.append(style);

    const profileLink = document.createElement('a');
    profileLink.href = '#evan-ouairy';
    profileLink.textContent = 'Evan Ouairy';
    if (nav) {
      const storyLink = [...nav.querySelectorAll('a')].find((link) => link.getAttribute('href') === '#notre-histoire');
      if (storyLink) storyLink.insertAdjacentElement('afterend', profileLink);
      else nav.insertBefore(profileLink, nav.querySelector('.nav-cta'));
    }
  }

  const phone = '+33610029937';
  const phoneLabel = '06 10 02 99 37';
  const locationLabel = 'Vallet';
  const mapQuery = encodeURIComponent('Vallet, France');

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

  document.querySelectorAll('meta[name="description"], meta[property="og:description"]').forEach((meta) => {
    meta.content = 'CEVA Paysage, maçonnerie paysagère et aménagement extérieur à Vallet. Contact : Evan Ouairy, 06 10 02 99 37.';
  });
  const title = document.querySelector('title');
  if (title) title.textContent = 'CEVA Paysage | Evan Ouairy';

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
