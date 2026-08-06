// ─── קוד קופון ───────────────────────────────────────────────────────────
const PROMO_CODES = {
  "WECOM10": 10,
  "SALE15":  15,
  "VIP20":   20
};
let activePromo = null;

// ─── אתחול ────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderCart();
});

// ─── רינדור עגלה ──────────────────────────────────────────────────────────
function renderCart() {
  const cart = loadCart();
  const container = document.getElementById("cartItems");
  const summary   = document.getElementById("orderSummary");

  if (!cart.length) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <p>העגלה שלך ריקה</p>
        <a href="index.html">התחל לקנות</a>
      </div>`;
    summary.style.display = "none";
    return;
  }

  summary.style.display = "block";

  container.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    if (!p) return "";
    const lineTotal = p.price * item.qty;
    return `
      <div class="cart-item" data-id="${p.id}">
        <div class="cart-item-img">
          <img src="${p.img}" alt="${p.name}"
               onerror="this.style.display='none'" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-cat">${p.category}</div>
          <div class="cart-item-name">${p.name}</div>
          <div style="margin-top:6px">
            ${p.oldPrice ? `<span class="cart-item-old">₪${p.oldPrice.toLocaleString()}</span>` : ""}
            <span class="cart-item-price">₪${p.price.toLocaleString()}</span>
            ${item.qty > 1 ? `<span style="font-size:.8rem;color:var(--muted);margin-right:6px">× ${item.qty} = ₪${lineTotal.toLocaleString()}</span>` : ""}
          </div>
        </div>
        <div class="cart-item-controls">
          <div class="qty-control">
            <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
          </div>
          <button class="remove-btn" onclick="removeItem(${p.id})">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
            </svg>
            הסר
          </button>
        </div>
      </div>`;
  }).join("");

  updateSummary();
}

// ─── שינוי כמות ───────────────────────────────────────────────────────────
function changeQty(id, delta) {
  let cart = loadCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
    showToast("המוצר הוסר מהעגלה");
  }
  saveCart(cart);
  updateCartBadge();
  renderCart();
}

// ─── הסרת מוצר ────────────────────────────────────────────────────────────
function removeItem(id) {
  const p = products.find(x => x.id === id);
  let cart = loadCart().filter(i => i.id !== id);
  saveCart(cart);
  updateCartBadge();
  renderCart();
  if (p) showToast(`"${p.name}" הוסר מהעגלה`);
}

// ─── סיכום הזמנה ──────────────────────────────────────────────────────────
function updateSummary() {
  const cart = loadCart();
  const subtotal = cart.reduce((sum, item) => {
    const p = products.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const discount   = activePromo ? Math.round(subtotal * activePromo / 100) : 0;
  const afterDisc  = subtotal - discount;
  const shipping   = afterDisc >= 299 ? 0 : 29;
  const total      = afterDisc + shipping;

  document.getElementById("subtotal").textContent    = `₪${subtotal.toLocaleString()}`;
  document.getElementById("shippingCost").textContent = shipping === 0
    ? '<span style="color:var(--green);font-weight:700">חינם</span>'
    : `₪${shipping}`;
  document.getElementById("shippingCost").innerHTML  = shipping === 0
    ? '<span style="color:var(--green);font-weight:700">חינם ✓</span>'
    : `₪${shipping}`;
  document.getElementById("totalAmt").textContent    = `₪${total.toLocaleString()}`;

  const discRow = document.getElementById("discountRow");
  if (discount > 0) {
    discRow.style.display = "flex";
    document.getElementById("discountAmt").textContent = `−₪${discount.toLocaleString()} (${activePromo}%)`;
  } else {
    discRow.style.display = "none";
  }

  // free shipping hint
  const hint = document.getElementById("shippingHint");
  if (hint) {
    if (shipping > 0) {
      const remaining = 299 - afterDisc;
      hint.textContent = remaining > 0
        ? `הוסף עוד ₪${remaining} לקבלת משלוח חינם`
        : "";
    } else {
      hint.textContent = "";
    }
  }
}

// ─── קוד קופון ────────────────────────────────────────────────────────────
function applyPromo() {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const msg  = document.getElementById("promoMsg");
  if (PROMO_CODES[code]) {
    activePromo = PROMO_CODES[code];
    msg.style.color = "var(--green)";
    msg.textContent = `✓ קוד אושר — ${activePromo}% הנחה!`;
    updateSummary();
  } else {
    msg.style.color = "var(--red)";
    msg.textContent = "קוד שגוי, נסה שוב.";
  }
}

// ─── תשלום ────────────────────────────────────────────────────────────────
function checkout() {
  showToast("מועבר לדף התשלום… 🎉");
  setTimeout(() => {
    saveCart([]);
    updateCartBadge();
    renderCart();
  }, 2000);
}

// ─── Toast ────────────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2800);
}
