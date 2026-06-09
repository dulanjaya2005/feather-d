/* ============================================================
   FEATHERS_D — main.js
   Real Unsplash product images + FA icons + full interactivity
   ============================================================ */

/* ── PRODUCT DATA ── */
const PRODUCTS = [
  {
    id: 1,
    name: "Shadow Series Oversized",
    category: "Casual Shirts",
    price: 4500,
    oldPrice: 5800,
    badge: "Sale",
    rating: 4.8,
    reviews: 124,
    desc: "Dark-toned oversized cotton shirt with a relaxed silhouette. Crafted from breathable 100% cotton with subtle texture.",
    images: [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S","M","L","XL"],
    tags: ["oversized","dark","casual"]
  },
  {
    id: 2,
    name: "Linen Luxe Button-Up",
    category: "Linen Shirts",
    price: 5200,
    oldPrice: null,
    badge: "New",
    rating: 4.9,
    reviews: 86,
    desc: "Premium linen construction for all-day comfort in the Sri Lankan heat. Relaxed fit with a clean-cut collar.",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S","M","L","XL"],
    tags: ["linen","casual","summer"]
  },
  {
    id: 3,
    name: "Urban Minimal Slim",
    category: "Casual Shirts",
    price: 3800,
    oldPrice: null,
    badge: "Bestseller",
    rating: 4.7,
    reviews: 203,
    desc: "A modern minimalist shirt with a slim fit and subtle herringbone weave. Your everyday essential, elevated.",
    images: [
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S","M","L","XL"],
    tags: ["minimal","slim","casual"]
  },
  {
    id: 4,
    name: "Vintage Wash Polo",
    category: "Casual Shirts",
    price: 3200,
    oldPrice: 4200,
    badge: "Sale",
    rating: 4.6,
    reviews: 97,
    desc: "Garment-washed polo with a lived-in vintage feel. The collar keeps its shape through countless wears.",
    images: [
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S","M","L","XL"],
    tags: ["polo","vintage","casual"]
  },
  {
    id: 5,
    name: "Coastal Print Resort",
    category: "Printed Shirts",
    price: 4800,
    oldPrice: null,
    badge: "New",
    rating: 4.8,
    reviews: 54,
    desc: "Resort-ready tropical print shirt with a breezy open-weave cotton blend. Beach to bar in seconds.",
    images: [
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S","M","L","XL"],
    tags: ["print","resort","casual"]
  },
  {
    id: 6,
    name: "Noir Mandarin Collar",
    category: "Solid Shirts",
    price: 4200,
    oldPrice: null,
    badge: null,
    rating: 4.9,
    reviews: 71,
    desc: "A refined mandarin collar in jet black. 100% premium cotton. Minimal. Sharp. Unmistakable.",
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S","M","L","XL"],
    tags: ["solid","mandarin","formal"]
  },
  {
    id: 7,
    name: "Heritage Oxford",
    category: "Casual Shirts",
    price: 5500,
    oldPrice: null,
    badge: "Limited",
    rating: 4.7,
    reviews: 38,
    desc: "Classic Oxford weave in a contemporary cut. The shirt that bridges heritage craft and modern silhouette.",
    images: [
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S","M","L","XL"],
    tags: ["oxford","heritage","classic"]
  },
  {
    id: 8,
    name: "Havana Stripe Linen",
    category: "Linen Shirts",
    price: 4900,
    oldPrice: 6000,
    badge: "Sale",
    rating: 4.8,
    reviews: 62,
    desc: "Earthy stripe pattern on lightweight linen. A warm-weather staple that stays crisp through the day.",
    images: [
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S","M","L","XL"],
    tags: ["linen","stripe","summer"]
  }
];

/* ── CART STATE ── */
let cart = [];
let currentProduct = null;
let selectedSize   = null;

/* ── HELPERS ── */
const fmt = (n) => `LKR ${n.toLocaleString()}`;

function stars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    '<i class="fa fa-star"></i>'.repeat(full) +
    (half ? '<i class="fa fa-star-half-stroke"></i>' : '') +
    '<i class="fa fa-regular fa-star"></i>'.repeat(empty)
  );
}

/* ── PRODUCT CARD HTML ── */
function buildCard(p) {
  const badgeHtml = p.badge
    ? `<span class="product-badge ${p.badge.toLowerCase()}">${p.badge}</span>`
    : '';
  const oldPriceHtml = p.oldPrice
    ? `<span class="old-price">${fmt(p.oldPrice)}</span>`
    : '';
  return `
    <div class="product-card reveal" onclick="openProduct(${p.id})">
      <div class="product-img">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy"/>
        ${badgeHtml}
        <div class="product-actions">
          <button class="product-action-btn" title="Add to Cart" onclick="event.stopPropagation();quickAdd(${p.id})">
            <i class="fa fa-bag-shopping"></i>
          </button>
          <button class="product-action-btn" title="Quick View" onclick="event.stopPropagation();openProduct(${p.id})">
            <i class="fa fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <p>${p.category}</p>
        <h3>${p.name}</h3>
        <div class="product-price-row">
          <div class="product-price">${oldPriceHtml}${fmt(p.price)}</div>
          <div class="product-rating">${stars(p.rating)} <span>${p.reviews}</span></div>
        </div>
      </div>
    </div>
  `;
}

/* ── RENDER GRIDS ── */
function renderFeatured() {
  const el = document.getElementById('featuredGrid');
  if (!el) return;
  el.innerHTML = PRODUCTS.slice(0, 4).map(buildCard).join('');
  observeReveal();
}

function renderShop() {
  const el = document.getElementById('shopGrid');
  if (!el) return;
  el.innerHTML = PRODUCTS.map(buildCard).join('');
  document.querySelector('.shop-count strong').textContent = `${PRODUCTS.length} products`;
  observeReveal();
}

/* ── PRODUCT DETAIL ── */
function openProduct(id) {
  currentProduct = PRODUCTS.find(p => p.id === id);
  if (!currentProduct) return;
  selectedSize = null;

  const p = currentProduct;
  const thumbsHtml = p.images.map((src, i) => `
    <div class="product-detail-thumb ${i === 0 ? 'active' : ''}" onclick="switchImg(${i})">
      <img src="${src}" alt="${p.name} ${i+1}" loading="lazy"/>
    </div>
  `).join('');

  const sizesHtml = p.sizes.map(s => `
    <button class="size-btn" onclick="selectSize('${s}',this)">${s}</button>
  `).join('');

  const oldPrice = p.oldPrice
    ? `<span style="font-size:1rem;color:var(--gray2);text-decoration:line-through;margin-right:10px;">${fmt(p.oldPrice)}</span>`
    : '';

  document.getElementById('productDetail').innerHTML = `
    <div class="product-detail-imgs">
      <div class="product-detail-main-img" id="mainImg">
        <img src="${p.images[0]}" alt="${p.name}" id="mainImgEl"/>
      </div>
      <div class="product-detail-thumbs">${thumbsHtml}</div>
    </div>
    <div class="product-detail-info">
      <span class="eyebrow">${p.category}</span>
      <h1>${p.name}</h1>
      <div class="product-detail-price">${oldPrice}${fmt(p.price)}</div>
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:20px;">
        <div class="product-rating">${stars(p.rating)}</div>
        <span style="font-size:0.78rem;color:var(--gray);">${p.rating} (${p.reviews} reviews)</span>
      </div>
      <p class="product-detail-desc">${p.desc}</p>
      <p class="size-label">Select Size</p>
      <div class="size-buttons">${sizesHtml}</div>
      <div class="detail-cta-row">
        <button class="btn btn-gold" onclick="addToCartDetail()">
          <i class="fa fa-bag-shopping"></i> Add to Cart
        </button>
        <a href="https://wa.me/94770857264?text=Hi! I'm interested in the ${encodeURIComponent(p.name)}" target="_blank" class="btn btn-outline">
          <i class="fab fa-whatsapp"></i> Order via WhatsApp
        </a>
      </div>
    </div>
  `;

  // Related products
  const related = PRODUCTS.filter(q => q.id !== id).slice(0, 4);
  document.getElementById('relatedGrid').innerHTML = related.map(buildCard).join('');

  showPage('product');
  observeReveal();
}

function switchImg(idx) {
  const p = currentProduct;
  document.getElementById('mainImgEl').src = p.images[idx];
  document.querySelectorAll('.product-detail-thumb').forEach((el, i) => {
    el.classList.toggle('active', i === idx);
  });
}

function selectSize(s, btn) {
  selectedSize = s;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function addToCartDetail() {
  if (!selectedSize) {
    showToast('Please select a size first');
    return;
  }
  addToCart(currentProduct, selectedSize);
}

/* ── CART ── */
function quickAdd(id) {
  const p = PRODUCTS.find(q => q.id === id);
  addToCart(p, 'M');
}

function addToCart(product, size) {
  const key = `${product.id}-${size}`;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ key, product, size, qty: 1 });
  }
  updateCartUI();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(key) {
  cart = cart.filter(i => i.key !== key);
  updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = fmt(total);

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <i class="fa fa-bag-shopping"></i>
        <p>Your cart is empty</p>
      </div>`;
    footerEl.style.display = 'none';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.product.images[0]}" alt="${item.product.name}"/>
      </div>
      <div class="cart-item-info">
        <h4>${item.product.name}</h4>
        <p>Size: ${item.size} &nbsp;·&nbsp; Qty: ${item.qty}</p>
        <div class="cart-item-price">${fmt(item.product.price * item.qty)}</div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.key}')">
          <i class="fa fa-trash-can"></i> Remove
        </button>
      </div>
    </div>
  `).join('');
  footerEl.style.display = 'block';
}

function checkoutWhatsApp() {
  if (cart.length === 0) return;
  const lines = cart.map(i =>
    `• ${i.product.name} (Size: ${i.size} x${i.qty}) — ${fmt(i.product.price * i.qty)}`
  ).join('\n');
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const msg = `Hi Feathers_D! I'd like to place an order:\n\n${lines}\n\nTotal: ${fmt(total)}\n\nPlease confirm availability and delivery details.`;
  window.open(`https://wa.me/94770857264?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ── CART OPEN / CLOSE ── */
function openCart() {
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function closeCartOnOverlay(e) {
  if (e.target === document.getElementById('cartOverlay')) closeCart();
}

/* ── PAGE NAVIGATION ── */
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${name}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navLink = document.getElementById(`nav-${name}`);
  if (navLink) navLink.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
  observeReveal();
}

function navTo(page) {
  toggleMobileMenu();
  showPage(page);
}

/* ── MOBILE MENU ── */
function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

/* ── PRICE RANGE ── */
function updatePrice(val) {
  document.getElementById('priceMax').textContent = `LKR ${parseInt(val).toLocaleString()}`;
}

/* ── CONTACT FORM ── */
function submitForm() {
  const name  = document.querySelector('#page-contact input[type="text"]').value.trim();
  const phone = document.querySelector('#page-contact input[type="tel"]').value.trim();
  const msg   = document.querySelector('#page-contact textarea').value.trim();
  if (!name || !phone || !msg) {
    showToast('Please fill in all fields');
    return;
  }
  const wa = `Hi Feathers_D! My name is ${name} (${phone}).\n\n${msg}`;
  window.open(`https://wa.me/94770857264?text=${encodeURIComponent(wa)}`, '_blank');
  showToast('Redirecting to WhatsApp…');
}

/* ── TOAST ── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ── SCROLL: NAVBAR ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

/* ── REVEAL ON SCROLL ── */
function observeReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal:not(.visible)').forEach(el => io.observe(el));
}

/* ── HERO BG ZOOM ── */
function initHeroBg() {
  setTimeout(() => {
    const bg = document.querySelector('.hero-bg');
    if (bg) bg.classList.add('zoomed');
  }, 100);
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  renderShop();
  observeReveal();
  initHeroBg();
});
