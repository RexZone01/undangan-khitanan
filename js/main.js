// KONFIGURASI UTAMA ACARA
const EVENT_CONFIG = {
    childName: 'Ananda M. Shaka Rizky Wijianto',
    childNickname: 'Ananda Shaka',
    eventDateISO: '2026-12-29T11:00:00+07:00',
    leafCount: 14,
    butterflyBurstCount: 6,
    venueName: 'Villa Cozy River Pool',
    venueLat: -7.73566,
    venueLng: 110.38480,
};

// Matikan fitur browser mengingat posisi scroll lama saat refresh
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

// Reset posisi scroll ke paling atas sebelum halaman dimuat ulang
window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

document.addEventListener('DOMContentLoaded', () => {
    // Paksa posisi halaman utama di titik 0 & kunci scroll html + body saat amplop tertutup
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.classList.add('overflow-hidden');
    document.body.classList.add('overflow-hidden');

    spawnDriftingLeaves();
    initVenueMap();

    // Siapkan hierarki animasi teks
    const startMainTextObserver = setupTextRevealHierarchy();

    // 1. BACA PARAMETER URL (?to=Nama+Tamu) JIKA DIGUNAKAN
    const urlParams = new URLSearchParams(window.location.search);
    const guestParam = urlParams.get('to');
    if (guestParam && guestParam.trim() !== '') {
        const guestEl = document.getElementById('guest-name');
        if (guestEl) guestEl.textContent = guestParam.trim();
    }

    // 2. SEKUENS BUKA AMPLOP 3D -> KUPU-KUPU -> SURAT NAIK -> HALAMAN UTAMA
    const coverOverlay = document.getElementById('cover-overlay');
    const openBtn = document.getElementById('open-invitation-btn');
    const bgMusic = document.getElementById('bg-music');
    const audioBtn = document.getElementById('audio-toggle-btn');
    const audioText = document.getElementById('audio-status-text');
    const audioDot = document.getElementById('audio-status-dot');
    const mainStage = document.querySelector('main');
    let isPlaying = false;
    let isOpening = false;
    let observerStarted = false;

    if (mainStage && coverOverlay && getComputedStyle(coverOverlay).display !== 'none') {
        mainStage.classList.add('main-stage-ready');
    }

    const triggerContentReveal = () => {
        if (observerStarted) return;
        observerStarted = true;
        if (mainStage) {
            mainStage.classList.remove('main-stage-ready');
            mainStage.classList.add('main-stage-enter');
        }
        startMainTextObserver();
    };

    if (!coverOverlay || getComputedStyle(coverOverlay).display === 'none') {
        document.documentElement.classList.remove('overflow-hidden');
        document.body.classList.remove('overflow-hidden');
        triggerContentReveal();
    }

    if (openBtn) {
        openBtn.addEventListener('click', () => {
            if (isOpening) return;
            isOpening = true;
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

            // Tahap 1 (0ms): Pecahkan segel lilin dengan kilau emas & terbangkan kupu-kupu
            coverOverlay.classList.add('envelope-opening');
            spawnButterflies();

            // Putar musik latar Gending Jawa
            bgMusic.play().then(() => {
                isPlaying = true;
                audioBtn.classList.remove('hidden');
            }).catch(() => {
                audioBtn.classList.remove('hidden');
                audioText.textContent = 'Musik: Off';
                audioDot.classList.remove('animate-pulse');
            });

            // Tahap 2 (260ms): Lipatan segitiga atas amplop membuka 3D ke atas
            setTimeout(() => {
                coverOverlay.classList.add('envelope-flap-open');
            }, 260);

            // Tahap 2b (540ms): Tutup amplop melewati sudut 90 derajat -> pindahkan layer ke belakang surat
            setTimeout(() => {
                coverOverlay.classList.add('envelope-flap-behind');
            }, 540);

            // Tahap 3 (600ms): Lembar surat meluncur keluar dari kantong amplop
            setTimeout(() => {
                coverOverlay.classList.add('envelope-letter-rise');
            }, 600);

            // Tahap 4 (1320ms): Seluruh sampul meluruh halus ke atas
            setTimeout(() => {
                coverOverlay.classList.add('curtain-opened');
            }, 1320);

            // Tahap 5 (1750ms): Pudarkan overlay, buka kunci scroll dari titik 0 & tampilkan halaman utama
            setTimeout(() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                coverOverlay.classList.add('opacity-0', 'pointer-events-none');
                document.documentElement.classList.remove('overflow-hidden');
                document.body.classList.remove('overflow-hidden');
                triggerContentReveal();
            }, 1750);

            // Tahap 6 (2550ms): Sembunyikan overlay sepenuhnya dari DOM
            setTimeout(() => {
                coverOverlay.style.display = 'none';
            }, 2550);
        });
    }

    // Kontrol Pause / Play Musik Melayang
    if (audioBtn) {
        audioBtn.addEventListener('click', () => {
            if (isPlaying) {
                bgMusic.pause();
                isPlaying = false;
                audioText.textContent = 'Musik: Off';
                audioDot.classList.remove('animate-pulse');
            } else {
                bgMusic.play();
                isPlaying = true;
                audioText.textContent = 'Musik: On';
                audioDot.classList.add('animate-pulse');
            }
        });
    }

    // 3. GENERATOR KUPU-KUPU KELUAR DARI AMPLOP
    function spawnButterflies() {
        const container = document.getElementById('nature-particles');
        if (!container) return;

        const colors = [
            { wing: '#B4975A', accent: '#2C3E2D' },
            { wing: '#6B7B61', accent: '#B4975A' },
            { wing: '#D4B87A', accent: '#4A5D45' },
        ];

        for (let i = 0; i < EVENT_CONFIG.butterflyBurstCount; i++) {
            const butterfly = document.createElement('div');
            butterfly.className = 'butterfly-particle';

            const startX = 45 + (Math.random() - 0.5) * 16;
            const startY = 46 + (Math.random() - 0.5) * 10;
            butterfly.style.left = `${startX}%`;
            butterfly.style.top = `${startY}%`;

            const direction = i % 2 === 0 ? 1 : -1;
            const midX = direction * (40 + Math.random() * 70);
            const midY = -(120 + Math.random() * 100);
            const endX = direction * (110 + Math.random() * 140);
            const endY = -(360 + Math.random() * 200);
            const rot = direction * (15 + Math.random() * 25);
            const duration = 3.8 + Math.random() * 1.6;

            butterfly.style.setProperty('--mid-x', `${midX}px`);
            butterfly.style.setProperty('--mid-y', `${midY}px`);
            butterfly.style.setProperty('--end-x', `${endX}px`);
            butterfly.style.setProperty('--end-y', `${endY}px`);
            butterfly.style.setProperty('--rot', `${rot}deg`);
            butterfly.style.setProperty('--fly-duration', `${duration}s`);
            butterfly.style.animationDelay = `${i * 0.12}s`;

            const palette = colors[i % colors.length];
            const size = 24 + Math.floor(Math.random() * 10);

            butterfly.innerHTML = `
                <svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none">
                    <g class="butterfly-wing-left">
                        <path d="M20 20 C12 8, 2 10, 5 21 C7 27, 15 26, 20 22 Z" fill="${palette.wing}" fill-opacity="0.9" stroke="${palette.accent}" stroke-width="0.8"/>
                        <path d="M20 22 C13 24, 7 30, 12 34 C16 36, 19 29, 20 24 Z" fill="${palette.wing}" fill-opacity="0.85" stroke="${palette.accent}" stroke-width="0.8"/>
                    </g>
                    <g class="butterfly-wing-right">
                        <path d="M20 20 C28 8, 38 10, 35 21 C33 27, 25 26, 20 22 Z" fill="${palette.wing}" fill-opacity="0.9" stroke="${palette.accent}" stroke-width="0.8"/>
                        <path d="M20 22 C27 24, 33 30, 28 34 C24 36, 21 29, 20 24 Z" fill="${palette.wing}" fill-opacity="0.85" stroke="${palette.accent}" stroke-width="0.8"/>
                    </g>
                    <line x1="20" y1="14" x2="20" y2="28" stroke="${palette.accent}" stroke-width="1.4" stroke-linecap="round"/>
                </svg>
            `;

            container.appendChild(butterfly);
            setTimeout(() => butterfly.remove(), (duration + 1) * 1000);
        }
    }

    // 4. GENERATOR DAUN BERGUGURAN DARI AREA TAJUK POHON
    function spawnDriftingLeaves() {
        const container = document.getElementById('nature-particles');
        if (!container) return;

        const leafColors = ['#6B7B61', '#2C3E2D', '#B4975A', '#8A9A7B'];

        for (let i = 0; i < EVENT_CONFIG.leafCount; i++) {
            const leaf = document.createElement('div');
            leaf.className = 'leaf-particle';

            const startX = 8 + Math.random() * 62;
            const startY = 12 + Math.random() * 18;

            leaf.style.setProperty('--start-x', `${startX}%`);
            leaf.style.setProperty('--start-y', `${startY}%`);
            leaf.style.setProperty('--duration', `${9 + Math.random() * 7}s`);
            leaf.style.setProperty('--delay', `${Math.random() * 5}s`);
            leaf.style.setProperty('--drift', `${20 + Math.random() * 80}px`);

            const color = leafColors[i % leafColors.length];
            const size = 14 + Math.floor(Math.random() * 8);

            leaf.innerHTML = `
                <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2 C18 7, 20 15, 12 22 C4 15, 6 7, 12 2 Z" fill="${color}" fill-opacity="0.78"/>
                    <path d="M12 4 L12 20" stroke="#F7F4EC" stroke-width="0.8" stroke-opacity="0.6"/>
                </svg>
            `;
            container.appendChild(leaf);
        }
    }

    // 5. HITUNG MUNDUR REAL-TIME
    const targetDate = new Date(EVENT_CONFIG.eventDateISO).getTime();
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance <= 0) {
            ['cd-days', 'cd-hours', 'cd-minutes', 'cd-seconds'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.textContent = '00';
            });
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
        document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('cd-minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('cd-seconds').textContent = String(seconds).padStart(2, '0');
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();
});

// 6. INTERSECTION OBSERVER & PEMETAAN HIERARKI TEKS OTOMATIS
function setupTextRevealHierarchy() {
    const coverTexts = [
        { el: document.querySelector('#cover-overlay .cover-header p'), delay: 100 },
        { el: document.querySelector('#envelope-wrapper p.italic'), delay: 220 },
        { el: document.querySelector('#envelope-wrapper h1'), delay: 340 },
        { el: document.getElementById('guest-name'), delay: 460 },
        { el: document.querySelector('#cover-overlay .cover-footer'), delay: 560 },
    ];

    coverTexts.forEach(({ el, delay }) => {
        if (!el) return;
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        el.classList.add('cover-text-enter');
    });

    const mainEl = document.querySelector('main');
    if (!mainEl) return () => { };

    const targets = [];

    const registerReveal = (el, className, delayMs = 0) => {
        if (!el || el.dataset.revealBound === 'true') return;
        el.dataset.revealBound = 'true';
        el.classList.add(className);
        if (delayMs > 0) {
            el.style.setProperty('--reveal-delay', `${delayMs}ms`);
        }
        targets.push(el);
    };

    mainEl.querySelectorAll('section > p.uppercase, section > div > p.uppercase, footer p.uppercase').forEach(el => {
        registerReveal(el, 'reveal-fade', 0);
    });

    mainEl.querySelectorAll('p.font-serif.italic').forEach(el => {
        registerReveal(el, 'reveal-fade', 0);
    });

    const mainProfileName = mainEl.querySelector('section:first-of-type h2');
    if (mainProfileName) {
        registerReveal(mainProfileName, 'reveal-royal-name', 120);
    }

    mainEl.querySelectorAll('h2').forEach(el => {
        if (el !== mainProfileName) {
            registerReveal(el, 'reveal-heading', 150);
        }
    });

    mainEl.querySelectorAll('#countdown-box > div').forEach((box, idx) => {
        registerReveal(box, 'reveal-micro', idx * 80);
    });

    mainEl.querySelectorAll('.border-l-2 > div').forEach((item, idx) => {
        registerReveal(item, 'reveal-micro', idx * 140);
    });

    mainEl.querySelectorAll(
        'section > p:not(.uppercase):not(.italic), ' +
        'section > div > p:not(.uppercase), ' +
        'section > div > div > p, ' +
        'section .mt-8, ' +
        'footer p:not(.italic):not(.uppercase)'
    ).forEach(el => {
        registerReveal(el, 'reveal-micro', 60);
    });

    mainEl.querySelectorAll('[data-reveal]').forEach(el => {
        const type = el.dataset.reveal || 'micro';
        const delay = parseInt(el.dataset.revealDelay || '0', 10);
        registerReveal(el, `reveal-${type}`, delay);
    });

    return function startObserver() {
        if (!('IntersectionObserver' in window)) {
            targets.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.14,
                rootMargin: '0px 0px -36px 0px',
            }
        );

        targets.forEach(el => observer.observe(el));
    };
}

// Fungsi Global untuk Tombol onclick di HTML
function copyAddress() {
    const address = document.getElementById('venue-address').innerText.trim();
    const mapsUrl = document.getElementById('maps-direct-link').href;
    navigator.clipboard.writeText(`${address}\nGoogle Maps: ${mapsUrl}`).then(() => {
        const btn = document.getElementById('btn-copy-address');
        btn.textContent = 'Alamat Tersalin ✓';
        setTimeout(() => { btn.textContent = 'Salin Alamat Lengkap'; }, 2500);
    });
}

function shareLocationToFamily() {
    const address = document.getElementById('venue-address').innerText.trim();
    const mapsUrl = document.getElementById('maps-direct-link').href;
    const message = `Lokasi Acara Walimatul Khitan ${EVENT_CONFIG.childNickname} (${EVENT_CONFIG.venueName}):\n${address}\n\nPetunjuk Arah Google Maps:\n${mapsUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
}

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (m) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}

// 7. INISIALISASI PETA INTERAKTIF 1 JARI (OPENSTREETMAP TANPA API KEY)
function initVenueMap() {
    const mapEl = document.getElementById('venue-map');
    if (!mapEl || typeof L === 'undefined') return;

    const coords = [EVENT_CONFIG.venueLat, EVENT_CONFIG.venueLng];

    const map = L.map('venue-map', {
        center: coords,
        zoom: 17,
        dragging: true,
        touchZoom: true,
        scrollWheelZoom: false,
        zoomControl: false,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap',
        maxZoom: 19,
    }).addTo(map);

    const customIcon = L.divIcon({
        className: 'custom-venue-pin',
        html: '<div class="venue-pin-dot"></div>',
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -34],
    });

    const marker = L.marker(coords, { icon: customIcon }).addTo(map);
    marker.bindPopup(`
        <div style="text-align:center; padding: 2px 4px; max-width: 205px;">
            <strong style="color:#2C3E2D; font-size:12.5px; display:block;">${escapeHTML(EVENT_CONFIG.venueName)}</strong>
            <span style="font-size:11px; color:#6B7B61; display:block; margin-top:2px;">Gang Menur No. 31, Krikilan, Sariharjo</span>
            <a href="https://maps.app.goo.gl/Zdcgxoa6a27xyfh89" target="_blank" rel="noopener noreferrer"
               style="display:inline-block; margin-top:5px; font-size:11px; font-weight:600; color:#B4975A; text-decoration:underline;">
               Buka di Aplikasi Maps &rarr;
            </a>
        </div>
    `, {
        autoPan: true,
        autoPanPadding: [24, 24],
    }).openPopup();

    const recenterWithPopup = () => {
        map.invalidateSize();
        map.setView(coords, 17, { animate: false });
        map.panBy([0, -38], { animate: false });
    };

    setTimeout(recenterWithPopup, 400);
    const openBtn = document.getElementById('open-invitation-btn');
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            setTimeout(recenterWithPopup, 1300);
        });
    }
}