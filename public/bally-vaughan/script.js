const videoFiles = [];

document.querySelectorAll('img').forEach((img) => {
  img.addEventListener('error', () => {
    if (img.classList.contains('logo')) {
      img.src = 'logo1.png';
    } else {
      img.src = 'zebras.png';
    }
  }, { once: true });
});

const videoElement = document.getElementById("sidebar-video");
const muteButton = document.getElementById("video-mute-toggle");
let currentVideoIndex = 0;

function loadVideo(index) {
  if (!videoElement) return;
  videoElement.src = videoFiles[index];
  videoElement.load();
}

function playNextVideo() {
  currentVideoIndex = (currentVideoIndex + 1) % videoFiles.length;
  loadVideo(currentVideoIndex);
  const playPromise = videoElement.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // autoplay may be blocked by the browser.
    });
  }
}

function updateMuteButton() {
  if (!muteButton || !videoElement) return;
  muteButton.textContent = videoElement.muted ? "Unmute" : "Mute";
}

if (videoElement) {
  videoElement.muted = true;
  videoElement.autoplay = true;
  videoElement.playsInline = true;
  videoElement.addEventListener("ended", playNextVideo);
  loadVideo(currentVideoIndex);
  updateMuteButton();
}

if (muteButton) {
  muteButton.addEventListener("click", () => {
    if (!videoElement) return;
    videoElement.muted = !videoElement.muted;
    updateMuteButton();
    videoElement.play().catch(() => {
      // playback may be blocked, user can tap again.
    });
  });
}

// Footer contact form handler and back-to-top button
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const normalizeFileName = (pathLike) => {
    if (!pathLike) return '';
    const clean = pathLike.split('#')[0].split('?')[0];
    const parts = clean.split('/').filter(Boolean);
    return parts.length ? parts[parts.length - 1].toLowerCase() : '';
  };

  const markActivePageLinks = () => {
    const currentRaw = normalizeFileName(window.location.pathname) || 'home.html';
    const current = currentRaw === 'html.html' ? 'home.html' : currentRaw;
    const aliases = current === 'home.html' ? new Set(['home.html', 'html.html']) : new Set([current]);

    const links = document.querySelectorAll('a[href]');
    links.forEach((link) => {
      const href = (link.getAttribute('href') || '').trim();
      if (!href) return;
      if (href.startsWith('#')) return;
      if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;

      const target = normalizeFileName(href);
      if (!target) return;
      const normalizedTarget = target === 'html.html' ? 'home.html' : target;
      if (aliases.has(normalizedTarget)) {
        link.classList.add('is-active-page');
        link.setAttribute('aria-current', 'page');
      }
    });
  };

  const initScrollReveal = () => {
    const revealItems = document.querySelectorAll(
      '.sidebar-content-container-even, .sidebar-content-container-odd, .sidebar-main-content, .sidebar-video-card, .quick-booking-card, .meet-animals, .animal, .stat, .floating-content-left, .floating-content-right, .footer-column'
    );

    if (!revealItems.length) return;

    revealItems.forEach((item, idx) => {
      item.classList.add('reveal-on-scroll');
      item.style.setProperty('--reveal-delay', `${Math.min(idx * 55, 420)}ms`);
    });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  };

  const initStatCounters = () => {
    const stats = document.querySelectorAll('.stat-number');
    if (!stats.length) return;

    const animateCounter = (el) => {
      const originalText = (el.textContent || '').trim();
      const numericText = originalText.replace(/[^\d]/g, '');
      const target = parseInt(numericText, 10);
      if (!Number.isFinite(target)) return;

      const suffix = originalText.replace(/[\d\s.,]/g, '');
      if (prefersReducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      stats.forEach((stat) => animateCounter(stat));
      return;
    }

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    stats.forEach((stat) => counterObserver.observe(stat));
  };

  const initHeaderParallax = () => {
    const header = document.querySelector('.header');
    const title = header ? header.querySelector('h1') : null;
    if (!header || prefersReducedMotion) return;

    let rafId = null;
    header.addEventListener('mousemove', (event) => {
      const rect = header.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.style.setProperty('--header-pan-x', `${50 + relX * 5}%`);
        header.style.setProperty('--header-pan-y', `${90 + relY * 4}%`);
        if (title) title.style.transform = `translateY(${relY * -4}px)`;
      });
    });

    header.addEventListener('mouseleave', () => {
      header.style.setProperty('--header-pan-x', '50%');
      header.style.setProperty('--header-pan-y', '90%');
      if (title) title.style.transform = 'translateY(0)';
    });
  };

  const initClickRipples = () => {
    const targets = document.querySelectorAll('.booking-btn, .navbar a, .navbar2 a, #back-to-top');

    targets.forEach((target) => {
      target.classList.add('interactive-click-target');

      target.addEventListener('click', (event) => {
        const rect = target.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'click-ripple';
        ripple.style.left = `${event.clientX - rect.left}px`;
        ripple.style.top = `${event.clientY - rect.top}px`;
        target.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 620);
      });
    });
  };

  const initImageLightbox = () => {
    const imageTargets = document.querySelectorAll(
      '.sidebar-content-container-even img, .sidebar-content-container-odd img, .animal img, .floating-image, .side-by-side img'
    );
    if (!imageTargets.length) return;

    const lightbox = document.createElement('div');
    lightbox.className = 'image-lightbox';
    lightbox.innerHTML = `
      <button class="image-lightbox-close" type="button" aria-label="Close image preview">&times;</button>
      <img class="image-lightbox-img" alt="Expanded preview">
      <p class="image-lightbox-caption"></p>
    `;
    document.body.appendChild(lightbox);

    const preview = lightbox.querySelector('.image-lightbox-img');
    const caption = lightbox.querySelector('.image-lightbox-caption');
    const closeBtn = lightbox.querySelector('.image-lightbox-close');

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      document.body.classList.remove('lightbox-open');
    };

    imageTargets.forEach((img) => {
      img.classList.add('interactive-image');
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', (img.alt || 'Open image') + ' - open preview');

      const open = () => {
        if (!preview) return;
        preview.src = img.src;
        preview.alt = img.alt || 'Expanded preview image';
        if (caption) caption.textContent = img.alt || 'Wildlife at Bally Vaughan';
        lightbox.classList.add('is-open');
        document.body.classList.add('lightbox-open');
      };

      img.addEventListener('click', open);
      img.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open();
        }
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
  };

  markActivePageLinks();
  initScrollReveal();
  initStatCounters();
  initHeaderParallax();
  initClickRipples();
  initImageLightbox();

  const footerForm = document.getElementById('footer-contact-form');
  if (footerForm) {
    footerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(footerForm);
      const name = fd.get('name') || '';
      alert('Thanks, ' + name + '! Your message was received.');
      footerForm.reset();
    });
  }

  const backBtn = document.getElementById('back-to-top');
  if (backBtn) {
    backBtn.style.display = 'none';
    window.addEventListener('scroll', () => {
      if (window.scrollY > 200) backBtn.style.display = 'inline-block';
      else backBtn.style.display = 'none';
    });
    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
});
