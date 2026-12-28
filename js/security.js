/**
 * ============================================================
 * SATVIK BHOJAN — Centralized Frontend Security Module
 * ============================================================
 * Highest priority: Guarantee ALL website-generated WhatsApp
 * links and order redirects go ONLY to the official verified
 * business number (+91 8128400804) on https://wa.me/.
 *
 * Also provides:
 *   - HTML escaping (XSS mitigation for dynamic DOM rendering)
 *   - Safe text & user-input sanitization
 *   - Safe URL / external origin / video embed validation
 *   - Trusted catalog verification for cart items & prices
 *   - Runtime locking of SITE_CONFIG.contact WhatsApp fields
 */

(function () {
  "use strict";

  const OFFICIAL_WA_NUMBER = "918128400804";
  const OFFICIAL_WA_DISPLAY = "+91 8128400804";
  const OFFICIAL_WA_ORIGIN = "https://wa.me";
  const WA_NUMBER_REGEX = /^91\d{10}$/;

  const ALLOWED_VIDEO_HOSTS = new Set([
    "www.youtube.com",
    "youtube.com",
    "www.youtube-nocookie.com",
    "www.instagram.com",
    "instagram.com"
  ]);

  const ALLOWED_MAP_HOSTS = new Set([
    "www.google.com",
    "maps.google.com"
  ]);

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/`/g, "&#96;");
  }

  function stripControlChars(str) {
    return str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  }

  function sanitizeText(value, maxLen = 200) {
    if (value === null || value === undefined) return "";
    let clean = stripControlChars(String(value));
    // Remove HTML tags
    clean = clean.replace(/<[^>]*>/g, "");
    // Neutralize script/data/vbscript pseudo-protocols
    clean = clean.replace(/\b(?:javascript|vbscript|data)\s*:/gi, "");
    clean = clean.replace(/\s+/g, " ").trim();
    if (maxLen > 0 && clean.length > maxLen) {
      clean = clean.slice(0, maxLen);
    }
    return clean;
  }

  function sanitizeUserInput(value, maxLen = 240) {
    let clean = sanitizeText(value, maxLen);
    // Neutralize suspicious raw URLs in free-text customer fields
    clean = clean.replace(/\bhttps?:\/\/\S+/gi, "[link removed]");
    clean = clean.replace(/\bwww\.\S+/gi, "[link removed]");
    // Neutralize common inline event handler fragments
    clean = clean.replace(/\bon[a-z]+\s*=/gi, "");
    return clean.trim();
  }

  function sanitizePhone(value) {
    if (!value) return "";
    return String(value).replace(/\D/g, "").slice(0, 10);
  }

  function isValidCustomerPhone(value) {
    return /^\d{10}$/.test(sanitizePhone(value));
  }

  function sanitizeSearchParam(value, maxLen = 60) {
    if (!value) return "";
    return sanitizeText(value, maxLen).replace(/[<>"'`]/g, "");
  }

  function getOfficialWhatsAppNumber() {
    const configured =
      typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.contact
        ? String(SITE_CONFIG.contact.whatsappNumber || "").replace(/\D/g, "")
        : "";
    if (!configured || !WA_NUMBER_REGEX.test(configured) || configured !== OFFICIAL_WA_NUMBER) {
      return null;
    }
    return OFFICIAL_WA_NUMBER;
  }

  function isOfficialWhatsAppUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return false;
    try {
      const parsed = new URL(rawUrl);
      return (
        parsed.protocol === "https:" &&
        parsed.origin === OFFICIAL_WA_ORIGIN &&
        parsed.pathname === `/${OFFICIAL_WA_NUMBER}`
      );
    } catch {
      return false;
    }
  }

  function buildSafeWhatsAppUrl(message) {
    const num = getOfficialWhatsAppNumber();
    if (!num) return null;
    const safeMsg = stripControlChars(String(message || "")).slice(0, 3500);
    const url = new URL(`/${num}`, OFFICIAL_WA_ORIGIN);
    url.searchParams.set("text", safeMsg);
    const finalUrl = url.toString();
    return isOfficialWhatsAppUrl(finalUrl) ? finalUrl : null;
  }

  function openSafeWhatsApp(message) {
    const safeUrl = buildSafeWhatsAppUrl(message);
    if (!safeUrl) {
      const errMsg = `WhatsApp ordering is temporarily disabled because the official business number (${OFFICIAL_WA_DISPLAY}) could not be verified.`;
      if (typeof window.showToast === "function") {
        window.showToast(errMsg);
      } else {
        window.alert(errMsg);
      }
      return false;
    }
    window.open(safeUrl, "_blank", "noopener,noreferrer");
    return true;
  }

  function isSafeHttpUrl(rawUrl, allowedHosts) {
    if (!rawUrl || typeof rawUrl !== "string") return false;
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== "https:") return false;
      if (allowedHosts && allowedHosts.size > 0 && !allowedHosts.has(parsed.hostname.toLowerCase())) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  function isSafeLocalMediaPath(rawPath, prefix) {
    if (!rawPath || typeof rawPath !== "string") return false;
    if (rawPath.includes("..") || rawPath.includes("\\") || rawPath.startsWith("//")) return false;
    if (/^[a-z]+:/i.test(rawPath)) return false;
    return !prefix || rawPath.startsWith(prefix);
  }

  function isSafeEmbedVideoUrl(rawUrl) {
    return isSafeHttpUrl(rawUrl, ALLOWED_VIDEO_HOSTS);
  }

  function isSafeMapEmbedUrl(rawUrl) {
    if (!isSafeHttpUrl(rawUrl, ALLOWED_MAP_HOSTS)) return false;
    try {
      const parsed = new URL(rawUrl);
      return parsed.pathname.startsWith("/maps/embed");
    } catch {
      return false;
    }
  }

  /**
   * Re-validates a cart entry strictly against the trusted catalog.
   * Never trusts client-modified prices, names, images, or excessive quantities.
   */
  function validateCartEntry(entry) {
    if (!entry || typeof entry !== "object" || typeof SITE_CONFIG === "undefined") return null;
    const itemId = typeof entry.id === "string" ? entry.id.trim() : "";
    const product = (SITE_CONFIG.menuItems || []).find((i) => i.id === itemId);
    if (!product) return null;

    const meta = SITE_CONFIG.itemMeta && SITE_CONFIG.itemMeta[product.id];
    if (meta && meta.status === "sold_out") return null;

    const qtyNum = Number.parseInt(entry.qty, 10);
    if (!Number.isFinite(qtyNum) || qtyNum <= 0) return null;
    const qty = Math.min(50, qtyNum);

    let safeCust = null;
    let addonTotal = 0;
    let cartKey = product.id;

    if (entry.customizations && typeof entry.customizations === "object" && SITE_CONFIG.customizationOptions) {
      const opts = SITE_CONFIG.customizationOptions;
      const validSpice = opts.spiceLevels.find((s) => s.id === entry.customizations.spiceId);
      const spiceId = validSpice ? validSpice.id : opts.spiceLevels[1]?.id || "medium";

      const rawAddons = Array.isArray(entry.customizations.addonIds) ? entry.customizations.addonIds : [];
      const addonIds = [];
      const seen = new Set();
      rawAddons.forEach((aid) => {
        if (typeof aid !== "string" || seen.has(aid)) return;
        const found = opts.addons.find(
          (a) => a.id === aid && (!a.categories || a.categories.includes(product.category))
        );
        if (found) {
          seen.add(aid);
          addonIds.push(found.id);
          addonTotal += found.price;
        }
      });

      const jain = Boolean(entry.customizations.jain) && (!meta || meta.supportsJain !== false);
      const notes = sanitizeUserInput(entry.customizations.notes || "", 160);

      safeCust = { spiceId, addonIds, jain, notes };
      const addonSig = addonIds.slice().sort().join(",");
      cartKey = `${product.id}|sp:${spiceId}|ad:${addonSig}|j:${jain ? 1 : 0}|n:${notes.toLowerCase()}`;
    }

    return {
      cartKey,
      id: product.id,
      name: product.name,
      price: product.price + addonTotal,
      basePrice: product.price,
      unit: product.unit || "",
      image: product.image,
      qty,
      customizations: safeCust
    };
  }

  // Runtime lock on official WhatsApp & business phone fields inside SITE_CONFIG
  function lockOfficialContact() {
    if (typeof SITE_CONFIG === "undefined" || !SITE_CONFIG.contact) return;
    const lockedFields = {
      whatsappNumber: OFFICIAL_WA_NUMBER,
      whatsappDisplay: OFFICIAL_WA_DISPLAY,
      phoneDisplay: OFFICIAL_WA_DISPLAY,
      phoneTel: `+${OFFICIAL_WA_NUMBER}`
    };
    Object.entries(lockedFields).forEach(([key, val]) => {
      try {
        Object.defineProperty(SITE_CONFIG.contact, key, {
          value: val,
          writable: false,
          configurable: false,
          enumerable: true
        });
      } catch {
        // Ignore if already locked
      }
    });
  }

  lockOfficialContact();

  // Public frozen security API
  const SatvikSecurity = Object.freeze({
    OFFICIAL_WA_NUMBER,
    OFFICIAL_WA_DISPLAY,
    OFFICIAL_WA_ORIGIN,
    escapeHtml,
    sanitizeText,
    sanitizeUserInput,
    sanitizePhone,
    isValidCustomerPhone,
    sanitizeSearchParam,
    getOfficialWhatsAppNumber,
    isOfficialWhatsAppUrl,
    buildSafeWhatsAppUrl,
    openSafeWhatsApp,
    isSafeHttpUrl,
    isSafeLocalMediaPath,
    isSafeEmbedVideoUrl,
    isSafeMapEmbedUrl,
    validateCartEntry
  });

  Object.defineProperty(window, "SatvikSecurity", {
    value: SatvikSecurity,
    writable: false,
    configurable: false,
    enumerable: true
  });
})();
