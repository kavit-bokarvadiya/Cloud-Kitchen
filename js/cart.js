/**
 * ============================================================
 * SATVIK BHOJAN — Multilingual Shopping Cart & WhatsApp Checkout
 * ============================================================
 * Uses localStorage so cart persists across all pages.
 * Generates a formatted WhatsApp order message in the visitor's
 * currently selected language (en / gu / hi).
 */

const CART_STORAGE_KEY = "aarogya_rasoi_cart_v1";

const Cart = {
  items: [],

  init() {
    this.load();
    this.injectCartDrawer();
    this.render();
    this.updateBadges();

    if (typeof I18N !== "undefined") {
      I18N.onChange(() => {
        this.render();
        this.updateBadges();
      });
    }
  },

  load() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) {
        this.items = [];
        return;
      }
      // Strictly re-validate every stored cart entry against trusted catalog
      this.items = parsed
        .map((entry) =>
          typeof SatvikSecurity !== "undefined" ? SatvikSecurity.validateCartEntry(entry) : entry
        )
        .filter(Boolean);
      this.save();
    } catch {
      this.items = [];
    }
  },

  save() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
    } catch {
      // Ignore storage quota errors gracefully
    }
  },

  getMenuItemById(id) {
    return SITE_CONFIG.menuItems.find((item) => item.id === id) || null;
  },

  getLocalizedProduct(entry) {
    const base = this.getMenuItemById(entry.id) || entry;
    if (typeof I18N !== "undefined") {
      return I18N.getMenuItem(base);
    }
    return base;
  },

  getQty(id) {
    return this.items
      .filter((entry) => entry.id === id)
      .reduce((sum, entry) => sum + entry.qty, 0);
  },

  getEntryKey(entry) {
    return entry.cartKey || entry.id;
  },

  formatCustomizations(entry) {
    const cust = entry.customizations;
    if (!cust || !SITE_CONFIG.customizationOptions) return "";
    const l = typeof I18N !== "undefined" ? I18N.lang : "en";
    const opts = SITE_CONFIG.customizationOptions;
    const parts = [];

    if (cust.spiceId) {
      const sp = opts.spiceLevels.find((s) => s.id === cust.spiceId);
      if (sp) parts.push(sp.label[l] || sp.label.en);
    }
    if (Array.isArray(cust.addonIds) && cust.addonIds.length) {
      cust.addonIds.forEach((aid) => {
        const a = opts.addons.find((x) => x.id === aid);
        if (a) parts.push(`+ ${a.label[l] || a.label.en} (₹${a.price})`);
      });
    }
    if (cust.jain && opts.jainOption) {
      parts.push(opts.jainOption.label[l] || opts.jainOption.label.en);
    }
    if (cust.notes) {
      parts.push(`"${cust.notes}"`);
    }
    return parts.join(" • ");
  },

  add(id) {
    const product = this.getMenuItemById(id);
    if (!product) return;

    const meta = SITE_CONFIG.itemMeta?.[id];
    if (meta && meta.status === "sold_out") return;

    const existing = this.items.find((entry) => this.getEntryKey(entry) === id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push({
        cartKey: id,
        id: product.id,
        name: product.name,
        price: product.price,
        basePrice: product.price,
        unit: product.unit || "",
        image: product.image,
        qty: 1,
        customizations: null
      });
    }
    this.save();
    this.syncAll();

    const localized = this.getLocalizedProduct(product);
    if (typeof window.showToast === "function") {
      const msg = typeof I18N !== "undefined"
        ? I18N.t("common.addedToast", { name: localized.name })
        : `Added "${localized.name}" to your cart.`;
      window.showToast(msg);
    }
  },

  addCustomized(id, cust) {
    const product = this.getMenuItemById(id);
    if (!product) return;

    const addonSig = (cust.addonIds || []).slice().sort().join(",");
    const safeEntry = typeof SatvikSecurity !== "undefined"
      ? SatvikSecurity.validateCartEntry({
          id: product.id,
          qty: 1,
          customizations: cust
        })
      : null;

    if (!safeEntry) return;

    const existing = this.items.find((entry) => this.getEntryKey(entry) === safeEntry.cartKey);
    if (existing) {
      existing.qty = Math.min(50, existing.qty + 1);
    } else {
      this.items.push(safeEntry);
    }
    this.save();
    this.syncAll();

    const localized = this.getLocalizedProduct(product);
    if (typeof window.showToast === "function") {
      window.showToast(I18N.t("common.addedToast", { name: localized.name }));
    }
  },

  updateQty(keyOrId, delta) {
    let idx = this.items.findIndex((entry) => this.getEntryKey(entry) === keyOrId);
    if (idx === -1) {
      idx = this.items.findIndex((entry) => entry.id === keyOrId);
    }
    if (idx === -1) return;

    this.items[idx].qty = Math.min(50, this.items[idx].qty + delta);
    if (this.items[idx].qty <= 0) {
      this.items.splice(idx, 1);
    }
    this.save();
    this.syncAll();
  },

  updateQtyByIndex(idx, delta) {
    if (!Number.isInteger(idx) || idx < 0 || idx >= this.items.length) return;
    this.items[idx].qty = Math.min(50, this.items[idx].qty + delta);
    if (this.items[idx].qty <= 0) {
      this.items.splice(idx, 1);
    }
    this.save();
    this.syncAll();
  },

  removeByIndex(idx) {
    if (!Number.isInteger(idx) || idx < 0 || idx >= this.items.length) return;
    this.items.splice(idx, 1);
    this.save();
    this.syncAll();
  },

  remove(keyOrId) {
    this.items = this.items.filter((entry) => this.getEntryKey(entry) !== keyOrId && entry.id !== keyOrId);
    this.save();
    this.syncAll();
  },

  clear() {
    this.items = [];
    this.save();
    this.syncAll();
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  },

  getSubtotal() {
    // Always re-verify totals against the trusted catalog
    return this.items.reduce((sum, item) => {
      const verified = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.validateCartEntry(item) : item;
      return verified ? sum + verified.price * verified.qty : sum;
    }, 0);
  },

  syncAll() {
    this.updateBadges();
    this.render();
    if (typeof MenuUI !== "undefined" && typeof MenuUI.refreshCardControls === "function") {
      MenuUI.refreshCardControls();
    }
    if (typeof Enhancements !== "undefined" && typeof Enhancements.updateMobileStickyBar === "function") {
      Enhancements.updateMobileStickyBar();
    }
  },

  updateBadges() {
    const count = this.getCount();
    const subtotal = this.getSubtotal();

    document.querySelectorAll(".js-cart-count").forEach((el) => {
      el.textContent = count;
    });

    document.querySelectorAll(".js-cart-subtotal").forEach((el) => {
      el.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
    });
  },

  injectCartDrawer() {
    if (document.getElementById("cartOffcanvas")) return;

    const drawerHtml = `
      <div class="offcanvas offcanvas-end cart-offcanvas" tabindex="-1" id="cartOffcanvas" aria-labelledby="cartOffcanvasLabel">
        <div class="offcanvas-header border-bottom bg-white">
          <div>
            <h5 class="offcanvas-title font-display mb-0" id="cartOffcanvasLabel">
              <i class="bi bi-bag-check-fill text-leaf me-2"></i><span data-i18n="cart.title">Your Food Cart</span>
            </h5>
            <small class="text-muted" data-i18n="cart.subtitle">WhatsApp ordering • No advance online payment</small>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close cart"></button>
        </div>

        <div class="offcanvas-body d-flex flex-column">
          <div id="cartItemsContainer" class="mb-3"></div>

          <div id="cartEmptyState" class="text-center py-5 d-none">
            <div class="mb-3" style="font-size: 2.8rem; color: var(--mustard-600);">
              <i class="bi bi-basket2"></i>
            </div>
            <h5 class="font-display" data-i18n="cart.emptyTitle">Your tiffin bag is empty</h5>
            <p class="small text-muted mb-3" data-i18n="cart.emptyDesc">
              Explore our fresh Gujarati thalis, soft methi theplas, millet bhakris and homemade snacks.
            </p>
            <a href="menu.html" class="btn btn-leaf btn-sm">
              <i class="bi bi-journal-text"></i> <span data-i18n="common.exploreMenu">Explore Menu</span>
            </a>
          </div>

          <div id="cartCheckoutSection" class="d-none">
            <div class="cart-summary-box mb-3">
              <div class="d-flex justify-content-between small mb-1">
                <span class="text-muted" data-i18n="cart.subtotal">Items Subtotal</span>
                <strong id="cartSubtotalText">₹0</strong>
              </div>
              <div class="d-flex justify-content-between small mb-1">
                <span class="text-muted" data-i18n="cart.deliveryCharge">Delivery Charge</span>
                <span class="text-leaf fw-semibold" id="cartDeliveryNote"></span>
              </div>
              <hr class="my-2 opacity-25">
              <div class="d-flex justify-content-between align-items-center">
                <span class="fw-bold text-dark" data-i18n="cart.estimatedTotal">Estimated Total</span>
                <strong class="font-display fs-5 text-leaf" id="cartTotalText">₹0</strong>
              </div>
              <div class="small text-muted mt-2" id="cartMinOrderHint"></div>
            </div>

            <div class="d-flex justify-content-between align-items-center mb-2">
              <h6 class="font-display mb-0" data-i18n="cart.detailsHeading">Delivery Details</h6>
              <button type="button" class="btn btn-link btn-sm text-danger p-0 text-decoration-none" id="clearCartBtn">
                <i class="bi bi-trash3"></i> <span data-i18n="cart.clearBtn">Clear Cart</span>
              </button>
            </div>

            <form id="whatsappCheckoutForm" novalidate>
              <div class="mb-2">
                <label class="form-label small" for="custName" data-i18n="cart.lblName">Full Name *</label>
                <input type="text" class="form-control form-control-sm" id="custName" maxlength="80" autocomplete="name" data-i18n-placeholder="cart.phName" placeholder="e.g. Priya Shah" required>
                <div class="invalid-feedback" data-i18n="cart.errName">Please enter your name.</div>
              </div>

              <div class="mb-2">
                <label class="form-label small" for="custPhone" data-i18n="cart.lblPhone">Mobile Number *</label>
                <input type="tel" class="form-control form-control-sm" id="custPhone" maxlength="10" inputmode="numeric" autocomplete="tel" data-i18n-placeholder="cart.phPhone" placeholder="10-digit mobile number" pattern="[0-9]{10}" required>
                <div class="invalid-feedback" data-i18n="cart.errPhone">Please enter a valid 10-digit mobile number.</div>
              </div>

              <div class="row g-2 mb-2">
                <div class="col-12 col-sm-6">
                  <label class="form-label small" for="custMealSlot" data-i18n="cart.lblSlot">Meal Slot *</label>
                  <select class="form-select form-select-sm" id="custMealSlot" required>
                    <option value="lunch" data-i18n-opt="cart.slotLunch">Lunch</option>
                    <option value="dinner" data-i18n-opt="cart.slotDinner">Dinner</option>
                    <option value="snacks" data-i18n-opt="cart.slotSnacks">Snacks / All-Day</option>
                  </select>
                </div>
                <div class="col-12 col-sm-6">
                  <label class="form-label small" for="custPrefTime" data-i18n="cart.lblTime">Preferred Time *</label>
                  <input type="text" class="form-control form-control-sm" id="custPrefTime" maxlength="40" data-i18n-placeholder="cart.phTime" placeholder="e.g. 1:00 PM" required>
                  <div class="invalid-feedback" data-i18n="cart.errTime">Add preferred time.</div>
                </div>
              </div>

              <div class="mb-2">
                <label class="form-label small" for="custAddress" data-i18n="cart.lblAddress">Delivery Address (Ahmedabad) *</label>
                <textarea class="form-control form-control-sm" id="custAddress" rows="2" maxlength="240" autocomplete="street-address" data-i18n-placeholder="cart.phAddress" placeholder="Flat / House No., Society, Area & Landmark" required></textarea>
                <div class="invalid-feedback" data-i18n="cart.errAddress">Please enter your delivery address.</div>
              </div>

              <div class="mb-3">
                <label class="form-label small" for="custInstructions" data-i18n="cart.lblInstr">Instructions (Optional)</label>
                <input type="text" class="form-control form-control-sm" id="custInstructions" maxlength="200" data-i18n-placeholder="cart.phInstr" placeholder="e.g. Jain, less spicy, extra chutney">
              </div>

              <div class="p-2 px-3 rounded-3 bg-white border small mb-2" style="border-color: var(--sb-green-border) !important; font-size: 0.74rem;">
                <div class="fw-bold text-leaf"><i class="bi bi-shield-lock-fill me-1"></i>Official WhatsApp: <span class="js-wa-display">+91 8128400804</span></div>
                <div class="text-muted">WhatsApp will open with your order. Please press <strong>Send</strong> manually — opening WhatsApp does not confirm your order.</div>
              </div>

              <div id="checkoutAlert" class="alert alert-danger py-2 px-3 small d-none" role="alert"></div>

              <button type="submit" class="btn btn-whatsapp w-100" id="placeOrderWaBtn">
                <i class="bi bi-whatsapp fs-5"></i> <span data-i18n="cart.submitBtn">Place Order on WhatsApp</span>
              </button>

              <p class="text-center text-muted mt-2 mb-0" style="font-size: 0.74rem;" data-i18n="cart.note">
                Location availability &amp; final delivery charge are confirmed manually on WhatsApp before preparation.
              </p>
            </form>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", drawerHtml);
    if (typeof I18N !== "undefined") I18N.applyDOM();

    document.getElementById("clearCartBtn").addEventListener("click", () => {
      this.clear();
      if (typeof window.showToast === "function") {
        window.showToast(typeof I18N !== "undefined" ? I18N.t("common.clearedToast") : "Your cart has been cleared.");
      }
    });

    document.getElementById("whatsappCheckoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      this.placeOrderOnWhatsApp(e.target);
    });
  },

  render() {
    const container = document.getElementById("cartItemsContainer");
    const emptyState = document.getElementById("cartEmptyState");
    const checkoutSec = document.getElementById("cartCheckoutSection");
    if (!container || !emptyState || !checkoutSec) return;

    if (this.items.length === 0) {
      container.innerHTML = "";
      emptyState.classList.remove("d-none");
      checkoutSec.classList.add("d-none");
      return;
    }

    emptyState.classList.add("d-none");
    checkoutSec.classList.remove("d-none");

    const eachLabel = typeof I18N !== "undefined" ? I18N.t("cart.each") : "each";

    const esc = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.escapeHtml : (s) => String(s || "");

    // Re-validate items from trusted catalog before rendering
    this.items = this.items
      .map((entry) => (typeof SatvikSecurity !== "undefined" ? SatvikSecurity.validateCartEntry(entry) : entry))
      .filter(Boolean);

    container.innerHTML = this.items
      .map((item, idx) => {
        const loc = this.getLocalizedProduct(item);
        const safeName = esc(loc.name);
        const safeUnit = esc(loc.unit || "");
        const safeImg = esc(item.image);
        const custText = esc(this.formatCustomizations(item));
        const lineTotal = item.price * item.qty;
        return `
          <div class="cart-item-row">
            <img src="${safeImg}" alt="${safeName}" class="cart-item-thumb" loading="lazy">
            <div class="flex-grow-1 min-w-0">
              <div class="d-flex justify-content-between align-items-start gap-2">
                <h6 class="mb-0 fw-semibold small text-truncate flex-grow-1 min-w-0" title="${safeName}">
                  ${safeName}
                </h6>
                <button type="button" class="btn btn-sm p-0 text-muted" aria-label="Remove ${safeName}" onclick="Cart.removeByIndex(${idx})">
                  <i class="bi bi-x-lg"></i>
                </button>
              </div>
              ${custText ? `<div class="text-leaf fw-medium mt-1" style="font-size: 0.72rem; line-height: 1.35;">${custText}</div>` : ""}
              <div class="text-muted" style="font-size: 0.78rem;">₹${item.price}${safeUnit} ${esc(eachLabel)}</div>
              <div class="d-flex justify-content-between align-items-center mt-2">
                <div class="qty-inline">
                  <button type="button" aria-label="Decrease quantity" onclick="Cart.updateQtyByIndex(${idx}, -1)">−</button>
                  <span>${item.qty}</span>
                  <button type="button" aria-label="Increase quantity" onclick="Cart.updateQtyByIndex(${idx}, 1)">+</button>
                </div>
                <strong class="text-leaf small">₹${lineTotal.toLocaleString("en-IN")}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const subtotal = this.getSubtotal();
    const minOrder = SITE_CONFIG.delivery.minOrderAmount;
    const freeAbove = SITE_CONFIG.delivery.freeDeliveryAbove;
    const km = SITE_CONFIG.delivery.serviceableRadiusKm;

    document.getElementById("cartSubtotalText").textContent = `₹${subtotal.toLocaleString("en-IN")}`;
    document.getElementById("cartTotalText").textContent = `₹${subtotal.toLocaleString("en-IN")}`;

    const hintEl = document.getElementById("cartMinOrderHint");
    const deliveryEl = document.getElementById("cartDeliveryNote");

    if (subtotal < minOrder) {
      hintEl.innerHTML = `<span class="text-danger fw-semibold"><i class="bi bi-info-circle"></i> ${I18N.t("cart.minOrderAdd", { diff: minOrder - subtotal, min: minOrder })}</span>`;
      deliveryEl.textContent = `${I18N.t("cart.minOrderTag")} ₹${minOrder}`;
    } else if (subtotal >= freeAbove) {
      hintEl.innerHTML = `<span class="text-leaf fw-semibold"><i class="bi bi-check-circle-fill"></i> ${I18N.t("cart.freeEligible", { km })}</span>`;
      deliveryEl.textContent = I18N.t("cart.freeSubjectArea");
    } else {
      hintEl.textContent = I18N.t("cart.freeProgress", { diff: freeAbove - subtotal, km });
      deliveryEl.textContent = I18N.t("cart.deliveryConfirm");
    }
  },

  placeOrderOnWhatsApp(form) {
    const alertBox = document.getElementById("checkoutAlert");
    alertBox.classList.add("d-none");

    if (this.items.length === 0) {
      alertBox.textContent = I18N.t("cart.errEmpty");
      alertBox.classList.remove("d-none");
      return;
    }

    const clean = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizeUserInput : (v) => String(v || "").trim();
    const cleanPhone = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizePhone : (v) => String(v || "").replace(/\D/g, "");

    const name = clean(document.getElementById("custName").value, 80);
    const phone = cleanPhone(document.getElementById("custPhone").value);
    const slotSelect = document.getElementById("custMealSlot");
    const mealSlotText = clean(slotSelect.options[slotSelect.selectedIndex]?.textContent || slotSelect.value, 40);
    const prefTime = clean(document.getElementById("custPrefTime").value, 40);
    const address = clean(document.getElementById("custAddress").value, 240);
    const instructions = clean(document.getElementById("custInstructions").value, 200);

    form.classList.add("was-validated");
    if (!name || phone.length !== 10 || !prefTime || !address) {
      alertBox.textContent = I18N.t("cart.errFields");
      alertBox.classList.remove("d-none");
      return;
    }

    // Re-validate every item and price strictly against trusted catalog
    const verifiedItems = this.items
      .map((entry) => (typeof SatvikSecurity !== "undefined" ? SatvikSecurity.validateCartEntry(entry) : entry))
      .filter(Boolean);

    if (verifiedItems.length === 0) {
      alertBox.textContent = I18N.t("cart.errEmpty");
      alertBox.classList.remove("d-none");
      return;
    }

    const subtotal = verifiedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemLines = verifiedItems
      .map((item, idx) => {
        const loc = this.getLocalizedProduct(item);
        const custText = clean(this.formatCustomizations(item), 220);
        const custSuffix = custText ? `\n   _${custText}_` : "";
        return `${idx + 1}. ${loc.name} × ${item.qty} = ₹${(item.price * item.qty).toLocaleString("en-IN")}${custSuffix}`;
      })
      .join("\n");

    const message = I18N.t("whatsappTemplates.order", {
      brand: SITE_CONFIG.brand.name,
      items: itemLines,
      subtotal: subtotal.toLocaleString("en-IN"),
      name,
      phone,
      slot: mealSlotText,
      time: prefTime,
      address,
      instructions: instructions || I18N.t("whatsappTemplates.noInstructions")
    });

    const ok = typeof SatvikSecurity !== "undefined"
      ? SatvikSecurity.openSafeWhatsApp(message)
      : false;

    if (!ok) {
      alertBox.textContent = "WhatsApp ordering is disabled because the official business number (+91 8128400804) could not be verified.";
      alertBox.classList.remove("d-none");
      return;
    }

    if (typeof window.showToast === "function") {
      window.showToast(I18N.t("common.openingWaToast"));
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  Cart.init();
});
