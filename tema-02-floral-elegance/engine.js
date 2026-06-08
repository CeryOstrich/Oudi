/* ================================================================
   WEDDING ENGINE v2.0
   Renders all sections, handles interactivity, manages state.
   ================================================================ */

const Engine = {

  storageKey: 'wedding_wishes',
  musicPlaying: false,
  lightboxIndex: 0,

  /* ── Initialize ──────────────────────────────────────────────── */
  init(cfg = {}) {
    this.storageKey = cfg.storageKey || 'wedding_wishes';
    this.render();
    this.initCover();
    this.initMusic();
    this.countdown();
    this.rsvp();
    this.giftToggle();
    this.gallery();
    this.scrollReveal();
    this.floatingNav();
  },

  /* ── Helpers ─────────────────────────────────────────────────── */
  esc(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  },
  fmtTime(iso) {
    const d = new Date(iso);
    return d.getDate() + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' +
      d.getFullYear() + ' ' + d.getHours().toString().padStart(2, '0') + ':' +
      d.getMinutes().toString().padStart(2, '0');
  },
  getGuestName() {
    try {
      const params = new URLSearchParams(window.location.search);
      const name = params.get('to');
      return name ? decodeURIComponent(name) : 'Tamu Undangan';
    } catch (e) {
      return 'Tamu Undangan';
    }
  },

  /* ================================================================
     RENDER — Main HTML output
     ================================================================ */
  render() {
    const W = WEDDING;
    const app = document.getElementById('app');
    if (!app) return;

    const guest = this.getGuestName();

    // ── Cover Overlay (outside #app via insertAdjacentHTML) ──
    document.body.insertAdjacentHTML('afterbegin', `
    <div class="cover" id="cover">
      <div class="cover-bg-pattern"></div>
      <div class="cover-bg-photo">
        <img src="${W.couplePhoto}" alt="" class="cover-bg-img">
      </div>
      <div class="cover-content">
        <div class="cover-ornament">✦ ✦ ✦</div>
        <p class="cover-label">${W.cover.title}</p>
        <h1 class="cover-names">${W.groom.nickname} & ${W.bride.nickname}</h1>
        <p class="cover-date">${W.cover.date}</p>
        <div class="cover-divider"></div>
        <p class="cover-to-label">Kepada Yth.</p>
        <p class="cover-to-name">${this.esc(guest)}</p>
        <button class="cover-btn" id="cover-btn">
          <span>Buka Undangan</span>
          <span>✉</span>
        </button>
      </div>
    </div>
    `);

    // ── Music Player ──
    document.body.insertAdjacentHTML('beforeend', `
    <button class="music-btn" id="music-btn" title="Play/Pause Musik">
      <span class="music-icon">♪</span>
    </button>
    <audio id="bg-music" loop preload="auto">
      <source src="${W.music}" type="audio/mpeg">
    </audio>
    `);

    // ── Floating Navigation ──
    document.body.insertAdjacentHTML('beforeend', `
    <nav class="float-nav" id="float-nav">
      <a href="#ws-hero" class="fn-item active" data-section="ws-hero">
        <span class="fn-icon">🏠</span>
        <span class="fn-label">Home</span>
      </a>
      <a href="#ws-couple" class="fn-item" data-section="ws-couple">
        <span class="fn-icon">💑</span>
        <span class="fn-label">Mempelai</span>
      </a>
      <a href="#ws-events" class="fn-item" data-section="ws-events">
        <span class="fn-icon">📅</span>
        <span class="fn-label">Acara</span>
      </a>
      <a href="#ws-gallery" class="fn-item" data-section="ws-gallery">
        <span class="fn-icon">📸</span>
        <span class="fn-label">Galeri</span>
      </a>
      <a href="#ws-gift" class="fn-item" data-section="ws-gift">
        <span class="fn-icon">🎁</span>
        <span class="fn-label">Hadiah</span>
      </a>
      <a href="#ws-rsvp" class="fn-item" data-section="ws-rsvp">
        <span class="fn-icon">💌</span>
        <span class="fn-label">RSVP</span>
      </a>
    </nav>
    `);

    // ── Lightbox ──
    document.body.insertAdjacentHTML('beforeend', `
    <div class="lightbox" id="lightbox">
      <button class="lb-close" id="lb-close">✕</button>
      <button class="lb-prev" id="lb-prev">‹</button>
      <button class="lb-next" id="lb-next">›</button>
      <div class="lb-content" id="lb-content"></div>
      <p class="lb-caption" id="lb-caption"></p>
    </div>
    `);

    // ── Main Content ──
    app.innerHTML = `

    <!-- ═══ HERO + COUNTDOWN ═══ -->
    <section class="ws ws-hero fade-up" id="ws-hero">
      <div class="hero-bg-photo">
        <img src="${W.couplePhoto}" alt="" class="cover-bg-img">
      </div>
      <div class="ws-inner">
        <p class="hero-label">We Are Getting Married</p>
        <h2 class="hero-names">${W.groom.nickname} & ${W.bride.nickname}</h2>
        <p class="hero-date">${W.cover.date}</p>
        <div class="cd-boxes fade-up">
          <div class="cd-box"><span id="cd-d">00</span><small>Hari</small></div>
          <div class="cd-box"><span id="cd-h">00</span><small>Jam</small></div>
          <div class="cd-box"><span id="cd-m">00</span><small>Menit</small></div>
          <div class="cd-box"><span id="cd-s">00</span><small>Detik</small></div>
        </div>
      </div>
    </section>

    <!-- ═══ GREETING + VERSE ═══ -->
    <section class="ws ws-greeting fade-up" id="ws-greeting">
      <div class="ws-inner">
        <p class="verse-arabic">${W.verse.arabic}</p>
        <p class="verse-trans">${W.verse.translation}</p>
        <p class="verse-ref">— ${W.verse.ref} —</p>
        <div class="section-divider"></div>
        <p class="greeting-text">${W.greeting}</p>
      </div>
    </section>

    <!-- ═══ COUPLE ═══ -->
    <section class="ws ws-couple fade-up" id="ws-couple">
      <div class="ws-inner">
        <h2 class="section-heading">Mempelai</h2>
        <p class="section-sub">The Bride & Groom</p>
        <div class="couple-wrap">
          <div class="couple-person fade-up">
            <div class="couple-photo"><img src="${W.groom.photo}" alt="${W.groom.nickname}" loading="lazy"></div>
            <h3 class="couple-nick">${W.groom.nickname}</h3>
            <p class="couple-full">${W.groom.fullname}</p>
            <p class="couple-child-order">${W.groom.childOrder}</p>
            <div class="couple-divider-sm"></div>
            <p class="couple-label">dari pasangan</p>
            <p class="couple-parents">${W.groom.parents}</p>
            <p class="couple-addr">${W.groom.address}</p>
            ${W.groom.instagram ? `<a href="https://instagram.com/${W.groom.instagram.replace('@', '')}" target="_blank" class="couple-ig">📷 ${W.groom.instagram}</a>` : ''}
          </div>
          <div class="couple-amp fade-up">&</div>
          <div class="couple-person fade-up">
            <div class="couple-photo"><img src="${W.bride.photo}" alt="${W.bride.nickname}" loading="lazy"></div>
            <h3 class="couple-nick">${W.bride.nickname}</h3>
            <p class="couple-full">${W.bride.fullname}</p>
            <p class="couple-child-order">${W.bride.childOrder}</p>
            <div class="couple-divider-sm"></div>
            <p class="couple-label">dari pasangan</p>
            <p class="couple-parents">${W.bride.parents}</p>
            <p class="couple-addr">${W.bride.address}</p>
            ${W.bride.instagram ? `<a href="https://instagram.com/${W.bride.instagram.replace('@', '')}" target="_blank" class="couple-ig">📷 ${W.bride.instagram}</a>` : ''}
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ EVENTS + MAPS ═══ -->
    <section class="ws ws-events fade-up" id="ws-events">
      <div class="ws-inner">
        <h2 class="section-heading">Jadwal Acara</h2>
        <p class="section-sub">Save The Date</p>
        <div class="events-grid">
          ${W.events.map(e => `
          <div class="event-card fade-up">
            <span class="event-icon">${e.icon}</span>
            <h3 class="event-title">${e.title}</h3>
            <div class="event-date-big">
              <span>${e.day}</span>
              <span>${e.month}</span>
              <span>${e.year}</span>
            </div>
            <div class="event-date-num">${e.date}</div>
            <p class="event-time">${e.time}</p>
            <p class="event-venue">📍 ${e.venue}</p>
          </div>`).join('')}
        </div>
      </div>
    </section>

    <!-- ═══ LOVE STORY ═══ -->
    <section class="ws ws-story fade-up" id="ws-story">
      <div class="ws-inner">
        <h2 class="section-heading">Love Story</h2>
        <p class="section-sub">Perjalanan Cinta Kami</p>
        <div class="story-timeline">
          ${W.story.map(s => `
          <div class="story-item fade-up">
            <div class="story-dot"></div>
            <div class="story-card">
              <span class="story-icon">${s.icon}</span>
              <p class="story-date-label">${s.date}</p>
              <h3 class="story-title">${s.title}</h3>
              <p class="story-text">${s.text}</p>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </section>

    <!-- ═══ RUNDOWN / TIMELINE ═══ -->
    <section class="ws ws-timeline fade-up" id="ws-timeline">
      <div class="ws-inner">
        <h2 class="section-heading">Susunan Acara</h2>
        <p class="section-sub">Rundown</p>
        <div class="timeline">
          ${W.timeline.map(t => `
          <div class="tl-item fade-up">
            <div class="tl-dot"></div>
            <div class="tl-time">${t.time}</div>
            <div>
              <h4 class="tl-title">${t.title}</h4>
              <p class="tl-desc">${t.desc}</p>
            </div>
          </div>`).join('')}
        </div>

        <!-- Maps Section di bawah Susunan Acara -->
        <div class="timeline-maps fade-up">
          <h3 class="timeline-maps-heading">Lokasi Acara</h3>
          ${W.events.map(e => e.maps ? `
          <div class="timeline-map-item">
            <p class="timeline-map-label">📍 ${e.title} — ${e.venue}</p>
            <div class="event-map">
              <iframe src="${e.maps}" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
            ${e.mapsLink ? `<a href="${e.mapsLink}" target="_blank" rel="noopener" class="event-map-btn">🗺️ Navigasi ke Lokasi</a>` : ''}
          </div>` : '').join('')}
        </div>
      </div>
    </section>

    <!-- ═══ GALLERY ═══ -->
    <section class="ws ws-gallery fade-up" id="ws-gallery">
      <div class="ws-inner">
        <h2 class="section-heading">Galeri</h2>
        <p class="section-sub">Our Moments</p>
        <div class="gallery-grid fade-up-stagger">
          ${W.gallery.map((g, i) => `
          <div class="gallery-item fade-up" data-index="${i}">
            ${g.type === 'video'
        ? `<video src="${g.src}" muted playsinline></video>`
        : `<img src="${g.src}" alt="${g.caption}" loading="lazy">`}
            <div class="gallery-overlay">
              <span>${g.type === 'video' ? '▶' : '🔍'}</span>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </section>

    <!-- ═══ GIFT / AMPLOP DIGITAL ═══ -->
    <section class="ws ws-gift fade-up" id="ws-gift">
      <div class="ws-inner">
        <h2 class="section-heading">Amplop Digital</h2>
        <p class="section-sub">Wedding Gift</p>
        <p class="gift-msg">${W.gift.message}</p>
        <button class="gift-toggle-btn" id="gift-toggle">💝 Kirim Hadiah</button>
        <div class="gift-panel hidden" id="gift-panel">
          ${W.gift.qris ? `
          <div class="gift-qris" id="gift-qris">
            <img src="${W.gift.qris}" alt="QRIS Payment" onerror="this.parentElement.innerHTML='<p class=gift-qris-error>QRIS belum tersedia.<br>Silakan transfer via rekening di bawah.</p>'">
            <p>Scan QRIS di atas untuk pembayaran</p>
          </div>
          <div class="gift-divider"><span>atau transfer ke</span></div>` : ''}
          <div class="gift-accounts">
            ${W.gift.accounts.map(a => `
            <div class="gift-acc">
              <span class="acc-bank">${a.bank}</span>
              <span class="acc-num">${a.number}</span>
              <span class="acc-name">a.n. ${a.name}</span>
              <button class="copy-btn" data-copy="${a.number}">📋 Copy</button>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ RSVP + WISHES ═══ -->
    <section class="ws ws-rsvp fade-up" id="ws-rsvp">
      <div class="ws-inner">
        <h2 class="section-heading">Konfirmasi Kehadiran</h2>
        <p class="section-sub">RSVP & Ucapan</p>
        <form class="rsvp-form" id="rsvp-form">
          <div class="f-group">
            <label for="r-name">Nama</label>
            <input type="text" id="r-name" placeholder="Nama lengkap Anda" required>
          </div>
          <div class="f-group">
            <label for="r-attend">Konfirmasi Kehadiran</label>
            <select id="r-attend" required>
              <option value="" disabled selected>— Pilih —</option>
              <option value="hadir">✅ Insya Allah Hadir</option>
              <option value="tidak">❌ Maaf, Tidak Bisa Hadir</option>
            </select>
          </div>
          <div class="f-group">
            <label for="r-msg">Ucapan & Doa</label>
            <textarea id="r-msg" rows="3" placeholder="Tulis ucapan dan doa untuk mempelai..." required></textarea>
          </div>
          <button type="submit" class="rsvp-btn">Kirim Ucapan ✨</button>
        </form>
        <div class="toast" id="toast">🎉 Ucapan berhasil dikirim!</div>
        <div class="wishes-wrap">
          <h3 class="wishes-heading">Ucapan & Doa 💕</h3>
          <div id="wishes-list">
            <p class="wishes-empty" id="wishes-empty">Belum ada ucapan. Jadilah yang pertama! 🌸</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ FOOTER ═══ -->
    <footer class="ws ws-footer">
      <div class="ws-inner">
        <p class="ornament">✦ ✦ ✦</p>
        <p class="footer-line">Merupakan suatu kehormatan dan kebahagiaan bagi kami<br>apabila Bapak/Ibu/Saudara/i berkenan hadir.</p>
        <p class="footer-couple">${W.groom.nickname} & ${W.bride.nickname}</p>
        <p class="footer-copy">© 2026 Wedding Invitation</p>
      </div>
    </footer>`;

    // ── Set body state ──
    document.body.classList.add('cover-active');
  },

  /* ================================================================
     COVER — Open invitation
     ================================================================ */
  initCover() {
    const cover = document.getElementById('cover');
    const btn = document.getElementById('cover-btn');
    if (!cover || !btn) return;

    btn.addEventListener('click', () => {
      cover.classList.add('open');
      document.body.classList.remove('cover-active');

      // Show floating nav
      const nav = document.getElementById('float-nav');
      if (nav) setTimeout(() => nav.classList.add('visible'), 400);

      // Show back link
      const back = document.querySelector('.back-link');
      if (back) setTimeout(() => back.classList.add('visible'), 600);

      // Show music button & play
      const musicBtn = document.getElementById('music-btn');
      if (musicBtn) setTimeout(() => musicBtn.classList.add('visible'), 500);

      // Start music
      this.playMusic();

      // Remove cover from DOM after animation
      setTimeout(() => cover.remove(), 1000);
    });
  },

  /* ================================================================
     MUSIC PLAYER
     ================================================================ */
  initMusic() {
    const btn = document.getElementById('music-btn');
    const audio = document.getElementById('bg-music');
    if (!btn || !audio) return;

    btn.addEventListener('click', () => {
      if (this.musicPlaying) {
        audio.pause();
        btn.classList.remove('playing');
        this.musicPlaying = false;
      } else {
        this.playMusic();
      }
    });

    // Handle audio errors gracefully
    audio.addEventListener('error', () => {
      console.log('[Music] Audio file not found or not supported. Add your MP3 to shared/assets/music.mp3');
    });
  },

  playMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-btn');
    if (!audio || !btn) return;

    audio.play().then(() => {
      btn.classList.add('playing');
      this.musicPlaying = true;
    }).catch(e => {
      console.log('[Music] Autoplay blocked or file missing:', e.message);
    });
  },

  /* ================================================================
     COUNTDOWN
     ================================================================ */
  countdown() {
    const target = new Date(WEDDING.countdownTarget).getTime();
    const el = id => document.getElementById(id);

    function tick() {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);

      if (el('cd-d')) el('cd-d').textContent = String(d).padStart(2, '0');
      if (el('cd-h')) el('cd-h').textContent = String(h).padStart(2, '0');
      if (el('cd-m')) el('cd-m').textContent = String(m).padStart(2, '0');
      if (el('cd-s')) el('cd-s').textContent = String(s).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);
  },

  /* ================================================================
     RSVP + WISHES
     ================================================================ */
  rsvp() {
    const form = document.getElementById('rsvp-form');
    if (!form) return;

    this.renderWishes();

    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('r-name').value.trim();
      const attend = document.getElementById('r-attend').value;
      const msg = document.getElementById('r-msg').value.trim();
      if (!name || !attend || !msg) return;

      const wish = {
        name,
        attendance: attend,
        message: msg,
        timestamp: new Date().toISOString()
      };

      const arr = this.getWishes();
      arr.unshift(wish);
      localStorage.setItem(this.storageKey, JSON.stringify(arr));
      this.sendWebhook(wish);
      this.renderWishes();
      form.reset();

      // Show toast
      const toast = document.getElementById('toast');
      if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
      }
    });
  },

  getWishes() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    } catch {
      return [];
    }
  },

  renderWishes() {
    const wishes = this.getWishes();
    const list = document.getElementById('wishes-list');
    const empty = document.getElementById('wishes-empty');
    if (!list) return;

    if (!wishes.length) {
      if (empty) empty.style.display = 'block';
      return;
    }

    if (empty) empty.style.display = 'none';
    list.querySelectorAll('.wish-card').forEach(e => e.remove());

    wishes.forEach(wish => {
      const card = document.createElement('div');
      card.className = 'wish-card fade-up visible';
      const isHadir = wish.attendance === 'hadir';
      card.innerHTML = `
        <div class="wc-head">
          <strong class="wc-name">${this.esc(wish.name)}</strong>
          <span class="wc-badge ${isHadir ? '' : 'absent'}">${isHadir ? '✅ Hadir' : '❌ Tidak Hadir'}</span>
        </div>
        <p class="wc-msg">${this.esc(wish.message)}</p>
        <small class="wc-time">${this.fmtTime(wish.timestamp)}</small>`;
      list.appendChild(card);
    });
  },

  /* Webhook */
  sendWebhook(wish) {
    if (!WEDDING.webhookEnabled) {
      console.log('[Webhook OFF] Wish saved locally:', wish);
      return;
    }
    fetch(WEDDING.webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(wish)
    })
      .then(r => console.log('[Webhook]', r.ok ? 'Sent OK' : 'Failed'))
      .catch(e => console.error('[Webhook Error]', e));
  },

  /* ================================================================
     GIFT TOGGLE
     ================================================================ */
  giftToggle() {
    const btn = document.getElementById('gift-toggle');
    const panel = document.getElementById('gift-panel');
    if (!btn || !panel) return;

    btn.addEventListener('click', () => {
      const isHidden = panel.classList.contains('hidden');
      panel.classList.toggle('hidden');
      btn.textContent = isHidden ? '🙈 Sembunyikan' : '💝 Kirim Hadiah';
    });

    // Copy buttons
    document.querySelectorAll('.copy-btn').forEach(b => {
      b.addEventListener('click', () => {
        navigator.clipboard.writeText(b.dataset.copy).then(() => {
          const original = b.textContent;
          b.textContent = '✅ Tersalin!';
          setTimeout(() => b.textContent = original, 2000);
        }).catch(() => {
          // Fallback for older browsers
          const ta = document.createElement('textarea');
          ta.value = b.dataset.copy;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          b.textContent = '✅ Tersalin!';
          setTimeout(() => b.textContent = '📋 Copy', 2000);
        });
      });
    });
  },

  /* ================================================================
     GALLERY + LIGHTBOX
     ================================================================ */
  gallery() {
    const items = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lbContent = document.getElementById('lb-content');
    const lbCaption = document.getElementById('lb-caption');
    const lbClose = document.getElementById('lb-close');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');

    if (!items.length || !lightbox) return;

    const gallery = WEDDING.gallery;

    const showSlide = (index) => {
      this.lightboxIndex = index;
      const item = gallery[index];
      if (item.type === 'video') {
        lbContent.innerHTML = `<video src="${item.src}" controls autoplay style="max-width:90vw;max-height:75vh;border-radius:8px"></video>`;
      } else {
        lbContent.innerHTML = `<img src="${item.src}" alt="${item.caption}">`;
      }
      lbCaption.textContent = item.caption || '';
    };

    const openLightbox = (index) => {
      showSlide(index);
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      // Pause video if playing
      const vid = lbContent.querySelector('video');
      if (vid) vid.pause();
    };

    // Click handlers
    items.forEach(item => {
      item.addEventListener('click', () => {
        openLightbox(parseInt(item.dataset.index));
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });

    lbPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = (this.lightboxIndex - 1 + gallery.length) % gallery.length;
      showSlide(idx);
    });

    lbNext.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = (this.lightboxIndex + 1) % gallery.length;
      showSlide(idx);
    });

    // Keyboard navigation
    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lbPrev.click();
      if (e.key === 'ArrowRight') lbNext.click();
    });
  },

  /* ================================================================
     SCROLL REVEAL
     ================================================================ */
  scrollReveal() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
  },

  /* ================================================================
     FLOATING NAVIGATION — Active state on scroll
     ================================================================ */
  floatingNav() {
    const nav = document.getElementById('float-nav');
    if (!nav) return;

    const links = nav.querySelectorAll('.fn-item');
    const sections = [];

    links.forEach(link => {
      const sectionId = link.dataset.section;
      const section = document.getElementById(sectionId);
      if (section) sections.push({ el: section, link });

      // Smooth scroll
      link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Highlight active section on scroll
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollPos = window.scrollY + window.innerHeight / 3;
        let activeLink = sections[0]?.link;

        sections.forEach(({ el, link }) => {
          if (el.offsetTop <= scrollPos) {
            activeLink = link;
          }
        });

        links.forEach(l => l.classList.remove('active'));
        if (activeLink) activeLink.classList.add('active');
        ticking = false;
      });
    });
  }
};
