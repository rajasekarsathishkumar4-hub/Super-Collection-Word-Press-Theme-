/**
 * Super Collections — Store Admin Backend Logic
 */

const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2400);
}

const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const formatINR = (num) => `\u20B9${Number(num).toLocaleString("en-IN")}`;

// Tab Switching
document.querySelectorAll(".admin-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".admin-panel").forEach((p) => p.classList.add("hidden"));
    tab.classList.add("active");
    document.getElementById(`tab-${tab.dataset.tab}`).classList.remove("hidden");
  });
});

// Reset Defaults
document.getElementById("resetCatalogBtn").addEventListener("click", () => {
  if (confirm("Reset all banners, categories, products, and coupons to default?")) {
    StoreDB.resetAll();
    HERO_SLIDES = StoreDB.getHeroSlides();
    CATEGORIES = StoreDB.getCategories();
    PRODUCTS = StoreDB.getProducts();
    COUPONS = StoreDB.getCoupons();
    renderAll();
    showToast("Store reset to default catalog");
  }
});

/* ==========================================================================
   1. BANNERS
   ========================================================================== */

function renderBanners() {
  const list = StoreDB.getHeroSlides();
  document.getElementById("bannerCount").textContent = list.length;
  const container = document.getElementById("bannerList");
  container.innerHTML = "";

  list.forEach((b, idx) => {
    const el = document.createElement("div");
    el.className = "admin-item";
    el.innerHTML = `
      <img src="${b.image}" alt="${b.title}" />
      <div class="admin-item-info">
        <div class="admin-item-title">${b.title}</div>
        <div class="admin-item-sub">${b.badge} &bull; Start ${formatINR(b.startPrice)} &bull; Cat: ${b.category}</div>
      </div>
      <button class="btn-danger-sm" data-del-banner="${idx}">Delete</button>
    `;
    el.querySelector("[data-del-banner]").addEventListener("click", () => {
      const updated = StoreDB.getHeroSlides().filter((_, i) => i !== idx);
      StoreDB.saveHeroSlides(updated);
      renderBanners();
      showToast("Banner removed");
    });
    container.appendChild(el);
  });
}

document.getElementById("bannerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const list = StoreDB.getHeroSlides();
  list.unshift({
    id: `slide-${Date.now()}`,
    badge: document.getElementById("bannerBadge").value.trim() || "NEW",
    verticalTag: document.getElementById("bannerTag").value.trim() || "Featured Collection",
    title: document.getElementById("bannerTitle").value.trim(),
    startPrice: Number(document.getElementById("bannerPrice").value) || 799,
    category: document.getElementById("bannerCatSelect").value,
    image: document.getElementById("bannerImage").value.trim()
  });
  StoreDB.saveHeroSlides(list);
  e.target.reset();
  renderBanners();
  showToast("Banner slide added!");
});

/* ==========================================================================
   2. MAIN CATEGORIES
   ========================================================================== */

function populateCategorySelects() {
  const cats = StoreDB.getCategories();
  const selects = [
    document.getElementById("bannerCatSelect"),
    document.getElementById("subcatParentSelect"),
    document.getElementById("prodCatSelect")
  ];

  selects.forEach((sel) => {
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = "";
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      sel.appendChild(opt);
    });
    if (prev && cats.some((c) => c.id === prev)) sel.value = prev;
  });

  const filterSel = document.getElementById("prodFilterSelect");
  if (filterSel) {
    const prevFilter = filterSel.value;
    filterSel.innerHTML = `<option value="all">All Categories</option>`;
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      filterSel.appendChild(opt);
    });
    if (prevFilter) filterSel.value = prevFilter;
  }

  populateProductSubcatSelect();
}

function renderCategories() {
  const cats = StoreDB.getCategories();
  document.getElementById("catCount").textContent = cats.length;
  const container = document.getElementById("catList");
  container.innerHTML = "";

  cats.forEach((c) => {
    const el = document.createElement("div");
    el.className = "admin-item";
    el.innerHTML = `
      <img src="${c.image}" alt="${c.name}" />
      <div class="admin-item-info">
        <div class="admin-item-title">${c.name}</div>
        <div class="admin-item-sub">${c.subcategories.length} Sub-Categories</div>
      </div>
      <button class="btn-danger-sm" data-del-cat="${c.id}">Delete</button>
    `;
    el.querySelector("[data-del-cat]").addEventListener("click", () => {
      const updated = StoreDB.getCategories().filter((item) => item.id !== c.id);
      StoreDB.saveCategories(updated);
      populateCategorySelects();
      renderCategories();
      renderSubcategories();
      showToast("Category deleted");
    });
    container.appendChild(el);
  });
}

document.getElementById("catForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("catName").value.trim();
  const image = document.getElementById("catImage").value.trim();
  const cats = StoreDB.getCategories();
  const id = slugify(name) || `cat-${Date.now()}`;

  if (cats.some((c) => c.id === id)) {
    showToast("Category already exists!");
    return;
  }

  cats.push({ id, name, image, subcategories: [] });
  StoreDB.saveCategories(cats);
  e.target.reset();
  populateCategorySelects();
  renderCategories();
  showToast(`Category "${name}" created!`);
});

/* ==========================================================================
   3. SUB-CATEGORIES
   ========================================================================== */

function renderSubcategories() {
  const cats = StoreDB.getCategories();
  const container = document.getElementById("subcatList");
  container.innerHTML = "";
  let count = 0;

  cats.forEach((cat) => {
    cat.subcategories.forEach((sub) => {
      count += 1;
      const el = document.createElement("div");
      el.className = "admin-item";
      el.innerHTML = `
        <img src="${sub.image}" alt="${sub.name}" />
        <div class="admin-item-info">
          <div class="admin-item-title">${sub.name}</div>
          <div class="admin-item-sub">Under: ${cat.name}</div>
        </div>
        <button class="btn-danger-sm">Delete</button>
      `;
      el.querySelector("button").addEventListener("click", () => {
        const allCats = StoreDB.getCategories();
        const target = allCats.find((c) => c.id === cat.id);
        if (target) {
          target.subcategories = target.subcategories.filter((s) => s.id !== sub.id);
          StoreDB.saveCategories(allCats);
          populateCategorySelects();
          renderCategories();
          renderSubcategories();
          showToast("Sub-category deleted");
        }
      });
      container.appendChild(el);
    });
  });

  document.getElementById("subcatCount").textContent = count;
}

document.getElementById("subcatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const parentId = document.getElementById("subcatParentSelect").value;
  const name = document.getElementById("subcatName").value.trim();
  const image = document.getElementById("subcatImage").value.trim();

  const cats = StoreDB.getCategories();
  const parent = cats.find((c) => c.id === parentId);
  if (!parent) return;

  const id = slugify(name) || `sub-${Date.now()}`;
  parent.subcategories.push({ id, name, image });
  StoreDB.saveCategories(cats);

  e.target.reset();
  populateCategorySelects();
  renderCategories();
  renderSubcategories();
  showToast(`Sub-category "${name}" added to ${parent.name}!`);
});

/* ==========================================================================
   4. PRODUCTS
   ========================================================================== */

function populateProductSubcatSelect() {
  const catId = document.getElementById("prodCatSelect").value;
  const subSel = document.getElementById("prodSubcatSelect");
  const cats = StoreDB.getCategories();
  const cat = cats.find((c) => c.id === catId);

  subSel.innerHTML = "";
  if (!cat || cat.subcategories.length === 0) {
    subSel.innerHTML = `<option value="">-- Create a sub-category first --</option>`;
    return;
  }
  cat.subcategories.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = s.name;
    subSel.appendChild(opt);
  });
}

document.getElementById("prodCatSelect").addEventListener("change", populateProductSubcatSelect);
document.getElementById("prodFilterSelect").addEventListener("change", renderProductsAdmin);

function renderProductsAdmin() {
  const filterCat = document.getElementById("prodFilterSelect").value || "all";
  let list = StoreDB.getProducts();
  if (filterCat !== "all") {
    list = list.filter((p) => p.category === filterCat);
  }
  document.getElementById("prodCount").textContent = list.length;
  const container = document.getElementById("prodList");
  container.innerHTML = "";

  list.slice(0, 60).forEach((p) => {
    const el = document.createElement("div");
    el.className = "admin-item";
    el.innerHTML = `
      <img src="${p.variants[0]?.image || ""}" alt="${p.name}" />
      <div class="admin-item-info">
        <div class="admin-item-title">${p.name}</div>
        <div class="admin-item-sub">${p.subcategoryLabel} &bull; ${formatINR(p.price)}</div>
      </div>
      <button class="btn-danger-sm">Delete</button>
    `;
    el.querySelector("button").addEventListener("click", () => {
      const updated = StoreDB.getProducts().filter((item) => item.id !== p.id);
      StoreDB.saveProducts(updated);
      renderProductsAdmin();
      showToast("Product deleted");
    });
    container.appendChild(el);
  });
}

document.getElementById("productForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const catId = document.getElementById("prodCatSelect").value;
  const subId = document.getElementById("prodSubcatSelect").value;
  if (!subId) {
    showToast("Please create a sub-category first!");
    return;
  }

  const cats = StoreDB.getCategories();
  const cat = cats.find((c) => c.id === catId);
  const sub = cat?.subcategories.find((s) => s.id === subId);

  const img1 = document.getElementById("prodImage1").value.trim();
  const img2 = document.getElementById("prodImage2").value.trim();
  const variants = [{ color: "Primary", image: img1 }];
  if (img2) variants.push({ color: "Variant 2", image: img2 });

  const sizes = document
    .getElementById("prodSizes")
    .value.split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const products = StoreDB.getProducts();
  products.unshift({
    id: `prod-${Date.now()}`,
    name: document.getElementById("prodName").value.trim(),
    category: catId,
    subcategory: subId,
    subcategoryLabel: sub ? sub.name : subId,
    price: Number(document.getElementById("prodPrice").value) || 999,
    mrp: Number(document.getElementById("prodMrp").value) || 1499,
    rating: 4.8,
    reviews: 12,
    tag: document.getElementById("prodTag").value.trim(),
    sizes: sizes.length ? sizes : ["S", "M", "L", "XL"],
    description: document.getElementById("prodDesc").value.trim() || "Premium Super Collections style.",
    variants
  });

  StoreDB.saveProducts(products);
  e.target.reset();
  document.getElementById("prodSizes").value = "S, M, L, XL, XXL";
  renderProductsAdmin();
  showToast("Product added to store!");
});

/* ==========================================================================
   5. COUPONS
   ========================================================================== */

function renderCoupons() {
  const list = StoreDB.getCoupons();
  document.getElementById("couponCount").textContent = list.length;
  const container = document.getElementById("couponList");
  container.innerHTML = "";

  list.forEach((c) => {
    const el = document.createElement("div");
    el.className = "admin-item";
    el.innerHTML = `
      <div class="admin-item-info">
        <div class="admin-item-title">${c.code}</div>
        <div class="admin-item-sub">${c.label}</div>
      </div>
      <button class="btn-danger-sm">Delete</button>
    `;
    el.querySelector("button").addEventListener("click", () => {
      const updated = StoreDB.getCoupons().filter((item) => item.code !== c.code);
      StoreDB.saveCoupons(updated);
      renderCoupons();
      showToast("Coupon deleted");
    });
    container.appendChild(el);
  });
}

document.getElementById("couponForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = document.getElementById("newCouponCode").value.trim().toUpperCase();
  const type = document.getElementById("newCouponType").value;
  const value = Number(document.getElementById("newCouponValue").value) || 10;
  const label = type === "percent" ? `${value}% OFF` : `${formatINR(value)} OFF`;

  const list = StoreDB.getCoupons();
  list.unshift({ code, type, value, label });
  StoreDB.saveCoupons(list);
  e.target.reset();
  renderCoupons();
  showToast(`Coupon ${code} created!`);
});

/* ==========================================================================
   6. ORDERS
   ========================================================================== */

function renderOrders() {
  const orders = StoreDB.getOrders();
  document.getElementById("orderCount").textContent = orders.length;
  const container = document.getElementById("orderList");
  container.innerHTML = "";

  if (orders.length === 0) {
    container.innerHTML = `<div class="cart-empty">No orders placed yet. Try placing an order from the store!</div>`;
    return;
  }

  orders.forEach((o) => {
    const el = document.createElement("div");
    el.className = "order-card";
    el.innerHTML = `
      <div class="order-card-head">
        <strong>${o.id} &bull; ${o.customer.name}</strong>
        <span class="order-status-pill">${o.status} (${o.paymentMethod})</span>
      </div>
      <div class="admin-item-sub">${o.customer.phone} &bull; ${o.customer.address}, ${o.customer.city} - ${o.customer.pincode}</div>
      <div class="admin-item-sub" style="margin-top: 4px;">
        ${o.items.length} item(s) ${o.coupon ? `&bull; Coupon: ${o.coupon}` : ""} &bull;
        <strong style="color: var(--navy);">Total: ${formatINR(o.total)}</strong>
      </div>
    `;
    container.appendChild(el);
  });
}

function renderAll() {
  populateCategorySelects();
  renderBanners();
  renderCategories();
  renderSubcategories();
  renderProductsAdmin();
  renderCoupons();
  renderOrders();
}

renderAll();
