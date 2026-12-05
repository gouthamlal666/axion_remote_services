# AXION Remote Services – Website

A static, SEO-first marketing website built with **HTML + Tailwind CSS + Alpine.js**. A small Node script generates every page from one content file, so the header, footer, SEO tags, schema and sitemap stay consistent across every page (32 pages, plus the 404 and thank-you pages).

```
scripts/data.mjs        ← ALL content & settings (services, countries, industries, oil & gas, contact details, GA4 ID…)
scripts/blog.mjs        ← blog posts (add a post here and its page, listing card, sitemap entry and RSS item are generated)
scripts/components.mjs  ← header, footer, <head>/SEO tags, shared sections, schema helpers
scripts/pages.mjs       ← page templates
scripts/build.mjs       ← writes dist/ + sitemap.xml + blog/rss.xml + robots.txt + manifest
scripts/serve.mjs       ← local preview server
src/css/input.css       ← Tailwind entry + design-system components
src/js/main.js          ← enquiry form, consent banner, conversion tracking
src/static/             ← favicons, _headers (Netlify headers), security.txt
dist/                   ← deployable output (built by Netlify; not committed)
netlify.toml            ← Netlify build settings (npm run build → publish dist/)
IMAGE-CREDITS.md        ← source of every photo
```

## Site structure (URLs)

Every page lives at a short, lowercase, hyphenated folder URL with a trailing slash, grouped by topic so search engines (and breadcrumbs) can read the hierarchy:

```
/                                   Home
├── /about/
├── /services/                      Services hub
│   └── /services/<service>/        6 service pages (e.g. /services/cad-drafting-engineering-services/)
├── /industries/                    Industries hub
│   └── /industries/oil-and-gas/    Priority sector page
├── /outsourcing/                   Locations hub
│   └── /outsourcing/<country>/     9 country pages with hreflang (e.g. /outsourcing/canada/)
├── /blog/                          Blog listing + /blog/rss.xml
│   └── /blog/<article>/            Articles (e.g. /blog/outsourcing-bookkeeping-to-india-guide/)
├── /data-security/  /contact/
└── /privacy-policy/  /terms-and-conditions/  /cookie-policy/
```

Rules the build follows for every page: one H1, headings in order, a unique title (≤ ~60 characters) and meta description (≤ ~155), a canonical URL, breadcrumbs with BreadcrumbList schema, Open Graph and Twitter tags, and a sitemap entry. Hubs link down to their pages, pages link back up via breadcrumbs, and blog articles link to the service or industry page they relate to (and appear on it under "Related reading").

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
4. **Enquiry form** – already connected to the Formspree form the previous website used (`https://formspree.io/f/xkovgjny`), so it works on any host. In the Formspree dashboard, add `www.axionremoteservices.com` to the allowed domains and check the recipient email.
5. **Legal pages** – have `/privacy-policy/`, `/terms-and-conditions/` and `/cookie-policy/` reviewed by a legal advisor. Terms and Cookies were carried over from the previous site, with the service list updated.
6. **Hosting** – Netlify builds and publishes the site on every push to `main` (see `netlify.toml`). In Netlify → Domain management, add `www.axionremoteservices.com` and set it as the primary domain, so HTTPS and the `www` redirect are handled automatically.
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
| Indexing | Canonical tags, `robots.txt`, an XML sitemap with image entries, `noindex` on `/thank-you/` and the 404 page, and HTTPS plus the primary-domain redirect handled by Netlify. |
| On-page | One H1 per page. Titles are 60 characters or fewer and descriptions 160 or fewer. Every page has Open Graph and Twitter cards and descriptive alt text. Internal links connect services, countries and industries. |
| Speed | Tailwind is compiled and purged (~50 KB CSS). Alpine is self-hosted (45 KB). Images are WebP with width and height set, the hero image loads with high priority and the rest lazy-load. HTML is minified. Static assets are cached for one year and compressed with gzip. |
| Security | HTTPS and HSTS are enforced. The site sends CSP, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy headers. The form is handled by Formspree and includes a honeypot field against spam. `security.txt` is included. |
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

All photos come from [Unsplash](https://unsplash.com) under the free Unsplash licence (commercial use allowed, no attribution required). The source of each file is listed in [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

## Brand colours

Taken from the logo: navy `#011f44` (wordmark), slate `#5e6977` (globe and tagline) and azure `#0b85eb` (orbit). They live in `tailwind.config.js` as `navy-900`, `muted`/`steel` and `brand-500`/`accent-500`.

## Typography

The whole site uses **Poppins** (400–700): semibold for headings, regular and medium for body text and UI. It loads from Google Fonts in `scripts/components.mjs` and is set in `tailwind.config.js` (`font-display` and `font-sans`).
