/**
 * ============================================================
 * SATVIK BHOJAN — Core UI Interactions, I18N Hydration & Forms
 * ============================================================
 */

(function () {
  "use strict";

  window.openWhatsAppMessage = function (text) {
    if (typeof SatvikSecurity === "undefined") return false;
    return SatvikSecurity.openSafeWhatsApp(text);
  };

  window.showToast = function (message) {
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container position-fixed bottom-0 start-50 translate-middle-x p-3";
      document.body.appendChild(container);
    }

    const toastEl = document.createElement("div");
    toastEl.className = "toast brand-toast align-items-center border-0 show";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");

    const flex = document.createElement("div");
    flex.className = "d-flex";

    const body = document.createElement("div");
    body.className = "toast-body small fw-semibold";

    const icon = document.createElement("i");
    icon.className = "bi bi-check-circle-fill text-warning me-2";
    body.appendChild(icon);
    body.appendChild(document.createTextNode(String(message || "")));

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn-close btn-close-white me-2 m-auto";
    closeBtn.setAttribute("aria-label", "Close");

    flex.appendChild(body);
    flex.appendChild(closeBtn);
    toastEl.appendChild(flex);

    container.appendChild(toastEl);
    closeBtn.addEventListener("click", () => toastEl.remove());

    setTimeout(() => {
      toastEl.classList.remove("show");
      setTimeout(() => toastEl.remove(), 250);
    }, 3000);
  };

  function hydrateConfig() {
    // Official verified WhatsApp links only
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const key = el.getAttribute("data-wa-key");
      const msg = key && typeof I18N !== "undefined"
        ? I18N.t(key, { brand: SITE_CONFIG.brand.name })
        : el.getAttribute("data-wa-text") ||
          (typeof I18N !== "undefined"
            ? I18N.t("whatsappTemplates.generic", { brand: SITE_CONFIG.brand.name })
            : `Namaste ${SITE_CONFIG.brand.name}!`);
      const safeUrl = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.buildSafeWhatsAppUrl(msg) : null;
      if (safeUrl) {
        el.setAttribute("href", safeUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("aria-disabled");
      } else {
        el.setAttribute("href", "#");
        el.setAttribute("aria-disabled", "true");
        el.onclick = (e) => {
          e.preventDefault();
          window.showToast("WhatsApp ordering is disabled: official number could not be verified.");
        };
      }
    });

    // Never translate phone numbers, FSSAI numbers, email or technical contact values
    const textMap = {
      ".js-brand-name": SITE_CONFIG.brand.name,
      ".js-wa-display": SITE_CONFIG.contact.whatsappDisplay,
      ".js-phone-display": SITE_CONFIG.contact.phoneDisplay,
      ".js-email-display": SITE_CONFIG.contact.email,
      ".js-address-line1": SITE_CONFIG.contact.addressLine1,
      ".js-address-line2": SITE_CONFIG.contact.addressLine2,
      ".js-hours": SITE_CONFIG.contact.hours,
      ".js-snacks-hours": SITE_CONFIG.contact.snacksHours,
      ".js-fssai-number": SITE_CONFIG.fssai.licenseNumber,
      ".js-delivery-radius": `${SITE_CONFIG.delivery.serviceableRadiusKm} km`,
      ".js-min-order": `₹${SITE_CONFIG.delivery.minOrderAmount}`,
      ".js-free-delivery": `₹${SITE_CONFIG.delivery.freeDeliveryAbove}`,
      ".js-base-fee": `₹${SITE_CONFIG.delivery.baseDeliveryFee}`,
      ".js-current-year": String(new Date().getFullYear())
    };

    Object.entries(textMap).forEach(([selector, value]) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.textContent = value;
      });
    });

    document.querySelectorAll("[data-social]").forEach((el) => {
      const key = el.getAttribute("data-social");
      const url = SITE_CONFIG.social[key];
      const safe = url && typeof SatvikSecurity !== "undefined" && SatvikSecurity.isSafeHttpUrl(url);
      if (safe) {
        el.setAttribute("href", url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.setAttribute("href", "#");
        el.onclick = (e) => {
          e.preventDefault();
          const label = key.charAt(0).toUpperCase() + key.slice(1);
          window.showToast(I18N.t("common.placeholderToast", { name: label }));
        };
      }
    });

    const mapContainer = document.getElementById("mapEmbedSlot");
    const mapUrl = SITE_CONFIG.contact.googleMapsEmbedUrl;
    if (mapContainer && mapUrl && typeof SatvikSecurity !== "undefined" && SatvikSecurity.isSafeMapEmbedUrl(mapUrl)) {
      mapContainer.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = mapUrl;
      iframe.width = "100%";
      iframe.height = "340";
      iframe.style.border = "0";
      iframe.style.borderRadius = "18px";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.title = "Kitchen Location Map";
      mapContainer.appendChild(iframe);
    }
  }

  function renderPlatforms() {
    const grid = document.getElementById("platformsGrid");
    if (!grid) return;

    grid.innerHTML = SITE_CONFIG.platforms
      .map((p) => {
        const isDirectWa = p.url === "DIRECT_WHATSAPP";
        const isSafeExternal = !isDirectWa && p.listed && p.url && typeof SatvikSecurity !== "undefined" && SatvikSecurity.isSafeHttpUrl(p.url);
        const isLive = isDirectWa || isSafeExternal;
        const initials = p.id === "whatsapp" ? '<i class="bi bi-whatsapp"></i>' : SatvikSecurity.escapeHtml(p.name.charAt(0));
        const badgeStyle = isLive
          ? "background:var(--sb-green-soft); color:var(--sb-green); border:1px solid var(--sb-green-border);"
          : "background:var(--sb-yellow-soft); color:var(--sb-yellow-dark); border:1px solid var(--sb-yellow-border);";
        const tagline = SatvikSecurity.escapeHtml(I18N.t(`platformsSection.items.${p.id}.tagline`));
        const status = SatvikSecurity.escapeHtml(isLive ? I18N.t("common.orderNow") : I18N.t("common.listingSoon"));
        const waHref = typeof SatvikSecurity !== "undefined"
          ? SatvikSecurity.buildSafeWhatsAppUrl(I18N.t("whatsappTemplates.generic", { brand: SITE_CONFIG.brand.name })) || "#"
          : "#";
        const targetHref = isDirectWa ? waHref : isSafeExternal ? p.url : "#";

        return `
          <div class="col-6 col-md-4 col-lg reveal in-view">
            <a href="${targetHref}"
               class="platform-card"
               ${isLive && targetHref !== "#" ? 'target="_blank" rel="noopener noreferrer"' : `data-platform-soon="${SatvikSecurity.escapeHtml(p.name)}"`}>
              <div class="platform-icon-circle" style="background:${p.softBg}; color:${p.color};">
                ${initials}
              </div>
              <div>
                <h3 class="h6 font-display mb-1">${p.name}</h3>
                <p class="small text-muted mb-0">${tagline}</p>
              </div>
              <span class="platform-status" style="${badgeStyle}">
                ${status}
              </span>
            </a>
          </div>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-platform-soon]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const name = el.getAttribute("data-platform-soon");
        window.showToast(I18N.t("common.platformSoonToast", { name }));
      });
    });
  }

  function renderTestimonials() {
    const grid = document.getElementById("testimonialsGrid");
    if (!grid) return;

    const list = Array.isArray(SITE_CONFIG.testimonials) ? SITE_CONFIG.testimonials : [];
    const noticeWrap = document.getElementById("reviewsNoticeBar");

    if (list.length === 0) {
      if (noticeWrap) noticeWrap.classList.add("d-none");
      grid.innerHTML = `
        <div class="col-12 reveal in-view">
          <div class="reviews-empty-card">
            <div class="reviews-empty-icon"><i class="bi bi-chat-heart-fill"></i></div>
            <h3 class="h4 font-display mb-2">${I18N.t("uiTransform.reviewsEmptyTitle")}</h3>
            <p class="small text-muted mx-auto mb-3" style="max-width: 560px;">
              ${I18N.t("uiTransform.reviewsEmptyDesc")}
            </p>
            <p class="small fw-semibold text-leaf mb-4">
              <i class="bi bi-whatsapp me-1"></i>${I18N.t("uiTransform.reviewsBeFirst")}
            </p>
            <div class="d-flex flex-wrap justify-content-center gap-2">
              <button type="button" class="btn btn-leaf" onclick="Enhancements.openWriteReview()">
                <i class="bi bi-pencil-square"></i> ${I18N.t("reviews.writeBtn")}
              </button>
              <button type="button" class="btn btn-outline-leaf" disabled>
                <i class="bi bi-google"></i> ${I18N.t("reviews.googleBtn")}
              </button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (noticeWrap) noticeWrap.classList.remove("d-none");
    const translatedList = TRANSLATIONS[I18N.lang]?.testimonialsSection?.list || [];

    grid.innerHTML = list
      .map((t, idx) => {
        const tr = translatedList[idx] || {};
        const role = tr.role || t.role;
        const text = tr.text || t.text;
        const stars = Array.from({ length: t.rating }, () => '<i class="bi bi-star-fill me-1"></i>').join("");
        return `
          <div class="col-md-6 col-lg-3 reveal in-view">
            <article class="testimonial-card">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <div class="stars mb-0" aria-label="${t.rating} out of 5 stars">${stars}</div>
                ${t.date ? `<span class="small text-muted" style="font-size:0.72rem;">${t.date}</span>` : ""}
              </div>
              <p class="testimonial-text">"${text}"</p>
              <div class="d-flex align-items-center gap-3 mt-auto">
                <span class="avatar-circle">${t.initials}</span>
                <div>
                  <h4 class="h6 mb-0 fw-bold">${t.name}</h4>
                  <small class="text-muted">${role}</small>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join("");
  }

  function renderDeliveryAreas() {
    const container = document.getElementById("deliveryAreaChips");
    if (!container) return;

    container.innerHTML = SITE_CONFIG.delivery.areasExample
      .map((area) => `<span class="area-chip"><i class="bi bi-geo-alt-fill"></i>${area}</span>`)
      .join("");
  }

  function renderSubscriptionPlans() {
    const grid = document.getElementById("subscriptionPlansGrid");
    if (!grid) return;

    const subBtnText = I18N.t("tiffinPage.subscribeBtn");

    grid.innerHTML = SITE_CONFIG.subscriptionPlans
      .map((rawPlan) => {
        const plan = I18N.getPlan(rawPlan);
        const features = plan.features
          .map((f) => `<li><i class="bi bi-check-circle-fill"></i><span>${f}</span></li>`)
          .join("");
        const waMsg = I18N.t("whatsappTemplates.tiffinPlan", {
          brand: SITE_CONFIG.brand.name,
          plan: plan.name,
          price: plan.price,
          period: plan.period
        });
        const planWaUrl = typeof SatvikSecurity !== "undefined"
          ? SatvikSecurity.buildSafeWhatsAppUrl(waMsg) || "#"
          : "#";
        return `
          <div class="col-md-6 col-lg-4 reveal in-view">
            <div class="plan-card ${plan.highlight ? "popular" : ""}">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="eyebrow ${plan.highlight ? "" : "eyebrow-mustard"} mb-0">${SatvikSecurity.escapeHtml(plan.badge)}</span>
                <span class="veg-indicator" title="${SatvikSecurity.escapeHtml(I18N.t("common.pureVeg"))}"></span>
              </div>
              <h3 class="h4 font-display mb-1">${SatvikSecurity.escapeHtml(plan.name)}</h3>
              <p class="small text-muted mb-3">${SatvikSecurity.escapeHtml(plan.summary)}</p>
              <div class="mb-2">
                <span class="plan-price">${SatvikSecurity.escapeHtml(plan.price)}</span>
                <span class="text-muted small fw-semibold"> ${SatvikSecurity.escapeHtml(plan.period)}</span>
              </div>
              <div class="d-flex flex-wrap gap-2 mb-3">
                ${rawPlan.mealsCount ? `<span class="diet-chip"><i class="bi bi-box-seam me-1"></i>${rawPlan.mealsCount} ${rawPlan.mealsCount === 1 ? I18N.t("tiffinExtra.mealsUnit") : I18N.t("tiffinExtra.mealsUnitPlural")}</span>` : ""}
                ${rawPlan.deliverySlot ? `<span class="diet-chip" style="background: var(--mustard-50); color: var(--earth-700); border-color: var(--mustard-200);"><i class="bi bi-clock me-1"></i>${SatvikSecurity.escapeHtml(rawPlan.deliverySlot)}</span>` : ""}
              </div>
              <ul class="check-list small mb-4 flex-grow-1">
                ${features}
              </ul>
              <a href="${planWaUrl}"
                 target="_blank" rel="noopener noreferrer"
                 class="btn ${plan.highlight ? "btn-whatsapp" : "btn-outline-leaf"} w-100 mt-auto">
                <i class="bi bi-whatsapp"></i> ${SatvikSecurity.escapeHtml(subBtnText)}
              </a>
            </div>
          </div>
        `;
      })
      .join("");

    // Also update Tiffin form select options with localized plan names
    const planSelect = document.getElementById("tiffinPlan");
    if (planSelect) {
      const currentVal = planSelect.value;
      planSelect.innerHTML = SITE_CONFIG.subscriptionPlans
        .map((rawPlan) => {
          const plan = I18N.getPlan(rawPlan);
          const label = `${plan.name} (${plan.price} ${plan.period})`;
          return `<option value="${rawPlan.id}" ${rawPlan.id === currentVal ? "selected" : ""}>${label}</option>`;
        })
        .join("");
    }
  }

  function updateFloatingWaLink() {
    const floatBtn = document.querySelector(".floating-whatsapp");
    if (!floatBtn) return;
    const msg = I18N.t("whatsappTemplates.generic", { brand: SITE_CONFIG.brand.name });
    const safeUrl = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.buildSafeWhatsAppUrl(msg) : null;
    if (safeUrl) {
      floatBtn.setAttribute("href", safeUrl);
      floatBtn.removeAttribute("aria-disabled");
    } else {
      floatBtn.setAttribute("href", "#");
      floatBtn.setAttribute("aria-disabled", "true");
    }
  }

  function injectFloatingWidgets() {
    if (!document.querySelector(".floating-whatsapp")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
          <a href="#" class="floating-whatsapp" target="_blank" rel="noopener noreferrer"
             aria-label="Chat and order on WhatsApp" title="Order on WhatsApp">
            <i class="bi bi-whatsapp"></i>
          </a>
          <button type="button" class="back-to-top" id="backToTopBtn" aria-label="Back to top" title="Back to top">
            <i class="bi bi-arrow-up"></i>
          </button>
        `
      );
    }

    updateFloatingWaLink();

    const backBtn = document.getElementById("backToTopBtn");
    const navbar = document.querySelector(".site-navbar");

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle("scrolled", y > 24);
      if (backBtn) backBtn.classList.toggle("show", y > 380);
    });

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function highlightActiveNav() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.includes("#")) return;
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function bindBulkForm() {
    const form = document.getElementById("bulkOrderForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.classList.add("was-validated");

      const feedback = document.getElementById("bulkFormFeedback");
      const clean = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizeUserInput : (v) => String(v || "").trim();
      const cleanPhone = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizePhone : (v) => String(v || "").replace(/\D/g, "");
      const name = clean(document.getElementById("bulkName").value, 80);
      const company = clean(document.getElementById("bulkCompany").value, 100);
      const phone = cleanPhone(document.getElementById("bulkPhone").value);
      const email = clean(document.getElementById("bulkEmail").value, 120);
      const countNum = Number.parseInt(document.getElementById("bulkPeople").value, 10);
      const count = Number.isFinite(countNum) && countNum >= 10 && countNum <= 5000 ? String(countNum) : "";
      const foodReq = clean(document.getElementById("bulkRequirement").value, 400);
      const slotEl = document.getElementById("bulkSlot");
      const slot = clean(slotEl.options[slotEl.selectedIndex]?.textContent || slotEl.value, 40);
      const location = clean(document.getElementById("bulkLocation").value, 200);
      const date = clean(document.getElementById("bulkDate").value, 20);

      if (!name || phone.length !== 10 || !count || !foodReq || !location || !date) {
        feedback.className = "alert alert-danger mt-3 mb-0 small";
        feedback.textContent = I18N.t("bulkPage.formErr");
        return;
      }

      const msg = I18N.t("whatsappTemplates.bulkForm", {
        brand: SITE_CONFIG.brand.name,
        name,
        company: company || I18N.t("whatsappTemplates.defaultCompany"),
        phone,
        email: email || I18N.t("whatsappTemplates.notProvided"),
        count,
        slot,
        date,
        location,
        req: foodReq
      });

      const ok = window.openWhatsAppMessage(msg);
      if (ok) {
        feedback.className = "alert alert-success mt-3 mb-0 small";
        feedback.textContent = I18N.t("bulkPage.formSuccess");
      } else {
        feedback.className = "alert alert-danger mt-3 mb-0 small";
        feedback.textContent = "WhatsApp destination could not be verified. Ordering is disabled.";
      }
    });
  }

  function bindTiffinForm() {
    const form = document.getElementById("tiffinEnquiryForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.classList.add("was-validated");

      const feedback = document.getElementById("tiffinFormFeedback");
      const clean = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizeUserInput : (v) => String(v || "").trim();
      const cleanPhone = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizePhone : (v) => String(v || "").replace(/\D/g, "");
      const name = clean(document.getElementById("tiffinName").value, 80);
      const phone = cleanPhone(document.getElementById("tiffinPhone").value);
      const planEl = document.getElementById("tiffinPlan");
      const plan = clean(planEl.options[planEl.selectedIndex]?.textContent || planEl.value, 80);
      const area = clean(document.getElementById("tiffinArea").value, 200);
      const startDateEl = document.getElementById("tiffinStartDate");
      const startDate = startDateEl ? clean(startDateEl.value, 20) : "";
      const notes = clean(document.getElementById("tiffinNotes").value, 220);

      if (!name || phone.length !== 10 || !area) {
        feedback.className = "alert alert-danger mt-3 mb-0 small";
        feedback.textContent = I18N.t("tiffinPage.formErr");
        return;
      }

      const combinedNotes = [
        startDate ? `Start Date: ${startDate}` : "",
        notes || I18N.t("whatsappTemplates.defaultDiet")
      ].filter(Boolean).join(" | ");

      const msg = I18N.t("whatsappTemplates.tiffinForm", {
        brand: SITE_CONFIG.brand.name,
        name,
        phone,
        plan,
        area,
        notes: combinedNotes
      });

      const ok = window.openWhatsAppMessage(msg);
      if (ok) {
        feedback.className = "alert alert-success mt-3 mb-0 small";
        feedback.textContent = I18N.t("tiffinPage.formSuccess");
      } else {
        feedback.className = "alert alert-danger mt-3 mb-0 small";
        feedback.textContent = "WhatsApp destination could not be verified. Ordering is disabled.";
      }
    });
  }

  function bindContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.classList.add("was-validated");

      const feedback = document.getElementById("contactFormFeedback");
      const clean = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizeUserInput : (v) => String(v || "").trim();
      const cleanPhone = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.sanitizePhone : (v) => String(v || "").replace(/\D/g, "");
      const name = clean(document.getElementById("contactName").value, 80);
      const phone = cleanPhone(document.getElementById("contactPhone").value);
      const subEl = document.getElementById("contactSubject");
      const subject = clean(subEl.options[subEl.selectedIndex]?.textContent || subEl.value, 60);
      const message = clean(document.getElementById("contactMessage").value, 500);

      if (!name || phone.length !== 10 || !message) {
        feedback.className = "alert alert-danger mt-3 mb-0 small";
        feedback.textContent = I18N.t("contactPage.formErr");
        return;
      }

      const waMsg = I18N.t("whatsappTemplates.contactForm", {
        brand: SITE_CONFIG.brand.name,
        name,
        phone,
        subject,
        message
      });

      const ok = window.openWhatsAppMessage(waMsg);
      if (ok) {
        feedback.className = "alert alert-success mt-3 mb-0 small";
        feedback.textContent = I18N.t("contactPage.formSuccess");
      } else {
        feedback.className = "alert alert-danger mt-3 mb-0 small";
        feedback.textContent = "WhatsApp destination could not be verified. Ordering is disabled.";
      }
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function refreshDynamicSections() {
    hydrateConfig();
    renderPlatforms();
    renderTestimonials();
    renderDeliveryAreas();
    renderSubscriptionPlans();
    updateFloatingWaLink();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof I18N !== "undefined") {
      I18N.init();
      I18N.onChange(() => refreshDynamicSections());
    }
    highlightActiveNav();
    injectFloatingWidgets();
    refreshDynamicSections();
    bindBulkForm();
    bindTiffinForm();
    bindContactForm();
    initScrollReveal();
  });
})();
