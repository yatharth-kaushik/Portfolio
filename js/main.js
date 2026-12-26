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

// Project Details Glassmorphic Modal (Style 1 · Frosted Bento)
const PROJECTS_DATA = {
  iitjam: {
    badge: 'EdTech · Next.js + AI Proctoring',
    title: 'IIT JAM Ranker: Proctored CBT Portal',
    live: 'https://iitjam-ranker.vercel.app/',
    tech: ['Next.js 15', 'React 19', 'TypeScript 5', 'Tailwind CSS 3', 'NextAuth.js v4', 'Neon PostgreSQL', 'SQLite (node:sqlite)', 'TensorFlow.js (COCO-SSD)', 'Recharts', 'KaTeX'],
    about: 'A full-stack, AI-proctored Computer-Based Test (CBT) and preparation portal built for IIT JAM aspirants (live with Biotechnology BT; PH, CY, MA upcoming), featuring an official 3-section exam engine, real-time webcam proctoring, 1,200+ curated questions, and cross-device cloud sync.',
    features: [
      { icon: '🖥️', name: 'Official IIT JAM CBT Engine', desc: 'Exact 3-section structure — Section A (MCQ), Section B (MSQ), Section C (NAT) — with official marking rules, countdown timer, palette states, diagram zoom, Virtual Scientific Calculator, and KaTeX + matrix/match-table rendering.' },
      { icon: '📹', name: 'AI Webcam & Exam Proctoring', desc: 'Client-side TensorFlow.js (COCO-SSD) person & mobile phone detection, 3-warning no-person auto-submit, tab-switch detection, mandatory fullscreen lock, back-button guard, and pagehide sendBeacon auto-submit.' },
      { icon: '📝', name: 'Qualifier, Mocks, PYQs & Topic Tests', desc: 'Mandatory Qualifier (≥45% pass) unlocking Full-Length Tests #1–#10, 300 audited BT PYQs (2022–2026) in 180-min CBT mode, and randomized Topic-Wise Practice (10 topics × 90 Qs = 900 Qs) across 4 difficulty levels.' },
      { icon: '📈', name: 'Performance Dashboard & Review', desc: 'KPI summary cards, Recharts Score Progression chart, Strong & Weak Topics tracker, Test History table, and question-by-question post-test analysis.' },
      { icon: '🔐', name: 'Study Resources & Cloud Sync', desc: 'Searchable, bookmarkable Formula Sheets, Syllabus & Exam Pattern guides, NextAuth.js (Google OAuth + bcryptjs Credentials) with 256×256 JPEG profile sync on Neon PostgreSQL / SQLite.' },
      { icon: '📱', name: 'Responsive UI & Desktop Test Guard', desc: '5-tab mobile bottom navigation for browsing and analytics, paired with MobileTestGuardModal prompting laptop/PC use when launching proctored CBT exams.' }
    ]
  },
  yklearn: {
    badge: 'EdTech · AI + Physics',
    title: 'YK Learn Orbit: JEE Physics Space',
    live: 'https://yklearn-orbit.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/yk-learn-orbit',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'SymPy', 'PyMuPDF / pypdf', 'Groq API', 'WebGL', 'HTML5 Canvas', 'Render + Vercel'],
    about: 'A full-stack JEE Main + Advanced Physics learning space combining a 2-stage AI + symbolic Python/SymPy solver, all 14 Class 11 chapters with 3D flip flashcards, real-time Canvas physics simulations, WebGL cosmic visuals, and bilingual EN/HI support.',
    features: [
      { icon: '📸', name: 'Multimodal Quick Solve', desc: 'Type/paste Physics problems, drag-and-drop up to 4 files (images/PDFs up to 10 MB each), or paste screenshots via Ctrl+V; PDFs parsed with pypdf & PyMuPDF.' },
      { icon: '🧠', name: '2-Stage Hybrid Pipeline', desc: 'groq_bridge.py extracts chapter, topic, givens & target; core.py executes deterministic Python + SymPy chapter functions (atwood_machine, Work_done_variable, x_from_v).' },
      { icon: '⚖️', name: 'Auto Units & Constants', desc: 'Normalizes SI units and angles (deg → rad) and injects chapter constants (g, G, R, k_B, N_A, P_atm, σ) automatically.' },
      { icon: '📐', name: 'Step-by-Step Math Rendering', desc: 'Given chips, Find targets, Gold Answer card, numbered solution steps with stacked fractions & Greek/vector symbols, plus Try similar & Save to revise (localStorage).' },
      { icon: '📚', name: '14 Class 11 Chapters', desc: 'Searchable browser, Formula Sheets, 3D Flip Flashcards, Simulation links, and Home Discovery Cards (Continue, 20 shuffled JEE examples, Important Formula).' },
      { icon: '🔬', name: 'Interactive Canvas Lab', desc: 'Vernier Calipers, Screw Gauge, Double Wedge, Pendulum in Lift, Elastic/Inelastic/Oblique Collisions, and 7 Moment of Inertia shapes with 280ms tweening.' },
      { icon: '🌌', name: 'Accretion UI & Bilingual (EN/HI)', desc: 'WebGL cosmic intro & mouse-reactive black-hole solve vortex, Dark/Light Accretion themes, EN/HI toggle, and responsive mobile drawer/bottom bar.' },
      { icon: '🚀', name: 'Split Production Architecture', desc: 'Python ThreadingHTTPServer (POST /api/solve, GET /health, CORS) on Render paired with Vercel Frontend and background wake-up ping.' }
    ]
  },
  selvi: {
    badge: 'AI Assistant',
    title: 'Selvi: AI Chat Assistant',
    live: 'https://selviai.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/SelviAi',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Vercel Serverless', 'Groq / OpenAI / Gemini', 'edge-tts', 'Google Identity Services'],
    about: 'A full-stack conversational AI web app featuring a dual-theme floating 3D-styled glass "S" orb UI, multi-provider LLM streaming (Groq, OpenAI, Gemini), neural bilingual TTS, Live Voice Call mode, sandboxed HTML/SVG previews, and serverless rate-limited APIs.',
    features: [
      { icon: '✨', name: 'Dual-Theme Floating Orb UI', desc: 'Dark Cosmic Obsidian & Light Lavender-Ivory themes, Cyber Sri Yantra emblem, reactive glass "S" orb (idle, thinking, speaking, listening), and 4 Swara MP3 intro clips.' },
      { icon: '🤖', name: 'Multi-Provider AI & BYOK', desc: 'Built-in /api/chat proxy plus Bring Your Own Key auto-detection (gsk_ → Groq, sk- → OpenAI, AIza → Gemini) for GPT-OSS 120B/20B, Llama 3.3, GPT-4o, and Gemini 2.5 with SSE streaming.' },
      { icon: '🎙️', name: 'Neural TTS & Live Call Mode', desc: 'edge-tts voices (Swara, Ava, Emma, Neerja, Madhur), smart Hinglish-to-Devanagari TTS normalization, mic voice input, and hands-free Live Voice Call loop.' },
      { icon: '💻', name: 'Live HTML/SVG ▶ Preview', desc: 'Scrollable syntax-formatted code blocks with 📋 Copy and sandboxed ▶ Preview / ✕ Close rendering directly inside chat.' },
      { icon: '⚡', name: 'Composer & Power Shortcuts', desc: 'File/image attachments (vision routing), ✨ Prompt Polish, Slash Commands (/hindi, /hinglish, /explain, /fix, /roast, /summarize), Ctrl+K Palette, Personas, and .md Export.' },
      { icon: '🔐', name: 'Auth, Privacy & Rate Limits', desc: 'Google Sign-In & Guest mode, Profile drawer, RAM-only session storage, per-IP rate limiting (20 req/60s), and Vercel Python serverless functions (api/chat.py, api/tts.py).' }
    ]
  },
  ams: {
    badge: 'EdTech · Web App',
    title: 'Attendance Management System',
    live: 'https://attendnace-system.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/Attendance-Management-System-Web-App',
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage', 'CSS @media print'],
    about: 'An admin-authenticated Attendance Management System (AMS) with a dark indigo sidebar, frosted-glass sticky header, real-time KPI analytics, cascade-safe CRUD, dual-mode CSV export, isolated print reports, and XSS-sanitized DOM rendering.',
    features: [
      { icon: '🔐', name: 'Authentication Gatekeeping', desc: 'isLoggedIn() toggles #loginPage and #app cleanly with inline error validation, 3s toast notifications, and form reset on logout.' },
      { icon: '📊', name: 'Real-Time KPI Dashboard', desc: 'Live localStorage metrics: Total Students, Total Subjects (12 configured), Today’s Attendance %, and Overall Attendance %.' },
      { icon: '🎓', name: 'Student CRUD & Cascade Delete', desc: 'Unique case-insensitive roll validation (findStudentByRoll()), Branch/Roll/Name filtering, Edit modal with locked roll number, and cascade delete (deleteStudent(id)).' },
      { icon: '✅', name: 'Daily Subject Marking', desc: 'DD-MM-YYYY date badge, duplicate-safe pre-fill & re-edit via findAttendanceRecord(), Mark All Present / Absent bulk controls, and full selection checks.' },
      { icon: '📥', name: 'Dual-Mode Records & CSV Export', desc: 'Aggregate & Detailed (newest-first via parseDMY()) views with 5 live filters + Clear Filters, and quote-escaped Blob CSV export (exportRecordsToCSV()).' },
      { icon: '🖨️', name: 'Print Isolation & XSS Hygiene', desc: 'Exact roll lookup with 3-tier breakdown across 12 subjects, @media print isolating #printArea, and escapeHtml() sanitization on all dynamic HTML.' }
    ]
  },
  bank: {
    badge: 'FinTech · Web App',
    title: 'MyBank: Banking System',
    live: 'https://yk-bank.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/Banking-System-Web-App',
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage', 'Intl / en-IN Formatting'],
    about: 'A glassmorphic digital banking web app (MyBank) featuring collision-free 10-digit account generation, 4-digit PIN security, atomic dual-account fund transfers, overdraft protection, real-time en-IN INR formatting, and complete transaction ledgers.',
    features: [
      { icon: '🏦', name: 'Onboarding & Session Persistence', desc: 'Collision-free 10-digit account creation (generateAccountNumber()), 4-digit PIN validation (/^\\d{4}$/), getCurrentUser() auto-routing, and real-time numeric sanitization (/\\D/g).' },
      { icon: '💳', name: 'Personalized KPI Dashboard', desc: '4 live summary cards — Current Balance (en-IN INR via formatCurrency()), Total Deposits, Total Withdrawals, and Total Transactions — plus Quick Actions & 5 recent entries.' },
      { icon: '💰', name: 'Deposit & Overdraft-Safe Withdraw', desc: 'Check Balance view, Deposit Money (> 0, logs balanceAfter), and Withdraw Money blocking overdrafts with an "Insufficient Balance!" error toast.' },
      { icon: '🔁', name: 'Atomic Dual-Account Transfers', desc: 'Validates 10-digit recipient account, blocks self-transfers, verifies balance & recipient, and writes paired "Transfer Sent" & "Transfer Received" ledger entries.' },
      { icon: '🧾', name: 'Chronological Ledger & Change PIN', desc: 'Newest-first Transaction History with color-coded Type pills & en-IN timestamps, initial-letter Account Details card, and verified Change PIN persisted to mybank_accounts.' }
    ]
  },
  expense: {
    badge: 'Productivity · Analytics',
    title: 'Personal Expense Tracker',
    live: 'https://yk-expense-tracker.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/Personal-Expense-Tracker-Web-App',
    tech: ['HTML5', 'CSS3 (Conic Donut & Bar Charts)', 'Vanilla JS', 'LocalStorage', 'Intl / en-IN Formatting'],
    about: 'A multi-view personal finance dashboard featuring pure CSS 12-month bar charts and conic-gradient donut analytics, multi-criteria filtering, contiguous ID renumbering, CSV export, and 3-way synchronized light/dark theming.',
    features: [
      { icon: '👋', name: 'Dynamic Dashboard & 4 KPIs', desc: 'Time-of-day greeting (renderGreeting()), Total Spending (en-IN INR), This Month, Number of Expenses, Average Expense, plus 5 recent entries & top 5 categories.' },
      { icon: '📝', name: 'Expense CRUD & Sequential IDs', desc: 'todayISO() prefilled form with custom .field-error validation, chained Search + Category/Month/Year + Min/Max Amount filters, Edit modal, and contiguous ID renumbering on delete.' },
      { icon: '📅', name: 'Pure CSS 12-Month Bar Chart', desc: 'Period selector with 5-card metrics (Total, Count, Average, Highest, Lowest) and proportional 12-month bar chart (renderMonthlyBarChart()) with .active-bar highlight.' },
      { icon: '🍩', name: 'Conic-Gradient Donut Analytics', desc: 'Dynamic CSS conic-gradient Donut Chart (renderDonutChart()) with grand total center hole, color legend, and all 9 categories with animated .progress-fill bars.' },
      { icon: '🌗', name: '3-Way Theme & CSV Portability', desc: 'Synchronized Dark/Light mode across desktop sidebar, mobile header, and Settings switch (applyTheme()), quote-escaped CSV export, and Clear All Data confirmation.' }
    ]
  }
};

const modal = $('#project-modal');
const closeModal = () => {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { if (!modal.classList.contains('open')) modal.hidden = true; }, 240);
};
const openModal = (key) => {
  const p = PROJECTS_DATA[key];
  if (!p) return;
  $('#pm-badge').textContent = p.badge;
  $('#pm-title').textContent = p.title;
  $('#pm-about').textContent = p.about;
  $('#pm-features').innerHTML = p.features.map((f) => `<div class="bento-item"><div class="bento-title">${f.icon} ${f.name}</div><p class="bento-desc">${f.desc}</p></div>`).join('');
  $('#pm-tech').innerHTML = p.tech.map((t) => `<li>${t}</li>`).join('');
  $('#pm-actions').innerHTML = `<a class="btn" href="${p.live}" target="_blank" rel="noopener noreferrer">Live Demo</a>${p.repo ? `<a class="btn ghost" href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''}`;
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
