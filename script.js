/* ═══════════════════════════════════════════════════
   IMAGE CONFIGURATION – centralized image paths
   Replace paths here to update all images at once.
═══════════════════════════════════════════════════ */

const IMAGES = {
  hero: 'anh/couple/optimized/IMG_1365.JPG',
  heroThumbs: [
    'anh/couple/optimized/IMG_1365.JPG',
    'anh/couple/optimized/IMG_1366.JPG',
    'anh/couple/optimized/IMG_1372.jpeg'
  ],
  story: {
    main: '/images/story-main.jpg',
    side: '/images/story-side.jpg'
  },
  featured: [
    '/images/featured-01.jpg',
    '/images/featured-02.jpg',
    '/images/featured-03.jpg'
  ],
  portfolio: [
    '/images/portfolio-01.jpg',
    '/images/portfolio-02.jpg',
    '/images/portfolio-03.jpg',
    '/images/portfolio-04.jpg',
    '/images/portfolio-05.jpg',
    '/images/portfolio-06.jpg',
    '/images/portfolio-07.jpg'
  ],
  cta: '/images/cta.jpg'
};

/* ═══════════════════════════════════════════════════
   ADMIN DATA SYNC – Tự động đồng bộ dữ liệu từ Cloud (Firebase Realtime Database)
   Giúp mọi người dùng ở các thiết bị khác nhau luôn thấy cùng dữ liệu mới nhất
═══════════════════════════════════════════════════ */
const FIREBASE_DB_URL = 'https://dabit-57287-default-rtdb.asia-southeast1.firebasedatabase.app/dabbit_admin_data.json';

function applyAdminData(customData) {
  let data = customData;
  if (!data) {
    const raw = localStorage.getItem('dabbit_admin_data');
    if (raw) {
      try {
        data = JSON.parse(raw);
        if (!data.version || data.version < 2) {
          localStorage.removeItem('dabbit_admin_data');
          data = null;
        }
      } catch (_) {
        data = null;
      }
    }
  }
  if (!data) return;

  try {
    window.__DABBIT_ADMIN_DATA = data;

    function esc(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function nl2br(s) {
      return esc(s).replace(/\n/g, '<br>');
    }

    // 1. Cập nhật Hero Slides & Thumbs
    if (Array.isArray(data.hero) && data.hero.length) {
      const slides = document.querySelectorAll('.hero-slide');
      const thumbs = document.querySelectorAll('.hero-thumb-item');

      data.hero.forEach((src, idx) => {
        if (!src) return;
        if (slides[idx]) {
          const img = slides[idx].querySelector('img');
          if (img) img.src = src;
        }
        if (thumbs[idx]) {
          thumbs[idx].setAttribute('data-src', src);
          const thumbImg = thumbs[idx].querySelector('img');
          if (thumbImg) thumbImg.src = src;
        }
      });
    }

    // 2. Cập nhật Featured Stories
    if (Array.isArray(data.featured) && data.featured.length) {
      const featCards = document.querySelectorAll('.feat-card');
      data.featured.forEach((feat, idx) => {
        const card = featCards[idx];
        if (!card || !feat) return;
        if (feat.title) {
          const titleEl = card.querySelector('.feat-title');
          if (titleEl) titleEl.textContent = feat.title;
          card.setAttribute('data-title', feat.title);
        }
        if (feat.category) {
          const catEl = card.querySelector('.feat-category');
          if (catEl) catEl.textContent = feat.category;
          card.setAttribute('data-cat', feat.category);
        }
        if (feat.type) {
          card.setAttribute('data-story', feat.type);
          const link = card.querySelector('.feat-link');
          if (link) link.setAttribute('data-story', feat.type);
        }
        if (feat.image) {
          const img = card.querySelector('img');
          if (img) img.src = feat.image;
        }
      });
    }

    // 3. Cập nhật Bảng Giá (Pricing)
    if (data.pricing) {
      const pricingCards = document.querySelectorAll('.pricing-two-col .pricing-service');

      // Gói dịch vụ 1 (Kỷ yếu)
      const kyCard = pricingCards[0];
      if (kyCard && data.pricing.ky) {
        const ky = data.pricing.ky;
        if (ky.name !== undefined) {
          const nameEl = kyCard.querySelector('.pricing-name');
          if (nameEl && ky.name.trim()) nameEl.textContent = ky.name;
        }
        if (ky.tagline !== undefined) {
          const tagEl = kyCard.querySelector('.pricing-tagline');
          if (tagEl) tagEl.textContent = ky.tagline;
        }
        if (Array.isArray(ky.packages)) {
          const pkgWrap = kyCard.querySelector('.pricing-packages');
          if (pkgWrap) {
            pkgWrap.innerHTML = ky.packages.map(p => `
              <div class="pricing-pkg">
                <div class="pricing-pkg-left">
                  <span class="pkg-label">${esc(p.label)}</span>
                </div>
                <span class="pkg-price">${esc(p.price)}</span>
              </div>
            `).join('');
          }
        }
        if (Array.isArray(ky.includes)) {
          const incWrap = kyCard.querySelector('.pricing-includes-list');
          if (incWrap) {
            incWrap.innerHTML = ky.includes.map(inc => `
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                ${esc(inc)}
              </li>
            `).join('');
          }
        }
        if (ky.note !== undefined) {
          const noteEl = kyCard.querySelector('.pricing-note');
          if (noteEl) {
            noteEl.innerHTML = ky.note.split('\n').map(l => esc(l)).join('<br>');
          }
        }
      }

      // Gói dịch vụ 2 (Tết)
      const tetCard = pricingCards[1];
      if (tetCard && data.pricing.tet) {
        const tet = data.pricing.tet;
        if (tet.name !== undefined) {
          const nameEl = tetCard.querySelector('.pricing-name');
          if (nameEl && tet.name.trim()) nameEl.textContent = tet.name;
        }
        if (tet.tagline !== undefined) {
          const tagEl = tetCard.querySelector('.pricing-tagline');
          if (tagEl) tagEl.textContent = tet.tagline;
        }
        if (Array.isArray(tet.packages)) {
          const pkgWrap = tetCard.querySelector('.pricing-packages');
          if (pkgWrap) {
            pkgWrap.innerHTML = tet.packages.map(p => {
              const isAddon = p.label.toLowerCase().includes('phụ thu') || p.price.trim().startsWith('+');
              return `
                <div class="pricing-pkg ${isAddon ? 'pricing-pkg--addon' : ''}">
                  <div class="pricing-pkg-left">
                    <span class="pkg-label">${esc(p.label)}</span>
                  </div>
                  <span class="pkg-price ${isAddon ? 'pkg-price--accent' : ''}">${esc(p.price)}</span>
                </div>
              `;
            }).join('');
          }
        }
        if (tet.note !== undefined) {
          const noteEl = tetCard.querySelector('.pricing-note');
          if (noteEl) {
            noteEl.innerHTML = tet.note.split('\n').map(l => esc(l)).join('<br>');
          }
        }
      }
    }

    // 4. Cập nhật Grid Portfolio & Thư mục ảnh
    const hasFolders = Array.isArray(data.portfolioFolders);
    if (hasFolders) {
      if (typeof window.__renderDabbitPortfolio === 'function') {
        window.__renderDabbitPortfolio(data);
      }
    } else if (data.portfolio || data.portfolioCovers) {
      ['ki-yeu', 'couple', 'tet'].forEach(cat => {
        const catImages = (data.portfolio && data.portfolio[cat]) || [];
        const coverSrc  = (data.portfolioCovers && data.portfolioCovers[cat]) || catImages[0];

        // 4.1 Cập nhật ảnh bìa lớn (port-wide)
        const wideItem = document.querySelector(`.port-item.port-wide[data-category="${cat}"]`);
        if (wideItem && coverSrc) {
          const img = wideItem.querySelector('img');
          if (img) img.src = coverSrc;
        }

        // 4.2 Cập nhật các ảnh còn lại trong category
        const remainingImages = coverSrc ? catImages.filter(x => x !== coverSrc) : catImages;
        const portraitItems = document.querySelectorAll(`.port-item:not(.port-wide)[data-category="${cat}"]`);
        portraitItems.forEach((item, idx) => {
          if (remainingImages[idx]) {
            const img = item.querySelector('img');
            if (img) img.src = remainingImages[idx];
          }
        });
      });
    }

    // Đồng bộ danh sách ảnh trong popup Album Modal
    if (typeof window.__updateDabbitAlbumData === 'function') {
      window.__updateDabbitAlbumData(data);
    }

    // 5. Cập nhật Tiêu đề & Nội dung chung (Content)
    if (data.content) {
      const c = data.content;
      if (c.heroLabel) {
        const el = document.querySelector('.hero-label');
        if (el) el.textContent = c.heroLabel;
      }
      if (c.heroTitle) {
        const el = document.querySelector('.hero-title');
        if (el) el.innerHTML = nl2br(c.heroTitle);
      }
      if (c.heroSubtitle) {
        const el = document.querySelector('.hero-subtitle');
        if (el) el.innerHTML = nl2br(c.heroSubtitle);
      }
      if (c.portfolioTitle) {
        const el = document.querySelector('.portfolio-title');
        if (el) el.innerHTML = nl2br(c.portfolioTitle);
      }
      if (c.pricingTitle) {
        const el = document.querySelector('.pricing-title');
        if (el) el.innerHTML = nl2br(c.pricingTitle);
      }
      if (c.availTitle) {
        const el = document.querySelector('.avail-title');
        if (el) el.innerHTML = nl2br(c.availTitle);
      }
      if (c.ctaTitle) {
        const el = document.querySelector('.cta-title');
        if (el) el.innerHTML = nl2br(c.ctaTitle);
      }
      if (c.ctaSubtitle) {
        const el = document.querySelector('.cta-subtitle');
        if (el) el.textContent = c.ctaSubtitle;
      }
      if (c.hotline) {
        const cleanPhone = c.hotline.replace(/\s+/g, '');
        document.querySelectorAll('a[href^="tel:"]').forEach(a => {
          a.href = 'tel:' + cleanPhone;
          if (a.getAttribute('title')) {
            a.setAttribute('title', 'Gọi hotline ' + c.hotline);
          }
          if (a.getAttribute('aria-label')) {
            a.setAttribute('aria-label', 'Gọi hotline ' + c.hotline);
          }
          const textSpan = a.querySelector('.top-nav-phone-num') || a.querySelector('strong');
          if (textSpan) {
            textSpan.textContent = c.hotline;
          } else if (a.textContent.includes('0857')) {
            a.textContent = '📞 ' + c.hotline;
          }
        });
      }
      if (c.zalo) {
        document.querySelectorAll('a[href*="zalo.me"]').forEach(a => {
          a.href = c.zalo;
        });
      }
      if (c.messenger) {
        document.querySelectorAll('a[href*="m.me"]').forEach(a => {
          a.href = c.messenger;
        });
      }
    }

  } catch (err) {
    console.warn('Lỗi load dabbit_admin_data:', err);
  }
}

function getVisibleDabbitFolders(data) {
  if (!data || !Array.isArray(data.portfolioFolders)) return null;
  return data.portfolioFolders
    .filter(f => f && f.visible !== false && Array.isArray(f.images) && f.images.some(Boolean))
    .map((f, idx) => ({
      id: String(f.id || ('folder-' + idx)),
      name: String(f.name || 'Thư mục').replace(/\s*\(chung\)\s*$/i, '').trim() || 'Thư mục',
      images: f.images.filter(Boolean)
    }));
}

function openDabbitIDB(version = 2) {
  return new Promise((resolve) => {
    if (!window.indexedDB) return resolve(null);
    try {
      const req = indexedDB.open('DabbitDB', version);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('app_data')) {
          db.createObjectStore('app_data');
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        db.onversionchange = () => db.close();
        if (!db.objectStoreNames.contains('app_data')) {
          const nextVer = db.version + 1;
          db.close();
          if (nextVer <= 7) return resolve(openDabbitIDB(nextVer));
          return resolve(null);
        }
        resolve(db);
      };
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch (_) {
      resolve(null);
    }
  });
}

// Chạy cập nhật ngay từ bộ nhớ cache cục bộ (nếu có)
applyAdminData();

// Thử tải cache từ IndexedDB nếu localStorage chưa có hoặc bị đầy
(async function loadCacheFromIDB() {
  try {
    const db = await openDabbitIDB();
    if (!db || !db.objectStoreNames.contains('app_data')) return;
    const tx = db.transaction('app_data', 'readonly');
    const getReq = tx.objectStore('app_data').get('dabbit_admin_data');
    getReq.onsuccess = () => {
      if (getReq.result && !window.__DABBIT_ADMIN_DATA) {
        applyAdminData(getReq.result);
      }
    };
  } catch (_) {}
})();

// Tự động đồng bộ thời gian thực từ Cloud để mọi thiết bị (máy A, máy B) thấy dữ liệu mới ngay lập tức
(async function syncWithCloud() {
  try {
    const res = await fetch(FIREBASE_DB_URL + '?t=' + Date.now());
    if (res.ok) {
      const cloudData = await res.json();
      if (cloudData && typeof cloudData === 'object' && cloudData.version >= 2) {
        try {
          const raw = JSON.stringify(cloudData);
          if (raw.length < 3.5 * 1024 * 1024) {
            localStorage.setItem('dabbit_admin_data', raw);
          } else {
            localStorage.removeItem('dabbit_admin_data');
          }
        } catch (_) {
          // Xóa cache cũ nếu vượt giới hạn localStorage để không đọc nhầm dữ liệu cũ
          try { localStorage.removeItem('dabbit_admin_data'); } catch (__) {}
        }
        try {
          const db = await openDabbitIDB();
          if (db && db.objectStoreNames.contains('app_data')) {
            const tx = db.transaction('app_data', 'readwrite');
            tx.objectStore('app_data').put(cloudData, 'dabbit_admin_data');
          }
        } catch (_) {}
        applyAdminData(cloudData);
      }
    }
  } catch (err) {
    console.debug('Firebase sync fallback:', err);
  }
})();

/* ───────────────────────────────────────────────────
   HERO GALLERY SLIDER & SWIPE
   - Đổi ảnh nền mượt mà qua cross-fade (không zoom, giữ nguyên kích thước)
   - Vuốt qua lại (swipe left/right) trên điện thoại
   - Click thumbnails (Desktop), dots indicator, nút mũi tên (Prev/Next)
   - Tự động chạy ảnh (Auto-play) và tạm dừng khi tương tác
─────────────────────────────────────────────────── */
(function initHeroGallery() {
  const heroSection  = document.getElementById('hero');
  const slides       = document.querySelectorAll('.hero-slide');
  const thumbItems   = document.querySelectorAll('.hero-thumb-item');
  const dots         = document.querySelectorAll('.hero-dot');
  const counterCur   = document.getElementById('hero-counter-cur');
  const prevArrow    = document.getElementById('hero-nav-prev');
  const nextArrow    = document.getElementById('hero-nav-next');

  if (!heroSection || !slides.length) return;

  // Khóa chiều cao hero trên mobile để tránh thanh URL trình duyệt co giãn làm zoom ảnh nền khi lướt xuống
  function lockMobileHeroHeight() {
    if (window.innerWidth <= 768) {
      const fixedH = Math.max(520, Math.round(window.innerHeight * 0.88));
      heroSection.style.height = fixedH + 'px';
      heroSection.style.minHeight = fixedH + 'px';
      heroSection.style.maxHeight = fixedH + 'px';
    } else {
      heroSection.style.height = '';
      heroSection.style.minHeight = '';
      heroSection.style.maxHeight = '';
    }
  }
  lockMobileHeroHeight();
  window.addEventListener('orientationchange', () => {
    setTimeout(lockMobileHeroHeight, 200);
  });

  const totalSlides = slides.length;
  let currentIndex = 0;
  let autoTimer = null;

  // Preload all slide images to prevent loading flashes
  slides.forEach(slide => {
    const img = slide.querySelector('img');
    if (img && img.src) {
      const pre = new Image();
      pre.src = img.src;
    }
  });

  function goToSlide(index) {
    if (index === currentIndex && slides[currentIndex].classList.contains('active')) return;

    // Normalizing wrap-around index
    currentIndex = ((index % totalSlides) + totalSlides) % totalSlides;

    // 1. Update slides
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentIndex);
    });

    // 2. Update desktop thumbnails
    if (thumbItems.length) {
      thumbItems.forEach((item, idx) => {
        item.classList.toggle('active', idx === currentIndex);
      });
    }

    // 3. Update dots
    if (dots.length) {
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }

    // 4. Update counter
    if (counterCur) {
      counterCur.textContent = String(currentIndex + 1).padStart(2, '0');
    }
  }

  // --- Click / Key Events for Thumbnails ---
  thumbItems.forEach((item, idx) => {
    item.addEventListener('click', () => {
      goToSlide(idx);
      restartAutoPlay();
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goToSlide(idx);
        restartAutoPlay();
      }
    });
  });

  // --- Click Events for Dots ---
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(idx);
      restartAutoPlay();
    });
  });

  // --- Arrow Navigation ---
  if (prevArrow) {
    prevArrow.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(currentIndex - 1);
      restartAutoPlay();
    });
  }

  if (nextArrow) {
    nextArrow.addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(currentIndex + 1);
      restartAutoPlay();
    });
  }

  // --- Mobile Touch Swipe Gestures ---
  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX   = 0;
  let touchEndY   = 0;
  let isTracking  = false;

  heroSection.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchEndX   = touchStartX;
    touchEndY   = touchStartY;
    isTracking  = true;
    stopAutoPlay();
  }, { passive: true });

  heroSection.addEventListener('touchmove', (e) => {
    if (!isTracking || e.touches.length !== 1) return;
    touchEndX = e.touches[0].clientX;
    touchEndY = e.touches[0].clientY;
  }, { passive: true });

  heroSection.addEventListener('touchend', () => {
    if (!isTracking) return;
    isTracking = false;

    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;

    // Swipe horizontally if horizontal distance > 35px and > 1.2 * vertical distance
    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        // Swiped Left -> Next image
        goToSlide(currentIndex + 1);
      } else {
        // Swiped Right -> Previous image
        goToSlide(currentIndex - 1);
      }
    }
    restartAutoPlay();
  }, { passive: true });

  // --- Auto-play (every 6 seconds) ---
  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 6000);
  }

  function stopAutoPlay() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  heroSection.addEventListener('mouseenter', stopAutoPlay);
  heroSection.addEventListener('mouseleave', startAutoPlay);

  startAutoPlay();
})();

/* ───────────────────────────────────────────────────
   SIDEBAR TOGGLE – ẩn/hiện sidebar với animation
─────────────────────────────────────────────────── */
(function initSidebarToggle() {
  const sidebar     = document.getElementById('sidebar');
  const toggleBtn   = document.getElementById('sidebar-toggle-btn');
  const mainContent = document.getElementById('main-content');

  if (!sidebar || !toggleBtn || !mainContent) return;

  // Vị trí toggle: khi mở = sát mép phải sidebar, khi ẩn = sát mép trái màn hình
  const LEFT_OPEN     = '200px';
  const LEFT_CLOSED   = '14px';

  let isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';

  function applyState(animate) {
    // Tắt transition khi load lần đầu
    if (!animate) {
      sidebar.style.transition     = 'none';
      toggleBtn.style.transition   = 'none';
      mainContent.style.transition = 'none';
    }

    if (isCollapsed) {
      // Ẩn sidebar hoàn toàn
      sidebar.classList.add('sidebar--collapsed');
      mainContent.classList.add('main-content--shifted');
      toggleBtn.style.left = LEFT_CLOSED;
      toggleBtn.querySelector('svg').style.transform = 'rotate(180deg)';
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', 'Mở thanh menu');
    } else {
      // Hiện sidebar
      sidebar.classList.remove('sidebar--collapsed');
      mainContent.classList.remove('main-content--shifted');
      toggleBtn.style.left = LEFT_OPEN;
      toggleBtn.querySelector('svg').style.transform = 'rotate(0deg)';
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('aria-label', 'Ẩn thanh menu');
    }

    // Bật lại transition sau 1 frame
    if (!animate) {
      requestAnimationFrame(() => {
        sidebar.style.transition     = '';
        toggleBtn.style.transition   = '';
        mainContent.style.transition = '';
      });
    }
  }

  // Đặt transition cho SVG icon
  toggleBtn.querySelector('svg').style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)';

  // Áp dụng trạng thái đã lưu (không animate)
  applyState(false);

  toggleBtn.addEventListener('click', () => {
    isCollapsed = !isCollapsed;
    localStorage.setItem('sidebarCollapsed', isCollapsed);
    applyState(true);
  });

  // Phím tắt [ để toggle
  document.addEventListener('keydown', (e) => {
    if (e.key === '[' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const active = document.activeElement;
      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;
      isCollapsed = !isCollapsed;
      localStorage.setItem('sidebarCollapsed', isCollapsed);
      applyState(true);
    }
  });
})();

/* ───────────────────────────────────────────────────
   SCROLL REVEAL – IntersectionObserver
─────────────────────────────────────────────────── */
(function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings within same parent
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(idx * 80, 300);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
})();

/* ───────────────────────────────────────────────────
   MOBILE NAVIGATION
─────────────────────────────────────────────────── */
(function initMobileNav() {
  const hamburger   = document.getElementById('hamburger-btn');
  const mobileMenu  = document.getElementById('mobile-menu');
  const closeBtn    = document.getElementById('mobile-menu-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMenu);
  closeBtn && closeBtn.addEventListener('click', closeMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });
})();

/* ───────────────────────────────────────────────────
   SIDEBAR ACTIVE STATE – based on scroll position
─────────────────────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === entry.target.id);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
})();

/* ───────────────────────────────────────────────────
   FEATURED STORIES NAVIGATION
─────────────────────────────────────────────────── */
(function initFeaturedNav() {
  const track    = document.getElementById('featured-track');
  const prevBtn  = document.getElementById('feat-prev');
  const nextBtn  = document.getElementById('feat-next');

  if (!track || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  const cards = track.querySelectorAll('.feat-card');
  const total = cards.length;

  function getVisibleCount() {
    if (window.innerWidth <= 767) return 1;
    if (window.innerWidth <= 1023) return 1;
    return 3;
  }

  function updateTrack() {
    const cards = track.querySelectorAll('.feat-card');
    const total = cards.length;
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, total - visible);
    currentIndex = Math.min(Math.max(0, currentIndex), maxIndex);

    const firstCard = track.querySelector('.feat-card');
    if (!firstCard) return;
    const cardW = firstCard.offsetWidth;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.gap) || 20;
    const offset = currentIndex * (cardW + gap);
    track.style.transform = `translateX(-${offset}px)`;

    // Update button visual state
    prevBtn.style.opacity = currentIndex <= 0 ? '0.35' : '1';
    prevBtn.style.pointerEvents = currentIndex <= 0 ? 'none' : 'auto';
    nextBtn.style.opacity = currentIndex >= maxIndex ? '0.35' : '1';
    nextBtn.style.pointerEvents = currentIndex >= maxIndex ? 'none' : 'auto';
  }

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateTrack();
    }
  });

  nextBtn.addEventListener('click', () => {
    const cards = track.querySelectorAll('.feat-card');
    const total = cards.length;
    const visible = getVisibleCount();
    const maxIndex = Math.max(0, total - visible);
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateTrack();
    }
  });

  window.addEventListener('resize', () => {
    updateTrack();
  });

  // Initial update
  updateTrack();
})();

/* ───────────────────────────────────────────────────
   PORTFOLIO FILTERS – Đồng bộ thư mục & ảnh trực tiếp từ Admin
─────────────────────────────────────────────────── */
(function initPortfolioFilters() {
  const filtersWrap = document.querySelector('.portfolio-filters');
  const dropdown = document.getElementById('port-dropdown');
  const dropdownTrigger = document.getElementById('port-dropdown-trigger');
  const dropdownCurrent = document.getElementById('port-dropdown-current');
  const dropdownMenu = document.getElementById('port-dropdown-menu');
  const portGrid = document.getElementById('portfolio-grid');
  if (!filtersWrap && !portGrid) return;

  const PREVIEW_LIMIT_IN_ALL = 4;
  let activeFilter = 'all';
  let currentDynamicFolders = null;
  const expandedFolderIds = new Set();

  function setDropdownOpen(isOpen) {
    if (!dropdown || !dropdownTrigger) return;
    dropdown.classList.toggle('open', isOpen);
    dropdownTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  function updateDropdownSelectionUI() {
    if (!dropdownMenu) return;
    let currentName = 'Tất cả';
    dropdownMenu.querySelectorAll('.port-dropdown-item').forEach(item => {
      const isAct = item.dataset.filter === activeFilter;
      item.classList.toggle('active', isAct);
      item.setAttribute('aria-selected', isAct ? 'true' : 'false');
      if (isAct) {
        const nameEl = item.querySelector('.port-dropdown-item-name');
        if (nameEl) currentName = nameEl.textContent.trim();
      }
    });
    if (dropdownCurrent) {
      dropdownCurrent.textContent = currentName;
    }
  }

  function createPortItemEl(folder, src, idx) {
    const item = document.createElement('div');
    item.className = 'port-item port-portrait';
    item.dataset.category = folder.id;
    item.dataset.folderId = folder.id;
    item.dataset.photoIdx = String(idx);
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `${folder.name} – ảnh ${idx + 1}`);
    item.style.cursor = 'pointer';

    const img = document.createElement('img');
    img.src = src;
    img.alt = `${folder.name} ${idx + 1}`;
    img.loading = 'lazy';

    const overlay = document.createElement('div');
    overlay.className = 'port-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.className = 'port-category-label';
    label.textContent = folder.name;

    const arrow = document.createElement('span');
    arrow.className = 'port-arrow';
    arrow.textContent = '↗';

    overlay.appendChild(label);
    overlay.appendChild(arrow);
    item.appendChild(img);
    item.appendChild(overlay);
    return item;
  }

  function setFilterState(filterId) {
    activeFilter = filterId || 'all';
    if (portGrid) {
      if (activeFilter === 'all') {
        portGrid.removeAttribute('data-filtered');
      } else {
        portGrid.setAttribute('data-filtered', 'true');
      }
    }

    updateDropdownSelectionUI();
    setDropdownOpen(false);

    if (currentDynamicFolders) {
      renderDynamicGrid(currentDynamicFolders);
    } else if (portGrid) {
      portGrid.querySelectorAll('.port-item').forEach(item => {
        const cat = item.dataset.category;
        const match = (activeFilter === 'all') ||
                      (cat === activeFilter) ||
                      (activeFilter === 'tet' && cat === 'chan-dung') ||
                      (activeFilter === 'ki-yeu' && cat === 'tot-nghiep');
        item.classList.toggle('hidden', !match);
      });
    }
  }

  function createDropdownOption(filterId, labelText, countText) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'port-dropdown-item' + (activeFilter === filterId ? ' active' : '');
    item.setAttribute('role', 'option');
    item.setAttribute('aria-selected', activeFilter === filterId ? 'true' : 'false');
    item.dataset.filter = filterId;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'port-dropdown-item-name';
    nameSpan.textContent = labelText;
    item.appendChild(nameSpan);

    if (countText) {
      const countSpan = document.createElement('span');
      countSpan.className = 'port-dropdown-item-count';
      countSpan.textContent = countText;
      item.appendChild(countSpan);
    }

    return item;
  }

  function renderDynamicFilters(folders) {
    if (!dropdownMenu) return;
    dropdownMenu.innerHTML = '';

    const totalPhotos = folders.reduce((sum, f) => sum + f.images.length, 0);
    dropdownMenu.appendChild(createDropdownOption('all', 'Tất cả', `${totalPhotos} ảnh`));

    folders.forEach(folder => {
      dropdownMenu.appendChild(
        createDropdownOption(folder.id, folder.name, `${folder.images.length} ảnh`)
      );
    });

    updateDropdownSelectionUI();
  }

  function renderDynamicGrid(folders) {
    if (!portGrid) return;
    portGrid.innerHTML = '';

    const targetFolders = activeFilter === 'all'
      ? folders
      : folders.filter(f => f.id === activeFilter);

    if (!targetFolders.length) {
      const empty = document.createElement('div');
      empty.className = 'port-empty-state';
      empty.textContent = 'Chưa có thư mục ảnh nào được hiển thị.';
      portGrid.appendChild(empty);
      return;
    }

    targetFolders.forEach(folder => {
      // Tiêu đề thư mục rõ ràng (span đủ hàng)
      const header = document.createElement('div');
      header.className = 'port-folder-header';

      const info = document.createElement('div');
      info.className = 'port-folder-info';

      const title = document.createElement('h3');
      title.className = 'port-folder-name';
      title.textContent = folder.name;

      const count = document.createElement('span');
      count.className = 'port-folder-count';
      count.textContent = `${folder.images.length} ảnh`;

      info.appendChild(title);
      info.appendChild(count);

      const viewAllBtn = document.createElement('button');
      viewAllBtn.type = 'button';
      viewAllBtn.className = 'port-folder-view-btn';
      viewAllBtn.dataset.folderId = folder.id;
      viewAllBtn.textContent = 'Xem album ↗';

      header.appendChild(info);
      header.appendChild(viewAllBtn);
      portGrid.appendChild(header);

      const isExpanded = expandedFolderIds.has(folder.id);
      const showLimit = (activeFilter === 'all' && !isExpanded)
        ? Math.min(folder.images.length, PREVIEW_LIMIT_IN_ALL)
        : folder.images.length;

      for (let idx = 0; idx < showLimit; idx++) {
        portGrid.appendChild(createPortItemEl(folder, folder.images[idx], idx));
      }

      if (activeFilter === 'all' && folder.images.length > PREVIEW_LIMIT_IN_ALL) {
        const remaining = folder.images.length - PREVIEW_LIMIT_IN_ALL;
        const moreWrap = document.createElement('div');
        moreWrap.className = 'port-folder-more';
        moreWrap.dataset.folderId = folder.id;

        const moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'port-folder-more-btn';
        moreBtn.dataset.folderId = folder.id;
        moreBtn.dataset.expanded = isExpanded ? 'true' : 'false';
        moreBtn.textContent = isExpanded ? 'Thu gọn' : 'Xem thêm';

        moreWrap.appendChild(moreBtn);
        portGrid.appendChild(moreWrap);
      }
    });
  }

  function renderDynamicPortfolio(data) {
    const folders = getVisibleDabbitFolders(data);
    if (!folders) return;
    currentDynamicFolders = folders;

    if (activeFilter !== 'all' && !folders.some(f => f.id === activeFilter)) {
      activeFilter = 'all';
    }

    renderDynamicFilters(folders);
    if (portGrid) {
      if (activeFilter === 'all') portGrid.removeAttribute('data-filtered');
      else portGrid.setAttribute('data-filtered', 'true');
    }
    renderDynamicGrid(folders);
  }

  window.__renderDabbitPortfolio = renderDynamicPortfolio;

  if (dropdownTrigger && dropdown) {
    dropdownTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setDropdownOpen(!dropdown.classList.contains('open'));
    });
  }

  if (dropdownMenu) {
    dropdownMenu.addEventListener('click', (e) => {
      const item = e.target.closest('.port-dropdown-item');
      if (!item || !dropdownMenu.contains(item)) return;
      setFilterState(item.dataset.filter || 'all');
    });
  }

  document.addEventListener('click', (e) => {
    if (dropdown && dropdown.classList.contains('open') && !dropdown.contains(e.target)) {
      setDropdownOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dropdown && dropdown.classList.contains('open')) {
      setDropdownOpen(false);
      if (dropdownTrigger) dropdownTrigger.focus();
    }
  });

  if (portGrid) {
    portGrid.addEventListener('click', (e) => {
      const moreBtn = e.target.closest('.port-folder-more-btn');
      if (!moreBtn || !portGrid.contains(moreBtn) || !currentDynamicFolders) return;

      const folderId = moreBtn.dataset.folderId;
      const folder = currentDynamicFolders.find(f => f.id === folderId);
      const moreWrap = moreBtn.closest('.port-folder-more');
      if (!folder || !moreWrap) return;

      const isCurrentlyExpanded = expandedFolderIds.has(folderId);
      if (!isCurrentlyExpanded) {
        // Mở rộng ngay tại chỗ: chèn các ảnh còn lại phía trên nút
        const frag = document.createDocumentFragment();
        for (let idx = PREVIEW_LIMIT_IN_ALL; idx < folder.images.length; idx++) {
          frag.appendChild(createPortItemEl(folder, folder.images[idx], idx));
        }
        portGrid.insertBefore(frag, moreWrap);
        expandedFolderIds.add(folderId);
        moreBtn.dataset.expanded = 'true';
        moreBtn.textContent = 'Thu gọn';
      } else {
        // Thu gọn lại còn 4 ảnh xem trước
        expandedFolderIds.delete(folderId);
        portGrid.querySelectorAll('.port-item').forEach(el => {
          if (el.dataset.folderId === folderId && parseInt(el.dataset.photoIdx, 10) >= PREVIEW_LIMIT_IN_ALL) {
            el.remove();
          }
        });
        moreBtn.dataset.expanded = 'false';
        moreBtn.textContent = 'Xem thêm';

        // Nếu nút vừa thu gọn bị trôi lên ngoài khung nhìn, kéo nhẹ về lại đầu thư mục
        const rect = moreWrap.getBoundingClientRect();
        if (rect.top < 0) {
          const prevHeader = Array.from(portGrid.querySelectorAll('.port-folder-header'))
            .find(h => {
              const btn = h.querySelector('.port-folder-view-btn');
              return btn && btn.dataset.folderId === folderId;
            });
          if (prevHeader) prevHeader.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  if (window.__DABBIT_ADMIN_DATA && Array.isArray(window.__DABBIT_ADMIN_DATA.portfolioFolders)) {
    renderDynamicPortfolio(window.__DABBIT_ADMIN_DATA);
  }
})();


/* ───────────────────────────────────────────────────
   IMAGE GRACEFUL FALLBACK
   If real image doesn't exist, keep placeholder visible
─────────────────────────────────────────────────── */
(function initImageFallback() {
  const imgs = document.querySelectorAll('img[src^="/images/"]');
  imgs.forEach(img => {
    img.addEventListener('load', () => {
      // Image loaded – hide placeholder text via CSS (handled via CSS sibling selector)
      img.style.opacity = '1';
    });
    img.addEventListener('error', () => {
      // Image not found – keep transparent so placeholder text shows
      img.style.opacity = '0';
      img.style.display = 'none';
    });
  });
})();

/* ───────────────────────────────────────────────────
   SMOOTH SCROLL for anchor links
─────────────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

/* ───────────────────────────────────────────────────
   PINCH-TO-ZOOM, PAN & DOUBLE-TAP CONTROLLER FOR MOBILE
─────────────────────────────────────────────────── */
function makeImagePinchZoomable(imgEl, containerEl, onNavigate) {
  if (!imgEl || !containerEl) return { reset: () => {}, getScale: () => 1 };

  let currentScale = 1;
  const maxScale = 4;
  let posX = 0;
  let posY = 0;
  let startDistance = 0;
  let startScale = 1;
  let startPanX = 0;
  let startPanY = 0;
  let isPinching = false;
  let isPanning = false;
  let lastTapTime = 0;

  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;

  function setTransform(x, y, scale, animated = false) {
    if (animated) {
      imgEl.style.transition = 'transform 0.26s cubic-bezier(0.2, 0, 0.2, 1)';
    } else {
      imgEl.style.transition = 'none';
    }
    imgEl.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  }

  function clampPosition(x, y, scale) {
    if (scale <= 1) return { x: 0, y: 0 };
    const containerW = containerEl.clientWidth || window.innerWidth;
    const containerH = containerEl.clientHeight || window.innerHeight;
    const maxBoundX = Math.max(0, (containerW * (scale - 1)) / 2 + 20);
    const maxBoundY = Math.max(0, (containerH * (scale - 1)) / 2 + 30);

    return {
      x: Math.min(Math.max(x, -maxBoundX), maxBoundX),
      y: Math.min(Math.max(y, -maxBoundY), maxBoundY)
    };
  }

  function reset() {
    currentScale = 1;
    posX = 0;
    posY = 0;
    isPinching = false;
    isPanning = false;
    setTransform(0, 0, 1, true);
    setTimeout(() => {
      if (currentScale === 1) {
        imgEl.style.transform = '';
        imgEl.style.transition = '';
      }
    }, 280);
  }

  function getDistance(t1, t2) {
    const dx = t1.clientX - t2.clientX;
    const dy = t1.clientY - t2.clientY;
    return Math.hypot(dx, dy);
  }

  containerEl.addEventListener('touchstart', (e) => {
    // Ignore touches on navigation / close buttons
    if (e.target.closest('.story-gallery-arrow, .story-gallery-close, .album-viewer-prev, .album-viewer-next, .album-viewer-close')) {
      return;
    }

    if (e.touches.length === 2) {
      isPinching = true;
      isPanning = false;
      startDistance = getDistance(e.touches[0], e.touches[1]);
      startScale = currentScale;
      imgEl.style.transition = 'none';
      if (e.cancelable) e.preventDefault();
    } else if (e.touches.length === 1) {
      const touch = e.touches[0];
      const now = Date.now();

      // Double-tap zoom toggle (2.5x <-> 1x)
      if (now - lastTapTime < 320) {
        if (e.cancelable) e.preventDefault();
        if (currentScale > 1.2) {
          reset();
        } else {
          currentScale = 2.5;
          const rect = imgEl.getBoundingClientRect();
          const offsetX = touch.clientX - (rect.left + rect.width / 2);
          const offsetY = touch.clientY - (rect.top + rect.height / 2);
          const clamped = clampPosition(-offsetX * 1.3, -offsetY * 1.3, currentScale);
          posX = clamped.x;
          posY = clamped.y;
          setTransform(posX, posY, currentScale, true);
        }
        lastTapTime = 0;
        return;
      }
      lastTapTime = now;

      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchStartTime = now;

      if (currentScale > 1.05) {
        isPanning = true;
        startPanX = touch.clientX - posX;
        startPanY = touch.clientY - posY;
        imgEl.style.transition = 'none';
      }
    }
  }, { passive: false });

  containerEl.addEventListener('touchmove', (e) => {
    if (isPinching && e.touches.length === 2) {
      if (e.cancelable) e.preventDefault();
      const dist = getDistance(e.touches[0], e.touches[1]);
      if (startDistance > 0) {
        const factor = dist / startDistance;
        currentScale = Math.min(Math.max(startScale * factor, 0.85), maxScale);
        setTransform(posX, posY, currentScale, false);
      }
    } else if (isPanning && e.touches.length === 1 && currentScale > 1.05) {
      if (e.cancelable) e.preventDefault();
      const touch = e.touches[0];
      const newX = touch.clientX - startPanX;
      const newY = touch.clientY - startPanY;
      const clamped = clampPosition(newX, newY, currentScale);
      posX = clamped.x;
      posY = clamped.y;
      setTransform(posX, posY, currentScale, false);
    }
  }, { passive: false });

  containerEl.addEventListener('touchend', (e) => {
    if (isPinching && e.touches.length < 2) {
      isPinching = false;
      if (currentScale < 1.05) {
        reset();
      } else {
        const clamped = clampPosition(posX, posY, currentScale);
        posX = clamped.x;
        posY = clamped.y;
        setTransform(posX, posY, currentScale, true);
      }
    } else if (isPanning && e.touches.length === 0) {
      isPanning = false;
      const clamped = clampPosition(posX, posY, currentScale);
      posX = clamped.x;
      posY = clamped.y;
      setTransform(posX, posY, currentScale, true);
    }

    // Single finger swipe detection for photo navigation when not zoomed in
    if (currentScale <= 1.05 && e.changedTouches.length === 1 && onNavigate) {
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;
      const elapsed = Date.now() - touchStartTime;

      if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4 && elapsed < 600) {
        if (deltaX < 0) {
          onNavigate(1);
        } else {
          onNavigate(-1);
        }
      }
    }
  }, { passive: true });

  return {
    reset,
    getScale: () => currentScale
  };
}

/* ───────────────────────────────────────────────────
   ALBUM MODAL – Hiển thị ảnh album theo category
─────────────────────────────────────────────────── */
(function initAlbumModal() {
  /* ── 1. Dữ liệu ảnh theo từng album (3 album: Couple, Tết, Kỉ yếu) ── */
  const ALBUM_DATA = {
    couple: {
      title: 'Couple',
      images: [
        'anh/couple/optimized/IMG_1365.JPG',
        'anh/couple/optimized/IMG_1366.JPG',
        'anh/couple/optimized/IMG_1372.jpeg',
        'anh/couple/optimized/IMG_3008.JPEG',
        'anh/couple/optimized/IMG_3010.JPG',
        'anh/couple/optimized/IMG_3016.JPG',
        'anh/couple/optimized/IMG_3019.jpeg',
        'anh/couple/optimized/IMG_3022.JPG',
        'anh/couple/optimized/IMG_3023.JPG',
        'anh/couple/optimized/IMG_3024.JPG',
        'anh/couple/optimized/IMG_3025.JPG',
        'anh/couple/optimized/IMG_3026.JPG',
        'anh/couple/optimized/IMG_4968.JPG',
        'anh/couple/optimized/IMG_4969.JPG',
        'anh/couple/optimized/IMG_4974.JPG',
        'anh/couple/optimized/IMG_5015.JPG',
        'anh/couple/optimized/IMG_5016.JPG',
        'anh/couple/optimized/IMG_5017.JPG',
        'anh/couple/optimized/IMG_5018.JPG',
        'anh/couple/optimized/IMG_5019.JPG',
        'anh/couple/optimized/IMG_5020.JPG',
        'anh/couple/optimized/IMG_5021.JPG',
        'anh/couple/optimized/IMG_5022.JPG',
      ]
    },
    tet: {
      title: 'Tết',
      images: [
        'anh/tet/optimized/C8A4E6A0-C52B-4F8C-B0C9-3FCC555A7A62.jpg',
        'anh/tet/optimized/DSC09271.JPEG',
        'anh/tet/optimized/DSC09655.JPEG',
        'anh/tet/optimized/IMG_1402.jpeg',
        'anh/tet/optimized/IMG_1426.JPG',
        'anh/tet/optimized/IMG_2849.jpeg',
        'anh/tet/optimized/IMG_2867.jpeg',
        'anh/tet/optimized/IMG_2868.jpeg',
        'anh/tet/optimized/IMG_2880.JPG',
        'anh/tet/optimized/IMG_2904.JPG',
        'anh/tet/optimized/IMG_2905.JPG',
        'anh/tet/optimized/IMG_2906.JPG',
        'anh/tet/optimized/IMG_2907.JPG',
        'anh/tet/optimized/IMG_2908.JPG',
        'anh/tet/optimized/IMG_3219.JPG',
        'anh/tet/optimized/IMG_3220.JPG',
        'anh/tet/optimized/IMG_3221.JPG',
        'anh/tet/optimized/IMG_3222.JPG',
        'anh/tet/optimized/IMG_3223.JPG',
        'anh/tet/optimized/IMG_3224.JPG',
        'anh/tet/optimized/IMG_3225.JPG',
      ]
    },
    'ki-yeu': {
      title: 'Kỉ yếu',
      images: [
        'anh/ki yeuuu new/optimized/IMG_5580.JPG',
        'anh/ki yeuuu new/optimized/IMG_5581.JPG',
        'anh/ki yeuuu new/optimized/IMG_5583.JPG',
        'anh/ki yeuuu new/optimized/IMG_5584.JPG',
        'anh/ki yeuuu new/optimized/IMG_5585.JPG',
        'anh/ki yeuuu new/optimized/IMG_5570.JPG',
        'anh/ki yeuuu new/optimized/IMG_5571.JPG',
        'anh/ki yeuuu new/optimized/IMG_5514.JPG',
        'anh/ki yeuuu new/optimized/IMG_5539.JPG',
        'anh/ki yeuuu new/optimized/IMG_5540.JPG',
        'anh/ki yeuuu new/optimized/IMG_5561.JPG',
        'anh/ki yeuuu new/optimized/IMG_5562.JPG',
        'anh/ki yeuuu new/optimized/IMG_5563.JPG',
        'anh/ki yeuuu new/optimized/IMG_5567.JPG',
        'anh/ki yeuuu new/optimized/IMG_5568.JPG',
        'anh/ki yeuuu new/optimized/IMG_5569.JPG'
      ]
    }
  };

  // Aliases tương thích ngược
  ALBUM_DATA['tot-nghiep'] = ALBUM_DATA['ki-yeu'];
  ALBUM_DATA['chan-dung']  = ALBUM_DATA['tet'];
  ALBUM_DATA['all']        = ALBUM_DATA['couple'];

  // Đồng bộ ALBUM_DATA với Admin Panel (hỗ trợ cả localStorage, IndexedDB và Firebase Cloud)
  function syncAlbumDataFromAdmin(parsed) {
    if (!parsed) return;
    const visibleFolders = getVisibleDabbitFolders(parsed);

    if (visibleFolders) {
      const allImages = [];
      visibleFolders.forEach(folder => {
        ALBUM_DATA[folder.id] = {
          title: folder.name,
          images: [...folder.images],
          folders: []
        };
        folder.images.forEach(src => allImages.push(src));
      });
      ALBUM_DATA['all'] = {
        title: 'Tất cả',
        images: allImages,
        folders: visibleFolders.map(f => ({ id: f.id, name: f.name, images: [...f.images] }))
      };
      return;
    }

    if (!parsed.portfolio) return;

    function prepareAlbumImages(cat) {
      let list = Array.isArray(parsed.portfolio[cat]) ? [...parsed.portfolio[cat]] : [];
      const cover = parsed.portfolioCovers && parsed.portfolioCovers[cat];
      if (cover) {
        list = [cover, ...list.filter(x => x !== cover)];
      }
      return list;
    }

    ['couple', 'tet', 'ki-yeu'].forEach(cat => {
      const arr = parsed.portfolio[cat];
      if (Array.isArray(arr) && arr.length > 0) {
        ALBUM_DATA[cat].images = prepareAlbumImages(cat);
      }
      ALBUM_DATA[cat].folders = [];
    });

    ALBUM_DATA['tot-nghiep'] = ALBUM_DATA['ki-yeu'];
    ALBUM_DATA['chan-dung']  = ALBUM_DATA['tet'];
    ALBUM_DATA['all']        = ALBUM_DATA['couple'];
  }

  window.__updateDabbitAlbumData = syncAlbumDataFromAdmin;

  try {
    if (window.__DABBIT_ADMIN_DATA) {
      syncAlbumDataFromAdmin(window.__DABBIT_ADMIN_DATA);
    } else {
      const saved = localStorage.getItem('dabbit_admin_data');
      if (saved) syncAlbumDataFromAdmin(JSON.parse(saved));
    }
  } catch (e) {
    console.warn('Sync album error:', e);
  }


  /* ── 2. DOM refs ── */
  const modal        = document.getElementById('album-modal');
  const backdrop     = document.getElementById('album-modal-backdrop');
  const modalPanel   = modal ? modal.querySelector('.album-modal-panel') : null;
  const closeBtn     = document.getElementById('album-modal-close');
  const modalTitle   = document.getElementById('album-modal-title');
  const grid         = document.getElementById('album-modal-grid');
  const viewer       = document.getElementById('album-viewer');
  const viewerImg    = document.getElementById('album-viewer-img');
  const viewerClose  = document.getElementById('album-viewer-close');
  const viewerPrev   = document.getElementById('album-viewer-prev');
  const viewerNext   = document.getElementById('album-viewer-next');
  const viewerCounter= document.getElementById('album-viewer-counter');

  // PC single-image view refs
  const pcSingleView = document.getElementById('album-pc-single-view');
  const pcImg        = document.getElementById('album-pc-img');
  const pcPrev       = document.getElementById('album-pc-prev');
  const pcNext       = document.getElementById('album-pc-next');
  const pcThumbs     = document.getElementById('album-pc-thumbs');
  const pcCounter    = document.getElementById('album-pc-counter');
  const modeSingleBtn= document.getElementById('album-mode-single');
  const modeListBtn  = document.getElementById('album-mode-list');
  const subfoldersBar= document.getElementById('album-subfolders-bar');

  if (!modal || !grid) return;

  let currentAlbumData = null;
  let activeSubFolderId = 'all';
  let currentImages = [];
  let currentViewerIndex = 0;
  let currentPcIndex = 0;
  let pcViewMode = 'single'; // 'single' by default on PC

  function applySubFolderSelection(subFolderId, initialImgSrc = null, initialIdx = null) {
    activeSubFolderId = subFolderId || 'all';
    if (!currentAlbumData) return;

    const folders = currentAlbumData.folders || [];
    if (activeSubFolderId === 'all') {
      currentImages = currentAlbumData.images || [];
    } else {
      const found = folders.find(f => f.id === activeSubFolderId);
      currentImages = found ? found.images : (currentAlbumData.images || []);
    }

    // Update active pill UI
    if (subfoldersBar) {
      subfoldersBar.querySelectorAll('.album-subfolder-pill').forEach(btn => {
        const isAct = btn.dataset.folderId === activeSubFolderId;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
    }

    renderGrid(currentImages);

    if (typeof initialIdx === 'number' && !isNaN(initialIdx) && initialIdx >= 0 && initialIdx < currentImages.length) {
      currentPcIndex = initialIdx;
    } else if (initialImgSrc && currentImages.length > 0) {
      const matchIdx = currentImages.findIndex(s => s === initialImgSrc || (!s.startsWith('data:') && !initialImgSrc.startsWith('data:') && s.endsWith(initialImgSrc.split('/').pop())));
      currentPcIndex = matchIdx >= 0 ? matchIdx : 0;
    } else {
      currentPcIndex = 0;
    }

    if (currentImages.length > 0) {
      renderPcThumbs();
      setPcImage(currentPcIndex, true);
    } else {
      if (pcThumbs) pcThumbs.innerHTML = '';
      if (pcImg) pcImg.src = '';
      if (pcCounter) pcCounter.textContent = '00 / 00';
    }
  }

  function renderSubFoldersBar(data) {
    if (!subfoldersBar) return;
    const folders = data.folders || [];
    if (folders.length < 2) {
      subfoldersBar.style.display = 'none';
      subfoldersBar.innerHTML = '';
      return;
    }

    const totalCount = (data.images || []).length;
    subfoldersBar.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'album-subfolder-pill active';
    allBtn.dataset.folderId = 'all';
    allBtn.setAttribute('role', 'tab');
    allBtn.setAttribute('aria-selected', 'true');
    allBtn.innerHTML = `<span>📂 Tất cả</span><span class="album-subfolder-count">${totalCount}</span>`;
    allBtn.addEventListener('click', () => applySubFolderSelection('all'));
    subfoldersBar.appendChild(allBtn);

    folders.forEach(folder => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'album-subfolder-pill';
      btn.dataset.folderId = folder.id;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', 'false');
      const nameSpan = document.createElement('span');
      nameSpan.textContent = `📁 ${folder.name}`;
      const countSpan = document.createElement('span');
      countSpan.className = 'album-subfolder-count';
      countSpan.textContent = folder.images.length;
      btn.appendChild(nameSpan);
      btn.appendChild(countSpan);
      btn.addEventListener('click', () => applySubFolderSelection(folder.id));
      subfoldersBar.appendChild(btn);
    });

    subfoldersBar.style.display = 'flex';
  }

  /* ── 3. Open / Close modal ── */
  function openModal(filter, initialImgSrc, initialIdx = null) {
    if (window.__DABBIT_ADMIN_DATA) {
      syncAlbumDataFromAdmin(window.__DABBIT_ADMIN_DATA);
    }
    const data = ALBUM_DATA[filter] || ALBUM_DATA.all;
    currentAlbumData = data;
    modalTitle.textContent = data.title;

    renderSubFoldersBar(data);
    applySubFolderSelection('all', initialImgSrc, initialIdx);
    setPcViewMode('single');

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    closeViewer();
    document.body.style.overflow = '';
  }

  /* ── 4. Render grid (Mobile feed & PC list mode) ── */
  function renderGrid(images) {
    grid.innerHTML = '';

    if (!images || images.length === 0) {
      grid.innerHTML = `
        <div class="album-modal-empty">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
            <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
          <p>Chưa có ảnh trong album này</p>
        </div>`;
      return;
    }

    images.forEach((src, idx) => {
      const item = document.createElement('div');
      item.className = 'album-grid-item';
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', `Xem ảnh ${idx + 1}`);

      const img = document.createElement('img');
      img.src = src;
      img.alt = `Album photo ${idx + 1}`;
      img.loading = 'lazy';

      const overlay = document.createElement('div');
      overlay.className = 'album-grid-item-overlay';
      overlay.innerHTML = `<span class="album-grid-expand">↗ Xem</span>`;

      item.appendChild(img);
      item.appendChild(overlay);

      const handleItemClick = () => {
        if (window.innerWidth >= 1025) {
          // On PC: switch to single-image mode at this photo
          setPcImage(idx);
          setPcViewMode('single');
        } else {
          // On Mobile: open full-size viewer
          openViewer(idx);
        }
      };

      item.addEventListener('click', handleItemClick);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleItemClick(); }
      });

      grid.appendChild(item);
    });
  }

  /* ── 5. PC Single-Image View Controls ── */
  function setPcImage(idx, immediate = false) {
    if (!currentImages || currentImages.length === 0) return;
    currentPcIndex = (idx + currentImages.length) % currentImages.length;

    if (pcImg) {
      if (immediate) {
        pcImg.src = currentImages[currentPcIndex];
        pcImg.classList.remove('switching');
      } else {
        pcImg.classList.add('switching');
        setTimeout(() => {
          pcImg.src = currentImages[currentPcIndex];
          pcImg.classList.remove('switching');
        }, 150);
      }
    }

    // Counter
    if (pcCounter) {
      const cur = String(currentPcIndex + 1).padStart(2, '0');
      const tot = String(currentImages.length).padStart(2, '0');
      pcCounter.textContent = `${cur} / ${tot}`;
    }

    // Update active thumb
    if (pcThumbs) {
      const thumbEls = pcThumbs.querySelectorAll('.album-pc-thumb-item');
      thumbEls.forEach((thumb, i) => {
        if (i === currentPcIndex) {
          thumb.classList.add('active');
          thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        } else {
          thumb.classList.remove('active');
        }
      });
    }
  }

  function renderPcThumbs() {
    if (!pcThumbs) return;
    pcThumbs.innerHTML = '';
    currentImages.forEach((src, idx) => {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = `album-pc-thumb-item ${idx === currentPcIndex ? 'active' : ''}`;
      thumb.setAttribute('aria-label', `Chọn ảnh ${idx + 1}`);

      const img = document.createElement('img');
      img.src = src;
      img.alt = `Thumb ${idx + 1}`;
      img.loading = 'lazy';

      thumb.appendChild(img);
      thumb.addEventListener('click', () => setPcImage(idx));
      pcThumbs.appendChild(thumb);
    });
  }

  function setPcViewMode(mode) {
    pcViewMode = mode;
    if (modalPanel) {
      if (mode === 'list') {
        modalPanel.classList.add('mode-list');
      } else {
        modalPanel.classList.remove('mode-list');
      }
    }
    if (modeSingleBtn && modeListBtn) {
      if (mode === 'list') {
        modeListBtn.classList.add('active');
        modeSingleBtn.classList.remove('active');
      } else {
        modeSingleBtn.classList.add('active');
        modeListBtn.classList.remove('active');
      }
    }
  }

  /* ── 6. Mobile Viewer ── */
  let viewerZoomCtrl = null;

  function openViewer(idx) {
    currentViewerIndex = idx;
    viewerImg.src = currentImages[idx];
    viewerImg.classList.remove('switching');
    if (viewerZoomCtrl) viewerZoomCtrl.reset();
    updateViewerCounter();
    viewer.classList.add('open');
  }

  function closeViewer() {
    if (viewerZoomCtrl) viewerZoomCtrl.reset();
    viewer.classList.remove('open');
  }

  function navigateViewer(dir) {
    if (viewerZoomCtrl) viewerZoomCtrl.reset();
    const newIdx = (currentViewerIndex + dir + currentImages.length) % currentImages.length;
    viewerImg.classList.add('switching');
    setTimeout(() => {
      currentViewerIndex = newIdx;
      viewerImg.src = currentImages[newIdx];
      viewerImg.classList.remove('switching');
      updateViewerCounter();
    }, 200);
  }

  function updateViewerCounter() {
    viewerCounter.textContent = `${currentViewerIndex + 1} / ${currentImages.length}`;
  }

  if (viewerImg && viewer) {
    viewerZoomCtrl = makeImagePinchZoomable(viewerImg, viewer, (dir) => navigateViewer(dir));
  }

  /* ── 7. Event listeners ── */
  // Portfolio grid items & folder buttons – event delegation để hỗ trợ render động từ Admin
  const portfolioGridEl = document.getElementById('portfolio-grid');
  if (portfolioGridEl) {
    portfolioGridEl.addEventListener('click', (e) => {
      const viewAllBtn = e.target.closest('.port-folder-view-btn');
      if (viewAllBtn && portfolioGridEl.contains(viewAllBtn)) {
        const folderId = viewAllBtn.dataset.folderId || 'all';
        openModal(folderId, null, 0);
        return;
      }

      const item = e.target.closest('.port-item');
      if (!item || !portfolioGridEl.contains(item) || item.dataset.noModal === 'true') return;
      const category = item.dataset.folderId || item.dataset.category || 'all';
      const img = item.querySelector('img');
      const src = img ? img.getAttribute('src') : null;
      const parsedIdx = item.dataset.photoIdx !== undefined ? parseInt(item.dataset.photoIdx, 10) : null;
      const initialIdx = (parsedIdx !== null && !isNaN(parsedIdx)) ? parsedIdx : null;
      openModal(category, src, initialIdx);
    });

    portfolioGridEl.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const item = e.target.closest('.port-item');
      if (!item || !portfolioGridEl.contains(item) || item.dataset.noModal === 'true') return;
      e.preventDefault();
      item.click();
    });
  }

  // Modal Close
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  viewerClose.addEventListener('click', closeViewer);

  // PC Single view navigation
  if (pcPrev) pcPrev.addEventListener('click', () => setPcImage(currentPcIndex - 1));
  if (pcNext) pcNext.addEventListener('click', () => setPcImage(currentPcIndex + 1));

  // PC Mode switchers
  if (modeSingleBtn) modeSingleBtn.addEventListener('click', () => setPcViewMode('single'));
  if (modeListBtn) modeListBtn.addEventListener('click', () => setPcViewMode('list'));

  // Mobile Viewer navigation
  viewerPrev.addEventListener('click', () => navigateViewer(-1));
  viewerNext.addEventListener('click', () => navigateViewer(+1));

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') {
      if (viewer.classList.contains('open')) closeViewer();
      else closeModal();
    }
    if (viewer.classList.contains('open')) {
      if (e.key === 'ArrowLeft') navigateViewer(-1);
      if (e.key === 'ArrowRight') navigateViewer(+1);
    } else if (window.innerWidth >= 1025 && pcViewMode === 'single') {
      if (e.key === 'ArrowLeft') setPcImage(currentPcIndex - 1);
      if (e.key === 'ArrowRight') setPcImage(currentPcIndex + 1);
    }
  });
})();

/* ───────────────────────────────────────────────────
   FEATURED STORIES FULL-SCREEN DARK GALLERY
─────────────────────────────────────────────────── */
(function initFeaturedStoryGallery() {
  const modal       = document.getElementById('story-gallery-modal');
  if (!modal) return;

  const backdrop    = document.getElementById('story-gallery-backdrop');
  const closeBtn    = document.getElementById('story-gallery-close');
  const prevBtn     = document.getElementById('story-gallery-prev');
  const nextBtn     = document.getElementById('story-gallery-next');
  const imgEl       = document.getElementById('story-gallery-img');
  const tagEl       = document.getElementById('story-gallery-tag');
  const titleEl     = document.getElementById('story-gallery-title');
  const counterEl   = document.getElementById('story-gallery-counter');
  const stageEl     = document.getElementById('story-gallery-stage');

  // Featured stories collections
  const STORY_COLLECTIONS = {
    'ki-yeu-new': {
      tag: 'GRADUATION',
      title: 'Kỷ niệm thanh xuân',
      images: [
        'anh/ki yeuuu new/optimized/IMG_5580.JPG',
        'anh/ki yeuuu new/optimized/IMG_5581.JPG',
        'anh/ki yeuuu new/optimized/IMG_5583.JPG',
        'anh/ki yeuuu new/optimized/IMG_5584.JPG',
        'anh/ki yeuuu new/optimized/IMG_5585.JPG',
        'anh/ki yeuuu new/optimized/IMG_5514.JPG',
        'anh/ki yeuuu new/optimized/IMG_5539.JPG',
        'anh/ki yeuuu new/optimized/IMG_5540.JPG',
        'anh/ki yeuuu new/optimized/IMG_5561.JPG',
        'anh/ki yeuuu new/optimized/IMG_5562.JPG',
        'anh/ki yeuuu new/optimized/IMG_5563.JPG',
        'anh/ki yeuuu new/optimized/IMG_5567.JPG',
        'anh/ki yeuuu new/optimized/IMG_5568.JPG',
        'anh/ki yeuuu new/optimized/IMG_5569.JPG',
        'anh/ki yeuuu new/optimized/IMG_5570.JPG',
        'anh/ki yeuuu new/optimized/IMG_5571.JPG'
      ]
    },
    'couple': {
      tag: 'PORTRAIT',
      title: 'Thanh xuân trong nắng',
      images: [
        'anh/couple/optimized/IMG_1365.JPG',
        'anh/couple/optimized/IMG_1366.JPG',
        'anh/couple/optimized/IMG_1372.jpeg',
        'anh/couple/optimized/IMG_1373.jpeg',
        'anh/couple/optimized/IMG_1374.jpeg',
        'anh/couple/optimized/IMG_1375.jpeg',
        'anh/couple/optimized/IMG_1376.jpeg',
        'anh/couple/optimized/IMG_1377.jpeg',
        'anh/couple/optimized/IMG_1378.jpeg',
        'anh/couple/optimized/IMG_1379.jpeg',
        'anh/couple/optimized/IMG_1380.jpeg',
        'anh/couple/optimized/IMG_1381.jpeg',
        'anh/couple/optimized/IMG_1382.jpeg',
        'anh/couple/optimized/IMG_1383.jpeg',
        'anh/couple/optimized/IMG_1384.jpeg',
        'anh/couple/optimized/IMG_1385.jpeg',
        'anh/couple/optimized/IMG_1386.jpeg',
        'anh/couple/optimized/IMG_1387.jpeg',
        'anh/couple/optimized/IMG_1388.jpeg',
        'anh/couple/optimized/IMG_1389.jpeg'
      ]

    },
    'tet': {
      tag: 'TRADITIONAL',
      title: 'Lưu giữ nét Việt',
      images: [
        'anh/tet/optimized/DSC09271.JPEG',
        'anh/tet/optimized/DSC09655.JPEG',
        'anh/tet/optimized/IMG_1402.jpeg',
        'anh/tet/optimized/IMG_1426.JPG',
        'anh/tet/optimized/IMG_2849.jpeg',
        'anh/tet/optimized/IMG_2867.jpeg',
        'anh/tet/optimized/IMG_2868.jpeg',
        'anh/tet/optimized/IMG_2880.JPG',
        'anh/tet/optimized/IMG_2904.JPG',
        'anh/tet/optimized/IMG_2905.JPG',
        'anh/tet/optimized/IMG_2906.JPG',
        'anh/tet/optimized/IMG_2907.JPG',
        'anh/tet/optimized/IMG_2908.JPG',
        'anh/tet/optimized/IMG_3219.JPG',
        'anh/tet/optimized/IMG_3220.JPG',
        'anh/tet/optimized/IMG_3221.JPG',
        'anh/tet/optimized/IMG_3222.JPG',
        'anh/tet/optimized/IMG_3223.JPG',
        'anh/tet/optimized/IMG_3224.JPG',
        'anh/tet/optimized/IMG_3225.JPG'
      ]
    }
  };

  // Aliases
  STORY_COLLECTIONS['ki-yeu']     = STORY_COLLECTIONS['ki-yeu-new'];
  STORY_COLLECTIONS['portrait']   = STORY_COLLECTIONS['couple'];
  STORY_COLLECTIONS['graduation'] = STORY_COLLECTIONS['ki-yeu-new'];
  STORY_COLLECTIONS['traditional']= STORY_COLLECTIONS['tet'];

  let activeImages = [];
  let currentIndex = 0;
  let isAnimating = false;

  function padZero(num) {
    return num < 10 ? '0' + num : String(num);
  }

  function updateCounter() {
    if (!counterEl || activeImages.length === 0) return;
    counterEl.textContent = `${padZero(currentIndex + 1)} / ${padZero(activeImages.length)}`;
  }

  function preloadAdjacent() {
    if (activeImages.length <= 1) return;
    const nextIdx = (currentIndex + 1) % activeImages.length;
    const prevIdx = (currentIndex - 1 + activeImages.length) % activeImages.length;
    const imgNext = new Image();
    imgNext.src = activeImages[nextIdx];
    const imgPrev = new Image();
    imgPrev.src = activeImages[prevIdx];
  }

  let zoomCtrl = null;
  if (imgEl && stageEl) {
    zoomCtrl = makeImagePinchZoomable(imgEl, stageEl, (dir) => navigate(dir));
  }

  function renderImage(direction = 0) {
    if (!activeImages.length) return;
    const nextSrc = activeImages[currentIndex];

    if (direction === 0) {
      if (zoomCtrl) zoomCtrl.reset();
      imgEl.className = 'story-gallery-img';
      imgEl.src = nextSrc;
      updateCounter();
      preloadAdjacent();
      isAnimating = false;
      return;
    }

    if (zoomCtrl) zoomCtrl.reset();
    isAnimating = true;

    // Phase 1: Slide & fade out current image
    const outClass = direction > 0 ? 'slide-out-left' : 'slide-out-right';
    const prepareClass = direction > 0 ? 'prepare-from-right' : 'prepare-from-left';

    imgEl.className = `story-gallery-img ${outClass}`;

    setTimeout(() => {
      // Phase 2: Reposition on opposite side while invisible & update src
      imgEl.className = `story-gallery-img ${prepareClass}`;
      imgEl.src = nextSrc;
      updateCounter();

      // Force layout reflow so prepare position takes effect instantly
      void imgEl.offsetWidth;

      // Phase 3: Glide in smoothly to center
      requestAnimationFrame(() => {
        imgEl.className = 'story-gallery-img';

        setTimeout(() => {
          isAnimating = false;
          preloadAdjacent();
        }, 220);
      });
    }, 150);
  }

  function navigate(dir) {
    if (isAnimating || activeImages.length <= 1) return;
    if (zoomCtrl && zoomCtrl.getScale() > 1.05) return;
    if (zoomCtrl) zoomCtrl.reset();
    currentIndex = (currentIndex + dir + activeImages.length) % activeImages.length;
    renderImage(dir);
  }

  function openGallery(storyKey, cardEl) {
    const story = STORY_COLLECTIONS[storyKey] || STORY_COLLECTIONS['couple'];
    const customTag = cardEl && cardEl.dataset.cat ? cardEl.dataset.cat : story.tag;
    const customTitle = cardEl && cardEl.dataset.title ? cardEl.dataset.title : story.title;
    const cardImg = cardEl && cardEl.querySelector('img') ? cardEl.querySelector('img').getAttribute('src') : '';

    let images = Array.isArray(story.images) ? story.images.slice() : [];
    if (cardImg && !images.includes(cardImg)) {
      images.unshift(cardImg);
    }

    activeImages = images;
    currentIndex = 0;
    isAnimating = false;
    if (zoomCtrl) zoomCtrl.reset();

    if (tagEl) tagEl.textContent = customTag;
    if (titleEl) titleEl.textContent = customTitle;

    renderImage(0);

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeGallery() {
    if (zoomCtrl) zoomCtrl.reset();
    modal.classList.remove('open');
    document.body.style.overflow = '';
    isAnimating = false;
  }

  // Click triggers on Featured Stories cards and "Xem thêm" links
  document.querySelectorAll('.feat-card').forEach(card => {
    const link = card.querySelector('.feat-link');

    if (link) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const storyKey = card.dataset.story || link.dataset.story || 'couple';
        openGallery(storyKey, card);
      });
    }

    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      e.preventDefault();
      const storyKey = card.dataset.story || (link && link.dataset.story) || 'couple';
      openGallery(storyKey, card);
    });
  });

  // Buttons & backdrop with stopPropagation to prevent double triggers
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      navigate(-1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      navigate(1);
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeGallery);
  if (backdrop) backdrop.addEventListener('click', closeGallery);

  // Desktop keyboard navigation: ArrowLeft, ArrowRight, Escape
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') {
      closeGallery();
    } else if (e.key === 'ArrowLeft') {
      navigate(-1);
    } else if (e.key === 'ArrowRight') {
      navigate(1);
    }
  });
})();

/* ───────────────────────────────────────────────────
   GOOGLE CALENDAR AVAILABILITY INTEGRATION
─────────────────────────────────────────────────── */
(function initAvailabilityCalendar() {
  const calMonthTitle = document.getElementById('cal-month-title');
  const calDaysGrid   = document.getElementById('cal-days');
  const calPrevBtn    = document.getElementById('cal-prev');
  const calNextBtn    = document.getElementById('cal-next');
  const calTodayBtn   = document.getElementById('cal-today-btn');

  const infoBadge     = document.getElementById('cal-info-badge');
  const infoStatus    = document.getElementById('cal-info-status');
  const infoDayName   = document.getElementById('cal-info-dayname');
  const infoDateStr   = document.getElementById('cal-info-datestr');
  const infoDesc      = document.getElementById('cal-info-desc');
  const bookBtn       = document.getElementById('cal-book-btn');

  // Khung giờ bận
  const slotsCount    = document.getElementById('cal-slots-count');
  const slotsList     = document.getElementById('cal-slots-list');

  if (!calDaysGrid || !calMonthTitle) return;

  /**
   * CẤU HÌNH GOOGLE CALENDAR
   * 1. calendarId: Email hoặc ID lịch Google của bạn (ví dụ: dabbitphoto@gmail.com)
   * 2. apiKey: Google Cloud API Key (miễn phí tại https://console.cloud.google.com)
   * 3. Khi chưa nhập API Key, hệ thống tự động sinh ngày bận mẫu để hiển thị ngay!
   */
  const VN_TIMEZONE = 'Asia/Ho_Chi_Minh';

  const GOOGLE_CALENDAR_CONFIG = {
    // Có thể điền 1 email hoặc nhiều email ngăn cách bởi dấu phẩy
    calendarId: 'nguyenphuongthao2005qn@gmail.com', // Nhập Calendar ID tại đây
    apiKey: 'AIzaSyBOVNQzmRyxKsZdMvMQn-gF8mBX_OPA9r4',     // Nhập Google API Key tại đây
    fallbackBusyDates: [] // Danh sách ngày bận thủ công dạng ['YYYY-MM-DD']
  };

  // Lấy ngày hôm nay theo chuẩn múi giờ Việt Nam (Asia/Ho_Chi_Minh)
  function getTodayVN() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: VN_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(now);
    const [y, m, d] = parts.split('-').map(Number);
    return new Date(y, m - 1, d, 0, 0, 0, 0);
  }

  const today = getTodayVN();

  let currentYear  = today.getFullYear();
  let currentMonth = today.getMonth(); // 0-11
  let selectedDate = new Date(today);

  // Lưu trữ sự kiện theo ngày: { 'YYYY-MM-DD': [ { timeRange: '08:30 – 11:30', isAllDay: false, summary: '' } ] }
  let eventsByDate = {};

  const MONTH_NAMES = [
    'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4',
    'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8',
    'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
  ];

  const DAY_NAMES = [
    'Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư',
    'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'
  ];

  function formatDateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  // Chuyển đổi mốc thời gian Google Calendar sang ngày YYYY-MM-DD theo giờ Việt Nam
  function getVNDateKey(dateInput) {
    const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: VN_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(d);
  }

  // Định dạng giờ:phút (HH:mm) theo múi giờ Việt Nam
  function formatVNTime(dateInput) {
    const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
    return new Intl.DateTimeFormat('vi-VN', {
      timeZone: VN_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(d);
  }

  // Fetch lịch từ Google Calendar API theo múi giờ Việt Nam (UTC+07:00)
  async function loadBusyDates(year, month) {
    eventsByDate = {};

    let calIds = [];
    if (Array.isArray(GOOGLE_CALENDAR_CONFIG.calendarId)) {
      calIds = GOOGLE_CALENDAR_CONFIG.calendarId;
    } else if (typeof GOOGLE_CALENDAR_CONFIG.calendarId === 'string') {
      calIds = GOOGLE_CALENDAR_CONFIG.calendarId.split(',').map(s => s.trim()).filter(Boolean);
    }

    if (calIds.length === 0 || !GOOGLE_CALENDAR_CONFIG.apiKey) {
      return;
    }

    try {
      const monthStr = String(month + 1).padStart(2, '0');
      const lastDay = new Date(year, month + 1, 0).getDate();
      const lastDayStr = String(lastDay).padStart(2, '0');

      // Giờ chuẩn Việt Nam (UTC+07:00) từ 00:00:00 đầu tháng đến 23:59:59 cuối tháng
      const startOfMonth = `${year}-${monthStr}-01T00:00:00+07:00`;
      const endOfMonth   = `${year}-${monthStr}-${lastDayStr}T23:59:59+07:00`;

      // Hỗ trợ fetch từ 1 hoặc nhiều calendar cùng lúc
      const fetchPromises = calIds.map(async (calId) => {
        const encodedId = encodeURIComponent(calId);
        const url = `https://www.googleapis.com/calendar/v3/calendars/${encodedId}/events?key=${GOOGLE_CALENDAR_CONFIG.apiKey}&timeMin=${encodeURIComponent(startOfMonth)}&timeMax=${encodeURIComponent(endOfMonth)}&timeZone=${encodeURIComponent(VN_TIMEZONE)}&singleEvents=true&orderBy=startTime&_t=${Date.now()}`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          return data.items || [];
        } else {
          console.warn(`Google Calendar API [${calId}] trả về status:`, res.status);
          return [];
        }
      });

      const results = await Promise.all(fetchPromises);
      const allItems = results.flat();

      allItems.forEach(event => {
        const startObj = event.start || {};
        const endObj = event.end || {};

        // 1. Sự kiện cả ngày (All-day event: startObj.date dạng YYYY-MM-DD)
        if (startObj.date) {
          const [sy, sm, sd] = startObj.date.split('-').map(Number);
          let cur = new Date(sy, sm - 1, sd);
          let endLimit;
          if (endObj.date) {
            const [ey, em, ed] = endObj.date.split('-').map(Number);
            endLimit = new Date(ey, em - 1, ed); // Google Calendar end date cả ngày mang tính exclusive (loại trừ)
          } else {
            endLimit = new Date(sy, sm - 1, sd + 1);
          }

          if (endLimit <= cur) {
            endLimit = new Date(cur);
            endLimit.setDate(endLimit.getDate() + 1);
          }

          while (cur < endLimit) {
            const key = formatDateKey(cur);
            eventsByDate[key] = eventsByDate[key] || [];
            const exists = eventsByDate[key].some(ev => ev.isAllDay);
            if (!exists) {
              eventsByDate[key].push({
                timeRange: 'Cả ngày',
                isAllDay: true,
                summary: event.summary || 'Đã kín lịch'
              });
            }
            cur.setDate(cur.getDate() + 1);
          }
        }
        // 2. Sự kiện theo khung giờ (Timed event: quy đổi chính xác theo giờ Việt Nam)
        else if (startObj.dateTime) {
          const sDate = new Date(startObj.dateTime);
          const eDate = endObj.dateTime ? new Date(endObj.dateTime) : sDate;

          const key = getVNDateKey(sDate);
          const sTime = formatVNTime(sDate);
          const eTime = formatVNTime(eDate);
          const timeRangeStr = `${sTime} – ${eTime}`;

          eventsByDate[key] = eventsByDate[key] || [];
          const exists = eventsByDate[key].some(ev => ev.timeRange === timeRangeStr);
          if (!exists) {
            eventsByDate[key].push({
              timeRange: timeRangeStr,
              isAllDay: false,
              summary: event.summary || 'Đã có lịch chụp'
            });
          }
        }
      });

      // Sắp xếp các khung giờ bận trong ngày theo thứ tự thời gian
      Object.keys(eventsByDate).forEach(key => {
        eventsByDate[key].sort((a, b) => {
          if (a.isAllDay) return -1;
          if (b.isAllDay) return 1;
          return a.timeRange.localeCompare(b.timeRange);
        });
      });

    } catch (err) {
      console.warn('Google Calendar fetch error:', err);
    }
  }

  function renderCalendar() {
    calMonthTitle.textContent = `${MONTH_NAMES[currentMonth]}, ${currentYear}`;
    calDaysGrid.innerHTML = '';

    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
    // Chuyển Chủ nhật (0) thành 6 để Thứ 2 là cột đầu tiên (0)
    const startOffset = (firstDayIndex + 6) % 7;
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Ô trống đầu tháng
    for (let i = 0; i < startOffset; i++) {
      const emptyCell = document.createElement('div');
      emptyCell.className = 'cal-day cal-day--empty';
      calDaysGrid.appendChild(emptyCell);
    }

    // Các ngày trong tháng
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(currentYear, currentMonth, d);
      const dateKey = formatDateKey(date);
      const isPast = date < today;
      const isToday = date.getTime() === today.getTime();
      const isSelected = date.getTime() === selectedDate.getTime();
      const events = eventsByDate[dateKey] || [];
      const hasBusySlots = events.length > 0;

      const dayCell = document.createElement('button');
      dayCell.type = 'button';
      dayCell.className = 'cal-day';
      dayCell.textContent = d;

      if (isPast) {
        dayCell.classList.add('cal-day--past');
        dayCell.setAttribute('disabled', 'true');
        dayCell.setAttribute('aria-label', `Ngày ${d} đã qua`);
      } else {
        if (hasBusySlots) {
          // Phân loại chi tiết: sáng / chiều / cả ngày / hỗn hợp
          // Một sự kiện "chiếm buổi sáng" nếu nó BẮT ĐẦU trước 12:00
          // Một sự kiện "chiếm buổi chiều" nếu nó KẾT THÚC sau 12:00 hoặc bắt đầu từ 12:00
          // Ví dụ: 07:00–17:00 → bắt đầu sáng + kết thúc chiều → hasMorning & hasAfternoon → cal-day--both
          const hasAllDay  = events.some(ev => ev.isAllDay);
          const timedEvs   = events.filter(ev => !ev.isAllDay);

          const hasMorning = timedEvs.some(ev => {
            // Dạng "HH:MM – HH:MM"
            const parts = ev.timeRange.split('–');
            const startHour = parseInt((parts[0] || '').trim().split(':')[0], 10);
            return startHour < 12;
          });

          const hasAfternoon = timedEvs.some(ev => {
            const parts = ev.timeRange.split('–');
            const startHour = parseInt((parts[0] || '').trim().split(':')[0], 10);
            const endHour   = parseInt((parts[1] || parts[0] || '').trim().split(':')[0], 10);
            // Chiếm buổi chiều nếu: bắt đầu từ 12h trở đi HOẶC kết thúc sau 12h
            return startHour >= 12 || endHour > 12;
          });

          let busyClass;
          if (hasAllDay) {
            busyClass = 'cal-day--full';
          } else if (hasMorning && hasAfternoon) {
            busyClass = 'cal-day--both';
          } else if (hasMorning) {
            busyClass = 'cal-day--morning';
          } else if (hasAfternoon) {
            busyClass = 'cal-day--afternoon';
          } else {
            busyClass = 'cal-day--busy';
          }

          dayCell.classList.add(busyClass);
          dayCell.setAttribute('aria-label', `Ngày ${d} có ${events.length} ca đã có lịch`);
        } else {
          dayCell.classList.add('cal-day--available');
          dayCell.setAttribute('aria-label', `Ngày ${d} còn trống`);
        }

        if (isToday) dayCell.classList.add('cal-day--today');
        if (isSelected) dayCell.classList.add('cal-day--selected');

        dayCell.addEventListener('click', () => {
          selectedDate = new Date(date);
          updateInfoPanel(date, events);
          // Update selected style
          calDaysGrid.querySelectorAll('.cal-day').forEach(el => el.classList.remove('cal-day--selected'));
          dayCell.classList.add('cal-day--selected');
        });
      }

      calDaysGrid.appendChild(dayCell);
    }

    // Cập nhật thông tin ngày đang chọn
    const selectedKey = formatDateKey(selectedDate);
    updateInfoPanel(selectedDate, eventsByDate[selectedKey] || []);
  }

  function updateInfoPanel(date, events = []) {
    const dayOfWeek = DAY_NAMES[date.getDay()];
    const d = date.getDate();
    const m = date.getMonth() + 1;
    const y = date.getFullYear();
    const isPast = date < today;

    if (infoDayName) infoDayName.textContent = dayOfWeek;
    if (infoDateStr) infoDateStr.textContent = `${d} Tháng ${m}, ${y}`;

    if (isPast) {
      if (infoBadge) infoBadge.className = 'cal-info-badge cal-info-badge--busy';
      if (infoStatus) infoStatus.textContent = 'Ngày đã qua';
      if (infoDesc) infoDesc.textContent = 'Ngày này đã trôi qua. Vui lòng chọn một ngày từ hôm nay trở đi để xem lịch trống.';
      if (slotsCount) slotsCount.textContent = '0 ca';
      if (slotsList) {
        slotsList.innerHTML = `
          <div class="cal-slot-item">
            <span style="color: var(--text-muted); font-size: 13px;">Ngày đã qua, không khả dụng</span>
          </div>`;
      }
      if (bookBtn) {
        bookBtn.style.opacity = '0.4';
        bookBtn.style.pointerEvents = 'none';
      }
    }
    // Ngày hoàn toàn trống (0 sự kiện bận)
    else if (!events || events.length === 0) {
      if (infoBadge) infoBadge.className = 'cal-info-badge cal-info-badge--available';
      if (infoStatus) infoStatus.textContent = 'Còn trống lịch chụp';
      if (infoDesc) infoDesc.textContent = 'Tuyệt vời! Ngày này studio hiện đang hoàn toàn trống lịch. Bạn có thể chọn bất kỳ khung giờ nào thuận tiện nhất.';
      if (slotsCount) slotsCount.textContent = 'Trống cả ngày';
      if (slotsList) {
        slotsList.innerHTML = `
          <div class="cal-slot-item cal-slot-free">
            <div class="cal-slot-time">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 10"/></svg>
              <span>Cả ngày (Sáng & Chiều)</span>
            </div>
            <span class="cal-slot-tag cal-slot-tag--free">Còn trống</span>
          </div>
          <p class="cal-slots-hint">✨ Bạn có thể thoải mái chọn bất kỳ khung giờ nào trong ngày để đặt lịch chụp.</p>`;
      }
      if (bookBtn) {
        bookBtn.style.opacity = '1';
        bookBtn.style.pointerEvents = 'all';
        bookBtn.querySelector('span').textContent = 'ĐẶT LỊCH NGÀY NÀY';
        bookBtn.href = `https://m.me/thoriuoi17951035?text=${encodeURIComponent(`Chào DABBIT PHOTO! Mình muốn đặt lịch chụp vào ${dayOfWeek}, ngày ${d}/${m}/${y} ạ!`)}`;
      }
    }
    // Ngày có sự kiện bận (theo giờ hoặc cả ngày)
    else {
      const hasAllDay = events.some(ev => ev.isAllDay);

      if (hasAllDay) {
        if (infoBadge) infoBadge.className = 'cal-info-badge cal-info-badge--busy';
        if (infoStatus) infoStatus.textContent = 'Kín lịch cả ngày';
        if (infoDesc) infoDesc.textContent = 'Rất tiếc, ngày này DABBIT PHOTO đã kín lịch chụp cả ngày. Bạn có thể liên hệ để studio hỗ trợ sắp xếp ca phù hợp hoặc chọn ngày khác nhé!';
        if (slotsCount) slotsCount.textContent = 'Kín cả ngày';
        if (slotsList) {
          slotsList.innerHTML = `
            <div class="cal-slot-item cal-slot-busy">
              <div class="cal-slot-time">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>Cả ngày</span>
              </div>
              <span class="cal-slot-tag">Đã kín lịch</span>
            </div>`;
        }
        if (bookBtn) {
          bookBtn.style.opacity = '0.7';
          bookBtn.style.pointerEvents = 'all';
          bookBtn.querySelector('span').textContent = 'LIÊN HỆ HỖ TRỢ XẾP LỊCH';
          bookBtn.href = `https://m.me/thoriuoi17951035?text=${encodeURIComponent(`Chào DABBIT PHOTO! Mình thấy ngày ${dayOfWeek}, ${d}/${m}/${y} đã kín lịch cả ngày, studio tư vấn giúp mình ca chụp khác hoặc ngày gần đó được không ạ?`)}`;
        }
      } else {
        // Có các khung giờ bận cụ thể
        if (infoBadge) infoBadge.className = 'cal-info-badge cal-info-badge--busy';
        if (infoStatus) infoStatus.textContent = 'Đã có lịch theo giờ';
        if (infoDesc) infoDesc.textContent = 'Ngày này studio đã có lịch chụp ở các khung giờ bên dưới. Các khung giờ còn lại trong ngày vẫn nhận lịch bình thường nhé!';
        if (slotsCount) slotsCount.textContent = `${events.length} ca đã kín`;

        const slotsHtml = events.map(ev => `
          <div class="cal-slot-item cal-slot-busy">
            <div class="cal-slot-time">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>${ev.timeRange}</span>
            </div>
            <span class="cal-slot-tag">Đã kín lịch</span>
          </div>
        `).join('');

        if (slotsList) {
          slotsList.innerHTML = slotsHtml + `
            <p class="cal-slots-hint">✨ Các khung giờ còn lại trong ngày vẫn nhận lịch bình thường!</p>`;
        }

        if (bookBtn) {
          bookBtn.style.opacity = '1';
          bookBtn.style.pointerEvents = 'all';
          bookBtn.querySelector('span').textContent = 'ĐẶT LỊCH GIỜ CÒN LẠI';
          const busyTimes = events.map(e => e.timeRange).join(', ');
          bookBtn.href = `https://m.me/thoriuoi17951035?text=${encodeURIComponent(`Chào DABBIT PHOTO! Mình muốn đặt lịch chụp vào ${dayOfWeek}, ngày ${d}/${m}/${y} (trừ các ca bận: ${busyTimes}) ạ!`)}`;
        }
      }
    }
  }

  // Navigation handlers
  if (calPrevBtn) {
    calPrevBtn.addEventListener('click', async () => {
      currentMonth--;
      if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
      }
      await loadBusyDates(currentYear, currentMonth);
      renderCalendar();
    });
  }

  if (calNextBtn) {
    calNextBtn.addEventListener('click', async () => {
      currentMonth++;
      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }
      await loadBusyDates(currentYear, currentMonth);
      renderCalendar();
    });
  }

  if (calTodayBtn) {
    calTodayBtn.addEventListener('click', async () => {
      const nowVN = getTodayVN();
      currentYear = nowVN.getFullYear();
      currentMonth = nowVN.getMonth();
      selectedDate = new Date(nowVN);
      await loadBusyDates(currentYear, currentMonth);
      renderCalendar();
    });
  }

  // Initial load
  (async function init() {
    await loadBusyDates(currentYear, currentMonth);
    renderCalendar();
  })();
})();




/* ───────────────────────────────────────────────────
   CHRISTMAS SEASONAL EXPERIENCE
   - Màn chào mừng mở màn (tự tan sau 2.2s hoặc click để vào ngay)
   - Tuyết rơi & Bokeh vàng ấm trên Canvas 60fps
   - Hiệu ứng tia sáng lấp lánh khi click bất kỳ đâu trên trang
─────────────────────────────────────────────────── */
(function initChristmasExperience() {
  const intro = document.getElementById('xmas-intro');
  const canvas = document.getElementById('xmas-snow-canvas');
  const fallingLayer = document.getElementById('xmas-falling-layer');
  const sleighEl = document.getElementById('xmas-sleigh');

  // 1. Opening Curtain Intro
  if (intro) {
    const alreadySeen = sessionStorage.getItem('dabbit_xmas_intro_seen') === '1';
    if (alreadySeen) {
      intro.classList.add('is-hidden');
    } else {
      let dismissed = false;
      const dismissIntro = () => {
        if (dismissed) return;
        dismissed = true;
        sessionStorage.setItem('dabbit_xmas_intro_seen', '1');
        intro.classList.add('is-leaving');
        setTimeout(() => intro.classList.add('is-hidden'), 900);
      };

      intro.addEventListener('click', dismissIntro);
      setTimeout(dismissIntro, 2300);
    }
  }

  // 2. Click Sparkle Burst
  const sparkleColors = ['#f3d285', '#ffffff', '#e23c58', '#ffe7ad'];
  document.addEventListener('click', (e) => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const x = e.clientX;
    const y = e.clientY;
    if (!x && !y) return;

    const count = 10;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'xmas-sparkle';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 22 + Math.random() * 36;
      const color = sparkleColors[i % sparkleColors.length];
      dot.style.left = x + 'px';
      dot.style.top = y + 'px';
      dot.style.background = color;
      dot.style.boxShadow = `0 0 8px ${color}`;
      dot.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
      dot.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 760);
    }
  });

  // 3. Falling Gifts, Snowflakes & Stars Layer
  const FALL_SYMBOLS = ['🎁', '❄️', '🎁', '✦', '🎄', '❅', '🎁', '🔔'];
  function spawnFallingItem() {
    if (!fallingLayer || document.hidden) return;
    if (fallingLayer.childElementCount > 36) return;

    const item = document.createElement('span');
    item.className = 'xmas-fall-item';
    const inner = document.createElement('span');
    inner.className = 'xmas-fall-item-inner';

    const symbol = FALL_SYMBOLS[Math.floor(Math.random() * FALL_SYMBOLS.length)];
    inner.textContent = symbol;

    const isGift = symbol === '🎁';
    const size = isGift ? (18 + Math.random() * 14) : (12 + Math.random() * 12);
    const dur = 8.5 + Math.random() * 4.5;
    const drift = (Math.random() - 0.5) * 110;

    item.style.setProperty('--x', (Math.random() * 96 + 2).toFixed(1) + '%');
    item.style.setProperty('--sz', size.toFixed(0) + 'px');
    item.style.setProperty('--dur', dur.toFixed(2) + 's');
    item.style.setProperty('--drift', drift.toFixed(0) + 'px');
    item.style.setProperty('--alpha', isGift ? '0.95' : '0.78');
    item.style.setProperty('--sway-dur', (2.2 + Math.random() * 2).toFixed(2) + 's');
    item.style.setProperty('--rot-a', (-18 - Math.random() * 12).toFixed(0) + 'deg');
    item.style.setProperty('--rot-b', (18 + Math.random() * 12).toFixed(0) + 'deg');

    if (symbol === '✦') {
      inner.style.color = '#f3d285';
    } else if (symbol === '❄️' || symbol === '❅') {
      inner.style.color = '#eef6ff';
    }

    item.appendChild(inner);
    fallingLayer.appendChild(item);
    setTimeout(() => item.remove(), dur * 1000 + 200);
  }

  const FALL_DURATION_MS = 10000;
  let fallingActive = true;
  let fallIntervalId = null;

  if (fallingLayer && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    for (let i = 0; i < 8; i++) {
      setTimeout(spawnFallingItem, i * 220);
    }
    fallIntervalId = setInterval(spawnFallingItem, 700);
  }

  // 4. Santa Sleigh Flying Across (1 lần trong nhịp 10s đầu)
  function launchSleigh() {
    if (!sleighEl || document.hidden) return;
    sleighEl.classList.remove('is-flying');
    void sleighEl.offsetWidth;
    sleighEl.classList.add('is-flying');
  }
  if (sleighEl && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    setTimeout(launchSleigh, 1800);
  }

  // Tự động dừng hiệu ứng rơi sau 10 giây
  setTimeout(() => {
    if (fallIntervalId) {
      clearInterval(fallIntervalId);
      fallIntervalId = null;
    }
    if (fallingLayer) fallingLayer.style.opacity = '0';
    if (canvas) canvas.style.opacity = '0';
    setTimeout(() => {
      fallingActive = false;
      if (fallingLayer) fallingLayer.innerHTML = '';
    }, 900);
  }, FALL_DURATION_MS);

  // 5. Canvas Snowfall + Warm Bokeh Embers
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticles() {
    const count = width < 768 ? 38 : 68;
    particles = Array.from({ length: count }, (_, idx) => {
      const isBokeh = idx % 7 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isBokeh ? (2.5 + Math.random() * 3.5) : (1.1 + Math.random() * 2.4),
        vy: isBokeh ? (0.35 + Math.random() * 0.45) : (0.55 + Math.random() * 1.15),
        vx: (Math.random() - 0.5) * 0.35,
        swayAmp: 0.25 + Math.random() * 0.55,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: isBokeh ? (0.16 + Math.random() * 0.24) : (0.35 + Math.random() * 0.5),
        isBokeh
      };
    });
  }

  function tick() {
    if (!fallingActive) {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    if (document.hidden) {
      requestAnimationFrame(tick);
      return;
    }

    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.swayPhase += 0.015;
      p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
      p.y += p.vy;

      if (p.y > height + 10) {
        p.y = -10;
        p.x = Math.random() * width;
      }
      if (p.x > width + 10) p.x = -10;
      if (p.x < -10) p.x = width + 10;

      ctx.beginPath();
      if (p.isBokeh) {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
        grad.addColorStop(0, `rgba(243, 210, 133, ${p.alpha})`);
        grad.addColorStop(1, 'rgba(243, 210, 133, 0)');
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
      } else {
        ctx.fillStyle = `rgba(244, 239, 232, ${p.alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  resizeCanvas();
  createParticles();
  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });

  if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    requestAnimationFrame(tick);
  }
})();
