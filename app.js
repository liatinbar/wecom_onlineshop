// ─── מצב יישום ─────────────────────────────────────────────────────────────
let cart = loadCart();
let activeCategories   = new Set();
let activeBrands       = new Set();
let activeScreenSizes  = new Set();
let activeStorages     = new Set();
let maxPrice  = 5000;
let searchQuery = "";
let sortMode  = "default";

// ─── נתונים נגזרים ────────────────────────────────────────────────────────
const allCategories   = [...new Set(products.map(p => p.category))].sort();
const allBrands       = [...new Set(products.map(p => p.brand))].sort();
const allScreenSizes  = [...new Set(products.map(p => p.screenSize).filter(Boolean))]
  .sort((a, b) => parseFloat(a) - parseFloat(b));
const allStorages     = [...new Set(products.map(p => p.storage).filter(Boolean))]
  .sort((a, b) => parseStorageGB(a) - parseStorageGB(b));

function parseStorageGB(s) {
  if (!s) return 0;
  if (s.endsWith("TB")) return parseFloat(s) * 1024;
  return parseFloat(s);
}

// ─── אתחול ────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  buildFilters();
  buildCatPills();
  setupMobile();
  renderProducts();
  bindEvents();
  syncInventoryBackground();
});

function setupMobile() {
  if (window.innerWidth <= 768) {
    document.querySelectorAll(".filter-options, .price-range").forEach(el => el.classList.add("collapsed"));
    document.querySelectorAll(".accordion-toggle").forEach(btn => btn.classList.add("collapsed"));
  }

  const sidebar   = document.querySelector(".sidebar");
  const backdrop  = document.getElementById("drawerBackdrop");
  const closeBtn  = document.getElementById("drawerClose");
  const filterBtn = document.getElementById("filterNavBtn");
  const searchBtn = document.getElementById("searchNavBtn");

  function openDrawer() {
    sidebar.classList.add("drawer-open");
    backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    sidebar.classList.remove("drawer-open");
    backdrop.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (filterBtn) filterBtn.addEventListener("click", openDrawer);
  if (closeBtn)  closeBtn.addEventListener("click", closeDrawer);
  if (backdrop)  backdrop.addEventListener("click", closeDrawer);

  if (searchBtn) searchBtn.addEventListener("click", () => {
    const input = document.getElementById("searchInput");
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => input.focus(), 300);
  });
}

function buildCatPills() {
  const container = document.getElementById("catPills");
  if (!container) return;
  container.innerHTML = ["הכל", ...allCategories].map(cat =>
    `<button class="cat-pill${cat === "הכל" ? " active" : ""}" data-cat="${cat}">${cat}</button>`
  ).join("");
  container.addEventListener("click", e => {
    const btn = e.target.closest(".cat-pill");
    if (!btn) return;
    const cat = btn.dataset.cat;
    if (cat === "הכל") {
      activeCategories.clear();
    } else {
      activeCategories.clear();
      activeCategories.add(cat);
    }
    container.querySelectorAll(".cat-pill").forEach(p =>
      p.classList.toggle("active", cat === "הכל" ? p.dataset.cat === "הכל" : p.dataset.cat === cat)
    );
    document.querySelectorAll('.filter-options input[data-type="cat"]').forEach(cb => {
      cb.checked = activeCategories.has(cb.dataset.value);
    });
    renderProducts();
  });
}

function buildFilters() {
  buildCheckboxGroup("categoryFilters", allCategories, activeCategories, "cat");
  buildCheckboxGroup("brandFilters", allBrands, activeBrands, "brand");
  buildCheckboxGroup("screenSizeFilters", allScreenSizes, activeScreenSizes, "screen");
  buildCheckboxGroup("storageFilters", allStorages, activeStorages, "storage");

}

function buildCheckboxGroup(containerId, items, activeSet, prefix) {
  const container = document.getElementById(containerId);
  container.innerHTML = items.map(item => `
    <label>
      <span>${item}</span>
      <input type="checkbox" data-type="${prefix}" data-value="${item}" />
    </label>
  `).join("");
}

function bindEvents() {
  // Search
  document.getElementById("searchInput").addEventListener("input", e => {
    searchQuery = e.target.value.toLowerCase();
    renderProducts();
  });

  // Custom sort dropdown
  const sortWrap = document.getElementById("sortWrap");
  const sortBtn  = document.getElementById("sortBtn");
  const sortMenu = document.getElementById("sortMenu");
  sortBtn.addEventListener("click", e => {
    e.stopPropagation();
    sortWrap.classList.toggle("open");
  });
  sortMenu.addEventListener("click", e => {
    const li = e.target.closest("li");
    if (!li) return;
    sortMode = li.dataset.value;
    document.getElementById("sortLabel").textContent = li.textContent;
    sortMenu.querySelectorAll("li").forEach(el => el.classList.remove("active"));
    li.classList.add("active");
    sortWrap.classList.remove("open");
    renderProducts();
  });
  document.addEventListener("click", () => sortWrap.classList.remove("open"));

  // Price range
  const rangeEl = document.getElementById("priceRange");
  rangeEl.addEventListener("input", e => {
    maxPrice = Number(e.target.value);
    document.getElementById("priceValue").textContent = `₪${maxPrice.toLocaleString()}`;
    renderProducts();
  });

  // Checkboxes (delegated — re-bind after buildFilters)
  document.querySelector(".sidebar").addEventListener("change", e => {
    if (e.target.type === "checkbox") handleCheckbox(e);
  });

  // Accordion toggles
  document.querySelectorAll(".accordion-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const panel = document.getElementById(targetId);
      btn.classList.toggle("collapsed");
      panel.classList.toggle("collapsed");
    });
  });

  document.getElementById("resetFilters").addEventListener("click", resetAll);
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", e => {
    if (e.target === document.getElementById("modalOverlay")) closeModal();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
}

function handleCheckbox(e) {
  const { type, value } = e.target.dataset;
  const setMap = { cat: activeCategories, brand: activeBrands, screen: activeScreenSizes, storage: activeStorages };
  const set = setMap[type];
  e.target.checked ? set.add(value) : set.delete(value);
  renderProducts();
}

// ─── סינון ומיון ──────────────────────────────────────────────────────────
function getFilteredProducts() {
  let list = products.filter(p => {
    if (activeCategories.size && !activeCategories.has(p.category)) return false;
    if (activeBrands.size && !activeBrands.has(p.brand)) return false;
    if (activeScreenSizes.size && !activeScreenSizes.has(p.screenSize)) return false;
    if (activeStorages.size && !activeStorages.has(p.storage)) return false;
    if (p.price > maxPrice) return false;
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery) &&
        !p.shortDesc.toLowerCase().includes(searchQuery) &&
        !p.category.toLowerCase().includes(searchQuery) &&
        !p.brand.toLowerCase().includes(searchQuery)) return false;
    return true;
  });
  if (sortMode === "price-asc")   list = list.slice().sort((a,b) => a.price - b.price);
  if (sortMode === "price-desc")  list = list.slice().sort((a,b) => b.price - a.price);
  if (sortMode === "name-asc")    list = list.slice().sort((a,b) => a.name.localeCompare(b.name));
  if (sortMode === "rating-desc") list = list.slice().sort((a,b) => b.rating - a.rating);
  return list;
}

// ─── רינדור מוצרים ────────────────────────────────────────────────────────
function renderProducts() {
  const list = getFilteredProducts();
  const grid = document.getElementById("productGrid");
  const noRes = document.getElementById("noResults");

  document.getElementById("resultCount").textContent =
    `${list.length} מוצר${list.length !== 1 ? "ים" : ""}`;

  if (!list.length) {
    grid.innerHTML = "";
    noRes.style.display = "block";
    return;
  }
  noRes.style.display = "none";

  const badgeLabel = { new: "חדש", sale: "מבצע", hot: "פופולרי" };

  grid.innerHTML = list.map(p => `
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="product-img">
        ${p.badge ? `<span class="badge badge-${p.badge}">${badgeLabel[p.badge]}</span>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <span class="img-fallback" style="display:none;font-size:3rem;align-items:center;justify-content:center;width:100%;height:100%">📦</span>
      </div>
      <div class="product-body">
        <div class="product-cat">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.shortDesc}</div>
        <div class="product-connectivity">
          ${p.connectivity.slice(0,3).map(c => `<span class="conn-tag">${c}</span>`).join("")}
          ${p.connectivity.length > 3 ? `<span class="conn-tag">+${p.connectivity.length - 3}</span>` : ""}
        </div>
      </div>
      <div class="product-footer">
        <div>
          <span class="price">₪${p.price.toLocaleString()}</span>
          ${p.oldPrice ? `<span class="price-old">₪${p.oldPrice.toLocaleString()}</span>` : ""}
          <div class="stars">${stars(p.rating)} <span style="color:#6b7280;font-size:.75rem">(${p.reviews})</span></div>
        </div>
        <button class="loved-add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">הוסף לסל</button>
      </div>
    </div>
  `).join("");
}

// ─── מודל מוצר ────────────────────────────────────────────────────────────
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const specsRows = Object.entries(p.specs)
    .map(([k,v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join("");

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-img"><img src="${p.img}" alt="${p.name}" style="max-height:220px;max-width:100%;object-fit:contain;border-radius:8px" /></div>
    <div class="modal-cat">${p.category} · ${p.brand}</div>
    <div class="modal-name">${p.name}</div>
    <div class="modal-desc">${p.fullDesc}</div>
    <div class="modal-specs"><table>${specsRows}</table></div>
    <div class="product-connectivity" style="margin-bottom:16px">
      ${p.connectivity.map(c => `<span class="conn-tag">${c}</span>`).join("")}
    </div>
    <div>
      <a href="product.html?id=${p.id}" class="modal-link-btn">לעמוד מוצר</a>
    </div>
    <div class="modal-footer">
      <div>
        <div class="modal-price">₪${p.price.toLocaleString()}${p.oldPrice ? ` <span class="price-old">₪${p.oldPrice.toLocaleString()}</span>` : ""}</div>
        <div class="stars" style="margin-top:4px">${stars(p.rating)} ${p.rating} · ${p.reviews} ביקורות</div>
        <div class="${p.inStock ? "in-stock" : "out-stock"}" style="margin-top:6px">
          ${p.inStock ? "✓ במלאי" : "✗ אזל מהמלאי"}
        </div>
      </div>
      <button class="modal-add-btn" ${!p.inStock ? "disabled style='opacity:.5;cursor:not-allowed'" : ""}
        onclick="addToCart(${p.id})">${p.inStock ? "הוסף לעגלה" : "אזל מהמלאי"}</button>
    </div>
  `;

  document.getElementById("modalOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

// ─── עגלת קניות ───────────────────────────────────────────────────────────
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p || !p.inStock) return;
  cart = loadCart();
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty += 1; } else { cart.push({ id, qty: 1 }); }
  saveCart(cart);
  updateCartBadge();
  showToast(`"${p.name}" נוסף לעגלה`);
}

// ─── איפוס ────────────────────────────────────────────────────────────────
function resetAll() {
  activeCategories.clear();
  activeBrands.clear();
  activeScreenSizes.clear();
  activeStorages.clear();
  maxPrice = 5000;
  searchQuery = "";
  sortMode = "default";

  document.getElementById("searchInput").value = "";
  document.getElementById("priceRange").value = 5000;
  document.getElementById("priceValue").textContent = "₪5,000";
  document.getElementById("sortLabel").textContent = "מיין: מומלצים";
  document.querySelectorAll("#sortMenu li").forEach((li, i) => li.classList.toggle("active", i === 0));
  document.querySelectorAll(".filter-options input[type=checkbox]").forEach(cb => cb.checked = false);

  renderProducts();
}

// ─── פונקציות עזר ─────────────────────────────────────────────────────────
function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2800);
}

// ─── קרוסלת "המוצרים שהלקוחות אוהבים" ───────────────────────────────────
(function initLovedCarousel() {
  let offset = 0;

  // Pick top-rated products (sorted by rating desc, take top 10)
  const loved = [...products]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, 10);

  const track = document.getElementById("lovedTrack");
  const prevBtn = document.getElementById("lovedPrev");
  const nextBtn = document.getElementById("lovedNext");
  if (!track) return;

  function cardWidth() {
    const c = track.querySelector(".loved-card");
    return c ? c.offsetWidth + 20 : 240;
  }

  const badgeLabel = { new: "חדש", sale: "מבצע", hot: "פופולרי" };

  track.innerHTML = loved.map((p, i) => `
    <div class="loved-card" onclick="openModal(${p.id})">
      <div class="loved-card-img">
<img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="loved-card-body">
        <div class="loved-card-name">${p.name}</div>
        <div class="loved-card-desc">${p.shortDesc}</div>
        <div class="loved-card-stars">${stars(p.rating)} <span style="color:var(--muted);font-size:.72rem">(${p.reviews})</span></div>
      </div>
      <div class="loved-card-footer">
        <div>
          <div class="loved-card-price">₪${p.price.toLocaleString()}</div>
          ${p.oldPrice ? `<div class="loved-card-old">₪${p.oldPrice.toLocaleString()}</div>` : ""}
        </div>
        <button class="loved-add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">הוסף לסל</button>
      </div>
    </div>
  `).join("");

  function getVisibleCount() {
    const wrap = track.parentElement;
    return Math.floor(wrap.offsetWidth / cardWidth());
  }

  function clampOffset() {
    const max = Math.max(0, loved.length - getVisibleCount());
    offset = Math.max(0, Math.min(offset, max));
  }

  function applyTransform() {
    clampOffset();
    track.style.transform = `translateX(${offset * cardWidth()}px)`;
    prevBtn.disabled = offset === 0;
    nextBtn.disabled = offset >= loved.length - getVisibleCount();
  }

  prevBtn.addEventListener("click", () => { offset = Math.max(0, offset - 1); applyTransform(); });
  nextBtn.addEventListener("click", () => { offset++; applyTransform(); });
  window.addEventListener("resize", applyTransform);
  applyTransform();
})();

// ─── סנכרון שקט עם MTMobile (רקע) ────────────────────────────────────────
async function syncInventoryBackground() {
  try {
    const res  = await fetch("/api/sync");
    const data = await res.json();
    if (!data.ok || !data.products.length) return;

    const wecomNames = new Set(products.map(p => p.name.trim().toLowerCase()));
    let added = 0;
    data.products.forEach(p => {
      const key = p.name.trim().toLowerCase();
      if (!wecomNames.has(key) && p.price > 0) {
        products.push(p);
        wecomNames.add(key);
        added++;
      } else {
        const existing = products.find(x => x.name.trim().toLowerCase() === key);
        if (existing) {
          existing.price   = p.price;
          existing.inStock = p.inStock;
        }
      }
    });

    if (added > 0) {
      renderProducts();
      console.log(`[sync] ${added} מוצרים חדשים מ-MTMobile`);
    }
  } catch {
    // Silently ignore — server may not be running
  }
}

// Hero button: filter to smartphones and scroll to the products, like the live site's category link
document.querySelector("[data-hero-cat]")?.addEventListener("click", (e) => {
  e.preventDefault();
  const cat = e.currentTarget.dataset.heroCat;
  const pill = document.querySelector(`.cat-pill[data-cat="${cat}"]`);
  if (pill) pill.click();
  else { const cb = document.querySelector(`input[data-value="${cat}"]`); if (cb && !cb.checked) cb.click(); }
  document.getElementById("productGrid")?.scrollIntoView({ behavior: "smooth", block: "start" });
});
