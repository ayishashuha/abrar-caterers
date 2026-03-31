// ===== NAVBAR =====
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Active nav link
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== PHONE NUMBER POPUP FOR MENU BUTTON =====
function initMenuPopup() {
  const menuBtn = document.getElementById('menu-popup-btn');
  if (!menuBtn) return;

  const overlay   = document.getElementById('phone-popup-overlay');
  const closeBtn  = document.getElementById('phone-popup-close');
  const submitBtn = document.getElementById('phone-popup-submit');
  const phoneInput = document.getElementById('phone-popup-input');
  const errorEl   = document.getElementById('phone-popup-error');

  if (!overlay) return; // safety check

  function openPopup() {
    overlay.style.display = 'flex';
    // small delay so display:flex renders before opacity transition kicks in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        overlay.classList.add('open');
      });
    });
    document.body.style.overflow = 'hidden';
    setTimeout(() => { if (phoneInput) phoneInput.focus(); }, 350);
  }

  function closePopup() {
    overlay.classList.remove('open');
    // wait for CSS transition to finish before hiding
    setTimeout(() => {
      overlay.style.display = 'none';
      document.body.style.overflow = '';
      if (phoneInput) phoneInput.value = '';
      if (errorEl) { errorEl.style.display = 'none'; errorEl.textContent = ''; }
    }, 320);
  }

  menuBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openPopup();
  });

  if (closeBtn) closeBtn.addEventListener('click', closePopup);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePopup();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closePopup();
  });

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const val = phoneInput ? phoneInput.value.trim().replace(/\s/g, '') : '';
      if (!val || !/^[0-9]{10}$/.test(val)) {
        if (errorEl) {
          errorEl.textContent = 'Please enter a valid 10-digit mobile number.';
          errorEl.style.display = 'block';
        }
        if (phoneInput) phoneInput.focus();
        return;
      }
      if (errorEl) errorEl.style.display = 'none';
      closePopup();
      setTimeout(() => { window.location.href = 'menu.html'; }, 330);
    });

    if (phoneInput) {
      phoneInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') submitBtn.click();
      });
      phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/[^0-9]/g, '').slice(0, 10);
      });
    }
  }
}

// Run after DOM is fully ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMenuPopup);
} else {
  initMenuPopup();
}

// ===== MENU TABS =====
const menuTabs = document.querySelectorAll('.menu-tab');
const menuSections = document.querySelectorAll('.menu-section');
menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => t.classList.remove('active'));
    menuSections.forEach(s => s.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.tab);
    if (target) target.classList.add('active');
  });
});

// ===== GALLERY FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    galleryItems.forEach(item => {
      item.style.display = (cat === 'all' || item.dataset.cat === cat) ? 'block' : 'none';
    });
  });
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    if (!lightbox) return;
    lightboxImg.src = item.querySelector('img').src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.closest('.lightbox-close')) {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ===== RADIO LABELS =====
document.querySelectorAll('.radio-label').forEach(label => {
  const radio = label.querySelector('input[type="radio"]');
  if (radio) {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.radio-label').forEach(l => l.classList.remove('selected'));
      if (radio.checked) label.classList.add('selected');
    });
  }
});

// ===== CONTACT FORM =====
const enquiryForm = document.getElementById('enquiry-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const checkbox = enquiryForm.querySelector('input[type="checkbox"]');
    if (!checkbox.checked) {
      alert('Please agree to the Terms and Conditions before submitting.');
      return;
    }
    enquiryForm.style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
    setTimeout(() => {
      enquiryForm.reset();
      enquiryForm.style.display = 'block';
      document.getElementById('form-success').style.display = 'none';
    }, 4000);
  });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== VIDEO FALLBACK =====
document.querySelectorAll('video').forEach(video => {
  let playing = false;
  video.addEventListener('playing', () => { playing = true; }, { once: true });
  setTimeout(() => {
    if (!playing) video.style.display = 'none';
  }, 4000);
});