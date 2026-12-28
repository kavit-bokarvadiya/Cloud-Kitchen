/**
 * ============================================================
 * SATVIK BHOJAN — Feature Enhancement Translations (EN / GU / HI)
 * ============================================================
 * Extends TRANSLATIONS from js/translations.js cleanly without
 * duplicating or risking edits to existing keys.
 */

(function () {
  if (typeof TRANSLATIONS === "undefined") return;

  const EXTRA_TRANSLATIONS = {
    en: {
      todaysMenu: {
        eyebrow: "Fresh Today",
        title: "Today's Menu & Live Availability",
        subtitle: "Prepared fresh in small batches right before dispatch. Confirm exact daily sabzi on WhatsApp.",
        lunchLabel: "Today's Lunch Special",
        dinnerLabel: "Today's Dinner Special",
        snacksLabel: "Today's Snacks",
        seasonalLabel: "Seasonal Food Special",
        frequentEyebrow: "Customer Favourites",
        frequentTitle: "Frequently Ordered Items",
        recentTitle: "Recently Viewed Items",
        updateNote: "Availability is updated centrally in js/config.js. Limited batches sell out early."
      },
      availability: {
        available: "Available",
        limited: "Limited Qty",
        sold_out: "Sold Out"
      },
      badges: {
        newArrival: "New Arrival",
        seasonal: "Seasonal Special",
        bestSeller: "Best Seller"
      },
      dietaryTags: {
        "Vegetarian": "Vegetarian",
        "Vegan": "Vegan",
        "Jain": "Jain",
        "No Onion / Garlic": "No Onion / Garlic"
      },
      customize: {
        btnShort: "Customize",
        modalTitle: "Customize Your Dish",
        spiceHeading: "Choose Spice Level",
        addonsHeading: "Optional Add-ons",
        jainHeading: "Dietary Preference",
        instrHeading: "Special Instructions (Optional)",
        instrPlaceholder: "e.g. Less oil, pack chutney separately, extra lemon",
        basePrice: "Base Price",
        addonTotal: "Add-ons",
        itemTotal: "Item Total",
        addToCartBtn: "Add to Cart",
        customLabel: "Customized"
      },
      details: {
        btnTitle: "View dish details & ingredients",
        modalTitle: "Dish Details & Transparency",
        portion: "Portion Size",
        prepStyle: "Preparation Style",
        ingredients: "Key Ingredients",
        allergens: "Allergen Information",
        dietaryTags: "Dietary Tags",
        nutritionTitle: "Nutritional Information",
        nutritionNote: "We do not publish unverified calorie counts or make medical claims. All meals are cooked fresh with clean homestyle ingredients.",
        defaultPortion: "Fresh single serving prepared to order.",
        defaultPrep: "Homestyle small-batch preparation with low oil and RO water.",
        defaultIngredients: "Fresh seasonal vegetables, trusted grains, pulses and natural Indian spices.",
        defaultAllergens: "Please inform us on WhatsApp if you have any food allergies before ordering."
      },
      reviews: {
        sampleNotice: "Sample Placeholder Reviews — Replace with real verified customer feedback before launching publicly.",
        writeBtn: "Write a Review",
        googleTitle: "Google Business Reviews",
        googleDesc: "Once our Google Business profile is verified, direct review links and live ratings will appear here.",
        googleBtn: "Google Reviews (Coming Soon)",
        modalTitle: "Share Your Feedback",
        lblName: "Your Name *",
        phName: "Full name",
        lblRating: "Star Rating *",
        lblText: "Your Review *",
        phText: "Tell us what you enjoyed or how we can improve...",
        lblPhoto: "Customer Food Photo (Optional)",
        photoHint: "You can attach your food photo directly inside WhatsApp after clicking submit.",
        submitBtn: "Send Review on WhatsApp",
        formErr: "Please enter your name and a short review.",
        formSuccess: "Thank you! Opening WhatsApp to share your feedback.",
        waTemplate: "Namaste *{brand}*! I would like to share a *Customer Review*:\n\n• Name: {name}\n• Rating: {rating}/5 Stars\n• Review: {text}\n\n(I can attach my food photo here if available.)"
      },
      tiffinExtra: {
        mealsLabel: "Meals Included",
        mealsUnit: "Meal",
        mealsUnitPlural: "Meals",
        startDateLabel: "Preferred Start Date *",
        manageTitle: "Already a Tiffin Subscriber?",
        manageDesc: "Easily pause your upcoming meal or enquire about renewing your plan directly on WhatsApp.",
        pauseBtn: "Pause Subscription",
        renewBtn: "Renewal Enquiry",
        pauseWa: "Namaste *{brand}*! I would like to *Pause my Tiffin Subscription*:\n\n• Subscriber Name:\n• Registered Mobile:\n• Pause From Date:\n• Resume Date (Optional):\n• Slot (Lunch / Dinner):\n\nPlease confirm the pause & carry-forward meals.",
        renewWa: "Namaste *{brand}*! I would like to *Renew my Tiffin Subscription*:\n\n• Subscriber Name:\n• Registered Mobile:\n• Plan to Renew (7 / 15 / 30 Days):\n• Preferred Start Date:\n\nPlease share renewal pricing & confirmation."
      },
      policiesSection: {
        eyebrow: "Policies & Transparency",
        title: "Delivery, Pickup & Business Policies",
        subtitle: "Clear, honest rules so you always know what to expect before ordering or starting a tiffin plan.",
        verifyBtn: "Verify Delivery Area on WhatsApp",
        verifyWa: "Namaste *{brand}*! Please check if delivery is available at my Ahmedabad location:"
      },
      faqSection: {
        eyebrow: "Got Questions?",
        title: "Frequently Asked Questions",
        subtitle: "Quick answers about our daily tiffins, customization, bulk orders, delivery, pickup and policies."
      },
      newPlans: {
        "plan-7day": {
          name: "7-Day Plan", badge: "Weekly Trial", period: "/ 7 meals",
          summary: "Ideal 7-meal plan to experience our rotating menu before a longer commitment.",
          features: ["7 Fresh Lunch OR Dinner tiffins", "Rotating seasonal sabzi menu", "Easy pause with 1-day prior notice", "Priority WhatsApp coordination"]
        },
        "plan-15day": {
          name: "15-Day Plan", badge: "Bi-Weekly Value", period: "/ 15 meals",
          summary: "Flexible half-month Gujarati tiffin plan suited for busy workweeks.",
          features: ["15 Fresh Lunch OR Dinner tiffins", "Weekly menu shared on WhatsApp", "Carry-forward up to 2 skipped meals", "Jain & low-spice options available"]
        },
        "plan-30day": {
          name: "30-Day Plan", badge: "Best Value", period: "/ 30 meals",
          summary: "Complete 30-meal monthly Gujarati tiffin plan with homemade consistency.",
          features: ["30 Fresh Lunch OR Dinner meals", "Weekly menu shared every Sunday", "Carry-forward up to 5 skipped meals", "Jain & low-spice options available"]
        }
      },
      mobileOrderBar: {
        items: "item(s)",
        viewOrder: "View Order"
      },
      uiTransform: {
        navGallery: "Kitchen Gallery",
        heroTitleStart: "Ghar Jevu Swad, ",
        heroTitleHighlight: "Prem Thi Banavelu.",
        heroScript: "Authentic Homemade Gujarati Food",
        heroLead: "Wholesome, hygienic and freshly prepared Gujarati thalis, daily tiffin services and classic snacks — crafted with traditional taste and homely care in Ahmedabad.",
        featuredEyebrow: "Signature Dishes",
        featuredTitle: "Fresh From Our Gujarati Kitchen",
        featuredSubtitle: "Handpicked customer favourites cooked fresh in small batches. Select your quantity and add directly to your cart.",
        homeCats: {
          "gujarati-thali": { title: "Gujarati Thali", subtitle: "Traditional full-course thalis", badge: "Signature" },
          "lunch-tiffin": { title: "Lunch Tiffin", subtitle: "Fresh midday office & home dabba", badge: "Daily Fresh" },
          "dinner-tiffin": { title: "Dinner Tiffin", subtitle: "Light, warm evening meals", badge: "Homestyle" },
          "thepla-combos": { title: "Thepla & Combos", subtitle: "Soft methi & masala theplas", badge: "All-Day" },
          "bhakri-combos": { title: "Bhakri & Combos", subtitle: "Bajra, jowar & wheat classics", badge: "Healthy Millet" },
          "gujarati-snacks": { title: "Gujarati Snacks", subtitle: "Dhokla, khandvi, handvo & more", badge: "Farsan" },
          "maggi-combos": { title: "Maggi & Combos", subtitle: "Hot masala comfort bowls", badge: "Evening Fav" }
        },
        combos: {
          eyebrow: "Mix & Match Meals",
          title: "Special Gujarati Food Combos",
          subtitle: "Choose your favourite combo, adjust item quantities, see the live total and add directly to your cart.",
          itemsSelected: "{count} item(s) selected",
          totalLabel: "Combo Total",
          addComboBtn: "Add Combo to Cart",
          emptyErr: "Please select at least 1 item to add this combo.",
          addedToast: "Added {count} item(s) from \"{combo}\" to your cart!",
          viewMenuLink: "Browse Full Menu",
          badges: {
            bestseller: "Popular",
            healthy: "Healthy Choice",
            morning: "Morning Fav",
            popular: "Complete Meal",
            family: "Family Pack"
          }
        },
        whyTitle: "Why Choose Satvik Bhojan?",
        whySubtitle: "Every meal we prepare stays true to honest homemade Gujarati cooking — fresh, clean and full of care.",
        why6: {
          c1Title: "Freshly Prepared Food",
          c1Desc: "Cooked in small batches before lunch and dinner slots — never reheated leftovers.",
          c2Title: "Authentic Gujarati Taste",
          c2Desc: "Balanced traditional flavours of dal, kadhi, seasonal sabzi, thepla and bhakri.",
          c3Title: "Quality Ingredients",
          c3Desc: "Fresh seasonal vegetables, chakki wheat flour, trusted oils and aromatic spices.",
          c4Title: "Hygienic Preparation",
          c4Desc: "Clean pure-veg kitchen setup, RO water and neat food-grade packaging.",
          c5Title: "Homemade Food Experience",
          c5Desc: "Light on oil and gentle on digestion — crafted the way we cook for our family.",
          c6Title: "Convenient WhatsApp Ordering",
          c6Desc: "Add dishes to cart and confirm availability or delivery charges directly on WhatsApp."
        },
        kitchenTitle: "A Peek Inside Our Kitchen",
        storyEyebrow: "Our Story & Food Experience",
        storyTitle: "Rooted in Traditional Gujarati Food Culture",
        storyP1: "At Satvik Bhojan, cooking is more than a daily routine — it is the warmth of serving fresh, nourishing food just like home. From sourcing crisp morning vegetables to rolling soft rotlis on the tawa, every step honours traditional Gujarati kitchens.",
        storyP2: "Whether you order a single comforting thali, a weekly tiffin dabba, or fresh evening farsan, your meal is cooked cleanly in small batches with balanced seasoning and packed neatly to arrive fresh.",
        storyCta: "Read Our Full Story",
        reviewsEmptyTitle: "Honest Feedback Matters to Us",
        reviewsEmptyDesc: "We never display fake ratings or fabricated testimonials. Verified customer reviews from our Ahmedabad community will be shared here as they arrive.",
        reviewsBeFirst: "Tried Satvik Bhojan? Share your genuine feedback directly with our kitchen team on WhatsApp.",
        footerCtaTitle: "Hungry for Ghar Jevu Gujarati Food?",
        footerCtaSub: "Ask for today's fresh lunch & dinner sabzi menu directly on WhatsApp.",
        footerCtaBtn: "Get Today's Menu",
        footerCatsHeading: "Food Categories",
        footerTimingsHeading: "Timings & Contact",
        footerPoliciesLink: "Delivery & Policies",
        footerFaqLink: "FAQs",
        viewFullGallery: "View Full Kitchen Gallery",
        galleryCrumb: "Kitchen Gallery",
        galleryHeroScript: "Behind The Scenes • Clean Pure-Veg Kitchen",
        galleryStrip: "Clean, Pure-Veg Gujarati Cloud Kitchen in Ahmedabad • Watch How We Cook Fresh",
        galleryStripLink: "Explore Today's Menu",
        galleryMetaTitle: "Kitchen Gallery | Satvik Bhojan — A Peek Inside Our Kitchen",
        galleryMetaDesc: "Take a peek inside Satvik Bhojan's hygienic pure-veg Gujarati cloud kitchen in Ahmedabad. View kitchen photos, food preparation moments and behind-the-scenes videos.",
        galleryCtaTitle: "Clean Kitchen. Honest Ingredients. Fresh Daily Meals.",
        galleryCtaSub: "Taste the warmth of homemade Gujarati food prepared with care in our Ahmedabad cloud kitchen."
      }
    },

    gu: {
      todaysMenu: {
        eyebrow: "આજે તાજું",
        title: "આજનું મેનૂ અને ઉપલબ્ધતા",
        subtitle: "ડિસ્પેચ પહેલાં નાના બેચમાં તાજું બનાવેલું. આજનું ચોક્કસ શાક WhatsApp પર કન્ફર્મ કરો.",
        lunchLabel: "આજનું લંચ સ્પેશિયલ",
        dinnerLabel: "આજનું ડિનર સ્પેશિયલ",
        snacksLabel: "આજના નાસ્તા",
        seasonalLabel: "મોસમી ખાસ વાનગી",
        frequentEyebrow: "ગ્રાહકોની પસંદ",
        frequentTitle: "વારંવાર ઓર્ડર થતી વાનગીઓ",
        recentTitle: "તાજેતરમાં જોયેલી વાનગીઓ",
        updateNote: "ઉપલબ્ધતા js/config.js માંથી સરળતાથી બદલી શકાય છે. મર્યાદિત બેચ જલ્દી પૂર્ણ થાય છે."
      },
      availability: {
        available: "ઉપલબ્ધ",
        limited: "મર્યાદિત જથ્થો",
        sold_out: "સોલ્ડ આઉટ"
      },
      badges: {
        newArrival: "નવી વાનગી",
        seasonal: "મોસમી સ્પેશિયલ",
        bestSeller: "બેસ્ટ સેલર"
      },
      dietaryTags: {
        "Vegetarian": "શાકાહારી",
        "Vegan": "વીગન",
        "Jain": "જૈન",
        "No Onion / Garlic": "કાંદા / લસણ વગર"
      },
      customize: {
        btnShort: "કસ્ટમાઇઝ",
        modalTitle: "તમારી વાનગી કસ્ટમાઇઝ કરો",
        spiceHeading: "તીખાશ પસંદ કરો",
        addonsHeading: "વધારાના એડ-ઓન",
        jainHeading: "ખાન-પાન પસંદગી",
        instrHeading: "ખાસ સૂચના (વૈકલ્પિક)",
        instrPlaceholder: "દા.ત. ઓછું તેલ, ચટણી અલગ પેક કરો, વધારાનું લીંબુ",
        basePrice: "મૂળ ભાવ",
        addonTotal: "એડ-ઓન",
        itemTotal: "કુલ રકમ",
        addToCartBtn: "કાર્ટમાં ઉમેરો",
        customLabel: "કસ્ટમાઇઝ્ડ"
      },
      details: {
        btnTitle: "વાનગીની વિગતો અને સામગ્રી જુઓ",
        modalTitle: "વાનગીની વિગતો અને પારદર્શિતા",
        portion: "જથ્થો / પોર્શન",
        prepStyle: "બનાવવાની રીત",
        ingredients: "મુખ્ય સામગ્રી",
        allergens: "એલર્જી માહિતી",
        dietaryTags: "ડાયેટરી ટેગ્સ",
        nutritionTitle: "ન્યુટ્રિશનલ માહિતી",
        nutritionNote: "અમે અપ્રમાણિત કેલરી આંકડા કે તબીબી દાવા કરતા નથી. દરેક ભોજન શુદ્ધ અને ઘર જેવી સામગ્રીથી તાજું બને છે.",
        defaultPortion: "ઓર્ડર મુજબ તાજું સિંગલ સર્વિંગ.",
        defaultPrep: "ઓછા તેલ અને RO પાણી સાથે ઘર જેવી નાના બેચની રસોઈ.",
        defaultIngredients: "તાજા મોસમી શાકભાજી, શુદ્ધ અનાજ, કઠોળ અને કુદરતી મસાલા.",
        defaultAllergens: "ઓર્ડર કરતાં પહેલાં કોઈ ફૂડ એલર્જી હોય તો WhatsApp પર જાણ કરો."
      },
      reviews: {
        sampleNotice: "નમૂનારૂપ પ્લેસહોલ્ડર રિવ્યૂ — લાઈવ કરતાં પહેલાં સાચા ગ્રાહકોના રિવ્યૂ અહીં ઉમેરજો.",
        writeBtn: "રિવ્યૂ લખો",
        googleTitle: "Google બિઝનેસ રિવ્યૂઝ",
        googleDesc: "અમારું Google બિઝનેસ પ્રોફાઇલ વેરિફાય થતાં જ સીધી રિવ્યૂ લિંક અને રેટિંગ અહીં દેખાશે.",
        googleBtn: "Google રિવ્યૂઝ (ટૂંક સમયમાં)",
        modalTitle: "તમારો અનુભવ શેર કરો",
        lblName: "તમારું નામ *",
        phName: "પૂરું નામ",
        lblRating: "સ્ટાર રેટિંગ *",
        lblText: "તમારો રિવ્યૂ *",
        phText: "તમને શું ગમ્યું અથવા અમે શું સુધારી શકીએ તે લખો...",
        lblPhoto: "ફૂડ ફોટો (વૈકલ્પિક)",
        photoHint: "સબમિટ કર્યા બાદ WhatsApp માં તમે તમારો ફૂડ ફોટો સીધો જોડી શકો છો.",
        submitBtn: "WhatsApp પર રિવ્યૂ મોકલો",
        formErr: "મહેરબાની કરીને નામ અને ટૂંકો રિવ્યૂ લખો.",
        formSuccess: "આભાર! તમારો પ્રતિભાવ મોકલવા WhatsApp ખુલી રહ્યું છે.",
        waTemplate: "નમસ્તે *{brand}*! હું *ગ્રાહક રિવ્યૂ* શેર કરવા માંગું છું:\n\n• નામ: {name}\n• રેટિંગ: {rating}/5 સ્ટાર\n• રિવ્યૂ: {text}\n\n(હું અહીં મારો ફૂડ ફોટો પણ મોકલી શકું છું.)"
      },
      tiffinExtra: {
        mealsLabel: "કુલ ટિફિન",
        mealsUnit: "ટિફિન",
        mealsUnitPlural: "ટિફિન",
        startDateLabel: "પસંદની શરૂઆતની તારીખ *",
        manageTitle: "પહેલેથી ટિફિન સબ્સ્ક્રાઇબર છો?",
        manageDesc: "તમારું આવનારું ટિફિન સરળતાથી પોઝ કરો અથવા પ્લાન રિન્યુ કરવા માટે WhatsApp પર મેસેજ કરો.",
        pauseBtn: "સબ્સ્ક્રિપ્શન પોઝ કરો",
        renewBtn: "રિન્યુઅલ પૂછપરછ",
        pauseWa: "નમસ્તે *{brand}*! હું મારું *ટિફિન સબ્સ્ક્રિપ્શન પોઝ* કરવા માંગું છું:\n\n• સબ્સ્ક્રાઇબરનું નામ:\n• રજિસ્ટર્ડ મોબાઇલ:\n• પોઝ કરવાની તારીખ:\n• ફરી શરૂ કરવાની તારીખ (વૈકલ્પિક):\n• સ્લોટ (લંચ / ડિનર):\n\nમહેરબાની કરીને કન્ફર્મ કરશો.",
        renewWa: "નમસ્તે *{brand}*! હું મારું *ટિફિન સબ્સ્ક્રિપ્શન રિન્યુ* કરવા માંગું છું:\n\n• સબ્સ્ક્રાઇબરનું નામ:\n• રજિસ્ટર્ડ મોબાઇલ:\n• પ્લાન (7 / 15 / 30 દિવસ):\n• શરૂઆતની તારીખ:\n\nમહેરબાની કરીને રિન્યુઅલ ભાવ જણાવશો."
      },
      policiesSection: {
        eyebrow: "પોલિસી અને પારદર્શિતા",
        title: "ડિલિવરી, પિકઅપ અને બિઝનેસ પોલિસી",
        subtitle: "ઓર્ડર કે ટિફિન પ્લાન શરૂ કરતાં પહેલાં સ્પષ્ટ અને સરળ નિયમો.",
        verifyBtn: "WhatsApp પર વિસ્તાર ચેક કરો",
        verifyWa: "નમસ્તે *{brand}*! મહેરબાની કરીને ચેક કરશો કે અમદાવાદમાં મારા વિસ્તારમાં ડિલિવરી ઉપલબ્ધ છે:"
      },
      faqSection: {
        eyebrow: "પ્રશ્નો છે?",
        title: "વારંવાર પૂછાતા પ્રશ્નો (FAQ)",
        subtitle: "દૈનિક ટિફિન, કસ્ટમાઇઝેશન, બલ્ક ઓર્ડર, ડિલિવરી, પિકઅપ અને પોલિસી વિશેના જવાબો."
      },
      newPlans: {
        "plan-7day": {
          name: "7-દિવસનો પ્લાન", badge: "સાપ્તાહિક ટ્રાયલ", period: "/ 7 ટિફિન",
          summary: "લાંબા પ્લાન પહેલાં અમારું બદલાતું મેનૂ અજમાવવા માટે 7 ટિફિનનો શ્રેષ્ઠ પ્લાન.",
          features: ["7 તાજા લંચ અથવા ડિનર ટિફિન", "બદલાતું મોસમી શાક મેનૂ", "1 દિવસ પહેલાં જાણ કરી સરળ પોઝ", "પ્રાથમિકતા WhatsApp સપોર્ટ"]
        },
        "plan-15day": {
          name: "15-દિવસનો પ્લાન", badge: "અર્ધ-માસિક બચત", period: "/ 15 ટિફિન",
          summary: "વ્યસ્ત અઠવાડિયાઓ માટે લવચીક 15 દિવસનો ગુજરાતી ટિફિન પ્લાન.",
          features: ["15 તાજા લંચ અથવા ડિનર ટિફિન", "WhatsApp પર સાપ્તાહિક મેનૂ", "2 સ્કિપ કરેલા ટિફિન આગળ વધે", "જૈન અને ઓછું તીખું વિકલ્પ"]
        },
        "plan-30day": {
          name: "30-દિવસનો પ્લાન", badge: "શ્રેષ્ઠ બચત", period: "/ 30 ટિફિન",
          summary: "ઘર જેવા સાતત્ય સાથે 30 તાજા ગુજરાતી ટિફિનનો સંપૂર્ણ માસિક પ્લાન.",
          features: ["30 તાજા લંચ અથવા ડિનર ટિફિન", "દર રવિવારે સાપ્તાહિક મેનૂ", "5 સ્કિપ કરેલા ટિફિન આગળ વધે", "જૈન અને ઓછું તીખું વિકલ્પ"]
        }
      },
      mobileOrderBar: {
        items: "વાનગી",
        viewOrder: "ઓર્ડર જુઓ"
      },
      uiTransform: {
        navGallery: "કિચન ગેલેરી",
        heroTitleStart: "ઘર જેવો સ્વાદ, ",
        heroTitleHighlight: "પ્રેમથી બનાવેલું.",
        heroScript: "અસલ ઘર જેવું ગુજરાતી ભોજન",
        heroLead: "અમદાવાદમાં તાજું, સ્વચ્છ અને ઘર જેવી સંભાળ સાથે બનાવેલું ગુજરાતી થાળી, દૈનિક ટિફિન અને પરંપરાગત નાસ્તા.",
        featuredEyebrow: "ખાસ વાનગીઓ",
        featuredTitle: "અમારા ગુજરાતી રસોડામાંથી તાજું",
        featuredSubtitle: "ગ્રાહકોની મનપસંદ વાનગીઓ નાના બેચમાં તાજી બનાવેલી. જથ્થો પસંદ કરી સીધા કાર્ટમાં ઉમેરો.",
        homeCats: {
          "gujarati-thali": { title: "ગુજરાતી થાળી", subtitle: "પરંપરાગત સંપૂર્ણ થાળી", badge: "ખાસ" },
          "lunch-tiffin": { title: "લંચ ટિફિન", subtitle: "બપોરનું તાજું ઓફિસ અને ઘર ટિફિન", badge: "દરરોજ તાજું" },
          "dinner-tiffin": { title: "ડિનર ટિફિન", subtitle: "હલકું અને ગરમ રાત્રિભોજન", badge: "ઘર જેવું" },
          "thepla-combos": { title: "થેપલા અને કોમ્બો", subtitle: "નરમ મેથી અને મસાલા થેપલા", badge: "ઓલ-ડે" },
          "bhakri-combos": { title: "ભાખરી અને કોમ્બો", subtitle: "બાજરી, જુવાર અને ઘઉં ભાખરી", badge: "હેલ્ધી મિલેટ" },
          "gujarati-snacks": { title: "ગુજરાતી નાસ્તા", subtitle: "ઢોકળા, ખાંડવી, હાંડવો અને વધુ", badge: "ફરસાણ" },
          "maggi-combos": { title: "મેગી અને કોમ્બો", subtitle: "ગરમાગરમ મસાલા મેગી બાઉલ", badge: "સાંજની પસંદ" }
        },
        combos: {
          eyebrow: "મિક્સ એન્ડ મેચ કોમ્બો",
          title: "સ્પેશિયલ ગુજરાતી ફૂડ કોમ્બો",
          subtitle: "તમારો મનપસંદ કોમ્બો પસંદ કરો, જથ્થો બદલો, કુલ રકમ જુઓ અને સીધો કાર્ટમાં ઉમેરો.",
          itemsSelected: "{count} વાનગી પસંદ કરી",
          totalLabel: "કોમ્બો કુલ",
          addComboBtn: "કોમ્બો કાર્ટમાં ઉમેરો",
          emptyErr: "કૃપા કરીને ઓછામાં ઓછી 1 વાનગી પસંદ કરો.",
          addedToast: "\"{combo}\" માંથી {count} વાનગી કાર્ટમાં ઉમેરાઈ!",
          viewMenuLink: "સંપૂર્ણ મેનૂ જુઓ",
          badges: {
            bestseller: "લોકપ્રિય",
            healthy: "હેલ્ધી પસંદગી",
            morning: "સવારની પસંદ",
            popular: "સંપૂર્ણ ભોજન",
            family: "ફેમિલી પેક"
          }
        },
        whyTitle: "સાત્વિક ભોજન શા માટે પસંદ કરવું?",
        whySubtitle: "દરેક ભોજન શુદ્ધ, તાજું અને ઘર જેવી ગુજરાતી રસોઈની પરંપરા મુજબ બનાવાય છે.",
        why6: {
          c1Title: "તાજું બનાવેલું ભોજન",
          c1Desc: "દરેક લંચ અને ડિનર સ્લોટ પહેલાં નાના બેચમાં તાજું બનાવેલું.",
          c2Title: "અસલ ગુજરાતી સ્વાદ",
          c2Desc: "દાળ, કઢી, મોસમી શાક, થેપલા અને ભાખરીનો સંતુલિત પરંપરાગત સ્વાદ.",
          c3Title: "શ્રેષ્ઠ ગુણવત્તાવાળી સામગ્રી",
          c3Desc: "તાજા મોસમી શાકભાજી, ચક્કી ઘઉંનો લોટ, શુદ્ધ તેલ અને મસાલા.",
          c4Title: "સ્વચ્છ તૈયારી",
          c4Desc: "સ્વચ્છ શાકાહારી રસોડું, RO પાણી અને સુરક્ષિત ફૂડ-ગ્રેડ પેકિંગ.",
          c5Title: "ઘર જેવો અનુભવ",
          c5Desc: "ઓછા તેલમાં અને પચવામાં હલકું — પરિવાર માટે બનાવીએ એવું જ.",
          c6Title: "સરળ WhatsApp ઓર્ડરિંગ",
          c6Desc: "કાર્ટમાં વાનગી ઉમેરો અને સીધું WhatsApp પર કન્ફર્મ કરો."
        },
        kitchenTitle: "અમારા રસોડાની એક ઝલક",
        storyEyebrow: "અમારી વાર્તા અને ભોજનનો અનુભવ",
        storyTitle: "પરંપરાગત ગુજરાતી ભોજન સંસ્કૃતિ સાથે જોડાયેલું",
        storyP1: "સાત્વિક ભોજનમાં રસોઈ માત્ર રોજિંદું કામ નથી — એ ઘર જેવી ઉષ્મા અને પ્રેમથી તાજું ભોજન પીરસવાની પરંપરા છે. તાજા શાકભાજી પસંદ કરવાથી લઈને તવા પર નરમ રોટલી શેકવા સુધી દરેક પગલું શુદ્ધ છે.",
        storyP2: "તમે એક થાળી મંગાવો, સાપ્તાહિક ટિફિન લો કે સાંજના નાસ્તા — દરેક ભોજન નાના બેચમાં સ્વચ્છતાથી બનાવીને ગરમ પેક કરાય છે.",
        storyCta: "અમારી સંપૂર્ણ વાર્તા વાંચો",
        reviewsEmptyTitle: "સાચો પ્રતિભાવ અમારા માટે મહત્વનો છે",
        reviewsEmptyDesc: "અમે ક્યારેય નકલી રિવ્યૂ કે રેટિંગ મૂકતા નથી. અમદાવાદના સાચા ગ્રાહકોના રિવ્યૂ અહીં ઉપલબ્ધ થતાં જ શેર કરાશે.",
        reviewsBeFirst: "સાત્વિક ભોજનનો સ્વાદ ચાખ્યો છે? WhatsApp પર તમારો સાચો અનુભવ શેર કરો.",
        footerCtaTitle: "ઘર જેવું ગુજરાતી ભોજન જમવાની ઈચ્છા છે?",
        footerCtaSub: "આજનું તાજું લંચ અને ડિનર શાક મેનૂ સીધું WhatsApp પર મેળવો.",
        footerCtaBtn: "આજનું મેનૂ મેળવો",
        footerCatsHeading: "ફૂડ કેટેગરી",
        footerTimingsHeading: "સમય અને સંપર્ક",
        footerPoliciesLink: "ડિલિવરી અને પોલિસી",
        footerFaqLink: "FAQs",
        viewFullGallery: "સંપૂર્ણ કિચન ગેલેરી જુઓ",
        galleryCrumb: "કિચન ગેલેરી",
        galleryHeroScript: "પડદા પાછળ • સ્વચ્છ શુદ્ધ શાકાહારી રસોડું",
        galleryStrip: "અમદાવાદનું સ્વચ્છ શુદ્ધ શાકાહારી ગુજરાતી રસોડું • અમે તાજું કેવી રીતે બનાવીએ છીએ તે જુઓ",
        galleryStripLink: "આજનું મેનૂ જુઓ",
        galleryMetaTitle: "કિચન ગેલેરી | સાત્વિક ભોજન — અમારા રસોડાની એક ઝલક",
        galleryMetaDesc: "સાત્વિક ભોજનના સ્વચ્છ શુદ્ધ શાકાહારી ગુજરાતી રસોડાની એક ઝલક જુઓ — રસોઈની તૈયારી, ફોટા અને વિડિયો.",
        galleryCtaTitle: "સ્વચ્છ રસોડું. શુદ્ધ સામગ્રી. દરરોજ તાજું ભોજન.",
        galleryCtaSub: "અમદાવાદના અમારા રસોડામાં પ્રેમથી બનેલા ઘર જેવા ગુજરાતી ભોજનનો સ્વાદ માણો."
      }
    },

    hi: {
      todaysMenu: {
        eyebrow: "आज ताज़ा",
        title: "आज का मेन्यू और उपलब्धता",
        subtitle: "डिस्पैच से पहले छोटे बैच में ताज़ा तैयार। आज की सब्ज़ी WhatsApp पर कन्फर्म करें।",
        lunchLabel: "आज का लंच स्पेशल",
        dinnerLabel: "आज का डिनर स्पेशल",
        snacksLabel: "आज के स्नैक्स",
        seasonalLabel: "मौसमी खास व्यंजन",
        frequentEyebrow: "ग्राहकों की पसंद",
        frequentTitle: "अक्सर ऑर्डर किए जाने वाले व्यंजन",
        recentTitle: "हाल ही में देखे गए व्यंजन",
        updateNote: "उपलब्धता js/config.js से आसानी से बदली जा सकती है। सीमित बैच जल्दी समाप्त होते हैं।"
      },
      availability: {
        available: "उपलब्ध",
        limited: "सीमित मात्रा",
        sold_out: "सोल्ड आउट"
      },
      badges: {
        newArrival: "नया आगमन",
        seasonal: "मौसमी स्पेशल",
        bestSeller: "बेस्ट सेलर"
      },
      dietaryTags: {
        "Vegetarian": "शाकाहारी",
        "Vegan": "वीगन",
        "Jain": "जैन",
        "No Onion / Garlic": "बिना प्याज़ / लहसुन"
      },
      customize: {
        btnShort: "कस्टमाइज़",
        modalTitle: "अपनी डिश कस्टमाइज़ करें",
        spiceHeading: "तीखापन चुनें",
        addonsHeading: "वैकल्पिक ऐड-ऑन",
        jainHeading: "खान-पान पसंद",
        instrHeading: "विशेष निर्देश (वैकल्पिक)",
        instrPlaceholder: "जैसे कम तेल, चटनी अलग पैक करें, एक्स्ट्रा नींबू",
        basePrice: "बेस कीमत",
        addonTotal: "ऐड-ऑन",
        itemTotal: "कुल राशि",
        addToCartBtn: "कार्ट में जोड़ें",
        customLabel: "कस्टमाइज़्ड"
      },
      details: {
        btnTitle: "डिश विवरण और सामग्री देखें",
        modalTitle: "डिश विवरण और पारदर्शिता",
        portion: "मात्रा / पोर्शन",
        prepStyle: "बनाने का तरीका",
        ingredients: "मुख्य सामग्री",
        allergens: "एलर्जी जानकारी",
        dietaryTags: "डायटरी टैग्स",
        nutritionTitle: "पोषण जानकारी",
        nutritionNote: "हम अप्रमाणित कैलोरी या चिकित्सीय दावे नहीं करते। हर भोजन साफ और घर जैसी सामग्री से ताज़ा बनता है।",
        defaultPortion: "ऑर्डर के अनुसार ताज़ा सिंगल सर्विंग।",
        defaultPrep: "कम तेल और RO पानी के साथ घर जैसी छोटे बैच की तैयारी।",
        defaultIngredients: "ताज़ी मौसमी सब्ज़ियाँ, शुद्ध अनाज, दालें और प्राकृतिक मसाले।",
        defaultAllergens: "ऑर्डर से पहले किसी भी फूड एलर्जी की सूचना WhatsApp पर दें।"
      },
      reviews: {
        sampleNotice: "नमूना प्लेसहोल्डर समीक्षाएं — लाइव करने से पहले असली ग्राहक समीक्षाएं यहाँ जोड़ें।",
        writeBtn: "समीक्षा लिखें",
        googleTitle: "Google बिज़नेस समीक्षाएं",
        googleDesc: "हमारी Google बिज़नेस प्रोफाइल सत्यापित होते ही सीधी समीक्षा लिंक और रेटिंग यहाँ दिखेगी।",
        googleBtn: "Google समीक्षाएं (जल्द उपलब्ध)",
        modalTitle: "अपना अनुभव साझा करें",
        lblName: "आपका नाम *",
        phName: "पूरा नाम",
        lblRating: "स्टार रेटिंग *",
        lblText: "आपकी समीक्षा *",
        phText: "बताएं आपको क्या पसंद आया या हम क्या बेहतर कर सकते हैं...",
        lblPhoto: "फ़ूड फोटो (वैकल्पिक)",
        photoHint: "सबमिट करने के बाद WhatsApp में आप अपनी फ़ूड फोटो सीधे जोड़ सकते हैं।",
        submitBtn: "WhatsApp पर समीक्षा भेजें",
        formErr: "कृपया नाम और संक्षिप्त समीक्षा दर्ज करें।",
        formSuccess: "धन्यवाद! आपकी प्रतिक्रिया भेजने के लिए WhatsApp खुल रहा है।",
        waTemplate: "नमस्ते *{brand}*! मैं एक *ग्राहक समीक्षा* साझा करना चाहता/चाहती हूँ:\n\n• नाम: {name}\n• रेटिंग: {rating}/5 स्टार\n• समीक्षा: {text}\n\n(मैं यहाँ अपनी फ़ूड फोटो भी संलग्न कर सकता/सकती हूँ।)"
      },
      tiffinExtra: {
        mealsLabel: "कुल टिफिन",
        mealsUnit: "टिफिन",
        mealsUnitPlural: "टिफिन",
        startDateLabel: "पसंदीदा शुरूआती तारीख *",
        manageTitle: "पहले से टिफिन सब्सक्राइबर हैं?",
        manageDesc: "आने वाला टिफिन आसानी से पॉज़ करें या प्लान रिन्यू करने के लिए सीधे WhatsApp पर मैसेज करें।",
        pauseBtn: "सब्सक्रिप्शन पॉज़ करें",
        renewBtn: "रिन्यूअल पूछताछ",
        pauseWa: "नमस्ते *{brand}*! मैं अपना *टिफिन सब्सक्रिप्शन पॉज़* करना चाहता/चाहती हूँ:\n\n• सब्सक्राइबर का नाम:\n• रजिस्टर्ड मोबाइल:\n• पॉज़ तारीख:\n• फिर से शुरू तारीख (वैकल्पिक):\n• स्लॉट (लंच / डिनर):\n\nकृपया पुष्टि करें।",
        renewWa: "नमस्ते *{brand}*! मैं अपना *टिफिन सब्सक्रिप्शन रिन्यू* करना चाहता/चाहती हूँ:\n\n• सब्सक्राइबर का नाम:\n• रजिस्टर्ड मोबाइल:\n• प्लान (7 / 15 / 30 दिन):\n• शुरूआती तारीख:\n\nकृपया रिन्यूअल कीमत बताएं।"
      },
      policiesSection: {
        eyebrow: "नीतियां और पारदर्शिता",
        title: "डिलीवरी, पिकअप और बिज़नेस नीतियां",
        subtitle: "ऑर्डर करने या टिफिन प्लान शुरू करने से पहले स्पष्ट और आसान नियम।",
        verifyBtn: "WhatsApp पर क्षेत्र जांचें",
        verifyWa: "नमस्ते *{brand}*! कृपया जांचें कि अहमदाबाद में मेरे क्षेत्र में डिलीवरी उपलब्ध है या नहीं:"
      },
      faqSection: {
        eyebrow: "कोई सवाल?",
        title: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
        subtitle: "दैनिक टिफिन, कस्टमाइज़ेशन, बल्क ऑर्डर, डिलीवरी, पिकअप और नीतियों के त्वरित उत्तर।"
      },
      newPlans: {
        "plan-7day": {
          name: "7-दिन प्लान", badge: "साप्ताहिक ट्रायल", period: "/ 7 टिफिन",
          summary: "लंबे प्लान से पहले हमारा बदलता मेन्यू आज़माने के लिए 7 टिफिन का बेहतरीन प्लान।",
          features: ["7 ताज़ा लंच या डिनर टिफिन", "बदलता मौसमी सब्ज़ी मेन्यू", "1 दिन पहले बताकर आसान पॉज़", "प्राथमिकता WhatsApp सहायता"]
        },
        "plan-15day": {
          name: "15-दिन प्लान", badge: "अर्ध-मासिक बचत", period: "/ 15 टिफिन",
          summary: "व्यस्त हफ्तों के लिए लचीला 15 दिन का गुजराती टिफिन प्लान।",
          features: ["15 ताज़ा लंच या डिनर टिफिन", "WhatsApp पर साप्ताहिक मेन्यू", "2 स्किप किए टिफिन आगे बढ़ें", "जैन व कम तीखा विकल्प"]
        },
        "plan-30day": {
          name: "30-दिन प्लान", badge: "सर्वश्रेष्ठ बचत", period: "/ 30 टिफिन",
          summary: "घर जैसी निरंतरता के साथ 30 ताज़ा गुजराती टिफिन का संपूर्ण मासिक प्लान।",
          features: ["30 ताज़ा लंच या डिनर टिफिन", "हर रविवार को साप्ताहिक मेन्यू", "5 स्किप किए टिफिन आगे बढ़ें", "जैन व कम तीखा विकल्प"]
        }
      },
      mobileOrderBar: {
        items: "आइटम",
        viewOrder: "ऑर्डर देखें"
      },
      uiTransform: {
        navGallery: "किचन गैलरी",
        heroTitleStart: "घर जैसा स्वाद, ",
        heroTitleHighlight: "प्रेम से बनाया गया।",
        heroScript: "असली घर जैसा गुजराती भोजन",
        heroLead: "अहमदाबाद में ताज़ा, स्वच्छ और घरेलू देखभाल से तैयार गुजराती थाली, दैनिक टिफिन सेवा और पारंपरिक स्नैक्स।",
        featuredEyebrow: "खास व्यंजन",
        featuredTitle: "हमारी गुजराती रसोई से ताज़ा",
        featuredSubtitle: "छोटे बैच में ताज़ा तैयार चुनिंदा व्यंजन। मात्रा चुनें और सीधे कार्ट में जोड़ें।",
        homeCats: {
          "gujarati-thali": { title: "गुजराती थाली", subtitle: "पारंपरिक संपूर्ण थाली", badge: "सिग्नेचर" },
          "lunch-tiffin": { title: "लंच टिफिन", subtitle: "ताज़ा दोपहर का ऑफिस व घर डब्बा", badge: "डेली फ्रेश" },
          "dinner-tiffin": { title: "डिनर टिफिन", subtitle: "हल्का व गर्म रात्रि भोजन", badge: "होमस्टाइल" },
          "thepla-combos": { title: "थेपला व कॉम्बो", subtitle: "नरम मेथी व मसाला थेपला", badge: "ऑल-डे" },
          "bhakri-combos": { title: "भाखरी व कॉम्बो", subtitle: "बाजरा, ज्वार व गेहूं क्लासिक्स", badge: "हेल्दी मिलेट" },
          "gujarati-snacks": { title: "गुजराती स्नैक्स", subtitle: "ढोकला, खांडवी, हांडवो व अधिक", badge: "फरसाण" },
          "maggi-combos": { title: "मैगी व कॉम्बो", subtitle: "गर्म मसाला कम्फर्ट बाउल", badge: "शाम की पसंद" }
        },
        combos: {
          eyebrow: "मिक्स एंड मैच कॉम्बो",
          title: "स्पेशल गुजराती फूड कॉम्बो",
          subtitle: "अपना पसंदीदा कॉम्बो चुनें, मात्रा बदलें, कुल राशि देखें और सीधे कार्ट में जोड़ें।",
          itemsSelected: "{count} आइटम चुने गए",
          totalLabel: "कॉम्बो कुल",
          addComboBtn: "कॉम्बो कार्ट में जोड़ें",
          emptyErr: "कृपया इस कॉम्बो के लिए कम से कम 1 आइटम चुनें।",
          addedToast: "\"{combo}\" से {count} आइटम कार्ट में जोड़े गए!",
          viewMenuLink: "पूरा मेन्यू देखें",
          badges: {
            bestseller: "लोकप्रिय",
            healthy: "हेल्दी विकल्प",
            morning: "सुबह की पसंद",
            popular: "संपूर्ण भोजन",
            family: "फैमिली पैक"
          }
        },
        whyTitle: "सात्विक भोजन क्यों चुनें?",
        whySubtitle: "हर भोजन शुद्ध, ताज़ा और सच्चे घरेलू गुजराती खाना पकाने के तरीकों से बनता है।",
        why6: {
          c1Title: "ताज़ा तैयार भोजन",
          c1Desc: "लंच और डिनर स्लॉट से पहले छोटे बैच में ताज़ा तैयार।",
          c2Title: "असली गुजराती स्वाद",
          c2Desc: "दाल, कढ़ी, मौसमी सब्ज़ी, थेपला और भाखरी का संतुलित स्वाद।",
          c3Title: "गुणवत्तापूर्ण सामग्री",
          c3Desc: "ताज़ी मौसमी सब्ज़ियाँ, चक्की गेहूं आटा, शुद्ध तेल व मसाले।",
          c4Title: "स्वच्छ तैयारी",
          c4Desc: "साफ शाकाहारी किचन, RO पानी और सुरक्षित फूड-ग्रेड पैकिंग।",
          c5Title: "घर जैसा अनुभव",
          c5Desc: "कम तेल में और पचने में हल्का — परिवार के लिए बनाने जैसा।",
          c6Title: "सुविधाजनक WhatsApp ऑर्डरिंग",
          c6Desc: "कार्ट में डिश जोड़ें और सीधे WhatsApp पर पुष्टि करें।"
        },
        kitchenTitle: "हमारी रसोई की एक झलक",
        storyEyebrow: "हमारी कहानी और भोजन अनुभव",
        storyTitle: "पारंपरिक गुजराती भोजन संस्कृति से जुड़ा हुआ",
        storyP1: "सात्विक भोजन में खाना बनाना केवल रोज़मर्रा का काम नहीं — यह घर की गर्माहट और प्यार के साथ ताज़ा भोजन परोसने की परंपरा है। सुबह की ताज़ी सब्ज़ियों से लेकर नरम रोटी तक हर कदम शुद्धता के साथ।",
        storyP2: "चाहे आप एक थाली लें, साप्ताहिक टिफिन या शाम का फरसाण — हर भोजन छोटे बैच में स्वच्छता से पकाया और पैक किया जाता है।",
        storyCta: "हमारी पूरी कहानी पढ़ें",
        reviewsEmptyTitle: "सच्ची प्रतिक्रिया हमारे लिए महत्वपूर्ण है",
        reviewsEmptyDesc: "हम कभी नकली समीक्षाएं या रेटिंग नहीं दिखाते। अहमदाबाद के वास्तविक ग्राहकों के अनुभव यहाँ जुड़ेंगे।",
        reviewsBeFirst: "क्या आपने सात्विक भोजन का स्वाद लिया है? WhatsApp पर अपना सच्चा अनुभव साझा करें।",
        footerCtaTitle: "घर जैसा गुजराती भोजन खाना चाहते हैं?",
        footerCtaSub: "आज का ताज़ा लंच व डिनर सब्ज़ी मेन्यू सीधे WhatsApp पर जानें।",
        footerCtaBtn: "आज का मेन्यू जानें",
        footerCatsHeading: "फूड कैटेगरी",
        footerTimingsHeading: "समय व संपर्क",
        footerPoliciesLink: "डिलीवरी व नीतियां",
        footerFaqLink: "FAQs",
        viewFullGallery: "पूरी किचन गैलरी देखें",
        galleryCrumb: "किचन गैलरी",
        galleryHeroScript: "पर्दे के पीछे • स्वच्छ शुद्ध शाकाहारी रसोई",
        galleryStrip: "अहमदाबाद का स्वच्छ शुद्ध शाकाहारी गुजराती किचन • देखें हम ताज़ा कैसे बनाते हैं",
        galleryStripLink: "आज का मेन्यू देखें",
        galleryMetaTitle: "किचन गैलरी | सात्विक भोजन — हमारी रसोई की एक झलक",
        galleryMetaDesc: "सात्विक भोजन की स्वच्छ शुद्ध शाकाहारी गुजराती रसोई की झलक देखें — तैयारी, फोटो और वीडियो।",
        galleryCtaTitle: "स्वच्छ रसोई। शुद्ध सामग्री। रोज़ाना ताज़ा भोजन।",
        galleryCtaSub: "अहमदाबाद के हमारे किचन में प्रेम से बने घर जैसे गुजराती भोजन का स्वाद लें।"
      }
    }
  };

  ["en", "gu", "hi"].forEach((lang) => {
    const ext = EXTRA_TRANSLATIONS[lang];
    Object.keys(ext).forEach((key) => {
      if (key === "newPlans") {
        TRANSLATIONS[lang].tiffinPage.plans = {
          ...TRANSLATIONS[lang].tiffinPage.plans,
          ...ext.newPlans
        };
      } else if (key === "uiTransform") {
        TRANSLATIONS[lang].uiTransform = ext.uiTransform;
        if (ext.uiTransform.homeCats) {
          TRANSLATIONS[lang].homeCategories = {
            ...TRANSLATIONS[lang].homeCategories,
            ...ext.uiTransform.homeCats
          };
        }
        if (ext.uiTransform.galleryMetaTitle) {
          TRANSLATIONS[lang].meta["gallery.html"] = {
            title: ext.uiTransform.galleryMetaTitle,
            description: ext.uiTransform.galleryMetaDesc
          };
        }
      } else {
        TRANSLATIONS[lang][key] = ext[key];
      }
    });
  });
})();
