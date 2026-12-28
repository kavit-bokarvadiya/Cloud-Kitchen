/**
 * ============================================================
 * SATVIK BHOJAN — Kitchen Videos & Photo Gallery Data + UI
 * ============================================================
 * Manage ALL behind-the-scenes videos and kitchen photos here
 * without editing HTML files.
 *
 * SUPPORTED VIDEO TYPES (Future-ready):
 *   - "mp4"       : Local compressed H.264 MP4 file or direct CDN URL
 *   - "youtube"   : Future YouTube embed URL (https://www.youtube.com/embed/ID)
 *   - "instagram" : Future Instagram Reel embed permalink
 *
 * PERFORMANCE:
 *   - Videos are NEVER downloaded on initial page load.
 *   - Only the lightweight lazy-loaded poster thumbnail renders first.
 *   - The video player src is attached strictly when the visitor clicks Play.
 */

const KITCHEN_GALLERY_DATA = {
  featuredVideoId: "kitchen-tour-main",

  categories: [
    { id: "all", icon: "bi-grid-fill", label: { en: "All Videos", gu: "બધા વિડિયો", hi: "सभी वीडियो" } },
    { id: "tour", icon: "bi-camera-video-fill", label: { en: "Our Kitchen Tour", gu: "અમારા રસોડાની ટૂર", hi: "हमारी रसोई का टूर" } },
    { id: "prep", icon: "bi-knife", label: { en: "Food Preparation", gu: "ભોજનની તૈયારી", hi: "भोजन की तैयारी" } },
    { id: "hygiene", icon: "bi-shield-check", label: { en: "Hygiene & Cleanliness", gu: "સ્વચ્છતા અને સફાઈ", hi: "स्वच्छता और सफाई" } },
    { id: "fresh", icon: "bi-fire", label: { en: "Freshly Prepared Food", gu: "તાજું બનાવેલું ભોજન", hi: "ताज़ा तैयार भोजन" } },
    { id: "bts", icon: "bi-people-fill", label: { en: "Behind the Scenes", gu: "પડદા પાછળ", hi: "पर्दे के पीछे" } }
  ],

  /**
   * Centralized Video List
   * Replace `videoUrl` with your real compressed H.264 MP4 path
   * (e.g. "videos/kitchen-tour.mp4") once your kitchen shoot is ready.
   * Keep "" while shooting so visitors see a polite coming-soon placeholder
   * instead of a broken black video player.
   */
  videos: [
    {
      id: "kitchen-tour-main",
      category: "tour",
      featured: true,
      duration: "01:45",
      videoType: "mp4",
      videoUrl: "", // Replace with "videos/kitchen-tour.mp4" or CDN MP4 URL
      thumbnail: "images/kitchen/kitchen-interior.jpg",
      title: {
        en: "Complete Cloud Kitchen Walkthrough",
        gu: "અમારા ક્લાઉડ કિચનની સંપૂર્ણ મુલાકાત",
        hi: "हमारे क्लाउड किचन का पूरा टूर"
      },
      description: {
        en: "Step inside our bright, pure-veg Ahmedabad kitchen to see our cooking setup, spotless counters, spice storage and daily workflow.",
        gu: "અમારા અમદાવાદના શુદ્ધ શાકાહારી રસોડામાં જુઓ અમારું સેટઅપ, સ્વચ્છ કાઉન્ટર, મસાલા સ્ટોરેજ અને રોજિંદું કામ.",
        hi: "हमारे अहमदाबाद के शुद्ध शाकाहारी किचन में देखें हमारा सेटअप, साफ काउंटर, मसाला स्टोरेज और रोज़ का काम।"
      }
    },
    {
      id: "prep-thepla-bhakri",
      category: "prep",
      featured: false,
      duration: "01:15",
      videoType: "mp4",
      videoUrl: "", // Replace with "videos/thepla-bhakri-prep.mp4"
      thumbnail: "images/menu/thepla-combo.jpg",
      title: {
        en: "Fresh Methi Thepla & Bhakri Preparation",
        gu: "તાજા મેથી થેપલા અને ભાખરી બનાવવાની રીત",
        hi: "ताज़ा मेथी थेपला और भाखरी की तैयारी"
      },
      description: {
        en: "Watch how we knead soft whole-wheat dough with fresh fenugreek leaves and roast crisp bajra & wheat bhakris to order.",
        gu: "તાજી મેથી સાથે નરમ લોટ બાંધવાથી લઈને ક્રિસ્પી બાજરી અને ઘઉંની ભાખરી શેકવાની ઘર જેવી પ્રક્રિયા જુઓ.",
        hi: "ताज़ी मेथी के साथ नरम आटा गूंथने से लेकर कुरकुरी बाजरा व गेहूं भाखरी सेंकने तक की घर जैसी प्रक्रिया।"
      }
    },
    {
      id: "hygiene-clean-surfaces",
      category: "hygiene",
      featured: false,
      duration: "01:05",
      videoType: "mp4",
      videoUrl: "", // Replace with "videos/hygiene-cleaning.mp4"
      thumbnail: "images/kitchen/kitchen-interior.jpg",
      title: {
        en: "Daily Sanitization & Hygiene Practices",
        gu: "દૈનિક સફાઈ અને સ્વચ્છતાના નિયમો",
        hi: "दैनिक सैनिटाइज़ेशन और स्वच्छता नियम"
      },
      description: {
        en: "Before every lunch and dinner batch, all prep surfaces, steel vessels and utensils are thoroughly sanitized with filtered water.",
        gu: "દરેક લંચ અને ડિનર બેચ પહેલાં બધા કાઉન્ટર, સ્ટીલ વાસણો અને સાધનોને ફિલ્ટર પાણીથી સારી રીતે સાફ કરાય છે.",
        hi: "हर लंच और डिनर बैच से पहले सभी काउंटर, स्टील के बर्तन और उपकरण साफ किए जाते हैं।"
      }
    },
    {
      id: "fresh-thali-packing",
      category: "fresh",
      featured: false,
      duration: "01:20",
      videoType: "mp4",
      videoUrl: "", // Replace with "videos/daily-lunch-packing.mp4"
      thumbnail: "images/hero/hero-thali.jpg",
      title: {
        en: "Daily Lunch Thali Cooking & Packing",
        gu: "દૈનિક લંચ થાળી રસોઈ અને પેકિંગ",
        hi: "दैनिक लंच थाली कुकिंग और पैकिंग"
      },
      description: {
        en: "From boiling fragrant Gujarati dal and steaming khaman dhokla to spill-proof dabba sealing right before dispatch.",
        gu: "સુગંધિત ગુજરાતી દાળ અને પોચા ખમણ ઢોકળા બનાવવાથી લઈને ડિસ્પેચ પહેલાં લીક-પ્રૂફ ટિફિન પેકિંગ સુધી.",
        hi: "खुशबूदार गुजराती दाल और नरम खमण ढोकला बनाने से लेकर डिस्पैच से पहले लीक-प्रूफ पैकिंग तक।"
      }
    },
    {
      id: "prep-veg-dough",
      category: "prep",
      featured: false,
      duration: "00:55",
      videoType: "mp4",
      videoUrl: "", // Replace with "videos/fresh-veg-cutting.mp4"
      thumbnail: "images/kitchen/fresh-ingredients.jpg",
      title: {
        en: "Morning Vegetable Cutting & Dough Prep",
        gu: "સવારની તાજી શાકભાજી કટિંગ અને લોટની તૈયારી",
        hi: "सुबह की ताज़ी सब्ज़ी कटिंग और आटे की तैयारी"
      },
      description: {
        en: "Same-day vegetables washed thoroughly in RO water and fresh chakki wheat dough kneaded cleanly for soft rotlis.",
        gu: "એ જ દિવસની તાજી શાકભાજી RO પાણીથી ધોઈને અને નરમ રોટલી માટે તાજો ચક્કી ઘઉંનો લોટ બાંધીને તૈયારી.",
        hi: "उसी दिन की ताज़ी सब्ज़ियाँ RO पानी से धोकर नरम रोटी के लिए ताज़ा चक्की आटा गूंथते हुए।"
      }
    },
    {
      id: "fresh-snacks-batch",
      category: "fresh",
      featured: false,
      duration: "01:30",
      videoType: "mp4",
      videoUrl: "", // Replace with "videos/snacks-preparation.mp4"
      thumbnail: "images/menu/gujarati-snacks.jpg",
      title: {
        en: "Fresh Gujarati Snacks & Special Thali",
        gu: "તાજા ગુજરાતી નાસ્તા અને સ્પેશિયલ થાળી",
        hi: "ताज़ा गुजराती स्नैक्स और स्पेशल थाली"
      },
      description: {
        en: "Evening small-batch preparation of soft dhokla, khandvi swirls, crispy farsan and festive special thali plating.",
        gu: "સાંજે નાના બેચમાં તાજા ઢોકળા, ખાંડવી, ફરસાણ અને સ્પેશિયલ થાળીની તૈયારી.",
        hi: "शाम के छोटे बैच में ताज़ा ढोकला, खांडवी, फरसाण और स्पेशल थाली की प्लेटिंग।"
      }
    },
    {
      id: "hygiene-storage",
      category: "hygiene",
      featured: false,
      duration: "00:50",
      videoType: "mp4",
      videoUrl: "", // Replace with "videos/storage-staff-hygiene.mp4"
      thumbnail: "images/kitchen/kitchen-interior.jpg",
      title: {
        en: "Ingredient Storage & Staff Hygiene",
        gu: "સામગ્રી સ્ટોરેજ અને સ્ટાફ સ્વચ્છતા",
        hi: "सामग्री स्टोरेज और स्टाफ स्वच्छता"
      },
      description: {
        en: "Airtight spice & grain containers, labelled dry storage and clean aprons, hairnets and handwashing discipline.",
        gu: "એરટાઇટ મસાલા-અનાજના ડબ્બા, વ્યવસ્થિત સ્ટોરેજ અને સ્વચ્છ એપ્રન, હેરનેટ તથા હાથ ધોવાની આદત.",
        hi: "एयरटाइट मसाला व अनाज के डिब्बे, साफ स्टोरेज और स्वच्छ एप्रन, हेयरनेट व हाथ धोने का अनुशासन।"
      }
    },
    {
      id: "bts-team-dispatch",
      category: "bts",
      featured: false,
      duration: "01:10",
      videoType: "mp4",
      videoUrl: "", // Replace with "videos/behind-the-scenes-team.mp4"
      thumbnail: "images/menu/bhakri-combo.jpg",
      title: {
        en: "Behind the Scenes: Peak Lunch Rush",
        gu: "પડદા પાછળ: બપોરના લંચ સમયની વ્યસ્તતા",
        hi: "पर्दे के पीछे: दोपहर के लंच का समय"
      },
      description: {
        en: "See how our kitchen team coordinates orders calmly, double-checks Jain instructions and packs every meal warm on time.",
        gu: "જુઓ અમારી ટીમ શાંતિથી ઓર્ડર કેવી રીતે તૈયાર કરે છે, જૈન સૂચનાઓ ચેક કરે છે અને દરેક ટિફિન સમયસર ગરમ પેક કરે છે.",
        hi: "देखें हमारी टीम कैसे शांत भाव से ऑर्डर तैयार करती है, जैन निर्देश जांचती है और हर टिफिन समय पर पैक करती है।"
      }
    }
  ],

  /**
   * Kitchen Photo Gallery (Supports Lightbox + Prev/Next navigation)
   * Swap thumbnails/full images with your real kitchen photos anytime.
   */
  photos: [
    {
      id: "photo-interior",
      src: "images/kitchen/kitchen-interior.jpg",
      tag: { en: "Kitchen Interior", gu: "રસોડાનું વાતાવરણ", hi: "किचन इंटीरियर" },
      caption: {
        en: "Sunlit, spotless cloud kitchen counter arranged for daily Gujarati tiffin packing.",
        gu: "દૈનિક ગુજરાતી ટિફિન પેકિંગ માટે તૈયાર સ્વચ્છ અને અજવાળાવાળું રસોડું.",
        hi: "दैनिक गुजराती टिफिन पैकिंग के लिए तैयार स्वच्छ और रोशनीदार किचन।"
      }
    },
    {
      id: "photo-fresh-ingredients",
      src: "images/kitchen/fresh-ingredients.jpg",
      tag: { en: "Fresh Ingredients", gu: "તાજી સામગ્રી", hi: "ताज़ी सामग्री" },
      caption: {
        en: "Morning-sourced bhindi, methi, dudhi, tomatoes, coriander and whole spices washed in RO water.",
        gu: "RO પાણીથી ધોયેલી સવારની તાજી ભીંડી, મેથી, દૂધી, ટામેટાં, કોથમીર અને આખા મસાલા.",
        hi: "RO पानी से धुली सुबह की ताज़ी भिंडी, मेथी, लौकी, टमाटर, धनिया और साबुत मसाले।"
      }
    },
    {
      id: "photo-thali",
      src: "images/hero/hero-thali.jpg",
      tag: { en: "Fresh Preparation", gu: "તાજી તૈયારી", hi: "ताज़ी तैयारी" },
      caption: {
        en: "Homestyle Gujarati thali plated fresh with rotli, dal, kadhi, seasonal sabzi, dhokla and chaas.",
        gu: "રોટલી, દાળ, કઢી, મોસમી શાક, ઢોકળા અને છાશ સાથે તાજી ઘર જેવી ગુજરાતી થાળી.",
        hi: "रोटी, दाल, कढ़ी, मौसमी सब्ज़ी, ढोकला और छाछ के साथ ताज़ी घर जैसी गुजराती थाली।"
      }
    },
    {
      id: "photo-thepla",
      src: "images/menu/thepla-combo.jpg",
      tag: { en: "Thepla & Chai", gu: "થેપલા અને ચા", hi: "थेपला और चाय" },
      caption: {
        en: "Soft golden methi theplas freshly cooked and paired with thick curd, pickle and masala chai.",
        gu: "તાજા નરમ મેથી થેપલા સાથે ઘાટું દહીં, અથાણું અને ગરમાગરમ મસાલા ચા.",
        hi: "ताज़ा नरम मेथी थेपले के साथ गाढ़ा दही, अचार और गरमागरम मसाला चाय।"
      }
    },
    {
      id: "photo-special",
      src: "images/menu/special-thali.jpg",
      tag: { en: "Special Thali", gu: "સ્પેશિયલ થાળી", hi: "स्पेशल थाली" },
      caption: {
        en: "Festive & corporate special Gujarati platter prepared hygienically in small daily batches.",
        gu: "નાના દૈનિક બેચમાં સ્વચ્છતાથી તૈયાર કરેલી સ્પેશિયલ અને કોર્પોરેટ ગુજરાતી થાળી.",
        hi: "छोटे दैनिक बैच में स्वच्छता से तैयार स्पेशल और कॉर्पोरेट गुजराती थाली।"
      }
    },
    {
      id: "photo-regular",
      src: "images/menu/gujarati-snacks.jpg",
      tag: { en: "Fresh Farsan", gu: "તાજું ફરસાણ", hi: "ताज़ा फरसाण" },
      caption: {
        en: "Steamed khaman dhokla, khandvi swirls and crispy handvo plated fresh with green chutney.",
        gu: "લીલી ચટણી સાથે તાજા બાફેલા ખમણ ઢોકળા, ખાંડવી અને ક્રિસ્પી હાંડવો.",
        hi: "हरी चटनी के साथ ताज़ा खमण ढोकला, खांडवी और कुरकुरा हांडवो।"
      }
    },
    {
      id: "photo-bhakri",
      src: "images/menu/bhakri-combo.jpg",
      tag: { en: "Millet Bhakri", gu: "બાજરી ભાખરી", hi: "बाजरा भाखरी" },
      caption: {
        en: "Hand-patted bajra bhakri served hot with seasonal sabzi, curd, jaggery and garlic chutney.",
        gu: "મોસમી શાક, દહીં, ગોળ અને લસણ ચટણી સાથે ગરમાગરમ બાજરી ભાખરી.",
        hi: "मौसमी सब्ज़ी, दही, गुड़ और लहसुन चटनी के साथ गर्म बाजरा भाखरी।"
      }
    },
    {
      id: "photo-tiffin-gear",
      src: "images/hero/daily-fresh.jpg",
      tag: { en: "Stainless Equipment", gu: "સ્ટીલના વાસણો", hi: "स्टील के बर्तन" },
      caption: {
        en: "Clean stainless-steel dabbas, covered vessels and organized fresh herb prep zone.",
        gu: "સ્વચ્છ સ્ટેનલેસ-સ્ટીલ ટિફિન ડબ્બા, ઢાંકેલા વાસણો અને તાજી કોથમીર-લીમડાની તૈયારી.",
        hi: "साफ स्टेनलेस-स्टील टिफिन डिब्बे, ढके बर्तन और ताज़ी धनिया-कड़ी पत्ता तैयारी।"
      }
    }
  ]
};

/**
 * Kitchen Gallery UI Controller (Vanilla JS)
 */
const KitchenGallery = {
  activeCategory: "all",
  showAllVideos: false,
  initialVisibleCount: 4,
  activeLightboxIndex: 0,

  init() {
    if (
      !document.getElementById("kitchen-experience") &&
      !document.getElementById("featuredVideoCard") &&
      !document.getElementById("kitchenVideoGrid") &&
      !document.getElementById("kitchenPhotoGrid")
    ) {
      return;
    }

    this.injectModals();
    this.renderAll();

    if (typeof I18N !== "undefined") {
      I18N.onChange(() => {
        this.renderAll();
      });
    }
  },

  lang() {
    return typeof I18N !== "undefined" ? I18N.lang : "en";
  },

  t(key, fallback) {
    return typeof I18N !== "undefined" ? I18N.t(key) : fallback;
  },

  getCategoryLabel(catId) {
    const found = KITCHEN_GALLERY_DATA.categories.find((c) => c.id === catId);
    if (!found) return "";
    return found.label[this.lang()] || found.label.en;
  },

  renderAll() {
    this.renderFeaturedVideo();
    this.renderFilterPills();
    this.renderVideoGrid();
    this.renderPhotoGallery();
  },

  renderFeaturedVideo() {
    const slot = document.getElementById("featuredVideoCard");
    if (!slot) return;

    const l = this.lang();
    const video =
      KITCHEN_GALLERY_DATA.videos.find((v) => v.id === KITCHEN_GALLERY_DATA.featuredVideoId) ||
      KITCHEN_GALLERY_DATA.videos[0];
    if (!video) return;

    const title = video.title[l] || video.title.en;
    const desc = video.description[l] || video.description.en;
    const catLabel = this.getCategoryLabel(video.category);
    const playLabel = this.t("kitchenSection.playVideo", "Play Video");

    slot.innerHTML = `
      <div class="featured-video-frame" role="button" tabindex="0"
           aria-label="${playLabel}: ${title}"
           onclick="KitchenGallery.openVideoModal('${video.id}')"
           onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();KitchenGallery.openVideoModal('${video.id}');}">
        <img src="${video.thumbnail}" alt="${title}" loading="lazy" class="featured-video-poster">
        <div class="video-overlay-scrim"></div>
        <div class="video-top-badges">
          <span class="video-cat-pill"><i class="bi bi-camera-video-fill me-1"></i>${catLabel}</span>
          <span class="video-duration-pill"><i class="bi bi-clock me-1"></i>${video.duration}</span>
        </div>
        <button type="button" class="video-play-btn video-play-lg" aria-label="${playLabel}">
          <i class="bi bi-play-fill"></i>
        </button>
        <div class="featured-video-caption">
          <span class="badge rounded-pill bg-warning text-dark fw-semibold mb-2 px-3 py-1">
            <i class="bi bi-star-fill me-1"></i>${this.t("kitchenSection.featuredBadge", "Featured Tour")}
          </span>
          <h3 class="h3 font-display text-white mb-1">${title}</h3>
          <p class="mb-0 small text-white-50" style="max-width: 620px;">${desc}</p>
        </div>
      </div>
    `;
  },

  renderFilterPills() {
    const container = document.getElementById("kitchenVideoFilters");
    if (!container) return;

    const l = this.lang();
    container.innerHTML = KITCHEN_GALLERY_DATA.categories
      .map(
        (cat) => `
          <button type="button"
                  class="filter-pill ${this.activeCategory === cat.id ? "active" : ""}"
                  data-kitchen-cat="${cat.id}">
            <i class="bi ${cat.icon}"></i>
            <span>${cat.label[l] || cat.label.en}</span>
          </button>
        `
      )
      .join("");

    container.querySelectorAll("[data-kitchen-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.activeCategory = btn.getAttribute("data-kitchen-cat");
        this.showAllVideos = false;
        container.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.renderVideoGrid();
      });
    });
  },

  renderVideoGrid() {
    const grid = document.getElementById("kitchenVideoGrid");
    const toggleWrap = document.getElementById("kitchenViewAllWrap");
    const toggleBtn = document.getElementById("kitchenViewAllBtn");
    if (!grid) return;

    const l = this.lang();
    const filtered = KITCHEN_GALLERY_DATA.videos.filter((v) =>
      this.activeCategory === "all" ? true : v.category === this.activeCategory
    );

    const visible = this.showAllVideos ? filtered : filtered.slice(0, this.initialVisibleCount);
    const playLabel = this.t("kitchenSection.playVideo", "Play Video");

    grid.innerHTML = visible
      .map((v) => {
        const title = v.title[l] || v.title.en;
        const desc = v.description[l] || v.description.en;
        const catLabel = this.getCategoryLabel(v.category);

        return `
          <div class="col-sm-6 col-lg-3 reveal in-view">
            <article class="kitchen-video-card h-100"
                     role="button" tabindex="0"
                     aria-label="${playLabel}: ${title}"
                     onclick="KitchenGallery.openVideoModal('${v.id}')"
                     onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();KitchenGallery.openVideoModal('${v.id}');}">
              <div class="kitchen-video-thumb">
                <img src="${v.thumbnail}" alt="${title}" loading="lazy">
                <div class="video-overlay-scrim"></div>
                <span class="video-duration-mini">${v.duration}</span>
                <span class="video-play-btn video-play-sm" aria-hidden="true">
                  <i class="bi bi-play-fill"></i>
                </span>
              </div>
              <div class="kitchen-video-body">
                <span class="menu-cat-label">${catLabel}</span>
                <h4 class="h6 font-display mb-1">${title}</h4>
                <p class="small text-muted mb-0">${desc}</p>
              </div>
            </article>
          </div>
        `;
      })
      .join("");

    if (toggleWrap && toggleBtn) {
      if (filtered.length > this.initialVisibleCount) {
        toggleWrap.classList.remove("d-none");
        toggleBtn.innerHTML = this.showAllVideos
          ? `<i class="bi bi-chevron-up"></i> ${this.t("kitchenSection.showFewer", "Show Fewer Videos")}`
          : `<i class="bi bi-collection-play-fill"></i> ${this.t("kitchenSection.viewAllVideos", "View All Videos")} (${filtered.length})`;
      } else {
        toggleWrap.classList.add("d-none");
      }
    }
  },

  toggleShowAll() {
    this.showAllVideos = !this.showAllVideos;
    this.renderVideoGrid();
  },

  renderPhotoGallery() {
    const grid = document.getElementById("kitchenPhotoGrid");
    if (!grid) return;

    const l = this.lang();
    grid.innerHTML = KITCHEN_GALLERY_DATA.photos
      .map((photo, idx) => {
        const tag = photo.tag[l] || photo.tag.en;
        const caption = photo.caption[l] || photo.caption.en;
        return `
          <div class="col-6 col-md-4 reveal in-view">
            <figure class="kitchen-photo-card mb-0"
                    role="button" tabindex="0"
                    aria-label="${tag}: ${caption}"
                    onclick="KitchenGallery.openLightbox(${idx})"
                    onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();KitchenGallery.openLightbox(${idx});}">
              <img src="${photo.src}" alt="${caption}" loading="lazy">
              <figcaption class="kitchen-photo-overlay">
                <span class="badge rounded-pill bg-light text-dark fw-semibold mb-1">${tag}</span>
                <span class="small text-white d-none d-sm-block lh-sm">${caption}</span>
                <i class="bi bi-arrows-fullscreen kitchen-zoom-icon" aria-hidden="true"></i>
              </figcaption>
            </figure>
          </div>
        `;
      })
      .join("");
  },

  injectModals() {
    if (!document.getElementById("kitchenVideoModal")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
          <div class="modal fade" id="kitchenVideoModal" tabindex="-1" aria-labelledby="kitchenVideoModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
              <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
                <div class="modal-header bg-leaf-dark text-white border-0 py-3">
                  <div>
                    <span class="badge rounded-pill bg-warning text-dark small mb-1" id="kvModalCategory"></span>
                    <h5 class="modal-title font-display text-white mb-0" id="kitchenVideoModalLabel"></h5>
                  </div>
                  <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-0 bg-dark">
                  <div class="ratio ratio-16x9" id="kvPlayerStage"></div>
                </div>
                <div class="modal-footer bg-white justify-content-between align-items-center py-3">
                  <p class="small text-muted mb-0 flex-grow-1 pe-3" id="kvModalDesc"></p>
                  <button type="button" class="btn btn-outline-leaf btn-sm flex-shrink-0" data-bs-dismiss="modal">
                    <span data-i18n="kitchenSection.closeBtn">Close</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="modal fade" id="kitchenLightboxModal" tabindex="-1" aria-labelledby="kitchenLightboxLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered">
              <div class="modal-content border-0 rounded-4 overflow-hidden bg-dark shadow-lg">
                <div class="modal-header border-0 py-2 px-3" style="background: rgba(41,41,41,0.92);">
                  <div>
                    <span class="badge rounded-pill bg-warning text-dark me-2" id="lbPhotoTag"></span>
                    <span class="small text-white-50" id="lbCounter"></span>
                  </div>
                  <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-0 position-relative text-center bg-dark">
                  <img id="lbPhotoImg" src="" alt="" class="img-fluid lightbox-img">
                  <button type="button" class="lightbox-nav lightbox-prev" onclick="KitchenGallery.stepLightbox(-1)" aria-label="Previous photo">
                    <i class="bi bi-chevron-left"></i>
                  </button>
                  <button type="button" class="lightbox-nav lightbox-next" onclick="KitchenGallery.stepLightbox(1)" aria-label="Next photo">
                    <i class="bi bi-chevron-right"></i>
                  </button>
                </div>
                <div class="modal-footer border-0 justify-content-center py-3" style="background: rgba(41,41,41,0.92);">
                  <p class="small text-white mb-0 text-center" id="kitchenLightboxLabel"></p>
                </div>
              </div>
            </div>
          </div>
        `
      );

      // Stop playback & free video memory when modal closes
      const videoModalEl = document.getElementById("kitchenVideoModal");
      videoModalEl.addEventListener("hidden.bs.modal", () => {
        const stage = document.getElementById("kvPlayerStage");
        if (stage) stage.innerHTML = "";
      });

      // Keyboard navigation for photo lightbox
      document.addEventListener("keydown", (e) => {
        const lbEl = document.getElementById("kitchenLightboxModal");
        if (!lbEl || !lbEl.classList.contains("show")) return;
        if (e.key === "ArrowLeft") this.stepLightbox(-1);
        if (e.key === "ArrowRight") this.stepLightbox(1);
      });
    }
  },

  /**
   * Opens video modal & attaches player ONLY on click (zero initial payload).
   */
  openVideoModal(videoId) {
    const video = KITCHEN_GALLERY_DATA.videos.find((v) => v.id === videoId);
    if (!video) return;

    const l = this.lang();
    document.getElementById("kvModalCategory").textContent = this.getCategoryLabel(video.category);
    document.getElementById("kitchenVideoModalLabel").textContent = video.title[l] || video.title.en;
    document.getElementById("kvModalDesc").textContent = video.description[l] || video.description.en;

    const stage = document.getElementById("kvPlayerStage");
    const esc = typeof SatvikSecurity !== "undefined" ? SatvikSecurity.escapeHtml : (s) => String(s || "");
    const safeTitle = esc(video.title[l] || video.title.en);
    const safeThumb = esc(video.thumbnail);
    const isSafeEmbed = video.videoUrl && video.videoType === "youtube" &&
      typeof SatvikSecurity !== "undefined" && SatvikSecurity.isSafeEmbedVideoUrl(video.videoUrl);
    const isSafeMp4 = video.videoUrl && video.videoType === "mp4" &&
      typeof SatvikSecurity !== "undefined" &&
      (SatvikSecurity.isSafeLocalMediaPath(video.videoUrl, "videos/") || SatvikSecurity.isSafeHttpUrl(video.videoUrl));

    if (isSafeEmbed) {
      stage.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = `${video.videoUrl}?autoplay=1`;
      iframe.title = video.title[l] || video.title.en;
      iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture");
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      stage.appendChild(iframe);
    } else if (isSafeMp4) {
      stage.innerHTML = `
        <video controls autoplay playsinline preload="metadata" poster="${safeThumb}" class="w-100 h-100 bg-dark">
          <source src="${esc(video.videoUrl)}" type="video/mp4">
        </video>
      `;
    } else {
      // Honest placeholder until real kitchen shoot MP4 is uploaded
      stage.innerHTML = `
        <div class="position-relative w-100 h-100 d-flex align-items-center justify-content-center overflow-hidden">
          <img src="${safeThumb}" alt="${safeTitle}" class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover" style="opacity: 0.32;">
          <div class="position-relative text-center text-white p-4" style="max-width: 500px; z-index: 2;">
            <div class="mb-3" style="font-size: 2.6rem; color: var(--mustard-500);">
              <i class="bi bi-camera-reels-fill"></i>
            </div>
            <h6 class="font-display fs-5 text-white mb-2">${esc(this.t("kitchenSection.placeholderTitle", "Real Kitchen Video Coming Soon"))}</h6>
            <p class="small text-white-50 mb-3">${esc(this.t("kitchenSection.placeholderDesc", "We only share real kitchen footage — no stock videos. Upload your compressed MP4 and paste its URL in js/kitchen-gallery.js to enable instant playback."))}</p>
            <span class="badge rounded-pill text-bg-light text-dark px-3 py-2 small">
              <i class="bi bi-file-earmark-play me-1"></i> ${esc(this.t("kitchenSection.placeholderFormat", "Supports MP4 (H.264) • YouTube • Reels"))}
            </span>
          </div>
        </div>
      `;
    }

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("kitchenVideoModal"));
    modal.show();
  },

  openLightbox(index) {
    this.activeLightboxIndex = index;
    this.updateLightboxUI();
    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("kitchenLightboxModal"));
    modal.show();
  },

  stepLightbox(delta) {
    const total = KITCHEN_GALLERY_DATA.photos.length;
    this.activeLightboxIndex = (this.activeLightboxIndex + delta + total) % total;
    this.updateLightboxUI();
  },

  updateLightboxUI() {
    const l = this.lang();
    const total = KITCHEN_GALLERY_DATA.photos.length;
    const photo = KITCHEN_GALLERY_DATA.photos[this.activeLightboxIndex];
    if (!photo) return;

    document.getElementById("lbPhotoImg").src = photo.src;
    document.getElementById("lbPhotoImg").alt = photo.caption[l] || photo.caption.en;
    document.getElementById("lbPhotoTag").textContent = photo.tag[l] || photo.tag.en;
    document.getElementById("lbCounter").textContent = `${this.activeLightboxIndex + 1} / ${total}`;
    document.getElementById("kitchenLightboxLabel").textContent = photo.caption[l] || photo.caption.en;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  KitchenGallery.init();
});
