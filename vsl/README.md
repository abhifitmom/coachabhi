# Fit Mom VSL Page (`vsl/`)

Standalone static HTML Video Sales Letter (VSL) funnel page, originally exported from a GoHighLevel / LeadConnectorHQ template and cleaned of all third-party LeadConnector runtime scripts, tracking pixels, Wistia embeds, and old brand strings.

- **Intended Production URL:** `https://coachabhi-vsl.vercel.app` *(Vercel project settings for `vsl/` are external — Not confirmed in local repository files)*
- **Main Website Docs:** See root [`README.md`](../README.md)

---

## Preview Locally & Deploy

### Local Preview
Because [`vsl/index.html`](./index.html) is static HTML (no build step), you can preview it either way:

1. **Direct file open:** Double-click `vsl/index.html` or open it in a browser.
2. **Local HTTP server (recommended so relative `./favicon.svg` and media behave like production):**
   ```bash
   npx serve vsl
   # or with Python:
   python -m http.server 8080 --directory vsl
   ```

### Deployment
- Intended separate Vercel project serving `vsl/` at `coachabhi-vsl.vercel.app` *(Vercel dashboard root directory and Git branch linkage are Not confirmed in repo files; there is no `vercel.json` inside `vsl/`)*.

---

## Files in `vsl/`

| File | Description |
| --- | --- |
| [`vsl/index.html`](./index.html) | Complete standalone landing page containing static HTML, inline CSS, custom interactive JS (11-step `fm-` lead modal, UTM tracking, carousel, video grid, FAQ accordion, sticky dock), and Google Fonts/Cloudinary assets. Currently has **no `<title>` tag** in `<head>`. |
| [`vsl/config.js`](./config.js) | Runtime configuration (`window.FM_CONFIG`) holding `MAIN_SITE_URL` and `LEAD_WEBHOOK_URL`, loaded via `<script src="config.js"></script>` before the VSL form script. |
| [`vsl/favicon.svg`](./favicon.svg) | SVG favicon loaded by `<link rel="icon" type="image/svg+xml" href="./favicon.svg">` inside `vsl/index.html`. |

---

## Page Map (In Order)

Top-level sections and custom blocks inside `vsl/index.html`, in exact DOM order:

| # | Section | Wrapper ID / Selector to Search | Notes |
| --- | --- | --- | --- |
| 1 | **Hero & Top Bar** | `#custom-code-ac-QosfYqD` / `.hn-hero` | `.top-bar` strip + `<h1 class="headline">` ("Rebuild Your Strength, Your Core and Your Confidence After Baby...") + Step 1 divider |
| 2 | **VSL Video** | `#custom-code-BtP6pv2fOq` / `.hn-vsl-section` | 16:9 placeholder (`"Video coming soon"`) + breathing border aura (Wistia removed) |
| 3 | **Proof Spotlight Banner** | `#custom-code-Ti1VGW2-rr` / `.hn-proof-spotlight` | Auto-rotating 3-slide pill (`10+ Years Experience`, `2,000+ Transformations`, `Guaranteed Results`) |
| 4 | **Is Fit Mom Right for You?** | `#custom-code-2KcSFbxR-E` / `.hn-apply-fit-section` | Two-row board: `PLEASE APPLY ONLY IF` (6 items) & `PLEASE DO NOT APPLY IF` (5 items) |
| 5 | **Step 2 Call Headline** | `#custom-code-IRosn6B9nV` / `.step2-target` / `.hn-step-two-headline` | "Book Your Fit Mom Call" + animated chevrons |
| 6 | **Survey Full-Bleed Fix & Sticky Mobile Dock** | `#custom-code-j-8UPTVaTT` (`.hn-survey-fullbleed-fix`) & `#custom-code-wPHOzuqz9C` (`#hn-booking-dock`) | Mobile sticky dock (`Book Your Consultation Call` / `FREE`) scrolling to `#order-form-nhdCej6ZyD` |
| 7 | **Booking Form** | `#custom-code-S9AJm2Z6a0` + `#order-form-nhdCej6ZyD` | Script injects `.hn-of-ribbon` ("Limited Slots / Filling Fast") + `.hn-of-next` note into `.order-form__surface` |
| 8 | **Coaches, Clients & Brands** | `#custom-code-CE6CuLMSbs` / `.hn-founder-section` | `Meet Your Coaches: Sneha and Abhi` (2-slide auto carousel), `Clients From` ticker, `Brands i've Worked With` ticker, `.hn-apply-btn` CTA |
| 9 | **Results Carousel** | `#custom-code-bfnYDGpx_O` / `.hn-proof-carousel-section` | `Real Mothers. Real Results.` interactive image slider (`[data-hn-proof-image]`, prev/next arrows, touch swipe) + CTA |
| 10 | **Video Testimonials** | `#custom-code-CtA4OBUoUC` / `.hn-video-proof-section` | `What Our Clients Say About It` custom video grid (`[data-hn-video-grid]`) + CTA |
| 11 | **Promise / Guarantee Card** | `#custom-code-eG5HKq6okA` / `.hn-risk-glass` | "Still Thinking, But What If It Doesn't Work For Me?" / `The Fit Mom Promise` + `Book My Fit Mom Call` CTA |
| 12 | **FAQ Accordion** | `#custom-code-fbseqMkeZc` / `.hn-faq-section` | `The Questions We Get Most` — 12 expandable `.faq-item` blocks |
| 13 | **Footer** | `#custom-code-orflTVY4RH` / `footer.hn-footer` / `.footer-wrap` | Copyright `© 2026 coachabhi · coachabhi.vercel.app` + Facebook disclaimer |

> **Sections not present in `vsl/index.html`:** There is **no separate "How It Works" section** and **no separate "Final CTA" section** after the FAQ (CTAs appear inside Sections 8, 9, 10, 11 and in the sticky dock `#hn-booking-dock`).

---

## Quick Edit Guide (`vsl/index.html`)

- **Hero Headline:** Search `<h1 class="headline">` (~line 685) inside `.hn-hero`.
- **CTA Button Text:**
  - Inline section CTAs: search `.hn-apply-btn` (~lines 4467, 5803, 7453).
  - Promise card CTA: search `Book My Fit Mom Call` (~line 9194) inside `.hn-risk-glass`.
  - Mobile sticky dock button: search `#hn-booking-dock .hn-dock-action` (~line 3121).
  - Form submit button: search `Book Your Free Call` (~line 3442) inside `#order-form-nhdCej6ZyD`.
- **FAQ Items (12 items):** Search `.hn-faq-section` or `.faq-question` (~lines 9830–10280).
- **Results Carousel Images (8 URLs):** Update **both**:
  1. The `src` attribute on `<img ... data-hn-proof-image>` (~line 5730), and
  2. The `var images = [` array inside the `#custom-code-bfnYDGpx_O` `<script>` block (~line 5847).
- **Footer Text:** Search `<div class="footer-wrap">` / `<p class="copyright">` (~lines 10698–10722).
- **Favicon:** Replace [`vsl/favicon.svg`](./favicon.svg), or update `<link rel="icon" type="image/svg+xml" href="./favicon.svg">` (~line 358).

---

## Lead Capture Form, `vsl/config.js` & Redirect Logic

### Config (`vsl/config.js`)
Edit [`vsl/config.js`](./config.js) to update links without touching `vsl/index.html`:
```js
window.FM_CONFIG = {
  MAIN_SITE_URL: 'https://coachabhi.vercel.app',
  LEAD_WEBHOOK_URL: '',
};
```
- **`MAIN_SITE_URL`**: Base domain of the main React website used for thank-you redirects.
- **`LEAD_WEBHOOK_URL`**: Optional webhook endpoint (skipped automatically when empty; never blocks redirect if unset or failing).

### 11-Step Lead Modal (`fm-` CSS & Vanilla JS)
- **Triggers:** Clicking any main CTA (`.hn-apply-btn`, `.hn-proof-apply-btn`, `.hn-video-apply-btn`, `.hn-risk-glass .apply`, `.hn-faq-section .apply`, sticky mobile `#hn-booking-dock .hn-dock-button`, or the inline `#order-form-nhdCej6ZyD .order-form__cta` button / form submit) opens the `#fm-lead-backdrop` 11-step modal.
- **Styling:** Prefixed exclusively with `fm-` classes matching `#ff4d00` orange + `#141414` dark + `Poppins` font, full-screen on mobile (`<768px`) and centered modal on desktop.
- **UTM Capture:** Stores `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` in `sessionStorage` on page load (preserving existing session values) with `"direct"` fallback.
- **Submit & Redirect Logic:**
  - Qualification rule: `qualified = (stage !== 'Under 6 weeks') && (invest !== 'Not right now')`.
  - Posts payload (`source: 'VSL page'`, `qualified: 'Yes'|'No'`, `utm`, `submittedAt`, `pageUrl`, plus all 11 answers) to `LEAD_WEBHOOK_URL` using `fetch(..., { mode: 'no-cors' })` if configured.
  - Calls guarded `window.fbq && window.fbq('track', 'Lead')`.
  - Redirects with query params (`name`, `email`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`):
    - `stage === 'Under 6 weeks'` → `{MAIN_SITE_URL}/thank-you-guide?reason=wait&name=...`
    - `qualified` → `{MAIN_SITE_URL}/thank-you-call?name=...`
    - Otherwise → `{MAIN_SITE_URL}/thank-you-guide?name=...`

### External Dependencies & Cleanup Audit (`vsl/index.html`)
All LeadConnectorHQ / GoHighLevel runtime scripts, `window.__NUXT__` / `__NUXT_DATA__` payloads, serialized Meta Pixel (`2486273608450110`), Wistia player/swatch embeds (`bbjsq92bts`), and `"Healthy Nation"` / `healthynation.global` template references have been **removed** (the `hn-` / `hn` CSS class and ID names were intentionally kept to preserve layout styling):

| Category | Current State | Details / Notes |
| --- | --- | --- |
| **GHL / LeadConnectorHQ runtime** | `Removed` | Deleted all `<link as="script">` / `fZtq4m04.js` tags, preconnects (`backend.leadconnectorhq.com`, `images.leadconnectorhq.com`, `cdn.filesafe.space`, `services.leadconnectorhq.com`), `.iti__flag` sprites, FontAwesome `stcdn.leadconnectorhq.com` `@font-face` rules, and the entire `window.__NUXT__` / `__NUXT_DATA__` block |
| **Tracking / Meta Pixel** | `Removed (none active)` | Deleted serialized Meta Pixel `2486273608450110` (`fbq`, `connect.facebook.net`, `facebook.com/tr`); no Google Analytics/GTM/other pixels exist in the file |
| **Wistia video embed** | `Replaced with placeholder` | Removed `fast.wistia.com/player.js` and `wistia-player[media-id='bbjsq92bts']` CSS; `.hn-vsl-video` renders a 16:9 `"Video coming soon"` placeholder |
| **Old template brand text** | `Replaced / Removed` | Replaced `"Healthy Nation"` comments and carousel `alt` text with `"Fit Mom"`; deleted `healthynation.global` / `api.healthynation.global` serialized data along with `__NUXT_DATA__` |
| **Media & Fonts remaining** | `Own / Standard CDNs only` | `res.cloudinary.com/db9wu2abk` (Coach Sneha, results images, brand logos, testimonial videos) and Google Fonts (`Poppins`, `Inter`); open-source font license header (`http://www.adobe.com/`) for embedded `HN Price Sans` WOFF font remains in CSS comment |

---

## Pending Work (`vsl/`)

| Task | Status | Notes |
| --- | --- | --- |
| 11-step lead form with qualification | `done` | Built with `fm-` modal classes, validation, and all CTA triggers wired |
| UTM tracking | `done` | Captures `utm_*` in `sessionStorage` and passes UTMs cleanly on redirect (`"direct"` fallback) |
| Redirect to main site thank-you pages | `done` | Redirects via `window.FM_CONFIG.MAIN_SITE_URL` + query params |
| Google Sheet / webhook integration | `not started (ready via config.js)` | Set `LEAD_WEBHOOK_URL` in [`vsl/config.js`](./config.js) when webhook endpoint is ready |
| Telegram alerts | `not started` | Handled downstream of `LEAD_WEBHOOK_URL` |
| Meta Pixel setup | `not started (guarded hook ready)` | `window.fbq && window.fbq('track', 'Lead')` triggers on submit; no pixel snippet installed yet |
| Embed final VSL video | `not started` | Hero `.hn-vsl-video` currently displays the `"Video coming soon"` placeholder |
