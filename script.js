const hero = document.querySelector('.hero-bg');

window.addEventListener('scroll', () => {
  const y = Math.min(window.scrollY, window.innerHeight);
  if (hero) hero.style.transform = `scale(1.06) translateY(${y * 0.045}px)`;
});

const revealItems = document.querySelectorAll('.section-pad, .story-card, .timeline div, .feature-image, .feature-info, .about-image, .about-copy, .yt-card');

revealItems.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach(el => observer.observe(el));
