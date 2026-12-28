/**
 * ============================================================
 * SATVIK BHOJAN — Centralized Multi-Language Translations
 * Languages: English (en), Gujarati (gu), Hindi (hi)
 * ============================================================
 * Add new languages by adding another top-level key (e.g. "mr")
 * and listing it in SUPPORTED_LANGUAGES.
 *
 * IMPORTANT: Never translate prices, phone numbers, email addresses,
 * or FSSAI registration numbers.
 */

const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English", short: "EN", nativeName: "English" },
  { code: "gu", label: "ગુજરાતી", short: "ગુ", nativeName: "ગુજરાતી" },
  { code: "hi", label: "हिन्दी", short: "हि", nativeName: "हिन्दी" }
];

const TRANSLATIONS = {
  /* =========================================================
     1. ENGLISH (en)
     ========================================================= */
  en: {
    meta: {
      "index.html": {
        title: "Satvik Bhojan | Healthy Gujarati Tiffin & Snacks Cloud Kitchen in Ahmedabad",
        description: "Order fresh, hygienic, homemade-style Gujarati tiffins, thalis, methi theplas, bajra bhakris and snacks in Ahmedabad. Daily lunch & dinner tiffin service with easy WhatsApp ordering."
      },
      "menu.html": {
        title: "Our Menu | Satvik Bhojan — Gujarati Tiffin, Thepla, Bhakri & Snacks",
        description: "Browse Satvik Bhojan's full menu in Ahmedabad: Gujarati lunch & dinner thalis, daily tiffins, methi thepla combos, bajra & jowar bhakri, veg Maggi and homemade Gujarati snacks."
      },
      "tiffin-service.html": {
        title: "Daily & Monthly Tiffin Service | Satvik Bhojan Ahmedabad",
        description: "Subscribe to healthy homemade Gujarati lunch and dinner tiffin plans in Ahmedabad. Daily, weekly and monthly tiffin subscriptions with flexible pause options."
      },
      "bulk-orders.html": {
        title: "Bulk & Corporate Orders | Satvik Bhojan Ahmedabad",
        description: "Order bulk Gujarati thalis, corporate lunch tiffins, snack boxes and event meals in Ahmedabad for offices, small businesses and family functions."
      },
      "about.html": {
        title: "About Us | Satvik Bhojan — Our Gujarati Kitchen Story",
        description: "Discover the story behind Satvik Bhojan — a warm, hygienic Gujarati cloud kitchen in Ahmedabad dedicated to homemade-style healthy meals."
      },
      "contact.html": {
        title: "Contact Us | Satvik Bhojan — Ahmedabad Gujarati Cloud Kitchen",
        description: "Contact Satvik Bhojan in Ahmedabad for daily Gujarati tiffins, snack orders, corporate lunch quotes or pickup location details via WhatsApp, phone or email."
      }
    },

    brand: {
      sub: "Ahmedabad • Cloud Kitchen",
      footerSub: "Healthy Gujarati Cloud Kitchen",
      footerDesc: "Serving healthy, hygienic, homemade-style Gujarati tiffins, thalis and fresh traditional snacks crafted with love in Ahmedabad, Gujarat.",
      madeWith: "Made with love in Ahmedabad"
    },

    nav: {
      home: "Home",
      menu: "Our Menu",
      tiffin: "Tiffin Service",
      bulk: "Bulk Orders",
      about: "About Us",
      contact: "Contact",
      cart: "Cart",
      language: "Language",
      orderWa: "Order on WhatsApp"
    },

    strip: {
      home: "Fresh Lunch & Dinner prepared daily in Ahmedabad • 100% Pure Vegetarian",
      homeLink: "Monthly Tiffin Plans Available",
      menu: "Add dishes to cart & confirm your order instantly on WhatsApp • Zero online commission",
      menuLink: "Looking for monthly tiffins? View Plans",
      tiffin: "Rotating Weekly Gujarati Menu • Fresh Lunch & Dinner Tiffins",
      tiffinLink: "Check Delivery Areas",
      bulk: "Corporate Office Lunches • Events • Family Functions across Ahmedabad",
      bulkLink: "Request Custom Quote",
      about: "Crafted with homemade love in Ahmedabad, Gujarat",
      aboutLink: "Explore Today's Menu",
      contact: "Quick replies on WhatsApp for daily orders & location checks",
      contactLink: "Order Food Now"
    },

    common: {
      homeCrumb: "Home",
      add: "Add",
      viewCart: "View Cart",
      pureVeg: "100% Pure Veg",
      pureVegMenu: "Pure Vegetarian Menu",
      exploreMenu: "Explore Our Menu",
      viewFullMenu: "View Full Menu",
      orderWa: "Order on WhatsApp",
      askWa: "Ask Kitchen",
      quickLinks: "Quick Links",
      orderingPlatforms: "Ordering Platforms",
      contactKitchen: "Contact Kitchen",
      directWaLive: "Direct WhatsApp (Live)",
      listingSoon: "Listing Soon",
      orderNow: "Order Now",
      allRights: "All rights reserved.",
      copyrightSuffix: "Ahmedabad, Gujarat",
      followUs: "Follow Us On Social Media",
      placeholderToast: "{name} link placeholder — update in js/config.js",
      platformSoonToast: "{name} listing coming soon! Order directly on WhatsApp right now.",
      addedToast: "Added \"{name}\" to your cart.",
      clearedToast: "Your cart has been cleared.",
      openingWaToast: "Opening WhatsApp with your formatted order summary!"
    },

    hero: {
      eyebrow: "શુદ્ધ ઘર જેવું ગુજરાતી ભોજન • Ahmedabad",
      titleStart: "Ghar Jevu Gujarati Bhojan, ",
      titleHighlight: "Fresh Every Day!",
      lead: "Wholesome, hygienic and homemade-style Gujarati thalis, daily tiffin services and classic farsan snacks — cooked fresh every morning and evening with zero excess oil and honest ingredients.",
      trust1: "100% Pure Veg",
      trust2: "Low-Oil Homestyle",
      trust3: "Hygienic Kitchen",
      trust4: "Daily Fresh Batches",
      floatTopTitle: "Cooked Fresh Daily",
      floatTopSub: "Lunch & Dinner Slots",
      floatBottomTitle: "Loved in Ahmedabad",
      floatBottomSub: "Office & Home Tiffins"
    },

    why: {
      eyebrow: "Why Choose Us",
      title: "Honest Homemade Food, Made With Care",
      subtitle: "We believe everyday food should nourish your body and comfort your soul — just like a warm plate served at home.",
      c1Title: "Freshly Prepared Food",
      c1Desc: "Cooked in small daily batches using fresh market vegetables, hand-ground spices and soft wheat dough.",
      c2Title: "Hygienic Kitchen",
      c2Desc: "Sanitized prep counters, filtered water, clean food-grade packing and strict personal hygiene practices.",
      c3Title: "Healthy & Balanced",
      c3Desc: "Smart portions of fibre, protein and whole grains with minimal oil — never heavy or greasy.",
      c4Title: "Authentic Gujarati Taste",
      c4Desc: "Traditional balanced flavours of dal, kadhi, seasonal shaak, soft thepla and crispy bhakri.",
      c5Title: "Affordable Pricing",
      c5Desc: "Everyday pocket-friendly rates for students, working professionals, families and office teams."
    },

    categoriesSection: {
      eyebrow: "Our Food Categories",
      title: "Explore Our Homemade Kitchen",
      subtitle: "From daily tiffin dabbas to evening chai-time farsan — pick what you crave today."
    },

    bestSellersSection: {
      eyebrow: "Best Sellers",
      title: "Amdavad's Daily Favourites",
      subtitle: "Add items directly to your bag and send your formatted order on WhatsApp in seconds."
    },

    dailyFresh: {
      eyebrow: "Daily Fresh Preparation",
      title: "No Reheated Leftovers. Always Cooked Fresh for Your Slot.",
      desc: "Every lunch and dinner dabba is prepared fresh right before dispatch. We rotate our sabzi, dal and accompaniment menu across the week so daily subscribers always enjoy variety with true homemade comfort.",
      lunchTitle: "Fresh Lunch Batch",
      dinnerTitle: "Fresh Dinner Batch",
      ctaPlans: "Explore Tiffin Plans",
      ctaToday: "Ask Today's Menu",
      waText: "Namaste! Please share today's fresh lunch/dinner tiffin menu."
    },

    healthyPromise: {
      eyebrow: "Healthy Food Promise",
      title: "Wholesome Nutrition You Can Eat Every Single Day",
      desc: "Restaurant gravies are heavy on oil, soda and artificial colour — we take the opposite path. Every recipe is thoughtfully balanced for light digestion, steady energy and natural Gujarati goodness.",
      p1Title: "Zero Artificial Colours or Soda:",
      p1Desc: "Clean natural spices, turmeric, hing and fresh herbs only.",
      p2Title: "Quality Cooking Oils & Pure Spices:",
      p2Desc: "Light-hand tadka with fresh groundnut oil and home-style seasoning.",
      p3Title: "Whole Grains & Seasonal Produce:",
      p3Desc: "Chakki whole wheat, bajra, jowar and fresh morning-sourced vegetables.",
      p4Title: "Balanced Every Plate:",
      p4Desc: "Smart mix of carbs, protein-rich dal/kathol, fibre and cooling salad/chaas.",
      cta: "Read Our Brand Story"
    },

    fssai: {
      statusLabel: "Registration In Progress — Placeholder",
      note: "Our official FSSAI registration number will be displayed here immediately upon approval. Until then, we strictly follow FSSAI-aligned home-kitchen hygiene and food safety standards.",
      eyebrow: "Food Safety & Transparency",
      title: "Kitchen Hygiene You Can Trust",
      desc: "Transparency matters when you trust a kitchen with your family's daily meals. We never use fake certificates — this section holds our editable FSSAI license slot alongside the real kitchen standards we follow daily.",
      h1Title: "Clean & Sanitized Kitchen",
      h1Desc: "Daily surface sanitization, covered cooking vessels and dedicated pure-veg prep zone.",
      h2Title: "Filtered Water Only",
      h2Desc: "RO/purified water used for washing produce, kneading dough, dal, kadhi and rice.",
      h3Title: "Safe Food Packaging",
      h3Desc: "Leak-proof, clean food-grade containers packed neatly with zero mess during transit.",
      h4Title: "Fresh Ingredient Commitment",
      h4Desc: "Same-day vegetables, trusted grocery brands, and clean dry storage rotated regularly."
    },

    platformsSection: {
      eyebrow: "Easy Ordering",
      title: "Order Through Your Favourite Platform",
      subtitle: "Currently accepting direct orders on WhatsApp with zero extra commission. Our official listings on partner apps will go live soon!",
      menuEyebrow: "Order Anywhere",
      menuSubtitle: "Order directly on WhatsApp today. Official food delivery app links will be enabled once live.",
      items: {
        zomato: { tagline: "Quick delivery across Ahmedabad" },
        swiggy: { tagline: "Fresh meals at your doorstep" },
        magicpin: { tagline: "Great deals on daily combos" },
        ondc: { tagline: "Open Network Digital Commerce" },
        whatsapp: { tagline: "Zero commission • Freshest pricing" }
      }
    },

    testimonialsSection: {
      eyebrow: "Customer Love",
      title: "What Ahmedabad Says About Us",
      subtitle: "Warm feedback from working professionals, students and families who enjoy our homemade Gujarati meals.",
      list: [
        {
          role: "IT Professional, Prahlad Nagar",
          text: "Finally found a tiffin in Ahmedabad that truly feels like Ghar nu bhojan! Soft rotlis, zero heavy oil, and the sabzi changes every day. My stomach feels so light even after eating daily."
        },
        {
          role: "CA Firm Manager, Navrangpura",
          text: "We ordered 22 Gujarati thalis for our office team meeting. Food arrived warm, neatly packed, and everyone loved the khaman dhokla and kadhi. Super smooth coordination on WhatsApp!"
        },
        {
          role: "Architect, Satellite",
          text: "Their Methi Thepla + Curd combo and steamed Dudhi Muthiya are my evening staples. Very clean packaging and authentic taste without feeling overly sweet or oily."
        },
        {
          role: "MBA Student, Vastrapur",
          text: "Living away from home made me miss simple bajra bhakri and khichdi-kadhi. Satvik Bhojan's monthly dinner plan is genuinely affordable and tastes just like my mom makes."
        }
      ]
    },

    bulkBanner: {
      badge: "Corporate & Event Catering",
      title: "Planning an Office Lunch, Team Meeting or Family Function?",
      desc: "We prepare wholesome bulk Gujarati thalis, corporate lunch dabbas, thepla snack boxes and fresh farsan platters for groups of 10 to 200+ across Ahmedabad. Availability & delivery charges depend on quantity and location.",
      ctaQuote: "Request Bulk Quote",
      ctaWa: "WhatsApp Enquiry",
      waText: "Namaste! I would like to enquire about bulk / corporate Gujarati food orders in Ahmedabad."
    },

    kitchenSection: {
      eyebrow: "Behind The Scenes",
      title: "Take a Look Inside Our Kitchen",
      subtitle: "Good food starts with a clean kitchen. Take a look at how we prepare your favourite Gujarati meals with freshness, care and attention to hygiene.",
      featuredBadge: "Featured Tour",
      playVideo: "Play Video",
      galleryTitle: "Kitchen Video Gallery",
      gallerySubtitle: "Explore short clips of our daily preparation, hygiene steps and packaging process.",
      viewAllVideos: "View All Videos",
      showFewer: "Show Fewer Videos",
      photoEyebrow: "Real Kitchen Moments",
      photoTitle: "Inside Our Kitchen — Photo Gallery",
      photoSubtitle: "Click any photo to view it full-screen. Swap in your actual kitchen shoot photos anytime in js/kitchen-gallery.js.",
      closeBtn: "Close",
      placeholderTitle: "Real Kitchen Video Coming Soon",
      placeholderDesc: "We only share real kitchen footage — no stock videos. Upload your compressed MP4 and paste its URL in js/kitchen-gallery.js to enable instant playback.",
      placeholderFormat: "Supports MP4 (H.264) • YouTube • Reels",
      authenticityNote: "Note: Placeholder clips shown until our real kitchen shoot MP4 videos are uploaded. No stock kitchen footage is used."
    },

    menuPage: {
      eyebrow: "100% Pure Veg • Freshly Cooked",
      title: "Explore Our Fresh Gujarati Menu",
      subtitle: "Wholesome lunch & dinner thalis, handmade theplas, nutritious millet bhakris, comfort Maggi bowls and authentic Gujarati snacks. Prices are editable starter rates.",
      searchPlaceholder: "Search thali, thepla, bhakri, dhokla, maggi...",
      showingCount: "Showing {count} {noun} in {cat}",
      dishSingle: "dish",
      dishPlural: "dishes",
      allCategories: "All Categories",
      noResultsTitle: "No dishes matched your search",
      noResultsDesc: "Try searching for \"Thepla\", \"Thali\", \"Bhakri\", \"Maggi\" or \"Dhokla\".",
      resetBtn: "Reset Filters",
      jainTitle: "Need Jain Preparation or Custom Spice Levels?",
      jainDesc: "No onion / no garlic (Jain) preparation and less-spicy meals are available on request. Just mention it in the cart instructions box before sending your WhatsApp order!",
      jainWaText: "Namaste! I would like to ask about Jain / customized Gujarati meal options today."
    },

    homeCategories: {
      "gujarati-tiffin": { title: "Gujarati Tiffin", subtitle: "Wholesome lunch & dinner thalis", badge: "Daily Fresh" },
      "thepla-combos": { title: "Thepla & Combos", subtitle: "Soft methi & masala theplas", badge: "All-Day" },
      "bhakri-combos": { title: "Bhakri & Combos", subtitle: "Bajra, jowar & wheat classics", badge: "Healthy Millet" },
      "maggi-combos": { title: "Maggi & Combos", subtitle: "Hot masala comfort bowls", badge: "Evening Fav" },
      "gujarati-snacks": { title: "Gujarati Snacks", subtitle: "Dhokla, khandvi, handvo & more", badge: "Homemade" },
      "seasonal-special": { title: "Special Seasonal Food", subtitle: "Undhiyu, lilva kachori & specials", badge: "Limited Time" }
    },

    menuCategories: {
      "all": "All Items",
      "tiffin-lunch": "Gujarati Tiffin – Lunch",
      "tiffin-dinner": "Gujarati Tiffin – Dinner",
      "thepla": "Thepla & Combos",
      "bhakri": "Bhakri & Combos",
      "maggi": "Maggi & Combos",
      "snacks": "Gujarati Snacks"
    },

    menuTags: {
      "Daily Fresh": "Daily Fresh",
      "Bestseller": "Bestseller",
      "Office Friendly": "Office Friendly",
      "Value Plan": "Value Plan",
      "Easy to Digest": "Easy to Digest",
      "Family Favourite": "Family Favourite",
      "Dinner Dabba": "Dinner Dabba",
      "Best Value": "Best Value",
      "Light": "Light",
      "Flavourful": "Flavourful",
      "Combo": "Combo",
      "Classic Pair": "Classic Pair",
      "Morning Fav": "Morning Fav",
      "Gluten-Free": "Gluten-Free",
      "High Fibre": "High Fibre",
      "Crispy": "Crispy",
      "Light Dinner": "Light Dinner",
      "Quick Bite": "Quick Bite",
      "Spicy Mild": "Spicy Mild",
      "Veggie Loaded": "Veggie Loaded",
      "Kids Fav": "Kids Fav",
      "Steamed": "Steamed",
      "Low Oil": "Low Oil",
      "Baked": "Baked",
      "Healthy": "Healthy",
      "Weekend Special": "Weekend Special",
      "Zero Fry": "Zero Fry",
      "Seasonal": "Seasonal"
    },

    units: {
      "/month": "/month"
    },

    menuItems: {
      "lunch-regular-thali": { name: "Regular Gujarati Thali (Lunch)", description: "4 soft wheat rotlis, 1 seasonal sabzi, Gujarati dal, steamed rice, fresh salad & pickle." },
      "lunch-special-thali": { name: "Special Gujarati Thali (Lunch)", description: "5 ghee rotlis, 2 sabzis (seasonal + kathol/paneer), dal, kadhi, jeera rice, farsan, sweet, salad & chaas." },
      "lunch-daily-tiffin": { name: "Daily Lunch Tiffin", description: "Balanced office-ready lunch dabba with fresh rotlis, home-style sabzi, dal-rice, salad & spiced buttermilk." },
      "lunch-monthly-sub": { name: "Monthly Lunch Subscription", description: "26 freshly cooked Gujarati lunch tiffins with rotating weekly menu. Pause/skip anytime with prior notice." },

      "dinner-regular-thali": { name: "Regular Gujarati Thali (Dinner)", description: "4 light phulkas, dry seasonal sabzi, comforting khichdi or dal-rice, kadhi, kachumber salad & pickle." },
      "dinner-special-thali": { name: "Special Gujarati Thali (Dinner)", description: "5 soft rotlis, 2 flavourful sabzis, masala khichdi, kadhi, roasted papad, homemade sweet & fresh salad." },
      "dinner-daily-tiffin": { name: "Daily Dinner Tiffin", description: "Warm, comforting evening dabba prepared fresh daily with low-oil homestyle tadka and balanced nutrition." },
      "dinner-monthly-sub": { name: "Monthly Dinner Subscription", description: "26 fresh dinner tiffins delivered warm each evening across serviceable Ahmedabad areas." },

      "thepla-plain": { name: "Plain Thepla (4 Pcs)", description: "Soft whole-wheat Gujarati theplas lightly brushed with pure oil, ideal for light meals or travel." },
      "thepla-methi": { name: "Methi Thepla (4 Pcs)", description: "Our signature soft fenugreek-leaf theplas seasoned with fresh turmeric, sesame & mild Gujarati spices." },
      "thepla-masala": { name: "Masala Thepla (4 Pcs)", description: "Spiced whole-wheat theplas blended with ginger, green chili, ajwain and coriander for bold homestyle flavour." },
      "thepla-curd-combo": { name: "Thepla + Curd Combo", description: "4 fresh methi or masala theplas served with cool thick homemade curd and green chili pickle." },
      "thepla-pickle-combo": { name: "Thepla + Pickle Combo", description: "4 warm Gujarati theplas paired with tangy homemade mango athana / sweet chunda pickle." },
      "thepla-chai-combo": { name: "Thepla + Chai Combo", description: "3 soft methi theplas served alongside a comforting cup of aromatic ginger-elaichi masala chai." },

      "bhakri-bajra": { name: "Bajra Bhakri (2 Pcs)", description: "Hand-patted rustic pearl millet bhakris roasted crisp on a clay/iron tawa with optional desi ghee." },
      "bhakri-jowar": { name: "Jowar Bhakri (2 Pcs)", description: "Nutritious, easy-to-digest sorghum millet bhakris prepared fresh without any wheat flour or preservatives." },
      "bhakri-wheat": { name: "Wheat Bhakri (2 Pcs)", description: "Crisp golden whole-wheat Gujarati bhakris roasted slowly for that authentic biscuit-like homemade crunch." },
      "bhakri-sabzi-combo": { name: "Bhakri + Sabzi Combo", description: "Choice of 2 Bajra, Jowar or Wheat bhakris served with warm seasonal sabzi, onion, jaggery & green chili." },
      "bhakri-curd-combo": { name: "Bhakri + Curd Combo", description: "2 freshly roasted bhakris served with thick fresh curd, homemade dry garlic chutney & jaggery." },

      "maggi-regular": { name: "Regular Maggi", description: "Hot classic homestyle Maggi cooked clean with fresh coriander and light butter." },
      "maggi-masala": { name: "Masala Maggi", description: "Comforting double-flavour masala Maggi tossed with aromatic tadka spices and fresh green herbs." },
      "maggi-veg": { name: "Vegetable Maggi", description: "Loaded with sweet corn, crunchy carrots, green peas, capsicum & fresh tomatoes cooked in light seasoning." },
      "maggi-cheese": { name: "Cheese Maggi", description: "Creamy, comforting vegetable masala Maggi topped generously with melted processed cheese & oregano." },
      "maggi-beverage-combo": { name: "Maggi + Beverage Combo", description: "Vegetable or Masala Maggi paired with your choice of masala chai, spiced chaas or fresh lemon cooler." },

      "snack-dhokla": { name: "Khaman Dhokla (250g)", description: "Steamed, fluffy golden besan dhokla tempered with mustard seeds, curry leaves, coconut & green chutney." },
      "snack-khandvi": { name: "Khandvi (200g)", description: "Delicate melt-in-mouth rolled gram-flour swirls garnished with sesame, fresh coconut & cilantro." },
      "snack-handvo": { name: "Gujarati Handvo (2 Slices)", description: "Savory lentil-and-rice baked cake studded with bottle gourd & crispy sesame crust, served with green chutney." },
      "snack-muthiya": { name: "Dudhi Muthiya (250g)", description: "Healthy steamed whole-wheat & bottle gourd dumplings lightly tempered with mustard seeds & sesame." },
      "snack-fafda": { name: "Fresh Fafda (150g)", description: "Crisp Sunday-style besan fafda served with tangy raw papaya sambharo, warm kadhi chutney & fried chili." },
      "snack-khakhra": { name: "Handmade Khakhra Pack (200g)", description: "Thin, crisp roasted whole-wheat Methi & Masala khakhra sealed fresh for guilt-free tea-time snacking." },
      "snack-seasonal": { name: "Seasonal Gujarati Special (Undhiyu / Farsan)", description: "Rotating seasonal favourites such as winter Undhiyu, Lilva Kachori or festive farsan. Confirm today's special on WhatsApp!" }
    },

    tiffinPage: {
      crumb: "Tiffin Service",
      eyebrow: "Daily & Monthly Tiffins",
      title: "Healthy Homemade Tiffin Plans in Ahmedabad",
      subtitle: "Designed for working professionals, students, senior citizens and busy families who want clean, light, freshly prepared Gujarati meals every day without cooking stress.",
      ctaPlans: "View Subscription Plans",
      ctaEnquiry: "Start Tiffin Enquiry",
      plansEyebrow: "Flexible Plans",
      plansTitle: "Choose the Plan That Fits Your Routine",
      plansSubtitle: "Pricing below are editable placeholder rates. Final delivery charges depend on distance from our Ahmedabad kitchen.",
      subscribeBtn: "Subscribe on WhatsApp",
      benefitsEyebrow: "Subscriber Benefits",
      benefitsTitle: "Why Subscribers Stay With Us",
      b1Title: "Rotating Weekly Menu",
      b1Desc: "Fresh seasonal vegetables and varied dal/kadhi/kathol combinations so meals never feel repetitive.",
      b2Title: "Easy Skip & Pause",
      b2Desc: "Travelling or eating out? Simply message us on WhatsApp a day prior to pause your tiffin safely.",
      b3Title: "Homestyle Light Oil",
      b3Desc: "Prepared daily like your home kitchen — gentle on the stomach and suited for long-term everyday eating.",
      b4Title: "Jain Option Available",
      b4Desc: "No onion, no garlic and mild spice customizations available for monthly & weekly subscribers.",
      delivEyebrow: "Delivery Information",
      delivTitle: "Honest Delivery Within Our Serviceable Area",
      delivDesc: "To ensure your Gujarati food reaches warm, fresh and on time, we only deliver within our serviceable radius around our kitchen. Location availability is verified manually on WhatsApp before confirming subscriptions.",
      statRadius: "Serviceable Radius",
      statRadiusSub: "Editable in config.js",
      statMin: "Minimum Order",
      statMinSub: "For single deliveries",
      statBase: "Base Delivery Fee",
      statBaseSub: "Depends on distance",
      statPickup: "Self-Pickup",
      statPickupVal: "Available",
      statPickupSub: "Prior confirmation",
      areasHeading: "Example Nearby Areas (Confirm Pin on WhatsApp):",
      delivDisclaimer: "We do not promise delivery outside our actual serviceable area. Distance-based delivery charges apply for both daily tiffins and bulk orders.",
      formEyebrow: "Quick Registration",
      formTitle: "Enquire / Subscribe on WhatsApp",
      formDesc: "Share your area and preferred plan — we will verify delivery availability and send you this week's menu.",
      lblName: "Full Name *",
      phName: "Your full name",
      errName: "Please enter your name.",
      lblPhone: "WhatsApp / Mobile Number *",
      phPhone: "10-digit mobile number",
      errPhone: "Enter a valid 10-digit mobile number.",
      lblPlan: "Select Tiffin Plan *",
      lblArea: "Delivery Area & Landmark (Ahmedabad) *",
      phArea: "e.g. Navrangpura, near Commerce Six Roads",
      errArea: "Please enter your delivery area.",
      lblNotes: "Dietary Preference / Start Date (Optional)",
      phNotes: "e.g. Jain food, less spicy, starting Monday",
      submitBtn: "Confirm Availability on WhatsApp",
      formErr: "Please enter your name, a valid 10-digit mobile number, and delivery area.",
      formSuccess: "Request ready! Opening WhatsApp for quick area confirmation.",
      plans: {
        "daily-lunch": {
          name: "Daily Lunch", badge: "Trial Friendly", period: "/ meal",
          summary: "Fresh home-style lunch dabba delivered between 12:00 PM – 2:00 PM.",
          features: ["4 Soft wheat rotlis + 1 Seasonal sabzi", "Gujarati dal & steamed rice", "Fresh salad & spiced chaas", "No commitment — order as needed"]
        },
        "daily-dinner": {
          name: "Daily Dinner", badge: "Light & Warm", period: "/ meal",
          summary: "Easy-to-digest homemade dinner delivered between 7:00 PM – 9:00 PM.",
          features: ["4 Light phulkas + 1 Dry sabzi", "Comforting khichdi / dal-rice & kadhi", "Low-oil fresh tempering", "Flexible same-day WhatsApp booking"]
        },
        "lunch-dinner": {
          name: "Lunch + Dinner", badge: "Most Popular", period: "/ day",
          summary: "Complete two-meal daily Gujarati nutrition for working professionals & students.",
          features: ["Both fresh Lunch & Dinner dabbas", "Different sabzi every meal", "Balanced protein, grains & fibre", "Save ₹10 daily vs single orders"]
        },
        "weekly-sub": {
          name: "Weekly Subscription", badge: "6 Days Plan", period: "/ week",
          summary: "Ideal for trying our weekly rotating menu before switching to monthly.",
          features: ["6 Lunch OR 6 Dinner tiffins", "Rotating seasonal sabzi calendar", "Easy pause with 1-day prior notice", "Priority delivery slot"]
        },
        "monthly-sub": {
          name: "Monthly Subscription", badge: "Best Value", period: "/ month",
          summary: "Worry-free 26-meal monthly Gujarati tiffin plan with homemade consistency.",
          features: ["26 Fresh Lunch OR Dinner meals", "Weekly menu shared every Sunday", "Carry-forward up to 4 skipped meals", "Jain & low-spice options available"]
        }
      }
    },

    bulkPage: {
      crumb: "Bulk & Corporate Orders",
      eyebrow: "Group Meals & Catering",
      title: "Bulk & Corporate Gujarati Orders",
      subtitle: "Fresh, hygienic and crowd-pleasing homemade Gujarati meals packaged neatly for offices, corporate teams, workshops, small businesses and family celebrations in Ahmedabad.",
      ctaForm: "Fill Enquiry Form",
      ctaWa: "Instant WhatsApp Enquiry",
      serveEyebrow: "Who We Serve",
      serveTitle: "Wholesome Meals for Every Gathering",
      s1Title: "Offices & Corporate Teams",
      s1Desc: "Scheduled daily office lunch tiffins, client meetings, training lunches and healthy snack boxes.",
      s2Title: "Small Businesses & Clinics",
      s2Desc: "Affordable recurring meal plans for staff teams, showrooms, coaching classes and studios.",
      s3Title: "Events & Family Functions",
      s3Desc: "Homemade Gujarati thalis, pooja prasad meals, dhokla-khandvi platters and festive group dinners.",
      howEyebrow: "How Bulk Ordering Works",
      howTitle: "Simple 3-Step Booking",
      step1Title: "Share Requirement:",
      step1Desc: "Tell us your headcount, date, area and preferred menu items.",
      step2Title: "Get Custom Quote:",
      step2Desc: "We share menu combinations, Jain options and clear pricing on WhatsApp.",
      step3Title: "Fresh On-Time Delivery:",
      step3Desc: "Prepared fresh for your slot in clean, spill-proof packaging.",
      noteTitle: "Important Note",
      note1: "Bulk order availability and delivery charges depend on order quantity, menu customization and delivery location in Ahmedabad.",
      note2: "Please share bulk enquiries at least 24–48 hours in advance so our kitchen can source the freshest ingredients.",
      formTitle: "Bulk & Corporate Enquiry Form",
      formDesc: "Submit your details below to send a neatly formatted enquiry directly to our WhatsApp business team.",
      lblName: "Your Name *",
      phName: "Full name",
      errName: "Please enter your name.",
      lblCompany: "Company / Organization Name",
      phCompany: "Optional for family events",
      lblPhone: "Contact Number *",
      phPhone: "10-digit mobile number",
      errPhone: "Enter a valid 10-digit number.",
      lblEmail: "Email Address",
      phEmail: "you@company.com",
      lblPeople: "Number of People *",
      phPeople: "e.g. 25",
      errPeople: "Enter approximate count.",
      lblSlot: "Lunch / Dinner *",
      slotLunch: "Lunch",
      slotDinner: "Dinner",
      slotSnacks: "Snacks / High Tea",
      slotBoth: "Lunch + Dinner",
      lblDate: "Required Date *",
      errDate: "Select required date.",
      lblLocation: "Delivery Location (Ahmedabad) *",
      phLocation: "Building / Office name, Area & Landmark",
      errLocation: "Please enter delivery location.",
      lblReq: "Food Requirement *",
      phReq: "e.g. 25 Special Gujarati Thalis (10 Jain), 2 kg Khaman Dhokla, spiced chaas...",
      errReq: "Please describe your food requirement.",
      submitBtn: "Send Bulk Enquiry on WhatsApp",
      formErr: "Please complete all required fields including a valid 10-digit contact number.",
      formSuccess: "Enquiry prepared! Opening WhatsApp to send your request directly to our team."
    },

    aboutPage: {
      crumb: "About Us",
      eyebrow: "Our Story • આપણી રસોઈ",
      title: "Bringing Back the Warmth of Ghar Nu Bhojan",
      subtitle: "Born from a simple belief in Ahmedabad: healthy, clean, freshly cooked Gujarati food shouldn't be hard to find on busy days.",
      storyEyebrow: "Why We Started",
      storyTitle: "Started for Everyone Missing Real Homemade Food",
      storyP1: "Across Ahmedabad, students living away from home, busy corporate teams and hardworking families all faced the same everyday problem: outside food tasted either too oily and heavy, or lacked real hygiene and warmth.",
      storyP2: "Satvik Bhojan began with one simple promise — cook every meal the way we cook for our own family. That means fresh morning vegetables, clean kitchen counters, balanced Gujarati flavours, soft wheat rotlis and zero shortcuts.",
      storyP3: "Whether it is a comforting regular lunch dabba, a nostalgic plate of methi thepla with chai, or festive khaman dhokla for your office team, we pour honesty and care into every box that leaves our kitchen.",
      valuesEyebrow: "Mission & Values",
      valuesTitle: "What Guides Every Meal We Cook",
      valuesSubtitle: "Our mission is to make fresh, hygienic and truly nourishing Gujarati food accessible and affordable for everyday Ahmedabad.",
      v1Title: "Health First",
      v1Desc: "Thoughtful low-oil cooking, seasonal vegetables, whole grains and balanced meal portions suited for daily eating.",
      v2Title: "Honest Hygiene",
      v2Desc: "Strict kitchen cleanliness, RO water, trusted grocery brands and transparent FSSAI placeholder until verified.",
      v3Title: "Gujarati Authenticity",
      v3Desc: "Time-tested family recipes capturing the delicate sweet-tangy-spiced harmony of traditional Gujarati cuisine.",
      v4Title: "Warmth & Trust",
      v4Desc: "Direct human communication on WhatsApp, honest delivery timelines and genuine care for every customer.",
      ctaEyebrow: "Taste the Difference",
      ctaTitle: "Experience Your First Homemade Meal Today",
      ctaDesc: "Try a single regular thali, a methi thepla combo or enquire about a weekly tiffin trial — no long-term lock-ins, just warm fresh food straight from our kitchen to your table.",
      ctaBtnWa: "Order First Trial on WhatsApp",
      ctaWaText: "Namaste! I read your story and would love to try a fresh Gujarati meal."
    },

    contactPage: {
      crumb: "Contact Us",
      eyebrow: "Get In Touch",
      title: "We'd Love to Hear From You",
      subtitle: "Have a question about today's sabzi, delivery area, tiffin trial or a corporate lunch order? Message our kitchen team anytime.",
      waTitle: "WhatsApp Business (Fastest)",
      chatWa: "Chat on WhatsApp",
      phoneTitle: "Business Contact Number",
      emailTitle: "Email Address",
      locTitle: "Cloud Kitchen Location",
      formEyebrow: "Send a Message",
      formTitle: "Contact Enquiry Form",
      formDesc: "Fill out the details below and we will open WhatsApp with your message ready to send.",
      lblName: "Your Name *",
      phName: "Full name",
      errName: "Please enter your name.",
      lblPhone: "Mobile Number *",
      phPhone: "10-digit mobile number",
      errPhone: "Enter a valid 10-digit number.",
      lblSubject: "What is this regarding?",
      optOrder: "Daily Food Order",
      optTiffin: "Tiffin Subscription",
      optArea: "Delivery Area Check",
      optBulk: "Bulk / Corporate Order",
      optFeedback: "Feedback / Suggestion",
      lblMessage: "Your Message *",
      phMessage: "Write your question, area or meal requirement here...",
      errMessage: "Please enter a short message.",
      submitBtn: "Send Message via WhatsApp",
      formErr: "Please fill in your name, 10-digit mobile number, and message.",
      formSuccess: "Message ready! Opening WhatsApp to connect with our kitchen team.",
      mapTitle: "Google Maps Location Placeholder",
      mapDesc: "Paste your official Google Maps embed URL into SITE_CONFIG.contact.googleMapsEmbedUrl inside js/config.js to display an interactive kitchen map here.",
      mapBtn: "View Ahmedabad Area on Google Maps"
    },

    cart: {
      title: "Your Food Cart",
      subtitle: "WhatsApp ordering • No advance online payment",
      emptyTitle: "Your tiffin bag is empty",
      emptyDesc: "Explore our fresh Gujarati thalis, soft methi theplas, millet bhakris and homemade snacks.",
      subtotal: "Items Subtotal",
      deliveryCharge: "Delivery Charge",
      deliveryConfirm: "Confirmed on WhatsApp",
      minOrderTag: "Min. order",
      freeSubjectArea: "Free (Subject to area)",
      estimatedTotal: "Estimated Total",
      each: "each",
      minOrderAdd: "Add ₹{diff} more to meet the ₹{min} minimum delivery order.",
      freeEligible: "Eligible for free delivery within {km} km (confirm on WhatsApp).",
      freeProgress: "Add ₹{diff} more for free delivery info within {km} km.",
      detailsHeading: "Delivery Details",
      clearBtn: "Clear Cart",
      lblName: "Full Name *",
      phName: "e.g. Priya Shah",
      errName: "Please enter your name.",
      lblPhone: "Mobile Number *",
      phPhone: "10-digit mobile number",
      errPhone: "Please enter a valid 10-digit mobile number.",
      lblSlot: "Meal Slot *",
      slotLunch: "Lunch",
      slotDinner: "Dinner",
      slotSnacks: "Snacks / All-Day",
      lblTime: "Preferred Time *",
      phTime: "e.g. 1:00 PM",
      errTime: "Add preferred time.",
      lblAddress: "Delivery Address (Ahmedabad) *",
      phAddress: "Flat / House No., Society, Area & Landmark",
      errAddress: "Please enter your delivery address.",
      lblInstr: "Instructions (Optional)",
      phInstr: "e.g. Jain, less spicy, extra chutney",
      submitBtn: "Place Order on WhatsApp",
      note: "Location availability & final delivery charge are confirmed manually on WhatsApp before preparation.",
      errEmpty: "Your cart is empty. Please add at least one item.",
      errFields: "Please fill in all required fields with a valid 10-digit mobile number."
    },

    whatsappTemplates: {
      generic: "Namaste {brand}! I would like to enquire about your fresh Gujarati food menu.",
      order: "Namaste *{brand}*! I would like to place a fresh food order:\n\n*ORDER ITEMS:*\n{items}\n\n*Items Subtotal:* ₹{subtotal}\n*Delivery Charges:* Please confirm based on my location\n\n*CUSTOMER DETAILS:*\n• Name: {name}\n• Mobile: {phone}\n• Meal Slot: {slot}\n• Preferred Time: {time}\n• Delivery Address: {address}\n• Instructions: {instructions}\n\nPlease confirm availability & delivery time. Thank you!",
      noInstructions: "None",
      tiffinPlan: "Namaste {brand}! I want to enquire about the *{plan}* ({price} {period}) tiffin plan in Ahmedabad.",
      tiffinForm: "Namaste *{brand}*! I would like to start a *Tiffin Subscription*:\n\n• Name: {name}\n• Mobile: {phone}\n• Selected Plan: {plan}\n• Delivery Area (Ahmedabad): {area}\n• Dietary Preference / Notes: {notes}\n\nPlease confirm delivery availability & starting date.",
      defaultDiet: "Regular Gujarati Veg",
      bulkForm: "Namaste *{brand}*! I have a *Bulk / Corporate Order Enquiry*:\n\n• Name: {name}\n• Company / Org: {company}\n• Contact Number: {phone}\n• Email: {email}\n• Number of People: {count}\n• Meal Slot: {slot}\n• Required Date: {date}\n• Delivery Location: {location}\n• Food Requirement: {req}\n\nPlease share quotation, menu options & delivery charges. Thank you!",
      defaultCompany: "Individual / Family Event",
      notProvided: "Not provided",
      contactForm: "Namaste *{brand}*! New website enquiry:\n\n• Name: {name}\n• Phone: {phone}\n• Topic: {subject}\n• Message: {message}"
    }
  },

  /* =========================================================
     2. GUJARATI (gu) — ગુજરાતી
     ========================================================= */
  gu: {
    meta: {
      "index.html": {
        title: "સાત્વિક ભોજન | અમદાવાદમાં હેલ્ધી ગુજરાતી ટિફિન અને નાસ્તા ક્લાઉડ કિચન",
        description: "અમદાવાદમાં તાજું, સ્વચ્છ અને ઘર જેવું ગુજરાતી ટિફિન, થાળી, મેથી થેપલા, બાજરી ભાખરી અને નાસ્તા ઓર્ડર કરો. સરળ WhatsApp ઓર્ડરિંગ."
      },
      "menu.html": {
        title: "અમારું મેનૂ | સાત્વિક ભોજન — ગુજરાતી ટિફિન, થેપલા, ભાખરી અને નાસ્તા",
        description: "લંચ-ડિનર ગુજરાતી થાળી, દૈનિક ટિફિન, મેથી થેપલા કોમ્બો, બાજરી અને જુવાર ભાખરી, વેજ મેગી અને ઘરે બનાવેલા ગુજરાતી નાસ્તા જુઓ."
      },
      "tiffin-service.html": {
        title: "દૈનિક અને માસિક ટિફિન સેવા | સાત્વિક ભોજન અમદાવાદ",
        description: "અમદાવાદમાં હેલ્ધી ઘર જેવું લંચ અને ડિનર ટિફિન પ્લાન. દૈનિક, સાપ્તાહિક અને માસિક સબ્સ્ક્રિપ્શન ઉપલબ્ધ."
      },
      "bulk-orders.html": {
        title: "બલ્ક અને કોર્પોરેટ ઓર્ડર્સ | સાત્વિક ભોજન અમદાવાદ",
        description: "ઓફિસ, કોર્પોરેટ ટીમ અને પારિવારિક પ્રસંગો માટે બલ્ક ગુજરાતી થાળી અને નાસ્તા બોક્સ."
      },
      "about.html": {
        title: "અમારા વિશે | સાત્વિક ભોજન — અમારી ગુજરાતી રસોઈની વાર્તા",
        description: "અમદાવાદમાં તાજું, શુદ્ધ અને ઘર જેવું ગુજરાતી ભોજન પહોંચાડવાની સાત્વિક ભોજનની સફર વિશે જાણો."
      },
      "contact.html": {
        title: "સંપર્ક કરો | સાત્વિક ભોજન અમદાવાદ",
        description: "દૈનિક ટિફિન, નાસ્તા, બલ્ક ઓર્ડર કે ડિલિવરી વિસ્તારની માહિતી માટે WhatsApp અથવા ફોન દ્વારા સંપર્ક કરો."
      }
    },

    brand: {
      sub: "અમદાવાદ • ક્લાઉડ કિચન",
      footerSub: "હેલ્ધી ગુજરાતી ક્લાઉડ કિચન",
      footerDesc: "અમદાવાદ, ગુજરાતમાં પ્રેમ અને સ્વચ્છતાથી બનાવેલું તાજું, હેલ્ધી અને ઘર જેવું ગુજરાતી ટિફિન, થાળી અને પરંપરાગત નાસ્તા.",
      madeWith: "અમદાવાદમાં પ્રેમથી બનાવેલું"
    },

    nav: {
      home: "હોમ",
      menu: "અમારું મેનૂ",
      tiffin: "ટિફિન સેવા",
      bulk: "બલ્ક ઓર્ડર્સ",
      about: "અમારા વિશે",
      contact: "સંપર્ક",
      cart: "કાર્ટ",
      language: "ભાષા",
      orderWa: "WhatsApp પર ઓર્ડર કરો"
    },

    strip: {
      home: "અમદાવાદમાં દરરોજ તાજું લંચ અને ડિનર • 100% શુદ્ધ શાકાહારી",
      homeLink: "માસિક ટિફિન પ્લાન ઉપલબ્ધ છે",
      menu: "કાર્ટમાં વાનગી ઉમેરો અને WhatsApp પર તરત ઓર્ડર કન્ફર્મ કરો • ઝીરો કમિશન",
      menuLink: "માસિક ટિફિન જોઈએ છે? પ્લાન જુઓ",
      tiffin: "દરરોજ બદલાતું સાપ્તાહિક ગુજરાતી મેનૂ • તાજું લંચ અને ડિનર ટિફિન",
      tiffinLink: "ડિલિવરી વિસ્તારો જુઓ",
      bulk: "ઓફિસ લંચ • પ્રસંગો • અમદાવાદમાં પારિવારિક કાર્યક્રમો માટે",
      bulkLink: "કસ્ટમ ક્વોટેશન મેળવો",
      about: "અમદાવાદ, ગુજરાતમાં ઘર જેવા પ્રેમથી બનાવેલું",
      aboutLink: "આજનું મેનૂ જુઓ",
      contact: "દૈનિક ઓર્ડર અને ડિલિવરી ચેક માટે WhatsApp પર ઝડપી જવાબ",
      contactLink: "હવે ઓર્ડર કરો"
    },

    common: {
      homeCrumb: "હોમ",
      add: "ઉમેરો",
      viewCart: "કાર્ટ જુઓ",
      pureVeg: "100% શુદ્ધ શાકાહારી",
      pureVegMenu: "શુદ્ધ શાકાહારી મેનૂ",
      exploreMenu: "અમારું મેનૂ જુઓ",
      viewFullMenu: "સંપૂર્ણ મેનૂ જુઓ",
      orderWa: "WhatsApp પર ઓર્ડર કરો",
      askWa: "કિચનને પૂછો",
      quickLinks: "ઝડપી લિંક્સ",
      orderingPlatforms: "ઓર્ડરિંગ પ્લેટફોર્મ્સ",
      contactKitchen: "કિચન સંપર્ક",
      directWaLive: "સીધો WhatsApp (ચાલુ)",
      listingSoon: "ટૂંક સમયમાં ઉપલબ્ધ",
      orderNow: "હવે ઓર્ડર કરો",
      allRights: "સર્વ હક અબાધિત.",
      copyrightSuffix: "અમદાવાદ, ગુજરાત",
      followUs: "સોશિયલ મીડિયા પર ફોલો કરો",
      placeholderToast: "{name} લિંક પ્લેસહોલ્ડર — js/config.js માં અપડેટ કરો",
      platformSoonToast: "{name} પર ટૂંક સમયમાં આવી રહ્યું છે! અત્યારે સીધો WhatsApp પર ઓર્ડર કરો.",
      addedToast: "\"{name}\" તમારા કાર્ટમાં ઉમેરાયું છે.",
      clearedToast: "તમારું કાર્ટ ખાલી કરવામાં આવ્યું છે.",
      openingWaToast: "તમારો ઓર્ડર WhatsApp પર ખુલી રહ્યો છે!"
    },

    hero: {
      eyebrow: "શુદ્ધ ઘર જેવું ગુજરાતી ભોજન • અમદાવાદ",
      titleStart: "ઘર જેવું ગુજરાતી ભોજન, ",
      titleHighlight: "દરરોજ તાજું!",
      lead: "પૌષ્ટિક, સ્વચ્છ અને ઘર જેવી ગુજરાતી થાળી, દૈનિક ટિફિન સેવા અને અસલ ફરસાણ-નાસ્તા — ઓછા તેલમાં અને તાજી સામગ્રી સાથે દરરોજ સવાર-સાંજ તાજું બનાવેલું.",
      trust1: "100% શુદ્ધ શાકાહારી",
      trust2: "ઓછું તેલ, ઘર જેવું",
      trust3: "સ્વચ્છ રસોડું",
      trust4: "દરરોજ તાજું બનાવેલું",
      floatTopTitle: "દરરોજ તાજું બને છે",
      floatTopSub: "લંચ અને ડિનર સ્લોટ",
      floatBottomTitle: "અમદાવાદમાં પસંદગીનું",
      floatBottomSub: "ઓફિસ અને ઘર ટિફિન"
    },

    why: {
      eyebrow: "અમને કેમ પસંદ કરશો",
      title: "પ્રેમ અને પ્રામાણિકતાથી બનાવેલું ઘર જેવું ભોજન",
      subtitle: "અમે માનીએ છીએ કે રોજિંદું ભોજન શરીરને પોષણ અને મનને સંતોષ આપે એવું હોવું જોઈએ — બરાબર ઘરના થાળ જેવું.",
      c1Title: "તાજું બનાવેલું ભોજન",
      c1Desc: "તાજા શાકભાજી, ઘરે બનાવેલા મસાલા અને નરમ ઘઉંના લોટથી નાના બેચમાં દરરોજ તાજું રંધાય છે.",
      c2Title: "સ્વચ્છ રસોડું",
      c2Desc: "સેનિટાઇઝ્ડ કાઉન્ટર, ફિલ્ટર પાણી, ફૂડ-ગ્રેડ પેકિંગ અને સંપૂર્ણ સ્વચ્છતાનું પાલન.",
      c3Title: "હેલ્ધી અને સંતુલિત",
      c3Desc: "ફાઇબર, પ્રોટીન અને અનાજનું યોગ્ય પ્રમાણ, ઓછા તેલમાં — ખાવામાં હલકું અને પૌષ્ટિક.",
      c4Title: "અસલ ગુજરાતી સ્વાદ",
      c4Desc: "દાળ, કઢી, મોસમી શાક, નરમ થેપલા અને ક્રિસ્પી ભાખરીનો પરંપરાગત ઘર જેવો સ્વાદ.",
      c5Title: "વ્યાજબી ભાવ",
      c5Desc: "વિદ્યાર્થીઓ, નોકરિયાત મિત્રો, પરિવારો અને ઓફિસ ટીમો માટે પોકેટ-ફ્રેન્ડલી દર."
    },

    categoriesSection: {
      eyebrow: "અમારી ફૂડ કેટેગરી",
      title: "અમારી રસોઈની વાનગીઓ જુઓ",
      subtitle: "રોજિંદા ટિફિન ડબ્બાથી લઈને સાંજની ચા સાથેના ફરસાણ સુધી — તમારી પસંદ પસંદ કરો."
    },

    bestSellersSection: {
      eyebrow: "બેસ્ટ સેલર્સ",
      title: "અમદાવાદની રોજિંદી પસંદ",
      subtitle: "વાનગીઓ સીધી કાર્ટમાં ઉમેરો અને થોડી સેકંડમાં WhatsApp પર ઓર્ડર મોકલો."
    },

    dailyFresh: {
      eyebrow: "દૈનિક તાજી તૈયારી",
      title: "કોઈ વાસી કે ફરી ગરમ કરેલું ભોજન નહીં. હંમેશા તાજું!",
      desc: "દરેક લંચ અને ડિનર ટિફિન ડિસ્પેચ પહેલાં તાજું તૈયાર થાય છે. આખા અઠવાડિયા દરમિયાન શાક, દાળ અને મેનૂ બદલાતું રહે છે જેથી રોજિંદા ગ્રાહકોને વિવિધતા મળે.",
      lunchTitle: "તાજો લંચ બેચ",
      dinnerTitle: "તાજો ડિનર બેચ",
      ctaPlans: "ટિફિન પ્લાન જુઓ",
      ctaToday: "આજનું મેનૂ પૂછો",
      waText: "નમસ્તે! મહેરબાની કરીને આજનું તાજું લંચ/ડિનર ટિફિન મેનૂ મોકલશો."
    },

    healthyPromise: {
      eyebrow: "હેલ્ધી ફૂડનું વચન",
      title: "રોજ ખાઈ શકાય એવું પૌષ્ટિક અને હલકું ભોજન",
      desc: "બહારની રેસ્ટોરન્ટની ગ્રેવી ભારે તેલ, સોડા અને કૃત્રિમ રંગોથી ભરપૂર હોય છે — અમે બિલકુલ ઉલટો રસ્તો અપનાવીએ છીએ.",
      p1Title: "કૃત્રિમ રંગ કે સોડા નહીં:",
      p1Desc: "ફક્ત શુદ્ધ કુદરતી મસાલા, હળદર, હિંગ અને તાજી કોથમીર.",
      p2Title: "ગુણવત્તાયુક્ત તેલ અને શુદ્ધ મસાલા:",
      p2Desc: "તાજા સીંગતેલથી હલકો વઘાર અને ઘર જેવી સીઝનિંગ.",
      p3Title: "આખું અનાજ અને મોસમી શાકભાજી:",
      p3Desc: "ચક્કીના ઘઉંનો લોટ, બાજરી, જુવાર અને સવારે લીધેલા તાજા શાકભાજી.",
      p4Title: "દરેક થાળી સંતુલિત:",
      p4Desc: "કાર્બ્સ, પ્રોટીનયુક્ત દાળ/કઠોળ, ફાઇબર અને ઠંડક આપતા સલાડ-છાશનો સુંદર સમન્વય.",
      cta: "અમારી વાર્તા વાંચો"
    },

    fssai: {
      statusLabel: "રજિસ્ટ્રેશન પ્રક્રિયામાં છે — પ્લેસહોલ્ડર",
      note: "મંજૂરી મળતાં જ અમારો સત્તાવાર FSSAI નંબર અહીં તરત જ પ્રદર્શિત કરવામાં આવશે. ત્યાં સુધી અમે FSSAI મુજબના સ્વચ્છતા ધોરણોનું કડક પાલન કરીએ છીએ.",
      eyebrow: "ફૂડ સેફ્ટી અને પારદર્શિતા",
      title: "એવી રસોડાની સ્વચ્છતા જેના પર તમે ભરોસો મૂકી શકો",
      desc: "અમે ક્યારેય ખોટા સર્ટિફિકેટ બતાવતા નથી. અહીં અમારું એડિટેબલ FSSAI પ્લેસહોલ્ડર અને રોજિંદા સ્વચ્છતા ધોરણો દર્શાવેલા છે.",
      h1Title: "સ્વચ્છ અને સેનિટાઇઝ્ડ રસોડું",
      h1Desc: "દરરોજ સપાટીની સફાઈ, ઢાંકેલા વાસણો અને અલગ શુદ્ધ શાકાહારી વિભાગ.",
      h2Title: "ફક્ત ફિલ્ટર પાણીનો ઉપયોગ",
      h2Desc: "શાકભાજી ધોવા, લોટ બાંધવા, દાળ, કઢી અને ભાત માટે RO/શુદ્ધ પાણી.",
      h3Title: "સુરક્ષિત ફૂડ પેકિંગ",
      h3Desc: "લીક-પ્રૂફ અને સ્વચ્છ ફૂડ-ગ્રેડ કન્ટેનરમાં વ્યવસ્થિત પેકિંગ.",
      h4Title: "તાજી સામગ્રીનું વચન",
      h4Desc: "એ જ દિવસે લીધેલા શાકભાજી અને વિશ્વસનીય બ્રાન્ડની કરિયાણા સામગ્રી."
    },

    platformsSection: {
      eyebrow: "સરળ ઓર્ડરિંગ",
      title: "તમારા મનપસંદ પ્લેટફોર્મ પરથી ઓર્ડર કરો",
      subtitle: "હાલમાં અમે સીધા WhatsApp પર ઝીરો વધારાના કમિશન સાથે ઓર્ડર સ્વીકારીએ છીએ. પાર્ટનર એપ્સ પર લિસ્ટિંગ ટૂંક સમયમાં શરૂ થશે!",
      menuEyebrow: "ગમે ત્યાંથી ઓર્ડર કરો",
      menuSubtitle: "આજે સીધા WhatsApp પર ઓર્ડર કરો. સત્તાવાર એપ લિંક્સ લાઇવ થયા બાદ ઉમેરવામાં આવશે.",
      items: {
        zomato: { tagline: "અમદાવાદમાં ઝડપી ડિલિવરી" },
        swiggy: { tagline: "તાજું ભોજન તમારા ઘરઆંગણે" },
        magicpin: { tagline: "રોજિંદા કોમ્બો પર શ્રેષ્ઠ ઓફર્સ" },
        ondc: { tagline: "ઓપન નેટવર્ક ડિજિટલ કોમર્સ" },
        whatsapp: { tagline: "ઝીરો કમિશન • સૌથી તાજો ભાવ" }
      }
    },

    testimonialsSection: {
      eyebrow: "ગ્રાહકોનો પ્રેમ",
      title: "અમદાવાદ અમારા વિશે શું કહે છે",
      subtitle: "અમારા ઘર જેવા ગુજરાતી ભોજનનો આનંદ લેતા નોકરિયાત મિત્રો, વિદ્યાર્થીઓ અને પરિવારોના પ્રતિભાવો.",
      list: [
        {
          role: "IT પ્રોફેશનલ, પ્રહલાદ નગર",
          text: "છેલ્લે અમદાવાદમાં એવું ટિફિન મળ્યું જે ખરેખર ઘર જેવું લાગે છે! નરમ રોટલી, બિલકુલ ભારે તેલ નહીં અને દરરોજ નવું શાક. રોજ ખાધા પછી પણ પેટ હલકું રહે છે."
        },
        {
          role: "CA ફર્મ મેનેજર, નવરંગપુરા",
          text: "અમારી ઓફિસ મીટિંગ માટે 22 ગુજરાતી થાળી મંગાવી હતી. ભોજન ગરમ અને સરસ પેક થઈને આવ્યું અને બધાને ખમણ-ઢોકળા અને કઢી ખૂબ ગમ્યા."
        },
        {
          role: "આર્કિટેક્ટ, સેટેલાઇટ",
          text: "તેમનો મેથી થેપલા + દહીં કોમ્બો અને સ્ટીમ્ડ દૂધી મુઠિયા મારી સાંજની પસંદ છે. એકદમ સ્વચ્છ પેકિંગ અને અસલ ઘર જેવો સ્વાદ."
        },
        {
          role: "MBA વિદ્યાર્થી, વસ્ત્રાપુર",
          text: "ઘરથી દૂર રહીને બાજરીની ભાખરી અને ખીચડી-કઢીની બહુ યાદ આવતી હતી. સાત્વિક ભોજનનો માસિક ડિનર પ્લાન ખરેખર વ્યાજબી અને મમ્મીના હાથ જેવો છે."
        }
      ]
    },

    bulkBanner: {
      badge: "કોર્પોરેટ અને પ્રસંગ કેટરિંગ",
      title: "ઓફિસ લંચ, ટીમ મીટિંગ કે પારિવારિક પ્રસંગનું આયોજન છે?",
      desc: "અમદાવાદમાં 10 થી 200+ લોકો માટે બલ્ક ગુજરાતી થાળી, કોર્પોરેટ ટિફિન, થેપલા નાસ્તા બોક્સ અને તાજા ફરસાણ તૈયાર કરીએ છીએ. ઉપલબ્ધતા અને ડિલિવરી ચાર્જ જથ્થા અને વિસ્તાર પર આધાર રાખે છે.",
      ctaQuote: "બલ્ક ક્વોટેશન મેળવો",
      ctaWa: "WhatsApp પૂછપરછ",
      waText: "નમસ્તે! મારે અમદાવાદમાં બલ્ક / કોર્પોરેટ ગુજરાતી ફૂડ ઓર્ડર વિશે પૂછપરછ કરવી છે."
    },

    kitchenSection: {
      eyebrow: "પડદા પાછળ",
      title: "અમારા રસોડાની એક ઝલક",
      subtitle: "સારું ભોજન સ્વચ્છ રસોડાથી શરૂ થાય છે. જુઓ કે અમે તમારી મનપસંદ ગુજરાતી વાનગીઓ તાજગી, કાળજી અને સંપૂર્ણ સ્વચ્છતા સાથે કેવી રીતે બનાવીએ છીએ.",
      featuredBadge: "ખાસ ટૂર",
      playVideo: "વિડિયો ચલાવો",
      galleryTitle: "કિચન વિડિયો ગેલેરી",
      gallerySubtitle: "અમારી દૈનિક રસોઈ, સ્વચ્છતાના નિયમો અને પેકિંગ પ્રક્રિયાના ટૂંકા વિડિયો જુઓ.",
      viewAllVideos: "બધા વિડિયો જુઓ",
      showFewer: "ઓછા વિડિયો બતાવો",
      photoEyebrow: "રસોડાની સાચી ઝલક",
      photoTitle: "અમારા રસોડાની ફોટો ગેલેરી",
      photoSubtitle: "મોટો ફોટો જોવા કોઈપણ ફોટો પર ક્લિક કરો. js/kitchen-gallery.js માં તમારા સાચા કિચન ફોટા ક્યારેય પણ બદલી શકો છો.",
      closeBtn: "બંધ કરો",
      placeholderTitle: "સાચો કિચન વિડિયો ટૂંક સમયમાં આવશે",
      placeholderDesc: "અમે ફક્ત સાચા રસોડાના વિડિયો જ શેર કરીએ છીએ — કોઈ સ્ટોક વિડિયો નહીં. તમારો કમ્પ્રેસ્ડ MP4 અપલોડ કરી js/kitchen-gallery.js માં લિંક મૂકો.",
      placeholderFormat: "MP4 (H.264) • YouTube • Reels સપોર્ટેડ",
      authenticityNote: "નોંધ: અમારા સાચા કિચન શૂટના MP4 વિડિયો અપલોડ થાય ત્યાં સુધી પ્લેસહોલ્ડર બતાવેલા છે."
    },

    menuPage: {
      eyebrow: "100% શુદ્ધ શાકાહારી • તાજું બનાવેલું",
      title: "અમારું તાજું ગુજરાતી મેનૂ જુઓ",
      subtitle: "પૌષ્ટિક લંચ-ડિનર થાળી, નરમ થેપલા, હેલ્ધી મિલેટ ભાખરી, મેગી બાઉલ અને અસલ ગુજરાતી નાસ્તા. બતાવેલા ભાવ પ્રારંભિક અને એડિટેબલ છે.",
      searchPlaceholder: "થાળી, થેપલા, ભાખરી, ઢોકળા, મેગી શોધો...",
      showingCount: "{cat} માં {count} વાનગીઓ બતાવી રહ્યા છીએ",
      dishSingle: "વાનગી",
      dishPlural: "વાનગીઓ",
      allCategories: "બધી કેટેગરી",
      noResultsTitle: "તમારી શોધ મુજબ કોઈ વાનગી મળી નથી",
      noResultsDesc: "\"થેપલા\", \"થાળી\", \"ભાખરી\", \"મેગી\" અથવા \"ઢોકળા\" શોધી જુઓ.",
      resetBtn: "ફિલ્ટર રીસેટ કરો",
      jainTitle: "જૈન ભોજન કે ઓછું તીખું જોઈએ છે?",
      jainDesc: "વિનંતી પર કાંદા-લસણ વગરનું (જૈન) અને ઓછું તીખું ભોજન ઉપલબ્ધ છે. WhatsApp ઓર્ડર મોકલતા પહેલાં કાર્ટમાં સૂચના લખી દો!",
      jainWaText: "નમસ્તે! મારે જૈન / કસ્ટમાઇઝ્ડ ગુજરાતી ભોજન વિશે પૂછવું છે."
    },

    homeCategories: {
      "gujarati-tiffin": { title: "ગુજરાતી ટિફિન", subtitle: "પૌષ્ટિક લંચ અને ડિનર થાળી", badge: "દરરોજ તાજું" },
      "thepla-combos": { title: "થેપલા અને કોમ્બો", subtitle: "નરમ મેથી અને મસાલા થેપલા", badge: "આખો દિવસ" },
      "bhakri-combos": { title: "ભાખરી અને કોમ્બો", subtitle: "બાજરી, જુવાર અને ઘઉં ભાખરી", badge: "હેલ્ધી મિલેટ" },
      "maggi-combos": { title: "મેગી અને કોમ્બો", subtitle: "ગરમાગરમ મસાલા મેગી બાઉલ", badge: "સાંજની પસંદ" },
      "gujarati-snacks": { title: "ગુજરાતી નાસ્તા", subtitle: "ઢોકળા, ખાંડવી, હાંડવો અને વધુ", badge: "ઘર જેવું" },
      "seasonal-special": { title: "ખાસ મોસમી વાનગી", subtitle: "ઊંધિયું, લીલવા કચોરી અને સ્પેશિયલ", badge: "મર્યાદિત સમય" }
    },

    menuCategories: {
      "all": "બધી વાનગીઓ",
      "tiffin-lunch": "ગુજરાતી ટિફિન – લંચ",
      "tiffin-dinner": "ગુજરાતી ટિફિન – ડિનર",
      "thepla": "થેપલા અને કોમ્બો",
      "bhakri": "ભાખરી અને કોમ્બો",
      "maggi": "મેગી અને કોમ્બો",
      "snacks": "ગુજરાતી નાસ્તા"
    },

    menuTags: {
      "Daily Fresh": "દરરોજ તાજું",
      "Bestseller": "બેસ્ટ સેલર",
      "Office Friendly": "ઓફિસ ફ્રેન્ડલી",
      "Value Plan": "વેલ્યૂ પ્લાન",
      "Easy to Digest": "પચવામાં હલકું",
      "Family Favourite": "પરિવારની પસંદ",
      "Dinner Dabba": "ડિનર ડબ્બો",
      "Best Value": "શ્રેષ્ઠ બચત",
      "Light": "હલકું",
      "Flavourful": "સ્વાદિષ્ટ",
      "Combo": "કોમ્બો",
      "Classic Pair": "ક્લાસિક જોડી",
      "Morning Fav": "સવારની પસંદ",
      "Gluten-Free": "ગ્લુટેન-ફ્રી",
      "High Fibre": "હાઈ ફાઇબર",
      "Crispy": "ક્રિસ્પી",
      "Light Dinner": "હલકું ડિનર",
      "Quick Bite": "ઝડપી નાસ્તો",
      "Spicy Mild": "મધ્યમ તીખું",
      "Veggie Loaded": "શાકભાજીથી ભરપૂર",
      "Kids Fav": "બાળકોની પસંદ",
      "Steamed": "બાફેલું",
      "Low Oil": "ઓછું તેલ",
      "Baked": "બેક્ડ",
      "Healthy": "હેલ્ધી",
      "Weekend Special": "વીકેન્ડ સ્પેશિયલ",
      "Zero Fry": "તળ્યા વગરનું",
      "Seasonal": "મોસમી"
    },

    units: {
      "/month": "/મહિને"
    },

    menuItems: {
      "lunch-regular-thali": { name: "રેગ્યુલર ગુજરાતી થાળી (લંચ)", description: "4 નરમ ઘઉંની રોટલી, 1 મોસમી શાક, ગુજરાતી દાળ, ભાત, તાજું સલાડ અને અથાણું." },
      "lunch-special-thali": { name: "સ્પેશિયલ ગુજરાતી થાળી (લંચ)", description: "5 ઘી વાળી રોટલી, 2 શાક (મોસમી + કઠોળ/પનીર), દાળ, કઢી, જીરા રાઇસ, ફરસાણ, મીઠાઈ, સલાડ અને છાશ." },
      "lunch-daily-tiffin": { name: "દૈનિક લંચ ટિફિન", description: "તાજી રોટલી, ઘર જેવું શાક, દાળ-ભાત, સલાડ અને મસાલા છાશ સાથે સંતુલિત ઓફિસ લંચ ડબ્બો." },
      "lunch-monthly-sub": { name: "માસિક લંચ સબ્સ્ક્રિપ્શન", description: "દર અઠવાડિયે બદલાતા મેનૂ સાથે 26 તાજા ગુજરાતી લંચ ટિફિન. અગાઉ જાણ કરીને સરળતાથી સ્કિપ કરી શકો." },

      "dinner-regular-thali": { name: "રેગ્યુલર ગુજરાતી થાળી (ડિનર)", description: "4 હલકા ફુલકા, સૂકું મોસમી શાક, ખીચડી અથવા દાળ-ભાત, કઢી, કચુંબર સલાડ અને અથાણું." },
      "dinner-special-thali": { name: "સ્પેશિયલ ગુજરાતી થાળી (ડિનર)", description: "5 નરમ રોટલી, 2 સ્વાદિષ્ટ શાક, મસાલા ખીચડી, કઢી, શેકેલો પાપડ, ઘરે બનાવેલી મીઠાઈ અને સલાડ." },
      "dinner-daily-tiffin": { name: "દૈનિક ડિનર ટિફિન", description: "ઓછા તેલમાં ઘર જેવા વઘાર સાથે દરરોજ સાંજે તાજો અને હલકો ડિનર ડબ્બો." },
      "dinner-monthly-sub": { name: "માસિક ડિનર સબ્સ્ક્રિપ્શન", description: "અમદાવાદના સર્વિસેબલ વિસ્તારોમાં દરરોજ સાંજે ગરમાગરમ 26 ડિનર ટિફિન." },

      "thepla-plain": { name: "પ્લેન થેપલા (4 નંગ)", description: "શુદ્ધ તેલમાં હળવા શેકેલા નરમ ઘઉંના થેપલા — હલકા ભોજન કે મુસાફરી માટે ઉત્તમ." },
      "thepla-methi": { name: "મેથી થેપલા (4 નંગ)", description: "તાજી મેથી, હળદર, તલ અને હળવા ગુજરાતી મસાલાથી બનાવેલા અમારા ખાસ નરમ થેપલા." },
      "thepla-masala": { name: "મસાલા થેપલા (4 નંગ)", description: "આદુ, લીલા મરચાં, અજમો અને કોથમીરના ચટાકેદાર સ્વાદ સાથે બનાવેલા ઘર જેવા મસાલા થેપલા." },
      "thepla-curd-combo": { name: "થેપલા + દહીં કોમ્બો", description: "4 તાજા મેથી અથવા મસાલા થેપલા, ઠંડું ઘાટું ઘરેલું દહીં અને લીલા મરચાનું અથાણું." },
      "thepla-pickle-combo": { name: "થેપલા + અથાણું કોમ્બો", description: "4 ગરમાગરમ થેપલા સાથે ચટાકેદાર ઘરેલું કેરીનું અથાણું અથવા ગળ્યું છુંદું." },
      "thepla-chai-combo": { name: "થેપલા + ચા કોમ્બો", description: "3 નરમ મેથી થેપલા સાથે આદુ-એલચીની સુગંધિત મસાલા ચા." },

      "bhakri-bajra": { name: "બાજરી ભાખરી (2 નંગ)", description: "તવા પર ક્રિસ્પી શેકેલી દેશી બાજરીની ભાખરી, વૈકલ્પિક દેશી ઘી સાથે." },
      "bhakri-jowar": { name: "જુવાર ભાખરી (2 નંગ)", description: "ઘઉંના લોટ વગર પૌષ્ટિક અને પચવામાં હલકી તાજી જુવારની ભાખરી." },
      "bhakri-wheat": { name: "ઘઉં ભાખરી (2 નંગ)", description: "ધીમા તાપે શેકેલી બિસ્કિટ જેવી ક્રિસ્પી પરંપરાગત ગુજરાતી ઘઉંની ભાખરી." },
      "bhakri-sabzi-combo": { name: "ભાખરી + શાક કોમ્બો", description: "પસંદગીની 2 બાજરી, જુવાર અથવા ઘઉંની ભાખરી સાથે ગરમ મોસમી શાક, કાંદા, ગોળ અને મરચું." },
      "bhakri-curd-combo": { name: "ભાખરી + દહીં કોમ્બો", description: "2 તાજી શેકેલી ભાખરી સાથે ઘાટું દહીં, સૂકી લસણની ચટણી અને ગોળ." },

      "maggi-regular": { name: "રેગ્યુલર મેગી", description: "તાજી કોથમીર અને હળવા બટર સાથે સ્વચ્છ રીતે બનાવેલી ક્લાસિક હોમસ્ટાઇલ મેગી." },
      "maggi-masala": { name: "મસાલા મેગી", description: "સુગંધિત વઘાર મસાલા અને તાજી લીલી વનસ્પતિઓ સાથે ડબલ-ફ્લેવર મસાલા મેગી." },
      "maggi-veg": { name: "વેજીટેબલ મેગી", description: "સ્વીટ કોર્ન, ગાજર, લીલા વટાણા, કેપ્સિકમ અને ટામેટાંથી ભરપૂર ગરમાગરમ મેગી." },
      "maggi-cheese": { name: "ચીઝ મેગી", description: "ઓગાળેલા ચીઝ અને ઓરેગાનો સાથે ક્રીમી વેજીટેબલ મસાલા મેગી." },
      "maggi-beverage-combo": { name: "મેગી + બેવરેજ કોમ્બો", description: "વેજીટેબલ કે મસાલા મેગી સાથે મસાલા ચા, મસાલા છાશ કે લેમન કૂલર." },

      "snack-dhokla": { name: "ખમણ ઢોકળા (250g)", description: "રાઈ, મીઠો લીમડો, કોપરું અને લીલી ચટણી સાથે વઘારેલા પોચા-જાળીદાર સોનેરી ખમણ ઢોકળા." },
      "snack-khandvi": { name: "ખાંડવી (200g)", description: "તલ, તાજું કોપરું અને કોથમીરથી સજાવેલા મોંમાં ઓગળી જાય એવા ચણાના લોટના ખાંડવી રોલ્સ." },
      "snack-handvo": { name: "ગુજરાતી હાંડવો (2 પીસ)", description: "દૂધી, દાળ-ચોખા અને ક્રિસ્પી તલની સપાટી સાથે બેક કરેલો પૌષ્ટિક હાંડવો, લીલી ચટણી સાથે." },
      "snack-muthiya": { name: "દૂધી મુઠિયા (250g)", description: "રાઈ અને તલના હલકા વઘાર સાથે બાફેલા ઘઉંના લોટ અને દૂધીના હેલ્ધી મુઠિયા." },
      "snack-fafda": { name: "તાજા ફાફડા (150g)", description: "પપૈયાના સંભારા, ગરમ કઢી ચટણી અને તળેલા મરચા સાથે ક્રિસ્પી ફાફડા." },
      "snack-khakhra": { name: "હાથે બનાવેલા ખાખરા પેક (200g)", description: "ચા સાથે ગિલ્ટ-ફ્રી નાસ્તા માટે ક્રિસ્પી શેકેલા મેથી અને મસાલા ખાખરા." },
      "snack-seasonal": { name: "મોસમી ગુજરાતી સ્પેશિયલ (ઊંધિયું / ફરસાણ)", description: "શિયાળુ ઊંધિયું, લીલવા કચોરી કે તહેવારનું ખાસ ફરસાણ. આજનું સ્પેશિયલ WhatsApp પર પૂછો!" }
    },

    tiffinPage: {
      crumb: "ટિફિન સેવા",
      eyebrow: "દૈનિક અને માસિક ટિફિન",
      title: "અમદાવાદમાં હેલ્ધી ઘર જેવું ટિફિન પ્લાન",
      subtitle: "નોકરિયાત મિત્રો, વિદ્યાર્થીઓ, વડીલો અને વ્યસ્ત પરિવારો માટે દરરોજ સ્વચ્છ, હલકું અને તાજું ગુજરાતી ભોજન.",
      ctaPlans: "સબ્સ્ક્રિપ્શન પ્લાન જુઓ",
      ctaEnquiry: "ટિફિન પૂછપરછ કરો",
      plansEyebrow: "લવચીક પ્લાન",
      plansTitle: "તમારી જરૂરિયાત મુજબ પ્લાન પસંદ કરો",
      plansSubtitle: "નીચે આપેલા ભાવ એડિટેબલ પ્લેસહોલ્ડર દર છે. અંતિમ ડિલિવરી ચાર્જ અંતર પર આધાર રાખે છે.",
      subscribeBtn: "WhatsApp પર સબ્સ્ક્રાઇબ કરો",
      benefitsEyebrow: "સબ્સ્ક્રાઇબર ફાયદા",
      benefitsTitle: "ગ્રાહકો અમારી સાથે કેમ જોડાયેલા રહે છે",
      b1Title: "બદલાતું સાપ્તાહિક મેનૂ",
      b1Desc: "દરરોજ નવા મોસમી શાક અને દાળ/કઢી/કઠોળની વિવિધતા જેથી ભોજન કંટાળાજનક ન લાગે.",
      b2Title: "સરળ સ્કિપ અને પોઝ",
      b2Desc: "બહારગામ જવાનું હોય તો એક દિવસ પહેલાં WhatsApp પર જાણ કરી ટિફિન પોઝ કરો.",
      b3Title: "ઓછા તેલમાં ઘર જેવું",
      b3Desc: "તમારા ઘરની રસોઈ જેવું હલકું અને રોજિંદા આરોગ્ય માટે ઉત્તમ.",
      b4Title: "જૈન વિકલ્પ ઉપલબ્ધ",
      b4Desc: "માસિક અને સાપ્તાહિક ગ્રાહકો માટે કાંદા-લસણ વગરનો જૈન વિકલ્પ ઉપલબ્ધ.",
      delivEyebrow: "ડિલિવરી માહિતી",
      delivTitle: "સર્વિસેબલ વિસ્તારમાં વિશ્વસનીય ડિલિવરી",
      delivDesc: "ભોજન ગરમ અને તાજું પહોંચે તે માટે અમે ફક્ત અમારા નક્કી કરેલા વિસ્તારમાં જ ડિલિવરી કરીએ છીએ. WhatsApp પર તમારું લોકેશન ચેક કરીને કન્ફર્મ કરવામાં આવે છે.",
      statRadius: "ડિલિવરી ત્રિજ્યા",
      statRadiusSub: "config.js માં બદલી શકાય",
      statMin: "લઘુતમ ઓર્ડર",
      statMinSub: "સિંગલ ડિલિવરી માટે",
      statBase: "બેઝ ડિલિવરી ફી",
      statBaseSub: "અંતર મુજબ",
      statPickup: "સેલ્ફ-પિકઅપ",
      statPickupVal: "ઉપલબ્ધ",
      statPickupSub: "અગાઉ જાણ કરીને",
      areasHeading: "ઉદાહરણ તરીકે નજીકના વિસ્તારો (WhatsApp પર કન્ફર્મ કરો):",
      delivDisclaimer: "અમે અમારા સર્વિસેબલ વિસ્તારની બહાર ડિલિવરીનું વચન આપતા નથી. ડિલિવરી ચાર્જ અંતર મુજબ લાગુ પડશે.",
      formEyebrow: "ઝડપી નોંધણી",
      formTitle: "WhatsApp પર પૂછપરછ / સબ્સ્ક્રાઇબ કરો",
      formDesc: "તમારો વિસ્તાર અને પસંદનો પ્લાન જણાવો — અમે ડિલિવરી ચેક કરીને આ અઠવાડિયાનું મેનૂ મોકલીશું.",
      lblName: "પૂરું નામ *",
      phName: "તમારું પૂરું નામ",
      errName: "મહેરબાની કરીને તમારું નામ લખો.",
      lblPhone: "WhatsApp / મોબાઇલ નંબર *",
      phPhone: "10 અંકનો મોબાઇલ નંબર",
      errPhone: "માન્ય 10 અંકનો નંબર લખો.",
      lblPlan: "ટિફિન પ્લાન પસંદ કરો *",
      lblArea: "ડિલિવરી વિસ્તાર અને લેન્ડમાર્ક (અમદાવાદ) *",
      phArea: "દા.ત. નવરંગપુરા, કોમર્સ છ રસ્તા પાસે",
      errArea: "મહેરબાની કરીને તમારો વિસ્તાર લખો.",
      lblNotes: "ખાસ સૂચના / શરૂઆતની તારીખ (વૈકલ્પિક)",
      phNotes: "દા.ત. જૈન ભોજન, ઓછું તીખું, સોમવારથી શરૂ",
      submitBtn: "WhatsApp પર ઉપલબ્ધતા કન્ફર્મ કરો",
      formErr: "મહેરબાની કરીને નામ, 10 અંકનો મોબાઇલ નંબર અને વિસ્તાર સાચો ભરો.",
      formSuccess: "વિનંતી તૈયાર છે! વિસ્તાર કન્ફર્મ કરવા WhatsApp ખુલી રહ્યું છે.",
      plans: {
        "daily-lunch": {
          name: "દૈનિક લંચ", badge: "ટ્રાયલ ફ્રેન્ડલી", period: "/ ટિફિન",
          summary: "બપોરે 12:00 થી 2:00 વચ્ચે તાજો ઘર જેવો લંચ ડબ્બો.",
          features: ["4 નરમ ઘઉંની રોટલી + 1 મોસમી શાક", "ગુજરાતી દાળ અને ભાત", "તાજું સલાડ અને મસાલા છાશ", "કોઈ બંધન નહીં — જરૂર મુજબ ઓર્ડર"]
        },
        "daily-dinner": {
          name: "દૈનિક ડિનર", badge: "હલકું અને ગરમ", period: "/ ટિફિન",
          summary: "સાંજે 7:00 થી 9:00 વચ્ચે પચવામાં હલકું ઘર જેવું ડિનર.",
          features: ["4 હલકા ફુલકા + 1 સૂકું શાક", "ખીચડી / દાળ-ભાત અને કઢી", "ઓછા તેલમાં તાજો વઘાર", "તે જ દિવસે WhatsApp બુકિંગ"]
        },
        "lunch-dinner": {
          name: "લંચ + ડિનર", badge: "સૌથી લોકપ્રિય", period: "/ દિવસ",
          summary: "નોકરિયાત અને વિદ્યાર્થીઓ માટે બંને સમયનું સંપૂર્ણ ગુજરાતી પોષણ.",
          features: ["તાજો લંચ અને ડિનર બંને ડબ્બા", "દરેક સમયે અલગ શાક", "પ્રોટીન, અનાજ અને ફાઇબરનું સંતુલન", "સિંગલ ઓર્ડર કરતાં દરરોજ ₹10 બચત"]
        },
        "weekly-sub": {
          name: "સાપ્તાહિક સબ્સ્ક્રિપ્શન", badge: "6 દિવસનો પ્લાન", period: "/ અઠવાડિયે",
          summary: "માસિક પ્લાન પહેલાં અમારું સાપ્તાહિક મેનૂ અજમાવવા માટે શ્રેષ્ઠ.",
          features: ["6 લંચ અથવા 6 ડિનર ટિફિન", "બદલાતું મોસમી શાક કેલેન્ડર", "1 દિવસ પહેલાં જાણ કરી સરળ પોઝ", "પ્રાથમિકતા ડિલિવરી સ્લોટ"]
        },
        "monthly-sub": {
          name: "માસિક સબ્સ્ક્રિપ્શન", badge: "શ્રેષ્ઠ બચત", period: "/ મહિને",
          summary: "ઘર જેવા સાતત્ય સાથે 26 તાજા ગુજરાતી ટિફિનનો નિશ્ચિંત માસિક પ્લાન.",
          features: ["26 તાજા લંચ અથવા ડિનર ટિફિન", "દર રવિવારે સાપ્તાહિક મેનૂ", "4 સ્કિપ કરેલા ટિફિન આગળ વધે", "જૈન અને ઓછું તીખું વિકલ્પ"]
        }
      }
    },

    bulkPage: {
      crumb: "બલ્ક અને કોર્પોરેટ ઓર્ડર્સ",
      eyebrow: "ગ્રુપ ભોજન અને કેટરિંગ",
      title: "બલ્ક અને કોર્પોરેટ ગુજરાતી ઓર્ડર્સ",
      subtitle: "અમદાવાદમાં ઓફિસો, કોર્પોરેટ ટીમો, નાના વ્યવસાયો અને પારિવારિક પ્રસંગો માટે સ્વચ્છ અને તાજું ગુજરાતી ભોજન.",
      ctaForm: "પૂછપરછ ફોર્મ ભરો",
      ctaWa: "તરત WhatsApp પૂછપરછ",
      serveEyebrow: "અમે કોને સેવા આપીએ છીએ",
      serveTitle: "દરેક પ્રસંગ માટે પૌષ્ટિક ભોજન",
      s1Title: "ઓફિસો અને કોર્પોરેટ ટીમો",
      s1Desc: "નિયમિત ઓફિસ લંચ ટિફિન, ક્લાયન્ટ મીટિંગ, ટ્રેનિંગ લંચ અને હેલ્ધી નાસ્તા બોક્સ.",
      s2Title: "નાના વ્યવસાયો અને ક્લિનિક્સ",
      s2Desc: "સ્ટાફ ટીમો, શોરૂમ, કોચિંગ ક્લાસ અને સ્ટુડિયો માટે વ્યાજબી મીલ પ્લાન્સ.",
      s3Title: "પ્રસંગો અને પારિવારિક ફંક્શન",
      s3Desc: "ઘર જેવી ગુજરાતી થાળી, પૂજા પ્રસાદ ભોજન, ઢોકળા-ખાંડવી પ્લેટર અને ડિનર.",
      howEyebrow: "બલ્ક ઓર્ડર કેવી રીતે કરવો",
      howTitle: "સરળ 3-સ્ટેપ બુકિંગ",
      step1Title: "જરૂરિયાત જણાવો:",
      step1Desc: "લોકોની સંખ્યા, તારીખ, વિસ્તાર અને પસંદની વાનગીઓ જણાવો.",
      step2Title: "કસ્ટમ ક્વોટેશન મેળવો:",
      step2Desc: "અમે WhatsApp પર મેનૂ, જૈન વિકલ્પ અને સ્પષ્ટ ભાવ મોકલીશું.",
      step3Title: "સમયસર તાજી ડિલિવરી:",
      step3Desc: "સ્વચ્છ અને લીક-પ્રૂફ પેકિંગમાં તમારા સ્લોટ માટે તાજું તૈયાર.",
      noteTitle: "મહત્વની નોંધ",
      note1: "બલ્ક ઓર્ડરની ઉપલબ્ધતા અને ડિલિવરી ચાર્જ જથ્થા, મેનૂ કસ્ટમાઇઝેશન અને અમદાવાદના લોકેશન પર આધાર રાખે છે.",
      note2: "મહેરબાની કરીને ઓછામાં ઓછા 24–48 કલાક અગાઉ જાણ કરો જેથી તાજી સામગ્રી મળી શકે.",
      formTitle: "બલ્ક અને કોર્પોરેટ પૂછપરછ ફોર્મ",
      formDesc: "નીચે વિગતો ભરો અને સીધી WhatsApp પર અમારી ટીમને મોકલો.",
      lblName: "તમારું નામ *",
      phName: "પૂરું નામ",
      errName: "મહેરબાની કરીને નામ લખો.",
      lblCompany: "કંપની / સંસ્થાનું નામ",
      phCompany: "પારિવારિક પ્રસંગ માટે વૈકલ્પિક",
      lblPhone: "સંપર્ક નંબર *",
      phPhone: "10 અંકનો મોબાઇલ નંબર",
      errPhone: "માન્ય 10 અંકનો નંબર લખો.",
      lblEmail: "ઈમેલ એડ્રેસ",
      phEmail: "you@company.com",
      lblPeople: "લોકોની સંખ્યા *",
      phPeople: "દા.ત. 25",
      errPeople: "અંદાજિત સંખ્યા લખો.",
      lblSlot: "લંચ / ડિનર *",
      slotLunch: "લંચ",
      slotDinner: "ડિનર",
      slotSnacks: "નાસ્તો / હાઈ-ટી",
      slotBoth: "લંચ + ડિનર",
      lblDate: "જરૂરી તારીખ *",
      errDate: "તારીખ પસંદ કરો.",
      lblLocation: "ડિલિવરી લોકેશન (અમદાવાદ) *",
      phLocation: "બિલ્ડિંગ / ઓફિસ નામ, વિસ્તાર અને લેન્ડમાર્ક",
      errLocation: "મહેરબાની કરીને લોકેશન લખો.",
      lblReq: "ભોજનની જરૂરિયાત *",
      phReq: "દા.ત. 25 સ્પેશિયલ ગુજરાતી થાળી (10 જૈન), 2 કિલો ખમણ ઢોકળા, મસાલા છાશ...",
      errReq: "મહેરબાની કરીને જરૂરિયાત લખો.",
      submitBtn: "WhatsApp પર બલ્ક પૂછપરછ મોકલો",
      formErr: "મહેરબાની કરીને બધી જરૂરી વિગતો અને માન્ય 10 અંકનો નંબર ભરો.",
      formSuccess: "પૂછપરછ તૈયાર છે! WhatsApp ખુલી રહ્યું છે."
    },

    aboutPage: {
      crumb: "અમારા વિશે",
      eyebrow: "અમારી વાર્તા • આપણી રસોઈ",
      title: "ઘરના ભોજનની હૂંફ ફરી પાછી લાવી રહ્યા છીએ",
      subtitle: "અમદાવાદમાં એક સરળ વિચાર સાથે શરૂઆત: વ્યસ્ત દિવસોમાં પણ સ્વચ્છ, હેલ્ધી અને તાજું ગુજરાતી ભોજન સરળતાથી મળવું જોઈએ.",
      storyEyebrow: "અમે કેમ શરૂઆત કરી",
      storyTitle: "જે સૌ ઘરના અસલ ભોજનને યાદ કરે છે તેમના માટે",
      storyP1: "અમદાવાદમાં ઘરથી દૂર રહેતા વિદ્યાર્થીઓ, વ્યસ્ત કોર્પોરેટ ટીમો અને પરિવારોને એક જ સમસ્યા હતી: બહારનું ભોજન વધારે તેલવાળું અને ભારે લાગતું હતું, અથવા સ્વચ્છતાનો અભાવ હતો.",
      storyP2: "સાત્વિક ભોજનની શરૂઆત એક સાદા વચન સાથે થઈ — દરેક ભોજન અમારા પોતાના પરિવાર માટે બનાવીએ એ રીતે જ બનાવવું. એટલે તાજા શાકભાજી, સ્વચ્છ રસોડું, સંતુલિત ગુજરાતી સ્વાદ અને નરમ ઘઉંની રોટલી.",
      storyP3: "પછી એ રોજનો લંચ ડબ્બો હોય, ચા સાથે મેથી થેપલા હોય કે ઓફિસ ટીમ માટે ખમણ-ઢોકળા — દરેક બોક્સમાં અમે પ્રામાણિકતા અને પ્રેમ પીરસીએ છીએ.",
      valuesEyebrow: "મિશન અને મૂલ્યો",
      valuesTitle: "અમારા દરેક ભોજનનો આધાર",
      valuesSubtitle: "અમદાવાદના દરેક ઘર અને ઓફિસ સુધી હેલ્ધી, સ્વચ્છ અને વ્યાજબી ગુજરાતી ભોજન પહોંચાડવું એ જ અમારું લક્ષ્ય છે.",
      v1Title: "આરોગ્ય પ્રથમ",
      v1Desc: "ઓછા તેલમાં રસોઈ, મોસમી શાકભાજી, આખું અનાજ અને રોજ ખાઈ શકાય એવું સંતુલિત પ્રમાણ.",
      v2Title: "પ્રામાણિક સ્વચ્છતા",
      v2Desc: "કડક સફાઈ, RO પાણી, વિશ્વસનીય સામગ્રી અને પારદર્શક FSSAI પ્લેસહોલ્ડર.",
      v3Title: "ગુજરાતી અસલિયત",
      v3Desc: "ખાટા-મીઠા-તીખા સ્વાદના અનોખા સમન્વયવાળી પારંપારિક પારિવારિક વાનગીઓ.",
      v4Title: "હૂંફ અને વિશ્વાસ",
      v4Desc: "WhatsApp પર સીધો સંવાદ, સાચો ડિલિવરી સમય અને દરેક ગ્રાહક પ્રત્યે કાળજી.",
      ctaEyebrow: "સ્વાદનો અનુભવ કરો",
      ctaTitle: "આજે જ તમારું પહેલું ઘર જેવું ભોજન મંગાવો",
      ctaDesc: "એક રેગ્યુલર થાળી, મેથી થેપલા કોમ્બો અથવા સાપ્તાહિક ટિફિન ટ્રાયલ અજમાવો — કોઈ લાંબું બંધન નહીં, સીધું તાજું ભોજન.",
      ctaBtnWa: "WhatsApp પર ટ્રાયલ ઓર્ડર કરો",
      ctaWaText: "નમસ્તે! મેં તમારી વાર્તા વાંચી અને હું તાજું ગુજરાતી ભોજન અજમાવવા માંગું છું."
    },

    contactPage: {
      crumb: "સંપર્ક કરો",
      eyebrow: "સંપર્કમાં રહો",
      title: "તમારી સાથે વાત કરવી અમને ગમશે",
      subtitle: "આજનું શાક, ડિલિવરી વિસ્તાર, ટિફિન ટ્રાયલ કે કોર્પોરેટ લંચ વિશે કોઈ પણ પ્રશ્ન હોય તો અમને ગમે ત્યારે મેસેજ કરો.",
      waTitle: "WhatsApp બિઝનેસ (સૌથી ઝડપી)",
      chatWa: "WhatsApp પર ચેટ કરો",
      phoneTitle: "બિઝનેસ સંપર્ક નંબર",
      emailTitle: "ઈમેલ એડ્રેસ",
      locTitle: "ક્લાઉડ કિચન લોકેશન",
      formEyebrow: "મેસેજ મોકલો",
      formTitle: "સંપર્ક પૂછપરછ ફોર્મ",
      formDesc: "નીચેની વિગતો ભરો — તમારો મેસેજ WhatsApp માં મોકલવા માટે તૈયાર ખુલશે.",
      lblName: "તમારું નામ *",
      phName: "પૂરું નામ",
      errName: "મહેરબાની કરીને નામ લખો.",
      lblPhone: "મોબાઇલ નંબર *",
      phPhone: "10 અંકનો મોબાઇલ નંબર",
      errPhone: "માન્ય 10 અંકનો નંબર લખો.",
      lblSubject: "વિષય પસંદ કરો",
      optOrder: "દૈનિક ફૂડ ઓર્ડર",
      optTiffin: "ટિફિન સબ્સ્ક્રિપ્શન",
      optArea: "ડિલિવરી વિસ્તાર ચેક",
      optBulk: "બલ્ક / કોર્પોરેટ ઓર્ડર",
      optFeedback: "પ્રતિભાવ / સૂચન",
      lblMessage: "તમારો મેસેજ *",
      phMessage: "તમારો પ્રશ્ન, વિસ્તાર કે જરૂરિયાત અહીં લખો...",
      errMessage: "મહેરબાની કરીને ટૂંકો મેસેજ લખો.",
      submitBtn: "WhatsApp દ્વારા મેસેજ મોકલો",
      formErr: "મહેરબાની કરીને નામ, 10 અંકનો મોબાઇલ નંબર અને મેસેજ ભરો.",
      formSuccess: "મેસેજ તૈયાર છે! WhatsApp ખુલી રહ્યું છે.",
      mapTitle: "Google Maps લોકેશન પ્લેસહોલ્ડર",
      mapDesc: "ઇન્ટરેક્ટિવ મેપ બતાવવા માટે js/config.js માં SITE_CONFIG.contact.googleMapsEmbedUrl પર તમારી સત્તાવાર Google Maps embed URL પેસ્ટ કરો.",
      mapBtn: "Google Maps પર અમદાવાદ વિસ્તાર જુઓ"
    },

    cart: {
      title: "તમારું ફૂડ કાર્ટ",
      subtitle: "WhatsApp ઓર્ડરિંગ • કોઈ ઓનલાઈન એડવાન્સ પેમેન્ટ નહીં",
      emptyTitle: "તમારું ટિફિન બેગ ખાલી છે",
      emptyDesc: "તાજી ગુજરાતી થાળી, નરમ મેથી થેપલા, મિલેટ ભાખરી અને ઘરેલું નાસ્તા પસંદ કરો.",
      subtotal: "કુલ આઈટમ્સ રકમ",
      deliveryCharge: "ડિલિવરી ચાર્જ",
      deliveryConfirm: "WhatsApp પર કન્ફર્મ થશે",
      minOrderTag: "લઘુતમ ઓર્ડર",
      freeSubjectArea: "ફ્રી (વિસ્તાર મુજબ)",
      estimatedTotal: "અંદાજિત કુલ",
      each: "પ્રતિ નંગ",
      minOrderAdd: "₹{min} લઘુતમ ઓર્ડર માટે ₹{diff} ની બીજી વાનગી ઉમેરો.",
      freeEligible: "{km} કિમીની અંદર ફ્રી ડિલિવરી માટે પાત્ર (WhatsApp પર કન્ફર્મ કરો).",
      freeProgress: "{km} કિમીની અંદર ફ્રી ડિલિવરી માટે ₹{diff} વધુ ઉમેરો.",
      detailsHeading: "ડિલિવરી વિગતો",
      clearBtn: "કાર્ટ ખાલી કરો",
      lblName: "પૂરું નામ *",
      phName: "દા.ત. પ્રિયા શાહ",
      errName: "મહેરબાની કરીને તમારું નામ લખો.",
      lblPhone: "મોબાઇલ નંબર *",
      phPhone: "10 અંકનો મોબાઇલ નંબર",
      errPhone: "માન્ય 10 અંકનો મોબાઇલ નંબર લખો.",
      lblSlot: "મીલ સ્લોટ *",
      slotLunch: "લંચ",
      slotDinner: "ડિનર",
      slotSnacks: "નાસ્તો / આખો દિવસ",
      lblTime: "પસંદનો સમય *",
      phTime: "દા.ત. બપોરે 1:00",
      errTime: "સમય લખો.",
      lblAddress: "ડિલિવરી સરનામું (અમદાવાદ) *",
      phAddress: "ફ્લેટ / મકાન નં., સોસાયટી, વિસ્તાર અને લેન્ડમાર્ક",
      errAddress: "મહેરબાની કરીને ડિલિવરી સરનામું લખો.",
      lblInstr: "ખાસ સૂચના (વૈકલ્પિક)",
      phInstr: "દા.ત. જૈન ભોજન, ઓછું તીખું, વધારાની ચટણી",
      submitBtn: "WhatsApp પર ઓર્ડર આપો",
      note: "રસોઈ શરૂ કરતાં પહેલાં લોકેશન અને અંતિમ ડિલિવરી ચાર્જ WhatsApp પર કન્ફર્મ કરવામાં આવશે.",
      errEmpty: "તમારું કાર્ટ ખાલી છે. ઓછામાં ઓછી એક વાનગી ઉમેરો.",
      errFields: "મહેરબાની કરીને બધી જરૂરી વિગતો અને માન્ય 10 અંકનો મોબાઇલ નંબર ભરો."
    },

    whatsappTemplates: {
      generic: "નમસ્તે {brand}! મારે તમારા તાજા ગુજરાતી ભોજન મેનૂ વિશે માહિતી જોઈએ છે.",
      order: "નમસ્તે *{brand}*! હું તાજું ગુજરાતી ભોજન ઓર્ડર કરવા માંગું છું:\n\n*ઓર્ડર વાનગીઓ:*\n{items}\n\n*વાનગીઓની કુલ રકમ:* ₹{subtotal}\n*ડિલિવરી ચાર્જ:* મારા લોકેશન મુજબ કન્ફર્મ કરશો\n\n*ગ્રાહકની વિગતો:*\n• નામ: {name}\n• મોબાઇલ: {phone}\n• મીલ સ્લોટ: {slot}\n• પસંદનો સમય: {time}\n• ડિલિવરી સરનામું: {address}\n• સૂચના: {instructions}\n\nમહેરબાની કરીને ઉપલબ્ધતા અને ડિલિવરી સમય કન્ફર્મ કરશો. આભાર!",
      noInstructions: "કોઈ નહીં",
      tiffinPlan: "નમસ્તે {brand}! મારે અમદાવાદમાં *{plan}* ({price} {period}) ટિફિન પ્લાન વિશે પૂછપરછ કરવી છે.",
      tiffinForm: "નમસ્તે *{brand}*! હું *ટિફિન સબ્સ્ક્રિપ્શન* શરૂ કરવા માંગું છું:\n\n• નામ: {name}\n• મોબાઇલ: {phone}\n• પસંદનો પ્લાન: {plan}\n• ડિલિવરી વિસ્તાર (અમદાવાદ): {area}\n• ખાસ પસંદગી / નોંધ: {notes}\n\nમહેરબાની કરીને ડિલિવરી ઉપલબ્ધતા અને શરૂઆતની તારીખ જણાવશો.",
      defaultDiet: "રેગ્યુલર ગુજરાતી શાકાહારી",
      bulkForm: "નમસ્તે *{brand}*! મારે *બલ્ક / કોર્પોરેટ ઓર્ડર* વિશે પૂછપરછ કરવી છે:\n\n• નામ: {name}\n• કંપની / સંસ્થા: {company}\n• સંપર્ક નંબર: {phone}\n• ઈમેલ: {email}\n• લોકોની સંખ્યા: {count}\n• મીલ સ્લોટ: {slot}\n• જરૂરી તારીખ: {date}\n• ડિલિવરી લોકેશન: {location}\n• ભોજનની જરૂરિયાત: {req}\n\nમહેરબાની કરીને ક્વોટેશન, મેનૂ અને ડિલિવરી ચાર્જ જણાવશો. આભાર!",
      defaultCompany: "વ્યક્તિગત / પારિવારિક પ્રસંગ",
      notProvided: "આપેલ નથી",
      contactForm: "નમસ્તે *{brand}*! વેબસાઇટ પરથી નવી પૂછપરછ:\n\n• નામ: {name}\n• ફોન: {phone}\n• વિષય: {subject}\n• મેસેજ: {message}"
    }
  },

  /* =========================================================
     3. HINDI (hi) — हिन्दी
     ========================================================= */
  hi: {
    meta: {
      "index.html": {
        title: "सात्विक भोजन | अहमदाबाद में हेल्दी गुजराती टिफिन और स्नैक्स क्लाउड किचन",
        description: "अहमदाबाद में ताज़ा, स्वच्छ और घर जैसा गुजराती टिफिन, थाली, मेथी थेपला, बाजरा भाखरी और स्नैक्स ऑर्डर करें। आसान WhatsApp ऑर्डरिंग।"
      },
      "menu.html": {
        title: "हमारा मेन्यू | सात्विक भोजन — गुजराती टिफिन, थेपला, भाखरी और स्नैक्स",
        description: "लंच-डिनर गुजराती थाली, डेली टिफिन, मेथी थेपला कॉम्बो, बाजरा व ज्वार भाखरी, वेज मैगी और घर के बने गुजराती स्नैक्स देखें।"
      },
      "tiffin-service.html": {
        title: "दैनिक और मासिक टिफिन सेवा | सात्विक भोजन अहमदाबाद",
        description: "अहमदाबाद में हेल्दी घर जैसा लंच और डिनर टिफिन प्लान। डेली, वीकली और मंथली सब्सक्रिप्शन उपलब्ध।"
      },
      "bulk-orders.html": {
        title: "बल्क और कॉर्पोरेट ऑर्डर्स | सात्विक भोजन अहमदाबाद",
        description: "ऑफिस, कॉर्पोरेट टीम और पारिवारिक कार्यक्रमों के लिए बल्क गुजराती थाली और स्नैक्स बॉक्स।"
      },
      "about.html": {
        title: "हमारे बारे में | सात्विक भोजन — हमारी गुजराती रसोई की कहानी",
        description: "अहमदाबाद में ताज़ा, शुद्ध और घर जैसा गुजराती भोजन पहुँचाने वाली सात्विक भोजन की कहानी जानें।"
      },
      "contact.html": {
        title: "संपर्क करें | सात्विक भोजन अहमदाबाद",
        description: "डेली टिफिन, स्नैक्स, बल्क ऑर्डर या डिलीवरी क्षेत्र की जानकारी के लिए WhatsApp या फोन से संपर्क करें।"
      }
    },

    brand: {
      sub: "अहमदाबाद • क्लाउड किचन",
      footerSub: "हेल्दी गुजराती क्लाउड किचन",
      footerDesc: "अहमदाबाद, गुजरात में प्यार और स्वच्छता से तैयार ताज़ा, हेल्दी और घर जैसा गुजराती टिफिन, थाली और पारंपरिक स्नैक्स।",
      madeWith: "अहमदाबाद में प्यार से बनाया गया"
    },

    nav: {
      home: "होम",
      menu: "हमारा मेन्यू",
      tiffin: "टिफिन सेवा",
      bulk: "बल्क ऑर्डर्स",
      about: "हमारे बारे में",
      contact: "संपर्क",
      cart: "कार्ट",
      language: "भाषा",
      orderWa: "WhatsApp पर ऑर्डर करें"
    },

    strip: {
      home: "अहमदाबाद में रोज़ ताज़ा लंच और डिनर • 100% शुद्ध शाकाहारी",
      homeLink: "मासिक टिफिन प्लान उपलब्ध हैं",
      menu: "कार्ट में डिश जोड़ें और WhatsApp पर तुरंत ऑर्डर कन्फर्म करें • ज़ीरो कमीशन",
      menuLink: "मासिक टिफिन चाहिए? प्लान देखें",
      tiffin: "रोज़ बदलता साप्ताहिक गुजराती मेन्यू • ताज़ा लंच और डिनर टिफिन",
      tiffinLink: "डिलीवरी क्षेत्र देखें",
      bulk: "ऑफिस लंच • इवेंट्स • अहमदाबाद में पारिवारिक समारोहों के लिए",
      bulkLink: "कस्टम कोटेशन प्राप्त करें",
      about: "अहमदाबाद, गुजरात में घर जैसे प्यार से तैयार",
      aboutLink: "आज का मेन्यू देखें",
      contact: "डेली ऑर्डर और लोकेशन जांच के लिए WhatsApp पर तुरंत जवाब",
      contactLink: "अभी ऑर्डर करें"
    },

    common: {
      homeCrumb: "होम",
      add: "जोड़ें",
      viewCart: "कार्ट देखें",
      pureVeg: "100% शुद्ध शाकाहारी",
      pureVegMenu: "शुद्ध शाकाहारी मेन्यू",
      exploreMenu: "हमारा मेन्यू देखें",
      viewFullMenu: "पूरा मेन्यू देखें",
      orderWa: "WhatsApp पर ऑर्डर करें",
      askWa: "किचन से पूछें",
      quickLinks: "त्वरित लिंक",
      orderingPlatforms: "ऑर्डरिंग प्लेटफॉर्म",
      contactKitchen: "किचन संपर्क",
      directWaLive: "सीधा WhatsApp (चालू)",
      listingSoon: "जल्द उपलब्ध",
      orderNow: "अभी ऑर्डर करें",
      allRights: "सर्वाधिकार सुरक्षित।",
      copyrightSuffix: "अहमदाबाद, गुजरात",
      followUs: "सोशल मीडिया पर जुड़ें",
      placeholderToast: "{name} लिंक प्लेसहोल्डर — js/config.js में अपडेट करें",
      platformSoonToast: "{name} पर जल्द उपलब्ध होगा! अभी सीधे WhatsApp पर ऑर्डर करें।",
      addedToast: "\"{name}\" आपके कार्ट में जुड़ गया है।",
      clearedToast: "आपका कार्ट खाली कर दिया गया है।",
      openingWaToast: "आपका ऑर्डर WhatsApp पर खुल रहा है!"
    },

    hero: {
      eyebrow: "शुद्ध घर जैसा गुजराती भोजन • अहमदाबाद",
      titleStart: "घर जैसा गुजराती भोजन, ",
      titleHighlight: "हर दिन ताज़ा!",
      lead: "पौष्टिक, स्वच्छ और घर जैसी गुजराती थाली, डेली टिफिन सेवा और पारंपरिक फरसाण-स्नैक्स — कम तेल और ताज़ी सामग्री के साथ रोज़ सुबह-शाम ताज़ा बनाया गया।",
      trust1: "100% शुद्ध शाकाहारी",
      trust2: "कम तेल, घर जैसा",
      trust3: "स्वच्छ रसोई",
      trust4: "रोज़ ताज़ा बैच",
      floatTopTitle: "रोज़ ताज़ा पकता है",
      floatTopSub: "लंच और डिनर स्लॉट",
      floatBottomTitle: "अहमदाबाद की पसंद",
      floatBottomSub: "ऑफिस और घर टिफिन"
    },

    why: {
      eyebrow: "हमें क्यों चुनें",
      title: "ईमानदारी और प्यार से बना घर जैसा खाना",
      subtitle: "हमारा मानना है कि रोज़ का खाना शरीर को पोषण और मन को सुकून दे — बिल्कुल घर की थाली जैसा।",
      c1Title: "ताज़ा तैयार भोजन",
      c1Desc: "ताज़ी सब्ज़ियों, घर के मसालों और नरम गेहूं के आटे से छोटे बैच में रोज़ ताज़ा बनाया जाता है।",
      c2Title: "स्वच्छ रसोई",
      c2Desc: "सैनिटाइज़्ड काउंटर, फिल्टर पानी, फूड-ग्रेड पैकिंग और सख्त स्वच्छता मानक।",
      c3Title: "हेल्दी और संतुलित",
      c3Desc: "फाइबर, प्रोटीन और साबुत अनाज की सही मात्रा, कम तेल में — हल्का और पौष्टिक।",
      c4Title: "असली गुजराती स्वाद",
      c4Desc: "दाल, कढ़ी, मौसमी सब्ज़ी, नरम थेपला और क्रिस्पी भाखरी का पारंपरिक घर जैसा स्वाद।",
      c5Title: "किफायती कीमतें",
      c5Desc: "छात्रों, नौकरीपेशा लोगों, परिवारों और ऑफिस टीमों के लिए पॉकेट-फ्रेंडली दरें।"
    },

    categoriesSection: {
      eyebrow: "हमारी फ़ूड कैटेगरी",
      title: "हमारी रसोई के व्यंजन देखें",
      subtitle: "रोज़ के टिफिन डिब्बे से लेकर शाम की चाय के स्नैक्स तक — अपनी पसंद चुनें।"
    },

    bestSellersSection: {
      eyebrow: "बेस्ट सेलर्स",
      title: "अहमदाबाद की रोज़ की पसंद",
      subtitle: "व्यंजन सीधे कार्ट में जोड़ें और कुछ सेकंड में WhatsApp पर ऑर्डर भेजें।"
    },

    dailyFresh: {
      eyebrow: "दैनिक ताज़ी तैयारी",
      title: "कोई बासी या दोबारा गर्म किया भोजन नहीं। हमेशा ताज़ा!",
      desc: "हर लंच और डिनर टिफिन डिलीवरी से पहले ताज़ा बनाया जाता है। पूरे हफ्ते सब्ज़ी, दाल और मेन्यू बदलता रहता है ताकि रोज़ के ग्राहकों को विविधता मिले।",
      lunchTitle: "ताज़ा लंच बैच",
      dinnerTitle: "ताज़ा डिनर बैच",
      ctaPlans: "टिफिन प्लान देखें",
      ctaToday: "आज का मेन्यू पूछें",
      waText: "नमस्ते! कृपया आज का ताज़ा लंच/डिनर टिफिन मेन्यू भेजें।"
    },

    healthyPromise: {
      eyebrow: "हेल्दी फ़ूड का वादा",
      title: "रोज़ खाने योग्य पौष्टिक और हल्का भोजन",
      desc: "रेस्टोरेंट की ग्रेवी भारी तेल, सोडा और कृत्रिम रंगों से भरी होती है — हम बिल्कुल उल्टा और शुद्ध तरीका अपनाते हैं।",
      p1Title: "कोई कृत्रिम रंग या सोडा नहीं:",
      p1Desc: "केवल शुद्ध प्राकृतिक मसाले, हल्दी, हींग और ताज़ी धनिया।",
      p2Title: "अच्छा तेल और शुद्ध मसाले:",
      p2Desc: "ताज़े मूंगफली तेल में हल्का तड़का और घर जैसी सीज़निंग।",
      p3Title: "साबुत अनाज और मौसमी सब्ज़ियाँ:",
      p3Desc: "चक्की का गेहूं, बाजरा, ज्वार और सुबह खरीदी गई ताज़ी सब्ज़ियाँ।",
      p4Title: "हर थाली संतुलित:",
      p4Desc: "कार्ब्स, प्रोटीनयुक्त दाल/कठोल, फाइबर और ठंडे सलाद-छाछ का सही मेल।",
      cta: "हमारी कहानी पढ़ें"
    },

    fssai: {
      statusLabel: "रजिस्ट्रेशन प्रक्रिया में है — प्लेसहोल्डर",
      note: "मंज़ूरी मिलते ही हमारा आधिकारिक FSSAI नंबर यहाँ तुरंत दिखाया जाएगा। तब तक हम FSSAI मानकों के अनुरूप स्वच्छता का सख्ती से पालन करते हैं।",
      eyebrow: "फ़ूड सेफ्टी और पारदर्शिता",
      title: "ऐसी स्वच्छता जिस पर आप भरोसा कर सकें",
      desc: "हम कभी नकली सर्टिफिकेट नहीं दिखाते। यहाँ हमारा एडिटेबल FSSAI स्लॉट और रसोई के असली स्वच्छता नियम दिए गए हैं।",
      h1Title: "स्वच्छ और सैनिटाइज़्ड किचन",
      h1Desc: "रोज़ाना सफाई, ढके हुए बर्तन और अलग शुद्ध शाकाहारी क्षेत्र।",
      h2Title: "केवल फिल्टर पानी का उपयोग",
      h2Desc: "सब्ज़ी धोने, आटा गूंथने, दाल, कढ़ी और चावल के लिए RO/शुद्ध पानी।",
      h3Title: "सुरक्षित फ़ूड पैकिंग",
      h3Desc: "लीक-प्रूफ और साफ फूड-ग्रेड कंटेनर में व्यवस्थित पैकिंग।",
      h4Title: "ताज़ी सामग्री का वादा",
      h4Desc: "उसी दिन की ताज़ी सब्ज़ियाँ और भरोसेमंद ब्रांड की सामग्री।"
    },

    platformsSection: {
      eyebrow: "आसान ऑर्डरिंग",
      title: "अपने पसंदीदा प्लेटफॉर्म से ऑर्डर करें",
      subtitle: "अभी हम सीधे WhatsApp पर ज़ीरो अतिरिक्त कमीशन के साथ ऑर्डर ले रहे हैं। पार्टनर ऐप्स पर लिस्टिंग जल्द शुरू होगी!",
      menuEyebrow: "कहीं से भी ऑर्डर करें",
      menuSubtitle: "आज सीधे WhatsApp पर ऑर्डर करें। आधिकारिक ऐप लिंक लाइव होने पर जोड़े जाएंगे।",
      items: {
        zomato: { tagline: "अहमदाबाद में तेज़ डिलीवरी" },
        swiggy: { tagline: "ताज़ा भोजन आपके दरवाज़े पर" },
        magicpin: { tagline: "डेली कॉम्बो पर बेहतरीन डील्स" },
        ondc: { tagline: "ओपन नेटवर्क डिजिटल कॉमर्स" },
        whatsapp: { tagline: "ज़ीरो कमीशन • सबसे सही दाम" }
      }
    },

    testimonialsSection: {
      eyebrow: "ग्राहकों का प्यार",
      title: "अहमदाबाद हमारे बारे में क्या कहता है",
      subtitle: "हमारे घर जैसे गुजराती भोजन का आनंद लेने वाले पेशेवरों, छात्रों और परिवारों के अनुभव।",
      list: [
        {
          role: "IT प्रोफेशनल, प्रहलाद नगर",
          text: "आखिरकार अहमदाबाद में ऐसा टिफिन मिला जो सच में घर जैसा लगता है! नरम रोटी, बिल्कुल भारी तेल नहीं और रोज़ नई सब्ज़ी। रोज़ खाने पर भी पेट हल्का रहता है।"
        },
        {
          role: "CA फर्म मैनेजर, नवरंगपुरा",
          text: "हमने ऑफिस मीटिंग के लिए 22 गुजराती थाली मंगाई थी। खाना गर्म और साफ पैक होकर आया और सबको खमण-ढोकला व कढ़ी बेहद पसंद आए।"
        },
        {
          role: "आर्किटेक्ट, सैटेलाइट",
          text: "इनका मेथी थेपला + दही कॉम्बो और स्टीम्ड दूधी मुठिया मेरी शाम की पसंद हैं। बेहद साफ पैकिंग और असली घर जैसा स्वाद।"
        },
        {
          role: "MBA छात्र, वस्त्रापुर",
          text: "घर से दूर रहने पर बाजरा भाखरी और खिचड़ी-कढ़ी की बहुत याद आती थी। सात्विक भोजन का मंथली डिनर प्लान सच में किफायती और माँ के हाथों जैसा है।"
        }
      ]
    },

    bulkBanner: {
      badge: "कॉर्पोरेट और इवेंट कैटरिंग",
      title: "ऑफिस लंच, टीम मीटिंग या पारिवारिक समारोह की योजना है?",
      desc: "अहमदाबाद में 10 से 200+ लोगों के लिए बल्क गुजराती थाली, कॉर्पोरेट टिफिन, थेपला स्नैक बॉक्स और ताज़ा फरसाण तैयार करते हैं। उपलब्धता व डिलीवरी शुल्क मात्रा और क्षेत्र पर निर्भर करते हैं।",
      ctaQuote: "बल्क कोटेशन मांगें",
      ctaWa: "WhatsApp पूछताछ",
      waText: "नमस्ते! मुझे अहमदाबाद में बल्क / कॉर्पोरेट गुजराती फ़ूड ऑर्डर के बारे में जानकारी चाहिए।"
    },

    kitchenSection: {
      eyebrow: "पर्दे के पीछे",
      title: "हमारी रसोई की एक झलक",
      subtitle: "अच्छा भोजन साफ रसोई से शुरू होता है। देखें कि हम आपका पसंदीदा गुजराती भोजन ताज़गी, देखभाल और स्वच्छता के साथ कैसे तैयार करते हैं।",
      featuredBadge: "विशेष टूर",
      playVideo: "वीडियो चलाएं",
      galleryTitle: "किचन वीडियो गैलरी",
      gallerySubtitle: "हमारी दैनिक तैयारी, स्वच्छता प्रक्रिया और पैकिंग के छोटे वीडियो देखें।",
      viewAllVideos: "सभी वीडियो देखें",
      showFewer: "कम वीडियो दिखाएं",
      photoEyebrow: "रसोई के असली पल",
      photoTitle: "हमारी रसोई की फोटो गैलरी",
      photoSubtitle: "बड़ा देखने के लिए किसी भी फोटो पर क्लिक करें। js/kitchen-gallery.js में अपनी असली किचन फोटो कभी भी बदल सकते हैं।",
      closeBtn: "बंद करें",
      placeholderTitle: "असली किचन वीडियो जल्द आ रहा है",
      placeholderDesc: "हम केवल असली रसोई के वीडियो साझा करते हैं — कोई स्टॉक फुटेज नहीं। अपना कंप्रेस्ड MP4 अपलोड करके js/kitchen-gallery.js में लिंक जोड़ें।",
      placeholderFormat: "MP4 (H.264) • YouTube • Reels समर्थित",
      authenticityNote: "नोट: हमारे असली किचन शूट के MP4 वीडियो अपलोड होने तक प्लेसहोल्डर दिखाया गया है।"
    },

    menuPage: {
      eyebrow: "100% शुद्ध शाकाहारी • ताज़ा तैयार",
      title: "हमारा ताज़ा गुजराती मेन्यू देखें",
      subtitle: "पौष्टिक लंच-डिनर थाली, नरम थेपला, हेल्दी मिलेट भाखरी, मैगी बाउल और असली गुजराती स्नैक्स। दिखाए गए दाम एडिटेबल प्रारंभिक दरें हैं।",
      searchPlaceholder: "थाली, थेपला, भाखरी, ढोकला, मैगी खोजें...",
      showingCount: "{cat} में {count} व्यंजन दिखाए जा रहे हैं",
      dishSingle: "व्यंजन",
      dishPlural: "व्यंजन",
      allCategories: "सभी कैटेगरी",
      noResultsTitle: "आपकी खोज के अनुसार कोई व्यंजन नहीं मिला",
      noResultsDesc: "\"थेपला\", \"थाली\", \"भाखरी\", \"मैगी\" या \"ढोकला\" खोजकर देखें।",
      resetBtn: "फ़िल्टर रीसेट करें",
      jainTitle: "जैन भोजन या कम तीखा चाहिए?",
      jainDesc: "अनुरोध पर बिना प्याज़-लहसुन (जैन) और कम तीखा भोजन उपलब्ध है। WhatsApp ऑर्डर भेजने से पहले कार्ट में निर्देश लिख दें!",
      jainWaText: "नमस्ते! मुझे जैन / कस्टमाइज़्ड गुजराती भोजन के बारे में पूछना है।"
    },

    homeCategories: {
      "gujarati-tiffin": { title: "गुजराती टिफिन", subtitle: "पौष्टिक लंच और डिनर थाली", badge: "रोज़ ताज़ा" },
      "thepla-combos": { title: "थेपला और कॉम्बो", subtitle: "नरम मेथी व मसाला थेपला", badge: "पूरा दिन" },
      "bhakri-combos": { title: "भाखरी और कॉम्बो", subtitle: "बाजरा, ज्वार और गेहूं क्लासिक्स", badge: "हेल्दी मिलेट" },
      "maggi-combos": { title: "मैगी और कॉम्बो", subtitle: "गरमागरम मसाला मैगी बाउल", badge: "शाम की पसंद" },
      "gujarati-snacks": { title: "गुजराती स्नैक्स", subtitle: "ढोकला, खांडवी, हांडवो व और भी", badge: "घर जैसा" },
      "seasonal-special": { title: "खास मौसमी भोजन", subtitle: "उंधियू, लीलवा कचोरी और स्पेशल", badge: "सीमित समय" }
    },

    menuCategories: {
      "all": "सभी व्यंजन",
      "tiffin-lunch": "गुजराती टिफिन – लंच",
      "tiffin-dinner": "गुजराती टिफिन – डिनर",
      "thepla": "थेपला और कॉम्बो",
      "bhakri": "भाखरी और कॉम्बो",
      "maggi": "मैगी और कॉम्बो",
      "snacks": "गुजराती स्नैक्स"
    },

    menuTags: {
      "Daily Fresh": "रोज़ ताज़ा",
      "Bestseller": "बेस्ट सेलर",
      "Office Friendly": "ऑफिस फ्रेंडली",
      "Value Plan": "वैल्यू प्लान",
      "Easy to Digest": "हल्का व सुपाच्य",
      "Family Favourite": "परिवार की पसंद",
      "Dinner Dabba": "डिनर डिब्बा",
      "Best Value": "सर्वश्रेष्ठ बचत",
      "Light": "हल्का",
      "Flavourful": "स्वादिष्ट",
      "Combo": "कॉम्बो",
      "Classic Pair": "क्लासिक जोड़ी",
      "Morning Fav": "सुबह की पसंद",
      "Gluten-Free": "ग्लूटेन-फ्री",
      "High Fibre": "हाई फाइबर",
      "Crispy": "क्रिस्पी",
      "Light Dinner": "हल्का डिनर",
      "Quick Bite": "झटपट नाश्ता",
      "Spicy Mild": "मध्यम तीखा",
      "Veggie Loaded": "सब्ज़ियों से भरपूर",
      "Kids Fav": "बच्चों की पसंद",
      "Steamed": "स्टीम्ड",
      "Low Oil": "कम तेल",
      "Baked": "बेक्ड",
      "Healthy": "हेल्दी",
      "Weekend Special": "वीकेंड स्पेशल",
      "Zero Fry": "बिना तला",
      "Seasonal": "मौसमी"
    },

    units: {
      "/month": "/माह"
    },

    menuItems: {
      "lunch-regular-thali": { name: "रेगुलर गुजराती थाली (लंच)", description: "4 नरम गेहूं की रोटियाँ, 1 मौसमी सब्ज़ी, गुजराती दाल, चावल, ताज़ा सलाद और अचार।" },
      "lunch-special-thali": { name: "स्पेशल गुजराती थाली (लंच)", description: "5 घी वाली रोटियाँ, 2 सब्ज़ी (मौसमी + कठोल/पनीर), दाल, कढ़ी, जीरा राइस, फरसाण, मिठाई, सलाद और छाछ।" },
      "lunch-daily-tiffin": { name: "दैनिक लंच टिफिन", description: "ताज़ी रोटियाँ, घर जैसी सब्ज़ी, दाल-चावल, सलाद और मसाला छाछ के साथ संतुलित ऑफिस लंच।" },
      "lunch-monthly-sub": { name: "मासिक लंच सब्सक्रिप्शन", description: "हर हफ्ते बदलते मेन्यू के साथ 26 ताज़ा गुजराती लंच टिफिन। पहले बताकर कभी भी पॉज़ करें।" },

      "dinner-regular-thali": { name: "रेगुलर गुजराती थाली (डिनर)", description: "4 हल्के फुल्के, सूखी मौसमी सब्ज़ी, खिचड़ी या दाल-चावल, कढ़ी, कचूमर सलाद और अचार।" },
      "dinner-special-thali": { name: "स्पेशल गुजराती थाली (डिनर)", description: "5 नरम रोटियाँ, 2 स्वादिष्ट सब्ज़ियाँ, मसाला खिचड़ी, कढ़ी, भुना पापड़, घर की मिठाई और सलाद।" },
      "dinner-daily-tiffin": { name: "दैनिक डिनर टिफिन", description: "कम तेल के घर जैसे तड़के के साथ रोज़ शाम ताज़ा और हल्का डिनर टिफिन।" },
      "dinner-monthly-sub": { name: "मासिक डिनर सब्सक्रिप्शन", description: "अहमदाबाद के सर्विसेबल क्षेत्रों में रोज़ शाम गरमागरम 26 डिनर टिफिन।" },

      "thepla-plain": { name: "प्लेन थेपला (4 पीस)", description: "शुद्ध तेल में हल्के सिंके नरम गेहूं के थेपले — हल्के भोजन या सफ़र के लिए उत्तम।" },
      "thepla-methi": { name: "मेथी थेपला (4 पीस)", description: "ताज़ी मेथी, हल्दी, तिल और हल्के गुजराती मसालों से बने हमारे खास नरम थेपले।" },
      "thepla-masala": { name: "मसाला थेपला (4 पीस)", description: "अदरक, हरी मिर्च, अजवाइन और धनिया के स्वादिष्ट मेल के साथ घर जैसे मसाला थेपले।" },
      "thepla-curd-combo": { name: "थेपला + दही कॉम्बो", description: "4 ताज़ा मेथी या मसाला थेपले, ठंडा गाढ़ा घर का दही और हरी मिर्च का अचार।" },
      "thepla-pickle-combo": { name: "थेपला + अचार कॉम्बो", description: "4 गरम गुजराती थेपले और चटपटा घर का आम अचार या मीठा छुंदा।" },
      "thepla-chai-combo": { name: "थेपला + चाय कॉम्बो", description: "3 नरम मेथी थेपले और खुशबूदार अदरक-इलायची मसाला चाय।" },

      "bhakri-bajra": { name: "बाजरा भाखरी (2 पीस)", description: "तवे पर क्रिस्पी सिंकी देसी बाजरे की भाखरी, वैकल्पिक देसी घी के साथ।" },
      "bhakri-jowar": { name: "ज्वार भाखरी (2 पीस)", description: "बिना गेहूं आटे के पौष्टिक और सुपाच्य ताज़ी ज्वार की भाखरी।" },
      "bhakri-wheat": { name: "गेहूं भाखरी (2 पीस)", description: "धीमी आंच पर सिंकी बिस्किट जैसी कुरकुरी पारंपरिक गुजराती गेहूं भाखरी।" },
      "bhakri-sabzi-combo": { name: "भाखरी + सब्ज़ी कॉम्बो", description: "पसंद की 2 बाजरा, ज्वार या गेहूं भाखरी, गर्म मौसमी सब्ज़ी, प्याज़, गुड़ और हरी मिर्च के साथ।" },
      "bhakri-curd-combo": { name: "भाखरी + दही कॉम्बो", description: "2 ताज़ी भाखरी, गाढ़ा दही, सूखी लहसुन चटनी और गुड़ के साथ।" },

      "maggi-regular": { name: "रेगुलर मैगी", description: "ताज़ी धनिया और हल्के मक्खन के साथ साफ-सुथरी बनी क्लासिक होमस्टाइल मैगी।" },
      "maggi-masala": { name: "मसाला मैगी", description: "खुशबूदार तड़का मसालों और ताज़ी जड़ी-बूटियों के साथ डबल-फ्लेवर मसाला मैगी।" },
      "maggi-veg": { name: "वेजिटेबल मैगी", description: "स्वीट कॉर्न, गाजर, मटर, शिमला मिर्च और टमाटर से भरपूर गरमागरम मैगी।" },
      "maggi-cheese": { name: "चीज़ मैगी", description: "पिघले चीज़ और ऑरिगैनो के साथ क्रीमी वेजिटेबल मसाला मैगी।" },
      "maggi-beverage-combo": { name: "मैगी + बेवरेज कॉम्बो", description: "वेजिटेबल या मसाला मैगी के साथ मसाला चाय, मसाला छाछ या लेमन कूलर।" },

      "snack-dhokla": { name: "खमण ढोकला (250g)", description: "राई, कड़ी पत्ता, नारियल और हरी चटनी से सजा मुलायम-स्पंजी सुनहरा खमण ढोकला।" },
      "snack-khandvi": { name: "खांडवी (200g)", description: "तिल, ताज़े नारियल और धनिया के साथ मुंह में घुल जाने वाले बेसन खांडवी रोल्स।" },
      "snack-handvo": { name: "गुजराती हांडवो (2 पीस)", description: "लौकी, दाल-चावल और क्रिस्पी तिल की परत वाला बेक्ड हांडवो, हरी चटनी के साथ।" },
      "snack-muthiya": { name: "दूधी मुठिया (250g)", description: "राई और तिल के हल्के तड़के के साथ भाप में पके गेहूं और लौकी के हेल्दी मुठिया।" },
      "snack-fafda": { name: "ताज़ा फाफड़ा (150g)", description: "कच्चे पपीते के संभारो, गर्म कढ़ी चटनी और तली मिर्च के साथ क्रिस्पी फाफड़ा।" },
      "snack-khakhra": { name: "हाथ के बने खाखरा पैक (200g)", description: "चाय के साथ गिल्ट-फ्री नाश्ते के लिए कुरकुरे भुने मेथी और मसाला खाखरा।" },
      "snack-seasonal": { name: "मौसमी गुजराती स्पेशल (उंधियू / फरसाण)", description: "सर्दियों का उंधियू, लीलवा कचोरी या त्योहारी फरसाण। आज का स्पेशल WhatsApp पर पूछें!" }
    },

    tiffinPage: {
      crumb: "टिफिन सेवा",
      eyebrow: "दैनिक और मासिक टिफिन",
      title: "अहमदाबाद में हेल्दी घर जैसा टिफिन प्लान",
      subtitle: "नौकरीपेशा लोगों, छात्रों, वरिष्ठ नागरिकों और व्यस्त परिवारों के लिए रोज़ साफ, हल्का और ताज़ा गुजराती भोजन।",
      ctaPlans: "सब्सक्रिप्शन प्लान देखें",
      ctaEnquiry: "टिफिन पूछताछ करें",
      plansEyebrow: "लचीले प्लान",
      plansTitle: "अपनी दिनचर्या के अनुसार प्लान चुनें",
      plansSubtitle: "नीचे दिए गए दाम एडिटेबल प्रारंभिक दरें हैं। अंतिम डिलीवरी शुल्क दूरी पर निर्भर करता है।",
      subscribeBtn: "WhatsApp पर सब्सक्राइब करें",
      benefitsEyebrow: "सब्सक्राइबर लाभ",
      benefitsTitle: "ग्राहक हमारे साथ क्यों जुड़े रहते हैं",
      b1Title: "बदलता साप्ताहिक मेन्यू",
      b1Desc: "रोज़ नई मौसमी सब्ज़ियाँ और दाल/कढ़ी/कठोल की विविधता ताकि खाना उबाऊ न लगे।",
      b2Title: "आसान स्किप और पॉज़",
      b2Desc: "बाहर जाना हो तो एक दिन पहले WhatsApp पर बताकर टिफिन पॉज़ कर दें।",
      b3Title: "कम तेल में घर जैसा",
      b3Desc: "आपके घर की रसोई की तरह हल्का और रोज़ाना स्वास्थ्य के लिए उत्तम।",
      b4Title: "जैन विकल्प उपलब्ध",
      b4Desc: "मासिक और साप्ताहिक ग्राहकों के लिए बिना प्याज़-लहसुन का जैन विकल्प उपलब्ध।",
      delivEyebrow: "डिलीवरी जानकारी",
      delivTitle: "सर्विसेबल क्षेत्र में भरोसेमंद डिलीवरी",
      delivDesc: "भोजन गर्म और ताज़ा पहुँचे, इसलिए हम केवल तय क्षेत्र में डिलीवरी करते हैं। WhatsApp पर पिन जांचकर कन्फर्म किया जाता है।",
      statRadius: "डिलीवरी दायरा",
      statRadiusSub: "config.js में बदलें",
      statMin: "न्यूनतम ऑर्डर",
      statMinSub: "सिंगल डिलीवरी के लिए",
      statBase: "बेस डिलीवरी शुल्क",
      statBaseSub: "दूरी के अनुसार",
      statPickup: "सेल्फ-पिकअप",
      statPickupVal: "उपलब्ध",
      statPickupSub: "पूर्व पुष्टि पर",
      areasHeading: "उदाहरण के लिए निकटवर्ती क्षेत्र (WhatsApp पर कन्फर्म करें):",
      delivDisclaimer: "हम अपने सर्विसेबल क्षेत्र के बाहर डिलीवरी का वादा नहीं करते। डिलीवरी शुल्क दूरी के अनुसार लागू होगा।",
      formEyebrow: "त्वरित पंजीकरण",
      formTitle: "WhatsApp पर पूछताछ / सब्सक्राइब करें",
      formDesc: "अपना क्षेत्र और पसंदीदा प्लान बताएं — हम डिलीवरी जांचकर इस हफ्ते का मेन्यू भेजेंगे।",
      lblName: "पूरा नाम *",
      phName: "आपका पूरा नाम",
      errName: "कृपया अपना नाम दर्ज करें।",
      lblPhone: "WhatsApp / मोबाइल नंबर *",
      phPhone: "10 अंकों का मोबाइल नंबर",
      errPhone: "सही 10 अंकों का नंबर दर्ज करें।",
      lblPlan: "टिफिन प्लान चुनें *",
      lblArea: "डिलीवरी क्षेत्र व लैंडमार्क (अहमदाबाद) *",
      phArea: "जैसे नवरंगपुरा, कॉमर्स सिक्स रोड्स के पास",
      errArea: "कृपया अपना डिलीवरी क्षेत्र लिखें।",
      lblNotes: "खान-पान पसंद / शुरूआती तारीख (वैकल्पिक)",
      phNotes: "जैसे जैन भोजन, कम तीखा, सोमवार से शुरू",
      submitBtn: "WhatsApp पर उपलब्धता कन्फर्म करें",
      formErr: "कृपया नाम, सही 10 अंकों का मोबाइल नंबर और क्षेत्र दर्ज करें।",
      formSuccess: "अनुरोध तैयार है! क्षेत्र की पुष्टि के लिए WhatsApp खुल रहा है।",
      plans: {
        "daily-lunch": {
          name: "दैनिक लंच", badge: "ट्रायल फ्रेंडली", period: "/ टिफिन",
          summary: "दोपहर 12:00 से 2:00 के बीच ताज़ा घर जैसा लंच डिब्बा।",
          features: ["4 नरम गेहूं रोटियाँ + 1 मौसमी सब्ज़ी", "गुजराती दाल और चावल", "ताज़ा सलाद व मसाला छाछ", "कोई बंधन नहीं — जरूरत पर ऑर्डर करें"]
        },
        "daily-dinner": {
          name: "दैनिक डिनर", badge: "हल्का व गर्म", period: "/ टिफिन",
          summary: "शाम 7:00 से 9:00 के बीच हल्का व सुपाच्य घर जैसा डिनर।",
          features: ["4 हल्के फुल्के + 1 सूखी सब्ज़ी", "खिचड़ी / दाल-चावल और कढ़ी", "कम तेल में ताज़ा तड़का", "उसी दिन WhatsApp बुकिंग"]
        },
        "lunch-dinner": {
          name: "लंच + डिनर", badge: "सबसे लोकप्रिय", period: "/ दिन",
          summary: "नौकरीपेशा व छात्रों के लिए दोनों समय का पूरा गुजराती पोषण।",
          features: ["ताज़ा लंच और डिनर दोनों डिब्बे", "हर समय अलग सब्ज़ी", "प्रोटीन, अनाज और फाइबर का संतुलन", "सिंगल ऑर्डर से रोज़ ₹10 बचत"]
        },
        "weekly-sub": {
          name: "साप्ताहिक सब्सक्रिप्शन", badge: "6 दिन प्लान", period: "/ सप्ताह",
          summary: "मासिक प्लान से पहले हमारा साप्ताहिक मेन्यू परखने के लिए बेहतरीन।",
          features: ["6 लंच या 6 डिनर टिफिन", "बदलता मौसमी सब्ज़ी कैलेंडर", "1 दिन पहले बताकर आसान पॉज़", "प्राथमिकता डिलीवरी स्लॉट"]
        },
        "monthly-sub": {
          name: "मासिक सब्सक्रिप्शन", badge: "सर्वश्रेष्ठ बचत", period: "/ माह",
          summary: "घर जैसी निरंतरता के साथ 26 ताज़ा गुजराती टिफिन का मासिक प्लान।",
          features: ["26 ताज़ा लंच या डिनर टिफिन", "हर रविवार को साप्ताहिक मेन्यू", "4 स्किप किए गए टिफिन आगे बढ़ें", "जैन व कम तीखा विकल्प"]
        }
      }
    },

    bulkPage: {
      crumb: "बल्क और कॉर्पोरेट ऑर्डर्स",
      eyebrow: "ग्रुप भोजन और कैटरिंग",
      title: "बल्क और कॉर्पोरेट गुजराती ऑर्डर्स",
      subtitle: "अहमदाबाद में ऑफिस, कॉर्पोरेट टीम, छोटे व्यवसाय और पारिवारिक समारोहों के लिए स्वच्छ और ताज़ा गुजराती भोजन।",
      ctaForm: "पूछताछ फॉर्म भरें",
      ctaWa: "तुरंत WhatsApp पूछताछ",
      serveEyebrow: "हम किन्हें सेवा देते हैं",
      serveTitle: "हर समारोह के लिए पौष्टिक भोजन",
      s1Title: "ऑफिस और कॉर्पोरेट टीमें",
      s1Desc: "नियमित ऑफिस लंच टिफिन, क्लाइंट मीटिंग, ट्रेनिंग लंच और हेल्दी स्नैक बॉक्स।",
      s2Title: "छोटे व्यवसाय और क्लीनिक",
      s2Desc: "स्टाफ टीमों, शोरूम, कोचिंग क्लास और स्टूडियो के लिए किफायती मील प्लान।",
      s3Title: "इवेंट्स और पारिवारिक फंक्शन",
      s3Desc: "घर जैसी गुजराती थाली, पूजा प्रसाद भोजन, ढोकला-खांडवी प्लेटर और डिनर।",
      howEyebrow: "बल्क ऑर्डर कैसे करें",
      howTitle: "आसान 3-स्टेप बुकिंग",
      step1Title: "जरूरत बताएं:",
      step1Desc: "लोगों की संख्या, तारीख, क्षेत्र और पसंदीदा व्यंजन बताएं।",
      step2Title: "कस्टम कोटेशन पाएं:",
      step2Desc: "हम WhatsApp पर मेन्यू, जैन विकल्प और स्पष्ट दाम भेजेंगे।",
      step3Title: "समय पर ताज़ी डिलीवरी:",
      step3Desc: "स्वच्छ और लीक-प्रूफ पैकिंग में आपके स्लॉट के लिए ताज़ा तैयार।",
      noteTitle: "महत्वपूर्ण सूचना",
      note1: "बल्क ऑर्डर उपलब्धता और डिलीवरी शुल्क मात्रा, मेन्यू कस्टमाइज़ेशन और अहमदाबाद के लोकेशन पर निर्भर करते हैं।",
      note2: "कृपया कम से कम 24–48 घंटे पहले सूचित करें ताकि ताज़ी सामग्री तैयार रखी जा सके।",
      formTitle: "बल्क और कॉर्पोरेट पूछताछ फॉर्म",
      formDesc: "नीचे विवरण भरें और सीधे WhatsApp पर हमारी टीम को भेजें।",
      lblName: "आपका नाम *",
      phName: "पूरा नाम",
      errName: "कृपया अपना नाम दर्ज करें।",
      lblCompany: "कंपनी / संस्था का नाम",
      phCompany: "पारिवारिक समारोह के लिए वैकल्पिक",
      lblPhone: "संपर्क नंबर *",
      phPhone: "10 अंकों का मोबाइल नंबर",
      errPhone: "सही 10 अंकों का नंबर दर्ज करें।",
      lblEmail: "ईमेल पता",
      phEmail: "you@company.com",
      lblPeople: "लोगों की संख्या *",
      phPeople: "जैसे 25",
      errPeople: "अनुमानित संख्या लिखें।",
      lblSlot: "लंच / डिनर *",
      slotLunch: "लंच",
      slotDinner: "डिनर",
      slotSnacks: "स्नैक्स / हाई-टी",
      slotBoth: "लंच + डिनर",
      lblDate: "आवश्यक तारीख *",
      errDate: "तारीख चुनें।",
      lblLocation: "डिलीवरी लोकेशन (अहमदाबाद) *",
      phLocation: "बिल्डिंग / ऑफिस नाम, क्षेत्र और लैंडमार्क",
      errLocation: "कृपया लोकेशन दर्ज करें।",
      lblReq: "भोजन की आवश्यकता *",
      phReq: "जैसे 25 स्पेशल गुजराती थाली (10 जैन), 2 किलो खमण ढोकला, मसाला छाछ...",
      errReq: "कृपया भोजन आवश्यकता लिखें।",
      submitBtn: "WhatsApp पर बल्क पूछताछ भेजें",
      formErr: "कृपया सभी आवश्यक जानकारी और सही 10 अंकों का नंबर भरें।",
      formSuccess: "पूछताछ तैयार है! WhatsApp खुल रहा है।"
    },

    aboutPage: {
      crumb: "हमारे बारे में",
      eyebrow: "हमारी कहानी • આપણી રસોઈ",
      title: "घर के खाने की गर्माहट फिर से लौटा रहे हैं",
      subtitle: "अहमदाबाद में एक सरल सोच से शुरुआत: व्यस्त दिनों में भी स्वच्छ, हेल्दी और ताज़ा गुजराती खाना आसानी से मिलना चाहिए।",
      storyEyebrow: "हमने क्यों शुरू किया",
      storyTitle: "जो घर के असली खाने को याद करते हैं, उनके लिए",
      storyP1: "अहमदाबाद में घर से दूर रहने वाले छात्र, व्यस्त कॉर्पोरेट टीमें और परिवार एक ही समस्या झेलते थे: बाहर का खाना बहुत तैलीय और भारी होता था या स्वच्छता की कमी होती थी।",
      storyP2: "सात्विक भोजन की शुरुआत एक सरल वादे से हुई — हर भोजन वैसे ही बनाएं जैसे अपने परिवार के लिए बनाते हैं। ताज़ी सब्ज़ियाँ, स्वच्छ किचन, संतुलित गुजराती स्वाद और नरम गेहूं की रोटियाँ।",
      storyP3: "चाहे रोज़ का लंच टिफिन हो, चाय के साथ मेथी थेपला हो या ऑफिस टीम के लिए खमण-ढोकला — हर बॉक्स में हम ईमानदारी और प्यार परोसते हैं।",
      valuesEyebrow: "मिशन और मूल्य",
      valuesTitle: "हमारे हर भोजन की बुनियाद",
      valuesSubtitle: "अहमदाबाद के हर घर व ऑफिस तक हेल्दी, स्वच्छ और किफायती गुजराती खाना पहुँचाना हमारा लक्ष्य है।",
      v1Title: "सेहत सबसे पहले",
      v1Desc: "कम तेल में पकाना, मौसमी सब्ज़ियाँ, साबुत अनाज और रोज़ खाने लायक संतुलित मात्रा।",
      v2Title: "ईमानदार स्वच्छता",
      v2Desc: "सख्त सफाई, RO पानी, भरोसेमंद सामग्री और पारदर्शी FSSAI प्लेसहोल्डर।",
      v3Title: "गुजराती प्रामाणिकता",
      v3Desc: "खट्टे-मीठे-तीखे स्वाद के संतुलन वाली पारंपरिक पारिवारिक रेसिपी।",
      v4Title: "अपनापन और भरोसा",
      v4Desc: "WhatsApp पर सीधी बात, सही डिलीवरी समय और हर ग्राहक का ध्यान।",
      ctaEyebrow: "स्वाद का अनुभव करें",
      ctaTitle: "आज ही अपना पहला घर जैसा भोजन मंगाएं",
      ctaDesc: "एक रेगुलर थाली, मेथी थेपला कॉम्बो या साप्ताहिक टिफिन ट्रायल आज़माएं — कोई लंबा बंधन नहीं, सीधा ताज़ा खाना।",
      ctaBtnWa: "WhatsApp पर पहला ट्रायल ऑर्डर करें",
      ctaWaText: "नमस्ते! मैंने आपकी कहानी पढ़ी और मैं ताज़ा गुजराती भोजन चखना चाहता/चाहती हूँ।"
    },

    contactPage: {
      crumb: "संपर्क करें",
      eyebrow: "संपर्क में रहें",
      title: "हमें आपसे बात करके खुशी होगी",
      subtitle: "आज की सब्ज़ी, डिलीवरी क्षेत्र, टिफिन ट्रायल या कॉर्पोरेट लंच के बारे में कोई भी सवाल हो तो कभी भी संदेश भेजें।",
      waTitle: "WhatsApp बिज़नेस (सबसे तेज़)",
      chatWa: "WhatsApp पर चैट करें",
      phoneTitle: "बिज़नेस संपर्क नंबर",
      emailTitle: "ईमेल पता",
      locTitle: "क्लाउड किचन लोकेशन",
      formEyebrow: "संदेश भेजें",
      formTitle: "संपर्क पूछताछ फॉर्म",
      formDesc: "नीचे विवरण भरें — आपका संदेश WhatsApp पर भेजने के लिए तैयार खुलेगा।",
      lblName: "आपका नाम *",
      phName: "पूरा नाम",
      errName: "कृपया नाम दर्ज करें।",
      lblPhone: "मोबाइल नंबर *",
      phPhone: "10 अंकों का मोबाइल नंबर",
      errPhone: "सही 10 अंकों का नंबर दर्ज करें।",
      lblSubject: "विषय चुनें",
      optOrder: "दैनिक फ़ूड ऑर्डर",
      optTiffin: "टिफिन सब्सक्रिप्शन",
      optArea: "डिलीवरी क्षेत्र जांच",
      optBulk: "बल्क / कॉर्पोरेट ऑर्डर",
      optFeedback: "सुझाव / फीडबैक",
      lblMessage: "आपका संदेश *",
      phMessage: "अपना सवाल, क्षेत्र या ज़रूरत यहाँ लिखें...",
      errMessage: "कृपया संक्षिप्त संदेश लिखें।",
      submitBtn: "WhatsApp से संदेश भेजें",
      formErr: "कृपया नाम, 10 अंकों का मोबाइल नंबर और संदेश भरें।",
      formSuccess: "संदेश तैयार है! WhatsApp खुल रहा है।",
      mapTitle: "Google Maps लोकेशन प्लेसहोल्डर",
      mapDesc: "इंटरैक्टिव मैप दिखाने के लिए js/config.js में SITE_CONFIG.contact.googleMapsEmbedUrl में अपना आधिकारिक Google Maps embed URL पेस्ट करें।",
      mapBtn: "Google Maps पर अहमदाबाद क्षेत्र देखें"
    },

    cart: {
      title: "आपका फ़ूड कार्ट",
      subtitle: "WhatsApp ऑर्डरिंग • कोई ऑनलाइन अग्रिम भुगतान नहीं",
      emptyTitle: "आपका टिफिन बैग खाली है",
      emptyDesc: "ताज़ी गुजराती थाली, नरम मेथी थेपला, मिलेट भाखरी और घर के स्नैक्स चुनें।",
      subtotal: "कुल आइटम्स राशि",
      deliveryCharge: "डिलीवरी शुल्क",
      deliveryConfirm: "WhatsApp पर तय होगा",
      minOrderTag: "न्यूनतम ऑर्डर",
      freeSubjectArea: "फ्री (क्षेत्र अनुसार)",
      estimatedTotal: "अनुमानित कुल",
      each: "प्रति पीस",
      minOrderAdd: "₹{min} न्यूनतम ऑर्डर के लिए ₹{diff} और जोड़ें।",
      freeEligible: "{km} किमी के भीतर फ्री डिलीवरी के योग्य (WhatsApp पर कन्फर्म करें)।",
      freeProgress: "{km} किमी के भीतर फ्री डिलीवरी के लिए ₹{diff} और जोड़ें।",
      detailsHeading: "डिलीवरी विवरण",
      clearBtn: "कार्ट खाली करें",
      lblName: "पूरा नाम *",
      phName: "जैसे प्रिया शाह",
      errName: "कृपया अपना नाम दर्ज करें।",
      lblPhone: "मोबाइल नंबर *",
      phPhone: "10 अंकों का मोबाइल नंबर",
      errPhone: "सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
      lblSlot: "मील स्लॉट *",
      slotLunch: "लंच",
      slotDinner: "डिनर",
      slotSnacks: "स्नैक्स / पूरा दिन",
      lblTime: "पसंदीदा समय *",
      phTime: "जैसे दोपहर 1:00 बजे",
      errTime: "समय दर्ज करें।",
      lblAddress: "डिलीवरी पता (अहमदाबाद) *",
      phAddress: "फ्लैट / मकान नं., सोसायटी, क्षेत्र व लैंडमार्क",
      errAddress: "कृपया डिलीवरी पता दर्ज करें।",
      lblInstr: "निर्देश (वैकल्पिक)",
      phInstr: "जैसे जैन भोजन, कम तीखा, एक्स्ट्रा चटनी",
      submitBtn: "WhatsApp पर ऑर्डर करें",
      note: "तैयारी से पहले लोकेशन उपलब्धता और अंतिम डिलीवरी शुल्क WhatsApp पर कन्फर्म किए जाते हैं।",
      errEmpty: "आपका कार्ट खाली है। कम से कम एक आइटम जोड़ें।",
      errFields: "कृपया सभी आवश्यक जानकारी और सही 10 अंकों का मोबाइल नंबर भरें।"
    },

    whatsappTemplates: {
      generic: "नमस्ते {brand}! मुझे आपके ताज़ा गुजराती भोजन मेन्यू की जानकारी चाहिए।",
      order: "नमस्ते *{brand}*! मैं ताज़ा गुजराती भोजन ऑर्डर करना चाहता/चाहती हूँ:\n\n*ऑर्डर आइटम्स:*\n{items}\n\n*आइटम्स कुल:* ₹{subtotal}\n*डिलीवरी शुल्क:* कृपया मेरे लोकेशन के अनुसार बताएं\n\n*ग्राहक विवरण:*\n• नाम: {name}\n• मोबाइल: {phone}\n• मील स्लॉट: {slot}\n• पसंदीदा समय: {time}\n• डिलीवरी पता: {address}\n• निर्देश: {instructions}\n\nकृपया उपलब्धता और डिलीवरी समय कन्फर्म करें। धन्यवाद!",
      noInstructions: "कोई नहीं",
      tiffinPlan: "नमस्ते {brand}! मुझे अहमदाबाद में *{plan}* ({price} {period}) टिफिन प्लान के बारे में पूछना है।",
      tiffinForm: "नमस्ते *{brand}*! मैं *टिफिन सब्सक्रिप्शन* शुरू करना चाहता/चाहती हूँ:\n\n• नाम: {name}\n• मोबाइल: {phone}\n• चुना गया प्लान: {plan}\n• डिलीवरी क्षेत्र (अहमदाबाद): {area}\n• पसंद / नोट्स: {notes}\n\nकृपया डिलीवरी उपलब्धता और शुरूआती तारीख बताएं।",
      defaultDiet: "रेगुलर गुजराती शाकाहारी",
      bulkForm: "नमस्ते *{brand}*! मुझे *बल्क / कॉर्पोरेट ऑर्डर* की जानकारी चाहिए:\n\n• नाम: {name}\n• कंपनी / संस्था: {company}\n• संपर्क नंबर: {phone}\n• ईमेल: {email}\n• लोगों की संख्या: {count}\n• मील स्लॉट: {slot}\n• आवश्यक तारीख: {date}\n• डिलीवरी लोकेशन: {location}\n• भोजन आवश्यकता: {req}\n\nकृपया कोटेशन, मेन्यू विकल्प और डिलीवरी शुल्क बताएं। धन्यवाद!",
      defaultCompany: "व्यक्तिगत / पारिवारिक समारोह",
      notProvided: "उपलब्ध नहीं",
      contactForm: "नमस्ते *{brand}*! वेबसाइट से नई पूछताछ:\n\n• नाम: {name}\n• फोन: {phone}\n• विषय: {subject}\n• संदेश: {message}"
    }
  }
};

/**
 * Lightweight I18N Manager (Vanilla JS + localStorage)
 */
const I18N = {
  STORAGE_KEY: "aarogya_rasoi_lang_v1",
  lang: "en",
  listeners: [],

  init() {
    const saved = this.getSavedLanguage();
    this.lang = saved && TRANSLATIONS[saved] ? saved : "en";
    document.documentElement.setAttribute("lang", this.lang);
    this.injectSwitchers();
    this.applyDOM();
  },

  getSavedLanguage() {
    try {
      return localStorage.getItem(this.STORAGE_KEY);
    } catch {
      return null;
    }
  },

  setLanguage(code) {
    if (!TRANSLATIONS[code]) return;
    this.lang = code;
    try {
      localStorage.setItem(this.STORAGE_KEY, code);
    } catch {
      // Ignore storage errors gracefully
    }
    document.documentElement.setAttribute("lang", code);
    this.updateSwitcherUI();
    this.applyDOM();
    this.listeners.forEach((fn) => fn(code));
    document.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang: code } }));
  },

  onChange(fn) {
    if (typeof fn === "function") this.listeners.push(fn);
  },

  /**
   * Dotted key lookup with English fallback and {var} interpolation.
   */
  t(path, vars) {
    const lookup = (obj, keyPath) =>
      keyPath.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

    let val = lookup(TRANSLATIONS[this.lang], path);
    if (val === undefined) val = lookup(TRANSLATIONS.en, path);
    if (typeof val !== "string") return val !== undefined ? val : path;

    if (vars && typeof vars === "object") {
      Object.entries(vars).forEach(([k, v]) => {
        val = val.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
      });
    }
    return val;
  },

  getMenuItem(item) {
    const tr = TRANSLATIONS[this.lang]?.menuItems?.[item.id];
    const unitTr = item.unit ? this.t(`units.${item.unit}`) : "";
    return {
      ...item,
      name: tr?.name || item.name,
      description: tr?.description || item.description,
      unit: unitTr && unitTr !== `units.${item.unit}` ? unitTr : item.unit || "",
      tags: (item.tags || []).map((tag) => {
        const mapped = TRANSLATIONS[this.lang]?.menuTags?.[tag];
        return mapped || tag;
      })
    };
  },

  getCategoryLabel(catId) {
    return TRANSLATIONS[this.lang]?.menuCategories?.[catId] || TRANSLATIONS.en?.menuCategories?.[catId] || "";
  },

  getHomeCategory(cat) {
    const tr = TRANSLATIONS[this.lang]?.homeCategories?.[cat.id];
    return {
      ...cat,
      title: tr?.title || cat.title,
      subtitle: tr?.subtitle || cat.subtitle,
      badge: tr?.badge || cat.badge
    };
  },

  getPlan(plan) {
    const tr = TRANSLATIONS[this.lang]?.tiffinPage?.plans?.[plan.id];
    return {
      ...plan,
      name: tr?.name || plan.name,
      badge: tr?.badge || plan.badge,
      period: tr?.period || plan.period,
      summary: tr?.summary || plan.summary,
      features: tr?.features || plan.features
    };
  },

  getCurrentMeta() {
    const page = window.location.pathname.split("/").pop() || "index.html";
    return TRANSLATIONS[this.lang]?.meta?.[page] || TRANSLATIONS.en?.meta?.[page] || null;
  },

  /**
   * Injects compact language switcher dropdown into desktop header & mobile drawer.
   */
  injectSwitchers() {
    const rightControls = document.querySelector(".site-navbar .order-lg-3");
    if (rightControls && !document.getElementById("langDropdownBtn")) {
      const html = `
        <div class="dropdown d-none d-lg-block">
          <button class="lang-btn dropdown-toggle" type="button" id="langDropdownBtn"
                  data-bs-toggle="dropdown" aria-expanded="false" aria-label="Change language">
            <i class="bi bi-translate text-leaf"></i>
            <span class="js-current-lang-label">English</span>
          </button>
          <ul class="dropdown-menu dropdown-menu-end lang-menu shadow-sm" aria-labelledby="langDropdownBtn">
            ${SUPPORTED_LANGUAGES.map(
              (l) => `
                <li>
                  <button type="button" class="dropdown-item lang-option d-flex justify-content-between align-items-center"
                          data-lang-select="${l.code}">
                    <span>${l.label}</span>
                    <i class="bi bi-check2 text-leaf fw-bold d-none js-lang-check"></i>
                  </button>
                </li>
              `
            ).join("")}
          </ul>
        </div>
      `;
      rightControls.insertAdjacentHTML("afterbegin", html);
    }

    const mobileCollapse = document.getElementById("mainNavbar");
    if (mobileCollapse && !mobileCollapse.querySelector(".mobile-lang-switcher")) {
      const mobileHtml = `
        <div class="mobile-lang-switcher d-lg-none pt-3 mt-2 border-top">
          <div class="small fw-semibold text-muted mb-2">
            <i class="bi bi-translate text-leaf me-1"></i>
            <span data-i18n="nav.language">Language</span>
          </div>
          <div class="d-flex gap-2">
            ${SUPPORTED_LANGUAGES.map(
              (l) => `
                <button type="button" class="btn btn-sm flex-fill lang-pill" data-lang-select="${l.code}">
                  ${l.label}
                </button>
              `
            ).join("")}
          </div>
        </div>
      `;
      mobileCollapse.insertAdjacentHTML("beforeend", mobileHtml);
    }

    document.querySelectorAll("[data-lang-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-lang-select");
        this.setLanguage(code);
      });
    });

    this.updateSwitcherUI();
  },

  updateSwitcherUI() {
    const active = SUPPORTED_LANGUAGES.find((l) => l.code === this.lang) || SUPPORTED_LANGUAGES[0];

    document.querySelectorAll(".js-current-lang-label").forEach((el) => {
      el.textContent = active.label;
    });

    document.querySelectorAll("[data-lang-select]").forEach((btn) => {
      const isSelected = btn.getAttribute("data-lang-select") === this.lang;
      btn.classList.toggle("active", isSelected);
      const check = btn.querySelector(".js-lang-check");
      if (check) check.classList.toggle("d-none", !isSelected);
    });
  },

  /**
   * Translates every element carrying data-i18n / placeholder / aria / meta tags.
   */
  applyDOM() {
    // 1. Page title & meta description
    const meta = this.getCurrentMeta();
    if (meta) {
      document.title = meta.title;
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) descMeta.setAttribute("content", meta.description);
    }

    // 2. Text content
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const translated = this.t(key);
      if (typeof translated === "string") el.textContent = translated;
    });

    // 3. Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const translated = this.t(key);
      if (typeof translated === "string") el.setAttribute("placeholder", translated);
    });

    // 4. Select option text
    document.querySelectorAll("option[data-i18n-opt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-opt");
      const translated = this.t(key);
      if (typeof translated === "string") el.textContent = translated;
    });

    // 5. WhatsApp localized data-wa-text attributes (ONLY verified official wa.me URL)
    document.querySelectorAll("[data-wa-key]").forEach((el) => {
      const key = el.getAttribute("data-wa-key");
      const msg = this.t(key, { brand: SITE_CONFIG.brand.name });
      const safeUrl =
        typeof SatvikSecurity !== "undefined" ? SatvikSecurity.buildSafeWhatsAppUrl(msg) : null;
      if (safeUrl) {
        el.setAttribute("href", safeUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("aria-disabled");
      } else {
        el.setAttribute("href", "#");
        el.setAttribute("aria-disabled", "true");
      }
    });
  }
};
