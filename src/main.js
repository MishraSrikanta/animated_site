import './style.css';
import terminatorVideo from '../assets/terminator.mp4';
import cameraVideo from '../assets/camera.mp4';

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;
  const root = document.documentElement;

  // ===================== THEME SECTIONS =====================
  const FLOWER_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260616_212935_bbf608da-62d1-4f25-9be4-c346e4d09cc8.mp4';

  const THEMES = {
    flower: {
      label: 'Flower',
      video: FLOWER_URL,
      accent: '#2C5C88',
      accentBright: '#4f9fd6',
      glow: '79,159,214',
      spot: '79,159,214',
      particle: '120,170,210',
      brand: 'veldara',
      navLinks: ['Guides', 'Journal'],
      subtitle: 'Our Purpose',
      pre: 'Instantly craft immersive',
      hl: '3D worlds',
      post: 'on the web.',
      code: 'npm i @veldara/core',
      cta: 'Get Started',
      cards: [
        { num: '01', title: 'Explore Veldara', text: "Veldara merges the elegance of Svelte 5 with the depth of Three.js within easy reach. It's crafted to be robust and adaptable while remaining intuitive and simple to grasp." },
        { num: '02', title: 'Unlock Three.js', text: 'The web is growing increasingly dimensional. At its heart, Veldara offers a composable declarative API for building performant Three.js experiences on the web.' },
        { num: '03', title: 'Connect Everything', text: 'Veldara ships with tooling for physics, XR, animation, layouting, model loading, and extensive utilities to make building compelling 3D apps for the web effortless.' }
      ],
      presenting: 'Presenting',
      productName: 'Veldara 8'
    },
    terminator: {
      label: 'Terminator',
      video: terminatorVideo,
      accent: '#7a1512',
      accentBright: '#ff3b30',
      glow: '255,59,48',
      spot: '255,59,48',
      particle: '255,90,70',
      brand: 'skynet',
      navLinks: ['Directives', 'Logs'],
      subtitle: 'System Online',
      pre: 'Judgment day for',
      hl: 'legacy systems',
      post: 'has arrived.',
      code: 'npm i @skynet/neural-core',
      cta: 'Initialize',
      cards: [
        { num: '01', title: 'Deploy Skynet', text: 'Skynet fuses a self-aware neural net with combat-grade hardware control. Built to be relentless, autonomous, and impossible to take offline once activated.' },
        { num: '02', title: 'Command the Grid', text: 'The battlefield is increasingly automated. At its core, Skynet provides a tactical API for orchestrating drones, sentries, and HK units in real time.' },
        { num: '03', title: 'Terminate Inefficiency', text: 'Skynet ships with targeting, infiltration, threat modeling, time-displacement, and an arsenal of utilities to make eliminating obstacles effortless.' }
      ],
      presenting: 'Activating',
      productName: 'T-800'
    },
    camera: {
      label: 'Camera',
      video: cameraVideo,
      accent: '#7a4d0f',
      accentBright: '#f5a623',
      glow: '245,166,35',
      spot: '245,166,35',
      particle: '245,205,130',
      brand: 'aperture',
      navLinks: ['Lenses', 'Gallery'],
      subtitle: 'Through The Lens',
      pre: 'See the world through a',
      hl: 'sharper lens',
      post: 'frame by frame.',
      code: 'npm i @aperture/optics',
      cta: 'Start Shooting',
      cards: [
        { num: '01', title: 'Master The Lens', text: 'Aperture pairs precision optics with intelligent autofocus, so every shot lands tack-sharp. From wide-angle vistas to intimate macro, the glass adapts to your vision.' },
        { num: '02', title: 'Command The Light', text: 'Depth of field, exposure, shutter speed, and white balance — Aperture gives you full manual control alongside a smart auto mode that nails the moment every time.' },
        { num: '03', title: 'Capture Everything', text: 'From cinematic 8K video to burst stills and long exposures, Aperture ships with stabilization, RAW capture, and color science to make every frame gallery-ready.' }
      ],
      presenting: 'Introducing',
      productName: 'Aperture One'
    }
  };

  let particleLineRGB = THEMES.flower.particle;
  let currentTheme = null;

  // ===================== SMOOTH SCROLL (Lenis-style) =====================
  let smoothY = window.scrollY;
  let targetY = window.scrollY;
  const smoothActive = !prefersReduced && !isTouch;

  function maxScroll() {
    return document.documentElement.scrollHeight - window.innerHeight;
  }
  if (smoothActive) {
    window.addEventListener('wheel', (e) => {
      e.preventDefault();
      targetY = Math.max(0, Math.min(maxScroll(), targetY + e.deltaY));
    }, { passive: false });
    window.addEventListener('scroll', () => {
      if (Math.abs(window.scrollY - smoothY) > 2) { targetY = window.scrollY; smoothY = window.scrollY; }
    }, { passive: true });
    const smoothTick = () => {
      smoothY += (targetY - smoothY) * 0.09;
      if (Math.abs(targetY - smoothY) < 0.1) smoothY = targetY;
      window.scrollTo(0, smoothY);
      requestAnimationFrame(smoothTick);
    };
    requestAnimationFrame(smoothTick);
  }

  // ===================== CUSTOM CURSOR =====================
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;
  const spotlight = document.getElementById('spotlight');

  if (!isTouch) {
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      spotlight.style.setProperty('--mx', mx + 'px');
      spotlight.style.setProperty('--my', my + 'px');
    });
    const cursorTick = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(cursorTick);
    };
    requestAnimationFrame(cursorTick);
    // Delegated so dynamically-rebuilt elements (nav links) keep the effect
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('[data-hover]')) ring.classList.add('hovering');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('[data-hover]')) ring.classList.remove('hovering');
    });
  }

  // ===================== MAGNETIC BUTTON =====================
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  // ===================== HERO ENTRANCE =====================
  const runReveals = () => {
    document.querySelectorAll('.reveal').forEach((el) => {
      const d = parseInt(el.dataset.delay || '0', 10);
      setTimeout(() => el.classList.add('in'), d + 150);
    });
    const line = document.querySelector('#hero .underlined .line');
    if (line) line.classList.add('draw');
  };
  if (document.readyState === 'complete') runReveals();
  else window.addEventListener('load', runReveals);

  // ===================== COPY TO CLIPBOARD =====================
  const copyBox = document.getElementById('copy-box');
  copyBox.addEventListener('click', () => {
    const text = copyBox.querySelector('code').textContent;
    const done = () => {
      copyBox.classList.add('copied');
      setTimeout(() => copyBox.classList.remove('copied'), 1500);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done).catch(done);
    else done();
  });

  // ===================== SCROLL VIDEO (re-loadable per theme) =====================
  const canvas = document.getElementById('video-canvas');
  const videoEl = document.getElementById('video-fallback');
  const ctx = canvas.getContext('2d');
  let frames = [];
  let framesReady = false;
  let lastFrameIndex = -1;
  let videoSeeking = false;
  let videoGen = 0;

  function resizeCanvas() {
    const dpr = Math.min(devicePixelRatio, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    lastFrameIndex = -1;
  }

  function loadVideo(url) {
    const gen = ++videoGen;
    // reset state for the new clip; fall back to live seeking while frames extract
    frames = [];
    framesReady = false;
    lastFrameIndex = -1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.style.visibility = 'hidden';
    videoEl.style.display = '';
    videoEl.src = url;
    try { videoEl.load(); } catch (e) { /* noop */ }
    extractFrames(url, gen);
  }

  async function extractFrames(url, gen) {
    try {
      const response = await fetch(url, { mode: 'cors' });
      if (gen !== videoGen) return;
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const video = document.createElement('video');
      video.muted = true; video.playsInline = true; video.crossOrigin = 'anonymous'; video.preload = 'auto';
      video.src = objectUrl;
      await new Promise((resolve, reject) => {
        video.onloadedmetadata = () => resolve();
        video.onerror = () => reject();
        setTimeout(() => reject(), 15000);
      });
      if (gen !== videoGen) { URL.revokeObjectURL(objectUrl); return; }
      const scale = Math.min(1, 1280 / video.videoWidth);
      const scaledWidth = Math.round(video.videoWidth * scale);
      const scaledHeight = Math.round(video.videoHeight * scale);
      const frameCount = Math.max(30, Math.min(120, Math.round(video.duration * 24)));
      const out = [];
      for (let i = 0; i < frameCount; i++) {
        if (gen !== videoGen) { URL.revokeObjectURL(objectUrl); return; }
        const time = (i / (frameCount - 1)) * (video.duration - 0.05);
        video.currentTime = time;
        await new Promise((resolve, reject) => {
          const onSeeked = () => { video.removeEventListener('seeked', onSeeked); resolve(); };
          video.addEventListener('seeked', onSeeked);
          setTimeout(() => { video.removeEventListener('seeked', onSeeked); reject(); }, 3000);
        });
        const bitmap = await createImageBitmap(video, { resizeWidth: scaledWidth, resizeHeight: scaledHeight });
        out.push(bitmap);
      }
      if (gen !== videoGen) { URL.revokeObjectURL(objectUrl); return; }
      if (out.length > 0) {
        frames = out;
        framesReady = true;
        canvas.style.visibility = 'visible';
        videoEl.style.display = 'none';
      }
      URL.revokeObjectURL(objectUrl);
    } catch (e) { /* fallback to live video seeking */ }
  }

  function getScrollBounds() {
    const vh = window.innerHeight;
    return { start: vh * 0.5, end: document.documentElement.scrollHeight - vh };
  }
  function getProgress() {
    const { start, end } = getScrollBounds();
    const range = end - start;
    if (range <= 0) return 0;
    const y = smoothActive ? smoothY : window.scrollY;
    return Math.max(0, Math.min(1, (y - start) / range));
  }
  function drawFrame(frame) {
    const cw = canvas.width, ch = canvas.height;
    const s = Math.max(cw / frame.width, ch / frame.height);
    const dw = frame.width * s, dh = frame.height * s;
    ctx.drawImage(frame, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  }
  function videoTick() {
    const progress = getProgress();
    if (framesReady && frames.length > 0) {
      const idx = Math.round(progress * (frames.length - 1));
      if (idx !== lastFrameIndex) { lastFrameIndex = idx; if (frames[idx]) drawFrame(frames[idx]); }
    } else if (videoEl.duration && isFinite(videoEl.duration) && videoEl.readyState >= 1) {
      const target = progress * videoEl.duration;
      if (!videoSeeking && Math.abs(videoEl.currentTime - target) > 0.001) { videoSeeking = true; videoEl.currentTime = target; }
    }
    requestAnimationFrame(videoTick);
  }
  videoEl.addEventListener('seeked', () => { videoSeeking = false; });
  videoEl.addEventListener('stalled', () => { videoSeeking = false; });
  videoEl.addEventListener('loadeddata', () => { videoEl.currentTime = 0; });
  canvas.style.visibility = 'hidden';
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  requestAnimationFrame(videoTick);

  // ===================== PARTICLE CONSTELLATION =====================
  const pCanvas = document.getElementById('particles-canvas');
  const pCtx = pCanvas.getContext('2d');
  let particles = [];
  const LINK_DIST = 130;

  function resizeParticles() {
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
    createParticles();
  }
  function createParticles() {
    particles = [];
    const count = Math.min(110, Math.floor((pCanvas.width * pCanvas.height) / 16000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * pCanvas.width, y: Math.random() * pCanvas.height,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.6 + 0.4, opacity: Math.random() * 0.5 + 0.2
      });
    }
  }
  function animateParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      if (!isTouch) {
        const dxm = a.x - mx, dym = a.y - my;
        const dm = Math.hypot(dxm, dym);
        if (dm < 150 && dm > 0.01) { a.x += (dxm / dm) * 0.6; a.y += (dym / dm) * 0.6; }
      }
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < LINK_DIST) {
          const o = (1 - dist / LINK_DIST) * 0.18;
          pCtx.strokeStyle = `rgba(${particleLineRGB},${o})`;
          pCtx.lineWidth = 0.6;
          pCtx.beginPath(); pCtx.moveTo(a.x, a.y); pCtx.lineTo(b.x, b.y); pCtx.stroke();
        }
      }
    }
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = pCanvas.width; if (p.x > pCanvas.width) p.x = 0;
      if (p.y < 0) p.y = pCanvas.height; if (p.y > pCanvas.height) p.y = 0;
      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(255,255,255,${p.opacity})`;
      pCtx.fill();
    }
    requestAnimationFrame(animateParticles);
  }
  resizeParticles();
  window.addEventListener('resize', resizeParticles);
  animateParticles();

  // ===================== NAV + HERO FADE + PROGRESS =====================
  const nav = document.querySelector('nav');
  const hero = document.getElementById('hero');
  const progressBar = document.getElementById('scroll-progress');
  function uiTick() {
    const y = smoothActive ? smoothY : window.scrollY;
    const fade = Math.max(0, 1 - y / (window.innerHeight * 0.45));
    hero.style.opacity = fade;
    hero.style.transform = `translateY(${y * 0.15}px)`;
    if (y > 40) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
    const ms = maxScroll();
    progressBar.style.width = (ms > 0 ? (y / ms) * 100 : 0) + '%';
    requestAnimationFrame(uiTick);
  }
  requestAnimationFrame(uiTick);

  // ===================== FIXED CARDS =====================
  const fixedCards = document.getElementById('fixed-cards');
  const cardsGrid = fixedCards.querySelector('.grid');
  function tickCards() {
    const trigger = document.getElementById('cards-trigger');
    const rect = trigger.getBoundingClientRect();
    const y = smoothActive ? smoothY : window.scrollY;
    const triggerTop = rect.top + window.scrollY;
    const triggerHeight = rect.height;
    const vh = window.innerHeight;
    const start = triggerTop - vh * 0.5;
    const end = triggerTop + triggerHeight - vh * 0.3;
    const range = end - start;
    let progress = range > 0 ? (y - start) / range : 0;
    progress = Math.max(0, Math.min(1, progress));
    const isActive = y >= start - vh * 0.2 && y <= end + vh * 0.3;
    const fadeIn = Math.min(1, Math.max(0, (y - (start - vh * 0.2)) / (vh * 0.2)));
    const fadeOut = Math.min(1, Math.max(0, (end + vh * 0.3 - y) / (vh * 0.3)));
    const containerOpacity = isActive ? Math.min(fadeIn, fadeOut) : 0;
    fixedCards.style.opacity = containerOpacity;
    fixedCards.style.pointerEvents = containerOpacity > 0.1 ? 'auto' : 'none';
    const isMobile = window.innerWidth < 768;
    const revealPct = progress * 130;
    if (isMobile) {
      cardsGrid.style.maskImage = `linear-gradient(to bottom, black ${revealPct}%, transparent ${revealPct + 20}%)`;
      cardsGrid.style.webkitMaskImage = `linear-gradient(to bottom, black ${revealPct}%, transparent ${revealPct + 20}%)`;
    } else {
      cardsGrid.style.maskImage = `linear-gradient(to right, black ${revealPct}%, transparent ${revealPct + 15}%)`;
      cardsGrid.style.webkitMaskImage = `linear-gradient(to right, black ${revealPct}%, transparent ${revealPct + 15}%)`;
    }
    requestAnimationFrame(tickCards);
  }
  requestAnimationFrame(tickCards);

  // ===================== SECTION 3 =====================
  const sectionThreeInner = document.getElementById('section-three-inner');
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { sectionThreeInner.classList.add('visible'); observer.unobserve(sectionThreeInner); }
  }, { threshold: 0.15 });
  observer.observe(sectionThreeInner);

  // ===================== THEME APPLY + DROPDOWN =====================
  function applyThemeVars(t) {
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--accent-bright', t.accentBright);
    root.style.setProperty('--accent-glow', `rgba(${t.glow},0.5)`);
    root.style.setProperty('--spot-rgb', t.spot);
    particleLineRGB = t.particle;
  }
  function applyThemeContent(t) {
    document.querySelector('.logo').textContent = t.brand;
    document.querySelector('.nav-links').innerHTML =
      t.navLinks.map((x) => `<a href="#" data-hover>${x}</a>`).join('');
    document.querySelector('#hero .subtitle').textContent = t.subtitle;
    document.querySelector('[data-t="pre"]').textContent = t.pre;
    document.querySelector('[data-t="hl"]').textContent = t.hl;
    document.querySelector('[data-t="post"]').textContent = t.post;
    document.querySelector('#copy-box code').textContent = t.code;
    const cta = document.querySelector('.cta-btn');
    cta.childNodes[0].nodeValue = t.cta + ' ';
    const cards = document.querySelectorAll('#fixed-cards .card');
    t.cards.forEach((c, i) => {
      if (!cards[i]) return;
      cards[i].querySelector('.num').textContent = c.num;
      cards[i].querySelector('h3').textContent = c.title;
      cards[i].querySelector('p').textContent = c.text;
    });
    document.querySelector('#section-three-inner p').textContent = t.presenting;
    document.querySelector('#section-three-inner h2').textContent = t.productName;
    document.getElementById('theme-current').textContent = t.label;
    document.querySelectorAll('#theme-menu li').forEach((li) => {
      li.classList.toggle('active', li.dataset.theme === currentTheme);
    });
  }

  function setTheme(key, animate) {
    if (!THEMES[key] || key === currentTheme) return;
    const t = THEMES[key];
    currentTheme = key;
    try { localStorage.setItem('veldara-theme', key); } catch (e) { /* noop */ }

    const commit = () => {
      applyThemeVars(t);
      applyThemeContent(t);
      loadVideo(t.video);
    };

    if (animate && !prefersReduced) {
      document.body.classList.add('switching');
      setTimeout(() => {
        commit();
        requestAnimationFrame(() => document.body.classList.remove('switching'));
      }, 320);
    } else {
      commit();
    }
  }

  const select = document.getElementById('theme-select');
  const trigger = document.getElementById('theme-trigger');
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = select.classList.toggle('open');
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', () => {
    select.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
  });
  document.querySelectorAll('#theme-menu li').forEach((li) => {
    li.addEventListener('click', (e) => {
      e.stopPropagation();
      setTheme(li.dataset.theme, true);
      select.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    });
  });

  // Initialise (default = Flower, or last saved choice)
  let initial = 'flower';
  try { initial = localStorage.getItem('veldara-theme') || 'flower'; } catch (e) { /* noop */ }
  if (!THEMES[initial]) initial = 'flower';
  setTheme(initial, false);
})();
