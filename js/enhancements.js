/**
 * ============================================================
 * SATVIK BHOJAN — Feature Enhancements Module
 * ============================================================
 * Handles:
 *   1. Today's Menu & Food Availability Showcase
 *   2. Food Customization Modal (spice, add-ons, Jain, notes)
 *   3. Food Details & Transparency Modal (+ Recently Viewed)
 *   4. Frequently Ordered & Recently Viewed strips on menu.html
 *   5. Write a Review Modal + Google Reviews placeholder
 *   6. Delivery, Pickup & Business Policies grid
 *   7. Multilingual FAQ Accordion
 *   8. Mobile Sticky Order Bar (shown when cart has items)
 */

const RECENTLY_VIEWED_KEY = "aarogya_rasoi_recent_v1";

const Enhancements = {
  currentCustomizeId: null,
  currentReviewRating: 5,
  activeComboId: null,
  comboQtys: {},

  init() {
    this.injectModals();
    this.injectMobileStickyBar();
    this.renderAll();

    if (typeof I18N !== "undefined") {
      I18N.onChange(() => this.renderAll());
    }
  },

  lang() {
    return typeof I18N !== "undefined" ? I18N.lang : "en";
  },

  t(key, fallback) {
    return typeof I18N !== "undefined" ? I18N.t(key) : fallback;
  },

  getItemMeta(itemId) {
    return (SITE_CONFIG.itemMeta && SITE_CONFIG.itemMeta[itemId]) || { status: "available", supportsJain: true, dietaryTags: ["Vegetarian"] };
  },

  renderAll() {
    this.renderTodaysMenu();
    this.renderComboBuilder();
    this.renderFrequentAndRecent();
    this.renderPolicies();
    this.renderFaqs();
    this.updateMobileStickyBar();
  },

  /* ---------- 1. Today's Menu & Live Availability ---------- */
  renderTodaysMenu() {
    const grid = document.getElementById("todaysMenuGrid");
    if (!grid || !SITE_CONFIG.todaysMenu) return;

    const tm = SITE_CONFIG.todaysMenu;
    const slots = [
      { labelKey: "todaysMenu.lunchLabel", icon: "bi-sun-fill", id: tm.lunchSpecialId },
      { labelKey: "todaysMenu.dinnerLabel", icon: "bi-moon-stars-fill", id: tm.dinnerSpecialId },
      { labelKey: "todaysMenu.snacksLabel", icon: "bi-stars", id: tm.snacksSpecialId },
      { labelKey: "todaysMenu.seasonalLabel", icon: "bi-flower1", id: tm.seasonalSpecialId }
    ];

    grid.innerHTML = slots
      .map((slot) => {
        const raw = SITE_CONFIG.menuItems.find((i) => i.id === slot.id);
        if (!raw) return "";
        const item = typeof I18N !== "undefined" ? I18N.getMenuItem(raw) : raw;
        const meta = this.getItemMeta(raw.id);
        const statusText = this.t(`availability.${meta.status}`, "Available");
        const statusClass =
          meta.status === "sold_out"
            ? "avail-sold"
            : meta.status === "limited"
              ? "avail-limited"
              : "avail-ok";
        const isSoldOut = meta.status === "sold_out";

        return `
          <div class="col-sm-6 col-lg-3 reveal in-view">
            <article class="today-card h-100">
              <div class="today-img-wrap" onclick="Enhancements.openDetails('${raw.id}')" role="button" tabindex="0">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="avail-pill ${statusClass}">${statusText}</span>
              </div>
              <div class="p-3 d-flex flex-column flex-grow-1">
                <span class="small fw-bold text-leaf mb-1">
                  <i class="bi ${slot.icon} text-mustard me-1"></i>${this.t(slot.labelKey, slot.labelKey)}
                </span>
                <h3 class="h6 font-display mb-1">${item.name}</h3>
                <p class="small text-muted mb-3 flex-grow-1">${item.description}</p>
                <div class="d-flex justify-content-between align-items-center pt-2 border-top" style="border-color: var(--cream-300) !important;">
                  <strong class="font-display fs-5 text-leaf">₹${item.price}</strong>
                  <div class="d-flex gap-1">
                    <button type="button" class="btn btn-sm btn-cream px-2" onclick="Enhancements.openDetails('${raw.id}')" title="${this.t("details.btnTitle", "Details")}">
                      <i class="bi bi-info-circle"></i>
                    </button>
                    ${
                      isSoldOut
                        ? `<button type="button" class="btn btn-sm btn-secondary" disabled>${statusText}</button>`
                        : `<button type="button" class="btn btn-sm btn-leaf" onclick="Enhancements.openCustomize('${raw.id}')">${this.t("customize.btnShort", "Customize")}</button>`
                    }
                  </div>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join("");
  },

  /* ---------- 2. Frequently Ordered & Recently Viewed (menu.html) ---------- */
  getRecentlyViewed() {
    try {
      const raw = localStorage.getItem(RECENTLY_VIEWED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  },

  trackRecentlyViewed(itemId) {
    try {
      const prev = this.getRecentlyViewed().filter((id) => id !== itemId);
      prev.unshift(itemId);
      localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(prev.slice(0, 6)));
      this.renderFrequentAndRecent();
    } catch {
      // Ignore storage errors
    }
  },

  renderFrequentAndRecent() {
    const freqContainer = document.getElementById("frequentlyOrderedStrip");
    if (freqContainer) {
      const freqItems = SITE_CONFIG.menuItems.filter((item) => this.getItemMeta(item.id).isFrequent).slice(0, 6);
      freqContainer.innerHTML = freqItems
        .map((raw) => {
          const item = I18N.getMenuItem(raw);
          const meta = this.getItemMeta(raw.id);
          return `
            <button type="button" class="mini-item-chip" ${meta.status === "sold_out" ? "disabled" : `onclick="Enhancements.openCustomize('${raw.id}')"`}>
              <img src="${item.image}" alt="${item.name}" loading="lazy">
              <span class="text-start">
                <strong class="d-block small lh-sm">${item.name}</strong>
                <small class="text-leaf fw-bold">₹${item.price}</small>
              </span>
            </button>
          `;
        })
        .join("");
    }

    const recentWrap = document.getElementById("recentlyViewedWrap");
    const recentContainer = document.getElementById("recentlyViewedStrip");
    if (recentWrap && recentContainer) {
      const ids = this.getRecentlyViewed();
      const valid = ids.map((id) => SITE_CONFIG.menuItems.find((i) => i.id === id)).filter(Boolean);
      recentWrap.classList.toggle("d-none", valid.length === 0);
      recentContainer.innerHTML = valid
        .map((raw) => {
          const item = I18N.getMenuItem(raw);
          return `
            <button type="button" class="mini-item-chip" onclick="Enhancements.openDetails('${raw.id}')">
              <img src="${item.image}" alt="${item.name}" loading="lazy">
              <span class="text-start">
                <strong class="d-block small lh-sm">${item.name}</strong>
                <small class="text-muted">₹${item.price}</small>
              </span>
            </button>
          `;
        })
        .join("");
    }
  },

  /* ---------- 3. Policies Grid ---------- */
  renderPolicies() {
    const grid = document.getElementById("policiesGrid");
    if (!grid || !SITE_CONFIG.policies) return;

    const l = this.lang();
    grid.innerHTML = SITE_CONFIG.policies
      .map(
        (p) => `
          <div class="col-md-6 col-lg-4 reveal in-view">
            <div class="policy-card h-100">
              <div class="feature-icon mb-3"><i class="bi ${p.icon}"></i></div>
              <h3 class="h6 font-display mb-1">${p.title[l] || p.title.en}</h3>
              <p class="small text-muted mb-0">${p.desc[l] || p.desc.en}</p>
            </div>
          </div>
        `
      )
      .join("");
  },

  /* ---------- 4. Multilingual FAQ Accordion ---------- */
  renderFaqs() {
    const acc = document.getElementById("faqAccordion");
    if (!acc || !SITE_CONFIG.faqs) return;

    const l = this.lang();
    acc.innerHTML = SITE_CONFIG.faqs
      .map(
        (faq, idx) => `
          <div class="accordion-item faq-item">
            <h3 class="accordion-header" id="faqHeading${idx}">
              <button class="accordion-button ${idx === 0 ? "" : "collapsed"}" type="button"
                      data-bs-toggle="collapse" data-bs-target="#faqCollapse${idx}"
                      aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="faqCollapse${idx}">
                ${faq.q[l] || faq.q.en}
              </button>
            </h3>
            <div id="faqCollapse${idx}" class="accordion-collapse collapse ${idx === 0 ? "show" : ""}"
                 aria-labelledby="faqHeading${idx}" data-bs-parent="#faqAccordion">
              <div class="accordion-body small text-muted">${faq.a[l] || faq.a.en}</div>
            </div>
          </div>
        `
      )
      .join("");
  },

  /* ---------- 5. Mobile Sticky Order Bar ---------- */
  injectMobileStickyBar() {
    if (document.getElementById("mobileStickyCartBar")) return;
    document.body.insertAdjacentHTML(
      "beforeend",
      `
        <div class="mobile-sticky-bar d-lg-none d-none" id="mobileStickyCartBar">
          <div class="d-flex justify-content-between align-items-center gap-3">
            <div>
              <strong class="d-block text-white small">
                <span class="js-cart-count">0</span> <span data-i18n="mobileOrderBar.items">item(s)</span>
              </strong>
              <span class="text-warning fw-bold font-display fs-6 js-cart-subtotal">₹0</span>
            </div>
            <button type="button" class="btn btn-mustard btn-sm px-3" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas">
              <i class="bi bi-bag-check-fill"></i> <span data-i18n="mobileOrderBar.viewOrder">View Order</span>
            </button>
          </div>
        </div>
      `
    );
  },

  updateMobileStickyBar() {
    const bar = document.getElementById("mobileStickyCartBar");
    if (!bar || typeof Cart === "undefined") return;
    const count = Cart.getCount();
    bar.classList.toggle("d-none", count === 0);
    if (typeof Cart.updateBadges === "function") {
      Cart.updateBadges();
    }
  },

  /* ---------- 6. Modals: Customize, Details, Write Review ---------- */
  injectModals() {
    if (document.getElementById("customizeItemModal")) return;

    document.body.insertAdjacentHTML(
      "beforeend",
      `
        <!-- Food Customization Modal -->
        <div class="modal fade" id="customizeItemModal" tabindex="-1" aria-labelledby="customizeModalTitle" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
              <div class="modal-header bg-leaf-soft border-bottom">
                <div>
                  <span class="small fw-bold text-leaf" id="czModalHeading"></span>
                  <h5 class="modal-title font-display mb-0" id="customizeModalTitle"></h5>
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                <div class="d-flex gap-3 align-items-center mb-3 pb-3 border-bottom" style="border-color: var(--cream-300) !important;">
                  <img id="czImg" src="" alt="" class="rounded-3 object-fit-cover" style="width: 72px; height: 72px;">
                  <div>
                    <p class="small text-muted mb-1" id="czDesc"></p>
                    <strong class="font-display text-leaf fs-5" id="czBasePriceText">₹0</strong>
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label fw-bold text-dark" id="czSpiceHeading"></label>
                  <div class="d-flex flex-wrap gap-2" id="czSpiceOptions"></div>
                </div>

                <div class="mb-3" id="czAddonsWrap">
                  <label class="form-label fw-bold text-dark" id="czAddonsHeading"></label>
                  <div class="d-flex flex-column gap-2" id="czAddonOptions"></div>
                </div>

                <div class="mb-3 d-none" id="czJainWrap">
                  <label class="form-label fw-bold text-dark" id="czJainHeading"></label>
                  <div class="form-check p-2 px-3 rounded-3 border bg-cream">
                    <input class="form-check-input ms-0 me-2" type="checkbox" id="czJainCheck">
                    <label class="form-check-label small fw-semibold" for="czJainCheck" id="czJainLabel"></label>
                  </div>
                </div>

                <div class="mb-2">
                  <label class="form-label fw-bold text-dark" for="czNotes" id="czNotesHeading"></label>
                  <textarea class="form-control form-control-sm" id="czNotes" rows="2" maxlength="160"></textarea>
                </div>
              </div>
              <div class="modal-footer bg-white flex-column align-items-stretch gap-2">
                <div class="d-flex justify-content-between small">
                  <span class="text-muted"><span id="czBaseLbl"></span>: <strong id="czSummaryBase">₹0</strong> + <span id="czAddonLbl"></span>: <strong id="czSummaryAddons">₹0</strong></span>
                  <span class="fw-bold text-leaf fs-6"><span id="czTotalLbl"></span>: <span id="czSummaryTotal">₹0</span></span>
                </div>
                <button type="button" class="btn btn-leaf w-100" id="czConfirmAddBtn">
                  <i class="bi bi-bag-plus-fill"></i> <span id="czConfirmAddText"></span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Food Details & Transparency Modal -->
        <div class="modal fade" id="itemDetailsModal" tabindex="-1" aria-labelledby="itemDetailsTitle" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
              <div class="position-relative">
                <img id="dtImg" src="" alt="" class="w-100 object-fit-cover" style="height: 220px;">
                <button type="button" class="btn-close position-absolute top-0 end-0 m-3 bg-white p-2 rounded-circle shadow-sm" data-bs-dismiss="modal" aria-label="Close"></button>
                <span class="avail-pill position-absolute bottom-0 start-0 m-3" id="dtStatusPill"></span>
              </div>
              <div class="modal-body">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <div>
                    <span class="menu-cat-label" id="dtCat"></span>
                    <h5 class="modal-title font-display mb-0" id="itemDetailsTitle"></h5>
                  </div>
                  <strong class="font-display fs-4 text-leaf" id="dtPrice"></strong>
                </div>
                <p class="small text-muted mb-3" id="dtDesc"></p>

                <div class="d-flex flex-wrap gap-2 mb-3" id="dtDietaryTags"></div>

                <div class="detail-grid mb-3">
                  <div class="detail-box"><strong id="dtPortionLbl"></strong><span id="dtPortion"></span></div>
                  <div class="detail-box"><strong id="dtPrepLbl"></strong><span id="dtPrep"></span></div>
                  <div class="detail-box"><strong id="dtIngrLbl"></strong><span id="dtIngr"></span></div>
                  <div class="detail-box"><strong id="dtAllergLbl"></strong><span id="dtAllerg"></span></div>
                </div>

                <div class="p-3 rounded-3 bg-leaf-soft small border" style="border-color: var(--leaf-100) !important;">
                  <strong class="text-leaf d-block mb-1"><i class="bi bi-shield-check me-1"></i><span id="dtNutriLbl"></span></strong>
                  <span class="text-muted" id="dtNutriNote"></span>
                </div>
              </div>
              <div class="modal-footer bg-white justify-content-between">
                <button type="button" class="btn btn-outline-leaf btn-sm" data-bs-dismiss="modal" data-i18n="kitchenSection.closeBtn">Close</button>
                <button type="button" class="btn btn-leaf btn-sm" id="dtCustomizeBtn"></button>
              </div>
            </div>
          </div>
        </div>

        <!-- Write a Review Modal -->
        <div class="modal fade" id="writeReviewModal" tabindex="-1" aria-labelledby="writeReviewTitle" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
              <div class="modal-header bg-mustard-soft border-bottom">
                <h5 class="modal-title font-display mb-0" id="writeReviewTitle" data-i18n="reviews.modalTitle">Share Your Feedback</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <form id="reviewFeedbackForm" novalidate>
                <div class="modal-body">
                  <div class="mb-3">
                    <label class="form-label" for="rvName" data-i18n="reviews.lblName">Your Name *</label>
                    <input type="text" class="form-control" id="rvName" maxlength="80" autocomplete="name" data-i18n-placeholder="reviews.phName" placeholder="Full name" required>
                  </div>
                  <div class="mb-3">
                    <label class="form-label d-block" data-i18n="reviews.lblRating">Star Rating *</label>
                    <div class="d-flex gap-2" id="rvStarPicker">
                      ${[1, 2, 3, 4, 5]
                        .map((n) => `<button type="button" class="star-pick-btn active" data-star="${n}" aria-label="${n} stars"><i class="bi bi-star-fill"></i></button>`)
                        .join("")}
                    </div>
                  </div>
                  <div class="mb-3">
                    <label class="form-label" for="rvText" data-i18n="reviews.lblText">Your Review *</label>
                    <textarea class="form-control" id="rvText" rows="3" maxlength="400" data-i18n-placeholder="reviews.phText" required></textarea>
                  </div>
                  <div class="p-2 px-3 rounded-3 bg-cream border small text-muted">
                    <i class="bi bi-camera text-leaf me-1"></i>
                    <strong data-i18n="reviews.lblPhoto">Customer Food Photo (Optional)</strong>:
                    <span data-i18n="reviews.photoHint">You can attach your food photo directly inside WhatsApp after clicking submit.</span>
                  </div>
                  <p class="small text-muted mt-2 mb-0"><i class="bi bi-shield-check text-leaf me-1"></i>WhatsApp opens to official number <strong>+91 8128400804</strong>. Please press <strong>Send</strong> manually inside WhatsApp.</p>
                  <div id="rvFeedback" class="d-none mt-3"></div>
                </div>
                <div class="modal-footer bg-white">
                  <button type="submit" class="btn btn-whatsapp w-100">
                    <i class="bi bi-whatsapp"></i> <span data-i18n="reviews.submitBtn">Send Review on WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      `
    );

    // Star picker logic
    document.querySelectorAll("#rvStarPicker .star-pick-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.currentReviewRating = Number(btn.getAttribute("data-star"));
        document.querySelectorAll("#rvStarPicker .star-pick-btn").forEach((b) => {
          b.classList.toggle("active", Number(b.getAttribute("data-star")) <= this.currentReviewRating);
        });
      });
    });

    // Review form submit -> WhatsApp
    document.getElementById("reviewFeedbackForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const clean = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizeUserInput : (v) => String(v || "").trim();
      const name = clean(document.getElementById("rvName").value, 80);
      const text = clean(document.getElementById("rvText").value, 400);
      const fb = document.getElementById("rvFeedback");

      if (!name || !text) {
        fb.className = "alert alert-danger py-2 small mt-3 mb-0";
        fb.textContent = this.t("reviews.formErr", "Please enter your name and a short review.");
        return;
      }

      const safeRating = Math.min(5, Math.max(1, Number.parseInt(this.currentReviewRating, 10) || 5));
      const msg = I18N.t("reviews.waTemplate", {
        brand: SITE_CONFIG.brand.name,
        name,
        rating: safeRating,
        text
      });

      const ok = window.openWhatsAppMessage(msg);
      if (ok) {
        fb.className = "alert alert-success py-2 small mt-3 mb-0";
        fb.textContent = this.t("reviews.formSuccess", "Opening WhatsApp...");
      } else {
        fb.className = "alert alert-danger py-2 small mt-3 mb-0";
        fb.textContent = "WhatsApp destination could not be verified.";
      }
    });

    // Confirm Customized Item Add
    document.getElementById("czConfirmAddBtn").addEventListener("click", () => {
      this.commitCustomizedAdd();
    });
  },

  openCustomize(itemId) {
    const raw = SITE_CONFIG.menuItems.find((i) => i.id === itemId);
    if (!raw) return;
    const meta = this.getItemMeta(itemId);
    if (meta.status === "sold_out") return;

    this.currentCustomizeId = itemId;
    this.trackRecentlyViewed(itemId);

    const l = this.lang();
    const item = I18N.getMenuItem(raw);
    const opts = SITE_CONFIG.customizationOptions;

    document.getElementById("czModalHeading").textContent = this.t("customize.modalTitle", "Customize Your Dish");
    document.getElementById("customizeModalTitle").textContent = item.name;
    document.getElementById("czImg").src = item.image;
    document.getElementById("czImg").alt = item.name;
    document.getElementById("czDesc").textContent = item.description;
    document.getElementById("czBasePriceText").textContent = `₹${raw.price}`;

    document.getElementById("czSpiceHeading").textContent = this.t("customize.spiceHeading", "Choose Spice Level");
    document.getElementById("czSpiceOptions").innerHTML = opts.spiceLevels
      .map(
        (s, idx) => `
          <input type="radio" class="btn-check" name="czSpice" id="czSpice_${s.id}" value="${s.id}" ${idx === 1 ? "checked" : ""}>
          <label class="btn btn-sm btn-outline-leaf" for="czSpice_${s.id}">${s.label[l] || s.label.en}</label>
        `
      )
      .join("");

    // Filter add-ons supported by this item's category
    const supportedAddons = opts.addons.filter((a) => a.categories.includes(raw.category));
    const addonsWrap = document.getElementById("czAddonsWrap");
    addonsWrap.classList.toggle("d-none", supportedAddons.length === 0);
    document.getElementById("czAddonsHeading").textContent = this.t("customize.addonsHeading", "Optional Add-ons");
    document.getElementById("czAddonOptions").innerHTML = supportedAddons
      .map(
        (a) => `
          <label class="d-flex justify-content-between align-items-center p-2 px-3 rounded-3 border bg-cream cursor-pointer">
            <span>
              <input type="checkbox" class="form-check-input me-2 cz-addon-check" data-addon-id="${a.id}" data-price="${a.price}">
              <span class="small fw-semibold">${a.label[l] || a.label.en}</span>
            </span>
            <strong class="small text-leaf">+₹${a.price}</strong>
          </label>
        `
      )
      .join("");

    const jainWrap = document.getElementById("czJainWrap");
    const jainCheck = document.getElementById("czJainCheck");
    jainCheck.checked = false;
    jainWrap.classList.toggle("d-none", !meta.supportsJain);
    document.getElementById("czJainHeading").textContent = this.t("customize.jainHeading", "Dietary Preference");
    document.getElementById("czJainLabel").textContent = opts.jainOption.label[l] || opts.jainOption.label.en;

    document.getElementById("czNotesHeading").textContent = this.t("customize.instrHeading", "Special Instructions");
    const notesEl = document.getElementById("czNotes");
    notesEl.value = "";
    notesEl.placeholder = this.t("customize.instrPlaceholder", "Special instructions");

    document.getElementById("czBaseLbl").textContent = this.t("customize.basePrice", "Base");
    document.getElementById("czAddonLbl").textContent = this.t("customize.addonTotal", "Add-ons");
    document.getElementById("czTotalLbl").textContent = this.t("customize.itemTotal", "Total");
    document.getElementById("czConfirmAddText").textContent = this.t("customize.addToCartBtn", "Add to Cart");

    document.querySelectorAll(".cz-addon-check").forEach((cb) => {
      cb.addEventListener("change", () => this.recalcCustomizePrice());
    });

    this.recalcCustomizePrice();
    bootstrap.Modal.getOrCreateInstance(document.getElementById("customizeItemModal")).show();
  },

  recalcCustomizePrice() {
    const raw = SITE_CONFIG.menuItems.find((i) => i.id === this.currentCustomizeId);
    if (!raw) return;

    let addonSum = 0;
    document.querySelectorAll(".cz-addon-check:checked").forEach((cb) => {
      addonSum += Number(cb.getAttribute("data-price")) || 0;
    });

    document.getElementById("czSummaryBase").textContent = `₹${raw.price}`;
    document.getElementById("czSummaryAddons").textContent = `₹${addonSum}`;
    document.getElementById("czSummaryTotal").textContent = `₹${raw.price + addonSum}`;
  },

  commitCustomizedAdd() {
    const raw = SITE_CONFIG.menuItems.find((i) => i.id === this.currentCustomizeId);
    if (!raw) return;

    const opts = SITE_CONFIG.customizationOptions;
    const spiceId = document.querySelector('input[name="czSpice"]:checked')?.value || "medium";
    const addonIds = Array.from(document.querySelectorAll(".cz-addon-check:checked")).map((cb) => cb.getAttribute("data-addon-id"));
    const jain = document.getElementById("czJainCheck").checked;
    const clean = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizeUserInput : (v) => String(v || "").trim();
    const notes = clean(document.getElementById("czNotes").value, 160);

    let extraPrice = 0;
    addonIds.forEach((aid) => {
      const found = opts.addons.find((a) => a.id === aid);
      if (found) extraPrice += found.price;
    });

    Cart.addCustomized(raw.id, { spiceId, addonIds, jain, notes, extraPrice });
    const modal = bootstrap.Modal.getInstance(document.getElementById("customizeItemModal"));
    if (modal) modal.hide();
  },

  openDetails(itemId) {
    const raw = SITE_CONFIG.menuItems.find((i) => i.id === itemId);
    if (!raw) return;

    this.trackRecentlyViewed(itemId);
    const l = this.lang();
    const item = I18N.getMenuItem(raw);
    const meta = this.getItemMeta(itemId);

    document.getElementById("dtImg").src = item.image;
    document.getElementById("dtImg").alt = item.name;
    document.getElementById("dtCat").textContent = I18N.getCategoryLabel(raw.category);
    document.getElementById("itemDetailsTitle").textContent = item.name;
    document.getElementById("dtPrice").textContent = `₹${raw.price}${item.unit || ""}`;
    document.getElementById("dtDesc").textContent = item.description;

    const statusPill = document.getElementById("dtStatusPill");
    statusPill.textContent = this.t(`availability.${meta.status}`, "Available");
    statusPill.className = `avail-pill position-absolute bottom-0 start-0 m-3 ${
      meta.status === "sold_out" ? "avail-sold" : meta.status === "limited" ? "avail-limited" : "avail-ok"
    }`;

    const tags = meta.dietaryTags || ["Vegetarian"];
    document.getElementById("dtDietaryTags").innerHTML = tags
      .map((t) => `<span class="diet-chip">${this.t(`dietaryTags.${t}`, t)}</span>`)
      .join("");

    document.getElementById("dtPortionLbl").textContent = this.t("details.portion", "Portion Size");
    document.getElementById("dtPortion").textContent = meta.portion?.[l] || meta.portion?.en || this.t("details.defaultPortion", "");
    document.getElementById("dtPrepLbl").textContent = this.t("details.prepStyle", "Preparation Style");
    document.getElementById("dtPrep").textContent = meta.prepStyle?.[l] || meta.prepStyle?.en || this.t("details.defaultPrep", "");
    document.getElementById("dtIngrLbl").textContent = this.t("details.ingredients", "Ingredients");
    document.getElementById("dtIngr").textContent = meta.ingredients?.[l] || meta.ingredients?.en || this.t("details.defaultIngredients", "");
    document.getElementById("dtAllergLbl").textContent = this.t("details.allergens", "Allergens");
    document.getElementById("dtAllerg").textContent = meta.allergens?.[l] || meta.allergens?.en || this.t("details.defaultAllergens", "");

    document.getElementById("dtNutriLbl").textContent = this.t("details.nutritionTitle", "Nutritional Information");
    document.getElementById("dtNutriNote").textContent = this.t("details.nutritionNote", "");

    const czBtn = document.getElementById("dtCustomizeBtn");
    if (meta.status === "sold_out") {
      czBtn.disabled = true;
      czBtn.textContent = this.t("availability.sold_out", "Sold Out");
    } else {
      czBtn.disabled = false;
      czBtn.innerHTML = `<i class="bi bi-sliders me-1"></i> ${this.t("customize.btnShort", "Customize")} / ${this.t("common.add", "Add")}`;
      czBtn.onclick = () => {
        bootstrap.Modal.getInstance(document.getElementById("itemDetailsModal"))?.hide();
        this.openCustomize(raw.id);
      };
    }

    bootstrap.Modal.getOrCreateInstance(document.getElementById("itemDetailsModal")).show();
  },

  /* ---------- 7. Interactive Special Combos Builder ---------- */
  getActiveCombo() {
    const combos = SITE_CONFIG.specialCombos || [];
    if (!combos.length) return null;
    if (!this.activeComboId || !combos.some((c) => c.id === this.activeComboId)) {
      this.activeComboId = combos[0].id;
    }
    return combos.find((c) => c.id === this.activeComboId) || combos[0];
  },

  ensureComboQtyState(combo) {
    if (!this.comboQtys[combo.id]) {
      const state = {};
      combo.items.forEach((entry) => {
        const meta = this.getItemMeta(entry.id);
        state[entry.id] = meta.status === "sold_out" ? 0 : entry.defaultQty || 0;
      });
      this.comboQtys[combo.id] = state;
    }
    return this.comboQtys[combo.id];
  },

  selectCombo(comboId) {
    this.activeComboId = comboId;
    this.renderComboBuilder();
  },

  stepComboQty(itemId, delta) {
    const combo = this.getActiveCombo();
    if (!combo) return;
    const meta = this.getItemMeta(itemId);
    if (meta.status === "sold_out") return;
    const state = this.ensureComboQtyState(combo);
    const next = Math.max(0, Math.min(10, (state[itemId] || 0) + delta));
    state[itemId] = next;
    this.renderComboBuilder();
  },

  addComboToCart() {
    const combo = this.getActiveCombo();
    if (!combo || typeof Cart === "undefined") return;
    const state = this.ensureComboQtyState(combo);
    const l = this.lang();

    let addedCount = 0;
    combo.items.forEach((entry) => {
      const qty = state[entry.id] || 0;
      if (qty <= 0) return;
      const product = SITE_CONFIG.menuItems.find((i) => i.id === entry.id);
      if (!product) return;
      const meta = this.getItemMeta(entry.id);
      if (meta.status === "sold_out") return;

      const existing = Cart.items.find((c) => Cart.getEntryKey(c) === product.id);
      if (existing) {
        existing.qty = Math.min(50, existing.qty + qty);
      } else {
        Cart.items.push({
          cartKey: product.id,
          id: product.id,
          name: product.name,
          price: product.price,
          basePrice: product.price,
          unit: product.unit || "",
          image: product.image,
          qty: Math.min(50, qty),
          customizations: null
        });
      }
      addedCount += qty;
    });

    if (addedCount === 0) {
      if (typeof window.showToast === "function") {
        window.showToast(this.t("uiTransform.combos.emptyErr", "Please select at least 1 item."));
      }
      return;
    }

    Cart.save();
    Cart.syncAll();

    const comboName = combo.name[l] || combo.name.en;
    if (typeof window.showToast === "function") {
      const msg = typeof I18N !== "undefined"
        ? I18N.t("uiTransform.combos.addedToast", { count: addedCount, combo: comboName })
        : `Added ${addedCount} item(s) from "${comboName}" to your cart!`;
      window.showToast(msg);
    }
  },

  renderComboBuilder() {
    const mount = document.getElementById("comboBuilderMount");
    if (!mount || !SITE_CONFIG.specialCombos?.length) return;

    const l = this.lang();
    const combo = this.getActiveCombo();
    const state = this.ensureComboQtyState(combo);

    const esc = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.escapeHtml : (v) => String(v || "");
    const tabsHtml = SITE_CONFIG.specialCombos
      .map((c) => {
        const name = esc(c.name[l] || c.name.en);
        const safeId = esc(c.id);
        return `
          <button type="button"
                  class="combo-tab-btn ${c.id === combo.id ? "active" : ""}"
                  onclick="Enhancements.selectCombo('${safeId}')">
            ${name}
          </button>
        `;
      })
      .join("");

    let totalItems = 0;
    let totalPrice = 0;
    const summaryLines = [];

    const rowsHtml = combo.items
      .map((entry) => {
        const raw = SITE_CONFIG.menuItems.find((i) => i.id === entry.id);
        if (!raw) return "";
        const item = typeof I18N !== "undefined" ? I18N.getMenuItem(raw) : raw;
        const safeName = esc(item.name);
        const safeImg = esc(item.image);
        const safeId = esc(raw.id);
        const meta = this.getItemMeta(raw.id);
        const isSoldOut = meta.status === "sold_out";
        const qty = isSoldOut ? 0 : state[raw.id] || 0;

        if (qty > 0) {
          totalItems += qty;
          totalPrice += item.price * qty;
          summaryLines.push(
            `<li class="d-flex justify-content-between align-items-center gap-2 small mb-2">
              <span>${qty} × ${safeName}</span>
              <strong class="text-dark">₹${(item.price * qty).toLocaleString("en-IN")}</strong>
            </li>`
          );
        }

        return `
          <div class="combo-item-row">
            <img src="${safeImg}" alt="${safeName}" class="combo-item-thumb" loading="lazy">
            <div class="flex-grow-1 min-w-0">
              <div class="d-flex align-items-center gap-2">
                <span class="veg-indicator" title="${esc(this.t("common.pureVeg", "Pure Veg"))}"></span>
                <strong class="small text-dark text-truncate">${safeName}</strong>
              </div>
              <div class="small text-muted">₹${item.price.toLocaleString("en-IN")}${isSoldOut ? ` • ${esc(this.t("availability.sold_out", "Sold Out"))}` : ""}</div>
            </div>
            <div class="qty-inline flex-shrink-0" style="${isSoldOut ? "opacity:0.45;" : ""}">
              <button type="button" aria-label="Decrease" ${isSoldOut ? "disabled" : `onclick="Enhancements.stepComboQty('${safeId}', -1)"`}>−</button>
              <span>${qty}</span>
              <button type="button" aria-label="Increase" ${isSoldOut ? "disabled" : `onclick="Enhancements.stepComboQty('${safeId}', 1)"`}>+</button>
            </div>
          </div>
        `;
      })
      .join("");

    const comboName = esc(combo.name[l] || combo.name.en);
    const comboDesc = esc(combo.desc[l] || combo.desc.en);
    const comboBadge = esc(this.t(`uiTransform.${combo.badgeKey}`, "Popular"));
    const countText = esc(typeof I18N !== "undefined"
      ? I18N.t("uiTransform.combos.itemsSelected", { count: totalItems })
      : `${totalItems} item(s) selected`);

    mount.innerHTML = `
      <div class="combo-builder-card">
        <div class="row g-0">
          <div class="col-lg-7 p-3 p-sm-4 p-md-5">
            <div class="combo-tabs mb-4" role="tablist">${tabsHtml}</div>
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
              <h3 class="h4 font-display mb-0">${comboName}</h3>
              <span class="badge rounded-pill bg-warning px-3 py-2 small fw-bold">${comboBadge}</span>
            </div>
            <p class="small text-muted mb-3">${comboDesc}</p>
            <div class="small fw-bold text-leaf mb-2">${countText}</div>
            <div>${rowsHtml}</div>
          </div>
          <div class="col-lg-5 p-3 p-sm-4 p-md-5 pt-0 pt-lg-5">
            <div class="combo-summary-panel">
              <div class="combo-summary-img">
                <img src="${combo.image}" alt="${comboName}" loading="lazy">
              </div>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <strong class="font-display fs-5">${comboName}</strong>
                <span class="veg-indicator"></span>
              </div>
              <ul class="list-unstyled flex-grow-1 mb-3 border-top pt-3" style="border-color: var(--sb-cream-border) !important;">
                ${summaryLines.length ? summaryLines.join("") : `<li class="small text-muted">${this.t("uiTransform.combos.emptyErr", "Select items to build your combo.")}</li>`}
              </ul>
              <div class="d-flex justify-content-between align-items-baseline border-top pt-3 mb-3" style="border-color: var(--sb-yellow-border) !important;">
                <span class="small fw-bold text-muted text-uppercase">${this.t("uiTransform.combos.totalLabel", "Combo Total")}</span>
                <strong class="font-display fs-3 text-dark">₹${totalPrice.toLocaleString("en-IN")}</strong>
              </div>
              <button type="button" class="btn btn-leaf btn-lg w-100 mb-2" onclick="Enhancements.addComboToCart()">
                <i class="bi bi-bag-plus-fill"></i> ${this.t("uiTransform.combos.addComboBtn", "Add Combo to Cart")}
              </button>
              <a href="menu.html" class="text-center small fw-semibold text-leaf text-decoration-underline mt-1">
                ${this.t("uiTransform.combos.viewMenuLink", "Browse Full Menu")}
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  openWriteReview() {
    bootstrap.Modal.getOrCreateInstance(document.getElementById("writeReviewModal")).show();
  }
};

document.addEventListener("DOMContentLoaded", () => {
  Enhancements.init();
});
