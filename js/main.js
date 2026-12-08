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

// Project Details Glassmorphic Modal
const PROJECTS_DATA = {
  yklearn: {
    badge: 'EdTech · AI + Physics',
    title: 'YK Learn Orbit: JEE Physics Space',
    live: 'https://yklearn-orbit.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/yk-learn-orbit',
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'Groq API', 'HTML5 Canvas'],
    about: 'A JEE Main + Advanced Physics learning workspace built to teach the reasoning behind every problem—highlighting given values, units, formulas, and step-by-step working rather than only the final answer.',
    features: [
      'Animated orbital intro screen with Skip Intro option',
      'Quick Solve desk accepting typed questions, Ctrl+V screenshot/text paste, and drag-and-drop PDF or image uploads (up to 10 MB)',
      'Hybrid Groq + Python pipeline: Groq extracts language, topic, given values with units, and target; Python routes to coded Physics chapter classes for deterministic solving',
      'Class 11 chapter workspace with quick Continue cards, example prompts (e.g. Projectile Motion), and Important Formula sheets (Class 12 marked Coming Soon)',
      'Interactive Canvas physics simulations with 0.25x–2x playback speed, Vectors & Graphs toggles, and parameter sliders',
      'Multi-language toggle (EN) and persistent dark/light theme switcher',
      'Responsive mobile bottom navigation bar and drawer menu'
    ]
  },
  selvi: {
    badge: 'AI Assistant',
    title: 'Selvi: AI Chat Assistant',
    live: 'https://selviai.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/SelviAi',
    tech: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'Groq API', 'Web Speech API'],
    about: 'A conversational AI web application featuring a cinematic Three.js 3D orb landing intro, authentication UI, and a floating pill composer built for fast everyday AI workflows.',
    features: [
      'Cinematic Three.js 3D orb landing animation with Skip Intro and tap-to-hear voice greeting',
      'Login / Sign Up tabs (compatible with browser password managers) and Google Sign-In integration',
      'Switchable Groq LLM models (GPT-OSS 120B / 20B) with live Current Model status card and memory-only API key handling',
      'Floating pill composer with New Chat, multi-line input, and one-click Prompt Polish',
      'File and screenshot attachments supporting .txt, .md, .py, .js, .ts, .jsx, .tsx, .html, .css, .json, .csv, and images',
      'Microphone voice input and spoken AI replies via browser Speech Synthesis API',
      'Slash command menu and Ctrl+K Command Palette (theme, model, voice, export, new chat)',
      'Slide-over Settings & Explore drawer plus Dark/Light theme toggle'
    ]
  },
  ams: {
    badge: 'EdTech · Web App',
    title: 'Attendance Management System',
    live: 'https://attendance-management-sytem-ams.netlify.app/',
    repo: 'https://github.com/yatharth-kaushik/Attendance-Management-System-Web-App',
    tech: ['HTML', 'CSS', 'Vanilla JS', 'LocalStorage'],
    about: 'An admin-authenticated Attendance Management System (AMS) with a multi-view sidebar workspace for managing students, subjects, daily attendance, and printable reports.',
    features: [
      'Admin login authentication gate with validation and logout support',
      'Collapsible responsive sidebar with Dashboard, Students, Mark Attendance, Attendance Records, and Student Records pages',
      'Live Dashboard summary cards showing Total Students, Total Subjects, and Today’s Attendance',
      'Full student create, read, update, and delete (CRUD) management',
      'Subject-wise daily attendance marking workflow',
      'Filterable attendance records and individual student history views',
      'One-click CSV export and printable student attendance reports'
    ]
  },
  bank: {
    badge: 'FinTech · Web App',
    title: 'MyBank: Banking System',
    live: 'https://banking-system-bs.netlify.app/',
    repo: 'https://github.com/yatharth-kaushik/Banking-System-Web-App',
    tech: ['HTML', 'CSS', 'Vanilla JS', 'LocalStorage'],
    about: 'A glassmorphic digital banking web application (MyBank) featuring animated auth pages, 4-digit PIN security, and real-time account operations stored locally in the browser.',
    features: [
      'Glassmorphic Login and Create Account pages with animated background shapes',
      'Instant account registration with holder name and 4-digit numeric PIN authentication',
      'Deposits, withdrawals, and instant fund transfers with input validation',
      'Live account dashboard displaying current balance and transaction history',
      'Toast notification system for instant feedback on every banking action',
      'Persistent client-side storage using browser LocalStorage'
    ]
  },
  expense: {
    badge: 'Productivity · Analytics',
    title: 'Personal Expense Tracker',
    live: 'https://personal-expense-tracker-pes.netlify.app/',
    repo: 'https://github.com/yatharth-kaushik/Personal-Expense-Tracker-Web-App',
    tech: ['HTML', 'CSS', 'Vanilla JS', 'LocalStorage'],
    about: 'A personal finance dashboard with multi-page sidebar navigation built to record daily expenses, analyze monthly and category spending, and export financial logs.',
    features: [
      'Personalized time-of-day greeting with live date indicator and total spending summary cards',
      'Multi-view sidebar navigation: Dashboard, All Expenses, Add Expense, Monthly Summary, Category Analysis, and Settings',
      'Full expense CRUD (add, edit, delete) with instant search and category/date filtering',
      'Custom-built visual charts for monthly trends and category-wise spending analysis',
      'One-click CSV export and LocalStorage data persistence',
      'Persistent Dark / Light theme toggle in both desktop sidebar and mobile header'
    ]
  }
};

const modal = $('#project-modal');
const closeModal = () => {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { if (!modal.classList.contains('open')) modal.hidden = true; }, 220);
};
const openModal = (key) => {
  const p = PROJECTS_DATA[key];
  if (!p) return;
  $('#pm-badge').textContent = p.badge;
  $('#pm-title').textContent = p.title;
  $('#pm-about').textContent = p.about;
  $('#pm-features').innerHTML = p.features.map((f) => `<li>${f}</li>`).join('');
  $('#pm-tech').innerHTML = p.tech.map((t) => `<li>${t}</li>`).join('');
  $('#pm-actions').innerHTML = `<a class="btn" href="${p.live}" target="_blank" rel="noopener noreferrer">Live Demo</a><a class="btn ghost" href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub</a>`;
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add('open'));
  document.body.style.overflow = 'hidden';
};
$$('[data-project]').forEach((btn) => btn.addEventListener('click', () => openModal(btn.dataset.project)));
$('#pm-close').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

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
