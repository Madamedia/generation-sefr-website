document.documentElement.classList.add('js');

// Mobile nav
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
if (toggle && links) {
  const setMenu = (open) => {
    links.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
  };
  toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
}

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Hero showreel: fades in only if assets/showreel.mp4 exists
document.querySelectorAll('.hero-video').forEach(v => {
  v.addEventListener('loadeddata', () => v.classList.add('ready'));
});

// Work filters
const filters = document.querySelectorAll('.filters button');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === btn));
  const f = btn.dataset.filter;
  document.querySelectorAll('[data-cat]').forEach(c => { c.hidden = f !== 'all' && c.dataset.cat !== f; });
}));

// Contact form: opens the visitor's mail app with the brief filled in.
// To use a form backend instead (Formspree, Netlify Forms…), set the form's
// action/method in contact.html and delete this block.
const form = document.getElementById('briefForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const body = [
      'Name: ' + d.get('name'),
      'Company / Brand: ' + d.get('brand'),
      'Email: ' + d.get('email'),
      'Looking for: ' + d.get('service'),
      '',
      d.get('goals')
    ].join('\n');
    const subject = 'New brief — ' + (d.get('brand') || d.get('name') || 'Website');
    window.location.href = 'mailto:hello@generationsefr.ae?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    document.getElementById('formNote').textContent = 'Your email app should open with the brief ready to send.';
  });
}
