// Portfolio interactions (vanilla ES6)
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// Theme toggle (remembered)
const themeBtn = $('#theme');
const syncThemeIcon = (t) => { themeBtn.textContent = t === 'dark' ? '☀' : '☾'; };
syncThemeIcon(root.dataset.theme || 'dark');
themeBtn.addEventListener('click', () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = t;
  syncThemeIcon(t);
  try { localStorage.setItem('theme', t); } catch (e) {}
});

// Certificate filter tabs
$$('.filter-tabs .tab').forEach((btn) => btn.addEventListener('click', () => {
  $$('.filter-tabs .tab').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  $$('#cert-grid .card').forEach((card) => card.classList.toggle('hidden', f !== 'all' && card.dataset.cat !== f));
}));

// Mobile menu
const menu = $('#menu'), burger = $('#burger');
const setMenu = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => setMenu(false));
addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

// Scroll progress and active nav link
const onScroll = () => {
  const max = root.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  let current = '';
  $$('main section').forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
  $$('nav a').forEach((a) => a.classList.toggle('active', a.hash === '#' + current));
  if (!calm) $('#particles').style.transform = `translateY(${Math.min(scrollY, innerHeight) * 0.25}px)`; // parallax
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Count-up numbers
const count = (el) => {
  const end = +el.dataset.count, start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / 1000, 1);
    el.textContent = Math.round(end * p);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

// Reveal on scroll
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  if (!calm) e.target.querySelectorAll('[data-count]').forEach(count);
  io.unobserve(e.target);
}), { threshold: 0.1 });
$$('.reveal').forEach((el) => io.observe(el));

if (!calm) {
  // Name scramble
  const name = $('#name'), text = name.textContent, chars = 'ABCDEFGHJKLMNPRSTUVXYZ#%&';
  let frame = 0;
  setTimeout(() => {
    const timer = setInterval(() => {
      name.textContent = [...text].map((c, i) => (c === ' ' || i < frame / 3 ? c : chars[Math.floor(Math.random() * chars.length)])).join('');
      if (++frame > text.length * 3) clearInterval(timer);
    }, 30);
  }, 900);

  // Typing role line
  const roles = ['BTech CSE student', 'web developer in the making', 'public speaker and anchor'];
  const role = $('#role');
  let r = 0, n = roles[0].length, dir = -1;
  const type = () => {
    n += dir;
    role.textContent = roles[r].slice(0, n);
    let wait = dir > 0 ? 80 : 40;
    if (n === 0) { dir = 1; r = (r + 1) % roles.length; }
    else if (dir > 0 && n === roles[r].length) { dir = -1; wait = 1800; }
    setTimeout(type, wait);
  };
  setTimeout(type, 2500);

  // Particle network (paused when the hero is off screen)
  const cv = $('#particles'), ctx = cv.getContext('2d');
  let w, h, pts, visible = true;
  const size = () => {
    w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight;
    pts = Array.from({ length: Math.min(70, Math.floor(w / 16)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: Math.random() * 0.4 - 0.2, vy: Math.random() * 0.4 - 0.2 }));
  };
  size();
  addEventListener('resize', size);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe($('#home'));
  const draw = () => {
    requestAnimationFrame(draw);
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    pts.forEach((p, i) => {
      p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
      ctx.fillStyle = '#22d3ee'; ctx.fillRect(p.x, p.y, 2, 2);
      pts.slice(i + 1).forEach((q) => {
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) { ctx.strokeStyle = `rgba(99,102,241,${0.35 * (1 - d / 120)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      });
    });
  };
  draw();

  if (fine) {
    // Cursor with trailing glow (mouse devices only)
    let x = -100, y = -100, gx = x, gy = y;
    addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; root.classList.add('pointer'); });
    const follow = () => {
      gx += (x - gx) * 0.15; gy += (y - gy) * 0.15;
      $('#dot').style.transform = `translate(${x}px,${y}px)`;
      $('#glow').style.transform = `translate(${gx}px,${gy}px)`;
      requestAnimationFrame(follow);
    };
    follow();
    // Magnetic buttons and 3D tilt
    const hover = (sel, fn) => $$(sel).forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const b = el.getBoundingClientRect();
        el.style.transform = fn((e.clientX - b.left) / b.width - 0.5, (e.clientY - b.top) / b.height - 0.5);
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
    hover('.magnetic', (a, b) => `translate(${a * 12}px,${b * 10}px)`);
    hover('.tilt', (a, b) => `perspective(900px) rotateY(${a * 6}deg) rotateX(${-b * 6}deg) translateY(-4px)`);
  }
}
