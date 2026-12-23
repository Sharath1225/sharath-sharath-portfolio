// ============================================================
// SCROLL RESTORATION — always start at home
// ============================================================
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (!window.location.hash) {
  window.addEventListener('pageshow', () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, { once: true });
}

// ============================================================
// NAV — sticky border on scroll
// ============================================================
const nav = document.getElementById('nav');
if (nav) {
  const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
}

// ============================================================
// MOBILE MENU
// ============================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  const closeMobileMenu = () => {
    navLinks.classList.remove('open');
    document.body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    document.body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMobileMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 834) closeMobileMenu();
  });
}

// ============================================================
// TYPING EFFECT
// ============================================================
const roles = ['Python Developer', 'AI / ML Enthusiast', 'Full-Stack Builder', 'MCA Student'];
const typedEl = document.getElementById('typed');
let roleIndex = 0, charIndex = 0, deleting = false;
function type() {
  if (!typedEl) return;
  const current = roles[roleIndex];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) { deleting = true; setTimeout(type, 1600); return; }
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(type, deleting ? 40 : 90);
}
type();

// ============================================================
// SCROLL REVEAL
// ============================================================
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
revealEls.forEach((el) => { if (revealObserver) revealObserver.observe(el); else el.classList.add('in'); });
document.querySelectorAll('.project.reveal').forEach((el, i) => { el.style.transitionDelay = `${i * 80}ms`; });

// ============================================================
// YEAR
// ============================================================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ============================================================
// NEURAL NETWORK HERO CANVAS
// ============================================================
(function () {
  const canvas = document.getElementById('neural');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, nodes = [];
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const NODE_COUNT = isMobile ? 26 : 55;
  const LINK_DIST  = isMobile ? 100 : 130;
  const MOUSE_DIST = 160;
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    w = rect.width; h = rect.height;
    if (nodes.length === 0) initNodes();
  }
  function initNodes() {
    nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.6 + 1
      });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        const d = Math.hypot(dx, dy);
        if (d < LINK_DIST) {
          const alpha = (1 - d / LINK_DIST) * 0.22;
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }
    nodes.forEach((n) => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      const dx = n.x - mouse.x, dy = n.y - mouse.y;
      const d = Math.hypot(dx, dy) || 1;
      if (d < MOUSE_DIST) {
        const force = (MOUSE_DIST - d) / MOUSE_DIST;
        n.x += (dx / d) * force * 1.4;
        n.y += (dy / d) * force * 1.4;
      }
      ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
  resize();
  draw();
})();

// ============================================================
// MOTION TOKENS
// ============================================================
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const IS_TOUCH = window.matchMedia('(hover: none)').matches;

// Scroll progress bar
(function () {
  const bar = document.getElementById('progressBar');
  if (!bar) return;
  let ticking = false;
  function update() {
    const top = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (top / docH) * 100 : 0;
    bar.style.width = pct.toFixed(2) + '%';
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
})();

// Stat count-up
(function () {
  if (REDUCED_MOTION) return;
  const stats = document.querySelectorAll('.stat strong[data-target]');
  if (!stats.length) return;
  function animate(el) {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(tick);
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { animate(entry.target); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  stats.forEach((el) => { el.textContent = '0' + (el.dataset.suffix || ''); obs.observe(el); });
})();

// 3D tilt project cards
(function () {
  if (REDUCED_MOTION || IS_TOUCH) return;
  const cards = document.querySelectorAll('.project');
  const MAX_TILT = 6;
  cards.forEach((card) => {
    let raf = null;
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.width / 2, cy = rect.height / 2;
      const x = e.clientX - rect.left - cx;
      const y = e.clientY - rect.top - cy;
      const rotY = (x / cx) * MAX_TILT;
      const rotX = -(y / cy) * MAX_TILT;
      card.classList.add('tilting');
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform =
          `perspective(900px) rotateX(${rotX.toFixed(2)}deg) ` +
          `rotateY(${rotY.toFixed(2)}deg) translateY(-6px)`;
      });
    });
    card.addEventListener('mouseleave', () => {
      if (raf) cancelAnimationFrame(raf);
      card.classList.remove('tilting');
      card.style.transform = '';
    });
  });
})();

// Magnetic buttons
(function () {
  if (REDUCED_MOTION || IS_TOUCH) return;
  const buttons = document.querySelectorAll('.btn');
  const MAX_PULL = 6;
  buttons.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const px = ((e.clientX - rect.left - rect.width / 2) / rect.width) * MAX_PULL;
      const py = ((e.clientY - rect.top - rect.height / 2) / rect.height) * MAX_PULL;
      btn.classList.add('magnetic');
      btn.style.transform = `translate(${px.toFixed(2)}px, ${py.toFixed(2)}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.classList.remove('magnetic');
      btn.style.transform = '';
    });
  });
})();

// Timeline progressive draw
(function () {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;
  let ticking = false;
  function update() {
    const rect = timeline.getBoundingClientRect();
    const vh = window.innerHeight;
    const startPoint = vh * 0.9;
    const endPoint = vh * 0.3;
    const total = rect.height + (startPoint - endPoint);
    let progress = (startPoint - rect.top) / total;
    progress = Math.max(0, Math.min(1, progress));
    timeline.style.setProperty('--progress', (progress * 100).toFixed(2) + '%');
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// ============================================================
// COMMAND PALETTE + STATUS BAR
// ============================================================
(function () {
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const I = (p) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const ICONS = {
    home: I('<path d="M3 10.5 12 3l9 7.5V21H3z"/>'),
    user: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
    zap: I('<path d="M13 2 3 14h8l-1 8 10-12h-8z"/>'),
    folder: I('<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    book: I('<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h12"/>'),
    mail: I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    link: I('<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>'),
    copy: I('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
  };
  const EMAIL = 'sharathdevadiga130@gmail.com';
  const commands = [
    { label: 'Home', hint: 'section', icon: 'home', action: () => go('home') },
    { label: 'About', hint: 'section', icon: 'user', action: () => go('about') },
    { label: 'Skills', hint: 'section', icon: 'zap', action: () => go('skills') },
    { label: 'Projects', hint: 'section', icon: 'folder', action: () => go('projects') },
    { label: 'Education', hint: 'section', icon: 'book', action: () => go('education') },
    { label: 'Certificates', hint: 'section', icon: 'book', action: () => go('certificates') },
    { label: 'Hackathon Certificates', hint: 'section', icon: 'book', action: () => go('hackathon-certificates') },
    { label: 'Contact', hint: 'section', icon: 'mail', action: () => go('contact') },
    { label: 'Email Sharath', hint: 'action', icon: 'mail', action: () => location.href = 'mailto:' + EMAIL },
    { label: 'Copy Email', hint: 'action', icon: 'copy', action: () => copyText(EMAIL, 'Email copied') },
    { label: 'Open LinkedIn', hint: 'action', icon: 'link', action: () => window.open('https://www.linkedin.com/in/sharath-sharath', '_blank') },
    { label: 'Open GitHub', hint: 'action', icon: 'link', action: () => window.open('https://github.com/Sharath1225', '_blank') },
  ];
  function go(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  }
  function toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 1800);
  }
  function copyText(text, msg) {
    const done = () => toast(msg);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  const palette = document.getElementById('palette');
  const input = document.getElementById('paletteInput');
  const list = document.getElementById('paletteList');
  if (!palette || !input || !list) return;

  let filtered = [...commands];
  let activeIndex = 0;
  function render() {
    list.innerHTML = '';
    if (!filtered.length) { list.innerHTML = '<li class="palette__empty">No results</li>'; return; }
    filtered.forEach((c, i) => {
      const li = document.createElement('li');
      li.className = 'palette__item' + (i === activeIndex ? ' active' : '');
      li.innerHTML =
        `<span class="p-icon">${ICONS[c.icon] || ''}</span>` +
        `<span class="p-label">${c.label}</span>` +
        `<span class="p-hint">${c.hint}</span>`;
      li.addEventListener('mouseenter', () => { activeIndex = i; updateActive(); });
      li.addEventListener('click', () => { closePalette(); c.action(); });
      list.appendChild(li);
    });
  }
  function updateActive() {
    [...list.querySelectorAll('.palette__item')].forEach((el, i) => {
      el.classList.toggle('active', i === activeIndex);
      if (i === activeIndex) el.scrollIntoView({ block: 'nearest' });
    });
  }
  function openPalette() {
    palette.classList.add('open');
    palette.setAttribute('aria-hidden', 'false');
    document.body.classList.add('palette-open');
    input.value = ''; filtered = [...commands]; activeIndex = 0; render();
    setTimeout(() => input.focus(), 60);
  }
  function closePalette() {
    palette.classList.remove('open');
    palette.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('palette-open');
    input.blur();
  }
  function applyFilter(q) {
    q = q.trim().toLowerCase();
    filtered = !q ? [...commands] : commands.filter(c =>
      c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    activeIndex = 0; render();
  }
  input.addEventListener('input', () => applyFilter(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); activeIndex = Math.min(activeIndex + 1, filtered.length - 1); updateActive(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); activeIndex = Math.max(activeIndex - 1, 0); updateActive(); }
    else if (e.key === 'Enter') { e.preventDefault(); const c = filtered[activeIndex]; if (c) { closePalette(); c.action(); } }
    else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
  });
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea';
    const isOpen = palette.classList.contains('open');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); isOpen ? closePalette() : openPalette();
    } else if (e.key === 'Escape' && isOpen) closePalette();
    else if (e.key === '/' && !typing && !isOpen) { e.preventDefault(); openPalette(); }
  });
  palette.querySelector('[data-close]')?.addEventListener('click', closePalette);

  // STATUS BAR
  const sbSection = document.getElementById('sbSection');
  const sbScroll = document.getElementById('sbScroll');
    const sectionIds = ['home', 'about', 'skills', 'projects', 'education', 'certificates', 'hackathon-certificates', 'contact'];
  const sectionEls = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  if (sbSection && sectionEls.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) sbSection.textContent = `~/portfolio/${entry.target.id}.md`;
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    sectionEls.forEach(el => obs.observe(el));
  }
  if (sbScroll) {
    let ticking = false;
    const update = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.round((window.scrollY / docH) * 100) : 0;
      sbScroll.textContent = pct;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }
})();

// ============================================================
// CERTIFICATES CAROUSEL
// ============================================================
(function () {
  const carousel = document.getElementById('certCarousel');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('.cert-slide')];
  const dotsWrap = document.getElementById('certDots');
  const prevBtn = document.getElementById('certPrev');
  const nextBtn = document.getElementById('certNext');
  if (!slides.length || !dotsWrap) return;

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const AUTOPLAY_MS = 3200;
  let active = 0, autoTimer = null, paused = false;
  let touchStartX = 0, touchStartY = 0, touching = false, swipeDetected = false;

  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'cert-dot';
    d.setAttribute('aria-label', `Go to certificate ${i + 1}`);
    d.addEventListener('click', () => { goTo(i); restartAuto(); });
    dotsWrap.appendChild(d);
  });
  const dots = [...dotsWrap.children];

  function offsets() {
    const w = window.innerWidth, h = window.innerHeight;
    if (h <= 500 && w > h && w <= 1024) return { x1: '50%', x2: '100%', z1: '-70px', z2: '-140px', r1: '12deg', r2: '20deg' };
    if (w <= 360) return { x1: '46%', x2: '96%', z1: '-80px', z2: '-160px', r1: '12deg', r2: '20deg' };
    if (w <= 640) return { x1: '54%', x2: '104%', z1: '-95px', z2: '-190px', r1: '15deg', r2: '23deg' };
    if (w <= 834) return { x1: '60%', x2: '112%', z1: '-110px', z2: '-220px', r1: '18deg', r2: '26deg' };
    if (w <= 1024) return { x1: '66%', x2: '118%', z1: '-125px', z2: '-250px', r1: '20deg', r2: '28deg' };
    return { x1: '72%', x2: '120%', z1: '-140px', z2: '-280px', r1: '22deg', r2: '30deg' };
  }

  function update() {
    const o = offsets();
    slides.forEach((el, i) => {
      const offset = i - active;
      el.dataset.offset = offset;
      if (offset === 0) {
        el.style.transform = 'translate(-50%, -50%) translateX(0) translateZ(0) rotateY(0deg) scale(1)';
        el.style.opacity = '1'; el.style.zIndex = '10'; el.style.pointerEvents = 'auto';
      } else if (offset === 1) {
        el.style.transform = `translate(-50%, -50%) translateX(${o.x1}) translateZ(${o.z1}) rotateY(-${o.r1}) scale(.86)`;
        el.style.opacity = '.55'; el.style.zIndex = '5'; el.style.pointerEvents = 'auto';
      } else if (offset === -1) {
        el.style.transform = `translate(-50%, -50%) translateX(-${o.x1}) translateZ(${o.z1}) rotateY(${o.r1}) scale(.86)`;
        el.style.opacity = '.55'; el.style.zIndex = '5'; el.style.pointerEvents = 'auto';
      } else if (offset === 2) {
        el.style.transform = `translate(-50%, -50%) translateX(${o.x2}) translateZ(${o.z2}) rotateY(-${o.r2}) scale(.7)`;
        el.style.opacity = '0'; el.style.zIndex = '1'; el.style.pointerEvents = 'none';
      } else if (offset === -2) {
        el.style.transform = `translate(-50%, -50%) translateX(-${o.x2}) translateZ(${o.z2}) rotateY(${o.r2}) scale(.7)`;
        el.style.opacity = '0'; el.style.zIndex = '1'; el.style.pointerEvents = 'none';
      } else {
        el.style.opacity = '0'; el.style.zIndex = '0'; el.style.pointerEvents = 'none';
      }
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === active));
  }
  function goTo(i) { const n = slides.length; active = ((i % n) + n) % n; update(); }
  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  slides.forEach((el, i) => {
    el.addEventListener('click', () => {
      if (swipeDetected) { swipeDetected = false; return; }
      if (i !== active) { goTo(i); restartAuto(); return; }
      const url = el.dataset.certUrl;
      if (!url || url.includes('REPLACE_WITH')) {
        if (typeof window.__certToast === 'function') window.__certToast('Certificate link coming soon');
        return;
      }
      if (typeof window.__openCertModal === 'function') window.__openCertModal(el);
    });
  });

  prevBtn?.addEventListener('click', () => { prev(); restartAuto(); });
  nextBtn?.addEventListener('click', () => { next(); restartAuto(); });

  function startAuto() {
    if (RM) return;
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => { if (!paused) next(); }, AUTOPLAY_MS);
  }
  function restartAuto() { startAuto(); }

  carousel.addEventListener('mouseenter', () => { paused = true; });
  carousel.addEventListener('mouseleave', () => { paused = false; });
  carousel.addEventListener('focusin', () => { paused = true; });
  carousel.addEventListener('focusout', () => { paused = false; });

  carousel.setAttribute('tabindex', '0');
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); restartAuto(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); restartAuto(); }
  });

  carousel.addEventListener('touchstart', (e) => {
    touching = true; swipeDetected = false;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    paused = true;
  }, { passive: true });
  carousel.addEventListener('touchmove', (e) => {
    if (!touching) return;
    const dx = e.touches[0].clientX - touchStartX;
    const dy = e.touches[0].clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      touching = false; swipeDetected = true;
      dx < 0 ? next() : prev();
      restartAuto();
    }
  }, { passive: true });
  carousel.addEventListener('touchend', () => { touching = false; paused = false; }, { passive: true });

  let resizeRaf = null;
  window.addEventListener('resize', () => {
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(update);
  });

  update();
  startAuto();
})();

// ============================================================
// CERTIFICATE MODAL
// ============================================================
(function () {
  const modal = document.getElementById('certModal');
  if (!modal) return;
  const viewer = document.getElementById('certModalViewer');
  const titleEl = document.getElementById('certModalTitle');
  const badgeEl = document.getElementById('certModalBadge');
  const openLink = document.getElementById('certModalOpen');
  const closeBtn = document.getElementById('certModalClose');
  let lastFocus = null;

  function toEmbed(url) {
    const gd1 = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
    if (gd1) return { kind: 'iframe', src: `https://drive.google.com/file/d/${gd1[1]}/preview` };
    const gd2 = url.match(/drive\.google\.com\/open\?id=([^&#]+)/);
    if (gd2) return { kind: 'iframe', src: `https://drive.google.com/file/d/${gd2[1]}/preview` };
    if (/\.(png|jpe?g|webp|gif|svg)(\?|#|$)/i.test(url)) return { kind: 'img', src: url };
    return { kind: 'iframe', src: url };
  }
  function open(slide) {
    const url = slide.dataset.certUrl;
    if (!url) return;
    const title = slide.querySelector('.cert-slide__title')?.textContent?.trim() || 'Certificate';
    const badge = slide.querySelector('.cert-slide__badge')?.textContent?.trim() || '';
    const embed = toEmbed(url);
    titleEl.textContent = title;
    badgeEl.textContent = badge;
    openLink.href = url;
    viewer.innerHTML = '';
    if (embed.kind === 'img') {
      const img = document.createElement('img');
      img.src = embed.src; img.alt = `${title} certificate`; img.loading = 'eager';
      viewer.appendChild(img);
      viewer.classList.add('is-image');
    } else {
      const iframe = document.createElement('iframe');
      iframe.src = embed.src; iframe.title = `${title} certificate`;
      iframe.setAttribute('allow', 'autoplay; fullscreen');
      iframe.setAttribute('allowfullscreen', '');
      viewer.appendChild(iframe);
      viewer.classList.remove('is-image');
    }
    lastFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cert-modal-open');
    closeBtn?.focus();
  }
  function close() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cert-modal-open');
    viewer.innerHTML = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  closeBtn?.addEventListener('click', close);
  modal.querySelector('[data-close]')?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });
  window.__openCertModal = open;
  window.__certToast = function (msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 1800);
  };
})();


// ============================================================
// HACKATHON CERTIFICATES CAROUSEL (second carousel)
// ============================================================
(function () {
  const carousel = document.getElementById('hackCertCarousel');
  if (!carousel) return;

  const slides   = [...carousel.querySelectorAll('.cert-slide')];
  const dotsWrap = document.getElementById('hackCertDots');
  const prevBtn  = document.getElementById('hackCertPrev');
  const nextBtn  = document.getElementById('hackCertNext');
  if (!slides.length || !dotsWrap) return;

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const AUTOPLAY_MS = 3200;

  let active = 0;
  let autoTimer = null;
  let paused = false;
  let touchStartX = 0, touchStartY = 0, touching = false;
  let swipeDetected = false;

  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'cert-dot';
    d.setAttribute('aria-label', `Go to hackathon certificate ${i + 1}`);
    d.addEventListener('click', () => { goTo(i); restartAuto(); });
    dotsWrap.appendChild(d);
  });
  const dots = [...dotsWrap.children];

  function offsets() {
    const w = window.innerWidth, h = window.innerHeight;
    if (h <= 500 && w > h && w <= 1024) return { x1: '50%', x2: '100%', z1: '-70px', z2: '-140px', r1: '12deg', r2: '20deg' };
    if (w <= 360) return { x1: '46%', x2: '96%', z1: '-80px', z2: '-160px', r1: '12deg', r2: '20deg' };
    if (w <= 640) return { x1: '54%', x2: '104%', z1: '-95px', z2: '-190px', r1: '15deg', r2: '23deg' };
    if (w <= 834) return { x1: '60%', x2: '112%', z1: '-110px', z2: '-220px', r1: '18deg', r2: '26deg' };
    if (w <= 1024) return { x1: '66%', x2: '118%', z1: '-125px', z2: '-250px', r1: '20deg', r2: '28deg' };
    return { x1: '72%', x2: '120%', z1: '-140px', z2: '-280px', r1: '22deg', r2: '30deg' };
  }

  function update() {
    const o = offsets();
    slides.forEach((el, i) => {
      const offset = i - active;
      el.dataset.offset = offset;
      if (offset === 0) {
        el.style.transform = 'translate(-50%, -50%) translateX(0) translateZ(0) rotateY(0deg) scale(1)';
        el.style.opacity = '1'; el.style.zIndex = '10'; el.style.pointerEvents = 'auto';
      } else if (offset === 1) {
        el.style.transform = `translate(-50%, -50%) translateX(${o.x1}) translateZ(${o.z1}) rotateY(-${o.r1}) scale(.86)`;
        el.style.opacity = '.55'; el.style.zIndex = '5'; el.style.pointerEvents = 'auto';
      } else if (offset === -1) {
        el.style.transform = `translate(-50%, -50%) translateX(-${o.x1}) translateZ(${o.z1}) rotateY(${o.r1}) scale(.86)`;
        el.style.opacity = '.55'; el.style.zIndex = '5'; el.style.pointerEvents = 'auto';
      } else if (offset === 2) {
        el.style.transform = `translate(-50%, -50%) translateX(${o.x2}) translateZ(${o.z2}) rotateY(-${o.r2}) scale(.7)`;
        el.style.opacity = '0'; el.style.zIndex = '1'; el.style.pointerEvents = 'none';
      } else if (offset === -2) {
        el.style.transform = `translate(-50%, -50%) translateX(-${o.x2}) translateZ(${o.z2}) rotateY(${o.r2}) scale(.7)`;
        el.style.opacity = '0'; el.style.zIndex = '1'; el.style.pointerEvents = 'none';
      } else {
        el.style.opacity = '0'; el.style.zIndex = '0'; el.style.pointerEvents = 'none';
      }
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === active));
  }

  function goTo(i) { const n = slides.length; active = ((i % n) + n) % n; update(); }
  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  slides.forEach((el, i) => {
    el.addEventListener('click', () => {
      if (swipeDetected) { swipeDetected = false; return; }
      if (i !== active) { goTo(i); restartAuto(); return; }
      const url = el.dataset.certUrl;
      if (!url || url.includes('REPLACE_WITH')) {
        if (typeof window.__certToast === 'function') window.__certToast('Hackathon certificate coming soon');
        return;
      }
      if (typeof window.__openCertModal === 'function') window.__openCertModal(el);
    });
  });

  prevBtn?.addEventListener('click', () => { prev(); restartAuto(); });
  nextBtn?.addEventListener('click', () => { next(); restartAuto(); });

  function startAuto() {
    if (RM) return;
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => { if (!paused) next(); }, AUTOPLAY_MS);
  }
  function restartAuto() { startAuto(); }

  carousel.addEventListener('mouseenter', () => { paused = true; });
  carousel.addEventListener('mouseleave', () => { paused = false; });
  carousel.addEventListener('focusin', () => { paused = true; });
  carousel.addEventListener('focusout', () => { paused = false; });

  carousel.setAttribute('tabindex', '0');
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); restartAuto(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); restartAuto(); }
  });

  carousel.addEventListener('touchstart', (e) => {
    touching = true; swipeDetected = false;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    paused = true;
  }, { passive: true });
  carousel.addEventListener('touchmove', (e) => {
    if (!touching) return;
    const dx = e.touches[0].clientX - touchStartX;
    const dy = e.touches[0].clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      touching = false; swipeDetected = true;
      dx < 0 ? next() : prev();
      restartAuto();
    }
  }, { passive: true });
  carousel.addEventListener('touchend', () => { touching = false; paused = false; }, { passive: true });

  let resizeRaf = null;
  window.addEventListener('resize', () => {
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(update);
  });

  update();
  startAuto();
})();

// ============================================================
// POINTER PARALLAX FOR SVG BACKGROUND
// ============================================================
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduceMotion || !finePointer) return;
  const layers = Array.from(document.querySelectorAll('.bg-svg'));
  if (!layers.length) return;
  let frame = 0, targetX = 0, targetY = 0, currentX = 0, currentY = 0;
  window.addEventListener('pointermove', (event) => {
    targetX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 10;
    targetY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 8;
    if (!frame) frame = requestAnimationFrame(renderParallax);
  }, { passive: true });
  window.addEventListener('pointerleave', () => {
    targetX = 0; targetY = 0;
    if (!frame) frame = requestAnimationFrame(renderParallax);
  }, { passive: true });
  function renderParallax() {
    frame = 0;
    currentX += (targetX - currentX) * 0.055;
    currentY += (targetY - currentY) * 0.055;
    layers.forEach((layer, index) => {
      const depth = (index + 1) * 0.12;
      layer.style.setProperty('--bg-shift-x', `${(currentX * depth).toFixed(2)}px`);
      layer.style.setProperty('--bg-shift-y', `${(currentY * depth).toFixed(2)}px`);
    });
    if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
      frame = requestAnimationFrame(renderParallax);
    }
  }
})();

// ============================================================
// JARVIS LOADER
// ============================================================
(function () {
  const loader = document.getElementById('jarvisLoader');
  if (!loader) return;
  const percentEl = document.getElementById('jlPercent');
  const statusEl = document.getElementById('jlStatus');
  const barEl = document.getElementById('jlBar');
  const statuses = [
    'Initializing core systems...',
    'Loading neural network...',
    'Calibrating sensors...',
    'Compiling assets...',
    'Establishing secure link...',
    'Systems online'
  ];
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MIN_DURATION = RM ? 100 : 900;
  const startTime = Date.now();
  let pageLoaded = document.readyState === 'complete';
  let done = false, lastStatus = '';
  if (!pageLoaded) window.addEventListener('load', () => { pageLoaded = true; }, { once: true });

  setTimeout(() => {
    if (!done) { done = true; finishLoader(); }
  }, 1800);

  function tick() {
    if (done) return;
    const elapsed = Date.now() - startTime;
    const t = Math.min(elapsed / MIN_DURATION, 1);
    const eased = 1 - Math.pow(1 - t, 2);
    let progress;
    if (t < 1) progress = eased * 85;
    else if (!pageLoaded) progress = 85 + Math.min((elapsed - MIN_DURATION) / 2000, 1) * 10;
    else progress = 85 + Math.min((elapsed - MIN_DURATION) / 400, 1) * 15;
    if (progress >= 99.5) { progress = 100; done = true; }
    if (percentEl) percentEl.textContent = Math.floor(progress) + '%';
    if (barEl) barEl.style.width = progress + '%';
    if (statusEl) {
      const idx = Math.min(Math.floor(progress / 17), statuses.length - 1);
      const s = statuses[idx];
      if (s !== lastStatus) { lastStatus = s; statusEl.textContent = s; }
    }
    if (done) { setTimeout(finishLoader, 400); return; }
    requestAnimationFrame(tick);
  }
  function finishLoader() {
    loader.classList.add('done');
    document.body.classList.remove('loading');
    document.getElementById('home')?.classList.add('home-ready');
    setTimeout(() => { if (loader.parentNode) loader.remove(); }, 1000);
  }
  document.body.classList.add('loading');
  requestAnimationFrame(tick);
})();

// ============================================================
// ACTIVE NAV LINK HIGHLIGHT (scroll spy)
// ============================================================
(function () {
  const links = [...document.querySelectorAll('.nav__links a[href^="#"]')];
  if (!links.length) return;

  const idMap = new Map();
  links.forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) idMap.set(id, a);
  });
  if (!idMap.size) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((a) => a.classList.remove('active'));
        const a = idMap.get(entry.target.id);
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

  idMap.forEach((_a, id) => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });
})();
