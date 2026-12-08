# RAANA — South India SEO Strategy

**Brand:** RAANA — THE RULER  
**Business:** Raana Clothing Company, 11, Nehru Nagar, Pallipalayam, Erode – 638006, Tamil Nadu, India  
**Focus:** Traditional Men's Shirts & Traditional Dhotis (Veshti)

---

## 1. Market Positioning & Regional Architecture
- **Verified Hubs:**
  - Head Office: Pallipalayam, Erode – 638006, Tamil Nadu.
  - Known Distribution / Presence: Erode Texvalley (Tamil Nadu) and retail shops in Mysore (Karnataka).
- **5-State Target Market:** Kerala (KL), Tamil Nadu (TN), Andhra Pradesh (AP), Karnataka (KA), and Telangana (TG).
- **Anti-Doorway Policy:** Rather than creating 5 thin, nearly identical state pages, all 5 states are presented on `/retail` with distinct regional context while clearly separating verified physical presence from target markets. Dedicated state landing pages should only be created later if verified store addresses, state-specific stockists, or unique regional collections are supplied.

---

## 2. State-by-State Search Intent Alignment
- **Tamil Nadu (TN):** High-intent searches around *traditional men's shirts*, *veshti*, *kalyana zari karai veshti*, and *clothing brand in Erode*.
- **Kerala (KL):** Search intent around *white dhoti with gold border*, *veshti / mundu*, and matching *traditional shirts for men* for weddings and temple festivals.
- **Karnataka (KA):** *Traditional menswear Karnataka*, *Mysore retail availability*, and *dhoti and shirt collection*.
- **Andhra Pradesh (AP):** *Men's traditional wear Andhra Pradesh*, *traditional dhoti for men*, and ceremonial shirts.
- **Telangana (TG):** *Men's traditional clothing Telangana* and *South Indian traditional shirts and dhotis*.

---

## 3. Language & Localization Roadmap
- **Primary Language:** English (`<html lang="en">`) is active at launch.
- **Prepared Multi-Language Structure:** `supportedLanguages` in `src/components/ui.jsx` defines future language codes (`ta` Tamil, `ml` Malayalam, `kn` Kannada, `te` Telugu) and URL prefixes (`/ta`, `/ml`, `/kn`, `/te`).
- **Next Steps for Localization:** When human-reviewed translations are ready, enable localized routes with bidirectional `<link rel="alternate" hreflang="...">` tags and `x-default`. Do not publish incomplete or auto-translated pages.

---

## 4. Google Search & Measurement Setup
1. **Production Domain:** Configure the live HTTPS domain and update canonical URLs, `sitemap.xml`, and `robots.txt` from relative `/` paths to the production origin (`https://...`).
2. **Google Search Console:** Verify domain ownership via DNS TXT record, then submit `/sitemap.xml`.
3. **Google Analytics 4 (GA4):** Add the GA4 measurement tag and track `click_to_call`, `whatsapp_enquiry`, and `product_view` events.
4. **Google Business Profile (GBP):** Eligible for `Raana Clothing Company` at `11, Nehru Nagar, Pallipalayam, Erode – 638006, Tamil Nadu` using verified phone numbers (`9095059258` / `9626318500`). Do not create unverified profiles in other states.
5. **React/Vite Prerendering Evaluation:** Currently the site is a client-rendered Vite SPA. For stronger crawlability of `/shirts`, `/dhotis`, `/about`, `/craft`, `/retail`, and `/contact` without a backend, consider adding build-time prerendering (e.g., `vite-plugin-ssg` or static HTML snapshots) once the production domain is finalized.
