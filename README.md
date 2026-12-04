# AXION Remote Services – Website

A static, SEO-first marketing website built with **HTML + Tailwind CSS + Alpine.js**. A small Node script generates every page from one content file, so the header, footer, SEO tags, schema and sitemap stay consistent across all 27 pages.

```
scripts/data.mjs        ← ALL content & settings (services, countries, contact details, GA4 ID…)
scripts/components.mjs  ← header, footer, <head>/SEO tags, shared sections, schema helpers
scripts/pages.mjs       ← page templates
scripts/build.mjs       ← writes dist/ + sitemap.xml + robots.txt + manifest
scripts/serve.mjs       ← local preview server (mocks the enquiry endpoint)
src/css/input.css       ← Tailwind entry + design-system components
src/js/main.js          ← enquiry form, consent banner, conversion tracking
src/static/             ← favicons, .htaccess, _headers, api/enquiry.php, security.txt
dist/                   ← deployable output (upload this folder)
```

## Commands

```bash
npm install
npm run build     # generate dist/
npm run dev       # build + preview at http://localhost:4321
```

## Launch checklist (TODO for the client)

1. **Contact details** – in `scripts/data.mjs` confirm `email`, and fill `phone`, `whatsapp`, `linkedin`, `addressLocality` and `addressRegion` (empty values are hidden automatically).
2. **GA4** – create a GA4 property, then put its Measurement ID in `site.ga4Id`. Until then, no tracking script loads.
3. **Search Console** – verify with a DNS TXT record (recommended), or paste the HTML-tag token into `site.gscVerification`. Then submit `https://www.axionremoteservices.com/sitemap.xml`.
4. **Enquiry form** – already connected to the Formspree form the previous website used (`https://formspree.io/f/xkovgjny`), so it works on any host. In the Formspree dashboard, add `www.axionremoteservices.com` to the allowed domains and check the recipient email. Alternative for cPanel/PHP hosting: set `site.formEndpoint` to `/api/enquiry.php` and configure `src/static/api/enquiry.php`.
5. **Legal pages** – have `/privacy-policy/`, `/terms-and-conditions/` and `/cookie-policy/` reviewed by a legal advisor. Terms and Cookies were carried over from the previous site, with the service list updated.
6. Run `npm run build` and upload the **contents of `dist/`** to the web root. Enable HTTPS (the `.htaccess` file forces HTTPS and the `www` host).
7. Optional: verify in **Bing Webmaster Tools** (`site.bingVerification`), which also feeds DuckDuckGo, Yahoo and Ecosia.

## Migration from the previous (React) site

The old site used hash URLs such as `/#/services/audit-support`. A small inline script in every page's `<head>` sends those links to the matching new pages (for example `audit-support` → Accounting & Bookkeeping, `#/terms` → `/terms-and-conditions/`), so existing bookmarks and shared links keep working. The old site's banking, energy and insolvency images are reused on `/industries/`.

## International SEO setup

| Area | Implementation |
|---|---|
| URL architecture | `/services/<service>/`, `/outsourcing/<country>/`, `/industries/`, `/about/`, `/data-security/`, `/contact/`. The URLs are lowercase, hyphenated, end in a trailing slash and contain keywords. |
| Country targeting | 9 landing pages (USA, Canada, UK, Australia, New Zealand, Singapore, Germany, Middle East, Europe). Each has unique copy covering time-zone overlap, local privacy expectations (PIPEDA, UK GDPR, APPs, PDPA, DSGVO, PDPL…), focus industries and featured services. |
| hreflang | The country pages form one cluster (`en-US`, `en-CA`, `en-GB`, `en-AU`, `en-NZ`, `en-SG`, `en-DE`, `en-AE/SA/QA/OM/KW/BH`, `en-IE/NL/BE/FR/CH/SE/DK/NO`) with `/outsourcing/` as `x-default`. The cluster appears in both the page `<head>` and `sitemap.xml`. |
| Schema (JSON-LD) | Organization + ProfessionalService, WebSite, WebPage/AboutPage/ContactPage/CollectionPage, Service (with `areaServed` per country), OfferCatalog, BreadcrumbList and FAQPage. |
| Indexing | Canonical tags, `robots.txt`, an XML sitemap with image entries, `noindex` on `/thank-you/` and the 404 page, and clean 301 rules for HTTPS, `www` and `index.html`. |
| On-page | One H1 per page. Titles are 60 characters or fewer and descriptions 160 or fewer. Every page has Open Graph and Twitter cards and descriptive alt text. Internal links connect services, countries and industries. |
| Speed | Tailwind is compiled and purged (~50 KB CSS). Alpine is self-hosted (45 KB). Images are WebP with width and height set, the hero image loads with high priority and the rest lazy-load. HTML is minified. Static assets are cached for one year and compressed with gzip. |
| Security | HTTPS and HSTS are enforced. The site sends CSP, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy headers. The form has a honeypot, a rate limit, origin checks and input sanitising. `security.txt` is included. |
| Mobile | Mobile-first responsive layouts from 320 px up, an accessible drawer menu, tap-friendly targets and no horizontal scrolling. |

## Conversion tracking (GA4)

Events sent automatically:

| Event | When |
|---|---|
| `generate_lead` | Enquiry form submitted successfully (params: `form_id`, `service`, `country`, `page_path`) |
| `form_start` | Visitor first focuses a form field |
| `form_error` | Submission failed |
| `contact_click` | Email / phone / WhatsApp link clicked (`method`) |
| `cta_click` | Any button with `data-track` clicked (`cta_id`) |
| `enquiry_thank_you_view` | Thank-you page viewed after a real submission |

In GA4, open **Admin → Events** and mark `generate_lead` as a **Key event** (conversion). Each enquiry email also includes the visitor's landing page, referrer, UTM parameters and GCLID, so you can tell which country page or campaign produced the lead.

Consent: the site uses Google Consent Mode v2. Analytics storage is **denied by default for the UK, EU/EEA and Switzerland** until the visitor accepts the cookie banner, and granted by default elsewhere.

## Keyword map (primary targets)

| Page | Primary keywords |
|---|---|
| Home | remote business support services, outsourcing company India, global outsourcing partner |
| CAD Drafting | CAD drafting services, outsource AutoCAD drafting, as-built drawings, oilfield drafting services |
| Data Entry | outsource data entry services, back office outsourcing, data processing services |
| Accounting | outsourced bookkeeping services, offshore accounting, accounts payable outsourcing |
| Medical Coding | outsource medical coding, remote medical coding services |
| BPO | business process outsourcing services, offshore BPO, BPO company India |
| Remote Admin | virtual administrative assistant, remote administrative services |
| USA | outsourcing services USA, offshore bookkeeping for US companies, medical coding outsourcing USA |
| Canada | outsourcing services Canada, oilfield drafting services Alberta, insolvency administration support |
| UK | outsourced bookkeeping UK, insolvency administration outsourcing UK |
| Australia | offshore staffing Australia, outsourced bookkeeping Australia |
| New Zealand | outsourced bookkeeping NZ, virtual assistant NZ |
| Singapore | BPO services Singapore, back office outsourcing Singapore |
| Germany | CAD drafting outsourcing Germany, Outsourcing Dienstleistungen |
| Middle East | outsourcing services UAE, oil and gas drafting Middle East, back office outsourcing Dubai |
| Europe | GDPR compliant outsourcing, BPO services Netherlands, back office outsourcing Ireland |

The full per-page keyword lists live in `scripts/data.mjs` (`keywords` fields). Before launch, validate search volumes in Google Keyword Planner or Ahrefs/Semrush for each target country.

### Recommended next steps after launch
- Create a Google Business Profile for the India office.
- Add genuine client testimonials or case studies once clients approve them. Social proof strongly improves conversion.
- Publish a German-language version of `/outsourcing/germany/` (`de-DE`) for stronger rankings in Germany.
- Start a resources/blog section targeting long-tail questions such as "how to outsource bookkeeping from the UK".

## Image credits

City photography on the country pages (`src/assets/img/city-*.webp`), `remote-call.webp`, `office-collab.webp` and `hero-slide-office.webp` come from [Unsplash](https://unsplash.com) under the free Unsplash licence (commercial use allowed, no attribution required). Original photo IDs:

| File | Unsplash photo |
|---|---|
| city-usa | photo-1499092346589-b9b6be3e94b2 |
| city-canada | photo-1507992781348-310259076fe0 |
| city-uk | photo-1513635269975-59663e0ac1ad |
| city-australia | photo-1506973035872-a4ec16b8e8d9 |
| city-new-zealand | photo-1595125990323-885cec5217ff |
| city-singapore | photo-1525625293386-3f8f99389edd |
| city-germany | photo-1626447637943-4c9d412fa8cf |
| city-middle-east | photo-1512453979798-5ea266f8880c |
| city-europe | photo-1534351590666-13e3e96b5017 |
| remote-call | photo-1588196749597-9ff075ee6b5b |
| office-collab | photo-1758691737124-05c5bffe46f0 |
| hero-slide-office | photo-1556761175-b413da4baf72 |

## Brand colours

Taken from the logo: navy `#011f44` (wordmark), slate `#5e6977` (globe and tagline) and azure `#0b85eb` (orbit). They live in `tailwind.config.js` as `navy-900`, `muted`/`steel` and `brand-500`/`accent-500`.

## Typography

The whole site uses **Poppins** (400–700): semibold for headings, regular and medium for body text and UI. It loads from Google Fonts in `scripts/components.mjs` and is set in `tailwind.config.js` (`font-display` and `font-sans`).
