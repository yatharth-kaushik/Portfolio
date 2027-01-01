// Portfolio interactions — Obsidian-Orange Theme & Custom Animations
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// Dynamic copyright year
const yr = $('#year');
if (yr) yr.textContent = new Date().getFullYear();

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

// Certificate filter tabs + Gliding Active Pill
const certTabs = $$('.filter-tabs .tab');
const certPill = $('#cert-pill-bg');
const moveCertPill = (btn) => {
  if (!certPill || !btn) return;
  certPill.style.width = `${btn.offsetWidth}px`;
  certPill.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
};
certTabs.forEach((btn) => btn.addEventListener('click', () => {
  certTabs.forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  moveCertPill(btn);
  const f = btn.dataset.filter;
  $$('#cert-grid .card').forEach((card) => card.classList.toggle('hidden', f !== 'all' && card.dataset.cat !== f));
}));
requestAnimationFrame(() => moveCertPill(certTabs.find((b) => b.classList.contains('active')) || certTabs[0]));
addEventListener('resize', () => moveCertPill(certTabs.find((b) => b.classList.contains('active')) || certTabs[0]));

// Project Details Modal — A · Editorial Clean + 5 · Blur-Fade Focus
const PROJECT_ORDER = ['iitjam', 'yklearn', 'selvi', 'ams', 'bank', 'expense'];
const PROJECTS_DATA = {
  iitjam: {
    num: '01',
    badge: 'EdTech · Next.js + AI Proctoring',
    title: 'IIT JAM Ranker: Proctored CBT Portal',
    tagline: 'AI-proctored Computer-Based Test (CBT) & analytics portal for IIT JAM aspirants.',
    live: 'https://iitjam-ranker.vercel.app/',
    shots: [
      { src: 'assets/screenshots/iitjam-1.png', label: 'Performance Dashboard' },
      { src: 'assets/screenshots/iitjam-4.png', label: 'JAM 2027 Official Syllabus' },
      { src: 'assets/screenshots/iitjam-3.png', label: 'Exam Instructions & Proctoring Rules' },
      { src: 'assets/screenshots/iitjam-2.png', label: 'Proctored CBT Login' }
    ],
    metrics: [
      { k: '1,200+', l: 'Curated Questions' },
      { k: '3 Sections', l: 'MCQ · MSQ · NAT' },
      { k: 'COCO-SSD', l: 'AI Proctoring' }
    ],
    tech: ['Next.js 15', 'React 19', 'TypeScript 5', 'Tailwind CSS 3', 'NextAuth.js v4', 'Neon PostgreSQL', 'SQLite', 'TensorFlow.js', 'Recharts', 'KaTeX'],
    about: 'A full-stack, AI-proctored CBT and preparation portal built for IIT JAM aspirants (live with Biotechnology BT; PH, CY, MA upcoming), replicating the official 3-section exam experience with real-time webcam proctoring and cross-device cloud sync.',
    features: [
      { name: 'Official IIT JAM CBT Engine', desc: 'Section A (MCQ), B (MSQ), C (NAT) with official marking rules, countdown timer, palette states, diagram zoom, Virtual Scientific Calculator, and KaTeX + matrix/match-table rendering.' },
      { name: 'AI Webcam & Exam Proctoring', desc: 'Client-side TensorFlow.js (COCO-SSD) person & phone detection, 3-warning no-person auto-submit, tab-switch detection, fullscreen lock, back-button guard, and pagehide sendBeacon auto-submit.' },
      { name: 'Qualifier, Mocks, PYQs & Topic Tests', desc: 'Mandatory Qualifier (≥45% pass) unlocking Full-Length Tests #1–#10, 300 audited BT PYQs (2022–2026) in 180-min CBT mode, and 900 randomized Topic-Wise Qs across 4 difficulty levels.' },
      { name: 'Performance Dashboard & Review', desc: 'KPI summary cards, Recharts Score Progression chart, Strong & Weak Topics tracker, Test History table, and question-by-question post-test analysis.' },
      { name: 'Study Resources & Cloud Sync', desc: 'Searchable, bookmarkable Formula Sheets, Syllabus & Exam Pattern guides, NextAuth.js (Google OAuth + bcryptjs) with 256×256 JPEG profile sync on Neon PostgreSQL / SQLite.' },
      { name: 'Responsive UI & Desktop Test Guard', desc: '5-tab mobile bottom navigation for browsing and analytics, paired with MobileTestGuardModal prompting laptop/PC use when launching proctored CBT exams.' }
    ]
  },
  yklearn: {
    num: '02',
    badge: 'EdTech · AI + Physics',
    title: 'YK Learn Orbit: JEE Physics Space',
    tagline: 'Hybrid Groq + symbolic Python/SymPy JEE Physics solver & interactive simulations lab.',
    live: 'https://yklearn-orbit.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/yk-learn-orbit',
    shots: [
      { src: 'assets/screenshots/yklearn-1.jpg', label: 'YK Learn Orbit cosmic intro' },
      { src: 'assets/screenshots/yklearn-3.jpg', label: 'Interactive Physics Simulations' },
      { src: 'assets/screenshots/yklearn-2.jpg', label: 'Class 11 Formula Sheet' },
      { src: 'assets/screenshots/yklearn-4.jpg', label: 'About & 4-Step Solver Flow' }
    ],
    metrics: [
      { k: '14 Chapters', l: 'Class 11 JEE' },
      { k: '2-Stage', l: 'Groq + SymPy' },
      { k: 'EN / HI', l: 'Bilingual UI' }
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'SymPy', 'PyMuPDF / pypdf', 'Groq API', 'WebGL', 'HTML5 Canvas', 'Render + Vercel'],
    about: 'A full-stack JEE Main + Advanced Physics learning space combining a 2-stage AI + symbolic Python/SymPy solver, all 14 Class 11 chapters with 3D flip flashcards, real-time Canvas simulations, WebGL cosmic visuals, and bilingual EN/HI support.',
    features: [
      { name: 'Multimodal Quick Solve', desc: 'Type/paste Physics problems, drag-and-drop up to 4 files (images/PDFs up to 10 MB each), or paste screenshots via Ctrl+V; PDFs parsed with pypdf & PyMuPDF.' },
      { name: '2-Stage Hybrid Pipeline', desc: 'groq_bridge.py extracts chapter, topic, givens & target; core.py executes deterministic Python + SymPy chapter functions to avoid LLM arithmetic mistakes.' },
      { name: 'Auto Units & Constants', desc: 'Normalizes SI units and angles (deg → rad) and injects chapter constants (g, G, R, k_B, N_A, P_atm, σ) automatically.' },
      { name: 'Step-by-Step Math Rendering', desc: 'Given chips, Find targets, Gold Answer card, numbered steps with stacked fractions & Greek/vector symbols, plus Try similar & Save to revise (localStorage).' },
      { name: '14 Class 11 Chapters', desc: 'Searchable browser, Formula Sheets, 3D Flip Flashcards, Simulation links, and Home Discovery Cards (Continue, 20 shuffled JEE examples, Important Formula).' },
      { name: 'Interactive Canvas Lab', desc: 'Vernier Calipers, Screw Gauge, Double Wedge, Pendulum in Lift, Elastic/Inelastic/Oblique Collisions, and 7 Moment of Inertia shapes with 280ms tweening.' },
      { name: 'Accretion UI & Bilingual (EN/HI)', desc: 'WebGL cosmic intro & mouse-reactive black-hole solve vortex, Dark/Light Accretion themes, EN/HI toggle, and responsive mobile drawer/bottom bar.' },
      { name: 'Split Production Architecture', desc: 'Python ThreadingHTTPServer (POST /api/solve, GET /health, CORS) on Render paired with Vercel Frontend and background wake-up ping.' }
    ]
  },
  selvi: {
    num: '03',
    badge: 'AI Assistant',
    title: 'Selvi: AI Chat Assistant',
    tagline: 'Multi-provider AI assistant with neural bilingual TTS, Live Voice Call & HTML/SVG previews.',
    live: 'https://selviai.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/SelviAi',
    shots: [
      { src: 'assets/screenshots/selvi-2.jpg', label: 'Selvi AI home workspace' },
      { src: 'assets/screenshots/selvi-4.jpg', label: 'Selvi AI speaking SwaraNeural reply' },
      { src: 'assets/screenshots/selvi-3.jpg', label: 'Selvi AI thinking state' },
      { src: 'assets/screenshots/selvi-1.jpg', label: 'Selvi AI intro screen' }
    ],
    metrics: [
      { k: '3 Providers', l: 'Groq · OpenAI · Gemini' },
      { k: '5 Voices', l: 'edge-tts Neural' },
      { k: '20 req/60s', l: 'Rate Limited' }
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Vercel Serverless', 'Groq / OpenAI / Gemini', 'edge-tts', 'Google Identity Services'],
    about: 'A full-stack conversational AI web app featuring a dual-theme floating 3D-styled glass "S" orb UI, multi-provider LLM streaming, neural bilingual TTS, Live Voice Call mode, sandboxed HTML/SVG previews, and serverless rate-limited APIs.',
    features: [
      { name: 'Dual-Theme Floating Orb UI', desc: 'Dark Cosmic Obsidian & Light Lavender-Ivory themes, Cyber Sri Yantra emblem, reactive glass "S" orb (idle, thinking, speaking, listening), and 4 Swara MP3 intro clips.' },
      { name: 'Multi-Provider AI & BYOK', desc: 'Built-in /api/chat proxy plus Bring Your Own Key auto-detection (gsk_ → Groq, sk- → OpenAI, AIza → Gemini) for GPT-OSS 120B/20B, Llama 3.3, GPT-4o, and Gemini 2.5 with SSE streaming.' },
      { name: 'Neural TTS & Live Call Mode', desc: 'edge-tts voices (Swara, Ava, Emma, Neerja, Madhur), smart Hinglish-to-Devanagari TTS normalization, mic voice input, and hands-free Live Voice Call loop.' },
      { name: 'Live HTML/SVG Preview', desc: 'Scrollable syntax-formatted code blocks with Copy and sandboxed Preview / Close rendering directly inside chat.' },
      { name: 'Composer & Power Shortcuts', desc: 'File/image attachments (vision routing), Prompt Polish, Slash Commands (/hindi, /hinglish, /explain, /fix, /roast, /summarize), Ctrl+K Palette, Personas, and .md Export.' },
      { name: 'Auth, Privacy & Rate Limits', desc: 'Google Sign-In & Guest mode, Profile drawer, RAM-only session storage, per-IP rate limiting (20 req/60s), and Vercel Python serverless functions.' }
    ]
  },
  ams: {
    num: '04',
    badge: 'EdTech · Web App',
    title: 'Attendance Management System',
    tagline: 'Admin-authenticated academic attendance tracker with live KPIs, CSV export & print reports.',
    live: 'https://attendnace-system.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/Attendance-Management-System-Web-App',
    shots: [
      { src: 'assets/screenshots/ams-2.jpg', label: 'AMS Login Screen' },
      { src: 'assets/screenshots/ams-1.jpg', label: 'AMS Admin Dashboard' }
    ],
    metrics: [
      { k: '12 Subjects', l: 'Tracked Live' },
      { k: 'Dual Mode', l: 'CSV Export' },
      { k: 'XSS Safe', l: 'escapeHtml()' }
    ],
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage', 'CSS @media print'],
    about: 'An admin-authenticated Attendance Management System (AMS) with a dark indigo sidebar, frosted-glass sticky header, real-time KPI analytics, cascade-safe CRUD, dual-mode CSV export, isolated print reports, and XSS-sanitized DOM rendering.',
    features: [
      { name: 'Authentication Gatekeeping', desc: 'isLoggedIn() toggles #loginPage and #app cleanly with inline error validation, 3s toast notifications, and form reset on logout.' },
      { name: 'Real-Time KPI Dashboard', desc: 'Live localStorage metrics: Total Students, Total Subjects (12 configured), Today’s Attendance %, and Overall Attendance %.' },
      { name: 'Student CRUD & Cascade Delete', desc: 'Unique case-insensitive roll validation (findStudentByRoll()), Branch/Roll/Name filtering, Edit modal with locked roll number, and cascade delete.' },
      { name: 'Daily Subject Marking', desc: 'DD-MM-YYYY date badge, duplicate-safe pre-fill & re-edit, Mark All Present / Absent bulk controls, and full selection validation.' },
      { name: 'Dual-Mode Records & CSV Export', desc: 'Aggregate & Detailed (newest-first via parseDMY()) views with 5 live filters + Clear Filters, and quote-escaped Blob CSV export.' },
      { name: 'Print Isolation & XSS Hygiene', desc: 'Exact roll lookup with 3-tier breakdown across 12 subjects, @media print isolating #printArea, and escapeHtml() sanitization on all dynamic HTML.' }
    ]
  },
  bank: {
    num: '05',
    badge: 'FinTech · Web App',
    title: 'MyBank: Banking System',
    tagline: 'Glassmorphic digital banking app with 4-digit PIN security & atomic fund transfers.',
    live: 'https://yk-bank.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/Banking-System-Web-App',
    shots: [
      { src: 'assets/screenshots/bank-2.jpg', label: 'MyBank Login & Quick Autofill' },
      { src: 'assets/screenshots/bank-1.jpg', label: 'MyBank Digital Banking Dashboard' }
    ],
    metrics: [
      { k: '10-Digit', l: 'Account IDs' },
      { k: 'Atomic', l: 'Dual Transfers' },
      { k: 'en-IN INR', l: 'Live Ledger' }
    ],
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage', 'Intl / en-IN Formatting'],
    about: 'A glassmorphic digital banking web app (MyBank) featuring collision-free 10-digit account generation, 4-digit PIN security, atomic dual-account fund transfers, overdraft protection, real-time en-IN INR formatting, and complete transaction ledgers.',
    features: [
      { name: 'Onboarding & Session Persistence', desc: 'Collision-free 10-digit account creation (generateAccountNumber()), 4-digit PIN validation, getCurrentUser() auto-routing, and real-time numeric sanitization.' },
      { name: 'Personalized KPI Dashboard', desc: '4 live summary cards — Current Balance (en-IN INR), Total Deposits, Total Withdrawals, and Total Transactions — plus Quick Actions & 5 recent entries.' },
      { name: 'Deposit & Overdraft-Safe Withdraw', desc: 'Check Balance view, Deposit Money (> 0, logs balanceAfter), and Withdraw Money blocking overdrafts with an error toast.' },
      { name: 'Atomic Dual-Account Transfers', desc: 'Validates 10-digit recipient account, blocks self-transfers, verifies balance & recipient, and writes paired "Transfer Sent" & "Transfer Received" entries.' },
      { name: 'Chronological Ledger & Change PIN', desc: 'Newest-first Transaction History with color-coded Type pills & en-IN timestamps, initial-letter Account Details card, and verified Change PIN.' }
    ]
  },
  expense: {
    num: '06',
    badge: 'Productivity · Analytics',
    title: 'Personal Expense Tracker',
    tagline: 'Multi-view personal finance dashboard with pure CSS donut & 12-month bar charts.',
    live: 'https://yk-expense-tracker.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/Personal-Expense-Tracker-Web-App',
    shots: [
      { src: 'assets/screenshots/expense-1.png', label: 'Expense Tracker Dashboard' },
      { src: 'assets/screenshots/expense-3.jpg', label: 'Add Expense Form' },
      { src: 'assets/screenshots/expense-2.jpg', label: 'Category Analysis Donut Chart' }
    ],
    metrics: [
      { k: '9 Categories', l: 'Donut Chart' },
      { k: '12 Months', l: 'CSS Bar Chart' },
      { k: '3-Way Sync', l: 'Dark / Light' }
    ],
    tech: ['HTML5', 'CSS3 (Conic Donut & Bar Charts)', 'Vanilla JS', 'LocalStorage', 'Intl / en-IN Formatting'],
    about: 'A multi-view personal finance dashboard featuring pure CSS 12-month bar charts and conic-gradient donut analytics, multi-criteria filtering, contiguous ID renumbering, CSV export, and 3-way synchronized light/dark theming.',
    features: [
      { name: 'Dynamic Dashboard & 4 KPIs', desc: 'Time-of-day greeting, Total Spending (en-IN INR), This Month, Number of Expenses, Average Expense, plus 5 recent entries & top 5 categories.' },
      { name: 'Expense CRUD & Sequential IDs', desc: 'todayISO() prefilled form with inline .field-error validation, chained Search + Category/Month/Year + Min/Max Amount filters, Edit modal, and ID renumbering.' },
      { name: 'Pure CSS 12-Month Bar Chart', desc: 'Period selector with 5-card metrics (Total, Count, Average, Highest, Lowest) and proportional 12-month bar chart with .active-bar highlight.' },
      { name: 'Conic-Gradient Donut Analytics', desc: 'Dynamic CSS conic-gradient Donut Chart with grand total center hole, color legend, and all 9 categories with animated .progress-fill bars.' },
      { name: '3-Way Theme & CSV Portability', desc: 'Synchronized Dark/Light mode across desktop sidebar, mobile header, and Settings switch, quote-escaped CSV export, and Clear All Data confirmation.' }
    ]
  }
};

const modal = $('#project-modal');
let activeKey = PROJECT_ORDER[0];
let activeShotIdx = 0;

const renderShot = () => {
  const p = PROJECTS_DATA[activeKey];
  if (!p || !p.shots || !p.shots.length) return;
  const s = p.shots[activeShotIdx];
  $('#pm-shot-main').src = s.src;
  $('#pm-shot-main').alt = s.label;
  $('#pm-shot-link').href = s.src;
  $('#pm-shot-count').textContent = `${activeShotIdx + 1} / ${p.shots.length}`;
  $$('#pm-shot-dots .shot-dot').forEach((d, i) => d.classList.toggle('active', i === activeShotIdx));
};

const stepShot = (dir) => {
  const p = PROJECTS_DATA[activeKey];
  if (!p || !p.shots || p.shots.length < 2) return;
  activeShotIdx = (activeShotIdx + dir + p.shots.length) % p.shots.length;
  renderShot();
};

const fillModal = (key) => {
  const p = PROJECTS_DATA[key];
  if (!p) return;
  activeKey = key;
  activeShotIdx = 0;
  $('#pm-eyebrow').innerHTML = `<span>${p.num} · ${p.badge}</span><span style="opacity:.3">/</span><span class="live-dot">● Live</span>`;
  $('#pm-title').textContent = p.title;
  $('#pm-tagline').textContent = p.tagline;
  const gallery = $('#pm-gallery');
  const prevShotBtn = $('#pm-shot-prev');
  const nextShotBtn = $('#pm-shot-next');
  const dotsWrap = $('#pm-shot-dots');
  if (p.shots && p.shots.length) {
    const multi = p.shots.length > 1;
    prevShotBtn.hidden = !multi;
    nextShotBtn.hidden = !multi;
    dotsWrap.innerHTML = multi
      ? p.shots.map((s, i) => `<button type="button" class="shot-dot${i === 0 ? ' active' : ''}" aria-label="View screenshot ${i + 1}: ${s.label}"></button>`).join('')
      : '';
    $$('#pm-shot-dots .shot-dot').forEach((d, i) => d.addEventListener('click', () => { activeShotIdx = i; renderShot(); }));
    renderShot();
    gallery.hidden = false;
  } else {
    gallery.hidden = true;
  }
  $('#pm-about').textContent = p.about;
  $('#pm-metrics').innerHTML = p.metrics.map((m) => `<div class="modal-metric"><b>${m.k}</b><span>${m.l}</span></div>`).join('');
  $('#pm-features').innerHTML = p.features.map((f, i) => `<div class="e-row"><span class="e-idx">0${i + 1}</span><div><b>${f.name}</b><p>${f.desc}</p></div></div>`).join('');
  $('#pm-tech').innerHTML = p.tech.map((t) => `<span>${t}</span>`).join('');
  $('#pm-actions').innerHTML = `
    <button id="pm-copy" class="btn ghost sm" type="button">Copy Link</button>
    ${p.repo ? `<a class="btn ghost sm" href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''}
    <a class="btn sm" href="${p.live}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
  `;
  const copyBtn = $('#pm-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(p.live); } catch (e) {}
      copyBtn.textContent = 'Copied! ✓';
      setTimeout(() => { copyBtn.textContent = 'Copy Link'; }, 1400);
    });
  }
};

const openModal = (key) => {
  fillModal(key);
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add('open'));
  document.body.style.overflow = 'hidden';
};
const closeModal = () => {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { if (!modal.classList.contains('open')) modal.hidden = true; }, 280);
};
const stepModal = (dir) => {
  const i = PROJECT_ORDER.indexOf(activeKey);
  const next = PROJECT_ORDER[(i + dir + PROJECT_ORDER.length) % PROJECT_ORDER.length];
  fillModal(next);
};

$$('[data-project]').forEach((btn) => btn.addEventListener('click', () => openModal(btn.dataset.project)));
$('#pm-close').addEventListener('click', closeModal);
$('#pm-prev').addEventListener('click', () => stepModal(-1));
$('#pm-next').addEventListener('click', () => stepModal(1));
$('#pm-shot-prev').addEventListener('click', () => stepShot(-1));
$('#pm-shot-next').addEventListener('click', () => stepShot(1));
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
addEventListener('keydown', (e) => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') stepModal(-1);
  if (e.key === 'ArrowRight') stepModal(1);
});

// Contact form (honest mailto: integration — no fake submit)
const cfForm = $('#contact-form');
if (cfForm) {
  cfForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#cf-name').value.trim();
    const email = $('#cf-email').value.trim();
    const msg = $('#cf-msg').value.trim();
    const status = $('#cf-status');
    if (!name || !email || !msg || !email.includes('@')) {
      status.textContent = 'Please fill in your name, valid email, and message.';
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    status.textContent = 'Opening your email client…';
    window.location.href = `mailto:yatharth1804kaushik@gmail.com?subject=${subject}&body=${body}`;
  });
}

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
  if (!calm && $('#particles')) $('#particles').style.transform = `translateY(${Math.min(scrollY, innerHeight) * 0.25}px)`;
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Count-up numbers (ease-out)
const count = (el) => {
  const end = +el.dataset.count, start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / 900, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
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
  }, 600);

  // Typing role line
  const roles = ['BTech CSE student', 'full-stack & AI developer', 'public speaker and anchor'];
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
  setTimeout(type, 2200);

  // Theme-aware amber particle network
  const cv = $('#particles'), ctx = cv.getContext('2d');
  let w, h, pts, visible = true;
  const size = () => {
    w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight;
    pts = Array.from({ length: Math.min(64, Math.floor(w / 18)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: Math.random() * 0.35 - 0.175, vy: Math.random() * 0.35 - 0.175 }));
  };
  size();
  addEventListener('resize', size);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe($('#home'));
  const draw = () => {
    requestAnimationFrame(draw);
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    const isLight = root.dataset.theme === 'light';
    const dotCol = isLight ? 'rgba(217,119,34,0.55)' : 'rgba(255,192,120,0.75)';
    const lineRgb = isLight ? '217,119,34' : '255,146,46';
    pts.forEach((p, i) => {
      p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
      ctx.fillStyle = dotCol;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2); ctx.fill();
      pts.slice(i + 1).forEach((q) => {
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) {
          ctx.strokeStyle = `rgba(${lineRgb},${(isLight ? 0.2 : 0.28) * (1 - d / 120)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      });
    });
  };
  draw();

  if (fine) {
    // Cursor spotlight on project & service cards
    $$('.project, .service-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const b = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - b.left}px`);
        card.style.setProperty('--my', `${e.clientY - b.top}px`);
      });
    });

    // Cursor with trailing amber glow
    let x = -100, y = -100, gx = x, gy = y;
    addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; root.classList.add('pointer'); });
    const follow = () => {
      gx += (x - gx) * 0.15; gy += (y - gy) * 0.15;
      $('#dot').style.transform = `translate(${x}px,${y}px)`;
      $('#glow').style.transform = `translate(${gx}px,${gy}px)`;
      requestAnimationFrame(follow);
    };
    follow();

    // Magnetic buttons and subtle 3D tilt
    const hover = (sel, fn) => $$(sel).forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const b = el.getBoundingClientRect();
        el.style.transform = fn((e.clientX - b.left) / b.width - 0.5, (e.clientY - b.top) / b.height - 0.5);
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
    hover('.magnetic', (a, b) => `translate(${a * 10}px,${b * 8}px)`);
    hover('.tilt', (a, b) => `perspective(900px) rotateY(${a * 4}deg) rotateX(${-b * 4}deg) translateY(-3px)`);
  }
}
