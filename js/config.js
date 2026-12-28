/**
 * ============================================================
 * SATVIK BHOJAN — Centralized Website Configuration & Data
 * ============================================================
 * Edit this single file to update:
 *   - Brand name, tagline & contact details
 *   - WhatsApp business number (used for ALL ordering & enquiries)
 *   - FSSAI license placeholder details
 *   - Delivery radius, fees & minimum order rules
 *   - Food delivery platform listing links (Zomato, Swiggy, etc.)
 *   - Full menu items, prices, descriptions & image paths
 *   - Tiffin subscription plans & customer testimonials
 *
 * NOTE: Keep URLs empty ("") or "#" until your official listing
 * is live so users are never sent to fake pages.
 */

const SITE_CONFIG = {
  brand: {
    name: "Satvik Bhojan",
    gujaratiTag: "શુદ્ધ ઘર જેવું ગુજરાતી ભોજન",
    tagline: "Ghar Jevu Gujarati Bhojan, Fresh Every Day!",
    city: "Ahmedabad, Gujarat",
    established: "2024",
    logoPath: "images/brand/logo-primary.svg",
    logoHorizontal: "images/brand/logo-horizontal.svg",
    logoHorizontalLight: "images/brand/logo-horizontal-light.svg",
    logoCompact: "images/brand/logo-compact.svg",
    logoMark: "images/brand/logo-mark.svg",
    description:
      "Healthy, hygienic, homemade-style Gujarati meals, daily tiffin services and traditional snacks freshly prepared in Ahmedabad."
  },

  contact: {
    // International format without '+' or spaces — used for https://wa.me/ links
    whatsappNumber: "918128400804",
    whatsappDisplay: "+91 8128400804",
    phoneDisplay: "+91 8128400804",
    phoneTel: "+918128400804",
    email: "orders@satvikbhojan.example",
    addressLine1: "Your Kitchen Address, Navrangpura / Satellite Area",
    addressLine2: "Ahmedabad, Gujarat – 380009 (Placeholder)",
    hours: "Mon – Sun: Lunch 11:00 AM – 2:30 PM | Dinner 6:30 PM – 9:30 PM",
    snacksHours: "Snacks & Combos: 10:00 AM – 8:30 PM",
    // Replace with your real Google Maps embed URL from Share -> Embed a map
    googleMapsEmbedUrl: "",
    googleMapsShareUrl: "https://maps.google.com/?q=Ahmedabad,Gujarat",
    // Replace with your real Google Business Reviews URL once live (keep "" until verified)
    googleReviewsUrl: ""
  },

  social: {
    instagram: "", // e.g. "https://instagram.com/yourhandle"
    facebook: "",  // e.g. "https://facebook.com/yourpage"
    youtube: ""
  },

  /**
   * FSSAI Registration / License Placeholder
   * IMPORTANT: Do NOT enter a fake number or claim certification
   * before your official FSSAI registration is approved.
   */
  fssai: {
    isVerified: false, // Change to true ONLY after receiving your official license
    statusLabel: "Registration In Progress — Placeholder",
    licenseNumber: "FSSAI No.: [To Be Updated Once Issued]",
    registeredName: "Satvik Bhojan Cloud Kitchen (Placeholder)",
    note:
      "Our official FSSAI registration number will be displayed here immediately upon approval. Until then, we strictly follow FSSAI-aligned home-kitchen hygiene and food safety standards."
  },

  /**
   * Delivery & Pickup Configuration
   * Initial version uses manual location verification via WhatsApp.
   */
  delivery: {
    serviceableRadiusKm: 6, // Update to your actual radius in km
    minOrderAmount: 149,    // INR
    freeDeliveryAbove: 499, // INR
    baseDeliveryFee: 25,    // INR (within initial 3 km)
    extraPerKmNote: "Exact delivery charges depend on distance from our Ahmedabad kitchen.",
    pickupAvailable: true,
    pickupNote: "Self-pickup available from our kitchen by prior WhatsApp confirmation.",
    areasExample: ["Navrangpura", "Satellite", "Prahlad Nagar", "Vastrapur", "Paldi", "Bodakdev", "C.G. Road"],
    disclaimer:
      "Delivery availability and charges are confirmed manually on WhatsApp based on your exact pin/location. We only deliver within our serviceable area to guarantee hot, fresh meals."
  },

  /**
   * Food Delivery Platforms Integration
   * Set `listed: true` and provide your official `url` ONLY after
   * the kitchen is live on that platform.
   */
  platforms: [
    {
      id: "zomato",
      name: "Zomato",
      tagline: "Quick delivery across Ahmedabad",
      color: "#E23744",
      softBg: "#FDF1F2",
      listed: false,
      url: "", // Add official Zomato listing URL when live
      statusText: "Coming Soon"
    },
    {
      id: "swiggy",
      name: "Swiggy",
      tagline: "Fresh meals at your doorstep",
      color: "#FC8019",
      softBg: "#FFF6EE",
      listed: false,
      url: "", // Add official Swiggy listing URL when live
      statusText: "Coming Soon"
    },
    {
      id: "magicpin",
      name: "Magicpin",
      tagline: "Great deals on daily combos",
      color: "#6C2BD9",
      softBg: "#F5F0FD",
      listed: false,
      url: "", // Add official Magicpin listing URL when live
      statusText: "Coming Soon"
    },
    {
      id: "ondc",
      name: "ONDC",
      tagline: "Open Network Digital Commerce",
      color: "#0074B7",
      softBg: "#EDF6FC",
      listed: false,
      url: "", // Add official ONDC seller/buyer app link when live
      statusText: "Coming Soon"
    },
    {
      id: "whatsapp",
      name: "Direct WhatsApp",
      tagline: "Zero commission • Freshest pricing",
      color: "#25D366",
      softBg: "#EDFCF3",
      listed: true,
      url: "DIRECT_WHATSAPP",
      statusText: "Order Now"
    }
  ],

  /**
   * Future Scalability Flags (Not active in initial frontend version)
   * Toggle these when integrating backend APIs & Razorpay checkout.
   */
  features: {
    whatsappOrderingEnabled: true,
    onlinePaymentEnabled: false, // Future: Razorpay / UPI gateway
    customerAccountsEnabled: false, // Future: Login & order history
    liveMenuApiUrl: null // Future: Replace local MENU_ITEMS with REST API
  },

  /**
   * Homepage Category Showcase Cards (7 Core Categories)
   */
  homeCategories: [
    {
      id: "gujarati-thali",
      title: "Gujarati Thali",
      subtitle: "Traditional full-course thalis",
      image: "images/menu/special-thali.jpg",
      link: "menu.html?cat=tiffin-lunch&search=Thali",
      badge: "Signature"
    },
    {
      id: "lunch-tiffin",
      title: "Lunch Tiffin",
      subtitle: "Fresh midday office & home dabba",
      image: "images/hero/daily-fresh.jpg",
      link: "menu.html?cat=tiffin-lunch",
      badge: "Daily Fresh"
    },
    {
      id: "dinner-tiffin",
      title: "Dinner Tiffin",
      subtitle: "Light, warm evening meals",
      image: "images/menu/regular-thali.jpg",
      link: "menu.html?cat=tiffin-dinner",
      badge: "Homestyle"
    },
    {
      id: "thepla-combos",
      title: "Thepla & Combos",
      subtitle: "Soft methi & masala theplas",
      image: "images/menu/thepla-combo.jpg",
      link: "menu.html?cat=thepla",
      badge: "All-Day"
    },
    {
      id: "bhakri-combos",
      title: "Bhakri & Combos",
      subtitle: "Bajra, jowar & wheat classics",
      image: "images/menu/bhakri-combo.jpg",
      link: "menu.html?cat=bhakri",
      badge: "Healthy Millet"
    },
    {
      id: "gujarati-snacks",
      title: "Gujarati Snacks",
      subtitle: "Dhokla, khandvi, handvo & more",
      image: "images/menu/gujarati-snacks.jpg",
      link: "menu.html?cat=snacks",
      badge: "Farsan"
    },
    {
      id: "maggi-combos",
      title: "Maggi & Combos",
      subtitle: "Hot masala comfort bowls",
      image: "images/menu/masala-maggi.jpg",
      link: "menu.html?cat=maggi",
      badge: "Evening Fav"
    }
  ],

  /**
   * Interactive Special Combos Builder Data
   * Each combo references real items from menuItems so prices stay centralized.
   */
  specialCombos: [
    {
      id: "combo-thepla",
      image: "images/menu/thepla-combo.jpg",
      discountPercent: 0,
      badgeKey: "combos.badges.bestseller",
      name: { en: "Thepla Combo", gu: "થેપલા કોમ્બો", hi: "थेपला कॉम्बो" },
      desc: {
        en: "Customize soft Gujarati theplas with fresh curd, tangy pickle or comforting masala chai.",
        gu: "તાજા દહીં, અથાણા અથવા ગરમ મસાલા ચા સાથે નરમ ગુજરાતી થેપલા કસ્ટમાઇઝ કરો.",
        hi: "ताज़े दही, अचार या गर्म मसाला चाय के साथ नरम गुजराती थेपला कस्टमाइज़ करें।"
      },
      items: [
        { id: "thepla-methi", defaultQty: 1 },
        { id: "thepla-curd-combo", defaultQty: 1 },
        { id: "thepla-chai-combo", defaultQty: 0 },
        { id: "thepla-pickle-combo", defaultQty: 0 }
      ]
    },
    {
      id: "combo-bhakri",
      image: "images/menu/bhakri-combo.jpg",
      discountPercent: 0,
      badgeKey: "combos.badges.healthy",
      name: { en: "Bhakri Combo", gu: "ભાખરી કોમ્બો", hi: "भाखरी कॉम्बो" },
      desc: {
        en: "Wholesome millet & wheat bhakris paired with warm seasonal sabzi or thick homemade curd.",
        gu: "ગરમાગરમ મોસમી શાક અથવા ઘરના તાજા દહીં સાથે બાજરી, જુવાર અને ઘઉંની ભાખરી.",
        hi: "गर्मागर्म मौसमी सब्ज़ी या ताज़े दही के साथ बाजरा, ज्वार और गेहूं भाखरी।"
      },
      items: [
        { id: "bhakri-sabzi-combo", defaultQty: 1 },
        { id: "bhakri-curd-combo", defaultQty: 0 },
        { id: "bhakri-bajra", defaultQty: 1 },
        { id: "bhakri-jowar", defaultQty: 0 }
      ]
    },
    {
      id: "combo-breakfast",
      image: "images/menu/breakfast-combo.jpg",
      discountPercent: 0,
      badgeKey: "combos.badges.morning",
      name: { en: "Gujarati Breakfast Combo", gu: "ગુજરાતી બ્રેકફાસ્ટ કોમ્બો", hi: "गुजराती ब्रेकफास्ट कॉम्बो" },
      desc: {
        en: "Start your morning with fluffy khaman dhokla, soft methi thepla chai combo & classic farsan.",
        gu: "પોચા ખમણ ઢોકળા, મેથી થેપલા-ચા અને પરંપરાગત નાસ્તા સાથે સવારની સ્વાદિષ્ટ શરૂઆત.",
        hi: "नरम खमण ढोकला, मेथी थेपला-चाय और पारंपरिक स्नैक्स के साथ सुबह की स्वादिष्ट शुरुआत।"
      },
      items: [
        { id: "snack-dhokla", defaultQty: 1 },
        { id: "thepla-chai-combo", defaultQty: 1 },
        { id: "snack-khandvi", defaultQty: 0 },
        { id: "snack-khakhra", defaultQty: 0 }
      ]
    },
    {
      id: "combo-lunch",
      image: "images/menu/special-thali.jpg",
      discountPercent: 0,
      badgeKey: "combos.badges.popular",
      name: { en: "Lunch Special Combo", gu: "લંચ સ્પેશિયલ કોમ્બો", hi: "लंच स्पेशल कॉम्बो" },
      desc: {
        en: "Build your complete midday meal with thalis, steamed farsan and light homestyle sides.",
        gu: "સ્પેશિયલ થાળી, તાજા ફરસાણ અને ઘર જેવી વાનગીઓ સાથે તમારું બપોરનું ભોજન બનાવો.",
        hi: "स्पेशल थाली, ताज़ा फरसाण और घर जैसे व्यंजनों के साथ अपना दोपहर का भोजन बनाएं।"
      },
      items: [
        { id: "lunch-special-thali", defaultQty: 1 },
        { id: "snack-dhokla", defaultQty: 1 },
        { id: "lunch-regular-thali", defaultQty: 0 },
        { id: "snack-muthiya", defaultQty: 0 }
      ]
    },
    {
      id: "combo-family",
      image: "images/hero/hero-thali.jpg",
      discountPercent: 0,
      badgeKey: "combos.badges.family",
      name: { en: "Family Food Combo", gu: "ફેમિલી ફૂડ કોમ્બો", hi: "फैमिली फूड कॉम्बो" },
      desc: {
        en: "Easy mix-and-match Gujarati feast for family lunches, weekend dinners or small gatherings.",
        gu: "પરિવારના લંચ, વીકએન્ડ ડિનર કે નાના પ્રસંગો માટે મનપસંદ ગુજરાતી થાળી અને નાસ્તા.",
        hi: "परिवार के लंच, वीकेंड डिनर या छोटे आयोजन के लिए पसंदीदा गुजराती थाली और स्नैक्स।"
      },
      items: [
        { id: "lunch-regular-thali", defaultQty: 2 },
        { id: "dinner-special-thali", defaultQty: 1 },
        { id: "snack-dhokla", defaultQty: 1 },
        { id: "snack-handvo", defaultQty: 1 }
      ]
    }
  ],

  /**
   * Menu Filter Categories
   */
  menuCategories: [
    { id: "all", label: "All Items", icon: "bi-grid-fill" },
    { id: "tiffin-lunch", label: "Gujarati Tiffin – Lunch", icon: "bi-sun-fill" },
    { id: "tiffin-dinner", label: "Gujarati Tiffin – Dinner", icon: "bi-moon-stars-fill" },
    { id: "thepla", label: "Thepla & Combos", icon: "bi-disc-fill" },
    { id: "bhakri", label: "Bhakri & Combos", icon: "bi-circle-half" },
    { id: "maggi", label: "Maggi & Combos", icon: "bi-cup-hot-fill" },
    { id: "snacks", label: "Gujarati Snacks", icon: "bi-stars" }
  ],

  /**
   * Centralized Menu Items (Easy to edit, add, or remove items)
   * Prices are indicative starter prices in INR — update as needed.
   */
  menuItems: [
    // ---------- 1. GUJARATI TIFFIN – LUNCH ----------
    {
      id: "lunch-regular-thali",
      category: "tiffin-lunch",
      name: "Regular Gujarati Thali (Lunch)",
      description: "4 soft wheat rotlis, 1 seasonal sabzi, Gujarati dal, steamed rice, fresh salad & pickle.",
      price: 110,
      image: "images/menu/regular-thali.jpg",
      veg: true,
      bestSeller: true,
      tags: ["Daily Fresh", "Light & Healthy"]
    },
    {
      id: "lunch-special-thali",
      category: "tiffin-lunch",
      name: "Special Gujarati Thali (Lunch)",
      description: "5 ghee rotlis, 2 sabzis (seasonal + kathol/paneer), dal, kadhi, jeera rice, farsan, sweet, salad & chaas.",
      price: 165,
      image: "images/menu/special-thali.jpg",
      veg: true,
      bestSeller: true,
      tags: ["Bestseller", "Complete Meal"]
    },
    {
      id: "lunch-daily-tiffin",
      category: "tiffin-lunch",
      name: "Daily Lunch Tiffin",
      description: "Balanced office-ready lunch dabba with fresh rotlis, home-style sabzi, dal-rice, salad & spiced buttermilk.",
      price: 100,
      image: "images/hero/daily-fresh.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Office Friendly", "No Excess Oil"]
    },
    {
      id: "lunch-monthly-sub",
      category: "tiffin-lunch",
      name: "Monthly Lunch Subscription",
      description: "26 freshly cooked Gujarati lunch tiffins with rotating weekly menu. Pause/skip anytime with prior notice.",
      price: 2450,
      unit: "/month",
      image: "images/hero/hero-thali.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Value Plan", "Free Menu Rotation"]
    },

    // ---------- 2. GUJARATI TIFFIN – DINNER ----------
    {
      id: "dinner-regular-thali",
      category: "tiffin-dinner",
      name: "Regular Gujarati Thali (Dinner)",
      description: "4 light phulkas, dry seasonal sabzi, comforting khichdi or dal-rice, kadhi, kachumber salad & pickle.",
      price: 110,
      image: "images/menu/regular-thali.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Easy to Digest", "Freshly Made"]
    },
    {
      id: "dinner-special-thali",
      category: "tiffin-dinner",
      name: "Special Gujarati Thali (Dinner)",
      description: "5 soft rotlis, 2 flavourful sabzis, masala khichdi, kadhi, roasted papad, homemade sweet & fresh salad.",
      price: 165,
      image: "images/menu/special-thali.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Family Favourite", "Homemade"]
    },
    {
      id: "dinner-daily-tiffin",
      category: "tiffin-dinner",
      name: "Daily Dinner Tiffin",
      description: "Warm, comforting evening dabba prepared fresh daily with low-oil homestyle tadka and balanced nutrition.",
      price: 100,
      image: "images/hero/daily-fresh.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Dinner Dabba", "Low Oil"]
    },
    {
      id: "dinner-monthly-sub",
      category: "tiffin-dinner",
      name: "Monthly Dinner Subscription",
      description: "26 fresh dinner tiffins delivered warm each evening across serviceable Ahmedabad areas.",
      price: 2450,
      unit: "/month",
      image: "images/hero/hero-thali.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Best Value", "Monthly Plan"]
    },

    // ---------- 3. THEPLA & COMBOS ----------
    {
      id: "thepla-plain",
      category: "thepla",
      name: "Plain Thepla (4 Pcs)",
      description: "Soft whole-wheat Gujarati theplas lightly brushed with pure oil, ideal for light meals or travel.",
      price: 70,
      image: "images/menu/thepla-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Light", "Travel Friendly"]
    },
    {
      id: "thepla-methi",
      category: "thepla",
      name: "Methi Thepla (4 Pcs)",
      description: "Our signature soft fenugreek-leaf theplas seasoned with fresh turmeric, sesame & mild Gujarati spices.",
      price: 85,
      image: "images/menu/thepla-combo.jpg",
      veg: true,
      bestSeller: true,
      tags: ["Bestseller", "Fresh Methi"]
    },
    {
      id: "thepla-masala",
      category: "thepla",
      name: "Masala Thepla (4 Pcs)",
      description: "Spiced whole-wheat theplas blended with ginger, green chili, ajwain and coriander for bold homestyle flavour.",
      price: 85,
      image: "images/menu/thepla-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Flavourful", "Homemade"]
    },
    {
      id: "thepla-curd-combo",
      category: "thepla",
      name: "Thepla + Curd Combo",
      description: "4 fresh methi or masala theplas served with cool thick homemade curd and green chili pickle.",
      price: 110,
      image: "images/menu/thepla-combo.jpg",
      veg: true,
      bestSeller: true,
      tags: ["Combo", "Cooling"]
    },
    {
      id: "thepla-pickle-combo",
      category: "thepla",
      name: "Thepla + Pickle Combo",
      description: "4 warm Gujarati theplas paired with tangy homemade mango athana / sweet chunda pickle.",
      price: 99,
      image: "images/menu/thepla-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Classic Pair", "Tangy"]
    },
    {
      id: "thepla-chai-combo",
      category: "thepla",
      name: "Thepla + Chai Combo",
      description: "3 soft methi theplas served alongside a comforting cup of aromatic ginger-elaichi masala chai.",
      price: 105,
      image: "images/menu/thepla-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Morning Fav", "Breakfast"]
    },

    // ---------- 4. BHAKRI & COMBOS ----------
    {
      id: "bhakri-bajra",
      category: "bhakri",
      name: "Bajra Bhakri (2 Pcs)",
      description: "Hand-patted rustic pearl millet bhakris roasted crisp on a clay/iron tawa with optional desi ghee.",
      price: 80,
      image: "images/menu/bhakri-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Gluten-Free", "Millet"]
    },
    {
      id: "bhakri-jowar",
      category: "bhakri",
      name: "Jowar Bhakri (2 Pcs)",
      description: "Nutritious, easy-to-digest sorghum millet bhakris prepared fresh without any wheat flour or preservatives.",
      price: 85,
      image: "images/menu/bhakri-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["High Fibre", "Millet"]
    },
    {
      id: "bhakri-wheat",
      category: "bhakri",
      name: "Wheat Bhakri (2 Pcs)",
      description: "Crisp golden whole-wheat Gujarati bhakris roasted slowly for that authentic biscuit-like homemade crunch.",
      price: 70,
      image: "images/menu/bhakri-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Crispy", "Classic"]
    },
    {
      id: "bhakri-sabzi-combo",
      category: "bhakri",
      name: "Bhakri + Sabzi Combo",
      description: "Choice of 2 Bajra, Jowar or Wheat bhakris served with warm seasonal sabzi, onion, jaggery & green chili.",
      price: 129,
      image: "images/menu/bhakri-combo.jpg",
      veg: true,
      bestSeller: true,
      tags: ["Bestseller", "Wholesome"]
    },
    {
      id: "bhakri-curd-combo",
      category: "bhakri",
      name: "Bhakri + Curd Combo",
      description: "2 freshly roasted bhakris served with thick fresh curd, homemade dry garlic chutney & jaggery.",
      price: 115,
      image: "images/menu/bhakri-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Light Dinner", "Healthy"]
    },

    // ---------- 5. MAGGI & COMBOS ----------
    {
      id: "maggi-regular",
      category: "maggi",
      name: "Regular Maggi",
      description: "Hot classic homestyle Maggi cooked clean with fresh coriander and light butter.",
      price: 55,
      image: "images/menu/masala-maggi.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Quick Bite", "Hot"]
    },
    {
      id: "maggi-masala",
      category: "maggi",
      name: "Masala Maggi",
      description: "Comforting double-flavour masala Maggi tossed with aromatic tadka spices and fresh green herbs.",
      price: 69,
      image: "images/menu/masala-maggi.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Spicy Mild", "Evening Fav"]
    },
    {
      id: "maggi-veg",
      category: "maggi",
      name: "Vegetable Maggi",
      description: "Loaded with sweet corn, crunchy carrots, green peas, capsicum & fresh tomatoes cooked in light seasoning.",
      price: 85,
      image: "images/menu/masala-maggi.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Veggie Loaded", "Fresh"]
    },
    {
      id: "maggi-cheese",
      category: "maggi",
      name: "Cheese Maggi",
      description: "Creamy, comforting vegetable masala Maggi topped generously with melted processed cheese & oregano.",
      price: 105,
      image: "images/menu/masala-maggi.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Kids Fav", "Cheesy"]
    },
    {
      id: "maggi-beverage-combo",
      category: "maggi",
      name: "Maggi + Beverage Combo",
      description: "Vegetable or Masala Maggi paired with your choice of masala chai, spiced chaas or fresh lemon cooler.",
      price: 120,
      image: "images/menu/masala-maggi.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Combo", "Refreshing"]
    },

    // ---------- 6. GUJARATI SNACKS ----------
    {
      id: "snack-dhokla",
      category: "snacks",
      name: "Khaman Dhokla (250g)",
      description: "Steamed, fluffy golden besan dhokla tempered with mustard seeds, curry leaves, coconut & green chutney.",
      price: 80,
      image: "images/menu/gujarati-snacks.jpg",
      veg: true,
      bestSeller: true,
      tags: ["Steamed", "Bestseller"]
    },
    {
      id: "snack-khandvi",
      category: "snacks",
      name: "Khandvi (200g)",
      description: "Delicate melt-in-mouth rolled gram-flour swirls garnished with sesame, fresh coconut & cilantro.",
      price: 95,
      image: "images/menu/gujarati-snacks.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Low Oil", "Traditional"]
    },
    {
      id: "snack-handvo",
      category: "snacks",
      name: "Gujarati Handvo (2 Slices)",
      description: "Savory lentil-and-rice baked cake studded with bottle gourd & crispy sesame crust, served with green chutney.",
      price: 99,
      image: "images/menu/gujarati-snacks.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Baked", "Protein Rich"]
    },
    {
      id: "snack-muthiya",
      category: "snacks",
      name: "Dudhi Muthiya (250g)",
      description: "Healthy steamed whole-wheat & bottle gourd dumplings lightly tempered with mustard seeds & sesame.",
      price: 85,
      image: "images/menu/gujarati-snacks.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Healthy", "Steamed"]
    },
    {
      id: "snack-fafda",
      category: "snacks",
      name: "Fresh Fafda (150g)",
      description: "Crisp Sunday-style besan fafda served with tangy raw papaya sambharo, warm kadhi chutney & fried chili.",
      price: 90,
      image: "images/menu/breakfast-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Weekend Special", "Crispy"]
    },
    {
      id: "snack-khakhra",
      category: "snacks",
      name: "Handmade Khakhra Pack (200g)",
      description: "Thin, crisp roasted whole-wheat Methi & Masala khakhra sealed fresh for guilt-free tea-time snacking.",
      price: 95,
      image: "images/menu/breakfast-combo.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Zero Fry", "Long Shelf Life"]
    },
    {
      id: "snack-seasonal",
      category: "snacks",
      name: "Seasonal Gujarati Special (Undhiyu / Farsan)",
      description: "Rotating seasonal favourites such as winter Undhiyu, Lilva Kachori or festive farsan. Confirm today's special on WhatsApp!",
      price: 160,
      image: "images/hero/hero-thali.jpg",
      veg: true,
      bestSeller: false,
      tags: ["Seasonal", "Limited Batch"]
    }
  ],

  /**
   * Tiffin Subscription Plans (Editable pricing placeholders)
   * Includes: Daily Lunch, Daily Dinner, Lunch + Dinner, 7-Day, 15-Day & 30-Day Plans
   */
  subscriptionPlans: [
    {
      id: "daily-lunch",
      name: "Daily Lunch",
      badge: "Trial Friendly",
      price: "₹100",
      period: "/ meal",
      mealsCount: 1,
      deliverySlot: "12:00 PM – 2:00 PM",
      highlight: false,
      summary: "Fresh home-style lunch dabba delivered between 12:00 PM – 2:00 PM.",
      features: [
        "4 Soft wheat rotlis + 1 Seasonal sabzi",
        "Gujarati dal & steamed rice",
        "Fresh salad & spiced chaas",
        "No commitment — order as needed"
      ]
    },
    {
      id: "daily-dinner",
      name: "Daily Dinner",
      badge: "Light & Warm",
      price: "₹100",
      period: "/ meal",
      mealsCount: 1,
      deliverySlot: "7:00 PM – 9:00 PM",
      highlight: false,
      summary: "Easy-to-digest homemade dinner delivered between 7:00 PM – 9:00 PM.",
      features: [
        "4 Light phulkas + 1 Dry sabzi",
        "Comforting khichdi / dal-rice & kadhi",
        "Low-oil fresh tempering",
        "Flexible same-day WhatsApp booking"
      ]
    },
    {
      id: "lunch-dinner",
      name: "Lunch + Dinner",
      badge: "Most Popular",
      price: "₹190",
      period: "/ day",
      mealsCount: 2,
      deliverySlot: "Lunch & Dinner Slots",
      highlight: true,
      summary: "Complete two-meal daily Gujarati nutrition for working professionals & students.",
      features: [
        "Both fresh Lunch & Dinner dabbas",
        "Different sabzi every meal",
        "Balanced protein, grains & fibre",
        "Save ₹10 daily vs single orders"
      ]
    },
    {
      id: "plan-7day",
      name: "7-Day Plan",
      badge: "Weekly Trial",
      price: "₹665",
      period: "/ 7 meals",
      mealsCount: 7,
      deliverySlot: "Lunch OR Dinner Slot",
      highlight: false,
      summary: "Ideal 7-meal plan to experience our rotating menu before a longer commitment.",
      features: [
        "7 Fresh Lunch OR Dinner tiffins",
        "Rotating seasonal sabzi menu",
        "Easy pause with 1-day prior notice",
        "Priority WhatsApp coordination"
      ]
    },
    {
      id: "plan-15day",
      name: "15-Day Plan",
      badge: "Bi-Weekly Value",
      price: "₹1,400",
      period: "/ 15 meals",
      mealsCount: 15,
      deliverySlot: "Lunch OR Dinner Slot",
      highlight: false,
      summary: "Flexible half-month Gujarati tiffin plan suited for busy workweeks.",
      features: [
        "15 Fresh Lunch OR Dinner tiffins",
        "Weekly menu shared on WhatsApp",
        "Carry-forward up to 2 skipped meals",
        "Jain & low-spice options available"
      ]
    },
    {
      id: "plan-30day",
      name: "30-Day Plan",
      badge: "Best Value",
      price: "₹2,750",
      period: "/ 30 meals",
      mealsCount: 30,
      deliverySlot: "Lunch OR Dinner Slot",
      highlight: false,
      summary: "Complete 30-meal monthly Gujarati tiffin plan with homemade consistency.",
      features: [
        "30 Fresh Lunch OR Dinner meals",
        "Weekly menu shared every Sunday",
        "Carry-forward up to 5 skipped meals",
        "Jain & low-spice options available"
      ]
    }
  ],

  /**
   * Today's Menu & Live Availability Configuration
   * Update status ("available" | "limited" | "sold_out") easily here each day.
   */
  todaysMenu: {
    lunchSpecialId: "lunch-special-thali",
    dinnerSpecialId: "dinner-regular-thali",
    snacksSpecialId: "snack-dhokla",
    seasonalSpecialId: "snack-seasonal"
  },

  /**
   * Food Customization Options (Displayed in customization modal)
   * Prices in INR — update any time.
   */
  customizationOptions: {
    spiceLevels: [
      { id: "less", price: 0, label: { en: "Less Spicy", gu: "ઓછું તીખું", hi: "कम तीखा" } },
      { id: "medium", price: 0, label: { en: "Medium Spicy", gu: "મધ્યમ તીખું", hi: "मध्यम तीखा" } },
      { id: "spicy", price: 0, label: { en: "Spicy", gu: "તીખું", hi: "तीखा" } }
    ],
    addons: [
      { id: "extra-thepla", price: 25, categories: ["thepla", "tiffin-lunch", "tiffin-dinner", "bhakri"], label: { en: "Extra Thepla (1 Pc)", gu: "વધારાનું થેપલું (1 નંગ)", hi: "एक्स्ट्रा थेपला (1 पीस)" } },
      { id: "extra-roti", price: 12, categories: ["tiffin-lunch", "tiffin-dinner"], label: { en: "Extra Roti (1 Pc)", gu: "વધારાની રોટલી (1 નંગ)", hi: "एक्स्ट्रा रोटी (1 पीस)" } },
      { id: "extra-sabzi", price: 40, categories: ["tiffin-lunch", "tiffin-dinner", "bhakri"], label: { en: "Extra Sabzi (Small Bowl)", gu: "વધારાનું શાક (નાની વાટકી)", hi: "एक्स्ट्रा सब्ज़ी (छोटी कटोरी)" } },
      { id: "extra-curd", price: 20, categories: ["tiffin-lunch", "tiffin-dinner", "thepla", "bhakri", "snacks"], label: { en: "Extra Curd (Dahi Bowl)", gu: "વધારાનું દહીં (વાટકી)", hi: "एक्स्ट्रा दही (कटोरी)" } }
    ],
    jainOption: {
      id: "no-onion-garlic",
      price: 0,
      label: { en: "Without Onion / Garlic (Jain)", gu: "કાંદા / લસણ વગર (જૈન)", hi: "बिना प्याज़ / लहसुन (जैन)" }
    }
  },

  /**
   * Availability, Labels & Transparency Details per Menu Item
   * Edit status ("available" | "limited" | "sold_out") or details easily.
   * No unverified nutritional or medical claims are included.
   */
  itemMeta: {
    "lunch-regular-thali": { status: "available", isFrequent: true, supportsJain: true, dietaryTags: ["Vegetarian", "No Onion / Garlic"], portion: { en: "Full Plate (1 Person)", gu: "ફૂલ થાળી (1 વ્યક્તિ)", hi: "फुल थाली (1 व्यक्ति)" }, prepStyle: { en: "Fresh tawa rotlis & light-oil homestyle tadka", gu: "તાજી તવા રોટલી અને ઓછા તેલમાં ઘર જેવો વઘાર", hi: "ताज़ी तवा रोटी और कम तेल में घर जैसा तड़का" }, ingredients: { en: "Whole wheat flour, seasonal vegetables, toor dal, basmati rice, peanuts, spices, cucumber-tomato salad.", gu: "ઘઉંનો લોટ, મોસમી શાકભાજી, તુવેર દાળ, ભાત, સીંગતેલ, મસાલા, કાકડી-ટામેટા સલાડ.", hi: "गेहूं आटा, मौसमी सब्ज़ियाँ, तुअर दाल, चावल, मूंगफली तेल, मसाले, खीरा-टमाटर सलाद।" }, allergens: { en: "Gluten (Wheat), Mustard, Peanuts (groundnut oil).", gu: "ગ્લુટેન (ઘઉં), રાઈ, સીંગતેલ.", hi: "ग्लूटेन (गेहूं), सरसों, मूंगफली तेल।" } },
    "lunch-special-thali": { status: "limited", isFrequent: true, supportsJain: true, dietaryTags: ["Vegetarian", "Jain"], portion: { en: "Generous Festive Plate (1 Person)", gu: "મોટી સ્પેશિયલ થાળી (1 વ્યક્તિ)", hi: "बड़ी स्पेशल थाली (1 व्यक्ति)" }, prepStyle: { en: "Freshly cooked in small morning batches", gu: "સવારે નાના બેચમાં તાજું બનાવેલું", hi: "सुबह छोटे बैच में ताज़ा तैयार" }, ingredients: { en: "Whole wheat flour, cow ghee, paneer/kathol, seasonal veg, toor dal, curd, besan, jeera rice, spices.", gu: "ઘઉંનો લોટ, ઘી, પનીર/કઠોળ, મોસમી શાક, તુવેર દાળ, દહીં, ચણાનો લોટ, જીરા રાઇસ, મસાલા.", hi: "गेहूं आटा, घी, पनीर/कठोल, मौसमी सब्ज़ी, तुअर दाल, दही, बेसन, जीरा राइस, मसाले।" }, allergens: { en: "Gluten (Wheat), Dairy (Ghee, Curd, Paneer), Mustard.", gu: "ગ્લુટેન (ઘઉં), ડેરી (ઘી, દહીં, પનીર), રાઈ.", hi: "ग्लूटेन (गेहूं), डेयरी (घी, दही, पनीर), सरसों।" } },
    "lunch-daily-tiffin": { status: "available", isFrequent: true, supportsJain: true, dietaryTags: ["Vegetarian", "No Onion / Garlic"] },
    "lunch-monthly-sub": { status: "available", customizable: false, supportsJain: true, dietaryTags: ["Vegetarian"] },
    "dinner-regular-thali": { status: "available", isFrequent: true, supportsJain: true, dietaryTags: ["Vegetarian", "Jain"] },
    "dinner-special-thali": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian", "Jain"] },
    "dinner-daily-tiffin": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian"] },
    "dinner-monthly-sub": { status: "available", customizable: false, supportsJain: true, dietaryTags: ["Vegetarian"] },
    "thepla-plain": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian", "Vegan", "Jain"] },
    "thepla-methi": { status: "available", isFrequent: true, isNew: false, supportsJain: true, dietaryTags: ["Vegetarian", "Vegan", "No Onion / Garlic"], portion: { en: "4 Soft Pieces (~200g)", gu: "4 નરમ નંગ (~200g)", hi: "4 नरम पीस (~200g)" }, prepStyle: { en: "Hand-rolled & pan-roasted with minimal groundnut oil", gu: "હાથે વણેલા અને ઓછા સીંગતેલમાં શેકેલા", hi: "हाथ से बेले और कम मूंगफली तेल में सिके" }, ingredients: { en: "Chakki whole wheat flour, fresh fenugreek leaves (methi), turmeric, sesame seeds, carom seeds, mild spices.", gu: "ચક્કી ઘઉંનો લોટ, તાજી મેથી, હળદર, તલ, અજમો, હળવા મસાલા.", hi: "चक्की गेहूं आटा, ताज़ी मेथी, हल्दी, तिल, अजवाइन, हल्के मसाले।" }, allergens: { en: "Gluten (Wheat), Sesame.", gu: "ગ્લુટેન (ઘઉં), તલ.", hi: "ग्लूटेन (गेहूं), तिल।" } },
    "thepla-masala": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian", "Vegan"] },
    "thepla-curd-combo": { status: "available", isFrequent: true, supportsJain: true, dietaryTags: ["Vegetarian", "Jain"] },
    "thepla-pickle-combo": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian", "Vegan"] },
    "thepla-chai-combo": { status: "available", isNew: true, supportsJain: true, dietaryTags: ["Vegetarian"] },
    "bhakri-bajra": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian", "Vegan", "Jain"] },
    "bhakri-jowar": { status: "available", isNew: true, supportsJain: true, dietaryTags: ["Vegetarian", "Vegan", "Jain"] },
    "bhakri-wheat": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian", "Vegan", "Jain"] },
    "bhakri-sabzi-combo": { status: "available", isFrequent: true, supportsJain: true, dietaryTags: ["Vegetarian", "Jain"] },
    "bhakri-curd-combo": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian", "Jain"] },
    "maggi-regular": { status: "available", supportsJain: false, dietaryTags: ["Vegetarian"] },
    "maggi-masala": { status: "available", supportsJain: false, dietaryTags: ["Vegetarian"] },
    "maggi-veg": { status: "available", supportsJain: false, dietaryTags: ["Vegetarian"] },
    "maggi-cheese": { status: "limited", supportsJain: false, dietaryTags: ["Vegetarian"] },
    "maggi-beverage-combo": { status: "available", supportsJain: false, dietaryTags: ["Vegetarian"] },
    "snack-dhokla": { status: "available", isFrequent: true, supportsJain: true, dietaryTags: ["Vegetarian", "Vegan", "No Onion / Garlic"], portion: { en: "250g Box + Green Chutney", gu: "250g બોક્સ + લીલી ચટણી", hi: "250g बॉक्स + हरी चटनी" }, prepStyle: { en: "Steamed fresh with light mustard-curry leaf tempering", gu: "રાઈ-મીઠા લીમડાના હલકા વઘાર સાથે તાજા બાફેલા", hi: "राई-कड़ी पत्ते के हल्के तड़के के साथ ताज़ा स्टीम्ड" }, ingredients: { en: "Gram flour (besan), ginger-green chili, lemon juice, mustard seeds, curry leaves, fresh coriander, grated coconut.", gu: "ચણાનો લોટ (બેસન), આદુ-મરચા, લીંબુ, રાઈ, મીઠો લીમડો, કોથમીર, કોપરું.", hi: "बेसन, अदरक-हरी मिर्च, नींबू रस, राई, कड़ी पत्ता, धनिया, नारियल।" }, allergens: { en: "Mustard, Coconut.", gu: "રાઈ, નાળિયેર.", hi: "सरसों, नारियल।" } },
    "snack-khandvi": { status: "limited", supportsJain: true, dietaryTags: ["Vegetarian", "Jain"] },
    "snack-handvo": { status: "available", isNew: true, supportsJain: true, dietaryTags: ["Vegetarian", "No Onion / Garlic"] },
    "snack-muthiya": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian", "Vegan", "Jain"] },
    "snack-fafda": { status: "sold_out", supportsJain: true, dietaryTags: ["Vegetarian", "Vegan", "Jain"] }, // Example Sold Out badge (editable!)
    "snack-khakhra": { status: "available", supportsJain: true, dietaryTags: ["Vegetarian", "Vegan", "Jain"] },
    "snack-seasonal": { status: "limited", isSeasonal: true, supportsJain: true, dietaryTags: ["Vegetarian", "Jain"] }
  },

  /**
   * Customer Testimonials
   * IMPORTANT: Keep this array empty until you collect REAL, verified
   * customer feedback. Never publish fabricated reviews or star ratings.
   * Example entry format:
   * { name: "Real Name", role: "Area, Ahmedabad", rating: 5, date: "Jan 2027", initials: "RN", text: "Verified customer quote..." }
   */
  testimonials: [],

  /**
   * Business Policies (Delivery, Pickup, Cancellation, Refund & Pause)
   * Centralized & multilingual.
   */
  policies: [
    { id: "delivery", icon: "bi-truck", title: { en: "Home Delivery Info", gu: "હોમ ડિલિવરી માહિતી", hi: "होम डिलीवरी जानकारी" }, desc: { en: "Hot fresh meals delivered manually within our serviceable Ahmedabad area after WhatsApp pin verification.", gu: "WhatsApp પર લોકેશન કન્ફર્મ કર્યા પછી અમદાવાદના સર્વિસેબલ વિસ્તારમાં ગરમ તાજું ભોજન.", hi: "WhatsApp पर लोकेशन पुष्टि के बाद अहमदाबाद के सर्विसेबल क्षेत्र में गर्म ताज़ा भोजन।" } },
    { id: "pickup", icon: "bi-bag-check-fill", title: { en: "Pickup Availability", gu: "પિકઅપ સુવિધા", hi: "पिकअप सुविधा" }, desc: { en: "Self-pickup is available from our kitchen counter by prior WhatsApp confirmation and pickup slot.", gu: "અગાઉ WhatsApp કન્ફર્મેશન અને સ્લોટ લઈને અમારા કિચનથી સેલ્ફ-પિકઅપ ઉપલબ્ધ છે.", hi: "पूर्व WhatsApp पुष्टि और स्लॉट के साथ हमारे किचन से सेल्फ-पिकअप उपलब्ध है।" } },
    { id: "minOrder", icon: "bi-currency-rupee", title: { en: "Minimum Order Amount", gu: "લઘુતમ ઓર્ડર રકમ", hi: "न्यूनतम ऑर्डर राशि" }, desc: { en: "₹149 minimum order for single deliveries (no minimum for self-pickup orders confirmed on WhatsApp).", gu: "સિંગલ ડિલિવરી માટે ₹149 લઘુતમ ઓર્ડર (સેલ્ફ-પિકઅપ માટે કોઈ લઘુતમ રકમ નહીં).", hi: "सिंगल डिलीवरी के लिए ₹149 न्यूनतम ऑर्डर (सेल्फ-पिकअप पर कोई न्यूनतम सीमा नहीं)।" } },
    { id: "charges", icon: "bi-signpost-split-fill", title: { en: "Delivery Charges", gu: "ડિલિવરી ચાર્જ", hi: "डिलीवरी शुल्क" }, desc: { en: "Base charge starts at ₹25 and varies by distance. Exact charge is confirmed clearly on WhatsApp before cooking.", gu: "બેઝ ચાર્જ ₹25 થી શરૂ થાય છે અને અંતર મુજબ બદલાય છે. રસોઈ પહેલાં સ્પષ્ટ ચાર્જ જણાવવામાં આવે છે.", hi: "बेस शुल्क ₹25 से शुरू होकर दूरी के अनुसार तय होता है। तैयारी से पहले स्पष्ट शुल्क बताया जाता है।" } },
    { id: "timings", icon: "bi-clock-fill", title: { en: "Delivery Timings", gu: "ડિલિવરી સમય", hi: "डिलीवरी समय" }, desc: { en: "Lunch: 11:00 AM – 2:30 PM | Dinner: 6:30 PM – 9:30 PM | Snacks: 10:00 AM – 8:30 PM (all days).", gu: "લંચ: સવારે 11:00 – 2:30 | ડિનર: સાંજે 6:30 – 9:30 | નાસ્તા: સવારે 10:00 – 8:30.", hi: "लंच: सुबह 11:00 – 2:30 | डिनर: शाम 6:30 – 9:30 | स्नैक्स: सुबह 10:00 – 8:30।" } },
    { id: "serviceArea", icon: "bi-geo-alt-fill", title: { en: "Service Area Verification", gu: "સર્વિસ વિસ્તાર ચકાસણી", hi: "सर्विस क्षेत्र जांच" }, desc: { en: "Initially verified manually on WhatsApp (~6 km editable radius) so meals always stay fresh and hot.", gu: "શરૂઆતમાં WhatsApp પર મેન્યુઅલ ચકાસણી (~6 કિમી) જેથી ભોજન હંમેશા તાજું અને ગરમ મળે.", hi: "शुरुआत में WhatsApp पर मैनुअल पुष्टि (~6 किमी) ताकि भोजन हमेशा ताज़ा व गर्म मिले।" } },
    { id: "cancellation", icon: "bi-x-circle-fill", title: { en: "Cancellation Policy", gu: "કેન્સલેશન પોલિસી", hi: "रद्दीकरण नीति" }, desc: { en: "Single orders may be cancelled free before cooking begins (at least 90 min before slot). Once prepared, cancellation isn't possible.", gu: "રસોઈ શરૂ થાય તે પહેલાં (ઓછામાં ઓછા 90 મિનિટ અગાઉ) ઓર્ડર કેન્સલ કરી શકાય. તૈયાર થયા બાદ કેન્સલ થશે નહીં.", hi: "तैयारी शुरू होने से कम से कम 90 मिनट पहले ऑर्डर रद्द किया जा सकता है। भोजन बनने के बाद नहीं।" } },
    { id: "refund", icon: "bi-arrow-counterclockwise", title: { en: "Refund Policy", gu: "રિફંડ પોલિસી", hi: "रिफंड नीति" }, desc: { en: "If an item is missed or damaged in transit, message us with a photo within 2 hours for replacement or credit.", gu: "જો કોઈ વાનગી ખૂટે કે નુકસાન થાય તો 2 કલાકમાં ફોટો સાથે WhatsApp કરો — રિપ્લેસમેન્ટ અથવા ક્રેડિટ મળશે.", hi: "यदि कोई आइटम कम या खराब मिले तो 2 घंटे के भीतर फोटो सहित WhatsApp करें — रिप्लेसमेंट या क्रेडिट मिलेगा।" } },
    { id: "pause", icon: "bi-pause-circle-fill", title: { en: "Tiffin Pause Policy", gu: "ટિફિન પોઝ પોલિસી", hi: "टिफिन पॉज़ नीति" }, desc: { en: "Pause any 7-, 15- or 30-day plan by messaging WhatsApp at least 1 day before (skipped meals carry forward).", gu: "7, 15 કે 30 દિવસના પ્લાનને 1 દિવસ પહેલાં WhatsApp કરીને પોઝ કરી શકો છો (બાકી ટિફિન આગળ વધે).", hi: "7, 15 या 30 दिन के प्लान को 1 दिन पहले WhatsApp करके पॉज़ करें (बचे टिफिन आगे बढ़ेंगे)।" } }
  ],

  /**
   * Frequently Asked Questions (10 Multilingual FAQs)
   */
  faqs: [
    { q: { en: "How does your daily Gujarati tiffin service work?", gu: "તમારી દૈનિક ગુજરાતી ટિફિન સેવા કેવી રીતે કામ કરે છે?", hi: "आपकी दैनिक गुजराती टिफिन सेवा कैसे काम करती है?" }, a: { en: "Order single lunch or dinner dabbas directly on WhatsApp or via our cart. We cook fresh in small batches for each slot and confirm delivery time manually.", gu: "તમે કાર્ટ અથવા WhatsApp દ્વારા સિંગલ લંચ કે ડિનર ટિફિન ઓર્ડર કરી શકો છો. દરેક સ્લોટ માટે તાજું બનાવીને ડિલિવરી સમય કન્ફર્મ કરવામાં આવે છે.", hi: "आप कार्ट या WhatsApp द्वारा सिंगल लंच या डिनर टिफिन ऑर्डर कर सकते हैं। हर स्लॉट के लिए ताज़ा तैयार कर समय कन्फर्म किया जाता है।" } },
    { q: { en: "What monthly / multi-day tiffin plans do you offer?", gu: "કયા માસિક અને મલ્ટી-ડે ટિફિન પ્લાન ઉપલબ્ધ છે?", hi: "कौन से मासिक और मल्टी-डे टिफिन प्लान उपलब्ध हैं?" }, a: { en: "We offer Daily Lunch, Daily Dinner, Lunch + Dinner, 7-Day (7 meals), 15-Day (15 meals) and 30-Day (30 meals) plans with rotating weekly menus.", gu: "અમારી પાસે દૈનિક લંચ, ડિનર, લંચ + ડિનર, 7-દિવસ, 15-દિવસ અને 30-દિવસના પ્લાન ઉપલબ્ધ છે.", hi: "हमारे पास डेली लंच, डिनर, लंच + डिनर, 7-दिन, 15-दिन और 30-दिन के प्लान उपलब्ध हैं।" } },
    { q: { en: "What are your Lunch and Dinner timings?", gu: "તમારા લંચ અને ડિનરનો સમય શું છે?", hi: "आपके लंच और डिनर का समय क्या है?" }, a: { en: "Fresh Lunch is dispatched between 11:00 AM – 2:30 PM and Dinner between 6:30 PM – 9:30 PM across all days.", gu: "તાજું લંચ સવારે 11:00 થી 2:30 અને ડિનર સાંજે 6:30 થી 9:30 વચ્ચે ડિસ્પેચ થાય છે.", hi: "ताज़ा लंच सुबह 11:00 से 2:30 और डिनर शाम 6:30 से 9:30 के बीच डिलीवर होता है।" } },
    { q: { en: "Do I need to book in advance?", gu: "શું મારે અગાઉથી બુકિંગ કરવું પડે?", hi: "क्या पहले से बुकिंग करनी होती है?" }, a: { en: "For daily meals, booking 2 hours before the slot helps us cook fresh without sell-outs. Bulk orders should be requested 24–48 hours in advance.", gu: "દૈનિક ભોજન માટે 2 કલાક અગાઉ બુકિંગ શ્રેષ્ઠ છે. બલ્ક ઓર્ડર માટે 24–48 કલાક પહેલાં જાણ કરો.", hi: "दैनिक भोजन के लिए 2 घंटे पहले बुकिंग करें। बल्क ऑर्डर के लिए 24–48 घंटे पहले सूचित करें।" } },
    { q: { en: "Do you handle corporate & bulk orders?", gu: "શું તમે કોર્પોરેટ અને બલ્ક ઓર્ડર લો છો?", hi: "क्या आप कॉर्पोरेट और बल्क ऑर्डर लेते हैं?" }, a: { en: "Yes! We cater to offices, clinics, meetings and family functions for 10 to 200+ guests. Fill the form on our Bulk Orders page for a custom WhatsApp quote.", gu: "હા! ઓફિસ, મીટિંગ અને પારિવારિક પ્રસંગો માટે 10 થી 200+ લોકો માટે બલ્ક ઓર્ડર ઉપલબ્ધ છે.", hi: "हाँ! ऑफिस, मीटिंग और पारिवारिक समारोहों के लिए 10 से 200+ लोगों के बल्क ऑर्डर उपलब्ध हैं।" } },
    { q: { en: "Can I customize spice levels, add extra roti/thepla or ask for Jain food?", gu: "શું હું તીખાશ, એક્સ્ટ્રા રોટલી/થેપલા અથવા જૈન ભોજન કસ્ટમાઇઝ કરી શકું?", hi: "क्या मैं तीखापन, एक्स्ट्रा रोटी/थेपला या जैन भोजन कस्टमाइज़ कर सकता/सकती हूँ?" }, a: { en: "Yes! Click the Customize button on any dish to choose spice level, extra roti/thepla/sabzi/curd, Jain (no onion/garlic), or add special kitchen instructions.", gu: "હા! કોઈપણ વાનગી પર 'કસ્ટમાઇઝ' બટન દબાવી તીખાશ, એક્સ્ટ્રા રોટલી/થેપલા/શાક/દહીં અને જૈન વિકલ્પ પસંદ કરો.", hi: "हाँ! किसी भी डिश पर 'कस्टमाइज़' बटन से तीखापन, एक्स्ट्रा रोटी/थेपला/सब्ज़ी/दही और जैन विकल्प चुनें।" } },
    { q: { en: "How do I check if delivery is available at my address?", gu: "મારા સરનામે ડિલિવરી ઉપલબ્ધ છે કે નહીં તે કેવી રીતે જાણવું?", hi: "मेरे पते पर डिलीवरी उपलब्ध है या नहीं, कैसे जांचें?" }, a: { en: "We currently verify delivery availability manually on WhatsApp (+91 8128400804). Share your area or landmark and we will reply with confirmation and charges.", gu: "અમે WhatsApp (+91 8128400804) પર મેન્યુઅલ રીતે ડિલિવરી ચકાસીએ છીએ. તમારો વિસ્તાર મોકલો એટલે તરત જવાબ મળશે.", hi: "हम WhatsApp (+91 8128400804) पर मैनुअल रूप से डिलीवरी पुष्टि करते हैं। अपना क्षेत्र भेजें।" } },
    { q: { en: "Is self-pickup available?", gu: "શું સેલ્ફ-પિકઅપ ઉપલબ્ધ છે?", hi: "क्या सेल्फ-पिकअप उपलब्ध है?" }, a: { en: "Yes, self-pickup is available with zero delivery charges once your order time slot is confirmed on WhatsApp.", gu: "હા, WhatsApp પર સમય કન્ફર્મ થયા પછી કોઈ ડિલિવરી ચાર્જ વગર સેલ્ફ-પિકઅપ કરી શકો છો.", hi: "हाँ, WhatsApp पर समय पुष्टि के बाद बिना किसी डिलीवरी शुल्क के सेल्फ-पिकअप उपलब्ध है।" } },
    { q: { en: "What payment methods do you accept?", gu: "તમે કયા પેમેન્ટ વિકલ્પો સ્વીકારો છો?", hi: "आप कौन से भुगतान माध्यम स्वीकार करते हैं?" }, a: { en: "Initially there is no website payment gateway. After confirming your order on WhatsApp, you can pay comfortably via UPI or Cash on Delivery/Pickup.", gu: "હાલમાં વેબસાઇટ પર ઓનલાઈન પેમેન્ટ ગેટવે નથી. WhatsApp પર કન્ફર્મ થયા બાદ UPI અથવા કેશ ઓન ડિલિવરી/પિકઅપ દ્વારા ચૂકવણી કરી શકો છો.", hi: "अभी वेबसाइट पर पेमेंट गेटवे नहीं है। WhatsApp पुष्टि के बाद UPI या कैश ऑन डिलीवरी/पिकअप से भुगतान कर सकते हैं।" } },
    { q: { en: "What is your cancellation, refund and tiffin pause policy?", gu: "કેન્સલેશન, રિફંડ અને ટિફિન પોઝ પોલિસી શું છે?", hi: "रद्दीकरण, रिफंड और टिफिन पॉज़ नीति क्या है?" }, a: { en: "Cancel single orders at least 90 minutes before your slot before cooking begins. Multi-day tiffins can be paused with 1 day prior notice on WhatsApp.", gu: "સિંગલ ઓર્ડર રસોઈ શરૂ થાય તે પહેલાં (90 મિનિટ અગાઉ) કેન્સલ કરી શકાય. મલ્ટી-ડે ટિફિન 1 દિવસ પહેલાં WhatsApp થી પોઝ થાય છે.", hi: "सिंगल ऑर्डर तैयारी शुरू होने से 90 मिनट पहले रद्द हो सकता है। मल्टी-डे टिफिन 1 दिन पहले WhatsApp से पॉज़ किया जा सकता है।" } }
  ]
};
