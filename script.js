// ---------- Product data ----------
const flashProducts = [
  { emoji: '🎧', name: 'Headphone Wireless Bass Pro Noise Cancelling', price: 299000, old: 599000, discount: 50, sold: 72, stock: 100, rating: 4.8 },
  { emoji: '⌚', name: 'Smartwatch Sport Waterproof Heart Rate Monitor', price: 349000, old: 799000, discount: 56, sold: 48, stock: 80, rating: 4.7 },
  { emoji: '📱', name: 'Smartphone 5G RAM 8GB ROM 256GB AMOLED', price: 2499000, old: 3999000, discount: 38, sold: 24, stock: 50, rating: 4.9 },
  { emoji: '🎮', name: 'Gaming Controller Wireless RGB untuk PC/Console', price: 449000, old: 699000, discount: 36, sold: 35, stock: 60, rating: 4.6 },
  { emoji: '💻', name: 'Laptop Stand Aluminium Foldable Adjustable', price: 129000, old: 249000, discount: 48, sold: 88, stock: 100, rating: 4.8 }
];

const products = [
  { cat: 'elektronik', emoji: '📷', name: 'Kamera Mirrorless 4K dengan Lensa Kit 15-45mm', price: 6499000, old: 7999000, discount: 19, rating: 4.9, sold: 120 },
  { cat: 'fashion', emoji: '👟', name: 'Sepatu Sneakers Pria Running Shoes Breathable', price: 299000, old: 499000, discount: 40, rating: 4.7, sold: 850 },
  { cat: 'rumah', emoji: '🛋️', name: 'Sofa 2 Dudukan Minimalis Modern Ruang Tamu', price: 2799000, old: 3499000, discount: 20, rating: 4.8, sold: 45 },
  { cat: 'kecantikan', emoji: '💄', name: 'Paket Skincare Lengkap 7 Step Whitening', price: 189000, old: 350000, discount: 46, rating: 4.9, sold: 1200 },
  { cat: 'elektronik', emoji: '🔊', name: 'Speaker Bluetooth Portable Waterproof Bass Boost', price: 249000, old: 399000, discount: 37, rating: 4.6, sold: 420 },
  { cat: 'fashion', emoji: '👜', name: 'Tas Ransel Wanita Kulit PU Multifungsi Elegan', price: 159000, old: 299000, discount: 47, rating: 4.7, sold: 680 },
  { cat: 'rumah', emoji: '🍳', name: 'Air Fryer 5 Liter Digital Touchscreen Low Oil', price: 699000, old: 1099000, discount: 36, rating: 4.8, sold: 320 },
  { cat: 'kecantikan', emoji: '💅', name: 'Set Alat Manicure Pedicure Lengkap 12 in 1', price: 89000, old: 179000, discount: 50, rating: 4.5, sold: 540 },
  { cat: 'elektronik', emoji: '⌨️', name: 'Keyboard Mechanical RGB Gaming Blue Switch', price: 599000, old: 899000, discount: 33, rating: 4.8, sold: 210 },
  { cat: 'fashion', emoji: '👚', name: 'Kaos Oversize Unisex Cotton Combed 30s Premium', price: 79000, old: 129000, discount: 39, rating: 4.6, sold: 1500 }
];

// ---------- Rupiah formatter ----------
const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');

// ---------- Render product cards ----------
function renderFlash(product) {
  const pct = Math.round((product.sold / product.stock) * 100);
  return `
    <article class="product">
      <div class="product-img">
        <span>${product.emoji}</span>
        <span class="discount-badge">-${product.discount}%</span>
        <button class="wishlist" aria-label="Tambah ke wishlist">♡</button>
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price-row">
          <span class="product-price">${rupiah(product.price)}</span>
          <span class="product-price-old">${rupiah(product.old)}</span>
        </div>
        <div class="stock-bar"><div class="stock-fill" style="width:${pct}%"></div></div>
        <div class="stock-text">🔥 Terjual ${product.sold} / ${product.stock}</div>
      </div>
    </article>
  `;
}

function renderProduct(product) {
  return `
    <article class="product" data-cat="${product.cat}">
      <div class="product-img">
        <span>${product.emoji}</span>
        <span class="discount-badge">-${product.discount}%</span>
        <button class="wishlist" aria-label="Tambah ke wishlist">♡</button>
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price-row">
          <span class="product-price">${rupiah(product.price)}</span>
          <span class="product-price-old">${rupiah(product.old)}</span>
        </div>
        <div class="product-meta">
          <span class="rating">★ ${product.rating}</span>
          <span>•</span>
          <span>Terjual ${product.sold}+</span>
        </div>
      </div>
    </article>
  `;
}

document.getElementById('flash-products').innerHTML = flashProducts.map(renderFlash).join('');

const recoEl = document.getElementById('reco-products');
function renderProducts(filter = 'all') {
  const list = filter === 'all' ? products : products.filter(p => p.cat === filter);
  recoEl.innerHTML = list.map(renderProduct).join('');
}
renderProducts();

// ---------- Filters ----------
document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    renderProducts(chip.dataset.filter);
  });
});

// ---------- Wishlist toggle (event delegation) ----------
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.wishlist');
  if (!btn) return;
  e.stopPropagation();
  const active = btn.classList.toggle('is-active');
  btn.textContent = active ? '♥' : '♡';
  btn.style.color = active ? '#ff4d2e' : '';
  btn.style.background = active ? '#fff' : '';
});

// ---------- Countdown ----------
(function countdown() {
  let total = 2 * 3600 + 45 * 60 + 10; // 02:45:10
  const h = document.getElementById('cd-h');
  const m = document.getElementById('cd-m');
  const s = document.getElementById('cd-s');
  const pad = (n) => String(n).padStart(2, '0');

  function tick() {
    if (total <= 0) total = 24 * 3600; // reset
    const hh = Math.floor(total / 3600);
    const mm = Math.floor((total % 3600) / 60);
    const ss = total % 60;
    h.textContent = pad(hh);
    m.textContent = pad(mm);
    s.textContent = pad(ss);
    total -= 1;
  }
  tick();
  setInterval(tick, 1000);
})();
