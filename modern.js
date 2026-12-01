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

  // Présentation de l'histoire de l'entreprise, sans inventer de date de création.
  const intro = document.querySelector('.intro');
  if (intro && !document.querySelector('#notre-histoire')) {
    const story = document.createElement('section');
    story.id = 'notre-histoire';
    story.className = 'company-story section-pad reveal';
    story.setAttribute('aria-labelledby', 'company-story-title');
    story.innerHTML = `
      <div class="company-story-inner">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Notre histoire</p>
        <h2 id="company-story-title">Une entreprise née<br>de la passion du <em>paysage.</em></h2>
        <p class="company-story-lead">Cevapaysage est née de l’envie de mettre le savoir-faire et le goût du travail bien fait au service des espaces extérieurs.</p>
        <p>Au fil des projets, l’entreprise accompagne ses clients de la maçonnerie au terrassement, jusqu’à la création et à l’entretien des jardins. Chaque réalisation est pensée avec soin, dans le respect des envies, du lieu et de son environnement.</p>
        <p>Notre ambition : créer des aménagements durables et accueillants, où il fait bon vivre.</p>
        <a class="text-link" href="#contact">Construisons votre projet ensemble <span>↗</span></a>
      </div>`;
    intro.insertAdjacentElement('afterend', story);

    const style = document.createElement('style');
    style.textContent = `
      .company-story{padding-top:88px;padding-bottom:92px;background:#fffefa}
      .company-story-inner{max-width:800px;margin:0 auto}
      .company-story h2{margin:18px 0 22px;color:var(--forest,#263D30);font:800 clamp(38px,5vw,60px)/1.08 var(--font-display,Manrope,sans-serif);letter-spacing:-.045em}
      .company-story h2 em{color:var(--sage,#66765A)}
      .company-story p:not(.eyebrow){max-width:720px;color:#5d685e;line-height:1.85}
      .company-story .company-story-lead{font-size:19px;color:var(--forest,#263D30)!important;font-weight:600}
      @media(max-width:620px){.company-story{padding:68px 7%}.company-story h2{font-size:40px}}
    `;
    document.head.append(style);
    const storyLink = document.createElement('a');
    storyLink.href = '#notre-histoire';
    storyLink.textContent = 'Notre histoire';
    const contactLink = nav?.querySelector('.nav-cta');
    if (contactLink) nav.insertBefore(storyLink, contactLink);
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
  if (title) title.textContent = 'CEVA Paysage | Vallet';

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
