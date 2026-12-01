document.addEventListener('DOMContentLoaded', () => {
  const evanSection = document.querySelector('#evan-ouairy');
  if (evanSection) {
    const text = evanSection.querySelector('.intro-text');
    if (text) {
      text.insertAdjacentHTML('afterend', `
        <div class="evans-gallery reveal" aria-label="Photos de plantes et d’aménagement paysager">
          <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=85" alt="Plantes vertes dans un jardin paysager" loading="lazy">
          <img src="https://images.unsplash.com/photo-1498654200322-e0b9be6c220b?auto=format&fit=crop&w=700&q=85" alt="Fleurs dans un jardin ornemental" loading="lazy">
          <img src="https://images.unsplash.com/photo-1444392061780-6d46a0c31394?auto=format&fit=crop&w=700&q=85" alt="Variété de plantes en pots" loading="lazy">
        </div>`);
      evanSection.classList.add('evans-grid');
    }
  }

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
  }
});
