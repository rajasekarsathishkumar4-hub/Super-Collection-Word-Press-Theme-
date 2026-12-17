/**
 * Super Collections — Interactive Storefront Logic
 */

const state = {
  heroIndex: 0,
  viewMode: "home",          // "home" | "category"
  activeCategory: null,      // e.g., "shirts" or null
  activeSubcategory: null,   // e.g., "party-wear-shirts" or null
  searchQuery: "",
  sortBy: "featured",
  favoritesOnly: false,
  favorites: new Set(),
  cart: [],
  appliedCoupon: null,
  detailProduct: null,
  detailVariantIdx: 0,
  detailSize: null
};

// DOM Elements
const heroSection = document.getElementById("hero");
const categoriesSection = document.getElementById("categories");
const featuresSection = document.getElementById("features");
const categoryPageView = document.getElementById("categoryPageView");
const catPageBackBtn = document.getElementById("catPageBackBtn");

const fannedTrack = document.getElementById("fannedTrack");
const heroDots = document.getElementById("heroDots");
const heroPrevBtn = document.getElementById("heroPrevBtn");
const heroNextBtn = document.getElementById("heroNextBtn");
const fannedSliderWrapper = document.getElementById("fannedSliderWrapper");

const mainCategoryGrid = document.getElementById("mainCategoryGrid");
const subcategoryCardsGrid = document.getElementById("subcategoryCardsGrid");

const catPageTopbar = document.querySelector(".cat-page-topbar");
const shopSectionTitle = document.getElementById("shopSectionTitle");
const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const filterToggleBtn = document.getElementById("filterToggleBtn");
const sortPopover = document.getElementById("sortPopover");
const sortWrap = filterToggleBtn.closest(".sort-wrap");

const searchInput = document.getElementById("searchInput");
const mobileSearchInput = document.getElementById("mobileSearchInput");

const wishlistNavBtn = document.getElementById("wishlistNavBtn");
const wishlistCountBadge = document.getElementById("wishlistCountBadge");
const cartNavBtn = document.getElementById("cartNavBtn");
const cartCountBadge = document.getElementById("cartCountBadge");
const bottomCartBadge = document.getElementById("bottomCartBadge");

// Mobile Menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenuDrawer = document.getElementById("mobileMenuDrawer");
const mobileMenuBackdrop = document.getElementById("mobileMenuBackdrop");
const closeMobileMenuBtn = document.getElementById("closeMobileMenuBtn");
const drawerCatChips = document.getElementById("drawerCatChips");
const drawerFavBtn = document.getElementById("drawerFavBtn");
const drawerCartBtn = document.getElementById("drawerCartBtn");

// Product Detail Modal
const productModalBackdrop = document.getElementById("productModalBackdrop");
const productDetailModal = document.getElementById("productDetailModal");
const detailBackBtn = document.getElementById("detailBackBtn");
const detailTopCat = document.getElementById("detailTopCat");
const detailFavBtn = document.getElementById("detailFavBtn");
const detailShareBtn = document.getElementById("detailShareBtn");
const detailMainImg = document.getElementById("detailMainImg");
const detailBadge = document.getElementById("detailBadge");
const detailVariantsRow = document.getElementById("detailVariantsRow");
const detailTitle = document.getElementById("detailTitle");
const detailRating = document.getElementById("detailRating");
const detailReviews = document.getElementById("detailReviews");
const detailPrice = document.getElementById("detailPrice");
const detailMrp = document.getElementById("detailMrp");
const detailDesc = document.getElementById("detailDesc");
const selectedSizeLabel = document.getElementById("selectedSizeLabel");
const detailSizePills = document.getElementById("detailSizePills");
const detailAddToCartBtn = document.getElementById("detailAddToCartBtn");
const detailBuyNowBtn = document.getElementById("detailBuyNowBtn");
const detailOtherColors = document.getElementById("detailOtherColors");
const detailOtherColorsRow = document.getElementById("detailOtherColorsRow");

// Cart Drawer
const cartBackdrop = document.getElementById("cartBackdrop");
const cartDrawer = document.getElementById("cartDrawer");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartDrawerCount = document.getElementById("cartDrawerCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartDiscountRow = document.getElementById("cartDiscountRow");
const cartDiscountAmount = document.getElementById("cartDiscountAmount");
const cartTotal = document.getElementById("cartTotal");
const cartShippingNote = document.getElementById("cartShippingNote");
const checkoutBtn = document.getElementById("checkoutBtn");

// Coupon Elements
const couponInput = document.getElementById("couponInput");
const applyCouponBtn = document.getElementById("applyCouponBtn");
const couponAppliedRow = document.getElementById("couponAppliedRow");
const couponAppliedLabel = document.getElementById("couponAppliedLabel");
const removeCouponBtn = document.getElementById("removeCouponBtn");

// Checkout Modal Elements
const checkoutBackdrop = document.getElementById("checkoutBackdrop");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutBackBtn = document.getElementById("checkoutBackBtn");
const checkoutHeaderTitle = document.getElementById("checkoutHeaderTitle");
const checkoutStepPill = document.getElementById("checkoutStepPill");
const checkoutAddressForm = document.getElementById("checkoutAddressForm");
const checkoutPaymentStep = document.getElementById("checkoutPaymentStep");
const checkoutSuccessStep = document.getElementById("checkoutSuccessStep");
const checkoutMiniItems = document.getElementById("checkoutMiniItems");
const checkoutMiniTotal = document.getElementById("checkoutMiniTotal");
const payDeliverTo = document.getElementById("payDeliverTo");
const payTotalAmount = document.getElementById("payTotalAmount");
const upiSubbox = document.getElementById("upiSubbox");
const cardSubbox = document.getElementById("cardSubbox");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const confirmedOrderId = document.getElementById("confirmedOrderId");
const confirmedPayMethod = document.getElementById("confirmedPayMethod");
const confirmedOrderTotal = document.getElementById("confirmedOrderTotal");
const doneOrderBtn = document.getElementById("doneOrderBtn");

const toastEl = document.getElementById("toast");

// Helpers
const formatINR = (num) => `\u20B9${Number(num).toLocaleString("en-IN")}`;

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2400);
}

/* ==========================================================================
   1. FANNED HERO SLIDER (Apple iOS App Switcher Smooth Physics)
   ========================================================================== */

let didSwipeDrag = false;
let currentPos = 0;   // Smoothly interpolated float position
let targetPos = 0;    // Target float/integer position
let rafId = null;
let lastFrameTime = 0;
let lastActiveDotIdx = -1;

// Cached references & metrics (zero DOM queries during 60/120fps swipe)
let heroCards = [];
let heroDotsList = [];
let heroMetrics = { isDesktop: false, stepX: 85, maxVisible: 1.65, dragScale: 185 };

function updateHeroMetrics() {
  const w = window.innerWidth;
  heroMetrics.isDesktop = w >= 768;
  heroMetrics.stepX = heroMetrics.isDesktop ? 140 : Math.round(w * 0.23);
  heroMetrics.maxVisible = heroMetrics.isDesktop ? 3.2 : 1.65;
  heroMetrics.dragScale = heroMetrics.isDesktop ? 240 : Math.max(175, w * 0.52);
}

function mod(n, m) {
  return ((n % m) + m) % m;
}

function initHeroSlider() {
  fannedTrack.innerHTML = "";
  heroDots.innerHTML = "";

  HERO_SLIDES.forEach((slide, idx) => {
    const card = document.createElement("div");
    card.className = "fanned-card";
    card.dataset.index = idx;
    card.innerHTML = `
      <img src="${slide.image}" alt="${slide.title}" loading="${idx <= 1 ? "eager" : "lazy"}" ${idx === 0 ? 'fetchpriority="high"' : ""} decoding="async" draggable="false" />
      <div class="fanned-card-overlay">
        <div class="fanned-card-top">
          <span class="pill-new">${slide.badge}</span>
        </div>
        <div class="fanned-card-bottom">
          <div>
            <div class="fanned-card-title">${slide.title}</div>
            <div class="fanned-card-price">
              Start from
              <strong>${formatINR(slide.startPrice)}</strong>
            </div>
          </div>
          <button class="fanned-bag-btn" data-slide-cat="${slide.category}" aria-label="Shop ${slide.title}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </button>
        </div>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (didSwipeDrag) return;
      const bagBtn = e.target.closest(".fanned-bag-btn");
      if (bagBtn) {
        e.stopPropagation();
        if (slide.subcategory) {
          state.activeCategory = slide.category;
          openSubcategoryPage(slide.subcategory);
        } else {
          openCategoryPage(slide.category);
        }
        return;
      }
      const activeIdx = mod(Math.round(targetPos), HERO_SLIDES.length);
      if (idx !== activeIdx) {
        goToSlideShortest(idx);
      } else if (slide.subcategory) {
        state.activeCategory = slide.category;
        openSubcategoryPage(slide.subcategory);
      } else {
        openCategoryPage(slide.category);
      }
    });

    fannedTrack.appendChild(card);

    const dot = document.createElement("button");
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dot.addEventListener("click", () => {
      goToSlideShortest(idx);
    });
    heroDots.appendChild(dot);
  });

  heroCards = Array.from(fannedTrack.querySelectorAll(".fanned-card"));
  heroDotsList = Array.from(heroDots.querySelectorAll(".slider-dot"));
  updateHeroMetrics();
  renderHeroFrame();
  startAutoSwipe();
}

function goToSlideShortest(idx) {
  const total = HERO_SLIDES.length;
  const currentMod = mod(Math.round(targetPos), total);
  let diff = idx - currentMod;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  targetPos = Math.round(targetPos) + diff;
  state.heroIndex = mod(Math.round(targetPos), total);
  startPhysicsLoop();
  resetAutoSwipe();
}

function renderHeroFrame() {
  const total = HERO_SLIDES.length;
  const { stepX, maxVisible } = heroMetrics;
  const activeIdx = mod(Math.round(currentPos), total);
  state.heroIndex = activeIdx;

  for (let idx = 0; idx < heroCards.length; idx++) {
    const card = heroCards[idx];
    let offset = idx - mod(currentPos, total);
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);
    if (abs > maxVisible + 0.25) {
      card.style.opacity = "0";
      card.style.pointerEvents = "none";
      card.style.transform = `translate3d(${offset > 0 ? 500 : -500}px, 0, 0) scale(0.72)`;
      continue;
    }

    const scale = Math.max(0.72, 1 - abs * 0.1);
    const curvedOffset = offset < 0 ? -Math.pow(abs, 0.92) : Math.pow(abs, 0.92);
    const translateX = curvedOffset * stepX;
    const zIndex = Math.round(30 - abs * 4);
    const opacity = Math.max(0, 1 - Math.pow(abs / (maxVisible + 0.3), 1.8) * 0.45);

    card.style.transform = `translate3d(${translateX.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`;
    card.style.zIndex = zIndex;
    card.style.opacity = opacity.toFixed(3);
    card.style.pointerEvents = "auto";
  }

  // Only touch DOM classes when the active center card actually changes
  if (activeIdx !== lastActiveDotIdx) {
    lastActiveDotIdx = activeIdx;
    for (let i = 0; i < heroCards.length; i++) {
      heroCards[i].classList.toggle("is-active", i === activeIdx);
    }
    for (let i = 0; i < heroDotsList.length; i++) {
      heroDotsList[i].classList.toggle("active", i === activeIdx);
    }
  }
}

function startPhysicsLoop() {
  if (rafId) return;
  lastFrameTime = performance.now();

  const step = (now) => {
    const dt = Math.min(32, Math.max(4, now - lastFrameTime));
    lastFrameTime = now;

    if (pointerDown) {
      // Direct 1:1 finger tracking synced to display vsync (60Hz / 120Hz)
      currentPos = targetPos;
      renderHeroFrame();
      rafId = requestAnimationFrame(step);
      return;
    }

    const diff = targetPos - currentPos;
    if (Math.abs(diff) < 0.001) {
      currentPos = targetPos;
      renderHeroFrame();
      rafId = null;
      return;
    }

    // Frame-rate independent exponential smoothing (identical feel at 60Hz & 120Hz)
    const speed = Math.abs(diff) > 1.2 ? 0.0085 : 0.0068;
    const factor = 1 - Math.exp(-speed * dt);
    currentPos += diff * factor;
    renderHeroFrame();
    rafId = requestAnimationFrame(step);
  };
  rafId = requestAnimationFrame(step);
}

let autoSwipeTimer = null;
function startAutoSwipe() {
  stopAutoSwipe();
  autoSwipeTimer = setInterval(() => {
    if (window.innerWidth >= 768 && state.viewMode === "home" && !pointerDown) {
      targetPos += 1;
      startPhysicsLoop();
    }
  }, 4500);
}

function stopAutoSwipe() {
  if (autoSwipeTimer) {
    clearInterval(autoSwipeTimer);
    autoSwipeTimer = null;
  }
}

function resetAutoSwipe() {
  startAutoSwipe();
}

heroPrevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  targetPos -= 1;
  startPhysicsLoop();
  resetAutoSwipe();
});

heroNextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  targetPos += 1;
  startPhysicsLoop();
  resetAutoSwipe();
});

// Weighted iOS Card Swipe Physics (Finger/Mouse drag with velocity momentum)
let pointerDown = false;
let pointerStartX = 0;
let dragStartTargetPos = 0;
let lastPointerX = 0;
let lastPointerTime = 0;
let pointerVelocity = 0;

fannedSliderWrapper.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".slider-arrow") || e.target.closest(".fanned-bag-btn")) return;
  pointerDown = true;
  didSwipeDrag = false;
  pointerStartX = e.clientX;
  lastPointerX = e.clientX;
  lastPointerTime = performance.now();
  pointerVelocity = 0;
  dragStartTargetPos = currentPos;
  fannedSliderWrapper.classList.add("is-dragging");
  startPhysicsLoop();
});

window.addEventListener("pointermove", (e) => {
  if (!pointerDown) return;
  const now = performance.now();
  const dx = e.clientX - pointerStartX;
  if (Math.abs(dx) > 5) {
    didSwipeDrag = true;
  }

  const dt = Math.max(6, now - lastPointerTime);
  // Smooth exponential moving average for accurate flick velocity
  const instVel = (e.clientX - lastPointerX) / dt;
  pointerVelocity = pointerVelocity * 0.4 + instVel * 0.6;
  lastPointerX = e.clientX;
  lastPointerTime = now;

  // Slower, controlled drag scale for smooth card-by-card feel (rendered only on rAF vsync)
  targetPos = dragStartTargetPos - dx / heroMetrics.dragScale;
  startPhysicsLoop();
});

function finishSwipe() {
  if (!pointerDown) return;
  pointerDown = false;
  fannedSliderWrapper.classList.remove("is-dragging");

  // Gentle momentum so cards don't fly too fast
  const momentum = Math.max(-1.5, Math.min(1.5, -pointerVelocity * 0.45));
  const projected = currentPos + momentum;
  const dxFromStart = currentPos - dragStartTargetPos;

  if (Math.abs(momentum) < 0.22 && Math.abs(dxFromStart) > 0.2) {
    targetPos = Math.round(dragStartTargetPos + Math.sign(dxFromStart));
  } else {
    targetPos = Math.round(projected);
  }

  startPhysicsLoop();

  setTimeout(() => {
    didSwipeDrag = false;
  }, 60);
}

window.addEventListener("pointerup", finishSwipe);
window.addEventListener("pointercancel", finishSwipe);

window.addEventListener("resize", () => {
  updateHeroMetrics();
  renderHeroFrame();
});

/* ==========================================================================
   2. HOME VIEW vs CATEGORY PAGE DRILL-DOWN (With Browser/Mobile Back Support)
   ========================================================================== */

let isHandlingPopState = false;

function pushNavState(navObj, replace = false) {
  if (isHandlingPopState) return;
  if (replace) {
    history.replaceState(navObj, "");
  } else {
    history.pushState(navObj, "");
  }
}

window.addEventListener("popstate", (e) => {
  isHandlingPopState = true;
  const nav = e.state || { view: "home" };

  // Close overlays if not present in popped state
  if (nav.drawer !== "cart") closeCart(true);
  if (nav.drawer !== "menu") closeMobileMenu(true);
  if (nav.modal !== "product") closeProductDetail(true);
  if (nav.modal !== "checkout") closeCheckoutModal(true);

  if (nav.view === "home") {
    showHomeView(true);
  } else if (nav.view === "category" && nav.category) {
    openCategoryPage(nav.category, true);
  } else if (nav.view === "subcategory" && nav.category && nav.subcategory) {
    state.activeCategory = nav.category;
    openSubcategoryPage(nav.subcategory, true);
  } else if (nav.view === "favorites") {
    state.favoritesOnly = true;
    state.activeCategory = null;
    state.activeSubcategory = null;
    openSearchOrFavoritesPage(true);
  } else if (nav.view === "search") {
    state.favoritesOnly = false;
    state.activeCategory = null;
    state.activeSubcategory = null;
    openSearchOrFavoritesPage(true);
  }

  if (nav.modal === "product" && nav.productId) {
    openProductDetail(nav.productId, true);
  }
  if (nav.drawer === "cart") {
    openCart(true);
  }
  if (nav.drawer === "menu") {
    openMobileMenu(true);
  }

  isHandlingPopState = false;
});

function renderMainCategories() {
  mainCategoryGrid.innerHTML = "";
  CATEGORIES.forEach((cat, idx) => {
    const btn = document.createElement("button");
    btn.className = "main-cat-card";
    btn.style.transitionDelay = `${Math.min(idx * 65, 260)}ms`;
    btn.innerHTML = `
      <div class="main-cat-thumb">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy" decoding="async" />
      </div>
      <div>
        <div class="main-cat-name">${cat.name}</div>
        <div class="main-cat-count">${cat.subcategories.length} Styles</div>
      </div>
    `;
    btn.addEventListener("click", () => openCategoryPage(cat.id));
    mainCategoryGrid.appendChild(btn);
  });

  observeCategoryCards();
}

let catObserver = null;
function observeCategoryCards() {
  const cards = mainCategoryGrid.querySelectorAll(".main-cat-card");
  if (!("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("is-visible"));
    return;
  }
  if (catObserver) catObserver.disconnect();
  catObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          catObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  cards.forEach((c) => catObserver.observe(c));
}

function showHomeView(fromPop = false) {
  state.viewMode = "home";
  state.activeCategory = null;
  state.activeSubcategory = null;
  state.favoritesOnly = false;
  state.searchQuery = "";
  searchInput.value = "";
  mobileSearchInput.value = "";

  heroSection.classList.remove("hidden");
  categoriesSection.classList.remove("hidden");
  featuresSection.classList.remove("hidden");
  categoryPageView.classList.add("hidden");

  if (!fromPop) {
    pushNavState({ view: "home" });
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openCategoryPage(catId, fromPop = false) {
  state.viewMode = "category";
  state.activeCategory = catId;
  state.activeSubcategory = null;
  state.favoritesOnly = false;

  heroSection.classList.add("hidden");
  categoriesSection.classList.add("hidden");
  featuresSection.classList.add("hidden");
  categoryPageView.classList.remove("hidden");

  // Level 2: Centered Category Name only
  const cat = CATEGORIES.find((c) => c.id === catId);
  shopSectionTitle.textContent = cat ? cat.name : "Category";
  catPageTopbar.classList.add("is-subcat-only");

  subcategoryCardsGrid.classList.remove("hidden");
  productGrid.classList.add("hidden");
  emptyState.classList.add("hidden");
  sortWrap.classList.add("hidden");
  sortPopover.classList.add("hidden");

  renderSubcategoryCards(catId);
  if (!fromPop) {
    pushNavState({ view: "category", category: catId });
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openSubcategoryPage(subId, fromPop = false) {
  state.activeSubcategory = subId;
  state.viewMode = "category";

  heroSection.classList.add("hidden");
  categoriesSection.classList.add("hidden");
  featuresSection.classList.add("hidden");
  categoryPageView.classList.remove("hidden");

  // Level 3: Inside Sub-Category -> Centered Sub-category Name + Filter Icon
  catPageTopbar.classList.remove("is-subcat-only");
  subcategoryCardsGrid.classList.add("hidden");
  productGrid.classList.remove("hidden");
  sortWrap.classList.remove("hidden");
  sortPopover.classList.add("hidden");

  renderProducts();
  if (!fromPop) {
    pushNavState({ view: "subcategory", category: state.activeCategory, subcategory: subId });
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openSearchOrFavoritesPage(fromPop = false) {
  state.viewMode = "category";
  heroSection.classList.add("hidden");
  categoriesSection.classList.add("hidden");
  featuresSection.classList.add("hidden");
  categoryPageView.classList.remove("hidden");

  catPageTopbar.classList.remove("is-subcat-only");
  subcategoryCardsGrid.classList.add("hidden");
  productGrid.classList.remove("hidden");
  sortWrap.classList.remove("hidden");
  sortPopover.classList.add("hidden");
  renderProducts();

  if (!fromPop) {
    pushNavState({ view: state.favoritesOnly ? "favorites" : "search" });
  }
}

function renderSubcategoryCards(catId) {
  const cat = CATEGORIES.find((c) => c.id === catId);
  if (!cat) {
    subcategoryCardsGrid.classList.add("hidden");
    subcategoryCardsGrid.innerHTML = "";
    return;
  }

  subcategoryCardsGrid.innerHTML = "";

  cat.subcategories.forEach((sub, idx) => {
    const count = PRODUCTS.filter((p) => p.subcategory === sub.id).length;
    const card = document.createElement("button");
    card.className = "subcat-card";
    card.style.animationDelay = `${Math.min(idx * 55, 220)}ms`;
    card.innerHTML = `
      <img src="${sub.image}" alt="${sub.name}" loading="lazy" decoding="async" />
      <div>
        <div class="subcat-card-title">${sub.name}</div>
        <div class="subcat-card-meta">${count} ${count === 1 ? "item" : "items"}</div>
      </div>
    `;
    card.addEventListener("click", () => openSubcategoryPage(sub.id));
    subcategoryCardsGrid.appendChild(card);
  });
}

catPageBackBtn.addEventListener("click", () => {
  if (history.state && history.state.view !== "home") {
    history.back();
  } else if (state.activeSubcategory && state.activeCategory) {
    openCategoryPage(state.activeCategory, true);
  } else {
    showHomeView(true);
  }
});
clearFiltersBtn.addEventListener("click", showHomeView);

/* ==========================================================================
   3. PRODUCT GRID (Inside Sub-Category / Search / Favorites)
   ========================================================================== */

function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.favoritesOnly) {
    list = list.filter((p) => state.favorites.has(p.id));
  }
  if (state.activeCategory) {
    list = list.filter((p) => p.category === state.activeCategory);
  }
  if (state.activeSubcategory) {
    list = list.filter((p) => p.subcategory === state.activeSubcategory);
  }
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subcategoryLabel.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  switch (state.sortBy) {
    case "price-low":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return list;
}

function renderProducts() {
  const items = getFilteredProducts();

  if (state.favoritesOnly) {
    shopSectionTitle.textContent = "Your Favorites";
  } else if (state.searchQuery.trim()) {
    shopSectionTitle.textContent = `Search: "${state.searchQuery.trim()}"`;
  } else if (state.activeSubcategory) {
    const cat = CATEGORIES.find((c) => c.id === state.activeCategory);
    const sub = cat?.subcategories.find((s) => s.id === state.activeSubcategory);
    shopSectionTitle.textContent = sub ? sub.name : "Products";
  } else if (state.activeCategory) {
    const cat = CATEGORIES.find((c) => c.id === state.activeCategory);
    shopSectionTitle.textContent = cat ? cat.name : "Products";
  } else {
    shopSectionTitle.textContent = "Products";
  }

  productGrid.innerHTML = "";

  if (items.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  items.forEach((product, idx) => {
    const isFav = state.favorites.has(product.id);
    const card = document.createElement("article");
    card.className = "product-card";
    card.style.animationDelay = `${Math.min(idx * 45, 270)}ms`;
    card.innerHTML = `
      <div class="product-img-box">
        <img src="${product.variants[0].image}" alt="${product.name}" loading="lazy" decoding="async" />
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <button class="product-fav-btn ${isFav ? "is-fav" : ""}" data-fav-id="${product.id}" aria-label="Favorite">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <div class="product-card-body">
        <span class="product-subcat-label">${product.subcategoryLabel}</span>
        <h3 class="product-card-title">${product.name}</h3>
        <div class="product-card-meta">
          <span class="star-icon">&#9733;</span>
          <span>${product.rating}</span>
          <span>(${product.reviews})</span>
        </div>
        <div class="product-card-bottom">
          <div class="product-price-group">
            <span class="product-price">${formatINR(product.price)}</span>
            ${product.mrp && product.mrp > product.price ? `<span class="product-mrp">${formatINR(product.mrp)}</span>` : ""}
          </div>
          <button class="quick-add-btn" data-quick-add="${product.id}" aria-label="Quick add to cart">+</button>
        </div>
      </div>
    `;

    card.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-id]");
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(product.id);
        return;
      }
      const addBtn = e.target.closest("[data-quick-add]");
      if (addBtn) {
        e.stopPropagation();
        addToCart(product.id, 0, product.sizes[1] || product.sizes[0]);
        return;
      }
      openProductDetail(product.id);
    });

    productGrid.appendChild(card);
  });
}

filterToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  sortPopover.classList.toggle("hidden");
});

sortPopover.querySelectorAll(".sort-option").forEach((btn) => {
  btn.addEventListener("click", () => {
    sortPopover.querySelectorAll(".sort-option").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.sortBy = btn.dataset.sort;
    sortPopover.classList.add("hidden");
    renderProducts();
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".sort-wrap")) {
    sortPopover.classList.add("hidden");
  }
});

function handleSearch(val) {
  state.searchQuery = val;
  if (val.trim()) {
    state.activeCategory = null;
    state.activeSubcategory = null;
    state.favoritesOnly = false;
    openSearchOrFavoritesPage();
  } else if (state.viewMode === "category" && !state.activeCategory && !state.favoritesOnly) {
    showHomeView();
  }
}

searchInput.addEventListener("input", (e) => {
  mobileSearchInput.value = e.target.value;
  handleSearch(e.target.value);
});

mobileSearchInput.addEventListener("input", (e) => {
  searchInput.value = e.target.value;
  handleSearch(e.target.value);
});

/* ==========================================================================
   4. PRODUCT DETAIL VIEW MODAL
   ========================================================================== */

function openProductDetail(productId, fromPop = false) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.detailProduct = product;
  state.detailVariantIdx = 0;
  state.detailSize = product.sizes[1] || product.sizes[0];

  detailTopCat.textContent = product.subcategoryLabel;
  detailTitle.textContent = product.name;
  detailRating.textContent = product.rating;
  detailReviews.textContent = `(${product.reviews} reviews)`;
  detailPrice.textContent = formatINR(product.price);
  detailMrp.textContent = formatINR(product.mrp);
  detailDesc.textContent = product.description;

  if (product.tag) {
    detailBadge.textContent = product.tag;
    detailBadge.classList.remove("hidden");
  } else {
    detailBadge.classList.add("hidden");
  }

  updateDetailGallery();
  updateDetailSizes();
  updateDetailFavIcon();
  renderOtherColors(product);

  productModalBackdrop.classList.remove("hidden");
  productDetailModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  if (!fromPop) {
    const base = history.state || { view: state.viewMode };
    pushNavState({ ...base, modal: "product", productId });
  }
}

function renderOtherColors(currentProduct) {
  const siblings = PRODUCTS.filter((p) => p.subcategory === currentProduct.subcategory);
  if (siblings.length <= 1) {
    detailOtherColors.classList.add("hidden");
    return;
  }

  detailOtherColors.classList.remove("hidden");
  detailOtherColorsRow.innerHTML = "";

  siblings.forEach((item) => {
    const card = document.createElement("button");
    card.className = `other-color-card ${item.id === currentProduct.id ? "active" : ""}`;
    // Extract short colour/style name after dash if present
    const shortLabel = item.name.includes("–")
      ? item.name.split("–").pop().trim()
      : item.name.includes("-")
        ? item.name.split("-").pop().trim()
        : item.name;

    card.innerHTML = `
      <img src="${item.variants[0]?.image || ""}" alt="${item.name}" loading="lazy" />
      <div class="other-color-name">${shortLabel}</div>
      <div class="other-color-price">${formatINR(item.price)}</div>
    `;
    card.addEventListener("click", () => {
      if (item.id !== currentProduct.id) {
        openProductDetail(item.id, true);
        productDetailModal.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    detailOtherColorsRow.appendChild(card);
  });
}

function updateDetailGallery() {
  const p = state.detailProduct;
  const activeVar = p.variants[state.detailVariantIdx];
  detailMainImg.src = activeVar.image;
  detailMainImg.alt = `${p.name} - ${activeVar.color}`;

  detailVariantsRow.innerHTML = "";
  p.variants.forEach((v, idx) => {
    const btn = document.createElement("button");
    btn.className = `variant-thumb-btn ${idx === state.detailVariantIdx ? "active" : ""}`;
    btn.title = v.color;
    btn.innerHTML = `<img src="${v.image}" alt="${v.color}" />`;
    btn.addEventListener("click", () => {
      state.detailVariantIdx = idx;
      updateDetailGallery();
    });
    detailVariantsRow.appendChild(btn);
  });
}

function updateDetailSizes() {
  const p = state.detailProduct;
  selectedSizeLabel.textContent = state.detailSize;
  detailSizePills.innerHTML = "";

  p.sizes.forEach((sz) => {
    const btn = document.createElement("button");
    btn.className = `size-pill ${sz === state.detailSize ? "active" : ""}`;
    btn.textContent = sz;
    btn.addEventListener("click", () => {
      state.detailSize = sz;
      updateDetailSizes();
    });
    detailSizePills.appendChild(btn);
  });
}

function updateDetailFavIcon() {
  if (!state.detailProduct) return;
  const isFav = state.favorites.has(state.detailProduct.id);
  detailFavBtn.classList.toggle("is-fav", isFav);
  detailFavBtn.querySelector("svg").style.fill = isFav ? "var(--danger)" : "none";
  detailFavBtn.style.color = isFav ? "var(--danger)" : "var(--navy)";
}

function closeProductDetail(fromPop = false) {
  if (!fromPop && history.state && history.state.modal === "product") {
    history.back();
    return;
  }
  productModalBackdrop.classList.add("hidden");
  productDetailModal.classList.add("hidden");
  document.body.style.overflow = "";
}

detailBackBtn.addEventListener("click", () => closeProductDetail(false));
productModalBackdrop.addEventListener("click", () => closeProductDetail(false));

detailFavBtn.addEventListener("click", () => {
  if (!state.detailProduct) return;
  toggleFavorite(state.detailProduct.id);
  updateDetailFavIcon();
});

detailShareBtn.addEventListener("click", () => {
  showToast("Product link copied!");
});

detailAddToCartBtn.addEventListener("click", () => {
  if (!state.detailProduct) return;
  addToCart(state.detailProduct.id, state.detailVariantIdx, state.detailSize);
});

detailBuyNowBtn.addEventListener("click", () => {
  if (!state.detailProduct) return;
  addToCart(state.detailProduct.id, state.detailVariantIdx, state.detailSize);
  closeProductDetail(true);
  openCart(false);
});

/* ==========================================================================
   5. WISHLIST & CART DRAWER
   ========================================================================== */

function toggleFavorite(productId) {
  if (state.favorites.has(productId)) {
    state.favorites.delete(productId);
    showToast("Removed from favorites");
  } else {
    state.favorites.add(productId);
    showToast("Saved to favorites");
  }
  wishlistCountBadge.textContent = state.favorites.size;
  wishlistCountBadge.classList.toggle("hidden", state.favorites.size === 0);
  if (state.viewMode === "category") {
    renderProducts();
  }
}

wishlistNavBtn.addEventListener("click", () => {
  state.favoritesOnly = true;
  state.activeCategory = null;
  state.activeSubcategory = null;
  openSearchOrFavoritesPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function addToCart(productId, variantIdx, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const variant = product.variants[variantIdx] || product.variants[0];
  const key = `${productId}-${variant.color}-${size}`;

  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      productId,
      name: product.name,
      price: product.price,
      color: variant.color,
      image: variant.image,
      size,
      qty: 1
    });
  }

  updateCartUI();
  showToast(`Added "${product.name}" to cart`);
}

function updateCartQty(key, delta) {
  const item = state.cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.key !== key);
  }
  updateCartUI();
}

function getCartTotals() {
  const totalCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  let discount = 0;

  if (state.appliedCoupon && subtotal > 0) {
    if (state.appliedCoupon.type === "percent") {
      discount = Math.round((subtotal * state.appliedCoupon.value) / 100);
    } else {
      discount = Math.min(subtotal, state.appliedCoupon.value);
    }
  }
  const total = Math.max(0, subtotal - discount);
  return { totalCount, subtotal, discount, total };
}

function updateCartUI() {
  const { totalCount, subtotal, discount, total } = getCartTotals();

  cartCountBadge.textContent = totalCount;
  bottomCartBadge.textContent = totalCount;
  bottomCartBadge.classList.toggle("hidden", totalCount === 0);
  cartDrawerCount.textContent = `(${totalCount})`;
  cartSubtotal.textContent = formatINR(subtotal);
  cartTotal.textContent = formatINR(total);

  if (discount > 0 && state.appliedCoupon) {
    cartDiscountRow.classList.remove("hidden");
    cartDiscountAmount.textContent = `-${formatINR(discount)}`;
    couponAppliedRow.classList.remove("hidden");
    couponAppliedLabel.textContent = `${state.appliedCoupon.code} (${state.appliedCoupon.label})`;
  } else {
    cartDiscountRow.classList.add("hidden");
    couponAppliedRow.classList.add("hidden");
  }

  if (total >= 999) {
    cartShippingNote.textContent = "You unlocked FREE Pan-India Shipping!";
  } else if (total > 0) {
    cartShippingNote.textContent = `Add ${formatINR(999 - total)} more for FREE shipping`;
  } else {
    cartShippingNote.textContent = "Free shipping on orders above \u20B9999";
  }

  cartItemsContainer.innerHTML = "";
  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `<div class="cart-empty">Your cart is empty. Explore Super Collections to add items!</div>`;
    return;
  }

  state.cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">${item.color} &bull; Size ${item.size}</div>
        <div class="cart-item-controls">
          <div class="qty-stepper">
            <button data-qty-minus="${item.key}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button data-qty-plus="${item.key}" aria-label="Increase quantity">+</button>
          </div>
          <strong>${formatINR(item.price * item.qty)}</strong>
        </div>
      </div>
    `;
    row.querySelector(`[data-qty-minus="${item.key}"]`).addEventListener("click", () => updateCartQty(item.key, -1));
    row.querySelector(`[data-qty-plus="${item.key}"]`).addEventListener("click", () => updateCartQty(item.key, 1));
    cartItemsContainer.appendChild(row);
  });
}

function openCart(fromPop = false) {
  cartBackdrop.classList.remove("hidden");
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  if (!fromPop) {
    const base = history.state || { view: state.viewMode };
    pushNavState({ ...base, drawer: "cart" });
  }
}

function closeCart(fromPop = false) {
  if (!fromPop && history.state && history.state.drawer === "cart") {
    history.back();
    return;
  }
  cartBackdrop.classList.add("hidden");
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

cartNavBtn.addEventListener("click", () => openCart(false));
closeCartBtn.addEventListener("click", () => closeCart(false));
cartBackdrop.addEventListener("click", () => closeCart(false));

// Coupon Code Handlers
applyCouponBtn.addEventListener("click", () => {
  const code = couponInput.value.trim().toUpperCase();
  if (!code) {
    showToast("Enter a coupon code");
    return;
  }
  const latestCoupons = StoreDB.getCoupons();
  const found = latestCoupons.find((c) => c.code.toUpperCase() === code);
  if (!found) {
    showToast("Invalid coupon code (Try SUPER10 or WELCOME100)");
    return;
  }
  state.appliedCoupon = found;
  couponInput.value = "";
  updateCartUI();
  showToast(`Coupon ${found.code} applied!`);
});

removeCouponBtn.addEventListener("click", () => {
  state.appliedCoupon = null;
  updateCartUI();
  showToast("Coupon removed");
});

// Checkout & Payment Flow
let checkoutCustomer = null;

function openCheckoutModal() {
  const { totalCount, total } = getCartTotals();
  checkoutMiniItems.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;
  checkoutMiniTotal.textContent = formatINR(total);

  checkoutHeaderTitle.textContent = "Delivery Details";
  checkoutStepPill.textContent = "1 / 2";
  checkoutStepPill.classList.remove("hidden");
  checkoutAddressForm.classList.remove("hidden");
  checkoutPaymentStep.classList.add("hidden");
  checkoutSuccessStep.classList.add("hidden");

  checkoutBackdrop.classList.remove("hidden");
  checkoutModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  const base = history.state || { view: state.viewMode };
  pushNavState({ ...base, modal: "checkout" });
}

function closeCheckoutModal(fromPop = false) {
  if (!fromPop && history.state && history.state.modal === "checkout") {
    history.back();
    return;
  }
  checkoutBackdrop.classList.add("hidden");
  checkoutModal.classList.add("hidden");
  document.body.style.overflow = "";
}

checkoutBtn.addEventListener("click", () => {
  if (state.cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }
  closeCart(true);
  openCheckoutModal();
});

checkoutBackBtn.addEventListener("click", () => {
  if (!checkoutPaymentStep.classList.contains("hidden")) {
    // Go back from Payment step to Address step
    checkoutHeaderTitle.textContent = "Delivery Details";
    checkoutStepPill.textContent = "1 / 2";
    checkoutPaymentStep.classList.add("hidden");
    checkoutAddressForm.classList.remove("hidden");
  } else {
    closeCheckoutModal(false);
  }
});

checkoutBackdrop.addEventListener("click", () => closeCheckoutModal(false));

checkoutAddressForm.addEventListener("submit", (e) => {
  e.preventDefault();
  checkoutCustomer = {
    name: document.getElementById("custName").value.trim(),
    phone: document.getElementById("custPhone").value.trim(),
    email: document.getElementById("custEmail").value.trim(),
    address: document.getElementById("custAddress").value.trim(),
    city: document.getElementById("custCity").value.trim(),
    pincode: document.getElementById("custPincode").value.trim()
  };

  const { total } = getCartTotals();
  payDeliverTo.textContent = `${checkoutCustomer.name} (${checkoutCustomer.city} - ${checkoutCustomer.pincode})`;
  payTotalAmount.textContent = formatINR(total);

  checkoutHeaderTitle.textContent = "Payment";
  checkoutStepPill.textContent = "2 / 2";
  checkoutAddressForm.classList.add("hidden");
  checkoutPaymentStep.classList.remove("hidden");
});

document.querySelectorAll('input[name="payMethod"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    document.querySelectorAll(".payment-option").forEach((opt) => opt.classList.remove("active"));
    radio.closest(".payment-option").classList.add("active");

    upiSubbox.classList.toggle("hidden", radio.value !== "UPI");
    cardSubbox.classList.toggle("hidden", radio.value !== "Card");
  });
});

placeOrderBtn.addEventListener("click", () => {
  const selectedPay = document.querySelector('input[name="payMethod"]:checked')?.value || "UPI";
  const { subtotal, discount, total } = getCartTotals();
  const orderId = `#SC-${Math.floor(10000 + Math.random() * 90000)}`;

  StoreDB.saveOrder({
    id: orderId,
    date: new Date().toLocaleString("en-IN"),
    customer: checkoutCustomer,
    items: [...state.cart],
    coupon: state.appliedCoupon ? state.appliedCoupon.code : null,
    subtotal,
    discount,
    total,
    paymentMethod: selectedPay,
    status: "Confirmed"
  });

  confirmedOrderId.textContent = orderId;
  confirmedPayMethod.textContent = selectedPay;
  confirmedOrderTotal.textContent = formatINR(total);

  state.cart = [];
  state.appliedCoupon = null;
  updateCartUI();

  checkoutHeaderTitle.textContent = "Order Confirmed";
  checkoutStepPill.classList.add("hidden");
  checkoutPaymentStep.classList.add("hidden");
  checkoutSuccessStep.classList.remove("hidden");
});

doneOrderBtn.addEventListener("click", () => {
  closeCheckoutModal(false);
  showHomeView(false);
});

/* ==========================================================================
   6. NAVIGATION, MOBILE MENU & FOOTER LINKS
   ========================================================================== */

document.getElementById("brandLogo").addEventListener("click", (e) => {
  e.preventDefault();
  showHomeView();
});

document.querySelectorAll(".desktop-nav .nav-link, .drawer-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (href === "#hero" || href === "#categories" || href === "#features") {
      if (state.viewMode !== "home") {
        e.preventDefault();
        showHomeView();
        if (href !== "#hero") {
          setTimeout(() => {
            document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
          }, 80);
        }
      }
    } else if (href === "#shop") {
      e.preventDefault();
      openCategoryPage("shirts");
    }
    closeMobileMenu();
  });
});

function openMobileMenu(fromPop = false) {
  mobileMenuBackdrop.classList.remove("hidden");
  mobileMenuDrawer.classList.add("open");
  if (!fromPop) {
    const base = history.state || { view: state.viewMode };
    pushNavState({ ...base, drawer: "menu" });
  }
}

function closeMobileMenu(fromPop = false) {
  if (!fromPop && history.state && history.state.drawer === "menu") {
    history.back();
    return;
  }
  mobileMenuBackdrop.classList.add("hidden");
  mobileMenuDrawer.classList.remove("open");
}

mobileMenuBtn.addEventListener("click", () => openMobileMenu(false));
closeMobileMenuBtn.addEventListener("click", () => closeMobileMenu(false));
mobileMenuBackdrop.addEventListener("click", () => closeMobileMenu(false));

// Populate Quick Shop category chips in Side Menu
if (drawerCatChips) {
  drawerCatChips.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const chip = document.createElement("button");
    chip.className = "drawer-cat-chip";
    chip.textContent = cat.name;
    chip.addEventListener("click", () => {
      closeMobileMenu(true);
      openCategoryPage(cat.id);
    });
    drawerCatChips.appendChild(chip);
  });
}

drawerFavBtn?.addEventListener("click", () => {
  closeMobileMenu(true);
  state.favoritesOnly = true;
  state.activeCategory = null;
  state.activeSubcategory = null;
  openSearchOrFavoritesPage();
  window.scrollTo({ top: 0, behavior: "instant" });
});

drawerCartBtn?.addEventListener("click", () => {
  closeMobileMenu(true);
  openCart();
});

document.querySelectorAll(".bottom-nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".bottom-nav-item").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const target = btn.dataset.nav;
    if (target === "home") {
      showHomeView();
    } else if (target === "shop") {
      showHomeView();
      setTimeout(() => {
        document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else if (target === "search") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => {
        mobileSearchInput.focus();
      }, 220);
    } else if (target === "favorites") {
      state.favoritesOnly = true;
      state.activeCategory = null;
      state.activeSubcategory = null;
      openSearchOrFavoritesPage();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (target === "cart") {
      openCart();
    }
  });
});

/* ==========================================================================
   INITIALIZE STOREFRONT
   ========================================================================== */

pushNavState({ view: "home" }, true);
initHeroSlider();
renderMainCategories();
updateCartUI();
