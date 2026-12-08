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
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'SymPy', 'PyMuPDF / pypdf', 'Groq API', 'WebGL', 'HTML5 Canvas', 'Render + Vercel'],
    about: 'A full-stack JEE Main + Advanced Physics learning space combining a 2-stage AI + symbolic Python/SymPy solver, all 14 Class 11 chapters with 3D flip flashcards, real-time Canvas physics simulations, WebGL cosmic visuals, and bilingual EN/HI support.',
    features: [
      'Multimodal Quick Solve: Type/paste Physics problems, drag-and-drop up to 4 files (images/PDFs up to 10 MB each), or paste screenshots via Ctrl+V; PDFs parsed for both text (pypdf) and page images (PyMuPDF)',
      '2-Stage Hybrid Pipeline (groq_bridge.py + core.py): AI extracts chapter, topic, given quantities, and target symbols; Python + SymPy executes deterministic chapter functions (e.g. atwood_machine, Work_done_variable, x_from_v) to avoid LLM arithmetic errors',
      'Auto Unit & Constant Handling: Normalizes SI units and angles (deg → rad) and injects constants (g, G, R, k_B, N_A, P_atm, σ)',
      'Step-by-Step Math Rendering: Given chips, Find targets, Gold Answer card, numbered solution steps (Formula, Rearrange, Substitute, Simplify, Result, Integration, Limits) with stacked fractions & Greek/vector symbols, plus Try similar & Save to revise (localStorage)',
      'Complete Class 11 Curriculum (14 Chapters): Searchable browser, Formula Sheets, 3D Flip Flashcards, Simulation links, and Home Discovery Cards (Continue, 20 shuffled JEE Examples, Important Formula)',
      'Interactive Physics Simulations Lab: Real-time HTML5 Canvas labs with 280ms input tweening — Vernier Calipers, Screw Gauge, Double Wedge, Pendulum in Lift, Elastic/Inelastic/Oblique Collisions, and 7 Moment of Inertia Shapes',
      'Accretion UI, WebGL & Bilingual (EN/HI): WebGL cosmic intro & mouse-reactive black-hole solve vortex, Dark/Light Accretion themes, EN/HI toggle, and responsive mobile drawer/bottom bar',
      'Production Split Architecture: ThreadingHTTPServer (app_server.py) with POST /api/solve, GET /health, CORS, and Vercel Frontend + Render Backend wake-up ping'
    ]
  },
  selvi: {
    badge: 'AI Assistant',
    title: 'Selvi: AI Chat Assistant',
    live: 'https://selviai.vercel.app/',
    repo: 'https://github.com/yatharth-kaushik/SelviAi',
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'Vercel Serverless', 'Groq / OpenAI / Gemini', 'edge-tts', 'Google Identity Services'],
    about: 'A full-stack conversational AI web app featuring a dual-theme floating 3D-styled glass "S" orb UI, multi-provider LLM streaming (Groq, OpenAI, Gemini), neural bilingual TTS (Swara/Madhur/Ava/Emma), Live Voice Call mode, sandboxed HTML/SVG previews, and serverless rate-limited APIs.',
    features: [
      'Dual-Theme Floating Orb UI: Dark Cosmic Obsidian & Light Lavender-Ivory themes, Cyber Sri Yantra emblem, reactive glass "S" orb (idle, thinking, speaking, listening), and 4 preloaded Swara MP3 intro clips with FLIP glide skip',
      'Multi-Provider AI & BYOK Auto-Detection: Out-of-the-box /api/chat proxy plus Bring Your Own Key (gsk_ → Groq, sk- → OpenAI, AIza → Gemini) supporting GPT-OSS 120B/20B, Llama 3.3 70B, GPT-4o, o4-mini, and Gemini 2.5 Flash/Pro with real-time SSE streaming',
      'Neural Bilingual TTS & Live Call (api/tts.py): edge-tts voices (Swara, Ava, Emma, Neerja, Madhur) with browser fallback, smart Hinglish-to-Devanagari TTS normalization, mic voice input, and hands-free Live Voice Call loop',
      'Chat Power Features: Markdown + scrollable code blocks with Copy & live sandboxed HTML/SVG ▶ Preview, file/image attachments (vision routing), ✨ Prompt Polish, Slash Commands (/hindi, /hinglish, /explain, /fix, /roast, /summarize), Ctrl+K Command Palette, Personas, and .md Export',
      'Auth, Security & Hosting: Google Sign-In & Guest mode, Profile drawer with custom photo upload, RAM-only session privacy, per-IP sliding-window rate limiting (20 req/60s), and native Vercel Python serverless functions (api/chat.py, api/tts.py)'
    ]
  },
  ams: {
    badge: 'EdTech · Web App',
    title: 'Attendance Management System',
    live: 'https://attendance-management-sytem-ams.netlify.app/',
    repo: 'https://github.com/yatharth-kaushik/Attendance-Management-System-Web-App',
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage', 'CSS Print (@media print)'],
    about: 'A full-featured, admin-authenticated Attendance Management System (AMS) with a dark indigo sidebar, frosted-glass sticky header, real-time KPI analytics, cascade-safe CRUD, dual-mode CSV export, isolated print reports, and XSS-sanitized DOM rendering.',
    features: [
      'Authentication Flow: Admin login gate toggling #loginPage and #app via isLoggedIn(), inline error & 3s toast feedback, and clean form reset on logout',
      'Real-Time KPI Dashboard: Dynamic cards from localStorage — Total Students, Total Subjects (12 configured), Today’s Attendance %, and Overall Attendance %',
      'Student Management: Unique case-insensitive roll validation (findStudentByRoll()), simultaneous Branch/Roll/Name filtering, Edit modal with locked roll number, and cascade delete (deleteStudent(id))',
      'Mark Attendance: DD-MM-YYYY date badge, pre-fill & duplicate-safe re-editing via findAttendanceRecord(), Mark All Present / Absent bulk controls, and full selection validation',
      'Dual-Mode Records & CSV Export: Aggregate (per-subject totals) & Detailed (newest-first via parseDMY()) views with 5 live filters + Clear Filters, and Blob CSV export (exportRecordsToCSV()) with quote escaping',
      'Individual Student Report & Print Isolation: Exact roll lookup with 3-tier breakdown across 12 subjects and @media print isolation hiding navigation so only #printArea prints',
      'Security & Architecture: escapeHtml() XSS sanitization on all dynamic HTML, subtle @keyframes animations, and modular localStorage functions ready for REST API swap'
    ]
  },
  bank: {
    badge: 'FinTech · Web App',
    title: 'MyBank: Banking System',
    live: 'https://banking-system-bs.netlify.app/',
    repo: 'https://github.com/yatharth-kaushik/Banking-System-Web-App',
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage', 'Intl / en-IN Formatting'],
    about: 'A full-featured glassmorphic digital banking web app (MyBank) featuring collision-free 10-digit account generation, 4-digit PIN security, atomic dual-account fund transfers, overdraft protection, real-time en-IN INR formatting, and complete transaction ledgers.',
    features: [
      'Onboarding & Auth: Collision-free 10-digit account creation (generateAccountNumber()), 4-digit PIN validation (/^\\d{4}$/), session persistence via getCurrentUser(), and real-time numeric input sanitization (/\\D/g)',
      'Dashboard Overview: Personalized greeting with 4 live KPI cards — Current Balance (en-IN INR via formatCurrency()), Total Deposits, Total Withdrawals, and Total Transactions — plus Quick Actions & 5 most recent transactions',
      'Core Banking Operations: Dedicated Check Balance, Deposit Money (> 0, logs balanceAfter), and Withdraw Money with overdraft protection ("Insufficient Balance!" error toast)',
      'Atomic Fund Transfers: Validates 10-digit recipient account, blocks self-transfers, verifies balance & recipient, and writes paired ledger entries ("Transfer Sent" & "Transfer Received")',
      'Transaction History & Profile: Newest-first chronological ledger with color-coded Type badges & en-IN timestamps, initial-letter Account Details card, and Change PIN verification persisted to mybank_accounts'
    ]
  },
  expense: {
    badge: 'Productivity · Analytics',
    title: 'Personal Expense Tracker',
    live: 'https://personal-expense-tracker-pes.netlify.app/',
    repo: 'https://github.com/yatharth-kaushik/Personal-Expense-Tracker-Web-App',
    tech: ['HTML5', 'CSS3 (Conic Donut & Bar Charts)', 'Vanilla JS', 'LocalStorage', 'Intl / en-IN Formatting'],
    about: 'A multi-view personal finance dashboard featuring pure CSS 12-month bar charts and conic-gradient donut analytics, multi-criteria filtering, contiguous ID renumbering, CSV export, and 3-way synchronized light/dark theming.',
    features: [
      'Dashboard: Time-of-day greeting (renderGreeting()), 4 KPI cards via calculateOverallStats() (Total Spending in en-IN INR, This Month, Number of Expenses, Average Expense), plus 5 most recent entries & top 5 categories',
      'Expense Management: Prefilled todayISO() form with custom .field-error validation, chained search + Category/Month/Year + Min/Max Amount filters, Edit modal, and sequential ID renumbering on delete',
      'Monthly Summary: Period selector with 5-card metrics (Total, Count, Average, Highest, Lowest) and a pure CSS 12-Month Bar Chart (renderMonthlyBarChart()) with proportional scaling & .active-bar highlight',
      'Category Analysis: Pure CSS conic-gradient Donut Chart (renderDonutChart()) with grand total hole overlay, color-coded legend, and all 9 categories with animated .progress-fill bars',
      'Settings & Data Portability: 3-way synced Dark/Light mode (applyTheme()), quote-escaped CSV export (exportExpensesToCSV()), and Clear All Data confirmation via #deleteModal'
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
