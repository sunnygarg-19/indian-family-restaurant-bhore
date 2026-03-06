/* ============================================
   INDIAN FAMILY RESTAURANT — SCRIPT.JS
   Updated with real photos & real details
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. NAVBAR
     ========================================== */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const navItems  = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNav();
    toggleBackToTop();
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  navItems.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    navItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
  }

  /* ==========================================
     2. PARALLAX HERO — subtle parallax on real photo
     ========================================== */
  const heroBg = document.getElementById('heroBg');
  window.addEventListener('scroll', () => {
    if (!heroBg) return;
    heroBg.style.transform = `translateY(${window.scrollY * 0.25}px)`;
  }, { passive: true });

  /* ==========================================
     3. COUNTER ANIMATION
     ========================================== */
  let countersStarted = false;
  const counters = document.querySelectorAll('.stat-num');

  new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting && !countersStarted) startCounters(); });
  }, { threshold: 0.5 }).observe(document.querySelector('.hero-stats') || document.body);

  function startCounters() {
    countersStarted = true;
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-count');
      const step = target / 110;
      let current = 0;
      const update = () => {
        current += step;
        if (current < target) { counter.textContent = Math.floor(current); requestAnimationFrame(update); }
        else counter.textContent = target;
      };
      requestAnimationFrame(update);
    });
  }

  /* ==========================================
     4. SCROLL REVEAL
     ========================================== */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-fade');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => revealObs.observe(el));

  /* ==========================================
     5. RIPPLE
     ========================================== */
  function addRipple(btn) {
    if (btn.dataset.r) return;
    btn.dataset.r = '1';
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const rip = document.createElement('span');
      rip.className = 'ripple-effect';
      rip.style.cssText = `left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px;width:${size}px;height:${size}px;`;
      this.appendChild(rip);
      rip.addEventListener('animationend', () => rip.remove());
    });
  }
  document.querySelectorAll('.ripple').forEach(addRipple);

  /* ==========================================
     6. MENU FILTER
     ========================================== */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.dish-card').forEach((card, i) => {
        const cats = card.getAttribute('data-category') || '';
        const show = filter === 'all' || cats.includes(filter);
        if (show) {
          card.classList.remove('hidden');
          card.style.animationDelay = `${(i % 4) * 0.07}s`;
          card.classList.add('fade-in');
          card.addEventListener('animationend', () => card.classList.remove('fade-in'), { once: true });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ==========================================
     7. CAROUSEL
     ========================================== */
  const slides = [
    { emoji:'🍚', bg:'#c97d2c,#e8a44a', name:'Chicken Biryani',    desc:'Fragrant slow-cooked rice with tender chicken', price:'₹180', tag:'non-veg' },
    { emoji:'🍗', bg:'#d45a00,#ff8c42', name:'Butter Chicken',     desc:'Creamy tomato gravy with juicy chicken',        price:'₹200', tag:'non-veg' },
    { emoji:'🧀', bg:'#2e7d32,#66bb6a', name:'Paneer Curry',       desc:'Soft cottage cheese in rich spiced gravy',      price:'₹160', tag:'veg' },
    { emoji:'🍱', bg:'#f57f17,#ffca28', name:'Veg Thali',          desc:'Complete wholesome platter — full meal',        price:'₹120', tag:'veg' },
    { emoji:'🍡', bg:'#e65100,#ffb300', name:'Besan Laddu',        desc:'Pure ghee gram-flour sweets with cardamom',    price:'₹60',  tag:'dessert' },
    { emoji:'🍪', bg:'#4e342e,#8d6e63', name:'Thekuwa',            desc:'Traditional Bihari crispy jaggery sweet',      price:'₹50',  tag:'dessert' },
    { emoji:'🍬', bg:'#880e4f,#f06292', name:'Khajuli',            desc:'Festive crispy coconut Bihari sweet bites',    price:'₹55',  tag:'dessert' },
    { emoji:'🍖', bg:'#bf360c,#ff7043', name:'Mutton Curry',       desc:'Slow-cooked mutton in bold Bihari masala',     price:'₹250', tag:'non-veg' },
  ];

  const track = document.getElementById('carouselTrack');
  const dots  = document.getElementById('carouselDots');
  const prev  = document.getElementById('prevArrow');
  const next  = document.getElementById('nextArrow');

  if (track) {
    slides.forEach(s => {
      const tc = s.tag === 'veg' ? 'veg-tag' : s.tag === 'non-veg' ? 'non-veg-tag' : 'dessert-tag';
      const slide = document.createElement('div');
      slide.className = 'carousel-slide';
      slide.innerHTML = `
        <div class="cs-img" style="background:linear-gradient(135deg,${s.bg});">
          <span style="font-size:5rem;filter:drop-shadow(0 4px 12px rgba(0,0,0,.4))">${s.emoji}</span>
        </div>
        <div class="cs-info">
          <span class="dish-tag ${tc}" style="margin-bottom:8px;display:inline-block">${s.tag.toUpperCase()}</span>
          <h3>${s.name}</h3><p>${s.desc}</p>
          <div class="cs-footer">
            <span class="cs-price">${s.price}</span>
            <span class="dine-in-tag" style="font-size:.75rem;padding:6px 12px;">🍽️ Dine In Only</span>
          </div>
        </div>`;
      track.appendChild(slide);
    });

    let idx = 0;
    const slideW = 344;
    const maxIdx = slides.length - Math.floor(window.innerWidth / slideW);

    slides.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = `c-dot ${i === 0 ? 'active' : ''}`;
      d.setAttribute('aria-label', `Slide ${i+1}`);
      d.addEventListener('click', () => goTo(i));
      dots.appendChild(d);
    });

    function goTo(i) {
      idx = Math.max(0, Math.min(i, Math.max(0, maxIdx)));
      track.style.transform = `translateX(-${idx * slideW}px)`;
      dots.querySelectorAll('.c-dot').forEach((d, j) => d.classList.toggle('active', j === idx));
    }

    prev.addEventListener('click', () => goTo(idx - 1 < 0 ? slides.length - 1 : idx - 1));
    next.addEventListener('click', () => goTo(idx + 1 > maxIdx ? 0 : idx + 1));

    let auto = setInterval(() => goTo(idx >= maxIdx ? 0 : idx + 1), 3500);
    track.addEventListener('mouseenter', () => clearInterval(auto));
    track.addEventListener('mouseleave', () => { auto = setInterval(() => goTo(idx >= maxIdx ? 0 : idx + 1), 3500); });

    // Touch swipe
    let sx = null;
    track.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    track.addEventListener('touchend', e => {
      if (sx === null) return;
      const diff = sx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) diff > 0 ? next.click() : prev.click();
      sx = null;
    }, { passive: true });

    setTimeout(() => track.querySelectorAll('.ripple').forEach(addRipple), 100);
  }

  /* ==========================================
     8. REAL PHOTO LIGHTBOX
     ========================================== */
  const realPhotos = [
    { src: 'img_entrance.webp',  caption: '🎪 Grand Entrance — Indian Family Restaurant, Bhore' },
    { src: 'img_dining1.webp',   caption: '🎉 Festive Celebration Dining Hall' },
    { src: 'img_celebration.webp', caption: '🌸 Beautifully Decorated Event Stage' },
    { src: 'img_dining2.webp',   caption: '🍽️ Main Dining Hall & Sweet Counter' },
    { src: 'img_entrance2.webp', caption: '🔒 Entrance Lobby with CCTV Security' },
    { src: 'img_dining3.webp',   caption: '🪑 Dining Area with Orange Chairs & Food Display' },
  ];

  let lbIdx = 0;
  const lb      = document.getElementById('realLightbox');
  const lbImg   = document.getElementById('realLbImg');
  const lbCap   = document.getElementById('realLbCaption');
  const lbClose = document.getElementById('realLbClose');
  const lbPrev  = document.getElementById('realLbPrev');
  const lbNext  = document.getElementById('realLbNext');

  window.openRealLightbox = function(index) {
    lbIdx = index;
    lbImg.src = realPhotos[index].src;
    lbImg.alt = realPhotos[index].caption;
    lbCap.textContent = realPhotos[index].caption;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function closeLb() { lb.classList.remove('open'); document.body.style.overflow = ''; }

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  if (lbPrev) lbPrev.addEventListener('click', e => { e.stopPropagation(); window.openRealLightbox(lbIdx > 0 ? lbIdx - 1 : realPhotos.length - 1); });
  if (lbNext) lbNext.addEventListener('click', e => { e.stopPropagation(); window.openRealLightbox(lbIdx < realPhotos.length - 1 ? lbIdx + 1 : 0); });

  // Interior section click
  document.querySelectorAll('.int-big, .int-small, .int-wide').forEach(el => {
    el.style.cursor = 'pointer';
  });

  document.addEventListener('keydown', e => {
    if (!lb || !lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft' && lbPrev) lbPrev.click();
    if (e.key === 'ArrowRight' && lbNext) lbNext.click();
  });

  /* ==========================================
     9. REVIEWS SLIDER
     ========================================== */
  const rTrack = document.getElementById('reviewsTrack');
  const rDots  = document.getElementById('reviewDots');
  const rPrev  = document.getElementById('revPrev');
  const rNext  = document.getElementById('revNext');

  if (rTrack) {
    const cards = rTrack.querySelectorAll('.review-card');
    const rw = 364;
    let ri = 0;
    const rm = cards.length - 1;

    cards.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = `r-dot ${i === 0 ? 'active' : ''}`;
      d.setAttribute('aria-label', `Review ${i+1}`);
      d.addEventListener('click', () => rGoTo(i));
      rDots.appendChild(d);
    });

    function rGoTo(i) {
      ri = Math.max(0, Math.min(i, rm));
      rTrack.style.transform = `translateX(-${ri * rw}px)`;
      rDots.querySelectorAll('.r-dot').forEach((d, j) => d.classList.toggle('active', j === ri));
    }

    rPrev.addEventListener('click', () => rGoTo(ri <= 0 ? rm : ri - 1));
    rNext.addEventListener('click', () => rGoTo(ri >= rm ? 0 : ri + 1));

    let rAuto = setInterval(() => rGoTo(ri >= rm ? 0 : ri + 1), 5000);
    rTrack.addEventListener('mouseenter', () => clearInterval(rAuto));
    rTrack.addEventListener('mouseleave', () => { rAuto = setInterval(() => rGoTo(ri >= rm ? 0 : ri + 1), 5000); });
  }

  /* ==========================================
     10. CONTACT FORM VALIDATION
     ========================================== */
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const resetBtn= document.getElementById('resetForm');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      const nameEl = document.getElementById('name');
      const nameErr = document.getElementById('nameError');
      if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
        nameErr.textContent = 'Please enter your full name';
        nameEl.closest('.form-group').classList.add('error');
        valid = false;
      } else { nameErr.textContent = ''; nameEl.closest('.form-group').classList.remove('error'); }

      const phoneEl = document.getElementById('phone');
      const phoneErr = document.getElementById('phoneError');
      const pv = phoneEl.value.replace(/\s/g, '');
      if (!pv || !/^[+]?[0-9]{10,13}$/.test(pv)) {
        phoneErr.textContent = 'Please enter a valid 10-digit phone number';
        phoneEl.closest('.form-group').classList.add('error');
        valid = false;
      } else { phoneErr.textContent = ''; phoneEl.closest('.form-group').classList.remove('error'); }

      const msgEl = document.getElementById('message');
      const msgErr = document.getElementById('messageError');
      if (!msgEl.value.trim() || msgEl.value.trim().length < 5) {
        msgErr.textContent = 'Please write a short message';
        msgEl.closest('.form-group').classList.add('error');
        valid = false;
      } else { msgErr.textContent = ''; msgEl.closest('.form-group').classList.remove('error'); }

      if (valid) {
        success.classList.add('visible');
        createConfetti();
      }
    });

    if (resetBtn) resetBtn.addEventListener('click', () => { form.reset(); success.classList.remove('visible'); });

    ['name','phone','message'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', () => el.closest('.form-group').classList.remove('error'));
    });
  }

  /* ==========================================
     11. TOAST
     ========================================== */
  const toast = document.getElementById('orderToast');
  window.showToast = function() {
    // Dine-in only — no delivery/online order
  };
  

  /* ==========================================
     12. BACK TO TOP
     ========================================== */
  const btt = document.getElementById('backToTop');
  function toggleBackToTop() { if (btt) btt.classList.toggle('visible', window.scrollY > 400); }
  if (btt) btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ==========================================
     13. SMOOTH SCROLL
     ========================================== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
      }
    });
  });

  /* ==========================================
     14. CONFETTI
     ========================================== */
  function createConfetti() {
    const colors = ['#ff6b35','#ffd166','#4caf50','#ffffff','#ff9800'];
    if (!document.getElementById('cStyle')) {
      const s = document.createElement('style');
      s.id = 'cStyle';
      s.textContent = `@keyframes cFall{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(60vh) rotate(720deg);opacity:0}}`;
      document.head.appendChild(s);
    }
    for (let i = 0; i < 50; i++) {
      const p = document.createElement('div');
      const sz = Math.random() * 8 + 4;
      p.style.cssText = `position:fixed;z-index:10000;top:40%;left:${Math.random()*100}vw;width:${sz}px;height:${sz}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>.5?'50%':'2px'};pointer-events:none;animation:cFall ${1.5+Math.random()}s ease forwards;`;
      document.body.appendChild(p);
      p.addEventListener('animationend', () => p.remove());
    }
  }

  /* ==========================================
     INIT
     ========================================== */
  updateActiveNav();
  toggleBackToTop();

  requestAnimationFrame(() => {
    document.querySelectorAll('.reveal-up, .reveal-fade').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add('visible');
    });
  });

  console.log('%c🍛 Indian Family Restaurant — Bhore, Gopalganj', 'color:#ff6b35;font-size:1.1rem;font-weight:bold;');
  console.log('%c📞 8563841342 | 8707863493 | ⭐ 4.2 Rated', 'color:#ffd166;font-size:.85rem;');
});
