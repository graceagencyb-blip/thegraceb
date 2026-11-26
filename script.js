(() => {
  const WHATSAPP_NUMBER = '2349133304451';
  const EMAIL_ADDRESS = 'graceagencyb@gmail.com';

  // 1. Preloader
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderPct = document.getElementById('preloader-pct');
  let pct = 0;
  const loaderTimer = setInterval(() => {
    pct = Math.min(100, pct + 20);
    if (preloaderBar) preloaderBar.style.width = `${pct}%`;
    if (preloaderPct) preloaderPct.textContent = String(pct);
    if (pct >= 100) {
      clearInterval(loaderTimer);
      setTimeout(() => {
        preloader?.classList.add('is-done');
        document.body.classList.remove('is-loading');
      }, 150);
    }
  }, 40);

  // 2. Full-Screen 2-Scene Hero Video Engine
  // Scene 1: Modern Office Building with "GRACE AGENCY" facade signage
  // Scene 2: Executive Woman in Bright Glass Office working on Laptop Project
  const canvas = document.getElementById('hero-canvas');
  const video = document.getElementById('hero-video');
  const sceneLabel = document.getElementById('video-scene-label');
  const toggleBtn = document.getElementById('hero-video-toggle');
  let paused = false;

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      paused = !paused;
      toggleBtn.textContent = paused ? 'PLAY VIDEO ▶' : 'PAUSE VIDEO ❚❚';
    });
  }

  if (canvas) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    let time = 0;

    function drawOfficeBuilding(alpha, progress) {
      ctx.save();
      ctx.globalAlpha = alpha;
      const zoom = 1 + progress * 0.06;
      ctx.translate(W / 2, H / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(-W / 2, -H / 2);

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#0f172a');
      sky.addColorStop(0.55, '#1e293b');
      sky.addColorStop(1, '#090d16');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Sun flare
      const sun = ctx.createRadialGradient(W * 0.78, H * 0.2, 10, W * 0.78, H * 0.2, 420);
      sun.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
      sun.addColorStop(0.4, 'rgba(225, 29, 72, 0.14)');
      sun.addColorStop(1, 'transparent');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, W, H);

      // Background skyline silhouettes
      ctx.fillStyle = '#0c1220';
      [60, 180, 980, 1110].forEach((bx, idx) => {
        const bh = 320 + (idx % 2) * 90;
        ctx.fillRect(bx, H - bh, 110, bh);
      });

      // Main Grace Agency Glass Corporate Tower
      const bx = W * 0.24, by = H * 0.13, bw = W * 0.52, bh = H * 0.87;
      const bGrad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
      bGrad.addColorStop(0, '#1e293b');
      bGrad.addColorStop(0.5, '#334155');
      bGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = bGrad;
      ctx.fillRect(bx, by, bw, bh);

      // Glass window grid + animated light reflections
      for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 12; col++) {
          const wx = bx + 24 + col * ((bw - 48) / 12);
          const wy = by + 115 + row * 52;
          const lit = ((row + col + Math.floor(progress * 4)) % 5 === 0);
          ctx.fillStyle = lit ? 'rgba(255, 255, 255, 0.18)' : 'rgba(15, 23, 42, 0.55)';
          ctx.fillRect(wx, wy, ((bw - 48) / 12) - 8, 38);
        }
      }

      // Bold Architectural Signage: "GRACE AGENCY"
      ctx.fillStyle = '#090d16';
      ctx.fillRect(bx + 36, by + 26, bw - 72, 64);
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(bx + 36, by + 26, bw - 72, 64);

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 34px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GRACE AGENCY', W / 2, by + 69);

      // Entrance Canopy
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(W * 0.38, H - 105, W * 0.24, 10);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(W * 0.4, H - 95, W * 0.2, 95);
      ctx.restore();
    }

    function drawOfficeLaptopScene(alpha, progress) {
      ctx.save();
      ctx.globalAlpha = alpha;
      const panX = (progress - 0.5) * -36;
      ctx.translate(panX, 0);

      // Bright Modern Glass Office Interior
      const wall = ctx.createLinearGradient(0, 0, W, H);
      wall.addColorStop(0, '#1e293b');
      wall.addColorStop(0.5, '#0f172a');
      wall.addColorStop(1, '#090d16');
      ctx.fillStyle = wall;
      ctx.fillRect(-40, 0, W + 80, H);

      // Large sunlit office glass windows in background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(90 + i * 285, 55, 250, 360);
      }
      // Subtle office wall logo
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.font = '700 20px "Space Grotesk", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('GRACE AGENCY // STUDIO', 110, 105);

      // Minimalist Executive Desk
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(160, H * 0.68, W - 320, 24);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(200, H * 0.68 + 24, 24, H * 0.32);
      ctx.fillRect(W - 224, H * 0.68 + 24, 24, H * 0.32);

      // Professional Woman Working at Desk (Stylized Editorial Silhouette + Warm Skin/Blonde-Light Hair)
      const cx = W * 0.46;
      const cy = H * 0.45;
      // Hair
      ctx.fillStyle = '#d4a373';
      ctx.beginPath();
      ctx.arc(cx, cy - 52, 42, 0, Math.PI * 2);
      ctx.fill();
      // Face
      ctx.fillStyle = '#fde2d2';
      ctx.beginPath();
      ctx.arc(cx + 8, cy - 48, 30, 0, Math.PI * 2);
      ctx.fill();
      // Tailored Blazer / Shoulders
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(cx - 58, H * 0.68);
      ctx.quadraticCurveTo(cx - 48, cy - 10, cx, cy - 10);
      ctx.quadraticCurveTo(cx + 56, cy - 10, cx + 68, H * 0.68);
      ctx.closePath();
      ctx.fill();
      // Arms typing on laptop
      ctx.strokeStyle = '#fde2d2';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + 28, cy + 40);
      ctx.lineTo(cx + 115, H * 0.67);
      ctx.stroke();

      // Sleek Silver Laptop on Desk
      const lx = cx + 95;
      const ly = H * 0.68;
      // Laptop base
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(lx, ly - 10, 175, 10);
      // Laptop screen angled
      ctx.save();
      ctx.translate(lx + 150, ly - 10);
      ctx.rotate(-0.22);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, -138, 12, 138);
      // Glowing screen projection
      ctx.fillStyle = 'rgba(225, 29, 72, 0.25)';
      ctx.beginPath();
      ctx.moveTo(0, -130);
      ctx.lineTo(-140, -160);
      ctx.lineTo(-140, -25);
      ctx.lineTo(0, -10);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Floating Live UI Project Cards in Front of Laptop (Animated)
      const bob = Math.sin(progress * Math.PI * 2) * 8;
      ctx.fillStyle = 'rgba(10, 13, 20, 0.88)';
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 1.5;
      ctx.fillRect(lx + 185, ly - 245 + bob, 230, 110);
      ctx.strokeRect(lx + 185, ly - 245 + bob, 230, 110);
      ctx.fillStyle = '#e11d48';
      ctx.font = '700 12px "Space Mono", monospace';
      ctx.fillText('PROJECT ACTIVE // WEBFLOW', lx + 202, ly - 216 + bob);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 18px "Space Grotesk", sans-serif';
      ctx.fillText('Automation Synced ✓', lx + 202, ly - 186 + bob);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '400 12px "Inter", sans-serif';
      ctx.fillText('Email + Booking + CRM Live', lx + 202, ly - 160 + bob);

      ctx.restore();
    }

    function renderLoop() {
      if (!paused) {
        time += 0.008;
        const cycle = time % 2; // 0..1 = Building, 1..2 = Office Laptop
        ctx.clearRect(0, 0, W, H);
        if (cycle < 0.85) {
          drawOfficeBuilding(1, cycle / 0.85);
          if (sceneLabel) sceneLabel.textContent = 'SCENE 01 // GRACE AGENCY HEADQUARTERS';
        } else if (cycle < 1.0) {
          const f = (cycle - 0.85) / 0.15;
          drawOfficeBuilding(1 - f, 1);
          drawOfficeLaptopScene(f, 0);
        } else if (cycle < 1.85) {
          drawOfficeLaptopScene(1, (cycle - 1.0) / 0.85);
          if (sceneLabel) sceneLabel.textContent = 'SCENE 02 // PROJECT EXECUTION STUDIO';
        } else {
          const f = (cycle - 1.85) / 0.15;
          drawOfficeLaptopScene(1 - f, 1);
          drawOfficeBuilding(f, 0);
        }
      }
      requestAnimationFrame(renderLoop);
    }
    renderLoop();

    if (video && typeof canvas.captureStream === 'function') {
      try {
        video.srcObject = canvas.captureStream(30);
        video.play().then(() => video.classList.add('ready')).catch(() => {});
      } catch (_) {}
    }
  }

  // 3. Kinetic Word Cycler
  const kineticEl = document.getElementById('kinetic-word');
  const words = ['Automation', 'Websites', 'Email Flows', 'Booking'];
  let wordIdx = 0;
  setInterval(() => {
    if (!kineticEl) return;
    kineticEl.style.opacity = '0';
    kineticEl.style.transform = 'translateY(6px)';
    setTimeout(() => {
      wordIdx = (wordIdx + 1) % words.length;
      kineticEl.textContent = words[wordIdx];
      kineticEl.style.opacity = '1';
      kineticEl.style.transform = 'translateY(0)';
    }, 220);
  }, 2300);

  // 4. Custom Cursor & Menu Overlay
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let rx = 0, ry = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', (e) => {
    cx = e.clientX; cy = e.clientY;
    if (dot) { dot.style.left = `${cx}px`; dot.style.top = `${cy}px`; }
  }, { passive: true });
  function animateCursor() {
    rx += (cx - rx) * 0.2; ry += (cy - ry) * 0.2;
    if (ring) { ring.style.left = `${rx}px`; ring.style.top = `${ry}px`; }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll('a, button, input, select, textarea').forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const menuOverlay = document.getElementById('menu-overlay');
  function setMenu(open) {
    menuOverlay?.classList.toggle('open', open);
    menuOverlay?.setAttribute('aria-hidden', String(!open));
    menuToggle?.setAttribute('aria-expanded', String(open));
  }
  menuToggle?.addEventListener('click', () => setMenu(true));
  menuClose?.addEventListener('click', () => setMenu(false));
  document.querySelectorAll('.menu-item').forEach((link) => link.addEventListener('click', () => setMenu(false)));

  // 5. Scroll Reveal + Count-Up + Live Counting Time
  const countUps = new Set();
  function runCountUp(el) {
    if (countUps.has(el)) return;
    countUps.add(el);
    const target = Number(el.getAttribute('data-target') || 0);
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / 1300, 1);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        entry.target.querySelectorAll('.count-up').forEach(runCountUp);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  const counttimeEl = document.getElementById('counttime-display');
  const liveHoursEl = document.getElementById('live-hours-saved');
  let remainingSeconds = (2 * 86400) + (14 * 3600) + (36 * 60) + 45;
  let liveHours = 12480;
  function updateTimers() {
    remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 3 * 86400;
    const d = Math.floor(remainingSeconds / 86400);
    const h = Math.floor((remainingSeconds % 86400) / 3600);
    const m = Math.floor((remainingSeconds % 3600) / 60);
    const s = remainingSeconds % 60;
    const pad = (n) => String(n).padStart(2, '0');
    if (counttimeEl) counttimeEl.textContent = `${pad(d)}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s`;
    liveHours += 1;
    if (liveHoursEl) liveHoursEl.textContent = liveHours.toLocaleString();
  }
  updateTimers();
  setInterval(updateTimers, 1000);

  // 6. About Comparison Toggle
  const compareTitle = document.getElementById('compare-title');
  const compareList = document.getElementById('compare-list');
  const compareData = {
    grace: {
      title: 'Full-Stack Growth Execution',
      items: [
        'Transparent pricing starting at <strong>$100 USD</strong> per platform',
        'Website, email, booking &amp; automation connected seamlessly',
        'Mobile-first, fast-loading, conversion-engineered UI',
        'Direct WhatsApp &amp; Upwork communication with fast turnaround'
      ],
      icon: '✓'
    },
    others: {
      title: 'Fragmented & Slow Delivery',
      items: [
        'Hidden fees and unclear hourly billing surprises',
        'Website built without email capture, booking, or CRM sync',
        'Generic templates with slow load times and weak mobile UX',
        'Slow replies and zero post-launch automation support'
      ],
      icon: '✕'
    }
  };
  document.querySelectorAll('.toggle-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.toggle-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-compare');
      const data = compareData[key];
      if (compareTitle && compareList && data) {
        compareTitle.textContent = data.title;
        compareList.innerHTML = data.items.map((item) => `<li><span class="${key === 'grace' ? 'accent' : ''}">${data.icon}</span> ${item}</li>`).join('');
      }
    });
  });

  // 7. Interactive Stack Estimator + Filter
  const selectedPlatforms = new Set();
  const stackCountEl = document.getElementById('stack-count');
  const stackTotalEl = document.getElementById('stack-total');
  const stackBookBtn = document.getElementById('stack-book-btn');
  const stackClearBtn = document.getElementById('stack-clear-btn');

  function updateStackSummary() {
    const count = selectedPlatforms.size;
    if (stackCountEl) stackCountEl.textContent = `${count} platform${count === 1 ? '' : 's'} selected`;
    if (stackTotalEl) stackTotalEl.textContent = count > 0 ? `$${count * 100}+ USD` : '$100+ / platform';
    if (stackBookBtn) stackBookBtn.disabled = count === 0;
  }

  document.querySelectorAll('.platform-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const plat = chip.getAttribute('data-platform');
      if (!plat) return;
      if (selectedPlatforms.has(plat)) {
        selectedPlatforms.delete(plat);
        chip.classList.remove('selected');
      } else {
        selectedPlatforms.add(plat);
        chip.classList.add('selected');
      }
      updateStackSummary();
    });
  });
  stackClearBtn?.addEventListener('click', () => {
    selectedPlatforms.clear();
    document.querySelectorAll('.platform-chip').forEach((c) => c.classList.remove('selected'));
    updateStackSummary();
  });
  stackBookBtn?.addEventListener('click', () => openModal('Full Multi-Platform Stack', Array.from(selectedPlatforms).join(', ')));

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      document.querySelectorAll('.service-card').forEach((card) => {
        card.classList.toggle('is-hidden', !(cat === 'all' || card.getAttribute('data-category') === cat));
      });
    });
  });

  // 8. Modal & Contact Forms
  const modal = document.getElementById('quote-modal');
  const modalClose = document.getElementById('modal-close');
  const mPlatform = document.getElementById('m-platform');
  const mDetails = document.getElementById('m-details');
  let selectedModalService = 'Website Design';

  function openModal(service, platform) {
    if (service) {
      selectedModalService = service;
      document.querySelectorAll('.m-chip').forEach((c) => c.classList.toggle('active', c.getAttribute('data-val') === service));
    }
    if (mPlatform && platform !== undefined) mPlatform.value = platform;
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => btn.addEventListener('click', () => openModal(btn.getAttribute('data-service') || 'Website Design', '')));
  document.querySelectorAll('.m-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.m-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedModalService = chip.getAttribute('data-val') || 'Website Design';
    });
  });
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  function launchWhatsApp(text) { window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer'); }
  function launchEmail(subject, body) { window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; }

  document.getElementById('modal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const plat = mPlatform?.value.trim() || 'Not specified';
    launchWhatsApp(`Hi Grace Agency! I want to book ${selectedModalService} (${plat}) starting at $100+.\n\nProject Goal: ${mDetails?.value.trim()}`);
    closeModal();
  });
  document.getElementById('modal-email-btn')?.addEventListener('click', () => {
    const plat = mPlatform?.value.trim() || 'Not specified';
    launchEmail(`Project Inquiry: ${selectedModalService} (${plat})`, `Hi Grace Agency,\n\nService: ${selectedModalService}\nPlatform: ${plat}\n\nDetails:\n${mDetails?.value.trim() || ''}`);
    closeModal();
  });

  document.getElementById('main-contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name')?.value.trim();
    const email = document.getElementById('c-email')?.value.trim();
    const service = document.getElementById('c-service')?.value;
    const platform = document.getElementById('c-platform')?.value.trim() || 'Flexible';
    const message = document.getElementById('c-message')?.value.trim();
    launchWhatsApp(`Hi Grace Agency! My name is ${name} (${email}).\nService: ${service}\nPlatform(s): ${platform}\n\nProject Details:\n${message}`);
    const fb = document.getElementById('form-feedback');
    if (fb) fb.textContent = 'Opening WhatsApp with your project brief...';
  });
  document.getElementById('send-email-btn')?.addEventListener('click', () => {
    const name = document.getElementById('c-name')?.value.trim() || 'Client';
    const email = document.getElementById('c-email')?.value.trim() || '';
    const service = document.getElementById('c-service')?.value;
    const platform = document.getElementById('c-platform')?.value.trim() || 'Flexible';
    const message = document.getElementById('c-message')?.value.trim() || '';
    launchEmail(`New Project Brief from ${name} — ${service}`, `Name: ${name}\nEmail: ${email}\nService: ${service}\nPlatform(s): ${platform}\n\nDetails:\n${message}`);
  });

  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  }
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      try { await navigator.clipboard.writeText(val); showToast(`Copied: ${val}`); }
      catch (_) { showToast(val); }
    });
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
