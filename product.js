document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const product = products.find(p => p.id === id);
  if (!product) {
    renderNotFound();
    return;
  }

  document.title = `${product.name} — WeComShop`;
  renderProductPage(product);
  updateCartBadge();
});

function renderProductPage(product) {
  const container = document.getElementById("productPage");
  if (!container) return;

  document.title = `${product.name} — WeComShop`;

  const bcCategory = document.getElementById("breadcrumbCategory");
  const bcProduct = document.getElementById("breadcrumbProduct");
  if (bcCategory) bcCategory.textContent = product.category;
  if (bcProduct) bcProduct.textContent = product.name;

  const specsRows = Object.entries(product.specs)
    .map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`)
    .join("");

  const images = Array.isArray(product.images) && product.images.length
    ? product.images
    : [product.img];

  container.innerHTML = `
    <div class="product-detail">
      <a class="back-link" href="index.html">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>
        חזרה לחנות
      </a>

      <div class="product-detail-img">
        ${images.length > 1 ? `
          <div class="product-thumbs-wrap">
            <div class="product-image-thumbs" id="thumbsCol">
              ${images.map((src, index) => `
                <button class="product-thumb${index === 0 ? " active" : ""}" type="button" data-index="${index}" aria-label="תמונה ${index + 1}">
                  <img src="${src}" alt="${product.name} תמונה ${index + 1}" loading="lazy" />
                </button>`).join("")}
            </div>
            <div class="thumbs-nav-row">
              <button class="thumbs-nav-btn thumbs-nav-up" type="button" aria-label="גלול למעלה">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="18 15 12 9 6 15"/></svg>
              </button>
              <button class="thumbs-nav-btn thumbs-nav-down" type="button" aria-label="גלול למטה">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
          </div>` : ""}
        <div class="product-image-main-wrap">
          <div class="product-image-main" id="mainImgScroller">
            ${images.map((src) => `
              <div class="product-image-slide">
                <img src="${src}" alt="${product.name}" />
              </div>`).join("")}
          </div>
          ${images.length > 1 ? `
            <button class="main-nav-btn main-nav-prev" type="button" aria-label="התמונה הקודמת">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
            <button class="main-nav-btn main-nav-next" type="button" aria-label="התמונה הבאה">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>` : ""}
          ${images.length > 1 ? `
            <div class="gallery-dots" id="galleryDots">
              ${images.map((_, i) => `<span class="gallery-dot${i === 0 ? " active" : ""}" data-index="${i}"></span>`).join("")}
            </div>` : ""}
        </div>
      </div>

      <div class="product-detail-info">
        <div class="modal-cat">${product.category} · ${product.brand}</div>
        <h1 class="modal-name">${product.name}</h1>
        <div class="stars" style="margin-bottom:14px">${stars(product.rating)} <span class="rating-value">${product.rating} · ${product.reviews} ביקורות</span></div>
        <div class="modal-desc">${product.fullDesc}</div>

        <div class="modal-specs"><table>${specsRows}</table></div>

        <div class="product-connectivity" style="margin-bottom:20px">
          ${product.connectivity.map(c => `<span class="conn-tag">${c}</span>`).join("")}
        </div>

        <div class="modal-footer">
          <div>
            <div class="modal-price">₪${product.price.toLocaleString()}${product.oldPrice ? ` <span class="price-old">₪${product.oldPrice.toLocaleString()}</span>` : ""}</div>
            <div class="${product.inStock ? "in-stock" : "out-stock"}" style="margin-top:6px">
              ${product.inStock ? "✓ במלאי" : "✗ אזל מהמלאי"}
            </div>
          </div>
          <button class="modal-add-btn" ${!product.inStock ? "disabled style='opacity:.5;cursor:not-allowed'" : ""} onclick="addToCartPage(${product.id})">
            ${product.inStock ? "הוסף לעגלה" : "אזל מהמלאי"}
          </button>
        </div>
      </div>
    </div>
  `;

  const mainScroller = document.getElementById("mainImgScroller");
  const slides = mainScroller ? Array.from(mainScroller.children) : [];
  const thumbs = Array.from(document.querySelectorAll(".product-thumb"));
  const dots = Array.from(document.querySelectorAll(".gallery-dot"));

  thumbs.forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      slides[idx]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    });
  });

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.index);
      slides[idx]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    });
  });

  if (mainScroller && slides.length > 1) {
    let scrollTimer;
    mainScroller.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const scrollerBox = mainScroller.getBoundingClientRect();
        let closestIdx = 0;
        let closestDist = Infinity;
        slides.forEach((slide, i) => {
          const dist = Math.abs(slide.getBoundingClientRect().left - scrollerBox.left);
          if (dist < closestDist) { closestDist = dist; closestIdx = i; }
        });
        thumbs.forEach(t => t.classList.remove("active"));
        dots.forEach(d => d.classList.remove("active"));
        const activeThumb = thumbs[closestIdx];
        if (activeThumb) {
          activeThumb.classList.add("active");
          activeThumb.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        const activeDot = dots[closestIdx];
        if (activeDot) activeDot.classList.add("active");
      }, 100);
    });
  }

  function getActiveIndex() {
    const active = thumbs.findIndex(t => t.classList.contains("active"));
    return active >= 0 ? active : 0;
  }

  const prevBtn = document.querySelector(".main-nav-prev");
  const nextBtn = document.querySelector(".main-nav-next");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const idx = Math.max(0, getActiveIndex() - 1);
      slides[idx]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const idx = Math.min(slides.length - 1, getActiveIndex() + 1);
      slides[idx]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    });
  }

  const thumbsColEl = document.getElementById("thumbsCol");
  const thumbsUpBtn = document.querySelector(".thumbs-nav-up");
  const thumbsDownBtn = document.querySelector(".thumbs-nav-down");
  if (thumbsUpBtn && thumbsColEl) {
    thumbsUpBtn.addEventListener("click", () => thumbsColEl.scrollBy({ top: -90, behavior: "smooth" }));
  }
  if (thumbsDownBtn && thumbsColEl) {
    thumbsDownBtn.addEventListener("click", () => thumbsColEl.scrollBy({ top: 90, behavior: "smooth" }));
  }
}

function addToCartPage(id) {
  const product = products.find(p => p.id === id);
  if (!product || !product.inStock) return;
  const cart = loadCart();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart(cart);
  updateCartBadge();
  showToast(`"${product.name}" נוסף לעגלה`);
}

function renderNotFound() {
  const container = document.getElementById("productPage");
  if (!container) return;
  const bcCategory = document.getElementById("breadcrumbCategory");
  const bcProduct = document.getElementById("breadcrumbProduct");
  if (bcCategory) bcCategory.textContent = "";
  if (bcProduct) bcProduct.textContent = "מוצר לא נמצא";
  container.innerHTML = `
    <div class="product-not-found">
      <p>המוצר לא נמצא.</p>
      <a href="index.html">חזרה לחנות</a>
    </div>`;
}

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2800);
}
