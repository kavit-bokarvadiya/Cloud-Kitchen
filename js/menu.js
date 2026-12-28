/**
 * ============================================================
 * SATVIK BHOJAN — Multilingual Menu Rendering, Filtering & Search
 * ============================================================
 * Dynamically translates category labels, product names, descriptions,
 * tags, and search matching based on the active I18N language.
 */

const MenuUI = {
  activeCategory: "all",
  searchQuery: "",

  init() {
    this.renderAll();

    if (document.getElementById("menuGrid")) {
      this.readUrlParams();
      this.renderFilterPills();
      this.bindSearch();
      this.renderMenuGrid();
    }

    if (typeof I18N !== "undefined") {
      I18N.onChange(() => {
        this.renderAll();
        if (document.getElementById("menuGrid")) {
          this.renderFilterPills();
          this.renderMenuGrid();
        }
      });
    }
  },

  renderAll() {
    this.renderHomeCategories();
    this.renderBestSellers();
  },

  getCategoryLabel(catId) {
    if (typeof I18N !== "undefined") {
      return I18N.getCategoryLabel(catId);
    }
    const found = SITE_CONFIG.menuCategories.find((c) => c.id === catId);
    return found ? found.label : "";
  },

  buildActionControl(itemId) {
    const meta = SITE_CONFIG.itemMeta?.[itemId] || { status: "available" };
    if (meta.status === "sold_out") {
      const soldLabel = typeof I18N !== "undefined" ? I18N.t("availability.sold_out") : "Sold Out";
      return `<button type="button" class="btn btn-secondary btn-sm" disabled>${soldLabel}</button>`;
    }

    const qty = typeof Cart !== "undefined" ? Cart.getQty(itemId) : 0;
    const addText = typeof I18N !== "undefined" ? I18N.t("common.add") : "Add";
    const czTitle = typeof I18N !== "undefined" ? I18N.t("customize.btnShort") : "Customize";
    const canCustomize = meta.customizable !== false;

    if (qty > 0) {
      return `
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 w-100">
          <div class="qty-inline" aria-label="Quantity selector">
            <button type="button" aria-label="Decrease quantity" onclick="Cart.updateQty('${itemId}', -1)">−</button>
            <span>${qty}</span>
            <button type="button" aria-label="Increase quantity" onclick="Cart.updateQty('${itemId}', 1)">+</button>
          </div>
          ${canCustomize ? `<button type="button" class="btn btn-cream btn-sm px-2" title="${czTitle}" onclick="Enhancements.openCustomize('${itemId}')"><i class="bi bi-sliders"></i></button>` : ""}
          <button type="button" class="btn btn-leaf btn-sm flex-grow-1" onclick="Cart.add('${itemId}')">
            <i class="bi bi-plus-lg"></i> ${addText}
          </button>
        </div>
      `;
    }
    return `
      <div class="d-flex align-items-center gap-2 w-100">
        ${canCustomize ? `<button type="button" class="btn btn-cream btn-sm px-2" title="${czTitle}" onclick="Enhancements.openCustomize('${itemId}')"><i class="bi bi-sliders"></i></button>` : ""}
        <button type="button" class="btn btn-leaf btn-sm w-100" onclick="Cart.add('${itemId}')">
          <i class="bi bi-bag-plus"></i> ${addText}
        </button>
      </div>
    `;
  },

  buildMenuCard(rawItem) {
    const item = typeof I18N !== "undefined" ? I18N.getMenuItem(rawItem) : rawItem;
    const meta = SITE_CONFIG.itemMeta?.[rawItem.id] || { status: "available" };
    const unitText = item.unit ? `<small>${item.unit}</small>` : "";
    const vegTitle = typeof I18N !== "undefined" ? I18N.t("common.pureVeg") : "100% Pure Vegetarian";
    const detailTitle = typeof I18N !== "undefined" ? I18N.t("details.btnTitle") : "View details";

    // Label priority: New Arrival / Seasonal / Best Seller / first tag
    let labelHtml = "";
    if (meta.isSeasonal) {
      labelHtml = `<span class="menu-tag badge-seasonal">${I18N.t("badges.seasonal")}</span>`;
    } else if (meta.isNew) {
      labelHtml = `<span class="menu-tag badge-new">${I18N.t("badges.newArrival")}</span>`;
    } else if (rawItem.bestSeller) {
      labelHtml = `<span class="menu-tag">${I18N.t("badges.bestSeller")}</span>`;
    } else if (item.tags && item.tags.length) {
      labelHtml = `<span class="menu-tag">${item.tags[0]}</span>`;
    }

    const availText = I18N.t(`availability.${meta.status || "available"}`);
    const availClass =
      meta.status === "sold_out"
        ? "avail-sold"
        : meta.status === "limited"
          ? "avail-limited"
          : "avail-ok";

    return `
      <div class="col-sm-6 col-lg-4 reveal in-view">
        <article class="menu-card ${meta.status === "sold_out" ? "is-sold-out" : ""}">
          <div class="menu-img-wrap" onclick="Enhancements.openDetails('${rawItem.id}')" role="button" tabindex="0">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            ${labelHtml}
            ${item.veg ? `<span class="veg-indicator menu-veg-pos" title="${vegTitle}"></span>` : ""}
            <span class="avail-pill ${availClass} menu-avail-pos">${availText}</span>
          </div>
          <div class="menu-card-body">
            <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
              <span class="menu-cat-label mb-0">${this.getCategoryLabel(item.category)}</span>
              <button type="button" class="btn btn-link btn-sm p-0 text-leaf text-decoration-none"
                      title="${detailTitle}" aria-label="${detailTitle}"
                      onclick="Enhancements.openDetails('${rawItem.id}')">
                <i class="bi bi-info-circle-fill"></i>
              </button>
            </div>
            <h3 class="menu-card-title">${item.name}</h3>
            <p class="menu-card-desc">${item.description}</p>
            <div class="menu-card-price-row">
              <div class="menu-price">₹${item.price.toLocaleString("en-IN")}${unitText}</div>
              <span class="small text-muted fw-semibold">${item.veg ? I18N.t("common.pureVeg") : ""}</span>
            </div>
            <div class="js-card-action" data-item-id="${item.id}">
              ${this.buildActionControl(item.id)}
            </div>
          </div>
        </article>
      </div>
    `;
  },

  refreshCardControls() {
    document.querySelectorAll(".js-card-action").forEach((el) => {
      const id = el.getAttribute("data-item-id");
      if (id) el.innerHTML = this.buildActionControl(id);
    });
  },

  renderHomeCategories() {
    const target = document.getElementById("homeCategoriesGrid");
    if (!target) return;

    target.innerHTML = SITE_CONFIG.homeCategories
      .map((rawCat) => {
        const cat = typeof I18N !== "undefined" ? I18N.getHomeCategory(rawCat) : rawCat;
        return `
          <div class="col-6 col-md-4 col-lg-3 reveal in-view">
            <a href="${cat.link}" class="category-card">
              <div class="category-img-wrap">
                <img src="${cat.image}" alt="${cat.title}" loading="lazy">
                <span class="category-badge">${cat.badge}</span>
              </div>
              <div class="category-body">
                <div class="min-w-0">
                  <h3>${cat.title}</h3>
                  <p>${cat.subtitle}</p>
                </div>
                <span class="category-arrow" aria-hidden="true">
                  <i class="bi bi-arrow-right"></i>
                </span>
              </div>
            </a>
          </div>
        `;
      })
      .join("");
  },

  renderBestSellers() {
    const target = document.getElementById("bestSellersGrid");
    if (!target) return;

    const popular = SITE_CONFIG.menuItems.filter((item) => item.bestSeller).slice(0, 6);
    target.innerHTML = popular.map((item) => this.buildMenuCard(item)).join("");
  },

  readUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("cat");
    const search = params.get("search");

    if (cat && SITE_CONFIG.menuCategories.some((c) => c.id === cat)) {
      this.activeCategory = cat;
    }
    if (search) {
      const safeSearch = typeof SatvikSecurity !== "undefined"
        ? SatvikSecurity.sanitizeSearchParam(search, 60)
        : search.trim().slice(0, 60);
      this.searchQuery = safeSearch;
      const input = document.getElementById("menuSearchInput");
      if (input) input.value = this.searchQuery;
    }
  },

  renderFilterPills() {
    const container = document.getElementById("menuFilterPills");
    if (!container) return;

    container.innerHTML = SITE_CONFIG.menuCategories
      .map(
        (cat) => `
          <button type="button"
                  class="filter-pill ${this.activeCategory === cat.id ? "active" : ""}"
                  data-cat="${cat.id}">
            <i class="bi ${cat.icon}"></i>
            <span>${this.getCategoryLabel(cat.id)}</span>
          </button>
        `
      )
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.activeCategory = btn.getAttribute("data-cat");
        container.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.renderMenuGrid();
      });
    });
  },

  bindSearch() {
    const input = document.getElementById("menuSearchInput");
    const clearBtn = document.getElementById("menuSearchClear");
    if (!input) return;

    input.addEventListener("input", () => {
      this.searchQuery = input.value.trim();
      if (clearBtn) {
        clearBtn.classList.toggle("d-none", this.searchQuery.length === 0);
      }
      this.renderMenuGrid();
    });

    if (clearBtn) {
      clearBtn.classList.toggle("d-none", this.searchQuery.length === 0);
      clearBtn.addEventListener("click", () => {
        input.value = "";
        this.searchQuery = "";
        clearBtn.classList.add("d-none");
        this.renderMenuGrid();
      });
    }
  },

  renderMenuGrid() {
    const grid = document.getElementById("menuGrid");
    const countEl = document.getElementById("menuResultCount");
    const emptyEl = document.getElementById("menuNoResults");
    if (!grid) return;

    const query = this.searchQuery.toLowerCase();
    const filtered = SITE_CONFIG.menuItems.filter((rawItem) => {
      const loc = typeof I18N !== "undefined" ? I18N.getMenuItem(rawItem) : rawItem;
      const matchCat = this.activeCategory === "all" || rawItem.category === this.activeCategory;
      const matchSearch =
        !query ||
        rawItem.name.toLowerCase().includes(query) ||
        rawItem.description.toLowerCase().includes(query) ||
        loc.name.toLowerCase().includes(query) ||
        loc.description.toLowerCase().includes(query) ||
        (rawItem.tags && rawItem.tags.some((t) => t.toLowerCase().includes(query))) ||
        (loc.tags && loc.tags.some((t) => t.toLowerCase().includes(query)));
      return matchCat && matchSearch;
    });

    if (countEl) {
      const label =
        this.activeCategory === "all"
          ? I18N.t("menuPage.allCategories")
          : this.getCategoryLabel(this.activeCategory);
      const noun = filtered.length === 1 ? I18N.t("menuPage.dishSingle") : I18N.t("menuPage.dishPlural");
      countEl.textContent = I18N.t("menuPage.showingCount", { count: filtered.length, noun, cat: label });
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (emptyEl) emptyEl.classList.remove("d-none");
      return;
    }

    if (emptyEl) emptyEl.classList.add("d-none");
    grid.innerHTML = filtered.map((item) => this.buildMenuCard(item)).join("");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MenuUI.init();
});
