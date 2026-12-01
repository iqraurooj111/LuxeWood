/* ============================================
   LuxeWood Furniture - Main JavaScript
   ============================================ */

/* ============================================
   PRODUCT DATA
   ============================================ */
const products = [
  { id: 1, name: "Oslo 3-Seater Sofa", category: "living", price: 85000, originalPrice: 110000, rating: 4.8, reviews: 124, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop", badge: "sale", isNew: false },
  { id: 2, name: "Havana Walnut Bed", category: "bedroom", price: 72000, originalPrice: null, rating: 4.9, reviews: 87, image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500&h=400&fit=crop", badge: "new", isNew: true },
  { id: 3, name: "Nordic Dining Set (6 Chairs)", category: "dining", price: 95000, originalPrice: 125000, rating: 4.7, reviews: 63, image: "https://images.unsplash.com/photo-1617098900591-3f90928e8c54?w=500&h=400&fit=crop", badge: "sale", isNew: false },
  { id: 4, name: "Executive Teak Desk", category: "office", price: 42000, originalPrice: null, rating: 4.6, reviews: 45, image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&h=400&fit=crop", badge: null, isNew: false },
  { id: 5, name: "Milano L-Shape Sofa", category: "living", price: 115000, originalPrice: 140000, rating: 4.9, reviews: 201, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop", badge: "sale", isNew: false },
  { id: 6, name: "Zen Platform Bed", category: "bedroom", price: 58000, originalPrice: null, rating: 4.5, reviews: 39, image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&h=400&fit=crop", badge: "new", isNew: true },
  { id: 7, name: "Rustic Oak Coffee Table", category: "living", price: 28000, originalPrice: 35000, rating: 4.7, reviews: 92, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop", badge: "sale", isNew: false },
  { id: 8, name: "Luxe 4-Door Wardrobe", category: "bedroom", price: 89000, originalPrice: null, rating: 4.8, reviews: 56, image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=400&fit=crop", badge: null, isNew: false },
  { id: 9, name: "Marble-Top Dining Table", category: "dining", price: 68000, originalPrice: 85000, rating: 4.6, reviews: 48, image: "https://images.unsplash.com/photo-1617098900591-3f90928e8c54?w=500&h=400&fit=crop", badge: "sale", isNew: false },
  { id: 10, name: "Ergonomic Office Chair", category: "office", price: 32000, originalPrice: null, rating: 4.8, reviews: 134, image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&h=400&fit=crop", badge: "new", isNew: true },
  { id: 11, name: "Velvet Accent Chair", category: "living", price: 24000, originalPrice: 30000, rating: 4.5, reviews: 71, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop", badge: "sale", isNew: false },
  { id: 12, name: "Rattan Outdoor Set", category: "outdoor", price: 55000, originalPrice: null, rating: 4.4, reviews: 29, image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=500&h=400&fit=crop", badge: "new", isNew: true },
];

/* ============================================
   CART STATE
   ============================================ */
let cart = JSON.parse(localStorage.getItem('luxeCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('luxeWishlist')) || [];

function saveCart() { localStorage.setItem('luxeCart', JSON.stringify(cart)); }
function saveWishlist() { localStorage.setItem('luxeWishlist', JSON.stringify(wishlist)); }

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
  document.querySelectorAll('#cart-items-count').forEach(el => el.textContent = `(${count})`);

  const cartBody = document.getElementById('cartBody');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal = document.getElementById('cartTotal');

  if (!cartBody) return;

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart"></i>
        <p>Your cart is empty</p>
        <a href="shop.html" class="btn btn-primary">Start Shopping</a>
      </div>`;
    if (cartFooter) cartFooter.style.display = 'none';
  } else {
    cartBody.innerHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="price">Rs. ${item.price.toLocaleString()}</div>
          <div class="cart-qty">
            <button onclick="updateQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
          </div>
        </div>
        <button class="cart-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
      </div>`).join('');
    if (cartFooter) {
      cartFooter.style.display = 'block';
      cartTotal.textContent = `Rs. ${getCartTotal().toLocaleString()}`;
    }
  }
}

function addToCart(id, qty = 1) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }
  saveCart();
  updateCartUI();
  openCart();
  showToast(`<i class="fas fa-check-circle"></i> "${product.name}" added to cart`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateCartUI(); }
}

function openCart() {
  document.getElementById('cartSidebar')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================
   WISHLIST
   ============================================ */
function updateWishlistCount() {
  document.querySelectorAll('#wishlist-count').forEach(el => el.textContent = wishlist.length);
}

function toggleWishlist(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const idx = wishlist.findIndex(i => i.id === id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast(`<i class="fas fa-heart-broken"></i> Removed from wishlist`);
  } else {
    wishlist.push(product);
    showToast(`<i class="fas fa-heart"></i> Added to wishlist`, 'success');
  }
  saveWishlist();
  updateWishlistCount();
  // Update button states on page
  document.querySelectorAll(`[data-wishlist="${id}"]`).forEach(btn => {
    btn.classList.toggle('wishlisted', wishlist.some(i => i.id === id));
    btn.querySelector('i').className = wishlist.some(i => i.id === id) ? 'fas fa-heart' : 'far fa-heart';
  });
}

/* ============================================
   PRODUCT CARD BUILDER
   ============================================ */
function buildProductCard(p) {
  const discount = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : null;
  const isWishlisted = wishlist.some(i => i.id === p.id);
  const stars = buildStars(p.rating);

  return `
    <div class="product-card fade-in">
      <div class="product-img">
        <a href="product-detail.html?id=${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </a>
        <div class="product-badges">
          ${p.badge === 'sale' ? `<span class="badge-sale">-${discount}%</span>` : ''}
          ${p.badge === 'new' ? `<span class="badge-new">New</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="product-action-btn ${isWishlisted ? 'wishlisted' : ''}" data-wishlist="${p.id}" onclick="toggleWishlist(${p.id})" title="Wishlist">
            <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <a href="product-detail.html?id=${p.id}" class="product-action-btn" title="Quick View">
            <i class="fas fa-eye"></i>
          </a>
          <button class="product-action-btn" onclick="addToCart(${p.id})" title="Add to Cart">
            <i class="fas fa-shopping-cart"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${capitalize(p.category)}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <div class="stars">${stars}</div>
          <span>${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-price">
          <span class="current">Rs. ${p.price.toLocaleString()}</span>
          ${p.originalPrice ? `<span class="original">Rs. ${p.originalPrice.toLocaleString()}</span>` : ''}
          ${discount ? `<span class="discount">-${discount}%</span>` : ''}
        </div>
        <button class="add-to-cart" onclick="addToCart(${p.id})">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>`;
}

function buildStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '<i class="fas fa-star"></i>';
    else if (i - 0.5 <= rating) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* ============================================
   FEATURED PRODUCTS (HOME PAGE)
   ============================================ */
function renderFeaturedProducts(filter = 'all') {
  const container = document.getElementById('featuredProducts');
  if (!container) return;
  const filtered = filter === 'all' ? products.slice(0, 8) : products.filter(p => p.category === filter).slice(0, 8);
  container.innerHTML = filtered.map(buildProductCard).join('');
  observeFadeIn();
}

/* ============================================
   NEW ARRIVALS SLIDER (HOME PAGE)
   ============================================ */
let arrivalOffset = 0;
function renderArrivals() {
  const track = document.getElementById('arrivalsTrack');
  if (!track) return;
  const newProducts = products.filter(p => p.isNew);
  track.innerHTML = newProducts.map(buildProductCard).join('');
  observeFadeIn();
}

function slideArrivals(dir) {
  const track = document.getElementById('arrivalsTrack');
  if (!track) return;
  const card = track.querySelector('.product-card');
  if (!card) return;
  const cardW = card.offsetWidth + 24;
  const maxOffset = track.scrollWidth - track.parentElement.offsetWidth;
  arrivalOffset = Math.max(0, Math.min(arrivalOffset + dir * cardW, maxOffset));
  track.style.transform = `translateX(-${arrivalOffset}px)`;
}

/* ============================================
   PRODUCT TABS
   ============================================ */
function initProductTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderFeaturedProducts(btn.dataset.tab);
    });
  });
}

/* ============================================
   HERO SLIDER
   ============================================ */
let heroIndex = 0;
let heroTimer;

function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  if (!slides.length) return;
  slides[heroIndex].classList.remove('active');
  dots[heroIndex]?.classList.remove('active');
  heroIndex = (index + slides.length) % slides.length;
  slides[heroIndex].classList.add('active');
  dots[heroIndex]?.classList.add('active');
}

function applyMobileImages() {
  const isMobile = window.innerWidth <= 768;
  document.querySelectorAll('.hero-slide').forEach(slide => {
    const mob = slide.dataset.mobileBg;
    const desk = slide.dataset.desktopBg;
    if (isMobile && mob) {
      slide.style.backgroundImage = `url('${mob}')`;
    } else if (!isMobile && desk) {
      slide.style.backgroundImage = `url('${desk}')`;
    }
  });
}

function startHeroAuto() {
  heroTimer = setInterval(() => goToSlide(heroIndex + 1), 5000);
}

function initHeroSlider() {
  // Save original desktop URLs as data attribute
  document.querySelectorAll('.hero-slide').forEach(slide => {
    const current = slide.style.backgroundImage.replace(/url\(['"]?|['"]?\)/g, '');
    if (!slide.dataset.desktopBg) slide.dataset.desktopBg = current;
  });

  applyMobileImages();
  window.addEventListener('resize', applyMobileImages);

  const prevBtn = document.querySelector('.hero-prev');
  const nextBtn = document.querySelector('.hero-next');
  if (!prevBtn) return;
  prevBtn.addEventListener('click', () => { clearInterval(heroTimer); goToSlide(heroIndex - 1); startHeroAuto(); });
  nextBtn.addEventListener('click', () => { clearInterval(heroTimer); goToSlide(heroIndex + 1); startHeroAuto(); });
  document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', () => { clearInterval(heroTimer); goToSlide(+dot.dataset.index); startHeroAuto(); });
  });
  startHeroAuto();
}

/* ============================================
   COUNTDOWN TIMER
   ============================================ */
function initCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 7);

  function tick() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) return;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2, '0');
    const dEl = document.getElementById('days');
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('minutes');
    const sEl = document.getElementById('seconds');
    if (dEl) dEl.textContent = pad(days);
    if (hEl) hEl.textContent = pad(hours);
    if (mEl) mEl.textContent = pad(mins);
    if (sEl) sEl.textContent = pad(secs);
  }
  tick();
  setInterval(tick, 1000);
}

/* ============================================
   SEARCH
   ============================================ */
const searchTerms = ["Sofa", "Bed", "Dining Table", "Wardrobe", "Coffee Table", "Office Chair", "Recliner", "TV Unit", "Bookshelf", "Dresser"];

function initSearch() {
  const toggle = document.querySelector('.search-toggle');
  const overlay = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('closeSearch');
  const input = document.getElementById('searchInput');
  const suggestions = document.getElementById('searchSuggestions');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    overlay.classList.add('open');
    setTimeout(() => input?.focus(), 100);
  });
  closeBtn?.addEventListener('click', () => overlay.classList.remove('open'));

  input?.addEventListener('input', () => {
    const val = input.value.trim().toLowerCase();
    if (!val) { suggestions.innerHTML = ''; return; }
    const matches = [...searchTerms, ...products.map(p => p.name)].filter(t => t.toLowerCase().includes(val)).slice(0, 6);
    suggestions.innerHTML = matches.map(m => `
      <div class="suggestion-item" onclick="document.getElementById('searchInput').value='${m}';document.getElementById('searchSuggestions').innerHTML=''">
        <i class="fas fa-search" style="color:var(--primary)"></i> ${m}
      </div>`).join('');
  });

  document.getElementById('searchBtn')?.addEventListener('click', () => {
    if (input.value.trim()) window.location.href = `shop.html?search=${encodeURIComponent(input.value.trim())}`;
  });

  input?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && input.value.trim()) window.location.href = `shop.html?search=${encodeURIComponent(input.value.trim())}`;
    if (e.key === 'Escape') overlay.classList.remove('open');
  });
}

/* ============================================
   HEADER SCROLL
   ============================================ */
function initHeaderScroll() {
  const header = document.getElementById('header');
  const backTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header?.classList.add('scrolled');
      backTop?.classList.add('show');
    } else {
      header?.classList.remove('scrolled');
      backTop?.classList.remove('show');
    }
  });
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================
   MOBILE NAV
   ============================================ */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (!hamburger) return;

  // Create nav overlay if not exists
  let navOverlay = document.getElementById('navOverlay');
  if (!navOverlay) {
    navOverlay = document.createElement('div');
    navOverlay.id = 'navOverlay';
    navOverlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:1799;display:none;';
    document.body.appendChild(navOverlay);
  }

  function openNav() {
    hamburger.classList.add('open');
    nav?.classList.add('mobile-open');
    navOverlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    hamburger.classList.remove('open');
    nav?.classList.remove('mobile-open');
    navOverlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    nav?.classList.contains('mobile-open') ? closeNav() : openNav();
  });

  navOverlay.addEventListener('click', closeNav);

  // Close on nav link click
  nav?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeNav);
  });
}

/* ============================================
   CART EVENTS
   ============================================ */
function initCartEvents() {
  document.querySelector('.cart-toggle')?.addEventListener('click', openCart);
  document.getElementById('closeCart')?.addEventListener('click', closeCart);
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
}

/* ============================================
   ANNOUNCEMENT BAR
   ============================================ */
function initAnnouncement() {
  document.querySelector('.close-announcement')?.addEventListener('click', e => {
    e.target.closest('.announcement-bar')?.remove();
  });
}

/* ============================================
   NEWSLETTER
   ============================================ */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  const success = document.getElementById('newsletterSuccess');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    if (success) success.style.display = 'flex';
  });
}

/* ============================================
   FADE-IN ON SCROLL
   ============================================ */
function observeFadeIn() {
  const items = document.querySelectorAll('.fade-in:not(.visible)');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach(el => obs.observe(el));
  } else {
    items.forEach(el => el.classList.add('visible'));
  }
}

/* ============================================
   TOAST
   ============================================ */
function showToast(message, type = '') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.innerHTML = message;
  toast.className = `toast ${type} show`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ============================================
   SHOP PAGE - FILTERS & RENDER
   ============================================ */
function initShopPage() {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;

  let filtered = [...products];
  let currentSort = 'default';
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('cat') || 'all';
  let searchQuery = params.get('search') || '';

  function applyFilters() {
    filtered = products.filter(p => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const searchMatch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return catMatch && searchMatch;
    });

    // Sort
    if (currentSort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (currentSort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (currentSort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (currentSort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

    const count = document.getElementById('resultsCount');
    if (count) count.textContent = `Showing ${filtered.length} products`;

    grid.innerHTML = filtered.length
      ? filtered.map(buildProductCard).join('')
      : `<div style="text-align:center;padding:60px;color:var(--text-light);grid-column:1/-1"><i class="fas fa-search" style="font-size:2.5rem;margin-bottom:14px;display:block;opacity:0.3"></i>No products found. <a href="shop.html" style="color:var(--primary)">Clear filters</a></div>`;
    observeFadeIn();
  }

  // Category filter buttons
  document.querySelectorAll('[data-category]').forEach(btn => {
    if (activeCategory === btn.dataset.category || (activeCategory === 'all' && btn.dataset.category === 'all')) {
      btn.classList.add('active');
    }
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      applyFilters();
    });
  });

  // Sort
  document.getElementById('sortSelect')?.addEventListener('change', e => {
    currentSort = e.target.value;
    applyFilters();
  });

  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      grid.classList.toggle('list-view', btn.dataset.view === 'list');
    });
  });

  // Filter collapse
  document.querySelectorAll('.filter-title').forEach(title => {
    title.addEventListener('click', () => title.closest('.filter-block').classList.toggle('collapsed'));
  });

  // Mobile filter toggle
  document.getElementById('filterToggle')?.addEventListener('click', () => {
    document.querySelector('.filter-sidebar')?.classList.toggle('mobile-open');
  });

  applyFilters();
}

/* ============================================
   PRODUCT DETAIL PAGE
   ============================================ */
function initProductDetail() {
  const container = document.getElementById('productDetailContainer');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 1;
  const product = products.find(p => p.id === id) || products[0];

  // Extra images for gallery (using same base image with different crops)
  const galleryImages = [
    product.image,
    product.image.replace('w=500', 'w=501'),
    product.image.replace('w=500', 'w=502'),
    product.image.replace('w=500', 'w=503'),
  ];

  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;
  const isWishlisted = wishlist.some(i => i.id === product.id);

  container.innerHTML = `
    <div class="product-detail-layout">
      <!-- Gallery -->
      <div class="product-gallery">
        <div class="main-image">
          <img src="${galleryImages[0]}" alt="${product.name}" id="mainImg" />
        </div>
        <div class="thumb-grid">
          ${galleryImages.map((img, i) => `<img src="${img}" alt="View ${i+1}" class="${i===0?'active':''}" onclick="switchMainImg(this, '${img}')" />`).join('')}
        </div>
      </div>

      <!-- Info -->
      <div class="product-detail-info">
        <span class="product-category">${capitalize(product.category)}</span>
        <h1>${product.name}</h1>
        <div class="detail-rating">
          <div class="stars" style="color:#f0b429">${buildStars(product.rating)}</div>
          <span>${product.rating} &nbsp;(${product.reviews} reviews)</span>
          <a href="#reviews" style="color:var(--primary);font-size:0.85rem">Write a review</a>
        </div>
        <div>
          <span class="detail-price">
            Rs. ${product.price.toLocaleString()}
            ${product.originalPrice ? `<span class="detail-price-original">Rs. ${product.originalPrice.toLocaleString()}</span>` : ''}
          </span>
          ${discount ? `<div class="detail-price-save">You save Rs. ${(product.originalPrice - product.price).toLocaleString()} (${discount}% off)</div>` : ''}
        </div>

        <p class="detail-desc">
          Handcrafted by master artisans, the ${product.name} combines timeless design with premium materials. 
          Built from sustainably sourced solid teak and finished with our signature oil-based stain, 
          this piece is designed to last generations. Every joint is mortise-and-tenon, every surface 
          hand-sanded to 220 grit for a silky smooth finish.
        </p>

        <!-- Color Option -->
        <div class="option-label">Finish: <span id="selectedColor">Natural Teak</span></div>
        <div class="color-swatches" style="margin-bottom:20px">
          <div class="color-swatch active" style="background:#c8a05a" title="Natural Teak" onclick="selectColor(this,'Natural Teak')"></div>
          <div class="color-swatch" style="background:#3d2b1f" title="Dark Walnut" onclick="selectColor(this,'Dark Walnut')"></div>
          <div class="color-swatch" style="background:#f5f0e8" title="Whitewash" onclick="selectColor(this,'Whitewash')"></div>
          <div class="color-swatch" style="background:#5c4033" title="Mahogany" onclick="selectColor(this,'Mahogany')"></div>
        </div>

        <!-- Size Option -->
        <div class="option-label">Size:</div>
        <div class="size-options">
          <button class="size-btn active" onclick="selectSize(this)">Standard</button>
          <button class="size-btn" onclick="selectSize(this)">Large</button>
          <button class="size-btn" onclick="selectSize(this)">XL</button>
          <button class="size-btn disabled" onclick="return false" title="Out of stock">XXL (OOS)</button>
        </div>

        <!-- Qty -->
        <div class="option-label" style="margin-top:20px">Quantity:</div>
        <div class="detail-qty">
          <button class="qty-btn" onclick="changeDetailQty(-1)"><i class="fas fa-minus"></i></button>
          <input type="number" class="qty-input" id="detailQty" value="1" min="1" max="10" readonly />
          <button class="qty-btn" onclick="changeDetailQty(1)"><i class="fas fa-plus"></i></button>
        </div>

        <!-- CTA Buttons -->
        <div class="detail-actions">
          <button class="btn btn-primary" onclick="addToCartDetail(${product.id})">
            <i class="fas fa-shopping-cart"></i> Add to Cart
          </button>
          <button class="btn btn-outline" onclick="buyNow(${product.id})">
            <i class="fas fa-bolt"></i> Buy Now
          </button>
          <button class="btn wishlist-btn ${isWishlisted ? 'wishlisted' : ''}" data-wishlist="${product.id}" onclick="toggleWishlist(${product.id})">
            <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
          </button>
        </div>

        <!-- Meta -->
        <div class="detail-meta">
          <span><i class="fas fa-truck"></i><strong>Free Delivery</strong> on this order</span>
          <span><i class="fas fa-shield-alt"></i><strong>5-Year Warranty</strong> included</span>
          <span><i class="fas fa-tools"></i><strong>Free Assembly</strong> at your doorstep</span>
          <span><i class="fas fa-undo-alt"></i><strong>30-Day Returns</strong> no questions asked</span>
          <span><i class="fas fa-box"></i>SKU: LW-${String(product.id).padStart(4,'0')} &nbsp;|&nbsp; In Stock</span>
        </div>
      </div>
    </div>`;

  // Related products
  const relatedContainer = document.getElementById('relatedProducts');
  if (relatedContainer) {
    const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    relatedContainer.innerHTML = related.map(buildProductCard).join('');
  }

  observeFadeIn();
}

function switchMainImg(thumb, src) {
  document.getElementById('mainImg').src = src;
  document.querySelectorAll('.thumb-grid img').forEach(img => img.classList.remove('active'));
  thumb.classList.add('active');
}

function selectColor(el, name) {
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('selectedColor').textContent = name;
}

function selectSize(el) {
  if (el.classList.contains('disabled')) return;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function changeDetailQty(delta) {
  const input = document.getElementById('detailQty');
  if (!input) return;
  const val = Math.max(1, Math.min(10, parseInt(input.value) + delta));
  input.value = val;
}

function addToCartDetail(id) {
  const qty = parseInt(document.getElementById('detailQty')?.value) || 1;
  addToCart(id, qty);
}

function buyNow(id) {
  addToCart(id);
  showToast('<i class="fas fa-bolt"></i> Proceeding to checkout…', 'success');
}

/* ============================================
   DETAIL PAGE TABS
   ============================================ */
function initDetailTabs() {
  document.querySelectorAll('.detail-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.detail-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.detail-tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab)?.classList.add('active');
    });
  });
}

/* ============================================
   CONTACT FORM
   ============================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    if (success) success.style.display = 'block';
    showToast('<i class="fas fa-check-circle"></i> Message sent successfully!', 'success');
  });
}

/* ============================================
   INIT ALL
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Fix any element wider than viewport at runtime
  const vw = document.documentElement.clientWidth;
  document.querySelectorAll('*').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.right > vw + 1) {
      const style = window.getComputedStyle(el);
      const pos = style.position;
      // Only clamp non-fixed/absolute positioned elements
      if (pos !== 'fixed' && pos !== 'absolute') {
        el.style.maxWidth = '100%';
        el.style.overflowX = 'hidden';
      }
    }
  });
  updateCartUI();
  updateWishlistCount();
  initHeaderScroll();
  initMobileNav();
  initCartEvents();
  initSearch();
  initAnnouncement();
  initNewsletter();
  initHeroSlider();
  initCountdown();
  initProductTabs();
  renderFeaturedProducts();
  renderArrivals();
  initShopPage();
  initProductDetail();
  initDetailTabs();
  initContactForm();
  observeFadeIn();

  // Arrivals slider arrows
  document.getElementById('arrPrev')?.addEventListener('click', () => slideArrivals(-1));
  document.getElementById('arrNext')?.addEventListener('click', () => slideArrivals(1));
});
