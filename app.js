document.addEventListener('DOMContentLoaded', function() {
    // 1. Gestion RGPD
    const cookieBanner = document.getElementById('cookie-banner');
    const consent = localStorage.getItem('rgpd_consent');

    if (cookieBanner) {
        if (!consent) cookieBanner.classList.remove('hidden');

        const acceptBtn = document.getElementById('accept-cookies');
        const rejectBtn = document.getElementById('reject-cookies');
        const manageBtn = document.getElementById('manage-cookies');

        if (acceptBtn) acceptBtn.onclick = function() {
            localStorage.setItem('rgpd_consent', 'accepted');
            cookieBanner.classList.add('hidden');
        };
        if (rejectBtn) rejectBtn.onclick = function() {
            localStorage.setItem('rgpd_consent', 'rejected');
            cookieBanner.classList.add('hidden');
        };
        if (manageBtn) manageBtn.onclick = function() {
            cookieBanner.classList.remove('hidden');
        };
    }

    // 2. Navigation et flèches
    const header = document.getElementById('main-header');
    const nav = document.getElementById('categories-nav');
    const scrollLeftBtn = document.getElementById('scroll-left');
    const scrollRightBtn = document.getElementById('scroll-right');
    const filterBtns = document.querySelectorAll('.filter-btn');

    window.addEventListener('scroll', function() {
        if (header) header.classList.toggle('scrolled', window.scrollY > 15);
    });

    function updateScrollArrows() {
        if (!nav || !scrollLeftBtn || !scrollRightBtn) return;
        scrollLeftBtn.classList.toggle('hidden', nav.scrollLeft <= 5);
        const maxScroll = nav.scrollWidth - nav.clientWidth - 5;
        scrollRightBtn.classList.toggle('hidden', nav.scrollLeft >= maxScroll);
    }

    if (nav) {
        nav.addEventListener('scroll', updateScrollArrows);
        window.addEventListener('resize', updateScrollArrows);
    }
    if (scrollLeftBtn) scrollLeftBtn.onclick = function() { nav.scrollBy({ left: -220, behavior: 'smooth' }); };
    if (scrollRightBtn) scrollRightBtn.onclick = function() { nav.scrollBy({ left: 220, behavior: 'smooth' }); };

    // 3. Affichage des offres
    const grid = document.getElementById('deals-grid');
    if (!grid || typeof DEALS_DATA === 'undefined') return;

    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const resultsCount = document.getElementById('results-count');
    const favFilterBtn = document.getElementById('fav-filter-btn');
    const favCountEl = document.getElementById('fav-count');

    let currentCategory = 'all';
    let currentSearch = '';
    let currentSort = 'discount';
    let showOnlyFavs = false;
    let favorites = JSON.parse(localStorage.getItem('scanremise_favs') || '[]');

    function updateCategoryCounts() {
        document.querySelectorAll('.cat-count').forEach(function(badge) {
            const cat = badge.dataset.count;
            const count = cat === 'all' ? DEALS_DATA.length : DEALS_DATA.filter(function(d) { return d.category === cat; }).length;
            badge.textContent = count;
        });
        if (favCountEl) favCountEl.textContent = favorites.length;
    }

    function updateDisplay() {
        let filtered = DEALS_DATA.filter(function(deal) {
            if (deal.price > 0 && deal.referencePrice > 0) {
                const discount = ((deal.referencePrice - deal.price) / deal.referencePrice) * 100;
                if (discount < 10) return false;
            }
            if (showOnlyFavs && !favorites.includes(deal.id)) return false;
            const matchCategory = currentCategory === 'all' || deal.category === currentCategory;
            const matchSearch = deal.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
                                deal.merchant.toLowerCase().includes(currentSearch.toLowerCase());
            return matchCategory && matchSearch;
        });

        filtered.sort(function(a, b) {
            if (currentSort === 'price-asc') return (a.price || 99999) - (b.price || 99999);
            if (currentSort === 'price-desc') return (b.price || 0) - (a.price || 0);
            const discA = a.price > 0 ? (a.referencePrice - a.price) / a.referencePrice : 0.25;
            const discB = b.price > 0 ? (b.referencePrice - b.price) / b.referencePrice : 0.25;
            return discB - discA;
        });

        if (resultsCount) {
            resultsCount.textContent = filtered.length + ' offre' + (filtered.length > 1 ? 's' : '') + ' vérifiée' + (filtered.length > 1 ? 's' : '');
        }
        renderDeals(filtered);
    }

    function renderDeals(deals) {
        if (deals.length === 0) {
            grid.innerHTML = '<p class="empty-msg">Aucune offre ne correspond à votre sélection.</p>';
            return;
        }

        grid.innerHTML = deals.map(function(deal) {
            const hasFixedPrice = deal.price > 0 && deal.referencePrice > 0;
            const discount = hasFixedPrice ? Math.round(((deal.referencePrice - deal.price) / deal.referencePrice) * 100) : 0;
            const savings = hasFixedPrice ? (deal.referencePrice - deal.price).toFixed(2) : 0;
            const isFav = favorites.includes(deal.id);

            const priceHTML = hasFixedPrice
                ? '<div class="price-row"><span class="current-price">' + deal.price.toFixed(2) + ' €</span><span class="old-price">' + deal.referencePrice.toFixed(2) + ' €</span></div><span class="savings-text">Vous économisez ' + savings + ' €</span><span class="omnibus-note">Prix le plus bas avant promo : ' + deal.referencePrice.toFixed(2) + ' €</span>'
                : '<div class="price-row"><span class="current-price" style="font-size: 1.15rem; color: var(--primary);">Prix promo en direct</span></div><span class="omnibus-note">Voir le tarif réduit directement sur ' + deal.merchant + '</span>';

            return '<article class="deal-card">' +
                '<div>' +
                    '<div class="deal-header">' +
                        '<span class="merchant-pill">' + deal.merchant + '</span>' +
                        '<span class="discount-badge">' + (hasFixedPrice ? '-' + discount + '%' : 'OFFRE FLASH') + '</span>' +
                    '</div>' +
                    '<div class="deal-img-wrapper">' +
                        '<img src="' + deal.image + '" alt="' + deal.title + '" class="deal-img" loading="lazy">' +
                    '</div>' +
                    '<span class="verified-tag">✓ Offre officielle vérifiée</span>' +
                    '<h3 class="deal-title">' + deal.title + '</h3>' +
                '</div>' +
                '<div>' +
                    '<div class="price-box">' + priceHTML + '</div>' +
                    '<div class="card-actions">' +
                        '<a href="' + deal.affiliateUrl + '" target="_blank" rel="sponsored nofollow noopener" class="btn-deal">Voir chez ' + deal.merchant + '</a>' +
                        '<button class="btn-share" title="Favori" onclick="toggleFavorite(' + deal.id + ')">' + (isFav ? '❤️' : '🤍') + '</button>' +
                        '<button class="btn-share" title="Copier" onclick="copyDealLink(\'' + deal.affiliateUrl + '\', this)">🔗</button>' +
                    '</div>' +
                '</div>' +
            '</article>';
        }).join('');
    }

    filterBtns.forEach(function(btn) {
        btn.onclick = function() {
            showOnlyFavs = false;
            if (favFilterBtn) favFilterBtn.classList.remove('active');
            filterBtns.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            updateDisplay();
        };
    });

    if (favFilterBtn) {
        favFilterBtn.onclick = function() {
            showOnlyFavs = !showOnlyFavs;
            favFilterBtn.classList.toggle('active', showOnlyFavs);
            updateDisplay();
        };
    }

    if (searchInput) {
        searchInput.oninput = function(e) {
            currentSearch = e.target.value;
            updateDisplay();
        };
    }

    if (sortSelect) {
        sortSelect.onchange = function(e) {
            currentSort = e.target.value;
            updateDisplay();
        };
    }

    window.toggleFavorite = function(id) {
        favorites = favorites.includes(id) ? favorites.filter(function(f) { return f !== id; }) : favorites.concat([id]);
        localStorage.setItem('scanremise_favs', JSON.stringify(favorites));
        updateCategoryCounts();
        updateDisplay();
    };

    updateCategoryCounts();
    updateDisplay();
    setTimeout(updateScrollArrows, 50);
});

function copyDealLink(url, btnElement) {
    navigator.clipboard.writeText(url).then(function() {
        const originalText = btnElement.textContent;
        btnElement.textContent = '✅';
        setTimeout(function() { btnElement.textContent = originalText; }, 1500);
    });
}
