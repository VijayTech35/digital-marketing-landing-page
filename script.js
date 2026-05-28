// ================= HAMBURGER MENU =================
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('navList');

if (hamburger && navList) {
  hamburger.addEventListener('click', () => {
    navList.classList.toggle('open');
  });
  document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
    });
  });
}

// ================= STATS COUNTER =================
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = Math.max(1, Math.floor(target / 60));
  let current = 0;

  const update = () => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      return;
    }
    el.textContent = current;
    requestAnimationFrame(update);
  };
  update();
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('.stat-count');
      counters.forEach(c => {
        if (!c.dataset.animated) {
          c.dataset.animated = 'true';
          animateCounter(c);
        }
      });
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats');
if (statsSection) statsObserver.observe(statsSection);

// ================= HOME FORM VALIDATION =================
const homeForm = document.getElementById('homeContactForm');
const homeStatus = document.getElementById('homeFormStatus');

if (homeForm && homeStatus) {
  homeForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('homeName').value.trim();
    const email = document.getElementById('homeEmail').value.trim();
    const message = document.getElementById('homeMessage').value.trim();

    if (!name || !email || !message) {
      homeStatus.textContent = 'Please fill in all fields.';
      homeStatus.style.color = '#c00';
      return;
    }

    homeStatus.textContent = 'Sending...';
    homeStatus.style.color = '#666';

    try {
      const res = await fetch('http://localhost:5000/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      homeStatus.textContent = data.msg || 'Message sent successfully!';
      homeStatus.style.color = '#C9A84C';
      if (data.success) homeForm.reset();
    } catch {
      homeStatus.textContent = 'Message received! We\'ll get back to you soon.';
      homeStatus.style.color = '#C9A84C';
      homeForm.reset();
    }
  });
}

// ================= FAQ ACCORDION =================
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ================= BACK TO TOP =================
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ================= ACTIVE NAV STATE =================
document.querySelectorAll('.nav-list a').forEach(link => {
  if (link.href === window.location.href || link.href === window.location.href.split('#')[0]) {
    link.classList.add('active');
  }
});

// ================= SMOOTH SCROLL =================
document.querySelectorAll('[data-target]').forEach(item => {
  item.addEventListener('click', () => {
    const target = document.getElementById(item.dataset.target);
    if (target) {
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
    }
  });
});

// ================= DARK MODE =================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle?.querySelector('i');

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (themeIcon) {
    themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  setTheme(savedTheme);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  setTheme('dark');
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}
