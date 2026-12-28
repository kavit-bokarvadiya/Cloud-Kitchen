/**
 * ============================================================
 * SATVIK BHOJAN — Instagram Reels Showcase (Centralized Config)
 * ============================================================
 * HOW TO PUBLISH WEEKLY REELS (No HTML changes needed):
 *   1. Save the Reel's vertical (9:16) thumbnail image in images/reels/
 *   2. Add a new object to INSTAGRAM_REELS_CONFIG.reels below with:
 *        - id:          unique short ID (e.g. "reel-06")
 *        - title:       short overlay title (shown on card)
 *        - thumbnail:   local path (e.g. "images/reels/reel-06.jpg")
 *                       or verified https:// image URL
 *        - reelUrl:     official Instagram Reel URL
 *                       (e.g. "https://www.instagram.com/reel/SHORTCODE/")
 *                       Keep "" until the Reel is published live.
 *        - caption:     original caption (kept in its original language)
 *        - publishedAt: ISO date "YYYY-MM-DD" (used to auto-pick latest 5)
 *   3. Set INSTAGRAM_REELS_CONFIG.profileUrl (or SITE_CONFIG.social.instagram)
 *      to your official Satvik Bhojan Instagram profile URL once live.
 *
 * SECURITY & FUTURE AUTOMATION:
 *   - NEVER place Instagram access tokens, App Secrets, or private API
 *     credentials inside this frontend file.
 *   - Do NOT scrape Instagram or call unauthorized third-party APIs.
 *   - To automate via Instagram Graph API in a future phase, set
 *     `source: "graph_api"` and `apiEndpoint` to your OWN secure
 *     backend proxy endpoint that returns JSON items matching the
 *     schema below: { id, title, thumbnail, reelUrl, caption, publishedAt }.
 */

const INSTAGRAM_REELS_CONFIG = {
  // Official Satvik Bhojan Instagram Profile URL (leave "" until provided — never use a fake URL)
  profileUrl: "",
  handleDisplay: "", // Optional display handle once live, e.g. "@satvikbhojan.ahm"

  // Data source mode: "manual" (current) or "graph_api" (future backend proxy)
  source: "manual",
  apiEndpoint: "", // Future backend proxy URL ONLY (never expose access tokens in frontend JS)

  // Automatically sorts by publishedAt (newest first) and displays up to maxVisible cards
  maxVisible: 5,

  // Set true to hide draft entries whose reelUrl is still empty ("")
  showOnlyWithUrl: false,

  // Latest weekly Reels — add new entries anywhere; newest 5 display automatically
  reels: [
    {
      id: "reel-thali-prep",
      title: "Fresh Gujarati Thali Packing",
      thumbnail: "images/hero/hero-thali.jpg",
      reelUrl: "", // Add official https://www.instagram.com/reel/... URL when published
      caption: "Ghar jevu garam Gujarati thali — fresh rotli, seasonal sabzi, dal, kadhi, rice & chaas packed neatly for Ahmedabad lunch hours.",
      publishedAt: "2026-12-28"
    },
    {
      id: "reel-methi-thepla",
      title: "Soft Methi Thepla Combo",
      thumbnail: "images/menu/thepla-combo.jpg",
      reelUrl: "",
      caption: "Fresh methi leaves, chakki wheat flour and homely spices rolled soft on the tawa — served with curd & tangy pickle.",
      publishedAt: "2026-12-25"
    },
    {
      id: "reel-gujarati-snacks",
      title: "Evening Farsan & Dhokla",
      thumbnail: "images/menu/gujarati-snacks.jpg",
      reelUrl: "",
      caption: "Spongy khaman dhokla, smooth khandvi swirls and crispy snacks prepared fresh in small evening batches.",
      publishedAt: "2026-12-22"
    },
    {
      id: "reel-kitchen-tour",
      title: "Inside Our Clean Kitchen",
      thumbnail: "images/kitchen/kitchen-interior.jpg",
      reelUrl: "",
      caption: "A quick peek inside our spotless pure-veg kitchen setup before the morning lunch prep begins.",
      publishedAt: "2026-12-19"
    },
    {
      id: "reel-bajra-bhakri",
      title: "Crispy Bajra Bhakri & Garlic Chutney",
      thumbnail: "images/menu/bhakri-combo.jpg",
      reelUrl: "",
      caption: "Traditional Kathiyawadi-style crisp bajra bhakri roasted fresh to order — wholesome comfort in every bite.",
      publishedAt: "2026-12-16"
    }
  ]
};

(function () {
  "use strict";

  const ALLOWED_IG_HOSTS = new Set(["instagram.com", "www.instagram.com"]);

  // Inject EN / GU / HI translations cleanly into TRANSLATIONS
  if (typeof TRANSLATIONS !== "undefined") {
    const IG_I18N = {
      en: {
        eyebrow: "Latest On Instagram",
        title: "Fresh From Our Kitchen",
        subtitle: "Homemade Gujarati goodness, straight from our kitchen to your feed.",
        followBtn: "Follow Us on Instagram",
        seeMoreBtn: "See More on Instagram",
        watchLabel: "Watch Reel",
        previewLabel: "Preview",
        upcomingNote: "Official Instagram Reel links will be connected here once our profile goes live.",
        modalUpcomingTitle: "Reel Coming Soon on Instagram",
        modalUpcomingDesc: "We are preparing to link our official Satvik Bhojan Instagram Reels here. No fake links are shown — check back soon or order fresh meals on WhatsApp.",
        openIgBtn: "Open on Instagram",
        closeBtn: "Close",
        profileSoonToast: "Our official Satvik Bhojan Instagram profile URL will be added soon.",
        swipeHint: "Swipe to explore all 5 latest Reels",
        publishedPrefix: "Posted"
      },
      gu: {
        eyebrow: "ઇન્સ્ટાગ્રામ પર તાજું",
        title: "અમારા રસોડામાંથી સીધું તમારા સુધી",
        subtitle: "ઘર જેવો ગુજરાતી સ્વાદ, સીધો અમારા રસોડામાંથી તમારા ફીડ સુધી.",
        followBtn: "ઇન્સ્ટાગ્રામ પર ફોલો કરો",
        seeMoreBtn: "ઇન્સ્ટાગ્રામ પર વધુ જુઓ",
        watchLabel: "રીલ જુઓ",
        previewLabel: "પ્રીવ્યૂ",
        upcomingNote: "અમારું ઓફિશિયલ ઇન્સ્ટાગ્રામ પ્રોફાઇલ લાઇવ થતા જ અહીં સીધી રીલ લિંક્સ ઉમેરાશે.",
        modalUpcomingTitle: "રીલ ટૂંક સમયમાં ઇન્સ્ટાગ્રામ પર",
        modalUpcomingDesc: "અહીં અમારી ઓફિશિયલ સાત્વિક ભોજન ઇન્સ્ટાગ્રામ રીલ્સ જોડાવાની છે. કોઈ ખોટી લિંક મૂકવામાં આવી નથી — ત્યાં સુધી WhatsApp પર તાજું ભોજન ઓર્ડર કરો.",
        openIgBtn: "ઇન્સ્ટાગ્રામ પર ખોલો",
        closeBtn: "બંધ કરો",
        profileSoonToast: "અમારી ઓફિશિયલ સાત્વિક ભોજન ઇન્સ્ટાગ્રામ લિંક ટૂંક સમયમાં ઉમેરાશે.",
        swipeHint: "તાજી 5 રીલ્સ જોવા સ્વાઇપ કરો",
        publishedPrefix: "તારીખ"
      },
      hi: {
        eyebrow: "इंस्टाग्राम पर ताज़ा",
        title: "हमारी रसोई से सीधे आपके लिए",
        subtitle: "घर जैसा गुजराती स्वाद, सीधे हमारी रसोई से आपकी फीड तक।",
        followBtn: "इंस्टाग्राम पर फॉलो करें",
        seeMoreBtn: "इंस्टाग्राम पर और देखें",
        watchLabel: "रील देखें",
        previewLabel: "प्रीव्यू",
        upcomingNote: "हमारी आधिकारिक इंस्टाग्राम प्रोफाइल लाइव होते ही यहाँ सीधी रील लिंक जोड़ी जाएंगी।",
        modalUpcomingTitle: "रील जल्द इंस्टाग्राम पर",
        modalUpcomingDesc: "यहाँ हमारी आधिकारिक सात्विक भोजन इंस्टाग्राम रील्स जोड़ी जाएंगी। कोई नकली लिंक नहीं दी गई है — तब तक WhatsApp पर ताज़ा भोजन ऑर्डर करें।",
        openIgBtn: "इंस्टाग्राम पर खोलें",
        closeBtn: "बंद करें",
        profileSoonToast: "हमारी आधिकारिक सात्विक भोजन इंस्टाग्राम प्रोफाइल लिंक जल्द जोड़ी जाएगी।",
        swipeHint: "ताज़ा 5 रील्स देखने के लिए स्वाइप करें",
        publishedPrefix: "दिनांक"
      }
    };

    ["en", "gu", "hi"].forEach((code) => {
      if (TRANSLATIONS[code]) {
        TRANSLATIONS[code].igReels = IG_I18N[code];
      }
    });
  }

  function esc(val) {
    if (typeof SatvikSecurity !== "undefined") return SatvikSecurity.escapeHtml(val);
    return String(val || "").replace(/[&<>"'`]/g, "");
  }

  function isSafeInstagramUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return false;
    if (typeof SatvikSecurity !== "undefined") {
      return SatvikSecurity.isSafeHttpUrl(rawUrl, ALLOWED_IG_HOSTS);
    }
    try {
      const parsed = new URL(rawUrl);
      return parsed.protocol === "https:" && ALLOWED_IG_HOSTS.has(parsed.hostname.toLowerCase());
    } catch {
      return false;
    }
  }

  function isSafeThumb(rawPath) {
    if (!rawPath || typeof rawPath !== "string") return false;
    if (typeof SatvikSecurity !== "undefined") {
      return (
        SatvikSecurity.isSafeLocalMediaPath(rawPath, "images/") ||
        SatvikSecurity.isSafeHttpUrl(rawPath)
      );
    }
    return rawPath.startsWith("images/") && !rawPath.includes("..");
  }

  function t(key, fallback) {
    return typeof I18N !== "undefined" ? I18N.t(`igReels.${key}`) : fallback;
  }

  function getOfficialProfileUrl() {
    const candidate =
      (INSTAGRAM_REELS_CONFIG.profileUrl || "").trim() ||
      (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.social ? (SITE_CONFIG.social.instagram || "").trim() : "");
    return isSafeInstagramUrl(candidate) ? candidate : "";
  }

  function formatDate(iso) {
    if (!iso) return "";
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) return "";
    const lang = typeof I18N !== "undefined" ? I18N.lang : "en";
    const locale = lang === "gu" ? "gu-IN" : lang === "hi" ? "hi-IN" : "en-IN";
    try {
      return parsed.toLocaleDateString(locale, { day: "numeric", month: "short" });
    } catch {
      return iso;
    }
  }

  function getLatestReels(rawList) {
    const list = Array.isArray(rawList) ? rawList : [];
    return list
      .filter((r) => {
        if (!r || !r.id || !isSafeThumb(r.thumbnail)) return false;
        if (INSTAGRAM_REELS_CONFIG.showOnlyWithUrl && !isSafeInstagramUrl(r.reelUrl)) return false;
        return true;
      })
      .slice()
      .sort((a, b) => {
        const ta = new Date(a.publishedAt || 0).getTime() || 0;
        const tb = new Date(b.publishedAt || 0).getTime() || 0;
        return tb - ta;
      })
      .slice(0, Math.max(1, Number(INSTAGRAM_REELS_CONFIG.maxVisible) || 5));
  }

  const InstagramReels = {
    currentReels: [],

    init() {
      const mount = document.getElementById("instagramReelsGrid");
      if (!mount) return;

      this.injectModal();
      this.currentReels = getLatestReels(INSTAGRAM_REELS_CONFIG.reels);
      this.render();
      this.bindProfileButtons();

      // Future-ready backend proxy adapter (NO access tokens in frontend JS)
      if (
        INSTAGRAM_REELS_CONFIG.source === "graph_api" &&
        INSTAGRAM_REELS_CONFIG.apiEndpoint &&
        typeof SatvikSecurity !== "undefined" &&
        SatvikSecurity.isSafeHttpUrl(INSTAGRAM_REELS_CONFIG.apiEndpoint)
      ) {
        this.fetchFromProxy(INSTAGRAM_REELS_CONFIG.apiEndpoint);
      }

      if (typeof I18N !== "undefined") {
        I18N.onChange(() => {
          this.render();
          this.bindProfileButtons();
        });
      }
    },

    async fetchFromProxy(endpointUrl) {
      try {
        const res = await fetch(endpointUrl, { method: "GET", credentials: "omit" });
        if (!res.ok) return;
        const data = await res.json();
        const items = Array.isArray(data) ? data : data && Array.isArray(data.reels) ? data.reels : [];
        const safeItems = getLatestReels(items);
        if (safeItems.length > 0) {
          this.currentReels = safeItems;
          this.render();
        }
      } catch {
        // Keep manual configured reels cleanly if proxy is unavailable
      }
    },

    bindProfileButtons() {
      const profileUrl = getOfficialProfileUrl();
      document.querySelectorAll("[data-ig-profile-btn]").forEach((btn) => {
        if (profileUrl) {
          btn.setAttribute("href", profileUrl);
          btn.setAttribute("target", "_blank");
          btn.setAttribute("rel", "noopener noreferrer");
          btn.onclick = null;
        } else {
          btn.setAttribute("href", "#instagram-reels");
          btn.removeAttribute("target");
          btn.removeAttribute("rel");
          btn.onclick = (e) => {
            e.preventDefault();
            const msg = t("profileSoonToast", "Our official Satvik Bhojan Instagram profile URL will be added soon.");
            if (typeof window.showToast === "function") {
              window.showToast(msg);
            }
          };
        }
      });

      const handleEl = document.getElementById("igHandleLabel");
      if (handleEl) {
        const handle = INSTAGRAM_REELS_CONFIG.handleDisplay.trim();
        handleEl.textContent = handle;
        handleEl.classList.toggle("d-none", !handle);
      }

      const noteEl = document.getElementById("igStatusNote");
      if (noteEl) {
        const hasAnyLiveUrl = this.currentReels.some((r) => isSafeInstagramUrl(r.reelUrl));
        noteEl.classList.toggle("d-none", Boolean(profileUrl && hasAnyLiveUrl));
      }
    },

    render() {
      const grid = document.getElementById("instagramReelsGrid");
      if (!grid) return;

      const reels = this.currentReels;
      if (!reels.length) {
        const section = document.getElementById("instagram-reels");
        if (section) section.classList.add("d-none");
        return;
      }

      const watchLbl = esc(t("watchLabel", "Watch Reel"));
      const previewLbl = esc(t("previewLabel", "Preview"));

      grid.innerHTML = reels
        .map((reel, idx) => {
          const safeTitle = esc(reel.title || "Satvik Bhojan Kitchen");
          const safeThumb = esc(reel.thumbnail);
          const dateText = esc(formatDate(reel.publishedAt));
          const hasLiveUrl = isSafeInstagramUrl(reel.reelUrl);
          const actionAria = hasLiveUrl ? `${watchLbl}: ${safeTitle}` : `${previewLbl}: ${safeTitle}`;

          if (hasLiveUrl) {
            return `
              <a class="ig-reel-card" href="${esc(reel.reelUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${actionAria}">
                <img src="${safeThumb}" alt="${safeTitle}" loading="lazy" onerror="this.closest('.ig-reel-card').classList.add('d-none')">
                <div class="ig-reel-scrim"></div>
                <span class="ig-reel-badge" aria-hidden="true"><i class="bi bi-instagram"></i></span>
                <span class="ig-reel-play" aria-hidden="true"><i class="bi bi-play-fill"></i></span>
                <div class="ig-reel-meta">
                  ${dateText ? `<span class="ig-reel-date">${dateText}</span>` : ""}
                  <h3 class="ig-reel-title">${safeTitle}</h3>
                </div>
              </a>
            `;
          }

          return `
            <button type="button" class="ig-reel-card" onclick="InstagramReels.openPreview(${idx})" aria-label="${actionAria}">
              <img src="${safeThumb}" alt="${safeTitle}" loading="lazy" onerror="this.closest('.ig-reel-card').classList.add('d-none')">
              <div class="ig-reel-scrim"></div>
              <span class="ig-reel-badge" aria-hidden="true"><i class="bi bi-instagram"></i></span>
              <span class="ig-reel-play" aria-hidden="true"><i class="bi bi-play-fill"></i></span>
              <div class="ig-reel-meta">
                ${dateText ? `<span class="ig-reel-date">${dateText}</span>` : ""}
                <h3 class="ig-reel-title">${safeTitle}</h3>
              </div>
            </button>
          `;
        })
        .join("");
    },

    injectModal() {
      if (document.getElementById("igReelPreviewModal")) return;
      document.body.insertAdjacentHTML(
        "beforeend",
        `
          <div class="modal fade" id="igReelPreviewModal" tabindex="-1" aria-labelledby="igReelModalTitle" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
              <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
                <div class="ig-modal-media">
                  <img id="igModalImg" src="" alt="">
                  <button type="button" class="btn-close position-absolute top-0 end-0 m-3 bg-white p-2 rounded-circle shadow-sm" data-bs-dismiss="modal" aria-label="Close"></button>
                  <span class="ig-reel-badge" aria-hidden="true"><i class="bi bi-instagram"></i></span>
                </div>
                <div class="modal-body p-4">
                  <div class="small fw-semibold text-pink mb-1" id="igModalDate"></div>
                  <h5 class="font-display mb-2" id="igReelModalTitle"></h5>
                  <p class="small text-muted mb-3" id="igModalCaption"></p>
                  <div class="p-3 rounded-3 bg-light-band border small text-muted mb-3" id="igModalUpcomingBox" style="border-color: var(--sb-yellow-border) !important;">
                    <strong class="d-block text-dark mb-1" id="igModalUpcomingTitle"></strong>
                    <span id="igModalUpcomingDesc"></span>
                  </div>
                  <div class="d-flex flex-wrap gap-2 justify-content-between">
                    <a href="#" class="btn btn-pink flex-grow-1 d-none" id="igModalOpenBtn" target="_blank" rel="noopener noreferrer">
                      <i class="bi bi-instagram"></i> <span id="igModalOpenText"></span>
                    </a>
                    <button type="button" class="btn btn-outline-leaf" data-bs-dismiss="modal" id="igModalCloseBtn"></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `
      );
    },

    openPreview(idx) {
      const reel = this.currentReels[idx];
      if (!reel) return;

      const img = document.getElementById("igModalImg");
      img.src = reel.thumbnail;
      img.alt = reel.title || "Satvik Bhojan Kitchen Reel";

      document.getElementById("igReelModalTitle").textContent = reel.title || "";
      document.getElementById("igModalCaption").textContent = reel.caption || "";

      const dateEl = document.getElementById("igModalDate");
      const formatted = formatDate(reel.publishedAt);
      dateEl.textContent = formatted ? `${t("publishedPrefix", "Posted")} ${formatted}` : "";

      const liveUrl = isSafeInstagramUrl(reel.reelUrl) ? reel.reelUrl : "";
      const openBtn = document.getElementById("igModalOpenBtn");
      const upcomingBox = document.getElementById("igModalUpcomingBox");

      document.getElementById("igModalOpenText").textContent = t("openIgBtn", "Open on Instagram");
      document.getElementById("igModalCloseBtn").textContent = t("closeBtn", "Close");
      document.getElementById("igModalUpcomingTitle").textContent = t("modalUpcomingTitle", "Reel Coming Soon on Instagram");
      document.getElementById("igModalUpcomingDesc").textContent = t("modalUpcomingDesc", "Official Instagram Reel links will be added soon.");

      if (liveUrl) {
        openBtn.setAttribute("href", liveUrl);
        openBtn.classList.remove("d-none");
        upcomingBox.classList.add("d-none");
      } else {
        openBtn.setAttribute("href", "#");
        openBtn.classList.add("d-none");
        upcomingBox.classList.remove("d-none");
      }

      bootstrap.Modal.getOrCreateInstance(document.getElementById("igReelPreviewModal")).show();
    }
  };

  window.InstagramReels = InstagramReels;

  document.addEventListener("DOMContentLoaded", () => {
    InstagramReels.init();
  });
})();
