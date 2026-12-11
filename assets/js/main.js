/* ==========================================================================
   BYCARGO Import Export — Interactive Scripts
   Hero Slider, Testimonials Carousel, Certification Logo Carousel,
   Sticky Header, Mobile Menu, Enquiry Modal, Gallery Lightbox, Scroll Reveal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileNav();
  initHeroSlider();
  initTestimonialCarousel();
  initLogoCarousel();
  initEnquiryModal();
  initGalleryLightbox();
  initContactForm();
  initScrollReveal();
});

/* ---------- Sticky Header ---------- */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!toggle || !menu) return;

  // Create dark backdrop scrim inside .site-header so .nav-menu (z-index: 1200) sits cleanly above it
  let backdrop = document.querySelector('.nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    const header = document.querySelector('.site-header');
    (header || document.body).appendChild(backdrop);
  }

  // Inject mobile drawer header (brand + close button) & quick contact footer
  if (!menu.querySelector('.mobile-drawer-header')) {
    const headerLi = document.createElement('li');
    headerLi.className = 'mobile-drawer-header';
    headerLi.innerHTML =
      '<span class="drawer-brand">BYCARGO <span>MENU</span></span>' +
      '<button type="button" class="mobile-drawer-close" aria-label="Close menu">&times;</button>';
    menu.insertBefore(headerLi, menu.firstChild);

    const footerLi = document.createElement('li');
    footerLi.className = 'mobile-drawer-footer';
    footerLi.innerHTML =
      '<a href="mailto:bycargo1@gmail.com" class="drawer-cta"><i class="fas fa-envelope"></i> Email Us</a>' +
      '<a href="https://wa.me/916395914904" target="_blank" rel="noopener" class="drawer-cta wa"><i class="fab fa-whatsapp"></i> WhatsApp</a>';
    menu.appendChild(footerLi);
  }

  const closeBtn = menu.querySelector('.mobile-drawer-close');

  const openMenu = () => {
    menu.classList.add('open');
    backdrop.classList.add('open');
    document.body.classList.add('nav-open');
    toggle.setAttribute('aria-expanded', 'true');
  };

  const closeMenu = () => {
    menu.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (menu.classList.contains('open')) closeMenu();
    else openMenu();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  backdrop.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });

  // Mobile dropdown accordions
  menu.querySelectorAll('.has-dropdown > a').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && menu.classList.contains('open')) closeMenu();
  });
}

/* ---------- Hero Slider (Smart Slider 3 behavior) ---------- */
function initHeroSlider() {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('.hero-slide'));
  const dots = Array.from(slider.querySelectorAll('.hero-dot'));
  const prevBtn = slider.querySelector('.hero-prev');
  const nextBtn = slider.querySelector('.hero-next');
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  const goTo = (index) => {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  };

  const resetTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5500);
  };

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });
  dots.forEach((dot, idx) => dot.addEventListener('click', () => { goTo(idx); resetTimer(); }));

  addSwipe(slider, () => { goTo(current + 1); resetTimer(); }, () => { goTo(current - 1); resetTimer(); });

  resetTimer();
}

/* ---------- Touch Swipe Helper for Mobile ---------- */
function addSwipe(el, onLeft, onRight) {
  let startX = 0;
  let startY = 0;
  el.addEventListener('touchstart', (e) => {
    startX = e.changedTouches[0].clientX;
    startY = e.changedTouches[0].clientY;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) onLeft();
      else onRight();
    }
  }, { passive: true });
}

/* ---------- Testimonials Carousel ---------- */
function initTestimonialCarousel() {
  const track = document.querySelector('.testimonial-track');
  const dotsWrap = document.querySelector('.testimonial-dots');
  if (!track) return;

  const slides = Array.from(track.querySelectorAll('.testimonial-slide'));
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  const getPerView = () => {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  };

  const getMaxIndex = () => Math.max(0, slides.length - getPerView());

  const buildDots = () => {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const count = getMaxIndex() + 1;
    for (let i = 0; i < count; i++) {
      const btn = document.createElement('button');
      btn.className = 'carousel-dot' + (i === current ? ' active' : '');
      btn.setAttribute('aria-label', `Testimonial slide ${i + 1}`);
      btn.addEventListener('click', () => { goTo(i); resetTimer(); });
      dotsWrap.appendChild(btn);
    }
  };

  const goTo = (idx) => {
    const max = getMaxIndex();
    current = idx > max ? 0 : idx < 0 ? max : idx;
    const pct = (100 / getPerView()) * current;
    track.style.transform = `translateX(-${pct}%)`;
    if (dotsWrap) {
      dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }
  };

  const resetTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 4800);
  };

  buildDots();
  goTo(0);
  resetTimer();
  addSwipe(track.parentElement, () => { goTo(current + 1); resetTimer(); }, () => { goTo(current - 1); resetTimer(); });

  window.addEventListener('resize', () => {
    buildDots();
    goTo(Math.min(current, getMaxIndex()));
  });
}

/* ---------- Membership & Certification Logo Carousel ---------- */
function initLogoCarousel() {
  const track = document.querySelector('.logo-track');
  const prevBtn = document.querySelector('.logo-prev');
  const nextBtn = document.querySelector('.logo-next');
  const dotsWrap = document.querySelector('.logo-dots');
  if (!track) return;

  const slides = Array.from(track.querySelectorAll('.logo-slide'));
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  const getPerView = () => (window.innerWidth <= 600 ? 1 : 3);
  const getMaxIndex = () => Math.max(0, slides.length - getPerView());

  const updateCenterClass = () => {
    const pv = getPerView();
    const centerIdx = pv === 3 ? current + 1 : current;
    slides.forEach((s, i) => s.classList.toggle('is-center', i === centerIdx));
  };

  const buildDots = () => {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const count = getMaxIndex() + 1;
    for (let i = 0; i < count; i++) {
      const btn = document.createElement('button');
      btn.className = 'carousel-dot' + (i === current ? ' active' : '');
      btn.setAttribute('aria-label', `Certification slide ${i + 1}`);
      btn.addEventListener('click', () => { goTo(i); resetTimer(); });
      dotsWrap.appendChild(btn);
    }
  };

  const goTo = (idx) => {
    const max = getMaxIndex();
    current = idx > max ? 0 : idx < 0 ? max : idx;
    const pct = (100 / getPerView()) * current;
    track.style.transform = `translateX(-${pct}%)`;
    updateCenterClass();
    if (dotsWrap) {
      dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }
  };

  const resetTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 3500);
  };

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });

  buildDots();
  goTo(0);
  resetTimer();
  addSwipe(track.parentElement, () => { goTo(current + 1); resetTimer(); }, () => { goTo(current - 1); resetTimer(); });

  window.addEventListener('resize', () => {
    buildDots();
    goTo(Math.min(current, getMaxIndex()));
  });
}

/* ---------- Product Enquiry Modal ---------- */
function initEnquiryModal() {
  const modal = document.getElementById('enquiryModal');
  if (!modal) return;

  const productInput = document.getElementById('enquiryProduct');
  const form = document.getElementById('enquiryForm');
  const statusEl = document.getElementById('enquiryStatus');
  const closeBtn = modal.querySelector('.modal-close');

  const openModal = (productName) => {
    if (productInput) productInput.value = productName || 'General Product Enquiry';
    if (statusEl) { statusEl.className = 'form-status'; statusEl.textContent = ''; }
    modal.classList.add('open');
  };

  const closeModal = () => modal.classList.remove('open');

  document.querySelectorAll('[data-enquire]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.getAttribute('data-enquire'));
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        product: (document.getElementById('enquiryProduct')?.value || 'General Product Enquiry').trim(),
        name: (document.getElementById('enquiryName')?.value || '').trim(),
        email: (document.getElementById('enquiryEmail')?.value || '').trim(),
        phone: (document.getElementById('enquiryPhone')?.value || '').trim(),
        message: (document.getElementById('enquiryMessage')?.value || '').trim(),
      };
      sendToBycargoEmail(payload, form.querySelector('button[type="submit"]'), statusEl, form);
    });
  }
}

/* ---------- Gallery Lightbox ---------- */
function initGalleryLightbox() {
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('galleryLightbox');
  if (!items.length || !lightbox) return;

  const lbImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let current = 0;
  const srcs = items.map((el) => el.querySelector('img')?.getAttribute('src') || '');

  const show = (idx) => {
    current = (idx + srcs.length) % srcs.length;
    lbImg.src = srcs[current];
    lightbox.classList.add('open');
  };

  const close = () => lightbox.classList.remove('open');

  items.forEach((el, idx) => el.addEventListener('click', () => show(idx)));
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); show(current - 1); });
  if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); show(current + 1); });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}

/* ---------- Contact Page Form ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('contactStatus');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      product: 'Contact Us / General Requirement',
      name: (document.getElementById('cName')?.value || '').trim(),
      email: (document.getElementById('cEmail')?.value || '').trim(),
      phone: (document.getElementById('cPhone')?.value || '').trim(),
      message: (document.getElementById('cMsg')?.value || '').trim(),
    };
    sendToBycargoEmail(payload, form.querySelector('button[type="submit"]'), statusEl, form);
  });
}

/* ---------- Unified Email Delivery to bycargo1@gmail.com ---------- */
async function sendToBycargoEmail(payload, submitBtn, statusEl, form) {
  const TARGET_EMAIL = 'bycargo1@gmail.com';
  const subject = `BYCARGO Enquiry: ${payload.product} — from ${payload.name}`;
  const mailtoBody = [
    `Topic / Product: ${payload.product}`,
    `Customer Name: ${payload.name}`,
    `Customer Email: ${payload.email}`,
    `Contact Number: ${payload.phone}`,
    '',
    'Requirement / Message:',
    payload.message,
  ].join('\n');

  const openMailtoFallback = () => {
    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
    window.location.href = mailtoUrl;
    if (statusEl) {
      statusEl.className = 'form-status success';
      statusEl.textContent = `Opening your email app to send this enquiry directly to ${TARGET_EMAIL}.`;
    }
    form.reset();
  };

  // When opened via file:// protocol, use mailto directly (AJAX form endpoints require http/https)
  if (window.location.protocol === 'file:') {
    openMailtoFallback();
    return;
  }

  const originalLabel = submitBtn ? submitBtn.textContent : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }
  if (statusEl) {
    statusEl.className = 'form-status sending';
    statusEl.textContent = `Sending your requirement to ${TARGET_EMAIL}...`;
  }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        Product: payload.product,
        Name: payload.name,
        Email: payload.email,
        'Contact Number': payload.phone,
        Message: payload.message,
        Page: window.location.href,
      }),
    });

    if (res.ok) {
      if (statusEl) {
        statusEl.className = 'form-status success';
        statusEl.textContent = `Thank you! Your enquiry has been sent to ${TARGET_EMAIL}. Our export team will contact you shortly.`;
      }
      form.reset();
    } else {
      openMailtoFallback();
    }
  } catch (err) {
    openMailtoFallback();
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  }
}

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}
