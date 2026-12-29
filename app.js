/* ===========================
   QUANTO - App
   =========================== */

// ---------- DATA ----------
const CATEGORIES = [
  { name: "Fruits & Vegetables", img: "https://cdn.zeptonow.com/production/cms/category/38047553-95f3-47c6-a1ff-4794e1227d3a.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "fresh" },
  { name: "Dairy, Bread & Eggs", img: "https://cdn.zeptonow.com/production/cms/category/474e6e58-1894-4378-86f1-168cc7266d1a.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "fresh" },
  { name: "Atta, Rice, Oil & Dals", img: "https://cdn.zeptonow.com/production/cms/category/dc4a299d-521f-4a64-8205-c5ba8e1d13e3.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "home" },
  { name: "Meat, Fish & Eggs", img: "https://cdn.zeptonow.com/production/cms/category/229a0614-71cc-410d-9242-88bcc1b4d0e7.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "fresh" },
  { name: "Masala & Dry Fruits", img: "https://cdn.zeptonow.com/production/cms/category/8d4d3977-5197-49d9-9867-8a670524e48b.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "home" },
  { name: "Breakfast & Sauces", img: "https://cdn.zeptonow.com/production/cms/category/ab241d87-da5b-4830-b38f-1a6cd30d0d41.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "home" },
  { name: "Packaged Food", img: "https://cdn.zeptonow.com/production/cms/category/3b0ce887-3b38-4450-b7da-9da0ad8b799d.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "all" },
  { name: "Tea, Coffee & More", img: "https://cdn.zeptonow.com/production/cms/category/f078a8dc-a9b6-41a6-9c6f-721d4892b8ee.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "cafe" },
  { name: "Ice Creams & More", img: "https://cdn.zeptonow.com/production/cms/category/db346f5e-644f-426a-85af-92d707e086ac.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "cafe" },
  { name: "Frozen Food", img: "https://cdn.zeptonow.com/production/cms/category/366e5b7d-2028-4935-b9f1-75bfa085c3d7.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "fresh" },
  { name: "Cold Drinks & Juices", img: "https://cdn.zeptonow.com/production/cms/category/42360a5c-b732-4979-8a9b-4e6af192b6d9.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "cafe" },
  { name: "Munchies", img: "https://cdn.zeptonow.com/production/cms/category/90b2faee-1461-465a-a8c6-8c84716dd7dc.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "all" },
  { name: "Sweet Cravings", img: "https://cdn.zeptonow.com/production/cms/category/ec7b14c6-2640-4165-b3ae-68c09a249ae0.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "cafe" },
  { name: "Biscuits & Cookies", img: "https://cdn.zeptonow.com/production/cms/category/9b88fff5-73f5-46fd-999f-1622db4203d7.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "all" },
  { name: "Makeup & Beauty", img: "https://cdn.zeptonow.com/production/cms/category/d6c3e4f7-3d3c-4f3c-9d2a-3f3a6e0a6b2b.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "beauty" },
  { name: "Bath & Body", img: "https://cdn.zeptonow.com/production/cms/category/4e8f4b1b-6d6e-4d4d-9f0d-1e2f3a4b5c6d.png?tr=f-webp,w-200,h-200,cm-extract,x-0,y-0", tab: "beauty" },
];

const PRODUCTS = [
  // Bestsellers
  { id: "p1", name: "Nescafe Classic Instant Coffee", size: "90 g", price: 315, mrp: 350, discount: "10%", category: "cafe", shelf: "bestsellers", img: "https://cdn.zeptonow.com/production/ik-seo/tr:w-350,ar-1200-1200,pr-true,f-auto,q-40,dpr-2/cms/product_variant/4e3d2e2d-2f1a-4a2a-9a3a-1b2c3d4e5f6a/Nescafe-Classic-Instant-Coffee-Powder.jpeg", fallback: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop" },
  { id: "p2", name: "Amul Taaza Homogenised Toned Milk", size: "1 ltr", price: 74, mrp: 76, discount: "3%", category: "dairy", shelf: "bestsellers", img: "https://cdn.zeptonow.com/production/ik-seo/tr:w-350,ar-1200-1200,pr-true,f-auto,q-40,dpr-2/cms/product_variant/3d3c2b1a-0f0e-4d4c-8b8a-9a9b9c9d9e9f/Amul-Taaza-Homogenised-Toned-Milk.jpeg", fallback: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop" },
  { id: "p3", name: "Lay's India's Magic Masala Chips", size: "90 g", price: 40, mrp: 50, discount: "20%", category: "snacks", shelf: "bestsellers", img: "https://cdn.zeptonow.com/production/ik-seo/tr:w-350,ar-1200-1200,pr-true,f-auto,q-40,dpr-2/cms/product_variant/2a2b2c2d-3e3f-4a4b-5c5d-6e6f7a7b7c7d/Lay-s-India-s-Magic-Masala-Chips.jpeg", fallback: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop" },
  { id: "p4", name: "Coca-Cola Soft Drink", size: "750 ml", price: 40, mrp: 45, discount: "11%", category: "snacks", shelf: "bestsellers", img: "https://cdn.zeptonow.com/production/ik-seo/tr:w-350,ar-1200-1200,pr-true,f-auto,q-40,dpr-2/cms/product_variant/1a1b1c1d-2e2f-3a3b-4c4d-5e5f6a6b6c6d/Coca-Cola-Soft-Drink.jpeg", fallback: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop" },
  { id: "p5", name: "Banana Robusta", size: "1 kg", price: 56, mrp: 72, discount: "22%", category: "fresh", shelf: "bestsellers", img: "https://cdn.zeptonow.com/production/ik-seo/tr:w-350,ar-1200-1200,pr-true,f-auto,q-40,dpr-2/cms/product_variant/5a5b5c5d-6e6f-7a7b-8c8d-9e9f0a0b0c0d/Banana-Robusta.jpeg", fallback: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop" },
  { id: "p6", name: "Brown Bread 100% Whole Wheat", size: "400 g", price: 48, mrp: 55, discount: "13%", category: "dairy", shelf: "bestsellers", img: "https://cdn.zeptonow.com/production/ik-seo/tr:w-350,ar-1200-1200,pr-true,f-auto,q-40,dpr-2/cms/product_variant/6a6b6c6d-7e7f-8a8b-9c9d-0e0f1a1b1c1d/Brown-Bread.jpeg", fallback: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop" },

  // Fresh
  { id: "p7", name: "Fresh Tomato", size: "500 g", price: 28, mrp: 35, discount: "20%", category: "fresh", shelf: "fresh", img: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=400&fit=crop" },
  { id: "p8", name: "Onion", size: "1 kg", price: 34, mrp: 45, discount: "24%", category: "fresh", shelf: "fresh", img: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=400&fit=crop" },
  { id: "p9", name: "Fresh Green Capsicum", size: "250 g", price: 22, mrp: 30, discount: "27%", category: "fresh", shelf: "fresh", img: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop" },
  { id: "p10", name: "Cucumber", size: "500 g", price: 26, mrp: 32, discount: "19%", category: "fresh", shelf: "fresh", img: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&h=400&fit=crop" },
  { id: "p11", name: "Apple Royal Gala", size: "4 pcs (500-600 g)", price: 189, mrp: 220, discount: "14%", category: "fresh", shelf: "fresh", img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop" },
  { id: "p12", name: "Fresh Coriander Leaves", size: "100 g", price: 18, mrp: 25, discount: "28%", category: "fresh", shelf: "fresh", img: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&h=400&fit=crop" },

  // Dairy
  { id: "p13", name: "Amul Salted Butter", size: "100 g", price: 58, mrp: 60, discount: "3%", category: "dairy", shelf: "dairy", img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=400&fit=crop" },
  { id: "p14", name: "Farm Fresh White Eggs", size: "6 pcs", price: 52, mrp: 65, discount: "20%", category: "dairy", shelf: "dairy", img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop" },
  { id: "p15", name: "Greek Yogurt Natural", size: "400 g", price: 120, mrp: 140, discount: "14%", category: "dairy", shelf: "dairy", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop" },
  { id: "p16", name: "Amul Cheese Slices", size: "200 g (10 slices)", price: 140, mrp: 155, discount: "10%", category: "dairy", shelf: "dairy", img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=400&fit=crop" },
  { id: "p17", name: "Whole Wheat Bread", size: "400 g", price: 45, mrp: 50, discount: "10%", category: "dairy", shelf: "dairy", img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=400&fit=crop" },
  { id: "p18", name: "Mother Dairy Classic Curd", size: "400 g", price: 45, mrp: 50, discount: "10%", category: "dairy", shelf: "dairy", img: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop" },

  // Snacks
  { id: "p19", name: "Doritos Nacho Cheese", size: "100 g", price: 55, mrp: 60, discount: "8%", category: "snacks", shelf: "snacks", img: "https://images.unsplash.com/photo-1600952841320-db92ec4047ca?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1600952841320-db92ec4047ca?w=400&h=400&fit=crop" },
  { id: "p20", name: "Coca-Cola Zero Sugar", size: "300 ml can", price: 40, mrp: 45, discount: "11%", category: "snacks", shelf: "snacks", img: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400&h=400&fit=crop" },
  { id: "p21", name: "Dark Chocolate Bar 70%", size: "100 g", price: 175, mrp: 199, discount: "12%", category: "snacks", shelf: "snacks", img: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop" },
  { id: "p22", name: "Oreo Original Biscuits", size: "120 g", price: 35, mrp: 40, discount: "13%", category: "snacks", shelf: "snacks", img: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=400&h=400&fit=crop" },
  { id: "p23", name: "Maggi 2-Minute Masala Noodles", size: "280 g (4 pack)", price: 56, mrp: 60, discount: "7%", category: "snacks", shelf: "snacks", img: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&fit=crop" },
  { id: "p24", name: "Tropicana Mixed Fruit Juice", size: "1 ltr", price: 110, mrp: 130, discount: "15%", category: "snacks", shelf: "snacks", img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop", fallback: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop" },
];

// ---------- STATE ----------
const state = {
  cart: {}, // id -> qty
  location: "Select Location",
  activeTab: "all",
  search: "",
};

function $(id) { return document.getElementById(id); }
function money(n) { return "₹" + Number(n).toLocaleString("en-IN"); }

function getProduct(id) { return PRODUCTS.find(p => p.id === id); }
function cartCount() { return Object.values(state.cart).reduce((a,b) => a + b, 0); }
function cartTotal() {
  return Object.entries(state.cart).reduce((sum, [id, qty]) => {
    const p = getProduct(id);
    return sum + (p ? p.price * qty : 0);
  }, 0);
}

// ---------- RENDER CATEGORIES ----------
function renderCategories(filterTab = "all") {
  const grid = $("categoryGrid");
  const items = filterTab === "all" ? CATEGORIES : CATEGORIES.filter(c => c.tab === filterTab || (filterTab === "beauty" && c.tab === "beauty"));
  const list = items.length ? items : CATEGORIES;
  grid.innerHTML = list.slice(0, 16).map(cat => `
    <a class="category-card" href="#" data-cat="${escapeHtml(cat.name)}" data-tab="${cat.tab}">
      <div class="category-img-wrap">
        <img src="${cat.img}" alt="${escapeHtml(cat.name)}" loading="lazy" onerror="this.style.opacity='.3'" />
      </div>
      <span class="category-name">${escapeHtml(cat.name)}</span>
    </a>
  `).join("");

  grid.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const name = card.getAttribute("data-cat");
      // Filter products by rough name match
      const q = name.split(/[s,&]+/)[0].toLowerCase();
      $("searchInput").value = q;
      state.search = q;
      applySearch();
      showToast(`Showing results for "${name}"`);
    });
  });
}

function escapeHtml(s) {
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

// ---------- RENDER PRODUCTS ----------
function productCardHTML(p) {
  const qty = state.cart[p.id] || 0;
  const inCart = qty > 0;
  return `
  <article class="product-card" data-product-id="${p.id}">
    <div class="product-img-wrap">
      ${p.discount ? `<div class="product-discount"><span>${p.discount}</span><span>OFF</span></div>` : ""}
      <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${p.fallback}';" />
      ${inCart
        ? `<div class="add-btn in-cart" data-action="qty-wrap" data-id="${p.id}">
             <button class="qty-btn" data-action="dec" data-id="${p.id}" aria-label="Decrease quantity">−</button>
             <span class="qty-val">${qty}</span>
             <button class="qty-btn" data-action="inc" data-id="${p.id}" aria-label="Increase quantity">+</button>
           </div>`
        : `<button class="add-btn" data-action="add" data-id="${p.id}">ADD</button>`
      }
    </div>
    <div class="product-meta">
      <div class="product-price-row">
        <span class="product-price">${money(p.price)}</span>
        ${p.mrp ? `<span class="product-mrp">${money(p.mrp)}</span>` : ""}
      </div>
      <h3 class="product-name" title="${escapeHtml(p.name)}">${escapeHtml(p.name)}</h3>
      <p class="product-size">${escapeHtml(p.size)}</p>
    </div>
  </article>`;
}

function renderShelf(shelfId, products) {
  const el = $(shelfId);
  if (!el) return;
  el.innerHTML = products.map(productCardHTML).join("");
}

function renderAllShelves() {
  renderShelf("shelf-bestsellers", PRODUCTS.filter(p => p.shelf === "bestsellers"));
  renderShelf("shelf-fresh", PRODUCTS.filter(p => p.shelf === "fresh"));
  renderShelf("shelf-dairy", PRODUCTS.filter(p => p.shelf === "dairy"));
  renderShelf("shelf-snacks", PRODUCTS.filter(p => p.shelf === "snacks"));
}

function refreshProductCards() {
  // Re-render shelves and search results to reflect cart qty
  renderAllShelves();
  if (state.search.trim()) renderSearchResults();
}

// ---------- CART ----------
function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  updateCartUI();
  refreshProductCards();
  const p = getProduct(id);
  if (p) showToast(`${p.name} added to cart`);
}
function incCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  updateCartUI();
  refreshProductCards();
}
function decCart(id) {
  if (!state.cart[id]) return;
  state.cart[id] -= 1;
  if (state.cart[id] <= 0) delete state.cart[id];
  updateCartUI();
  refreshProductCards();
}

function updateCartUI() {
  const count = cartCount();
  const total = cartTotal();
  const countEl = $("cartCount");
  countEl.textContent = count;
  countEl.classList.toggle("has-items", count > 0);
  $("cartSub").textContent = count + (count === 1 ? " item" : " items");

  const itemsEl = $("cartItems");
  const emptyEl = $("cartEmpty");
  const footerEl = $("cartFooter");
  const entries = Object.entries(state.cart);

  if (entries.length === 0) {
    itemsEl.innerHTML = "";
    itemsEl.style.display = "none";
    emptyEl.classList.add("show");
    footerEl.style.display = "none";
  } else {
    itemsEl.style.display = "flex";
    emptyEl.classList.remove("show");
    footerEl.style.display = "block";
    itemsEl.innerHTML = entries.map(([id, qty]) => {
      const p = getProduct(id);
      if (!p) return "";
      return `
        <div class="cart-item">
          <img class="cart-item-img" src="${p.img}" alt="${escapeHtml(p.name)}" onerror="this.onerror=null;this.src='${p.fallback}';" />
          <div class="cart-item-info">
            <div class="cart-item-name">${escapeHtml(p.name)}</div>
            <div class="cart-item-size">${escapeHtml(p.size)}</div>
            <div class="cart-item-bottom">
              <span class="cart-item-price">${money(p.price * qty)}</span>
              <div class="cart-qty">
                <button data-action="dec" data-id="${p.id}" aria-label="Decrease">−</button>
                <span>${qty}</span>
                <button data-action="inc" data-id="${p.id}" aria-label="Increase">+</button>
              </div>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  $("billItemTotal").textContent = money(total);
  const handling = total > 0 ? 5 : 0;
  $("billHandling").textContent = money(handling);
  $("billTotal").textContent = money(total + handling);
}

// ---------- CART DRAWER ----------
function openCart() {
  $("overlay").classList.add("open");
  $("cartDrawer").classList.add("open");
  $("cartDrawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("cartDrawer").setAttribute("aria-hidden", "true");
  if (!$("locationModal").classList.contains("open") && !$("loginModal").classList.contains("open")) {
    $("overlay").classList.remove("open");
    document.body.style.overflow = "";
  }
}

// ---------- MODALS ----------
function openModal(id) {
  $(id).classList.add("open");
  $(id).setAttribute("aria-hidden", "false");
  $("overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  $(id).classList.remove("open");
  $(id).setAttribute("aria-hidden", "true");
  const anyOpen = ["locationModal","loginModal"].some(m => $(m).classList.contains("open"));
  const cartOpen = $("cartDrawer").classList.contains("open");
  if (!anyOpen && !cartOpen) {
    $("overlay").classList.remove("open");
    document.body.style.overflow = "";
  }
}
function closeAllOverlays() {
  closeCart();
  closeModal("locationModal");
  closeModal("loginModal");
  $("overlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ---------- SEARCH ----------
function applySearch() {
  const q = state.search.trim().toLowerCase();
  const section = $("searchResultsSection");
  if (!q) {
    section.style.display = "none";
    return;
  }
  section.style.display = "block";
  $("searchResultsTitle").textContent = `Results for "${state.search.trim()}"`;
  renderSearchResults();
  // scroll to results
  const y = section.getBoundingClientRect().top + window.scrollY - 140;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

function renderSearchResults() {
  const q = state.search.trim().toLowerCase();
  const grid = $("searchResultsGrid");
  const no = $("noResults");
  if (!q) { sectionHide(); return; }
  const matches = PRODUCTS.filter(p => {
    const hay = (p.name + " " + p.category + " " + p.size + " " + p.shelf).toLowerCase();
    return hay.includes(q);
  });
  if (matches.length === 0) {
    grid.innerHTML = "";
    no.style.display = "block";
  } else {
    no.style.display = "none";
    grid.innerHTML = matches.map(productCardHTML).join("");
  }
}
function sectionHide(){ $("searchResultsSection").style.display="none"; }

function clearSearch() {
  state.search = "";
  $("searchInput").value = "";
  $("searchResultsSection").style.display = "none";
}

// ---------- TABS ----------
function setActiveTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll(".tab").forEach(t => {
    t.classList.toggle("active", t.getAttribute("data-tab") === tab);
  });
  // filter shelves visibility based on tab
  const shelfMap = {
    all: ["bestsellers","fresh","dairy","snacks"],
    cafe: ["bestsellers","snacks"],
    home: ["bestsellers","dairy"],
    toys: ["bestsellers"],
    fresh: ["fresh","bestsellers"],
    electronics: ["bestsellers"],
    mobiles: ["bestsellers"],
    beauty: ["bestsellers"],
    fashion: ["bestsellers"],
    pharmacy: ["bestsellers"],
  };
  const show = shelfMap[tab] || shelfMap.all;
  document.querySelectorAll(".shelf-section").forEach(sec => {
    const shelf = sec.getAttribute("data-shelf");
    sec.style.display = show.includes(shelf) ? "" : "none";
  });
  // also show promo for all
  document.querySelector(".promo-banner-section").style.display = (tab === "all" || tab === "cafe") ? "" : "none";
  // category grid filter: when a specific tab, highlight relevant categories
  if (tab === "all") {
    renderCategories("all");
  } else if (tab === "fresh") {
    renderCategories("fresh");
  } else if (tab === "cafe") {
    renderCategories("cafe");
  } else if (tab === "beauty") {
    renderCategories("all");
  } else {
    renderCategories("all");
  }
  if (tab !== "all") {
    showToast(`Showing ${tab.charAt(0).toUpperCase() + tab.slice(1)} picks`);
  }
}

// ---------- TOAST ----------
let toastTimer = null;
function showToast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

// ---------- HERO ----------
const HERO_SLIDES = [
  {
    bg: "linear-gradient(115deg, #4A0D78 0%, #7B1FA2 38%, #E83C8D 100%)",
    eyebrow: "QUANTO SPECIALS",
    title: 'Groceries, snacks & more<br/><span class="hero-title-accent">delivered in minutes.</span>',
    sub: "Your everyday essentials, delivered at lightning speed. Fresh picks, fair prices, zero wait.",
    badgeBig: "60% OFF",
    badgeSub: "on daily essentials",
    stat: "10k+"
  },
  {
    bg: "linear-gradient(115deg, #0F6B4A 0%, #1A9E6A 40%, #7BCB6A 100%)",
    eyebrow: "FRESH MORNING PICKS",
    title: 'Farm-fresh veggies<br/><span class="hero-title-accent">at your doorstep.</span>',
    sub: "Handpicked fruits and vegetables, delivered crisp and fresh every morning.",
    badgeBig: "FRESH",
    badgeSub: "farm to home",
    stat: "500+"
  },
  {
    bg: "linear-gradient(115deg, #B84A00 0%, #E86A1A 40%, #FFB347 100%)",
    eyebrow: "CAFE CRAVINGS",
    title: 'Hot coffee & snacks<br/><span class="hero-title-accent">in a flash.</span>',
    sub: "Brewed, baked and delivered hot. Your cafe favourites, minus the wait.",
    badgeBig: "HOT",
    badgeSub: "cafe favourites",
    stat: "2 min"
  }
];
let heroIndex = 0;
function renderHero(index) {
  heroIndex = index;
  const s = HERO_SLIDES[index];
  const slide = document.querySelector(".hero-slide");
  slide.style.setProperty("--hero-bg", s.bg);
  slide.querySelector(".hero-eyebrow").textContent = s.eyebrow;
  slide.querySelector(".hero-title").innerHTML = s.title;
  slide.querySelector(".hero-sub").textContent = s.sub;
  slide.querySelector(".hero-badge-big").textContent = s.badgeBig;
  slide.querySelector(".hero-badge-sub").textContent = s.badgeSub;
  slide.querySelector(".hero-stat-num").textContent = s.stat;
  document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === index));
}

// ---------- SCROLL ARROWS ----------
function setupShelfArrows() {
  document.querySelectorAll(".shelf-arrow").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const shelf = $(targetId);
      if (!shelf) return;
      const dir = btn.classList.contains("shelf-arrow-left") ? -1 : 1;
      shelf.scrollBy({ left: dir * 420, behavior: "smooth" });
    });
  });
}

// ---------- EVENT BINDING ----------
function bindEvents() {
  // cart open/close
  $("cartBtn").addEventListener("click", openCart);
  $("closeCart").addEventListener("click", closeCart);
  $("startShoppingBtn").addEventListener("click", () => { closeCart(); window.scrollTo({top: 300, behavior:"smooth"}); });
  $("overlay").addEventListener("click", () => {
    if ($("cartDrawer").classList.contains("open")) closeCart();
    if ($("locationModal").classList.contains("open")) closeModal("locationModal");
    if ($("loginModal").classList.contains("open")) closeModal("loginModal");
    // ensure overlay hides if nothing open
    const anyOpen = $("cartDrawer").classList.contains("open") || $("locationModal").classList.contains("open") || $("loginModal").classList.contains("open");
    if (!anyOpen) { $("overlay").classList.remove("open"); document.body.style.overflow = ""; }
  });

  // location
  $("locationTrigger").addEventListener("click", () => openModal("locationModal"));
  $("closeLocation").addEventListener("click", () => closeModal("locationModal"));
  document.querySelectorAll(".location-option").forEach(btn => {
    btn.addEventListener("click", () => {
      const loc = btn.getAttribute("data-location");
      state.location = loc;
      $("locationLabel").textContent = loc;
      closeModal("locationModal");
      showToast(`Delivering to ${loc}`);
    });
  });
  $("detectLocationBtn").addEventListener("click", () => {
    state.location = "Bengaluru, Indiranagar";
    $("locationLabel").textContent = state.location;
    closeModal("locationModal");
    showToast("Location set to Bengaluru, Indiranagar");
  });

  // login
  $("loginBtn").addEventListener("click", () => openModal("loginModal"));
  $("closeLogin").addEventListener("click", () => closeModal("loginModal"));
  $("continueLoginBtn").addEventListener("click", () => {
    const phone = $("phoneInput").value.trim();
    if (!/^[0-9]{10}$/.test(phone)) {
      showToast("Please enter a valid 10-digit mobile number");
      $("phoneInput").focus();
      return;
    }
    closeModal("loginModal");
    $("loginBtn").querySelector(".action-label").textContent = "Hi, You";
    showToast("Logged in successfully (demo)");
  });
  $("phoneInput").addEventListener("keydown", (e) => { if (e.key === "Enter") $("continueLoginBtn").click(); });

  // search
  let searchTimer = null;
  $("searchInput").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    const val = e.target.value;
    searchTimer = setTimeout(() => {
      state.search = val;
      applySearch();
    }, 220);
  });
  $("searchInput").addEventListener("keydown", (e) => {
    if (e.key === "Escape") { clearSearch(); $("searchInput").blur(); }
    if (e.key === "Enter") { clearTimeout(searchTimer); state.search = $("searchInput").value; applySearch(); }
  });
  $("clearSearchBtn").addEventListener("click", clearSearch);

  // mobile search toggle
  $("mobileSearchToggle").addEventListener("click", () => {
    const sb = document.querySelector(".search-bar");
    sb.classList.toggle("mobile-open");
    if (sb.classList.contains("mobile-open")) $("searchInput").focus();
  });

  // tabs
  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => setActiveTab(tab.getAttribute("data-tab")));
  });

  // hero dots
  document.querySelectorAll(".dot").forEach(dot => {
    dot.addEventListener("click", () => renderHero(Number(dot.getAttribute("data-slide"))));
  });

  // hero/shop buttons
  $("shopNowBtn").addEventListener("click", () => {
    document.getElementById("categoriesSection").scrollIntoView({behavior:"smooth", block:"start"});
  });
  $("exploreCafeBtn").addEventListener("click", () => {
    setActiveTab("cafe");
    window.scrollTo({top: 0, behavior: "smooth"});
    setTimeout(() => {
      document.querySelector('[data-shelf="snacks"]').scrollIntoView({behavior:"smooth", block:"start"});
    }, 250);
  });

  // see-all / filter links
  document.querySelectorAll("[data-filter]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const f = el.getAttribute("data-filter");
      if (f === "fresh" || f === "dairy" || f === "snacks" || f === "all") {
        if (f === "all") { clearSearch(); setActiveTab("all"); window.scrollTo({top:0,behavior:"smooth"}); return; }
        const target = document.getElementById("shelf-" + f);
        if (target) target.scrollIntoView({behavior:"smooth", block:"start"});
      }
    });
  });

  // delegate product/cart actions
  document.addEventListener("click", (e) => {
    const add = e.target.closest('[data-action="add"]');
    if (add) { e.preventDefault(); e.stopPropagation(); addToCart(add.getAttribute("data-id")); return; }
    const inc = e.target.closest('[data-action="inc"]');
    if (inc) { e.preventDefault(); e.stopPropagation(); incCart(inc.getAttribute("data-id")); return; }
    const dec = e.target.closest('[data-action="dec"]');
    if (dec) { e.preventDefault(); e.stopPropagation(); decCart(dec.getAttribute("data-id")); return; }
  });

  // checkout
  $("checkoutBtn").addEventListener("click", () => {
    const total = cartTotal();
    if (total <= 0) { showToast("Your cart is empty"); return; }
    const count = cartCount();
    state.cart = {};
    updateCartUI();
    refreshProductCards();
    closeCart();
    showToast(`Order placed! ${count} item(s) · ${money(total + 5)} (demo)`);
  });

  // keyboard escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if ($("loginModal").classList.contains("open")) closeModal("loginModal");
      else if ($("locationModal").classList.contains("open")) closeModal("locationModal");
      else if ($("cartDrawer").classList.contains("open")) closeCart();
    }
  });

  // promo strip cards
  document.querySelectorAll(".promo-strip-card").forEach((card, i) => {
    card.addEventListener("click", () => {
      if (i === 0) { showToast("Paan Corner coming soon on Quanto!"); }
      if (i === 1) { setActiveTab("cafe"); document.querySelector('[data-shelf="snacks"]').scrollIntoView({behavior:"smooth"}); }
      if (i === 2) { setActiveTab("fresh"); document.querySelector('[data-shelf="fresh"]').scrollIntoView({behavior:"smooth"}); }
    });
  });
}

// ---------- INIT ----------
function init() {
  renderCategories("all");
  renderAllShelves();
  updateCartUI();
  bindEvents();
  setupShelfArrows();
  renderHero(0);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
