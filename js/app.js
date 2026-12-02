/* ==========================================================================
   RouteNotes // Uygulama Kontrolcüsü (Türkiye + Dünya Asfalt Atlası)
   Modüler veri, güvenli localStorage, XSS koruması, dinamik telemetri SVG
   ========================================================================== */

(function () {
    'use strict';

    const DATA = window.ROUTENOTES_DATA || {};
    const DEFAULT_IMAGES = DATA.DEFAULT_IMAGES || {};
    const personalRoutes = Array.isArray(DATA.personalRoutes) ? DATA.personalRoutes : [];
    const turkeyCommunityRoutes = Array.isArray(DATA.turkeyCommunityRoutes) ? DATA.turkeyCommunityRoutes : [];
    const worldRoutes = Array.isArray(DATA.worldRoutes) ? DATA.worldRoutes : [];
    const timelineData = Object.assign({}, DATA.timelineData || {});

    // Depolama Anahtarları (Yalnızca kullanıcı verileri saklanır — yerleşik rotalar asla kopyalanmaz)
    const USER_ROUTES_KEY = 'routenotes_user_routes_v3';
    const LEGACY_KEYS = ['routenotes_community_routes_v2_tr_all', 'routenotes_community_routes_v1'];
    const LIKES_KEY = 'routenotes_likes_v2';
    const LEGACY_LIKES_KEY = 'routenotes_likes_v1';
    const BOOKMARKS_KEY = 'routenotes_bookmarks_v1';

    // Uygulama Durumu (State)
    let activeScope = 'all'; // all | world | turkey | personal | community | saved
    let activeCategory = 'all';
    let activeSort = 'featured'; // featured | score | distance-asc | distance-desc | elevation-desc | likes
    let searchQuery = '';
    let uploadedBase64Image = '';
    let activeTimelineRouteKey = 'world-tl-stelvio';
    let activeStopIndex = 2; // Stelvio zirve durağı (2.758 m)
    let currentDetailRouteId = null;
    let featuredHeroIndex = 0;
    let lastFocusedElement = null;

    // Güvenlik Yardımcıları (XSS & URL Protokol Koruması)
    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function safeExternalUrl(url) {
        if (!url || typeof url !== 'string') return '';
        const trimmed = url.trim();
        if (/^https?:\/\//i.test(trimmed)) return trimmed;
        return '';
    }

    function safeImageSrc(src) {
        if (!src || typeof src !== 'string') return DEFAULT_IMAGES.sakar || 'assets/images/sakar.jpg';
        const trimmed = src.trim();
        if (/^(assets\/|https?:\/\/|data:image\/(jpeg|jpg|png|webp);base64,)/i.test(trimmed)) {
            return trimmed;
        }
        return DEFAULT_IMAGES.sakar || 'assets/images/sakar.jpg';
    }

    function normalizeTr(str) {
        return String(str || '').toLocaleLowerCase('tr-TR').trim();
    }

    function parseNumericKm(route) {
        if (typeof route.distanceKm === 'number' && !Number.isNaN(route.distanceKm)) return route.distanceKm;
        const m = String(route.distance || '').replace(/\./g, '').match(/\d+/);
        return m ? parseInt(m[0], 10) : 0;
    }

    function parseNumericElevation(route) {
        if (typeof route.elevationM === 'number' && !Number.isNaN(route.elevationM)) return route.elevationM;
        const m = String(route.elevation || '').replace(/\./g, '').match(/\d+/);
        return m ? parseInt(m[0], 10) : 0;
    }

    function parseNumericScore(route) {
        if (typeof route.scoreNum === 'number' && !Number.isNaN(route.scoreNum)) return route.scoreNum;
        const m = String(route.score || '').match(/\d+(\.\d+)?/);
        return m ? parseFloat(m[0]) : 9.0;
    }

    // Güvenli LocalStorage Yardımcıları (Eski v1/v2 kullanıcı rotalarını da taşır)
    function loadUserRoutes() {
        try {
            const raw = localStorage.getItem(USER_ROUTES_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed.filter(r => r && String(r.id).startsWith('user-'));
            }
            // Eski sürümden yalnızca kullanıcı eklediği (user-*) rotaları kurtar
            const migrated = [];
            const seen = new Set();
            LEGACY_KEYS.forEach(key => {
                try {
                    const legacyRaw = localStorage.getItem(key);
                    if (!legacyRaw) return;
                    const parsed = JSON.parse(legacyRaw);
                    if (Array.isArray(parsed)) {
                        parsed.forEach(item => {
                            if (item && String(item.id).startsWith('user-') && !seen.has(item.id)) {
                                seen.add(item.id);
                                migrated.push(Object.assign({
                                    scope: item.scope || 'turkey',
                                    country: item.country || 'Türkiye',
                                    continent: item.continent || 'Türkiye',
                                    elevation: item.elevation || '1.000 m',
                                    bestSeason: item.bestSeason || 'Nisan – Ekim',
                                    difficulty: item.difficulty || 'Orta'
                                }, item));
                            }
                        });
                    }
                } catch (_err) { /* bozuk eski veriyi atla */ }
            });
            if (migrated.length > 0) {
                localStorage.setItem(USER_ROUTES_KEY, JSON.stringify(migrated));
            }
            return migrated;
        } catch (_e) {
            return [];
        }
    }

    function saveUserRoutes(routes) {
        try {
            localStorage.setItem(USER_ROUTES_KEY, JSON.stringify(routes));
            return true;
        } catch (_e) {
            showToast('Depolama Uyarısı', 'Tarayıcı hafızası dolu. Daha küçük bir fotoğraf deneyebilirsiniz.', 'warning');
            return false;
        }
    }

    function loadMapState(key, fallbackKey) {
        try {
            const raw = localStorage.getItem(key) || (fallbackKey ? localStorage.getItem(fallbackKey) : null);
            const parsed = raw ? JSON.parse(raw) : {};
            return parsed && typeof parsed === 'object' ? parsed : {};
        } catch (_e) {
            return {};
        }
    }

    function saveMapState(key, obj) {
        try {
            localStorage.setItem(key, JSON.stringify(obj));
        } catch (_e) { /* sessiz geç */ }
    }

    let userRoutes = loadUserRoutes();
    let likedRoutes = loadMapState(LIKES_KEY, LEGACY_LIKES_KEY);
    let bookmarkedRoutes = loadMapState(BOOKMARKS_KEY, null);

    // Tüm Rotaları Birleştir (Tek Doğruluk Kaynağı)
    function getAllRoutes() {
        return [...userRoutes, ...worldRoutes, ...personalRoutes, ...turkeyCommunityRoutes];
    }

    function getLikeCount(route) {
        const base = typeof route.baseLikes === 'number'
            ? route.baseLikes
            : (route.ownerType === 'world' ? 140 : route.ownerType === 'personal' ? 52 : 28);
        return base + (likedRoutes[route.id] ? 1 : 0);
    }

    // Hero Öne Çıkan Efsane Rotalar Döngüsü
    const heroFeaturedIds = [
        'world-stelvio',
        'world-transfagarasan',
        'personal-4',
        'world-pch',
        'world-trollstigen',
        'personal-1'
    ];

    function renderHeroFeaturedCard() {
        const all = getAllRoutes();
        const featuredList = heroFeaturedIds
            .map(id => all.find(r => r.id === id))
            .filter(Boolean);
        if (!featuredList.length) return;

        const route = featuredList[featuredHeroIndex % featuredList.length];
        const imgEl = document.getElementById('heroFeaturedImg');
        const tagEl = document.getElementById('heroFeaturedTag');
        const countryEl = document.getElementById('heroFeaturedCountry');
        const titleEl = document.getElementById('heroFeaturedTitle');
        const locEl = document.getElementById('heroFeaturedLocation');
        const distEl = document.getElementById('heroFeaturedDistance');
        const elevEl = document.getElementById('heroFeaturedElevation');
        const scoreEl = document.getElementById('heroFeaturedScore');
        const detailBtn = document.getElementById('heroFeaturedDetailBtn');
        const mapBtn = document.getElementById('heroFeaturedMapBtn');
        const counterEl = document.getElementById('heroFeaturedCounter');

        if (imgEl) {
            imgEl.src = safeImageSrc(route.image);
            imgEl.alt = route.title;
        }
        if (tagEl) tagEl.textContent = route.scope === 'world' ? 'DÜNYA EFSANESİ' : 'TÜRKİYE EFSANESİ';
        if (countryEl) countryEl.textContent = route.country || 'Türkiye';
        if (titleEl) titleEl.textContent = route.title;
        if (locEl) locEl.textContent = route.location || route.region;
        if (distEl) distEl.textContent = route.distance;
        if (elevEl) elevEl.textContent = route.elevation || '—';
        if (scoreEl) scoreEl.textContent = route.score;
        if (detailBtn) detailBtn.setAttribute('data-detail-id', route.id);
        if (mapBtn) mapBtn.setAttribute('data-focus-route-id', route.id);
        if (counterEl) counterEl.textContent = `${String((featuredHeroIndex % featuredList.length) + 1).padStart(2, '0')} / ${String(featuredList.length).padStart(2, '0')}`;
    }

    // Dinamik Timeline & Telemetri Üretici (Tüm 42+ Rota İçin!)
    function ensureTimelineForRoute(route) {
        if (route.timelineKey && timelineData[route.timelineKey]) {
            return route.timelineKey;
        }
        const dynamicKey = 'dyn-' + route.id;
        if (timelineData[dynamicKey]) {
            return dynamicKey;
        }

        const parts = String(route.location || route.title)
            .split(/→|–|-/)
            .map(s => s.trim())
            .filter(Boolean);
        const startPt = parts[0] || route.title;
        const midPt1 = parts[1] || route.region || 'Geçit Etabı';
        const midPt2 = parts[2] || 'Panoramik Seyir Noktası';
        const endPt = parts[parts.length - 1] || route.title;
        const cleanQuery = String(route.mapQuery || route.location || route.title).replace(/\+/g, ' ');
        const elevVal = parseNumericElevation(route);
        const peakY = elevVal >= 2500 ? 45 : elevVal >= 1500 ? 72 : elevVal >= 800 ? 102 : 132;

        timelineData[dynamicKey] = {
            routeTitle: `${route.title}${route.country && route.country !== 'Türkiye' ? ' — ' + route.country : ''}`,
            subtitle: `${route.region || route.category} (${route.distance})`,
            statsBadge: `4 Durak • ${route.duration}`,
            fuel: route.fuel || '~6.2L / 100km',
            score: route.score || '9.3 / 10',
            recommendedTime: route.bestSeason ? route.bestSeason.split('&')[0].trim() : '07:30 Sabah',
            tactical: {
                maxElevation: route.elevation || '1.000 m',
                curveDensity: route.difficulty || 'Orta – Virajlı',
                gearNote: elevVal > 1800 ? '2. & 3. Vites Yüksek Tork' : '3. & 4. Vites Akıcı',
                surfaceGrip: route.surface || 'Kuru Sıcak Asfalt',
                profileY: [178, Math.min(160, peakY + 42), peakY, 152]
            },
            stops: [
                {
                    time: '07:30',
                    shortLabel: startPt.slice(0, 16),
                    title: `${startPt} — Çıkış & Kokpit Kontrolü`,
                    detail: `${route.distance} uzunluğundaki ${route.title} etabı için lastik basıncı, yakıt ve çevrimdışı harita kontrolü yapılarak yola çıkıldı.`,
                    coords: `${startPt} (${route.coords || 'GPS Aktif'})`,
                    mapQuery: cleanQuery
                },
                {
                    time: '09:15',
                    shortLabel: midPt1.slice(0, 16),
                    title: `${midPt1} — Viraj & İrtifa Geçişi`,
                    detail: route.description,
                    coords: `${midPt1} • ${route.coords || ''}`,
                    mapQuery: cleanQuery
                },
                {
                    time: '11:00',
                    shortLabel: midPt2.slice(0, 16),
                    title: `${midPt2} — Seyir & Fren Soğutma Molası`,
                    detail: route.tips || 'Seyir ceplerinde güvenli duruş, fren soğutma ve manzara fotoğraflama molası.',
                    coords: `${midPt2} (${route.country || route.region})`,
                    mapQuery: cleanQuery
                },
                {
                    time: '13:00',
                    shortLabel: endPt.slice(0, 16),
                    title: `${endPt} — Etap Finali & Telemetri Kaydı`,
                    detail: `Toplam ${route.distance} mesafe ${route.duration} sürede tamamlandı. Ortalama tüketim: ${route.fuel}, Asfalt Puanı: ${route.score}.`,
                    coords: `${endPt} (${route.coords || ''})`,
                    mapQuery: cleanQuery
                }
            ]
        };
        return dynamicKey;
    }

    // Dinamik Filtreleme & Sıralama
    function matchesFilters(route) {
        if (activeScope === 'world' && route.scope !== 'world') return false;
        if (activeScope === 'turkey' && route.scope !== 'turkey') return false;
        if (activeScope === 'personal' && route.ownerType !== 'personal') return false;
        if (activeScope === 'community' && route.ownerType !== 'community') return false;
        if (activeScope === 'saved' && !bookmarkedRoutes[route.id]) return false;

        if (activeCategory !== 'all' && route.category !== activeCategory) return false;

        if (searchQuery.trim() !== '') {
            const q = normalizeTr(searchQuery);
            const haystack = normalizeTr([
                route.title,
                route.country,
                route.continent,
                route.description,
                route.category,
                route.region,
                route.location,
                route.coords,
                route.distance,
                route.elevation,
                route.bestSeason,
                route.driver,
                route.tips
            ].join(' '));
            if (!haystack.includes(q)) return false;
        }
        return true;
    }

    function sortRoutes(routes) {
        const list = [...routes];
        if (activeSort === 'score') {
            list.sort((a, b) => parseNumericScore(b) - parseNumericScore(a));
        } else if (activeSort === 'distance-asc') {
            list.sort((a, b) => parseNumericKm(a) - parseNumericKm(b));
        } else if (activeSort === 'distance-desc') {
            list.sort((a, b) => parseNumericKm(b) - parseNumericKm(a));
        } else if (activeSort === 'elevation-desc') {
            list.sort((a, b) => parseNumericElevation(b) - parseNumericElevation(a));
        } else if (activeSort === 'likes') {
            list.sort((a, b) => getLikeCount(b) - getLikeCount(a));
        }
        return list;
    }

    // Kategori Filtre Butonlarını Aktif Kapsama Göre Güncelle
    function renderCategoryPills() {
        const container = document.getElementById('filterButtonsContainer');
        if (!container) return;

        const all = getAllRoutes();
        const scopeFiltered = all.filter(r => {
            if (activeScope === 'world') return r.scope === 'world';
            if (activeScope === 'turkey') return r.scope === 'turkey';
            if (activeScope === 'personal') return r.ownerType === 'personal';
            if (activeScope === 'community') return r.ownerType === 'community';
            if (activeScope === 'saved') return !!bookmarkedRoutes[r.id];
            return true;
        });

        const categoryCounts = new Map();
        scopeFiltered.forEach(r => {
            categoryCounts.set(r.category, (categoryCounts.get(r.category) || 0) + 1);
        });

        // Eğer aktif kategori artık kapsamda yoksa 'all' yap
        if (activeCategory !== 'all' && !categoryCounts.has(activeCategory)) {
            activeCategory = 'all';
        }

        const orderedCats = [
            'Avrupa & Alpler',
            'Amerika Kıtası',
            'Asya, Afrika & Okyanusya',
            'Ege Hattı',
            'Akdeniz & D400',
            'Karadeniz & Yayla',
            'Doğu & Geçitler',
            'Kanyon & Bozkır',
            'Geniş Asfalt',
            'Marmara & Trakya'
        ].filter(c => categoryCounts.has(c));

        // Kullanıcının özel kategorisi varsa sona ekle
        categoryCounts.forEach((_count, cat) => {
            if (!orderedCats.includes(cat)) orderedCats.push(cat);
        });

        const pillsHtml = [
            `<button type="button" data-category="all" aria-pressed="${activeCategory === 'all'}" class="filter-btn ${activeCategory === 'all' ? 'active' : ''} whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-mono">
                Tümü <span class="opacity-70 ml-1">${scopeFiltered.length}</span>
            </button>`,
            ...orderedCats.map(cat => `
                <button type="button" data-category="${escapeHtml(cat)}" aria-pressed="${activeCategory === cat}" class="filter-btn ${activeCategory === cat ? 'active' : ''} whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-mono">
                    ${escapeHtml(cat)} <span class="opacity-70 ml-1">${categoryCounts.get(cat)}</span>
                </button>
            `)
        ].join('');

        container.innerHTML = pillsHtml;
    }

    // Editoryal, Temiz ve Yüksek İşçilikli Rota Kartı Üretici
    function createRouteCardHtml(route) {
        const isWorld = route.scope === 'world';
        const isPersonal = route.ownerType === 'personal';
        const isUserAdded = String(route.id).startsWith('user-');
        const isLiked = !!likedRoutes[route.id];
        const isBookmarked = !!bookmarkedRoutes[route.id];
        const likeCount = getLikeCount(route);

        let originBadge = '';
        if (isWorld) {
            originBadge = `<span class="px-2.5 py-1 rounded-md bg-[#F5A524] text-[#07090D] text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                <i class="fa-solid fa-earth-europe"></i>${escapeHtml(route.country || 'Dünya')}
            </span>`;
        } else if (isPersonal) {
            originBadge = `<span class="px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-mono font-semibold uppercase tracking-wider backdrop-blur-md flex items-center gap-1">
                <i class="fa-solid fa-circle-check text-emerald-400"></i>Bizzat Sürüldü
            </span>`;
        } else if (isUserAdded) {
            originBadge = `<span class="px-2.5 py-1 rounded-md bg-[#F05A28]/25 border border-[#F05A28]/50 text-[#FFB095] text-[10px] font-mono font-semibold uppercase tracking-wider backdrop-blur-md flex items-center gap-1">
                <i class="fa-solid fa-user-pen"></i>Senin Rotan
            </span>`;
        } else {
            originBadge = `<span class="px-2.5 py-1 rounded-md bg-[#07090D]/80 border border-white/15 text-[#B4BDCB] text-[10px] font-mono font-semibold uppercase tracking-wider backdrop-blur-md">
                Türkiye Atlası
            </span>`;
        }

        const deleteBtnHtml = isUserAdded
            ? `<button type="button" data-delete-id="${escapeHtml(route.id)}" aria-label="Rotayı sil" title="Bu Rotayı Sil" class="delete-route-btn w-8 h-8 rounded-lg bg-[#07090D]/85 hover:bg-red-600 text-gray-300 hover:text-white border border-white/15 flex items-center justify-center text-xs transition-colors">
                <i class="fa-solid fa-trash-can"></i>
            </button>`
            : '';

        return `
        <article class="route-card rounded-2xl overflow-hidden flex flex-col justify-between group" data-route-id="${escapeHtml(route.id)}">
            <div>
                <!-- 16:10 Kapak Görseli -->
                <div class="relative aspect-[16/10] overflow-hidden bg-[#07090D]">
                    <img
                        src="${escapeHtml(safeImageSrc(route.image))}"
                        alt="${escapeHtml(route.title)}"
                        loading="lazy"
                        decoding="async"
                        onerror="this.onerror=null;this.src='assets/images/sakar.jpg';"
                        class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    >
                    <div class="absolute inset-0 bg-gradient-to-t from-[#0E1219] via-[#0E1219]/20 to-black/25"></div>

                    <!-- Üst Şerit: Ülke/Kaynak Rozeti & Favori/Silme -->
                    <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <div class="flex items-center gap-1.5 min-w-0">
                            ${originBadge}
                            <span class="px-2.5 py-1 rounded-md bg-[#07090D]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#F5A524] truncate">
                                ${escapeHtml(route.category)}
                            </span>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button type="button" data-bookmark-id="${escapeHtml(route.id)}" aria-pressed="${isBookmarked}" aria-label="Sürülecekler listesine ekle" title="${isBookmarked ? 'Favorilerden Çıkar' : 'Sürülecekler Listeme Ekle'}" class="bookmark-route-btn w-8 h-8 rounded-lg backdrop-blur-md border flex items-center justify-center text-xs transition-all ${isBookmarked ? 'bg-[#F5A524] text-[#07090D] border-[#F5A524]' : 'bg-[#07090D]/80 text-gray-300 hover:text-[#F5A524] border-white/15'}">
                                <i class="fa-${isBookmarked ? 'solid' : 'regular'} fa-bookmark"></i>
                            </button>
                            ${deleteBtnHtml}
                        </div>
                    </div>

                    <!-- Alt Sol & Sağ: Sezon & Asfalt Puanı -->
                    <div class="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span class="text-[11px] font-mono text-[#D5DCE6] bg-[#07090D]/80 backdrop-blur-sm px-2 py-0.5 rounded border border-white/10 truncate">
                            <i class="fa-regular fa-calendar text-[#F5A524] mr-1"></i>${escapeHtml(route.bestSeason || 'İlkbahar – Sonbahar')}
                        </span>
                        <span class="px-2 py-0.5 rounded bg-[#07090D]/90 border border-[#F5A524]/45 font-mono text-xs font-bold text-[#F5A524] tabular-nums shrink-0">
                            <i class="fa-solid fa-star text-[10px] mr-1"></i>${escapeHtml(route.score)}
                        </span>
                    </div>
                </div>

                <!-- Kart Gövdesi (Sade & Taranabilir Hiyerarşi) -->
                <div class="p-5">
                    <h3 class="font-display font-bold text-base sm:text-[17px] text-[#F5F7FA] leading-snug mb-1.5 group-hover:text-[#F5A524] transition-colors">
                        ${escapeHtml(route.title)}
                    </h3>

                    <p class="text-xs text-[#7F8A9C] font-mono truncate mb-4" title="${escapeHtml(route.location || route.region)}">
                        <i class="fa-solid fa-location-dot text-[#F05A28] mr-1.5"></i>${escapeHtml(route.location || route.region)}
                    </p>

                    <!-- 3 Sütunlu Sade Telemetri Şeridi -->
                    <div class="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-[#07090D]/80 border border-white/[0.06] mb-4 tabular-nums">
                        <div>
                            <span class="text-[10px] font-mono uppercase text-[#7F8A9C] block">Mesafe</span>
                            <span class="font-mono font-bold text-xs text-white">${escapeHtml(route.distance)}</span>
                        </div>
                        <div class="border-x border-white/[0.07] px-2">
                            <span class="text-[10px] font-mono uppercase text-[#7F8A9C] block">Süre</span>
                            <span class="font-mono font-bold text-xs text-[#F5A524]">${escapeHtml(route.duration)}</span>
                        </div>
                        <div class="pl-1">
                            <span class="text-[10px] font-mono uppercase text-[#7F8A9C] block">Zirve</span>
                            <span class="font-mono font-bold text-xs text-emerald-400">${escapeHtml(route.elevation || '—')}</span>
                        </div>
                    </div>

                    <p class="text-xs sm:text-[13px] text-[#B4BDCB] leading-relaxed line-clamp-3">
                        ${escapeHtml(route.description)}
                    </p>
                </div>
            </div>

            <!-- Kart Alt Aksiyon Çubuğu -->
            <div class="px-5 py-3 bg-[#07090D]/70 border-t border-white/[0.07] flex items-center justify-between gap-2">
                <button type="button" data-like-id="${escapeHtml(route.id)}" aria-pressed="${isLiked}" class="like-route-btn px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-all flex items-center gap-1.5 tabular-nums ${isLiked ? 'bg-[#F05A28]/15 text-[#FF7445] border-[#F05A28]/45' : 'bg-[#151B24] hover:bg-[#1C2430] text-[#B4BDCB] border-white/10'}">
                    <i class="fa-solid fa-fire-flame-curved"></i>
                    <span>${likeCount}</span>
                </button>

                <div class="flex items-center gap-1.5">
                    <button type="button" data-focus-route-id="${escapeHtml(route.id)}" class="focus-timeline-btn px-3 py-1.5 rounded-lg bg-[#151B24] hover:bg-[#1C2430] text-xs font-mono text-[#F5A524] border border-white/10 transition-colors" title="Seyir Günlüğü ve Haritada Aç">
                        <i class="fa-solid fa-map-location-dot mr-1"></i>Harita
                    </button>
                    <button type="button" data-detail-id="${escapeHtml(route.id)}" class="open-detail-btn px-3 py-1.5 rounded-lg bg-[#F5A524]/15 hover:bg-[#F5A524] text-[#F5A524] hover:text-[#07090D] border border-[#F5A524]/35 font-display font-bold text-xs transition-all">
                        Detay <i class="fa-solid fa-arrow-right ml-1 text-[10px]"></i>
                    </button>
                </div>
            </div>
        </article>`;
    }

    // Hızlı Atlas Karşılaştırma Tablosu
    function renderAtlasTable(routes) {
        const tbody = document.getElementById('atlasTableBody');
        const countEl = document.getElementById('atlasTableCount');
        if (countEl) countEl.textContent = `${routes.length} Rota`;
        if (!tbody) return;

        if (!routes.length) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="py-8 px-4 text-center text-xs font-mono text-[#7F8A9C]">
                        Seçili filtre veya arama kriteriyle eşleşen rota bulunamadı.
                    </td>
                </tr>`;
            return;
        }

        tbody.innerHTML = routes.map((r, i) => {
            const safeSrc = safeExternalUrl(r.sourceUrl);
            const scopeTag = r.scope === 'world'
                ? `<span class="px-2 py-0.5 rounded bg-[#F5A524]/15 text-[#F5A524] border border-[#F5A524]/30 font-mono text-[10px] font-bold">${escapeHtml(r.country)}</span>`
                : `<span class="px-2 py-0.5 rounded bg-white/5 text-[#B4BDCB] border border-white/10 font-mono text-[10px]">Türkiye</span>`;

            return `
            <tr class="hover:bg-white/[0.03] transition-colors">
                <td class="py-3 px-4 font-mono text-xs text-[#F5A524] font-bold tabular-nums">${String(i + 1).padStart(2, '0')}</td>
                <td class="py-3 px-4 font-display font-semibold text-white">
                    <div class="flex items-center gap-2 flex-wrap">
                        <span>${escapeHtml(r.title)}</span>
                        ${safeSrc ? `<a href="${escapeHtml(safeSrc)}" target="_blank" rel="noopener noreferrer" class="text-[10px] font-mono text-[#F5A524] hover:underline">[Kaynak]</a>` : ''}
                    </div>
                </td>
                <td class="py-3 px-4 whitespace-nowrap">${scopeTag}</td>
                <td class="py-3 px-4 whitespace-nowrap">
                    <span class="px-2 py-0.5 rounded bg-[#07090D] border border-white/10 font-mono text-[11px] text-[#B4BDCB]">${escapeHtml(r.category)}</span>
                </td>
                <td class="py-3 px-4 font-mono font-bold text-white whitespace-nowrap tabular-nums">${escapeHtml(r.distance)}</td>
                <td class="py-3 px-4 font-mono text-emerald-400 whitespace-nowrap tabular-nums">${escapeHtml(r.elevation || '—')}</td>
                <td class="py-3 px-4 font-mono font-bold text-[#F5A524] whitespace-nowrap tabular-nums">${escapeHtml(r.score)}</td>
                <td class="py-3 px-4 text-right whitespace-nowrap">
                    <button type="button" data-focus-route-id="${escapeHtml(r.id)}" class="focus-timeline-btn px-2.5 py-1 rounded-lg bg-[#151B24] hover:bg-[#F5A524] text-[#F5A524] hover:text-[#07090D] font-mono text-[11px] font-semibold border border-white/10 transition-colors mr-1">
                        <i class="fa-solid fa-location-crosshairs mr-1"></i>Harita
                    </button>
                    <button type="button" data-detail-id="${escapeHtml(r.id)}" class="open-detail-btn px-2.5 py-1 rounded-lg bg-[#07090D] hover:bg-[#1C2430] text-[#B4BDCB] border border-white/10 font-mono text-[11px] transition-colors">
                        Detay
                    </button>
                </td>
            </tr>`;
        }).join('');
    }

    // Dinamik Sayaçlar & Katalog Render
    function renderAllRoutes() {
        const allRoutes = getAllRoutes();
        const uniqueCountries = new Set(allRoutes.map(r => r.country || 'Türkiye'));
        const savedCount = Object.values(bookmarkedRoutes).filter(Boolean).length;

        // Dinamik Üst & Profil Sayaçları
        const headerCounter = document.getElementById('headerStorageCounter');
        if (headerCounter) {
            headerCounter.innerHTML = `<i class="fa-solid fa-earth-americas text-[#F5A524] mr-1.5"></i>Atlas: ${allRoutes.length} Rota &bull; ${uniqueCountries.size} Ülke`;
        }
        const heroTotalRoutes = document.getElementById('heroTotalRoutesStat');
        const heroWorldCount = document.getElementById('heroWorldRoutesStat');
        const heroCountryCount = document.getElementById('heroCountryCountStat');
        const profileAtlasStat = document.getElementById('profileAtlasStat');
        const savedCountBadge = document.getElementById('savedScopeCount');

        if (heroTotalRoutes) heroTotalRoutes.textContent = String(allRoutes.length);
        if (heroWorldCount) heroWorldCount.textContent = String(worldRoutes.length);
        if (heroCountryCount) heroCountryCount.textContent = String(uniqueCountries.size);
        if (profileAtlasStat) profileAtlasStat.textContent = `${uniqueCountries.size} Ülke // ${allRoutes.length} Rota`;
        if (savedCountBadge) savedCountBadge.textContent = String(savedCount);

        renderCategoryPills();

        // Ana Katalog Grid (Tekil, tekrarsız, filtrelenmiş ve sıralanmış)
        const matchingRoutes = sortRoutes(allRoutes.filter(matchesFilters));
        const catalogGrid = document.getElementById('routesCatalogGrid');
        const catalogEmpty = document.getElementById('catalogEmptyState');

        if (catalogGrid) {
            catalogGrid.innerHTML = matchingRoutes.map(r => createRouteCardHtml(r)).join('');
        }
        if (catalogEmpty) {
            catalogEmpty.classList.toggle('hidden', matchingRoutes.length > 0);
        }

        // Topluluk & Kullanıcı Paylaşımları Bölümü (Kullanıcı ekledikleri + Türkiye Topluluk)
        const communityPool = [...userRoutes, ...turkeyCommunityRoutes.slice(0, 6)];
        const communityGrid = document.getElementById('communityRoutesGrid');
        const communityCountBadge = document.getElementById('communityCountBadge');
        if (communityGrid) {
            communityGrid.innerHTML = communityPool.map(r => createRouteCardHtml(r)).join('');
        }
        if (communityCountBadge) {
            communityCountBadge.textContent = `${userRoutes.length} Kullanıcı + ${turkeyCommunityRoutes.length} Keşif`;
        }

        // Atlas Tablosu
        renderAtlasTable(matchingRoutes);

        // Filtre Durum Çubuğu
        const visibleBadge = document.getElementById('visibleRouteCountBadge');
        if (visibleBadge) {
            visibleBadge.textContent = `${matchingRoutes.length} / ${allRoutes.length} Rota`;
        }

        const scopeLabels = {
            all: 'Türkiye & Dünya Tüm Rotalar',
            world: 'Dünya Efsaneleri',
            turkey: 'Türkiye Rotaları',
            personal: 'Şahsi Sürüş Kayıtlarım',
            community: 'Topluluk & Kullanıcı Keşifleri',
            saved: 'Sürülecekler Listem (Favoriler)'
        };
        const statusEl = document.getElementById('activeFilterStatusText');
        if (statusEl) {
            const catText = activeCategory !== 'all' ? ` &bull; ${escapeHtml(activeCategory)}` : '';
            const searchText = searchQuery.trim() ? ` &bull; Arama: "${escapeHtml(searchQuery.trim())}"` : '';
            statusEl.innerHTML = `Gösterilen: <strong class="text-white">${escapeHtml(scopeLabels[activeScope] || 'Tümü')}</strong>${catText}${searchText}`;
        }

        const resetBtn = document.getElementById('resetFiltersBtn');
        if (resetBtn) {
            const hasActive = activeScope !== 'all' || activeCategory !== 'all' || searchQuery.trim() !== '' || activeSort !== 'featured';
            resetBtn.classList.toggle('hidden', !hasActive);
        }
    }

    // Dinamik Taktik SVG & Yükseklik Eğrisi Üretici
    function renderTacticalSvg(data) {
        const svg = document.getElementById('tacticalElevationSvg');
        if (!svg || !data || !data.stops) return;

        const tactical = data.tactical || {
            maxElevation: '1.180 m',
            curveDensity: 'Yüksek',
            gearNote: '2. & 3. Vites',
            surfaceGrip: 'Kuru Asfalt',
            profileY: [175, 95, 130, 170]
        };

        const xs = [65, 255, 455, 635];
        const ys = tactical.profileY && tactical.profileY.length === 4 ? tactical.profileY : [175, 100, 125, 165];

        // Yumuşak kübik Bezier yolu + alan dolgusu
        const pathD = [
            `M ${xs[0]} ${ys[0]}`,
            `C ${xs[0] + 75} ${ys[0]}, ${xs[1] - 75} ${ys[1]}, ${xs[1]} ${ys[1]}`,
            `C ${xs[1] + 75} ${ys[1]}, ${xs[2] - 75} ${ys[2]}, ${xs[2]} ${ys[2]}`,
            `C ${xs[2] + 75} ${ys[2]}, ${xs[3] - 75} ${ys[3]}, ${xs[3]} ${ys[3]}`
        ].join(' ');
        const areaD = `${pathD} L ${xs[3]} 215 L ${xs[0]} 215 Z`;

        const stopsMarkup = data.stops.slice(0, 4).map((stop, idx) => {
            const cx = xs[idx];
            const cy = ys[idx];
            const isActive = idx === activeStopIndex;
            const labelY = cy < 85 ? cy - 22 : cy + 28;
            const labelText = escapeHtml(`${stop.time} ${stop.shortLabel || ''}`.trim());

            return `
            <g class="cursor-pointer tactical-stop-pin" data-stop-index="${idx}" role="button" tabindex="0" aria-label="${escapeHtml(stop.title)}">
                ${isActive ? `<circle cx="${cx}" cy="${cy}" r="18" fill="rgba(245, 165, 36, 0.20)"/>` : ''}
                <circle cx="${cx}" cy="${cy}" r="${isActive ? 10 : 7}" fill="${isActive ? '#F05A28' : '#07090D'}" stroke="${isActive ? '#FFFFFF' : '#F5A524'}" stroke-width="3"/>
                <text x="${cx}" y="${labelY}" text-anchor="middle" fill="${isActive ? '#F5A524' : '#B4BDCB'}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="${isActive ? '700' : '500'}">${labelText}</text>
            </g>`;
        }).join('');

        svg.innerHTML = `
            <defs>
                <linearGradient id="routeStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#F5A524" />
                    <stop offset="55%" stop-color="#FBBF49" />
                    <stop offset="100%" stop-color="#F05A28" />
                </linearGradient>
                <linearGradient id="routeAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="rgba(245, 165, 36, 0.24)" />
                    <stop offset="100%" stop-color="rgba(245, 165, 36, 0.0)" />
                </linearGradient>
            </defs>
            <line x1="35" y1="45" x2="665" y2="45" stroke="rgba(255,255,255,0.07)" stroke-dasharray="4 4"/>
            <line x1="35" y1="125" x2="665" y2="125" stroke="rgba(255,255,255,0.07)" stroke-dasharray="4 4"/>
            <line x1="35" y1="205" x2="665" y2="205" stroke="rgba(255,255,255,0.07)" stroke-dasharray="4 4"/>
            <path d="${areaD}" fill="url(#routeAreaGrad)"/>
            <path d="${pathD}" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="12" stroke-linecap="round"/>
            <path d="${pathD}" fill="none" stroke="url(#routeStrokeGrad)" stroke-width="3.5" stroke-dasharray="10 6" stroke-linecap="round"/>
            ${stopsMarkup}
        `;

        // 4 Taktik Telemetri Kutusunu Dinamik Güncelle
        const elevEl = document.getElementById('tacticalMaxElevation');
        const curveEl = document.getElementById('tacticalCurveDensity');
        const gearEl = document.getElementById('tacticalGearNote');
        const gripEl = document.getElementById('tacticalSurfaceGrip');
        if (elevEl) elevEl.textContent = tactical.maxElevation;
        if (curveEl) curveEl.textContent = tactical.curveDensity;
        if (gearEl) gearEl.textContent = tactical.gearNote;
        if (gripEl) gripEl.textContent = tactical.surfaceGrip;
    }

    // Timeline & Harita Render Fonksiyonu
    function renderTimeline() {
        const data = timelineData[activeTimelineRouteKey] || timelineData['world-tl-stelvio'] || timelineData['route-1'];
        if (!data) return;

        document.getElementById('timelineActiveRouteTitle').textContent = data.routeTitle;
        document.getElementById('timelinePanelSubtitle').textContent = data.subtitle;
        document.getElementById('timelineStatsBadge').textContent = data.statsBadge;
        document.getElementById('timelineFuelStat').textContent = data.fuel;
        document.getElementById('timelineScoreStat').textContent = data.score;
        const recTimeEl = document.getElementById('timelineRecommendedTime');
        if (recTimeEl) recTimeEl.textContent = data.recommendedTime || '07:00 Sabah';

        const container = document.getElementById('timelineStopsContainer');
        container.innerHTML = data.stops.map((stop, idx) => {
            const isActive = idx === activeStopIndex;
            return `
            <button type="button" data-stop-index="${idx}" aria-pressed="${isActive}" class="timeline-stop-item w-full text-left relative cursor-pointer group p-4 rounded-xl border transition-all ${isActive ? 'bg-[#151B24] border-[#F5A524]' : 'bg-[#07090D]/80 border-white/[0.08] hover:border-white/25'}">
                <span class="absolute -left-[31px] top-5 w-4 h-4 rounded-full border-2 ${isActive ? 'bg-[#F5A524] border-white timeline-dot-active' : 'bg-[#07090D] border-[#F5A524]'}"></span>

                <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="px-2 py-0.5 rounded bg-[#07090D] border border-white/10 font-mono text-xs font-bold tabular-nums ${isActive ? 'text-[#F5A524]' : 'text-[#B4BDCB]'}">
                        <i class="fa-regular fa-clock mr-1"></i>${escapeHtml(stop.time)}
                    </span>
                    <span class="text-[11px] font-mono ${isActive ? 'text-[#FF7445] font-semibold' : 'text-[#7F8A9C]'}">
                        ${isActive ? '● AKTİF ODAK' : 'Odakla →'}
                    </span>
                </div>

                <h4 class="font-display font-bold text-sm text-white mt-1.5 mb-1">
                    ${escapeHtml(stop.title)}
                </h4>
                <p class="text-xs text-[#B4BDCB] leading-relaxed">
                    ${escapeHtml(stop.detail)}
                </p>
            </button>`;
        }).join('');

        const currentStop = data.stops[activeStopIndex] || data.stops[0];
        document.getElementById('mapActiveStopTitle').textContent = `${currentStop.time} — ${currentStop.title}`;
        document.getElementById('mapActiveStopCoords').textContent = currentStop.coords;
        document.getElementById('mapActiveStopDescription').textContent = currentStop.detail;

        // Düzeltilmiş Google Maps Sorgusu (+ işareti yerine temiz boşluk kodlaması)
        const cleanQuery = String(currentStop.mapQuery || currentStop.title).replace(/\+/g, ' ').trim();
        const iframe = document.getElementById('routeMapIframe');
        const newSrc = `https://maps.google.com/maps?q=${encodeURIComponent(cleanQuery)}&t=m&z=11&output=embed&iwloc=near`;
        if (iframe && iframe.getAttribute('data-current-query') !== cleanQuery) {
            iframe.setAttribute('data-current-query', cleanQuery);
            iframe.src = newSrc;
        }

        const externalMapBtn = document.getElementById('openExternalGoogleMapsBtn');
        if (externalMapBtn) {
            externalMapBtn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cleanQuery)}`;
        }

        renderTacticalSvg(data);
    }

    function updateTimelineRouteButtons() {
        document.querySelectorAll('.timeline-route-btn').forEach(btn => {
            const isSelected = btn.getAttribute('data-timeline-route') === activeTimelineRouteKey;
            btn.setAttribute('aria-pressed', String(isSelected));
            if (isSelected) {
                btn.className = 'timeline-route-btn px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-[#F5A524] text-[#07090D] transition-all whitespace-nowrap';
            } else {
                btn.className = 'timeline-route-btn px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#151B24] text-[#B4BDCB] hover:text-white border border-white/10 transition-all whitespace-nowrap';
            }
        });
    }

    // Toast Bildirim Sistemi
    let toastTimer = null;
    function showToast(title, message, tone) {
        const toast = document.getElementById('toastNotification');
        const iconEl = document.getElementById('toastIcon');
        if (!toast) return;
        document.getElementById('toastTitle').textContent = title;
        document.getElementById('toastMessage').textContent = message;

        if (iconEl) {
            iconEl.className = tone === 'warning'
                ? 'fa-solid fa-triangle-exclamation text-[#F05A28] text-lg'
                : 'fa-solid fa-circle-check text-[#F5A524] text-lg';
        }

        toast.classList.remove('hidden');
        toast.classList.add('flex');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.add('hidden');
            toast.classList.remove('flex');
        }, 3800);
    }

    // Modal Yönetimi (Scroll kilidi + Esc + Odak geri yükleme)
    const addRouteModal = document.getElementById('addRouteModal');
    const routeDetailModal = document.getElementById('routeDetailModal');

    function syncBodyScrollLock() {
        const anyOpen = !addRouteModal.classList.contains('hidden') || !routeDetailModal.classList.contains('hidden');
        document.body.style.overflow = anyOpen ? 'hidden' : '';
    }

    function openAddModal() {
        lastFocusedElement = document.activeElement;
        addRouteModal.classList.remove('hidden');
        addRouteModal.classList.add('flex');
        syncBodyScrollLock();
        const firstInput = document.getElementById('routeTitleInput');
        if (firstInput) setTimeout(() => firstInput.focus(), 40);
    }

    function closeAddModal() {
        addRouteModal.classList.add('hidden');
        addRouteModal.classList.remove('flex');
        syncBodyScrollLock();
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    function openDetailModal(routeId) {
        const found = getAllRoutes().find(r => r.id === routeId);
        if (!found) return;
        lastFocusedElement = document.activeElement;
        currentDetailRouteId = found.id;

        document.getElementById('detailModalImg').src = safeImageSrc(found.image);
        document.getElementById('detailModalImg').alt = found.title;
        document.getElementById('detailModalBadge').textContent = found.scope === 'world'
            ? `DÜNYA EFSANESİ // ${(found.country || '').toUpperCase()}`
            : (found.ownerType === 'personal' ? 'BİZZAT SÜRÜLDÜ // ŞAHSİ ROTA' : 'TÜRKİYE ATLASI // KEŞİF');
        document.getElementById('detailModalCategory').textContent = `${found.category} • ${found.region || found.country || 'Türkiye'}`;
        document.getElementById('detailModalTitle').textContent = found.title;
        document.getElementById('detailModalDistance').textContent = found.distance;
        document.getElementById('detailModalDuration').textContent = found.duration;
        document.getElementById('detailModalFuel').textContent = found.fuel || '—';
        document.getElementById('detailModalScore').textContent = found.score;
        document.getElementById('detailModalElevation').textContent = found.elevation || '—';
        document.getElementById('detailModalSeason').textContent = found.bestSeason || 'Nisan – Ekim';
        document.getElementById('detailModalDifficulty').textContent = found.difficulty || 'Orta';
        document.getElementById('detailModalLocation').textContent = found.location || found.title;
        document.getElementById('detailModalCoords').textContent = found.coords || 'GPS Aktif';
        document.getElementById('detailModalDescription').textContent = found.description;
        document.getElementById('detailModalTips').textContent = found.tips || 'Viraj girişlerinde motor kompresyonunu koruyun ve sabah erken saatleri tercih edin.';
        document.getElementById('detailModalAuthor').textContent = `Sürücü / Kaynak: ${found.driver}`;

        const copyCoordsBtn = document.getElementById('copyCoordsBtn');
        if (copyCoordsBtn) copyCoordsBtn.setAttribute('data-coords', found.coords || found.location || '');

        const srcWrapper = document.getElementById('detailModalSourceWrapper');
        const srcLink = document.getElementById('detailModalSourceLink');
        const srcName = document.getElementById('detailModalSourceName');
        const cleanUrl = safeExternalUrl(found.sourceUrl);
        if (cleanUrl && srcLink && srcName) {
            srcWrapper.classList.remove('hidden');
            srcLink.href = cleanUrl;
            srcName.textContent = found.sourceName || 'Doğrulanmış Web Kaynağı';
        } else if (srcWrapper) {
            srcWrapper.classList.add('hidden');
        }

        routeDetailModal.classList.remove('hidden');
        routeDetailModal.classList.add('flex');
        syncBodyScrollLock();
        const closeBtn = document.getElementById('closeDetailModalBtn');
        if (closeBtn) setTimeout(() => closeBtn.focus(), 40);
    }

    function closeDetailModal() {
        routeDetailModal.classList.add('hidden');
        routeDetailModal.classList.remove('flex');
        syncBodyScrollLock();
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    // Görsel Yükleme & Sıkıştırma (Dosya Doğrulama + Sürükle-Bırak)
    function handleImageFile(file) {
        if (!file) return;
        if (!/^image\/(jpeg|png|webp|gif)$/i.test(file.type)) {
            showToast('Geçersiz Dosya', 'Yalnızca JPG, PNG veya WEBP görsel yükleyebilirsiniz.', 'warning');
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            showToast('Dosya Çok Büyük', 'Lütfen 10 MB altında bir fotoğraf seçin.', 'warning');
            return;
        }

        const reader = new FileReader();
        reader.onload = function (event) {
            const rawDataUrl = event.target.result;
            const img = new Image();
            img.onload = function () {
                const canvas = document.createElement('canvas');
                const maxW = 900;
                let w = img.width;
                let h = img.height;
                if (w > maxW) {
                    h = Math.round((h * maxW) / w);
                    w = maxW;
                }
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                uploadedBase64Image = canvas.toDataURL('image/jpeg', 0.80);

                document.getElementById('imagePreviewElement').src = uploadedBase64Image;
                document.getElementById('imageUploadPlaceholder').classList.add('hidden');
                document.getElementById('imagePreviewContainer').classList.remove('hidden');
            };
            img.onerror = function () {
                showToast('Görsel Okunamadı', 'Farklı bir fotoğraf dosyası seçmeyi deneyin.', 'warning');
            };
            img.src = rawDataUrl;
        };
        reader.readAsDataURL(file);
    }

    // Olay Dinleyicileri Kurulumu
    function bindEvents() {
        // Hero Efsane Rota Değiştirici
        const prevHeroBtn = document.getElementById('heroFeaturedPrevBtn');
        const nextHeroBtn = document.getElementById('heroFeaturedNextBtn');
        if (prevHeroBtn) {
            prevHeroBtn.addEventListener('click', () => {
                featuredHeroIndex = (featuredHeroIndex - 1 + heroFeaturedIds.length) % heroFeaturedIds.length;
                renderHeroFeaturedCard();
            });
        }
        if (nextHeroBtn) {
            nextHeroBtn.addEventListener('click', () => {
                featuredHeroIndex = (featuredHeroIndex + 1) % heroFeaturedIds.length;
                renderHeroFeaturedCard();
            });
        }

        // Kapsam (Scope) Sekmeleri
        const scopeTabs = document.getElementById('scopeTabsContainer');
        if (scopeTabs) {
            scopeTabs.addEventListener('click', e => {
                const btn = e.target.closest('.scope-tab');
                if (!btn) return;
                activeScope = btn.getAttribute('data-scope') || 'all';
                activeCategory = 'all';
                document.querySelectorAll('.scope-tab').forEach(tab => {
                    const active = tab === btn;
                    tab.classList.toggle('active', active);
                    tab.setAttribute('aria-pressed', String(active));
                });
                renderAllRoutes();
            });
        }

        // Kategori Filtre Hapları
        const filterContainer = document.getElementById('filterButtonsContainer');
        if (filterContainer) {
            filterContainer.addEventListener('click', e => {
                const btn = e.target.closest('.filter-btn');
                if (!btn) return;
                activeCategory = btn.getAttribute('data-category') || 'all';
                renderAllRoutes();
            });
        }

        // Sıralama Seçici
        const sortSelect = document.getElementById('routeSortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', e => {
                activeSort = e.target.value || 'featured';
                renderAllRoutes();
            });
        }

        // Arama Kutusu
        const searchInput = document.getElementById('routeSearchInput');
        const clearSearchBtn = document.getElementById('clearSearchBtn');
        if (searchInput) {
            searchInput.addEventListener('input', e => {
                searchQuery = e.target.value;
                if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', searchQuery.trim() === '');
                renderAllRoutes();
            });
        }
        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', () => {
                searchInput.value = '';
                searchQuery = '';
                clearSearchBtn.classList.add('hidden');
                renderAllRoutes();
                searchInput.focus();
            });
        }

        // Filtre Sıfırlama
        function resetAllFilters() {
            activeScope = 'all';
            activeCategory = 'all';
            activeSort = 'featured';
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            if (clearSearchBtn) clearSearchBtn.classList.add('hidden');
            if (sortSelect) sortSelect.value = 'featured';
            document.querySelectorAll('.scope-tab').forEach(tab => {
                const isAll = tab.getAttribute('data-scope') === 'all';
                tab.classList.toggle('active', isAll);
                tab.setAttribute('aria-pressed', String(isAll));
            });
            renderAllRoutes();
        }
        ['resetFiltersBtn', 'emptyStateResetBtn'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('click', resetAllFilters);
        });

        // Atlas Tablosu Aç/Kapat
        const toggleAtlasBtn = document.getElementById('toggleAtlasTableBtn');
        const atlasContainer = document.getElementById('atlasTableContainer');
        const toggleAtlasIcon = document.getElementById('toggleAtlasTableIcon');
        if (toggleAtlasBtn && atlasContainer) {
            toggleAtlasBtn.addEventListener('click', () => {
                const isHidden = atlasContainer.classList.toggle('hidden');
                toggleAtlasBtn.setAttribute('aria-expanded', String(!isHidden));
                if (toggleAtlasIcon) {
                    toggleAtlasIcon.className = isHidden ? 'fa-solid fa-chevron-down' : 'fa-solid fa-chevron-up';
                }
            });
        }

        // Fotoğraf Yükleme & Drag-Drop
        const routeImageInput = document.getElementById('routeImageInput');
        const dropzone = document.getElementById('imageDropzone');
        if (routeImageInput) {
            routeImageInput.addEventListener('change', e => {
                const file = e.target.files && e.target.files[0];
                handleImageFile(file);
            });
        }
        if (dropzone) {
            ['dragenter', 'dragover'].forEach(evt => {
                dropzone.addEventListener(evt, e => {
                    e.preventDefault();
                    dropzone.classList.add('dropzone-active');
                });
            });
            ['dragleave', 'drop'].forEach(evt => {
                dropzone.addEventListener(evt, e => {
                    e.preventDefault();
                    dropzone.classList.remove('dropzone-active');
                });
            });
            dropzone.addEventListener('drop', e => {
                const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
                handleImageFile(file);
            });
        }

        // Yeni Rota Formu Kaydetme
        const addForm = document.getElementById('addRouteForm');
        if (addForm) {
            addForm.addEventListener('submit', e => {
                e.preventDefault();

                const title = document.getElementById('routeTitleInput').value.trim();
                const driver = document.getElementById('routeDriverInput').value.trim() || 'Misafir Sürücü';
                const scope = document.getElementById('routeScopeSelect').value || 'turkey';
                const country = document.getElementById('routeCountryInput').value.trim() || (scope === 'world' ? 'Uluslararası' : 'Türkiye');
                const category = document.getElementById('routeCategorySelect').value;
                const scoreVal = parseFloat(document.getElementById('routeScoreInput').value) || 9.2;
                const distanceRaw = document.getElementById('routeDistanceInput').value.trim();
                const duration = document.getElementById('routeDurationInput').value.trim();
                const fuel = document.getElementById('routeFuelInput').value.trim();
                const elevationRaw = document.getElementById('routeElevationInput').value.trim() || '1.100 m';
                const locationVal = document.getElementById('routeLocationInput').value.trim() || title;
                const coordsVal = document.getElementById('routeCoordsInput').value.trim() || 'GPS Konumu Aktif';
                const story = document.getElementById('routeStoryInput').value.trim();

                if (!title || !distanceRaw || !duration || !story) {
                    showToast('Eksik Bilgi', 'Lütfen zorunlu alanları doldurun.', 'warning');
                    return;
                }

                const categoryFallbacks = {
                    'Avrupa & Alpler': 'assets/images/world/stelvio-pass.jpg',
                    'Amerika Kıtası': 'assets/images/world/pacific-coast-highway.jpg',
                    'Asya, Afrika & Okyanusya': 'assets/images/world/great-ocean-road.jpg',
                    'Ege Hattı': DEFAULT_IMAGES.communityCoast,
                    'Geniş Asfalt': DEFAULT_IMAGES.sivrihisar,
                    'Akdeniz & D400': DEFAULT_IMAGES.d400Kas,
                    'Karadeniz & Yayla': DEFAULT_IMAGES.uzungolPokut,
                    'Doğu & Geçitler': DEFAULT_IMAGES.munzurOvacik,
                    'Marmara & Trakya': DEFAULT_IMAGES.ucmakdereTrakya
                };

                const formattedDist = distanceRaw.toLowerCase().includes('km') ? distanceRaw : `${distanceRaw} km`;
                const formattedElev = elevationRaw.toLowerCase().includes('m') ? elevationRaw : `${elevationRaw} m`;
                const clampedScore = Math.min(10, Math.max(5, scoreVal));

                const newRoute = {
                    id: 'user-' + Date.now(),
                    scope: scope,
                    ownerType: 'community',
                    country: country,
                    continent: scope === 'world' ? category : 'Türkiye',
                    title: title,
                    badgeTag: 'Senin Rotan',
                    category: category,
                    region: country,
                    location: locationVal,
                    coords: coordsVal,
                    mapQuery: locationVal,
                    distance: formattedDist,
                    distanceKm: parseNumericKm({ distance: formattedDist }),
                    duration: duration,
                    fuel: fuel.includes('100km') || fuel.includes('tüketim') ? fuel : `${fuel} / 100km`,
                    elevation: formattedElev,
                    elevationM: parseNumericElevation({ elevation: formattedElev }),
                    bestSeason: 'Nisan – Ekim',
                    difficulty: 'Sürücü Kaydı',
                    surface: 'Asfalt',
                    score: `${clampedScore.toFixed(1)}/10`,
                    scoreNum: clampedScore,
                    baseLikes: 1,
                    verified: false,
                    driver: `${driver} // Topluluk`,
                    image: uploadedBase64Image || categoryFallbacks[category] || DEFAULT_IMAGES.communityForest,
                    description: story,
                    tips: `${driver} tarafından paylaşılan gerçek sürüş notu ve fotoğraf kaydı.`
                };

                userRoutes.unshift(newRoute);
                if (!saveUserRoutes(userRoutes)) {
                    userRoutes.shift();
                    return;
                }

                addForm.reset();
                uploadedBase64Image = '';
                document.getElementById('imageUploadPlaceholder').classList.remove('hidden');
                document.getElementById('imagePreviewContainer').classList.add('hidden');
                closeAddModal();
                resetAllFilters();
                showToast('Rota Kaydedildi', `"${title}" (${formattedDist}) atlasa eklendi.`);
                document.getElementById('rota-atlasi').scrollIntoView({ behavior: 'smooth' });
            });
        }

        // Merkezi Event Delegation (Beğeni, Favori, Detay, Silme, Harita Odağı, Timeline Durakları)
        document.body.addEventListener('click', e => {
            const likeBtn = e.target.closest('.like-route-btn');
            if (likeBtn) {
                const id = likeBtn.getAttribute('data-like-id');
                likedRoutes[id] = !likedRoutes[id];
                saveMapState(LIKES_KEY, likedRoutes);
                renderAllRoutes();
                return;
            }

            const bookmarkBtn = e.target.closest('.bookmark-route-btn');
            if (bookmarkBtn) {
                const id = bookmarkBtn.getAttribute('data-bookmark-id');
                bookmarkedRoutes[id] = !bookmarkedRoutes[id];
                saveMapState(BOOKMARKS_KEY, bookmarkedRoutes);
                renderAllRoutes();
                showToast(
                    bookmarkedRoutes[id] ? 'Favorilere Eklendi' : 'Favorilerden Çıkarıldı',
                    bookmarkedRoutes[id] ? 'Rota "Sürülecekler Listem" sekmesine kaydedildi.' : 'Rota favorilerinizden kaldırıldı.'
                );
                return;
            }

            const detailBtn = e.target.closest('.open-detail-btn');
            if (detailBtn) {
                openDetailModal(detailBtn.getAttribute('data-detail-id'));
                return;
            }

            const deleteBtn = e.target.closest('.delete-route-btn');
            if (deleteBtn) {
                const id = deleteBtn.getAttribute('data-delete-id');
                const targetRoute = userRoutes.find(r => r.id === id);
                userRoutes = userRoutes.filter(r => r.id !== id);
                saveUserRoutes(userRoutes);
                renderAllRoutes();
                showToast('Rota Silindi', `"${targetRoute ? targetRoute.title : 'Rota'}" tarayıcı hafızasından kaldırıldı.`);
                return;
            }

            const timelineFocusBtn = e.target.closest('.focus-timeline-btn');
            if (timelineFocusBtn) {
                const routeId = timelineFocusBtn.getAttribute('data-focus-route-id');
                const found = getAllRoutes().find(r => r.id === routeId);
                if (found) {
                    activeTimelineRouteKey = ensureTimelineForRoute(found);
                    activeStopIndex = 0;
                    updateTimelineRouteButtons();
                    renderTimeline();
                    document.getElementById('durak-haritasi').scrollIntoView({ behavior: 'smooth' });
                    showToast('Harita Odaklandı', `"${found.title}" canlı seyir günlüğüne yüklendi.`);
                }
                return;
            }

            const stopItem = e.target.closest('.timeline-stop-item, .tactical-stop-pin');
            if (stopItem) {
                const idx = parseInt(stopItem.getAttribute('data-stop-index'), 10);
                if (!Number.isNaN(idx)) {
                    activeStopIndex = idx;
                    renderTimeline();
                }
            }
        });

        // Taktik SVG Pin Klavye Desteği
        document.body.addEventListener('keydown', e => {
            if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('tactical-stop-pin')) {
                e.preventDefault();
                const idx = parseInt(e.target.getAttribute('data-stop-index'), 10);
                if (!Number.isNaN(idx)) {
                    activeStopIndex = idx;
                    renderTimeline();
                }
            }
        });

        // Detay Modalından Haritaya Odaklama & Koordinat Kopyalama
        const detailFocusBtn = document.getElementById('detailModalFocusMapBtn');
        if (detailFocusBtn) {
            detailFocusBtn.addEventListener('click', () => {
                if (!currentDetailRouteId) return;
                const found = getAllRoutes().find(r => r.id === currentDetailRouteId);
                if (found) {
                    activeTimelineRouteKey = ensureTimelineForRoute(found);
                    activeStopIndex = 0;
                    updateTimelineRouteButtons();
                    renderTimeline();
                    closeDetailModal();
                    document.getElementById('durak-haritasi').scrollIntoView({ behavior: 'smooth' });
                }
            });
        }

        const copyCoordsBtn = document.getElementById('copyCoordsBtn');
        if (copyCoordsBtn) {
            copyCoordsBtn.addEventListener('click', () => {
                const coords = copyCoordsBtn.getAttribute('data-coords') || '';
                if (!coords) return;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(coords).then(() => {
                        showToast('Koordinat Kopyalandı', coords);
                    }).catch(() => {
                        showToast('Koordinat', coords);
                    });
                } else {
                    showToast('Koordinat', coords);
                }
            });
        }

        // Timeline Rota Değiştirici Butonlar
        document.querySelectorAll('.timeline-route-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                activeTimelineRouteKey = this.getAttribute('data-timeline-route');
                activeStopIndex = 0;
                updateTimelineRouteButtons();
                renderTimeline();
            });
        });

        document.getElementById('prevStopBtn').addEventListener('click', () => {
            const stops = (timelineData[activeTimelineRouteKey] || timelineData['world-tl-stelvio']).stops;
            activeStopIndex = (activeStopIndex - 1 + stops.length) % stops.length;
            renderTimeline();
        });
        document.getElementById('nextStopBtn').addEventListener('click', () => {
            const stops = (timelineData[activeTimelineRouteKey] || timelineData['world-tl-stelvio']).stops;
            activeStopIndex = (activeStopIndex + 1) % stops.length;
            renderTimeline();
        });

        // Harita Görünüm Modu (Google Maps Dark vs Dinamik Taktik Telemetri)
        const googleMapBtn = document.getElementById('viewModeGoogleMapBtn');
        const tacticalBtn = document.getElementById('viewModeTacticalBtn');
        const googleWrapper = document.getElementById('googleMapsWrapper');
        const tacticalWrapper = document.getElementById('tacticalMapWrapper');

        googleMapBtn.addEventListener('click', () => {
            googleWrapper.classList.remove('hidden');
            tacticalWrapper.classList.add('hidden');
            googleMapBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#F5A524] text-[#07090D] transition-all';
            tacticalBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-[#B4BDCB] hover:text-white transition-all';
            googleMapBtn.setAttribute('aria-pressed', 'true');
            tacticalBtn.setAttribute('aria-pressed', 'false');
        });

        tacticalBtn.addEventListener('click', () => {
            googleWrapper.classList.add('hidden');
            tacticalWrapper.classList.remove('hidden');
            tacticalBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#F5A524] text-[#07090D] transition-all';
            googleMapBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-[#B4BDCB] hover:text-white transition-all';
            tacticalBtn.setAttribute('aria-pressed', 'true');
            googleMapBtn.setAttribute('aria-pressed', 'false');
        });

        // Kokpit Profil Modları
        const cockpitModes = {
            mountain: 'Alp & Geçit Modu // 2–3. Vites Motor Kompresyonu • 3.400 RPM • Müzik: Kapalı',
            steppe: 'Grand Touring // 6. Vites Sabit 2.100 RPM • Uzun Menzil & Gece Frekansı',
            canyon: 'Kanyon & Tali Yol // Topografik Offline Harita • Düşük Hız Tork (91°C Yağ)'
        };
        document.querySelectorAll('.cockpit-mode-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const mode = this.getAttribute('data-cockpit-mode');
                document.getElementById('cockpitModeStatus').textContent = cockpitModes[mode] || cockpitModes.mountain;
                document.querySelectorAll('.cockpit-mode-btn').forEach(b => {
                    const active = b === this;
                    b.setAttribute('aria-pressed', String(active));
                    b.className = active
                        ? 'cockpit-mode-btn px-3 py-1.5 rounded-lg bg-[#F5A524] text-[#07090D] font-mono text-xs font-bold transition-all'
                        : 'cockpit-mode-btn px-3 py-1.5 rounded-lg bg-[#151B24] text-[#B4BDCB] hover:text-white border border-white/10 font-mono text-xs transition-all';
                });
            });
        });

        // Modal Tetikleyicileri & Kapatıcıları
        ['openModalBtnHeader', 'openModalBtnMobileTop', 'openModalBtnMobileMenu', 'openModalBtnHero', 'openModalBtnCatalog', 'openModalBtnCommunitySection', 'openModalBtnFooter', 'emptyStateAddRouteBtn'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('click', openAddModal);
        });
        document.getElementById('closeAddModalBtn').addEventListener('click', closeAddModal);
        document.getElementById('cancelAddModalBtn').addEventListener('click', closeAddModal);
        document.getElementById('closeDetailModalBtn').addEventListener('click', closeDetailModal);
        document.getElementById('closeDetailModalActionBtn').addEventListener('click', closeDetailModal);

        addRouteModal.addEventListener('click', e => {
            if (e.target === addRouteModal) closeAddModal();
        });
        routeDetailModal.addEventListener('click', e => {
            if (e.target === routeDetailModal) closeDetailModal();
        });

        // Global Klavye Kısayolları (Esc ile Modal Kapatma, '/' ile Aramaya Odaklanma)
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                if (!addRouteModal.classList.contains('hidden')) closeAddModal();
                if (!routeDetailModal.classList.contains('hidden')) closeDetailModal();
            } else if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA' && document.activeElement.tagName !== 'SELECT') {
                const input = document.getElementById('routeSearchInput');
                if (input) {
                    e.preventDefault();
                    input.focus();
                    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });

        // Mobil Menü
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenuPanel = document.getElementById('mobileMenuPanel');
        const mobileMenuIcon = document.getElementById('mobileMenuIcon');
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenuPanel.classList.toggle('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
            mobileMenuIcon.className = isHidden ? 'fa-solid fa-bars text-lg' : 'fa-solid fa-xmark text-lg';
        });
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuPanel.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuIcon.className = 'fa-solid fa-bars text-lg';
            });
        });
    }

    // Başlat
    bindEvents();
    renderHeroFeaturedCard();
    renderAllRoutes();
    updateTimelineRouteButtons();
    renderTimeline();
})();
