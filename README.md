# Satvik Bhojan — Gujarati Healthy Tiffin & Snacks Cloud Kitchen Website

A modern, mobile-first, responsive website for a healthy homemade-style Gujarati Cloud Kitchen in **Ahmedabad, Gujarat**.

Built strictly with **HTML5, CSS3, Vanilla JavaScript, Bootstrap 5, and Bootstrap Icons** — zero frontend build step required. Ready to upload directly to **Hostinger** or any standard shared hosting `public_html/` folder.

---

## Folder Structure

```text
/
├── index.html            # Homepage (Hero, Why Choose Us, Categories, Best Sellers, Hygiene, Platforms, Testimonials, Bulk Banner)
├── menu.html             # Full menu with category filter pills, live search & Add-to-Cart
├── tiffin-service.html   # Daily/Weekly/Monthly subscription plans, Delivery Info & Enquiry Form
├── bulk-orders.html      # Corporate & event bulk catering enquiry form
├── about.html            # Warm brand story, mission & values
├── gallery.html          # Dedicated Kitchen Gallery page (featured tour, videos & lightbox photos)
├── contact.html          # Contact details, social links, WhatsApp form & Google Maps slot
│
├── css/
│   └── style.css         # Custom design system (Dark Pink #A83262, White, Dark Yellow #D6A62E, Dark Green #285B3A, #FFF9F2)
│
├── js/
│   ├── config.js                    # SINGLE source of truth (brand, WA 918128400804, menu, plans, FAQs, policies)
│   ├── translations.js              # Core EN / Gujarati (ગુજરાતી) / Hindi (हिन्दी) translations & switcher
│   ├── translations-enhancements.js # Translations for Today's Menu, Customize, Details, Reviews, Policies & FAQs
│   ├── cart.js                      # localStorage cart (with customizations) & localized WhatsApp checkout
│   ├── menu.js                      # Menu filtering, search, availability pills, labels & qty steppers
│   ├── enhancements.js              # Today's Menu, Customize/Details/Review modals, Policies, FAQs & mobile bar
│   ├── kitchen-gallery.js           # Behind-the-scenes kitchen videos, category filters & photo lightbox
│   └── main.js                      # Config hydration, platform cards, testimonials, forms & scroll animations
│
├── videos/               # Place compressed H.264 MP4 kitchen videos here (see videos/README.txt)
├── images/
│   ├── brand/            # Official Satvik Bhojan SVG + transparent PNG logo suite & favicons
│   │   ├── logo-primary.svg / .png
│   │   ├── logo-horizontal.svg / .png
│   │   ├── logo-horizontal-light.svg / .png
│   │   ├── logo-compact.svg / .png
│   │   ├── logo-mark.svg / .png
│   │   └── favicon-32.png / favicon-180.png
│   ├── hero/             # Hero & daily fresh tiffin photos
│   ├── kitchen/          # Kitchen interior & fresh ingredients photos
│   ├── menu/             # Menu & food category photos
│   ├── categories/       # Additional category photos
│   └── testimonials/     # Optional customer avatar photos
│
└── README.md
```

---

## Quick Launch Setup (Edit Only `js/config.js`)

Before publishing live, open **`js/config.js`** and update:

1. **Brand Name & Address:** `SITE_CONFIG.brand` and `SITE_CONFIG.contact.addressLine1 / addressLine2`
2. **WhatsApp Business Number:** `SITE_CONFIG.contact.whatsappNumber` (currently configured to `918128400804` — international format without `+`)
3. **Phone & Email:** `phoneDisplay`, `phoneTel`, `email`
4. **Google Maps Embed:** Paste your Google Maps `<iframe>` `src` URL into `googleMapsEmbedUrl`
5. **FSSAI Registration:** Replace placeholder text **only after** receiving your official FSSAI registration number
6. **Delivery Radius & Charges:** Update `serviceableRadiusKm`, `minOrderAmount`, `freeDeliveryAbove`, `baseDeliveryFee` and `areasExample`
7. **Food Delivery Platforms:** For Zomato, Swiggy, Magicpin, and ONDC, set `listed: true` and paste your official listing `url` once approved
8. **Menu Items & Prices:** Edit `SITE_CONFIG.menuItems` to update descriptions, prices, images, or add new seasonal dishes
9. **Social Links:** Add official Instagram and Facebook URLs in `SITE_CONFIG.social`

---

## Hosting on Hostinger (Shared Hosting)

1. Log in to **Hostinger hPanel** → **File Manager**.
2. Open `public_html/`.
3. Upload all files and folders (`index.html`, `menu.html`, ..., `css/`, `js/`, `images/`).
4. Visit your domain — everything loads instantly with no Node.js or build steps needed!

---

## Future Scalability Notes

This frontend is structured cleanly for future upgrades without rewriting the UI:
- **Razorpay / UPI Online Checkout:** Plug payment verification into `Cart.placeOrderOnWhatsApp()` in `js/cart.js`.
- **Dynamic Menu API / Admin Dashboard:** Swap `SITE_CONFIG.menuItems` with a `fetch(SITE_CONFIG.features.liveMenuApiUrl)` response.
- **Customer Accounts & Subscription Portal:** Toggle `features.customerAccountsEnabled` when backend authentication is added.
- **Google Maps Radius Check:** Replace manual WhatsApp pin verification with Places Autocomplete / Distance Matrix API.
