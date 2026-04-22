// ===== READING PROGRESS BAR =====
const progressBar = document.getElementById('progress-bar');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / total * 100) + '%';
  document.getElementById('back-to-top').classList.toggle('visible', scrolled > 400);
  updateActiveNav();
});

// ===== BACK TO TOP =====
document.getElementById('back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== DARK MODE TOGGLE =====
const toggle = document.getElementById('theme-toggle');
const saved = localStorage.getItem('intore-theme') || 'light';
document.documentElement.setAttribute('data-theme', saved);
toggle.innerHTML = saved === 'dark' ? '☀️ Light' : '🌙 Dark';

toggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('intore-theme', next);
  toggle.innerHTML = next === 'dark' ? '☀️ Light' : '🌙 Dark';
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.card, .featured-grid, .pick-grid, .stat-item, .g-item, .contact-grid')
  .forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== FORMS =====
function handleSubscribe(e) {
  e.preventDefault(); e.target.reset();
  showToast('🎉 You\'re subscribed! Welcome to INTORE.');
}
function handleContact(e) {
  e.preventDefault(); e.target.reset();
  showToast('✅ Message sent! We\'ll get back to you soon.');
}

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, suffix) {
  let count = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count.toLocaleString() + suffix;
    if (count >= target) clearInterval(timer);
  }, 25);
}
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target, parseInt(e.target.dataset.count), e.target.dataset.suffix || '');
      statsObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => statsObserver.observe(el));

// ===== ARTICLE FILTER TABS =====
let activeFilter = 'all';

function setFilter(btn, filter) {
  activeFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filterArticles();
}

function filterArticles() {
  const query = document.getElementById('article-search').value.toLowerCase().trim();
  const cards = document.querySelectorAll('.articles-grid .card');
  let visible = 0;

  cards.forEach(card => {
    const cat = card.dataset.category || '';
    const title = card.dataset.title || '';
    const matchFilter = activeFilter === 'all' || cat === activeFilter;
    const matchSearch = title.toLowerCase().includes(query);
    const show = matchFilter && matchSearch;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  document.getElementById('no-results').style.display = visible === 0 ? 'block' : 'none';
}

// ===== LIGHTBOX =====
function openLightbox(name, role, colorClass) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lb-img');
  document.getElementById('lb-name').textContent = name;
  document.getElementById('lb-role').textContent = role;
  img.className = 'lightbox-img img-placeholder ' + colorClass;
  img.innerHTML = '<span>👤</span>';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// ===== COOKIE BANNER =====
const cookieBanner = document.getElementById('cookie-banner');
if (!localStorage.getItem('intore-cookie')) {
  setTimeout(() => cookieBanner.classList.add('visible'), 1200);
}
function acceptCookie() {
  localStorage.setItem('intore-cookie', 'accepted');
  cookieBanner.classList.remove('visible');
  showToast('🍪 Preferences saved. Thanks!');
}
function dismissCookie() {
  localStorage.setItem('intore-cookie', 'declined');
  cookieBanner.classList.remove('visible');
}

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id], div[id="cover"]');
function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  document.querySelectorAll('#main-nav a').forEach(a => {
    a.classList.toggle('nav-active', a.dataset.section === current);
  });
}

// ===== PARALLAX HERO =====
const heroOverlay = document.getElementById('hero-overlay');
document.querySelector('.hero')?.addEventListener('mousemove', e => {
  const { clientX, clientY, currentTarget } = e;
  const { offsetWidth: w, offsetHeight: h } = currentTarget;
  const x = ((clientX / w) - 0.5) * 18;
  const y = ((clientY / h) - 0.5) * 18;
  heroOverlay.style.transform = `translate(${x}px, ${y}px)`;
});
document.querySelector('.hero')?.addEventListener('mouseleave', () => {
  heroOverlay.style.transform = 'translate(0,0)';
});
