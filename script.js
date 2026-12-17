document.addEventListener('DOMContentLoaded', () => {
  // First-visit / per-session welcome animation (skipped on reload, plays again when reopened)
  const welcomeOverlay = document.getElementById('welcomeOverlay');
  if (welcomeOverlay && !sessionStorage.getItem('moda_welcomed')) {
    welcomeOverlay.hidden = false;
    sessionStorage.setItem('moda_welcomed', '1');
    setTimeout(() => {
      welcomeOverlay.classList.add('fade-out');
      setTimeout(() => {
        welcomeOverlay.hidden = true;
      }, 650);
    }, 1400);
  }

  // Language switcher (EN / ID)
  const translations = {
    en: {
      announcement: 'YEAR-END PROMO: 15% OFF ALL SERVICES UNTIL JAN 1ST • BANDUNG DROP-OFF & NATIONWIDE SHIPPING',
      navServices: 'Services',
      navModding: 'Modding Lines',
      navHowTo: 'How to Order',
      navBook: 'Book Slot',
      hero1Title: 'MAKING YOUR BOARD<br />SOUND &amp; FEEL RIGHT.',
      hero1Desc: 'Dedicated mechanical keyboard care and custom tuning studio. Local drop-off (GoSend / GrabExpress Instant) & nationwide shipping across Indonesia.',
      heroBookBtn: 'Book Your Slot',
      heroPriceBtn: 'View Pricelist',
      pricelistEyebrow: 'PRICELIST',
      servicesTitle: 'Our Services',
      sopEyebrow: 'SERVICE SOP',
      sopTitle: 'How to Order',
      sop1Title: 'Book Your Slot',
      sop1Desc: 'Fill out the reservation form below or DM us on Instagram to lock your queue slot.',
      sop2Title: 'Drop-Off or Ship',
      sop2Desc: 'Send via GoSend/GrabExpress Instant (Bandung) or JNE/J&T/SiCepat nationwide.',
      sop3Title: 'Clean, Lube & Mod',
      sop3Desc: 'Arrival QC & key test first, followed by 2–4 working days of precision tuning.',
      sop4Title: 'Sound Test & Return',
      sop4Desc: 'Receive your before/after sound test video, settle payment, and we ship it back safely.',
      bookingEyebrow: 'RESERVATION',
      bookingTitle: 'Book Your Slot',
      bookingSub: 'Send your booking details directly to our Instagram DM (@modastudio.kb) for fast confirmation.',
      bookingSubmit: 'Send Booking via Instagram',
      bookingHint: 'Booking details are copied automatically — just paste & send in Instagram DM.'
    },
    id: {
      announcement: 'PROMO AKHIR TAHUN: DISKON 15% SEMUA LAYANAN HINGGA 1 JANUARI • DROP-OFF BANDUNG & KIRIM SELURUH INDONESIA',
      navServices: 'Layanan',
      navModding: 'Jenis Modding',
      navHowTo: 'Cara Order',
      navBook: 'Booking Slot',
      hero1Title: 'BIKIN KEYBOARD KAMU<br />MAKIN ENAK &amp; THOCKY.',
      hero1Desc: 'Studio perawatan dan custom tuning mechanical keyboard di Bandung. Terima drop-off lokal (GoSend / GrabExpress Instant) & pengiriman seluruh Indonesia.',
      heroBookBtn: 'Booking Slot Sekarang',
      heroPriceBtn: 'Lihat Daftar Harga',
      pricelistEyebrow: 'DAFTAR HARGA',
      servicesTitle: 'Layanan Kami',
      sopEyebrow: 'SOP LAYANAN',
      sopTitle: 'Cara Order',
      sop1Title: 'Booking Slot',
      sop1Desc: 'Isi form reservasi di bawah atau DM Instagram kami untuk mengamankan slot antrean.',
      sop2Title: 'Drop-Off atau Kirim',
      sop2Desc: 'Kirim via GoSend/GrabExpress Instant (Bandung) atau JNE/J&T/SiCepat se-Indonesia.',
      sop3Title: 'Clean, Lube & Mod',
      sop3Desc: 'QC & tes tombol saat tiba, dilanjutkan pengerjaan presisi 2–4 hari kerja.',
      sop4Title: 'Sound Test & Kirim Balik',
      sop4Desc: 'Terima video sound test before/after, selesaikan pembayaran, dan keyboard dikirim kembali.',
      bookingEyebrow: 'RESERVASI',
      bookingTitle: 'Booking Slot Kamu',
      bookingSub: 'Kirim detail booking langsung ke DM Instagram kami (@modastudio.kb) untuk konfirmasi cepat.',
      bookingSubmit: 'Kirim Booking via Instagram',
      bookingHint: 'Detail booking otomatis tersalin — tinggal paste & kirim di DM Instagram.'
    }
  };

  const langSelect = document.getElementById('langSelect');

  function applyLanguage(lang) {
    if (!translations[lang]) return;
    document.documentElement.lang = lang;
    if (langSelect) langSelect.value = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });
  }

  // Auto-detect device language (Indonesian -> 'id', otherwise 'en')
  const deviceLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
  applyLanguage(deviceLang.startsWith('id') ? 'id' : 'en');

  langSelect?.addEventListener('change', (e) => {
    applyLanguage(e.target.value);
  });

  // Scroll-reveal animations
  const revealTargets = document.querySelectorAll(
    '.section-header, .product-card, .featured-visual, .featured-details, .sop-card, .booking-form'
  );
  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal');
    if (el.classList.contains('product-card') || el.classList.contains('sop-card')) {
      el.style.transitionDelay = `${(idx % 4) * 80}ms`;
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // Dropdown menu
  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  if (dropdown && dropdownToggle) {
    dropdownToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.toggle('open');
      dropdownToggle.setAttribute('aria-expanded', String(isOpen));
    });
    document.addEventListener('click', () => {
      dropdown.classList.remove('open');
      dropdownToggle.setAttribute('aria-expanded', 'false');
    });
  }

  // Search overlay
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const serviceCards = document.querySelectorAll('#servicesGrid .product-card');

  if (searchToggle && searchOverlay && searchClose && searchInput) {
    searchToggle.addEventListener('click', () => {
      searchOverlay.hidden = false;
      searchInput.focus();
    });
    searchClose.addEventListener('click', () => {
      searchOverlay.hidden = true;
      searchInput.value = '';
      serviceCards.forEach((card) => (card.style.display = ''));
    });
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      serviceCards.forEach((card) => {
        const name = (card.dataset.serviceName || '').toLowerCase();
        card.style.display = !q || name.includes(q) ? '' : 'none';
      });
    });
  }

  // Hero slideshow
  const heroSlides = document.querySelectorAll('#heroTrack .hero-slide');
  const heroCounter = document.getElementById('heroCounter');
  let heroIndex = 0;

  function showHeroSlide(idx) {
    heroIndex = (idx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle('active', i === heroIndex));
    if (heroCounter) heroCounter.textContent = `${heroIndex + 1} / ${heroSlides.length}`;
  }

  document.getElementById('heroPrev')?.addEventListener('click', () => showHeroSlide(heroIndex - 1));
  document.getElementById('heroNext')?.addEventListener('click', () => showHeroSlide(heroIndex + 1));

  // Gallery slideshow
  const gallerySlides = document.querySelectorAll('#galleryTrack .gallery-slide');
  const galleryDots = document.querySelectorAll('#galleryDots .dot');
  let galleryIndex = 0;

  function showGallerySlide(idx) {
    galleryIndex = (idx + gallerySlides.length) % gallerySlides.length;
    gallerySlides.forEach((s, i) => s.classList.toggle('active', i === galleryIndex));
    galleryDots.forEach((d, i) => d.classList.toggle('active', i === galleryIndex));
  }

  document.getElementById('galleryPrev')?.addEventListener('click', () => showGallerySlide(galleryIndex - 1));
  document.getElementById('galleryNext')?.addEventListener('click', () => showGallerySlide(galleryIndex + 1));
  galleryDots.forEach((dot) => {
    dot.addEventListener('click', () => showGallerySlide(Number(dot.dataset.index)));
  });

  // Featured bundle layout variants
  const variantBtns = document.querySelectorAll('#layoutVariants .variant-btn');
  const bundleImage = document.getElementById('bundleImage');
  const bundlePrice = document.getElementById('bundlePrice');
  const notesInput = document.getElementById('notes');
  let selectedLayout = '60% / 65% (Rp 225.000)';

  variantBtns.forEach((btn) => {
    if (btn.dataset.img) {
      const preload = new Image();
      preload.src = btn.dataset.img;
    }
    btn.addEventListener('click', () => {
      variantBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedLayout = btn.dataset.layout || selectedLayout;
      if (bundleImage && btn.dataset.img && bundleImage.getAttribute('src') !== btn.dataset.img) {
        bundleImage.classList.add('is-switching');
        setTimeout(() => {
          bundleImage.src = btn.dataset.img;
          bundleImage.alt = `Full Mod Bundle ${btn.textContent.trim()} Keyboard`;
          bundleImage.classList.remove('is-switching');
        }, 180);
      }
      if (bundlePrice && btn.dataset.price) {
        bundlePrice.textContent = btn.dataset.price;
      }
    });
  });

  // Auto-select service & scroll to booking
  const serviceSelect = document.getElementById('serviceType');
  document.querySelectorAll('.book-service-btn, [data-select-service]').forEach((el) => {
    el.addEventListener('click', () => {
      const svc = el.dataset.service || el.dataset.selectService;
      if (svc && serviceSelect) {
        serviceSelect.value = svc;
      }
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.getElementById('bookBundleBtn')?.addEventListener('click', () => {
    if (serviceSelect) serviceSelect.value = 'Full Mod Bundle';
    if (notesInput && !notesInput.value.includes(selectedLayout)) {
      notesInput.value = `Layout: ${selectedLayout}${notesInput.value ? ' | ' + notesInput.value : ''}`;
    }
  });

  // Instagram Booking Form
  const bookingForm = document.getElementById('bookingForm');
  bookingForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const model = document.getElementById('keyboardModel').value.trim();
    const service = document.getElementById('serviceType').value;
    const delivery = document.getElementById('deliveryMethod').value;
    const notes = document.getElementById('notes').value.trim();

    const msg = [
      `Halo MODA STUDIO! Saya ingin booking slot:`,
      `- Nama: ${name}`,
      `- Keyboard: ${model}`,
      `- Layanan: ${service}`,
      `- Pengiriman: ${delivery}`,
      notes ? `- Catatan: ${notes}` : ''
    ].filter(Boolean).join('\n');

    try {
      await navigator.clipboard.writeText(msg);
    } catch (_) {
      // Clipboard may be blocked in some contexts; still open Instagram
    }

    window.open('https://ig.me/m/modastudio.kb', '_blank', 'noopener');
  });
});
