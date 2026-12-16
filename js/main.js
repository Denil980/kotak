/* ==========================================================================
   KOTAK EDUCATION FOUNDATION — INTERACTIVE BEHAVIORS & ANIMATION ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initStickyHeader();
  initMobileDrawer();
  initHeroCarousel(prefersReducedMotion);
  initScrollRevealsAndCounters(prefersReducedMotion);
  initWhatWeDoScrollSync(prefersReducedMotion);
  initStoriesCarousel(prefersReducedMotion);
  initMediaModal();
  initNewsletterForm();
});

/* --------------------------------------------------------------------------
   1. STICKY GLASSMORPHIC HEADER
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const updateHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

/* --------------------------------------------------------------------------
   2. SLIDE-OVER MOBILE DRAWER & ACCORDIONS
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-backdrop');

  if (!toggleBtn || !drawer || !backdrop) return;

  const setDrawerState = (open) => {
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    backdrop.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', () => setDrawerState(true));
  closeBtn?.addEventListener('click', () => setDrawerState(false));
  backdrop.addEventListener('click', () => setDrawerState(false));

  // Close drawer when clicking a navigation link
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerState(false));
  });

  // Mobile Accordion Panels
  drawer.querySelectorAll('.mobile-accordion-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const panel = btn.nextElementSibling;
      if (panel) {
        panel.classList.toggle('is-open', !expanded);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setDrawerState(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. FULL-VIEWPORT HERO CAROUSEL (5000ms AUTO-SLIDE + PAUSE ON HOVER)
   -------------------------------------------------------------------------- */
function initHeroCarousel(prefersReducedMotion) {
  const carousel = document.getElementById('hero-carousel');
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
  const dots = Array.from(carousel.querySelectorAll('.hero-dot'));
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');

  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoSlideTimer = null;
  const INTERVAL_MS = 5000;

  const goToSlide = (nextIdx) => {
    const normalized = (nextIdx + slides.length) % slides.length;
    if (normalized === currentIndex) return;

    slides[currentIndex].classList.remove('is-active');
    dots[currentIndex]?.classList.remove('is-active');
    dots[currentIndex]?.setAttribute('aria-selected', 'false');

    currentIndex = normalized;

    slides[currentIndex].classList.add('is-active');
    dots[currentIndex]?.classList.add('is-active');
    dots[currentIndex]?.setAttribute('aria-selected', 'true');
  };

  const startAutoSlide = () => {
    if (prefersReducedMotion) return;
    stopAutoSlide();
    autoSlideTimer = window.setInterval(() => {
      goToSlide(currentIndex + 1);
    }, INTERVAL_MS);
  };

  const stopAutoSlide = () => {
    if (autoSlideTimer !== null) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  };

  prevBtn?.addEventListener('click', () => {
    goToSlide(currentIndex - 1);
    startAutoSlide();
  });

  nextBtn?.addEventListener('click', () => {
    goToSlide(currentIndex + 1);
    startAutoSlide();
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = Number(dot.dataset.target);
      if (!Number.isNaN(target)) {
        goToSlide(target);
        startAutoSlide();
      }
    });
  });

  carousel.addEventListener('mouseenter', stopAutoSlide);
  carousel.addEventListener('mouseleave', startAutoSlide);

  startAutoSlide();
}

/* --------------------------------------------------------------------------
   4. INTERSECTION OBSERVER: SCROLL REVEALS & EASE-OUT-EXPO COUNTERS
   -------------------------------------------------------------------------- */
function initScrollRevealsAndCounters(prefersReducedMotion) {
  const revealElements = document.querySelectorAll('.reveal-up:not(.program-card), .reveal-left, .reveal-right');
  const counterElements = document.querySelectorAll('.counter');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    counterElements.forEach((el) => {
      const target = Number(el.dataset.target || 0);
      el.textContent = target.toLocaleString('en-US');
    });
    return;
  }

  // Reveal observer
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Impact Counter observer (threshold: 0.2, runs once, 2000ms easeOutExpo)
  const impactGrid = document.getElementById('impact-grid');
  if (impactGrid) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            counterElements.forEach((counter) => animateCounter(counter, 2000));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    counterObserver.observe(impactGrid);
  }
}

function animateCounter(el, duration) {
  const target = Number(el.dataset.target || 0);
  const startTime = performance.now();

  const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedValue = Math.round(target * easeOutExpo(progress));
    el.textContent = easedValue.toLocaleString('en-US');

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target.toLocaleString('en-US');
    }
  };

  requestAnimationFrame(step);
}

/* --------------------------------------------------------------------------
   4B. "WHAT WE DO" GSAP SCROLLTRIGGER PIN + HIGHLIGHT TIMELINE + 3-CARD STAGGER
   -------------------------------------------------------------------------- */
function initWhatWeDoScrollSync(prefersReducedMotion) {
  const pinWrapper = document.getElementById('programs');
  const highlightEl = document.getElementById('dignity-highlight');
  const programsGrid = document.getElementById('programs-grid');
  const cards = programsGrid ? Array.from(programsGrid.querySelectorAll('.program-card')) : [];

  if (!pinWrapper || !highlightEl) return;

  if (prefersReducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    highlightEl.style.setProperty('--highlight-progress', '1');
    highlightEl.classList.add('is-highlighted');
    cards.forEach((card) => {
      card.style.opacity = '1';
      card.style.transform = 'none';
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  // Desktop & Tablet (>= 768px): Lock 100vh flex container, scrub highlight, then stagger 3 cards
  mm.add('(min-width: 768px)', () => {
    gsap.set(cards, { opacity: 0, y: 40 });
    gsap.set(highlightEl, { '--highlight-progress': 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinWrapper,
        start: 'top top',
        end: '+=1400',
        pin: true,
        scrub: 0.6,
        anticipatePin: 1
      }
    });

    // Step 1: Shift background highlight across "lead a life of dignity" as scroll advances
    tl.to(highlightEl, {
      '--highlight-progress': 1,
      color: '#C8141B',
      duration: 1,
      ease: 'none'
    });

    // Step 2: Immediately after highlight, sequentially fade in & slide up the 3 program cards
    tl.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.28,
      ease: 'power3.out'
    });
  });

  // Mobile (< 768px): Non-pinned scroll-driven highlight + staggered card reveal
  mm.add('(max-width: 767px)', () => {
    gsap.set(cards, { opacity: 0, y: 32 });
    gsap.set(highlightEl, { '--highlight-progress': 0 });

    gsap.to(highlightEl, {
      '--highlight-progress': 1,
      color: '#C8141B',
      ease: 'none',
      scrollTrigger: {
        trigger: highlightEl,
        start: 'top 85%',
        end: 'top 40%',
        scrub: true
      }
    });

    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.65,
      stagger: 0.16,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: programsGrid,
        start: 'top 82%',
        once: true
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. TRANSFORMATIONAL STORIES (SMOOTH AUTO-SCROLL + DRAG + CONTROLS)
   -------------------------------------------------------------------------- */
function initStoriesCarousel(prefersReducedMotion) {
  const viewport = document.getElementById('stories-viewport');
  const track = document.getElementById('stories-track');
  const prevBtn = document.getElementById('stories-prev');
  const nextBtn = document.getElementById('stories-next');

  if (!viewport || !track) return;

  // Duplicate cards once so horizontal auto-scroll loops seamlessly
  const originals = Array.from(track.children);
  originals.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  let isPaused = false;
  let rafId = null;
  const SCROLL_SPEED = 0.65; // px per frame

  const autoScroll = () => {
    if (!isPaused && !prefersReducedMotion) {
      viewport.scrollLeft += SCROLL_SPEED;
      const halfWidth = track.scrollWidth / 2;
      if (viewport.scrollLeft >= halfWidth) {
        viewport.scrollLeft -= halfWidth;
      }
    }
    rafId = requestAnimationFrame(autoScroll);
  };

  if (!prefersReducedMotion) {
    rafId = requestAnimationFrame(autoScroll);
  }

  const pause = () => {
    isPaused = true;
  };
  const resume = () => {
    isPaused = false;
  };

  viewport.addEventListener('mouseenter', pause);
  viewport.addEventListener('mouseleave', resume);
  viewport.addEventListener('touchstart', pause, { passive: true });
  viewport.addEventListener('touchend', resume);

  // Mouse drag support
  let isDragging = false;
  let startX = 0;
  let scrollStart = 0;

  viewport.addEventListener('mousedown', (e) => {
    isDragging = true;
    isPaused = true;
    startX = e.pageX;
    scrollStart = viewport.scrollLeft;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.pageX - startX;
    viewport.scrollLeft = scrollStart - dx;
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    isPaused = false;
  });

  // Interactive Prev / Next Buttons
  const STEP_AMOUNT = 414;
  prevBtn?.addEventListener('click', () => {
    viewport.scrollBy({ left: -STEP_AMOUNT, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  nextBtn?.addEventListener('click', () => {
    viewport.scrollBy({ left: STEP_AMOUNT, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  window.addEventListener('beforeunload', () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
  });
}

/* --------------------------------------------------------------------------
   6. FEATURED MEDIA MODAL
   -------------------------------------------------------------------------- */
function initMediaModal() {
  const trigger = document.getElementById('play-featured-media');
  const modal = document.getElementById('video-modal');
  const backdrop = document.getElementById('video-modal-backdrop');
  const closeBtn = document.getElementById('video-modal-close');

  if (!trigger || !modal) return;

  const openModal = () => {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    trigger.focus();
  };

  trigger.addEventListener('click', openModal);
  backdrop?.addEventListener('click', closeModal);
  closeBtn?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   7. NEWSLETTER SUBSCRIPTION FORM
   -------------------------------------------------------------------------- */
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  const input = document.getElementById('newsletter-email');
  const feedback = document.getElementById('newsletter-feedback');

  if (!form || !input || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    feedback.classList.remove('is-success', 'is-error');

    if (!emailRegex.test(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.classList.add('is-error');
      input.focus();
      return;
    }

    feedback.textContent = 'Thank you for subscribing to KEF updates!';
    feedback.classList.add('is-success');
    input.value = '';
  });
}
