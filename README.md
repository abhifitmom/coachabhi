# Coach Abhi — Main Website

Coach Abhi's main web application built with **React + Vite**. It powers the Coach Abhi homepage, Coach Sneha's Online Group Classes (5-Day Postpartum Recovery Challenge), transparent pricing pages, team & FAQ pages, and a 2-step manual UPI/bank enrollment flow.

- **Intended Production URL:** `https://coachabhi.vercel.app` *(Vercel project settings are external — Not confirmed in repo files)*
- **Separate VSL Project:** `vsl/` (`https://coachabhi-vsl.vercel.app`) — documented in [`vsl/README.md`](./vsl/README.md)

---

## Tech Stack

From [`package.json`](./package.json):

| Package | Version | Purpose |
| --- | --- | --- |
| `react` / `react-dom` | `^18.3.1` | UI library |
| `react-router-dom` | `^6.22.3` | Client-side routing |
| `lucide-react` | `^0.344.0` | SVG icons |
| `vite` | `^5.3.4` | Dev server & production bundler |
| `@vitejs/plugin-react` | `^4.3.1` | Vite React integration |

- **Styling:** Plain modular CSS files under `src/styles/` (no Tailwind or CSS-in-JS library).

---

## Local Development & Build

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (with SPA history fallback)
npm run dev

# 3. Create production build (outputs to dist/)
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Deployment

- **Git Branch:** `main`
- **Local Git Remote (`origin`):** `https://github.com/lakshay18n/coachabhi.git` *(Note: GitHub repo `abhifitmom/coachabhi` auto-deploy on Vercel for `coachabhi.vercel.app` is Not confirmed inside local config files — check Vercel dashboard settings.)*
- **Routing Fallback (`vercel.json`):** Rewrites all paths (`/(.*)`) to `/index.html` so React Router routes work on direct page load/refresh.
- **Vite Build (`vite.config.js`):** Outputs to `dist/`, splits `react-vendor`, `router`, and `icons` chunks, and strips `console`/`debugger` via `esbuild` minification.
- **VSL Subproject:** Stored in [`vsl/`](./vsl/) and deployed as a separate static site (`coachabhi-vsl.vercel.app`, Vercel root directory configuration Not confirmed in repo).
- **Standalone Pricing Copy:** [`pricing-page/`](./pricing-page/) contains a standalone static HTML copy of the pricing page with its own [`pricing-page/vercel.json`](./pricing-page/vercel.json) rewrite.

---

## Folder Structure

```text
.
├── .env                        # Local env file (gitignored, not committed)
├── .env.example                # Env variable template
├── .gitignore                  # Ignores .env*, node_modules/, dist/, build/
├── index.html                  # App shell HTML, Google Fonts, OG/Twitter tags, /favicon.svg
├── package.json                # Dependencies and npm scripts
├── package-lock.json           # Locked dependency tree
├── vercel.json                 # SPA rewrite rule for Vercel
├── vite.config.js              # Vite build & chunk configuration
├── README.md                   # This file
├── public/
│   └── favicon.svg             # Main site SVG favicon
├── pricing-page/               # Standalone static pricing page clone
│   ├── index.html              # Self-contained HTML/CSS/JS pricing page
│   ├── favicon.svg             # Favicon copy
│   └── vercel.json             # Rewrite rule for standalone deployment
├── vsl/                        # Standalone VSL static page (separate Vercel project)
│   ├── index.html              # Static HTML page + 11-step fm- lead modal & UTM script
│   ├── config.js               # VSL runtime links (window.FM_CONFIG)
│   ├── favicon.svg             # Favicon copy
│   └── README.md               # VSL onboarding documentation
└── src/
    ├── main.jsx                # React root entry
    ├── App.jsx                 # BrowserRouter, LeadFormProvider, UTM capture, and routes
    ├── config/
    │   └── leadConfig.js       # Central env-backed URLs & webhook config
    ├── lib/
    │   ├── utm.js              # sessionStorage UTM capture & getUtm() ("direct" fallback)
    │   └── submitLead.js       # Lead qualification, webhook POST, and redirect route logic
    ├── assets/
    │   └── logo.png            # Local brand logo image asset
    ├── data/
    │   └── siteData.js         # Central content, pricing, slots, team, FAQs, UPI/bank details
    ├── hooks/
    │   ├── useCountAnimation.js  # Counter animation hook
    │   ├── useScrollAnimation.js # IntersectionObserver scroll reveal hook
    │   └── useStatAnimation.js   # Stat number animation helper
    ├── components/
    │   ├── AnnouncementBar.jsx # Top dismissible promo strip on Home
    │   ├── Navbar.jsx          # Sticky top navigation + mobile drawer (Enrol Now opens LeadForm)
    │   ├── Hero.jsx            # Home hero section (primary CTA opens LeadForm)
    │   ├── LeadForm.jsx        # 11-step lead capture modal + LeadFormProvider / useLeadForm()
    │   ├── MemberFaces.jsx     # Transformation results horizontal carousel + chips
    │   ├── Founder.jsx         # Coach Abhi bio, quote, and stats
    │   ├── Certifications.jsx  # Certifications marquee/grid
    │   ├── Programs.jsx        # Tabbed pricing section (Online Coaching, 1-on-1, Group)
    │   ├── Specialisations.jsx # Expandable focus areas grid
    │   ├── Testimonials.jsx    # Client image carousel + 5 video testimonials
    │   ├── FAQ.jsx             # Shared accordion FAQ (used on Home and GroupClasses)
    │   ├── HowItWorks.jsx      # 4-step process cards
    │   ├── Community.jsx       # Community section (currently commented out in Home.jsx)
    │   ├── FinalCTA.jsx        # Bottom CTA band on Home (opens LeadForm)
    │   ├── Footer.jsx          # Global dark footer
    │   ├── FloatingWhatsApp.jsx# Persistent bottom-right WhatsApp bubble
    │   ├── StatNumber.jsx      # Animated numeric display component
    │   └── HelloWorld.vue      # Unused leftover Vue template file
    ├── pages/
    │   ├── Home.jsx            # Main Coach Abhi landing page (/)
    │   ├── GroupClasses.jsx    # Coach Sneha 5-Day Postpartum Challenge (/group-classes)
    │   ├── Pricing.jsx         # Pricing plans + 6 Fathom video previews + trial (/pricing)
    │   ├── Team.jsx            # Coaches & nutrition team (/team)
    │   ├── FAQPage.jsx         # Standalone FAQ page (/faq)
    │   ├── FitmomProgram.jsx   # Embedded FITMOM Program PDF viewer (/fitmom-program)
    │   ├── FreeGuide.jsx       # Free 7-day core starter guide lead magnet (/free-guide)
    │   ├── ThankYouCall.jsx    # Qualified lead Calendly booking page (/thank-you-call)
    │   ├── ThankYouGuide.jsx   # Guide download / wait-for-clearance page (/thank-you-guide)
    │   ├── Enroll.jsx          # Step 1 of 2 checkout/registration (/enroll)
    │   ├── Payment.jsx         # Step 2 of 2 UPI/QR/Bank + UTR confirmation (/payment)
    │   └── Success.jsx         # Enrollment confirmation & WhatsApp next step (/success)
    └── styles/                 # Component and page stylesheets (28 CSS files)
        ├── index.css           # Global CSS variables, typography, base utilities
        ├── LeadForm.css        # 11-step lead modal styles (mobile full-screen, desktop modal)
        ├── LeadPages.css       # Shared styles for /thank-you-call, /thank-you-guide, /free-guide
        ├── GroupClasses.css    # Styles for GroupClasses.jsx
        └── ...                 # Per-component CSS (BookingModal.css & LandingPage.css are leftovers)
```

---

## Routes (`src/App.jsx`)

| Route | Component | What It Renders |
| --- | --- | --- |
| `/` | [`src/pages/Home.jsx`](./src/pages/Home.jsx) | Main Coach Abhi landing page |
| `/group-classes` | [`src/pages/GroupClasses.jsx`](./src/pages/GroupClasses.jsx) | Coach Sneha's 5-Day Postpartum Recovery Challenge sales page |
| `/pricing` | [`src/pages/Pricing.jsx`](./src/pages/Pricing.jsx) | Online Coaching & 1-on-1 Training plans, 6 Fathom session previews, ₹750 trial CTA |
| `/team` | [`src/pages/Team.jsx`](./src/pages/Team.jsx) | Coaches & dietitian cards from `teamData` |
| `/faq` | [`src/pages/FAQPage.jsx`](./src/pages/FAQPage.jsx) | Dedicated FAQ accordion page |
| `/fitmom-program` | [`src/pages/FitmomProgram.jsx`](./src/pages/FitmomProgram.jsx) | Embedded Google Drive PDF preview + download link |
| `/enroll` | [`src/pages/Enroll.jsx`](./src/pages/Enroll.jsx) | Step 1 of 2 form (Coach Sneha challenge checkout when `?coach=sneha`, otherwise Abhi registration) |
| `/payment` | [`src/pages/Payment.jsx`](./src/pages/Payment.jsx) | Step 2 of 2 UPI / QR / Bank transfer details + UTR submission |
| `/success` | [`src/pages/Success.jsx`](./src/pages/Success.jsx) | Confirmation screen + WhatsApp community / contact link |
| `/free-guide` | [`src/pages/FreeGuide.jsx`](./src/pages/FreeGuide.jsx) | Free 7-day core starter guide lead magnet form + download CTA (not in Navbar) |
| `/thank-you-call` | [`src/pages/ThankYouCall.jsx`](./src/pages/ThankYouCall.jsx) | Qualified lead page with inline Calendly booking embed (not in Navbar) |
| `/thank-you-guide` | [`src/pages/ThankYouGuide.jsx`](./src/pages/ThankYouGuide.jsx) | Free guide thank-you page; shows clearance notice if `?reason=wait` (not in Navbar) |

> **Note on unrouted links:** `footerData.programs` in `src/data/siteData.js` links to `/mothers-program`, and `Enroll.jsx` mentions `/privacy`, `/terms`, and `/refund`. None of these 4 routes are currently registered in `src/App.jsx`.

---

## Section Order by Page

### Home Page (`src/pages/Home.jsx`)

1. `AnnouncementBar` (`src/components/AnnouncementBar.jsx`) — Dismissible top bar (`scrollTo #programs`)
2. `Navbar` (`src/components/Navbar.jsx`) — Sticky header + mobile menu
3. `Hero` (`src/components/Hero.jsx`) — Headline, stats, hero image, `#programs` + WhatsApp CTAs
4. `MemberFaces` (`src/components/MemberFaces.jsx`) — Transformations image carousel + client highlight chips
5. `Founder` (`src/components/Founder.jsx`) — Coach Abhi bio, quote, and 3 stats
6. `Certifications` (`src/components/Certifications.jsx`) — 11 certification images
7. `Programs` (`src/components/Programs.jsx`) — Filter tabs (`All Programs`, `Online Coaching`, `Online 1-on-1 Training`, `Group Classes`)
8. `Specialisations` (`src/components/Specialisations.jsx`) — Focus areas grid with expand toggle
9. `Testimonials` (`src/components/Testimonials.jsx`) — Transformation photos carousel + 5 video testimonials
10. `FAQ` (`src/components/FAQ.jsx`) — Expandable Q&A (`faqData`)
11. `HowItWorks` (`src/components/HowItWorks.jsx`) — 4-step coaching workflow *(Note: `Community` is commented out below this)*
12. `FinalCTA` (`src/components/FinalCTA.jsx`) — Bottom call-to-action ("Book My Free Call")
13. `Footer` (`src/components/Footer.jsx`) — Contact info, navigation links, copyright
14. `FloatingWhatsApp` (`src/components/FloatingWhatsApp.jsx`) — Floating WhatsApp button

### Group Classes Page (`src/pages/GroupClasses.jsx`)

All sections are rendered inline inside `GroupClasses.jsx` (with `FAQ` imported from `src/components/FAQ.jsx`):

1. **Top Announcement Marquee** (`.gc-marquee-bar`) — Scrolling 5-Day Challenge offer strip (`₹497` vs `₹1,660`, money-back guarantee, timings)
2. **Back Link** (`.gc-back`) — `Back to Home` (`/`)
3. **Hero** (`.gc-hero-wrap`) — Headline ("Reduce your 'Mummy Belly' & DR by 10–20% in just 5 days"), Zoom timings (`10 AM, 4 PM & 7 PM IST`), right-side Coach Sneha offer card (`₹497` / `₹1,660`, `70% OFF`)
4. **Stats Strip** (`.gc-stats-strip`) — `4.9 / 5`, `4,000+` moms, `100%` money-back, Secure payments
5. **The Experience** (`.gc-exp-grid`) — 7 feature icon cards
6. **Your 5-Day Schedule + Banner** (`#gc-schedule`, `.gc-timeline`, `.gc-schedule-banner`) — Vertical animated 5-day timeline + Daily Live Classes CTA box
7. **Does This Sound Like You?** (`.gc-checklist`) — 5-point postpartum struggle checklist
8. **Testimonial Videos** (`.gc-marq-section`) — Two infinite horizontal marquee rows (8 Cloudinary MP4 videos)
9. **Real Results** (`.gc-marq-section`) — Two infinite horizontal marquee rows (10 Cloudinary transformation PNGs)
10. **Offer Header + 7 Stack Cards + Value Box** (`#gc-pricing`, `.gc-offer-grid`, `.gc-total-box`) — Total value `₹10,000` -> `₹497` CTA box
11. **Meet Your Guide + 3 Stat Counters** (`.gc-coach-layout`, `.gc-coach-stats-grid`) — Sneha Munian bio, photo, quote, and 3 animated stat cards
12. **Our Promise to You** (`.gc-promise-box`) — Instant `₹497` refund guarantee box
13. **Why This Works** (`.gc-why-grid`) — 5 numbered method cards
14. **The Results Moms Notice** (`.gc-chips-grid`) — 8 checkmark outcome chips
15. **Two Options Block** (`.gc-options-grid`) — Option 1 vs Option 2 CTA card
16. **FAQ** (`<FAQ />` from `src/components/FAQ.jsx`) — Shared accordion
17. **Final Recap** (`.gc-recap-card`) — 8-item recap list + `₹497 (one-time)` CTA
18. **Final CTA Strip** (`#finalStripRef`, `.gc-final-band`) — Dark radial final offer strip
19. **Footer Disclaimer** (`.gc-disclaimer-footer`) — Medical & results disclaimer
20. **Sticky Bottom CTA Bar** (`.gc-sticky-cta`) — Appears after scrolling past Hero; hides when reaching Final CTA Strip

---

## Where Content & Media Live

| Content / Media | File & Export / Location | Media Host |
| --- | --- | --- |
| Brand info, WhatsApp, email, phone | [`src/data/siteData.js`](./src/data/siteData.js) (`siteConfig`, `footerData`) | — |
| Home hero stats, headline & unused video field | `src/data/siteData.js` (`heroData`); Hero image URL hardcoded in `src/components/Hero.jsx` | Cloudinary |
| Online Coaching & 1-on-1 plans | `src/data/siteData.js` (`programs`, `pricingData`) | — |
| Group Classes slots & base plans | `src/data/siteData.js` (`groupClassesData`) | — |
| Home certifications (11 images) | `src/data/siteData.js` (`certificationsData`) | Cloudinary |
| Home client results (8 images) | `src/data/siteData.js` (`resultsImages`, `testimonialImages`) | Cloudinary |
| Home video testimonials (5 MP4s) | [`src/components/Testimonials.jsx`](./src/components/Testimonials.jsx) (`testimonialVideos`) | Cloudinary |
| Founder photo | [`src/components/Founder.jsx`](./src/components/Founder.jsx) (hardcoded URL) | Cloudinary |
| Team members (Abhi, Sneha, Shristi) | `src/data/siteData.js` (`teamData.members`) | Cloudinary (Abhi & Sneha) |
| Shared FAQs (29 items) | `src/data/siteData.js` (`faqData`) | — |
| UPI ID, Bank details & QR code | `src/data/siteData.js` (`paymentConfig`) | `api.qrserver.com` |
| Group Classes 5-Day Challenge content | [`src/pages/GroupClasses.jsx`](./src/pages/GroupClasses.jsx) (local constants) | Cloudinary (`SNEHA_IMAGE`, 10 result PNGs, 8 video MP4s) |
| Pricing coaching session videos (6 embeds) | [`src/pages/Pricing.jsx`](./src/pages/Pricing.jsx) (`coachingVideos`) | Fathom (`fathom.video/embed/...`) |
| FITMOM Program PDF | [`src/pages/FitmomProgram.jsx`](./src/pages/FitmomProgram.jsx) (`driveFileId`) | Google Drive iframe/download |
| Logo asset & OG image | `index.html` (`logo_ychglh.png` Cloudinary URL) + `src/assets/logo.png` | Cloudinary + local asset |

---

## Brand & Design System

Defined in [`src/styles/index.css`](./src/styles/index.css) and loaded with Google Fonts in [`index.html`](./index.html) and [`src/App.jsx`](./src/App.jsx):

- **Colors (`:root`):**
  - `--color-brand`: `#FF6835` (Primary Orange)
  - `--color-brand-dark`: `#E5521A`
  - `--color-brand-light`: `#FF8A5C`
  - `--color-brand-muted`: `#FFF0E8`
  - `--color-ink`: `#1A1A1A`
  - `--color-ink-secondary`: `#4A4A4A`
  - `--color-ink-muted`: `#8A8A8A`
  - `--color-surface`: `#FFFFFF`
  - `--color-surface-warm`: `#FFF8F3`
  - `--color-surface-dark`: `#1A1A1A`
- **Fonts:**
  - `--font-display`: `'Playfair Display', Georgia, serif`
  - `--font-body`: `'DM Sans', -apple-system, sans-serif`
  - `--font-mono`: `'Space Mono', monospace`
  - `Teko` (`wght@700`, loaded in `index.html`)

---

## How Buttons & Forms Work Today

### WhatsApp Number & Links
- **Phone / WhatsApp Number:** `+91 98334 22053` -> `https://wa.me/919833422053`
- **Defined in:** `src/data/siteData.js` (`siteConfig.whatsapp`, `groupClassesData.form.whatsapp`, `footerData.social.whatsapp`, `paymentConfig.phone`).

### Home CTAs & 11-Step Lead Capture Flow
1. **Buttons Opening `LeadForm` (`openLeadForm()` from [`src/components/LeadForm.jsx`](./src/components/LeadForm.jsx)):**
   - `Navbar.jsx`: Desktop `Enrol Now` and Mobile drawer `Enrol Now`
   - `Hero.jsx`: Primary CTA (`Start Your Transformation`)
   - `FinalCTA.jsx`: Bottom CTA (`Book My Free Call`)
   - `FreeGuide.jsx`: Post-download CTA (`Book your free 15-minute assessment`)
   *(Left untouched: `FloatingWhatsApp.jsx`, `Programs.jsx` program cards & WhatsApp CTA, and `GroupClasses.jsx` + its registration flow.)*
2. **UTM Capture ([`src/lib/utm.js`](./src/lib/utm.js)):**
   - On app load, reads `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` from URL query params and saves any missing ones in `sessionStorage` without overwriting existing session values. `getUtm()` returns all 4 keys using `"direct"` for missing values.
3. **11-Step Modal ([`src/components/LeadForm.jsx`](./src/components/LeadForm.jsx)):**
   - Full-screen modal on mobile, centered modal on desktop, with progress bar, Back/Next buttons, required validation, country-code phone selector (`+91` default, digits-only check), email format check, and choice cards that auto-advance on tap.
4. **Qualification & Submit Logic ([`src/lib/submitLead.js`](./src/lib/submitLead.js)):**
   - **Qualification Rule:**
     ```js
     qualified = (stage !== 'Under 6 weeks') && (invest !== 'Not right now')
     ```
   - Sends `POST` (`mode: 'no-cors'`, `Content-Type: text/plain;charset=utf-8`) to `LEAD_WEBHOOK_URL` from [`src/config/leadConfig.js`](./src/config/leadConfig.js) **only if non-empty**; errors or empty URL never block the user.
   - Stores `lead_name`, `lead_email`, `lead_qualified`, `lead_stage` in `sessionStorage` and calls guarded `window.fbq && window.fbq('track', 'Lead')`.
   - **Routing:**
     - `stage === 'Under 6 weeks'` → `/thank-you-guide?reason=wait`
     - `qualified === true` → `/thank-you-call` (loads `assets.calendly.com/assets/external/widget.js` dynamically, embeds `CALENDLY_URL` with `hide_gdpr_banner=1`, prefilled `name` & `email`, and fires `fbq('track', 'Schedule')` on `calendly.event_scheduled`)
     - Otherwise → `/thank-you-guide` (shows `Download your free guide` from `GUIDE_URL`, plus `Join our WhatsApp community` when `WHATSAPP_COMMUNITY_URL` is non-empty)
5. **Free Guide Page (`/free-guide`, [`src/pages/FreeGuide.jsx`](./src/pages/FreeGuide.jsx)):**
   - Captures Full name, WhatsApp number, Email, and Months postpartum; calls `submitLead(..., { source: 'Lead magnet', offer: 'Free guide only', formType: 'guide' })`, calls `window.fbq && window.fbq('track', 'CompleteRegistration')`, triggers guide download on the same page, and offers a button calling `openLeadForm()`.

### Buttons Opening WhatsApp & Custom Messages
- `Hero.jsx` ("Talk to Abhi on WhatsApp"), `Programs.jsx` ("Chat with Abhi — Get a Recommendation"), `FloatingWhatsApp.jsx`, `Footer.jsx`, and `Pricing.jsx` ("Ask a Question") open `https://wa.me/919833422053`.
- `Programs.jsx` plan `Enrol Now` buttons open:
  `https://wa.me/919833422053?text=Hi Abhi! I'm interested in the ${categoryTitle} - ${plan.duration} plan (${plan.price}). Can you share more details?`
- `Pricing.jsx` trial CTA opens:
  `https://wa.me/919833422053?text=Hi Abhi! I'd like to book a trial session for ₹750.`

### Group Classes Registration & Payment Flow (`Step 1 of 2` -> `Step 2 of 2`)
1. **Entry:**
   - `/pricing` plan `Enrol Now` buttons link to `/enroll?program=...`.
   - `/group-classes` CTAs link to `/enroll?program=group-challenge&coach=sneha`.
2. **Step 1 (`/enroll`, `src/pages/Enroll.jsx`):**
   - If `?coach=sneha` is present, displays the 5-Day Challenge checkout (name, email, city, phone, role dropdown, preferred batch slot, optional coupon toggle, optional `+₹500` recordings and `+₹1,500` 1:1 call add-ons). Otherwise displays Coach Abhi's multi-plan registration form.
   - On submit, saves form data to browser `localStorage` under `abhiEnrollData` and navigates to `/payment`.
3. **Step 2 (`/payment`, `src/pages/Payment.jsx`):**
   - Displays UPI ID (`abhishekmunian-1@oksbi`), QR code, and Yes Bank details (`paymentConfig`).
   - Validates a 12–22 character alphanumeric UTR (`transactionId`), saves summary to `localStorage` under `abhiSuccessData`, opens a pre-filled WhatsApp confirmation message (`*New Enrollment - Payment Confirmation*` with details + UTR) to `https://wa.me/919833422053`, and navigates to `/success`.
4. **Confirmation (`/success`, `src/pages/Success.jsx`):**
   - Reads `abhiSuccessData` from `localStorage` and shows WhatsApp next-step button (`WHATSAPP_COMMUNITY_URL` is currently `''`, so it falls back to `https://wa.me/919833422053`).

> **Important Storage Note:** Lead form submissions post to `VITE_LEAD_WEBHOOK_URL` when configured, and otherwise keep lead/checkout state only in browser storage (`sessionStorage` / `localStorage`) and WhatsApp links. No Google Sheet, Telegram bot, or database is currently wired in `.env` (`VITE_LEAD_WEBHOOK_URL=` is empty).

---

## Environment Variables

All external links and webhook URLs are read in [`src/config/leadConfig.js`](./src/config/leadConfig.js) via `import.meta.env.*` (template in [`.env.example`](./.env.example), real local values in gitignored `.env`). When deploying, **add the same variables in Vercel → Settings → Environment Variables**.

| Variable | What It Is | Where To Change It |
| --- | --- | --- |
| `VITE_MAIN_SITE_URL` | Base URL of main website (`https://coachabhi.vercel.app`) | `.env` locally + Vercel Env Vars (`leadConfig.js` has fallback) |
| `VITE_CALENDLY_URL` | Calendly scheduling link embedded on `/thank-you-call` | `.env` locally + Vercel Env Vars (`leadConfig.js` has fallback) |
| `VITE_GUIDE_URL` | Free 7-day starter guide download link | `.env` locally + Vercel Env Vars (`leadConfig.js` has fallback) |
| `VITE_WHATSAPP_COMMUNITY_URL` | Optional WhatsApp community invite link (button hidden when empty) | `.env` locally + Vercel Env Vars |
| `VITE_LEAD_WEBHOOK_URL` | Optional POST webhook URL (e.g. Google Apps Script); skipped when empty (no fallback) | `.env` locally + Vercel Env Vars |

---

## Pending Work

| Task | Status | Notes |
| --- | --- | --- |
| Lead form with qualification | `done` | 11-step `LeadForm` modal + `submitLead` qualification rule implemented |
| Google Sheet / webhook integration | `not started (ready via env)` | Frontend `POST` is built in `submitLead.js`; set `VITE_LEAD_WEBHOOK_URL` when Apps Script/webhook URL is ready |
| Telegram alerts | `not started` | Handled downstream of `VITE_LEAD_WEBHOOK_URL` (no direct Telegram call in frontend) |
| UTM tracking | `done` | Implemented in `src/lib/utm.js` (`sessionStorage`, `"direct"` fallback) |
| Free guide opt-in page | `done` | Implemented at `/free-guide` (`src/pages/FreeGuide.jsx`) |
| Thank-you call & guide pages | `done` | Implemented at `/thank-you-call` & `/thank-you-guide` |
| Meta Pixel | `not started (guarded hooks ready)` | `window.fbq` guarded `Lead`, `Schedule`, and `CompleteRegistration` calls added; base Pixel script not installed yet |
| Official Sneha WhatsApp Community URL | `not started` | `WHATSAPP_COMMUNITY_URL` at line 22 of `src/pages/Success.jsx` is `''` and `VITE_WHATSAPP_COMMUNITY_URL` in `.env` is empty |
| Missing footer/checkout routes & handover cleanup | `not started` | `/mothers-program`, `/privacy`, `/terms`, `/refund` routes are unmapped in `App.jsx`; leftover files (`HelloWorld.vue`, `LandingPage.css`, `BookingModal.css`) still exist |
