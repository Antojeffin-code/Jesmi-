/* ===================================================
   JESMI ÉLITE — Master JavaScript
   =================================================== */

// ===== PRODUCT DATA =====
const products = [
  { id:1, name:"Royal Silk Lehenga", price:4299, mrp:7999, off:46, category:"ethnic", badge:"new", rating:4.9, reviews:128, sizes:["XS","S","M","L","XL"], img:"images/category_ethnic.png" },
  { id:2, name:"Midnight Velvet Gown", price:3799, mrp:6500, off:42, category:"western", badge:"trending", rating:4.8, reviews:94, sizes:["S","M","L","XL"], img:"images/category_western.png" },
  { id:3, name:"Festive Banarasi Saree", price:2999, mrp:4999, off:40, category:"ethnic", badge:"limited", rating:5.0, reviews:76, sizes:["Free Size"], img:"images/products_collection.png" },
  { id:4, name:"Fusion Crop & Palazzo Set", price:1899, mrp:3200, off:41, category:"fusion", badge:"new", rating:4.7, reviews:52, sizes:["XS","S","M","L"], img:"images/brand_story_banner.png" },
  { id:5, name:"Pearl Drop Necklace Set", price:1299, mrp:2499, off:48, category:"jewellery", badge:"trending", rating:4.9, reviews:203, sizes:["Free Size"], img:"images/hero_fashion.png" },
  { id:6, name:"Luxe Quilted Handbag", price:2599, mrp:4500, off:42, category:"bags", badge:"new", rating:4.6, reviews:67, sizes:["One Size"], img:"images/products_collection.png" },
  { id:7, name:"Embroidered Sharara Suit", price:3499, mrp:5999, off:42, category:"ethnic", badge:"limited", rating:4.8, reviews:89, sizes:["S","M","L","XL","XXL"], img:"images/category_ethnic.png" },
  { id:8, name:"Party Sequin Bodycon Dress", price:2199, mrp:3800, off:42, category:"western", badge:"trending", rating:4.7, reviews:115, sizes:["XS","S","M","L"], img:"images/category_western.png" },
];

const testimonials = [
  { name:"Priya S.", location:"Mumbai", stars:5, quote:"Jesmi Élite completely changed my wardrobe! The quality is unbelievable for the price. My Banarasi saree got so many compliments at the wedding. 💜" },
  { name:"Ananya R.", location:"Bangalore", stars:5, quote:"The packaging is gorgeous and delivery was super fast! The lehenga fits like a dream. Definitely ordering again!" },
  { name:"Shreya M.", location:"Delhi", stars:5, quote:"I've shopped from many fashion brands but JE is on another level. The festive collection is breathtaking. 10/10 recommend!" },
  { name:"Kavitha N.", location:"Chennai", stars:5, quote:"The customer support team is so helpful! They helped me pick the perfect size. The dress looks even better in person." },
  { name:"Roshni P.", location:"Hyderabad", stars:5, quote:"Finally a brand for ALL women! I'm a plus-size and the fit guide was so accurate. Beautifully made outfits. Thank you Jesmi! 🙏" },
  { name:"Deepa K.", location:"Pune", stars:5, quote:"Ordered the midnight gown for my anniversary dinner. My husband was stunned! The fabric is so luxurious and silky. Love it!" },
];

// ===== WISHLIST & CART STATE =====
let wishlist = JSON.parse(localStorage.getItem('jeWishlist') || '[]');
let cart = JSON.parse(localStorage.getItem('jeCart') || '[]');

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNavbar();
  initMobileMenu();
  initSearch();
  initScrollReveal();
  renderProducts();
  renderBestsellers();
  renderTestimonials();
  initSlider();
  initParticles();
  initDragScroll();
  updateBadges();
  checkCookieBanner();
});

// ===== CUSTOM CURSOR =====
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px'; follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .product-card, .category-card, .quiz-opt, .bento-cell').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('hovered'); follower.classList.add('hovered'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('hovered'); follower.classList.remove('hovered'); });
  });
}

// ===== NAVBAR SCROLL =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }, { passive: true });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobileMenuOverlay');
  const closeBtn = document.getElementById('overlayClose');
  if (!hamburger || !overlay) return;

  hamburger.addEventListener('click', () => overlay.classList.add('open'));
  closeBtn && closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
}

// ===== SEARCH =====
function initSearch() {
  const toggle = document.getElementById('searchToggle');
  const overlay = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('searchClose');
  const input = document.getElementById('searchInput');
  const mobSearch = document.getElementById('mobSearch');
  if (!overlay) return;

  const openSearch = () => { overlay.classList.add('open'); setTimeout(() => input && input.focus(), 100); };
  const closeSearch = () => overlay.classList.remove('open');

  toggle && toggle.addEventListener('click', openSearch);
  closeBtn && closeBtn.addEventListener('click', closeSearch);
  mobSearch && mobSearch.addEventListener('click', e => { e.preventDefault(); openSearch(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
  });
}

function doSearch(term) {
  window.location.href = `collections.html?q=${encodeURIComponent(term)}`;
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-section');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  elements.forEach(el => io.observe(el));
}

// ===== RENDER PRODUCTS =====
function renderProducts(containerId = 'productsGrid', items = products.slice(0, 8)) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = items.map(p => createProductCard(p)).join('');
  attachProductEvents();
}

function createProductCard(p, showBestLabel = false) {
  const inWish = wishlist.includes(p.id);
  const badgeClass = { new: 'badge-new', trending: 'badge-trending', limited: 'badge-limited', sale: 'badge-sale' }[p.badge] || 'badge-new';
  const badgeLabel = { new: '✨ New', trending: '🔥 Trending', limited: '⚡ Limited', sale: '🏷️ Sale' }[p.badge] || 'New';
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 ? '½' : '');
  const sizesHtml = p.sizes.map(s => `<span class="size-chip">${s}</span>`).join('');
  const bestLabelHtml = showBestLabel ? `<div class="most-loved-badge">🔥 Most Loved</div>` : '';

  return `
  <div class="product-card" data-id="${p.id}">
    <div class="product-img-wrap">
      ${bestLabelHtml}
      <span class="product-badge ${badgeClass}">${badgeLabel}</span>
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
      <div class="product-actions">
        <button class="action-btn wishlist-btn ${inWish ? 'wishlisted' : ''}" data-id="${p.id}" title="Wishlist">
          <i class="fa${inWish ? 's' : 'r'} fa-heart" id="heart-${p.id}"></i>
        </button>
        <button class="action-btn" onclick="openQuickView(${p.id})" title="Quick View">
          <i class="fas fa-eye"></i>
        </button>
      </div>
      <div class="quick-view-btn" onclick="openQuickView(${p.id})">⚡ Quick View</div>
    </div>
    <div class="product-info">
      <p class="product-name">${p.name}</p>
      <div class="product-ratings">
        <span class="stars">${'★'.repeat(Math.floor(p.rating))}</span>
        <span class="review-count">(${p.reviews})</span>
      </div>
      <div class="product-price">
        <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
        <span class="price-original">₹${p.mrp.toLocaleString('en-IN')}</span>
        <span class="price-off">${p.off}% off</span>
      </div>
      <div class="product-sizes">${sizesHtml}</div>
    </div>
  </div>`;
}

function attachProductEvents() {
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleWishlist(id, btn);
    });
  });
}

function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    btn && btn.classList.remove('wishlisted');
    if (btn) btn.querySelector('i').className = 'far fa-heart';
  } else {
    wishlist.push(id);
    btn && btn.classList.add('wishlisted');
    if (btn) btn.querySelector('i').className = 'fas fa-heart';
    showToast('💜 Added to Wishlist!');
  }
  localStorage.setItem('jeWishlist', JSON.stringify(wishlist));
  updateBadges();
}

function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, qty: 1 });
  localStorage.setItem('jeCart', JSON.stringify(cart));
  updateBadges();
  showToast('🛍️ Added to Cart!');
}

function updateBadges() {
  const wBadge = document.getElementById('wishlistBadge');
  const cBadge = document.getElementById('cartBadge');
  if (wBadge) wBadge.textContent = wishlist.length || '';
  if (cBadge) cBadge.textContent = cart.reduce((s, c) => s + c.qty, 0) || '';
}

// ===== BESTSELLERS SLIDER =====
function renderBestsellers() {
  const track = document.getElementById('sliderTrack');
  if (!track) return;
  const bestsellerIds = [1, 2, 5, 6, 3, 8, 4, 7];
  const items = bestsellerIds.map(id => products.find(p => p.id === id)).filter(Boolean);
  track.innerHTML = items.map(p => createProductCard(p, true)).join('');
  attachProductEvents();
}

function initSlider() {
  const track = document.getElementById('sliderTrack');
  const left = document.getElementById('sliderLeft');
  const right = document.getElementById('sliderRight');
  if (!track) return;

  const scrollAmt = 280;
  left && left.addEventListener('click', () => track.scrollBy({ left: -scrollAmt, behavior: 'smooth' }));
  right && right.addEventListener('click', () => track.scrollBy({ left: scrollAmt, behavior: 'smooth' }));

  // Drag scroll
  let isDown = false, startX, scrollLeft;
  track.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; track.style.cursor = 'grabbing'; });
  track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mouseup', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mousemove', e => { if (!isDown) return; e.preventDefault(); const x = e.pageX - track.offsetLeft; track.scrollLeft = scrollLeft - (x - startX); });
}

// ===== TESTIMONIALS =====
function renderTestimonials() {
  const track = document.getElementById('marqueeTrack');
  if (!track) return;
  const doubled = [...testimonials, ...testimonials];
  track.innerHTML = doubled.map(t => `
    <div class="testimonial-card">
      <div class="t-stars">${'★'.repeat(t.stars)}</div>
      <p class="t-quote">"${t.quote}"</p>
      <div class="t-author">
        <div class="t-avatar">${t.name[0]}</div>
        <div>
          <p class="t-name">${t.name}</p>
          <p class="t-location">📍 ${t.location}</p>
        </div>
      </div>
    </div>`).join('');
}

// ===== PARTICLE ANIMATION =====
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function createParticle() {
    return {
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.5, vy: -Math.random() * 0.8 - 0.2,
      r: Math.random() * 2.5 + 0.5, alpha: Math.random() * 0.6 + 0.2,
      color: Math.random() > 0.5 ? '#9B30FF' : '#C0C0C0',
      phase: Math.random() * Math.PI * 2,
    };
  }

  for (let i = 0; i < 120; i++) particles.push(createParticle());

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, W, H);
    frame++;
    particles.forEach(p => {
      p.x += p.vx + Math.sin(frame * 0.01 + p.phase) * 0.3;
      p.y += p.vy;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, '0');
      ctx.shadowBlur = 8; ctx.shadowColor = p.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ===== DRAG SCROLL for CATEGORIES =====
function initDragScroll() {
  document.querySelectorAll('.categories-scroll').forEach(el => {
    let isDown = false, startX, scrollLeft;
    el.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft; });
    el.addEventListener('mouseleave', () => isDown = false);
    el.addEventListener('mouseup', () => isDown = false);
    el.addEventListener('mousemove', e => { if (!isDown) return; e.preventDefault(); const x = e.pageX - el.offsetLeft; el.scrollLeft = scrollLeft - (x - startX); });
  });
}

// ===== QUICK VIEW MODAL =====
function openQuickView(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const modal = document.getElementById('quickViewModal');
  const content = document.getElementById('modalContent');
  const badgeClass = { new: 'badge-new', trending: 'badge-trending', limited: 'badge-limited', sale: 'badge-sale' }[p.badge] || 'badge-new';
  const badgeLabel = { new: '✨ New', trending: '🔥 Trending', limited: '⚡ Limited', sale: '🏷️ Sale' }[p.badge] || 'New';

  content.innerHTML = `
    <div class="modal-img"><img src="${p.img}" alt="${p.name}" /></div>
    <div class="modal-details">
      <span class="product-badge ${badgeClass} modal-badge">${badgeLabel}</span>
      <h2 class="modal-product-name">${p.name}</h2>
      <div class="product-ratings">
        <span class="stars">${'★'.repeat(Math.floor(p.rating))}</span>
        <span class="review-count">${p.rating} (${p.reviews} reviews)</span>
      </div>
      <div class="modal-price product-price">
        <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
        <span class="price-original">₹${p.mrp.toLocaleString('en-IN')}</span>
        <span class="price-off">${p.off}% off</span>
      </div>
      <div>
        <p class="modal-size-label">Select Size:</p>
        <div class="modal-sizes">${p.sizes.map(s => `<span class="size-chip" onclick="this.classList.toggle('selected')">${s}</span>`).join('')}</div>
      </div>
      <div class="modal-ctas">
        <button class="btn-primary glow-btn" onclick="addToCart(${p.id}); closeQuickView();" style="justify-content:center;">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
        <a href="product.html?id=${p.id}" class="btn-ghost" style="justify-content:center;">
          View Full Details <i class="fas fa-arrow-right"></i>
        </a>
      </div>
      <p style="font-size:0.76rem;color:var(--text-muted);margin-top:8px;">🚚 Free shipping above ₹999 &nbsp;|&nbsp; 🔄 Easy 15-day returns</p>
    </div>`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  document.getElementById('quickViewModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('quickViewModal') && document.getElementById('quickViewModal').addEventListener('click', e => {
  if (e.target === document.getElementById('quickViewModal')) closeQuickView();
});

// ===== STYLE QUIZ =====
const quizAnswers = {};
let currentStep = 1;

function startQuiz() {
  document.getElementById('quizIntro').style.display = 'none';
  document.getElementById('quizQuestions').style.display = 'block';
  document.getElementById('step1').style.display = 'block';
}

function selectQuizOpt(btn, q) {
  const parent = btn.closest('.quiz-step');
  parent.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  quizAnswers[q] = btn.dataset.val;

  setTimeout(() => {
    if (currentStep < 3) {
      document.getElementById(`step${currentStep}`).style.display = 'none';
      currentStep++;
      document.getElementById(`step${currentStep}`).style.display = 'block';
    } else {
      showQuizResult();
    }
  }, 400);
}

function showQuizResult() {
  document.getElementById('quizQuestions').style.display = 'none';
  const result = document.getElementById('quizResult');
  const titleEl = document.getElementById('resultTitle');
  const textEl = document.getElementById('resultText');
  const linkEl = document.getElementById('resultLink');

  const cat = quizAnswers.q1 || 'ethnic';
  const occ = quizAnswers.q2 || 'festive';

  const titles = { ethnic: 'Regal & Traditional Queen 👑', western: 'Bold & Modern Diva ✨', fusion: 'Fusion Chic Star 🌟' };
  titleEl.textContent = `You're a ${titles[cat] || 'Style Queen'} !`;
  textEl.textContent = `Curated picks for your ${occ} occasion — let's find your perfect look!`;
  linkEl.href = `collections.html?cat=${cat}&occ=${occ}`;

  result.style.display = 'block';
}

function resetQuiz() {
  currentStep = 1;
  Object.keys(quizAnswers).forEach(k => delete quizAnswers[k]);
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizIntro').style.display = 'block';
  document.querySelectorAll('.quiz-step').forEach(s => s.style.display = 'none');
  document.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('selected'));
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  const email = input ? input.value : '';
  showToast(`✅ Welcome to Jesmi Élite, ${email}! Check your inbox.`);
  if (input) input.value = '';
}

// ===== TOAST =====
function showToast(msg, duration = 3000) {
  let toast = document.getElementById('jeToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'jeToast';
    toast.style.cssText = `
      position:fixed;bottom:80px;left:50%;transform:translateX(-50%) translateY(16px);
      background:rgba(17,0,32,0.96);border:1px solid rgba(155,48,255,0.4);
      backdrop-filter:blur(20px);color:#fff;padding:14px 24px;border-radius:12px;
      font-size:0.88rem;z-index:9999;opacity:0;transition:all 0.35s;
      box-shadow:0 4px 24px rgba(155,48,255,0.3);pointer-events:none;white-space:nowrap;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(16px)';
  }, duration);
}

// ===== COOKIE BANNER =====
function checkCookieBanner() {
  if (!localStorage.getItem('jeCookies')) {
    setTimeout(() => document.getElementById('cookieBanner') && document.getElementById('cookieBanner').classList.remove('hidden'), 1500);
  } else {
    document.getElementById('cookieBanner') && document.getElementById('cookieBanner').classList.add('hidden');
  }
}
function acceptCookies() { localStorage.setItem('jeCookies', 'accepted'); document.getElementById('cookieBanner').classList.add('hidden'); }
function declineCookies() { localStorage.setItem('jeCookies', 'declined'); document.getElementById('cookieBanner').classList.add('hidden'); }
