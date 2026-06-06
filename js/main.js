(function () {
  'use strict';

  // ===== Countdown =====
  const GAOKAO_DATE = new Date('2026-06-07T09:00:00');

  function updateCountdown() {
    const now = new Date();
    const diff = GAOKAO_DATE - now;

    const els = {
      days: document.getElementById('days'),
      hours: document.getElementById('hours'),
      minutes: document.getElementById('minutes'),
      seconds: document.getElementById('seconds'),
    };

    if (diff <= 0) {
      Object.values(els).forEach((el) => { if (el) el.textContent = '00'; });
      const target = document.querySelector('.countdown-target');
      if (target) target.textContent = '高考已经开始，居思涵，加油！';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (els.days) els.days.textContent = String(days).padStart(2, '0');
    if (els.hours) els.hours.textContent = String(hours).padStart(2, '0');
    if (els.minutes) els.minutes.textContent = String(minutes).padStart(2, '0');
    if (els.seconds) els.seconds.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ===== Mobile Nav =====
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== Scroll Reveal =====
  const revealEls = document.querySelectorAll(
    '.section-title, .section-desc, .countdown, .letter-card, .subject-card, .tip-card, .wish-form, .wish-note, .big-quote'
  );

  revealEls.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));

  // ===== Subject Card Click =====
  document.querySelectorAll('.subject-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.subject-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  // ===== Wish Wall =====
  const wishForm = document.getElementById('wishForm');
  const wishInput = document.getElementById('wishInput');
  const wishesWall = document.getElementById('wishesWall');

  const HUES = [45, 200, 320, 140, 280, 30, 180, 260];

  if (wishForm && wishInput && wishesWall) {
    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = wishInput.value.trim();
      if (!text) return;

      const note = document.createElement('div');
      note.className = 'wish-note';
      note.style.setProperty('--hue', HUES[Math.floor(Math.random() * HUES.length)]);
      note.style.setProperty('--rotate', `${(Math.random() - 0.5) * 8}deg`);
      note.textContent = text;

      wishesWall.prepend(note);
      wishInput.value = '';
      launchConfetti(40);
    });
  }

  // ===== Confetti =====
  const canvas = document.getElementById('confetti');
  let ctx = null;
  let particles = [];
  let animating = false;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx = canvas.getContext('2d');
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const COLORS = ['#f5c842', '#ff6b6b', '#6ecfff', '#b794f6', '#69db7c', '#ffd43b'];

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: -10,
      size: Math.random() * 8 + 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      speedY: Math.random() * 4 + 2,
      speedX: (Math.random() - 0.5) * 3,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    };
  }

  function drawParticle(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    if (p.shape === 'rect') {
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function animateConfetti() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter((p) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotSpeed;
      p.speedY += 0.05;
      drawParticle(p);
      return p.y < canvas.height + 20;
    });

    if (particles.length > 0) {
      requestAnimationFrame(animateConfetti);
    } else {
      animating = false;
    }
  }

  function launchConfetti(count) {
    if (!canvas) return;
    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }
    if (!animating) {
      animating = true;
      animateConfetti();
    }
  }

  const cheerBtn = document.getElementById('cheerBtn');
  if (cheerBtn) {
    cheerBtn.addEventListener('click', () => {
      launchConfetti(120);
      cheerBtn.textContent = '思涵最棒！🎉';
      setTimeout(() => {
        cheerBtn.textContent = '为你加油 ✨';
      }, 2000);
    });
  }

  // ===== Header scroll effect =====
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 50
      ? '0 4px 20px rgba(0,0,0,0.3)'
      : 'none';
  });
})();
