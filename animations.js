const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, observerOptions);

const animateEls = '.card, .why-card, .industry-card, .journey-item, .team-card, .service-card, .value-card, .testimonial-card, .approach-card, .different-card, .process-card, .portfolio-card, .pricing-card, .blog-card';
document.querySelectorAll(animateEls).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

const style = document.createElement('style');
style.textContent = `
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);

document.querySelectorAll('.grid > *, .services-grid > *, .journey-grid > *, .team-grid > *, .industry-grid > *, .values-grid > *, .testimonials-grid > *, .why-grid > *, .different-grid > *, .approach-grid > *, .portfolio-grid > *, .pricing-grid > *, .blog-grid > *').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.1}s`;
});
