import { site, services, countries, industries, process as PROCESS } from './data.mjs';
import { posts } from './blog.mjs';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const abs = (p = '/') => site.url + p;
export const BUILD = Date.now().toString(36);

// ── Icons (stroke icons, 24×24) ─────────────────────────────────────────────
const P = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M6 9l6 6 6-6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  mail: 'M4 6h16v12H4z M4 7l8 6 8-6',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z',
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z M12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  drafting: 'M4 20h4L19 9l-4-4L4 16v4z M13 7l4 4 M3 21h18',
  database: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
  calculator: 'M6 3h12a1 1 0 011 1v16a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z M8 7h8v3H8z M8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01',
  medical: 'M9 3h6v3H9z M7 4.5H5V21h14V4.5h-2 M12 10v6M9 13h6',
  layers: 'M12 3l9 5-9 5-9-5 9-5z M3 13l9 5 9-5 M3 17.5l9 4.5 9-4.5',
  briefcase: 'M4 8h16v11H4z M9 8V5h6v3 M4 13h16',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18z M3 12h18 M12 3c3 3.5 3 14.5 0 18 M12 3c-3 3.5-3 14.5 0 18',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z M8.5 12l2.5 2.5 4.5-5',
  lock: 'M6 11h12v10H6z M8 11V8a4 4 0 018 0v3 M12 15v2',
  key: 'M14.5 9.5a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z M13.5 12.5L21 20 M18 17l2-2 M16 15l2-2',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z M12 15a3 3 0 100-6 3 3 0 000 6z',
  clipboard: 'M9 3h6v3H9z M7 4.5H5V21h14V4.5h-2 M8.5 13.5l2.5 2.5 4.5-5',
  users: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7z M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5 M16 4.3a3.5 3.5 0 010 6.4 M18 14c2.1.8 3.5 3 3.5 6',
  droplet: 'M12 3c3 4 6 7.5 6 11a6 6 0 01-12 0c0-3.5 3-7 6-11z',
  bank: 'M3 9.5L12 4l9 5.5 M5 10v8M9.5 10v8M14.5 10v8M19 10v8 M3 20.5h18',
  scale: 'M12 4v16 M5 7h14 M5 7l-3 6.5a3 3 0 006 0L5 7z M19 7l-3 6.5a3 3 0 006 0L19 7z M8 20.5h8',
  umbrella: 'M3 12a9 9 0 0118 0H3z M12 12v6.5a2 2 0 004 0 M12 3v0',
  building: 'M4 21V9l8-6 8 6v12 M9 21v-6h6v6 M9 10.5h.01M15 10.5h.01',
  pulse: 'M3 12h4l2.5-5 4 10 2.5-5h5',
  trending: 'M3 17l6-6 4 4 8-8 M15 7h6v6',
  sliders: 'M4 6h10M18 6h2 M4 12h4M12 12h8 M4 18h12M20 18h0 M16 4v4 M10 10v4 M18 16v4',
  target: 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 16.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9z M12 12h.01',
  handshake: 'M8 12l3-3 3 2 3-3 4 4-7 7-6-5z M3 11l4-4 3 2 M21 11l-3-3',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 7v5l3 2',
  whatsapp: 'M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1L4 20z M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4 4 0 01-2.3-2.3l.8-1-1-2L9 8.5z',
  linkedin: 'M4 9h3.5v11H4z M5.75 6.5a1.75 1.75 0 100-3.5 1.75 1.75 0 000 3.5z M10.5 9H14v1.6c.6-1 1.8-1.8 3.5-1.8 2.6 0 3.5 1.7 3.5 4.5V20h-3.5v-6c0-1.3-.4-2.2-1.6-2.2-1.3 0-1.9.9-1.9 2.2v6h-3.5z',
};
export const icon = (name, cls = 'h-6 w-6') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[name] || P.check}"/></svg>`;

// Premium icon badge (see .ico in input.css). size: 'sm' | 'md' | 'lg'.
export const badge = (name, { dark = false, size = 'md', cls = '' } = {}) =>
  `<span class="ico ${size === 'sm' ? 'ico-sm' : size === 'lg' ? 'ico-lg' : ''} ${dark ? 'ico-dark' : ''} ${cls}">${icon(name, size === 'sm' ? 'h-[18px] w-[18px]' : size === 'lg' ? 'h-6 w-6' : 'h-[22px] w-[22px]')}</span>`;

export const img = (name, alt, cls = '', { w = (DIMS[name] || [760])[0], h = (DIMS[name] || [0, 505])[1], eager = false, sizes = '' } = {}) =>
  `<img src="/assets/img/${name}.webp" alt="${esc(alt)}" width="${w}" height="${h}" class="${cls}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${sizes ? ` sizes="${sizes}"` : ''}>`;

// Intrinsic sizes of every photo, so width/height are always correct (no layout shift).
export const DIMS = {"about-collaboration":[1800,2697],"accounting":[1800,2400],"bpo-support":[1800,1350],"cad-drafting":[1800,1201],"city-australia":[1800,1200],"city-canada":[1800,726],"city-europe":[1800,1200],"city-germany":[1800,1013],"city-middle-east":[1800,1200],"city-new-zealand":[1800,1200],"city-singapore":[1800,1199],"city-uk":[1800,1404],"city-usa":[1800,1199],"data-analyst":[1800,1282],"engineering-designs":[1800,1211],"healthcare-documentation":[1800,1200],"hero-slide-office":[1800,1202],"hero-team":[1800,1202],"industry-banking":[1800,1200],"industry-energy":[1800,1201],"industry-engineering":[1800,2274],"industry-finance":[1800,2699],"industry-insolvency":[1800,1200],"industry-professional":[1800,967],"medical-coding":[1800,1200],"office-collab":[1800,1200],"oil-gas-engineer":[1800,1368],"oil-gas-hero":[1800,1200],"oil-gas-offshore":[1800,1200],"oil-gas-pipeline":[1800,1200],"oil-gas-refinery":[1800,1200],"operations-team":[1800,1200],"remote-call":[1800,1200]};
export const pic = (name, alt, cls = '', opts = {}) => img(name, alt, cls, { w: (DIMS[name] || [760])[0], h: (DIMS[name] || [0, 505])[1], ...opts });

// A row of photographs used to break up text-heavy pages. items: [name, alt] pairs.
export function photoBand(items, { tall = 1 } = {}) {
  const cols = items.length >= 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2 lg:grid-cols-3';
  return `<div class="grid gap-3 sm:gap-5 ${cols}">${items.map(([n, a], i) => `<div class="overflow-hidden rounded-2xl ${items.length === 3 && i === 0 ? 'col-span-2 lg:col-span-1' : ''}">${pic(n, a, `w-full object-cover ${i === tall ? 'aspect-[4/5]' : 'aspect-[4/3] lg:aspect-[4/5]'}`)}</div>`).join('')}</div>`;
}

// ── Schema helpers ─────────────────────────────────────────────────────────
export const orgId = abs('/#organization');
export const orgSchema = () => ({
  '@type': ['Organization', 'ProfessionalService'],
  '@id': orgId,
  name: site.name,
  alternateName: 'AXION',
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs("/assets/img/logo.png"), width: 720, height: 404 },
  image: abs('/assets/img/og-image.jpg'),
  description: 'Professional remote business support and outsourcing service provider delivering administrative, technical, engineering and business process solutions to multinational companies.',
  slogan: site.slogan,
  foundingDate: String(site.foundingYear),
  foundingLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressCountry: site.foundingCountry } },
  address: { '@type': 'PostalAddress', addressCountry: site.foundingCountry, ...(site.addressLocality && { addressLocality: site.addressLocality }), ...(site.addressRegion && { addressRegion: site.addressRegion }) },
  email: site.email,
  ...(site.phone && { telephone: site.phone }),
  areaServed: ['United States', 'Canada', 'United Kingdom', 'Australia', 'New Zealand', 'Singapore', 'Germany', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Europe'].map((n) => ({ '@type': n === 'Europe' ? 'Place' : 'Country', name: n })),
  knowsAbout: [...services.map((s) => s.name), 'Oil and gas outsourcing services'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email, ...(site.phone && { telephone: site.phone }), availableLanguage: ['English'], areaServed: 'Worldwide' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Remote business support services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}/`) } })),
  },
  ...(site.linkedin && { sameAs: [site.linkedin] }),
});
export const websiteSchema = () => ({ '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.name, publisher: { '@id': orgId }, inLanguage: 'en' });
export const breadcrumbSchema = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});
export const faqSchema = (faqs) => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

// ── hreflang cluster for country landing pages ─────────────────────────────
export const countryHreflang = () => [
  ...countries.flatMap((c) => c.hreflang.map((l) => ({ lang: l, href: abs(`/outsourcing/${c.slug}/`) }))),
  { lang: 'en', href: abs('/outsourcing/') },
  { lang: 'x-default', href: abs('/outsourcing/') },
];

// ── <head> ─────────────────────────────────────────────────────────────────
const gaEnabled = () => /^G-[A-Z0-9]{6,}$/.test(site.ga4Id) && site.ga4Id !== 'G-XXXXXXXXXX';
const telHref = 'tel:' + site.phone.replace(/[^\d+]/g, '');

export function head({ path, title, description, schema = [], hreflang = [], noindex = false, ogImage = '/assets/img/og-image.jpg', ogType = 'website', article = null }) {
  const fullTitle = /axion/i.test(title) ? title : (title.length <= 36 ? `${title} | AXION Remote Services` : `${title} | AXION`);
  const canonical = abs(path);
  const ld = { '@context': 'https://schema.org', '@graph': [orgSchema(), websiteSchema(), ...schema] };
  const ga = gaEnabled()
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${site.ga4Id}"></script>`
    : '<!-- GA4 disabled: set site.ga4Id in scripts/data.mjs -->';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<script>(function(h){if(h.indexOf('#/')!==0)return;var m={'#/services':'/services/','#/services/cad-engineering-drawings':'/services/cad-drafting-engineering-services/','#/services/technical-drafting':'/services/cad-drafting-engineering-services/','#/services/data-entry-documentation':'/services/data-entry-back-office-support/','#/services/audit-support':'/services/accounting-bookkeeping-services/','#/services/remote-back-office':'/services/business-process-outsourcing/','#/industries':'/industries/','#/about':'/about/','#/contact':'/contact/','#/privacy':'/privacy-policy/','#/terms':'/terms-and-conditions/','#/cookies':'/cookie-policy/'};var k=h.split('?')[0];if(k.length>2&&k.charAt(k.length-1)==='/')k=k.slice(0,-1);location.replace(m[k]||'/');})(location.hash);</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
${hreflang.map((h) => `<link rel="alternate" hreflang="${h.lang}" href="${h.href}">`).join('\n')}
<meta name="theme-color" content="#011f44">
<meta name="format-detection" content="telephone=no">
${site.gscVerification ? `<meta name="google-site-verification" content="${esc(site.gscVerification)}">` : ''}
${site.bingVerification ? `<meta name="msvalidate.01" content="${esc(site.bingVerification)}">` : ''}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${abs(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
${article ? `<meta property="article:published_time" content="${article.published}">
<meta property="article:modified_time" content="${article.modified}">
<meta property="article:section" content="${esc(article.section)}">` : ''}
<link rel="alternate" type="application/rss+xml" title="${esc(site.name)} Blog" href="${abs('/blog/rss.xml')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${abs(ogImage)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">
<link rel="stylesheet" href="/assets/css/styles.css?v=${BUILD}">
<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
window.AXION={ga:${gaEnabled() ? `'${site.ga4Id}'` : 'null'},endpoint:'${site.formEndpoint}'};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH'],wait_for_update:500});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
try{var c=localStorage.getItem('axion_consent');if(c)gtag('consent','update',{analytics_storage:c});}catch(e){}
gtag('js',new Date());${gaEnabled() ? `gtag('config','${site.ga4Id}');` : ''}
</script>
${ga}
<script defer src="/assets/js/main.js?v=${BUILD}"></script>
<script defer src="/assets/js/alpine-collapse.min.js"></script>
<script defer src="/assets/js/alpine.min.js"></script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>`;
}

// ── Header ─────────────────────────────────────────────────────────────────
const navLink = (href, label, path) =>
  `<a href="${href}" class="relative whitespace-nowrap px-2 py-2 text-[14px] font-medium transition xl:px-3 xl:text-[15px] hover:text-brand-600 ${(path === href || (href === '/blog/' && path.startsWith('/blog/'))) ? 'text-navy-900 after:absolute after:inset-x-2 xl:after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-accent-500' : 'text-navy-700'}"${(path === href || (href === '/blog/' && path.startsWith('/blog/'))) ? ' aria-current="page"' : ''}>${label}</a>`;

export function header(path) {
  const svcMenu = services.map((s) => `<a href="/services/${s.slug}/" class="group flex items-start gap-3.5 rounded-xl p-3.5 transition hover:bg-mist">${badge(s.icon, { size: 'sm' })}
      <span><span class="block text-[15px] font-semibold text-navy-900 group-hover:text-brand-600">${s.short}</span><span class="mt-0.5 block text-[13px] leading-snug text-muted">${esc(s.summary.split(/[.,—]/)[0])}</span></span></a>`).join('');
  const ctyMenu = countries.map((c) => `<a href="/outsourcing/${c.slug}/" class="rounded-lg px-3 py-2 text-[15px] text-navy-900 transition hover:bg-mist hover:text-brand-600">${c.name}</a>`).join('');
  const dropBtn = (label, active) => `<button type="button" @click="d=!d" :aria-expanded="d" aria-haspopup="true" class="inline-flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[14px] font-medium xl:px-3 xl:text-[15px] ${active ? 'text-navy-900' : 'text-navy-700'} hover:text-brand-600">${label} <span :class="d&&'rotate-180'" class="transition">${icon('chevron', 'h-4 w-4')}</span></button>`;
  return `
<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg">Skip to content</a>
<header x-data="{scrolled:false}" @scroll.window="scrolled = window.scrollY > 10" :class="scrolled && 'shadow-[0_1px_0_#dde2e8,0_10px_30px_-20px_rgba(1,31,68,.25)]'" class="sticky top-0 z-50 bg-white/95 backdrop-blur-lg transition">
  <div class="container flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
    <a href="/" class="shrink-0" aria-label="AXION Remote Services – home">
      <img src="/assets/img/logo.webp" alt="AXION Remote Services" width="720" height="404" class="h-[58px] w-auto lg:h-[74px]">
    </a>
    <nav class="hidden items-center lg:flex" aria-label="Main">
      ${navLink('/', 'Home', path)}
      ${navLink('/about/', 'About', path)}
      <div class="relative" x-data="{d:false}" @mouseenter="d=true" @mouseleave="d=false" @keydown.escape="d=false">
        ${dropBtn('Services', path.startsWith('/services'))}
        <div x-cloak x-show="d" x-transition.opacity.duration.150ms class="absolute left-1/2 top-full w-[660px] -translate-x-1/2 pt-4">
          <div class="rounded-2xl border border-line bg-white p-3 shadow-soft">
            <div class="grid grid-cols-2 gap-1">${svcMenu}</div>
            <a href="/industries/oil-and-gas/" class="mt-2 flex items-center justify-between rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm"><span><b class="font-semibold text-navy-900">Oil &amp; Gas support</b> <span class="text-muted">· our priority sector</span></span><span class="link">Explore</span></a>
            <div class="mt-2 flex items-center justify-between rounded-xl bg-mist px-4 py-3 text-sm"><span class="text-muted">Not sure which service fits?</span><a href="/contact/" class="link">Talk to us</a></div>
          </div>
        </div>
      </div>
      ${navLink('/industries/', 'Industries', path)}
      <div class="relative" x-data="{d:false}" @mouseenter="d=true" @mouseleave="d=false" @keydown.escape="d=false">
        ${dropBtn('Where we work', path.startsWith('/outsourcing'))}
        <div x-cloak x-show="d" x-transition.opacity.duration.150ms class="absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-4">
          <div class="rounded-2xl border border-line bg-white p-3 shadow-soft">
            <div class="grid grid-cols-2 gap-0.5">${ctyMenu}</div>
            <a href="/outsourcing/" class="mt-2 block rounded-xl bg-mist px-4 py-3 text-sm font-semibold text-navy-900 hover:text-brand-600">All locations and time zones</a>
          </div>
        </div>
      </div>
      ${navLink('/data-security/', 'Data security', path)}
      ${navLink('/blog/', 'Blog', path)}
      ${navLink('/contact/', 'Contact', path)}
    </nav>
    <div class="flex items-center gap-3">
      <a href="/contact/" data-track="header_cta" class="btn-primary hidden whitespace-nowrap !py-3 sm:inline-flex lg:hidden xl:inline-flex xl:!px-6">Book a consultation</a>
      <button type="button" @click="navOpen=true" class="grid h-11 w-11 place-items-center rounded-lg border border-line text-navy-900 lg:hidden" aria-label="Open menu" :aria-expanded="navOpen">${icon('menu')}</button>
    </div>
  </div>
</header>
<div x-cloak x-show="navOpen" class="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu" @keydown.escape.window="navOpen=false">
  <div x-show="navOpen" x-transition.opacity class="absolute inset-0 bg-navy-950/60" @click="navOpen=false"></div>
  <div x-show="navOpen" x-transition:enter="transition duration-300 ease-out" x-transition:enter-start="translate-x-full" x-transition:enter-end="translate-x-0" x-transition:leave="transition duration-200" x-transition:leave-start="translate-x-0" x-transition:leave-end="translate-x-full"
    class="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-white">
    <div class="flex items-center justify-between border-b border-line px-5 py-4">
      <img src="/assets/img/logo.webp" alt="AXION Remote Services" width="720" height="404" class="h-12 w-auto">
      <button type="button" @click="navOpen=false" class="grid h-10 w-10 place-items-center rounded-lg border border-line" aria-label="Close menu">${icon('close', 'h-5 w-5')}</button>
    </div>
    <nav class="flex-1 divide-y divide-line px-5 font-display text-[22px] text-navy-900" aria-label="Mobile">
      <a href="/" class="block py-3.5">Home</a>
      <a href="/about/" class="block py-3.5">About</a>
      <div x-data="{s:${path.startsWith('/services')}}">
        <button type="button" @click="s=!s" :aria-expanded="s" class="flex w-full items-center justify-between py-3.5">Services <span :class="s&&'rotate-180'" class="transition">${icon('chevron', 'h-5 w-5')}</span></button>
        <div x-show="s" x-collapse.duration.200ms class="space-y-0.5 pb-3 font-sans text-[15px]">
          <a href="/services/" class="block py-1.5 font-semibold text-brand-600">All services</a>
          ${services.map((s) => `<a href="/services/${s.slug}/" class="block py-1.5 text-navy-700">${s.name}</a>`).join('')}
        </div>
      </div>
      <a href="/industries/" class="block py-3.5">Industries</a>
      <a href="/industries/oil-and-gas/" class="block py-3.5">Oil &amp; Gas</a>
      <div x-data="{s:${path.startsWith('/outsourcing')}}">
        <button type="button" @click="s=!s" :aria-expanded="s" class="flex w-full items-center justify-between py-3.5">Where we work <span :class="s&&'rotate-180'" class="transition">${icon('chevron', 'h-5 w-5')}</span></button>
        <div x-show="s" class="grid grid-cols-2 gap-0.5 pb-3 font-sans text-[15px]">
          ${countries.map((c) => `<a href="/outsourcing/${c.slug}/" class="block py-1.5 text-navy-700">${c.name}</a>`).join('')}
        </div>
      </div>
      <a href="/data-security/" class="block py-3.5">Data security</a>
      <a href="/blog/" class="block py-3.5">Blog</a>
      <a href="/contact/" class="block py-3.5">Contact</a>
    </nav>
    <div class="space-y-3 border-t border-line p-5">
      <a href="/contact/" data-track="mobile_menu_cta" class="btn-primary w-full">Book a consultation</a>
      <a href="mailto:${site.email}" class="block text-center text-sm text-muted">${site.email}</a>
      ${site.phone ? `<a href="${telHref}" class="block text-center text-sm text-muted">${site.phone}</a>` : ''}
    </div>
  </div>
</div>`;
}

// ── Footer ─────────────────────────────────────────────────────────────────
export function footer() {
  const year = new Date().getFullYear();
  const fDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 shrink-0 text-brand-400 transition group-hover:translate-x-1" aria-hidden="true"><path d="M6 6l6 6-6 6M12 6l6 6-6 6"/></svg>';
  const fHead = (t) => `<h2 class="foot-head">${t}</h2>`;
  const linkList = (links) => `<ul class="space-y-3.5 text-[15px]">${links.map(([h, t]) => `<li><a href="${h}" class="group flex items-center gap-2.5 text-navy-100 transition hover:text-white">${chev}<span>${t}</span></a></li>`).join('')}</ul>`;
  const contactRow = (ic, inner, href) => `<li class="flex items-start gap-3">${icon(ic, 'mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-400')}${href ? `<a href="${href}" class="break-all transition hover:text-white">${inner}</a>` : `<span>${inner}</span>`}</li>`;
  return `
<footer class="footer-bg relative isolate overflow-hidden text-navy-100">
  <div class="container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1.25fr_1fr] lg:gap-10 lg:py-20">
    <div>
      <a href="/" aria-label="AXION Remote Services – home" class="inline-block"><img src="/assets/img/logo-white.webp" alt="AXION Remote Services" width="720" height="404" loading="lazy" class="h-20 w-auto"></a>
      <p class="mt-5 max-w-xs text-[15px] leading-relaxed">${site.slogan} Remote business support for multinational companies, established in India in ${site.foundingYear} with Canadian business associates.</p>
      <ul class="mt-6 space-y-3 text-[15px]">
        ${site.phone ? contactRow('phone', site.phone, telHref) : ''}
        ${contactRow('mail', site.email, `mailto:${site.email}`)}
        ${contactRow('pin', `${[site.addressLocality, site.addressRegion, site.addressCountry].filter(Boolean).join(', ')} · Serving clients worldwide`)}
      </ul>
      ${site.linkedin || site.whatsapp ? `<div class="mt-6 flex gap-2.5">
        ${site.linkedin ? `<a href="${site.linkedin}" rel="noopener" target="_blank" aria-label="AXION on LinkedIn" class="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand-500 hover:text-white">${icon('linkedin', 'h-[18px] w-[18px]')}</a>` : ''}
        ${site.whatsapp ? `<a href="https://wa.me/${site.whatsapp}" rel="noopener" target="_blank" aria-label="WhatsApp AXION" class="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand-500 hover:text-white">${icon('whatsapp', 'h-[18px] w-[18px]')}</a>` : ''}
      </div>` : ''}
    </div>
    <div>${fHead('Our Services')}${linkList(services.map((s) => [`/services/${s.slug}/`, s.short]))}</div>
    <div>${fHead('Recent Posts')}
      <ul class="space-y-5">${posts.slice(0, 2).map((p) => `<li><a href="/blog/${p.slug}/" class="group flex items-center gap-4">
        <span class="block h-[74px] w-[88px] shrink-0 overflow-hidden rounded-md">${img(p.image, '', 'h-full w-full object-cover transition duration-500 group-hover:scale-110', { sizes: '88px' })}</span>
        <span class="min-w-0"><span class="flex items-center gap-1.5 text-[13px] text-navy-200">${icon('clock', 'h-3.5 w-3.5 text-brand-400')}${fDate(p.date)}</span><span class="mt-1 line-clamp-2 block font-display text-[15px] font-bold leading-snug text-white transition group-hover:text-brand-400">${esc(p.title)}</span></span>
      </a></li>`).join('')}</ul>
    </div>
    <div>${fHead('Quick Links')}${linkList([['/about/', 'About us'], ['/industries/oil-and-gas/', 'Oil &amp; Gas support'], ['/outsourcing/', 'Where we work'], ['/data-security/', 'Data security'], ['/blog/', 'Blog']])}
      <a href="/contact/" data-track="footer_cta" class="btn-accent mt-7 !rounded-md !px-5 !py-3 !text-sm">Book a consultation ${icon('arrow', 'h-4 w-4')}</a>
    </div>
  </div>
  <div class="bg-brand-600 text-white">
    <div class="container flex flex-col gap-3 py-5 pr-20 text-[14px] sm:flex-row sm:items-center sm:justify-between">
      <p>© ${year} All rights reserved by <b class="font-semibold">${site.name}</b></p>
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1">${[['/privacy-policy/', 'Privacy Policy'], ['/terms-and-conditions/', 'Terms &amp; Conditions'], ['/cookie-policy/', 'Cookie Policy'], ['/sitemap.xml', 'Sitemap']].map(([h, t]) => `<a href="${h}" class="hover:underline hover:underline-offset-4">${t}</a>`).join('<span class="text-white/40" aria-hidden="true">|</span>')}</p>
    </div>
  </div>
</footer>
${site.phone || site.whatsapp ? `<div class="fixed bottom-[5.25rem] right-3 z-[60] flex flex-col gap-3.5 sm:gap-4 sm:bottom-24 sm:right-6">
  ${site.whatsapp ? `<div class="relative"><span class="fab-bloom bg-[#25D366]" aria-hidden="true"></span><span class="fab-bloom fab-bloom-late bg-[#25D366]" aria-hidden="true"></span><a href="https://wa.me/${site.whatsapp}" rel="noopener" target="_blank" aria-label="Chat with AXION on WhatsApp" title="WhatsApp us" class="relative grid h-12 w-12 place-items-center rounded-full sm:h-14 sm:w-14 bg-[#25D366] text-white shadow-lg ring-4 ring-white/70 transition hover:scale-105 hover:bg-[#1ebe5b]"><svg viewBox="0 0 24 24" fill="currentColor" class="h-7 w-7" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 01-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.42 9.42 0 01-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 016.67 2.77 9.37 9.37 0 012.76 6.67c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.3 11.3 0 0012.05.7C5.8.7.7 5.8.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.3l5.72-1.5a11.3 11.3 0 005.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.34 0-3.03-1.18-5.88-3.32-8.02z"/></svg></a></div>` : ''}
  ${site.phone ? `<div class="relative"><span class="fab-bloom fab-bloom-call bg-brand-600" aria-hidden="true"></span><span class="fab-bloom fab-bloom-call fab-bloom-late bg-brand-600" aria-hidden="true"></span><a href="${telHref}" aria-label="Call AXION on ${site.phone}" title="Call ${site.phone}" class="relative grid h-12 w-12 place-items-center rounded-full sm:h-14 sm:w-14 bg-brand-600 text-white shadow-lg ring-4 ring-white/70 transition hover:scale-105 hover:bg-brand-700">${icon('phone', 'h-6 w-6')}</a></div>` : ''}
</div>` : ''}
<div x-data="consent" x-cloak x-show="show" x-transition.opacity class="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-md rounded-xl border border-line bg-white p-5 shadow-soft sm:inset-x-auto sm:left-6" role="dialog" aria-live="polite" aria-label="Cookie preferences">
  <p class="text-sm leading-relaxed text-muted">We use analytics cookies to understand how this site is used. <a href="/cookie-policy/" class="link">Cookie policy</a></p>
  <div class="mt-4 flex gap-2">
    <button type="button" @click="accept" class="btn-primary !px-4 !py-2.5 !text-sm">Accept analytics</button>
    <button type="button" @click="decline" class="btn-light !px-4 !py-2.5 !text-sm">Decline</button>
  </div>
</div>`;
}

// ── Shared sections ───────────────────────────────────────────────────────
export function pageHero({ eyebrow, h1, lead, crumbs, image, imageAlt, ctas = true, cta = ['/contact/', 'Book a consultation'] }) {
  // Inner-page banner: the photo fills the section; a navy wash keeps the text readable.
  return `
<section class="relative isolate overflow-hidden bg-navy-950 text-white">
  ${image ? `<div class="absolute inset-x-0 -top-[12%] -z-20 h-[124%]" data-parallax>${img(image, imageAlt, 'h-full w-full object-cover animate-drift', { eager: true, w: (DIMS[image] || [760])[0], h: (DIMS[image] || [0, 505])[1] })}</div>` : ''}
  <div class="absolute inset-0 -z-10 bg-navy-950/55" aria-hidden="true"></div>
  <div class="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/90 via-navy-950/65 to-navy-950/20 max-lg:via-navy-950/75" aria-hidden="true"></div>
  <div class="container flex min-h-[420px] flex-col justify-center py-16 sm:min-h-[460px] sm:py-20 lg:min-h-[520px] lg:py-24">
    <div class="max-w-3xl">
      <div class="animate-rise">${breadcrumbs(crumbs, { light: true })}</div>
      <h1 class="animate-rise text-[2.1rem] leading-[1.1] !text-white [animation-delay:120ms] sm:text-5xl lg:text-[3.3rem]">${h1}</h1>
      ${lead ? `<p class="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-navy-100 [animation-delay:240ms]">${lead}</p>` : ''}
      ${ctas ? `<div class="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:360ms]"><a href="${cta[0]}" data-track="hero_cta" class="btn-accent !rounded-full !px-7">${cta[1]} ${icon('arrow', 'h-4 w-4')}</a><a href="/services/" class="btn-ghost-light !rounded-full !px-7">Explore services</a></div>` : ''}
    </div>
  </div>
</section>`;
}

export function breadcrumbs(crumbs = [], { light = false } = {}) {
  if (!crumbs.length) return '';
  return `<nav aria-label="Breadcrumb" class="mb-7"><ol class="flex flex-wrap items-center gap-2 text-sm ${light ? 'text-navy-100/80' : 'text-muted'}">${crumbs.map(([n, h], i) =>
    i < crumbs.length - 1 ? `<li><a href="${h}" class="${light ? 'hover:text-white' : 'hover:text-navy-900'}">${n}</a></li><li aria-hidden="true" class="${light ? 'text-white/40' : 'text-navy-200'}">/</li>` : `<li class="font-medium ${light ? 'text-white' : 'text-navy-900'}" aria-current="page">${n}</li>`).join('')}</ol></nav>`;
}

// Split header: title left, intro right. align:'center' keeps a centred stack.
export function sectionHead(eyebrow, title, lead = '', { light = false, align = 'split' } = {}) {
  if (align === 'center') return `<div class="mx-auto mb-14 max-w-3xl text-center">
    ${eyebrow ? `<span class="eyebrow ${light ? '!text-brand-200' : ''}">${eyebrow}</span>` : ''}
    <h2 class="h2 ${light ? '!text-white' : ''}">${title}</h2>
    ${lead ? `<p class="mx-auto mt-5 max-w-2xl text-lg leading-relaxed ${light ? 'text-navy-200' : 'text-muted'}">${lead}</p>` : ''}
  </div>`;
  return `<div class="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
    <div class="lg:col-span-7">${eyebrow ? `<span class="eyebrow ${light ? '!text-brand-200' : ''}">${eyebrow}</span>` : ''}<h2 class="h2 ${light ? '!text-white' : ''}">${title}</h2></div>
    ${lead ? `<p class="text-lg leading-relaxed lg:col-span-5 lg:pb-1.5 ${light ? 'text-navy-200' : 'text-muted'}">${lead}</p>` : ''}
  </div>`;
}

export function faqBlock(faqs, { title = 'Questions we often hear', eyebrow = '', lead = '' } = {}) {
  return `
<section class="bg-gradient-to-b from-brand-50 to-[#f5f9ff] py-14 sm:py-16 lg:py-20">
  <div class="container grid gap-10 lg:grid-cols-12 lg:gap-12">
    <div class="lg:col-span-4">
      <span class="eyebrow">${eyebrow || 'FAQ'}</span>
      <h2 class="text-[1.65rem] leading-tight sm:text-[2rem]">${title}</h2>
      <p class="mt-5 text-[15px] text-muted">${lead || `Something else on your mind? Email <a href="mailto:${site.email}" class="link">${site.email}</a>.`}</p>
      <a href="#enquiry" class="btn-primary mt-7 !rounded-md !px-5 !py-3 !text-sm">Ask us a question ${icon('arrow', 'h-4 w-4')}</a>
    </div>
    <div class="space-y-3 lg:col-span-8" x-data="{a:1}">
      ${faqs.map(([q, a], i) => `<div class="faq-item" :class="a===${i + 1} && 'is-open'">
        <h3 class="font-sans"><button type="button" @click="a = a===${i + 1} ? 0 : ${i + 1}" :aria-expanded="a===${i + 1}" aria-controls="faq-${i}" class="flex w-full items-center justify-between gap-5 px-5 py-4 text-left font-display text-[16px] font-bold text-navy-900 sm:px-6 sm:text-[17px]">
          <span>${esc(q)}</span>
          <span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition" :class="a===${i + 1} && 'rotate-45 !bg-brand-500 !text-white'"><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span>
        </button></h3>
        <div id="faq-${i}" x-show="a===${i + 1}" x-collapse.duration.250ms ${i === 0 ? '' : 'x-cloak'}><p class="border-t border-brand-100 px-5 pb-5 pt-4 text-[15px] leading-relaxed text-muted sm:px-6">${esc(a)}</p></div>
      </div>`).join('')}
    </div>
  </div>
</section>`;
}

export function enquiryForm({ source = 'general', service = '', country = '' } = {}) {
  const countryOpts = ['United States', 'Canada', 'United Kingdom', 'Australia', 'New Zealand', 'Singapore', 'Germany', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain', 'Ireland', 'Netherlands', 'Other European country', 'India', 'Other'];
  return `
<form x-data="enquiryForm({source:'${source}'})" @submit.prevent="submit" class="grid gap-x-4 gap-y-3.5 sm:grid-cols-2" novalidate>
  <label class="block"><span class="label">Full name *</span><input x-model="f.name" name="name" type="text" autocomplete="name" required maxlength="100" class="input" placeholder="Your name"></label>
  <label class="block"><span class="label">Business email *</span><input x-model="f.email" name="email" type="email" autocomplete="email" required maxlength="150" class="input" placeholder="name@company.com"></label>
  <label class="block"><span class="label">Company</span><input x-model="f.company" name="company" type="text" autocomplete="organization" maxlength="150" class="input" placeholder="Company name"></label>
  <label class="block"><span class="label">Phone / WhatsApp</span><input x-model="f.phone" name="phone" type="tel" autocomplete="tel" maxlength="40" class="input" placeholder="+1 555 000 0000"></label>
  <label class="block"><span class="label">Country *</span>
    <select x-model="f.country" x-init="f.country='${country}'" name="country" required class="input"><option value="">Select country</option>${countryOpts.map((c) => `<option${c === country ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
  <label class="block"><span class="label">Service of interest</span>
    <select x-model="f.service" x-init="f.service='${esc(service)}'" name="service" class="input"><option value="">Select a service</option>${services.map((s) => `<option${s.name === service ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}<option${service === 'Oil & Gas support' ? ' selected' : ''}>Oil &amp; Gas support</option><option>Multiple / not sure yet</option></select></label>
  <label class="block sm:col-span-2"><span class="label">How can we help? *</span><textarea x-model="f.message" name="message" rows="3" required maxlength="3000" class="input" placeholder="Briefly describe the work, volumes and timelines"></textarea></label>
  <div class="hidden" aria-hidden="true"><label>Website<input x-model="f.website" name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
  <label class="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted sm:col-span-2"><input x-model="f.consent" type="checkbox" required class="mt-0.5 h-[18px] w-[18px] shrink-0 rounded border-slate-300 text-brand-500 focus:ring-brand-400"><span>I agree that AXION Remote Services may use these details to respond to my enquiry, as described in the <a href="/privacy-policy/" class="font-semibold text-brand-600 underline">Privacy Policy</a>.</span></label>
  <p x-show="error" x-text="error" x-cloak class="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 sm:col-span-2" role="alert"></p>
  <div class="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between"><button type="submit" :disabled="busy" class="btn-accent w-full !rounded-md !py-3.5 disabled:opacity-60 sm:w-auto sm:!px-8"><span x-text="busy ? 'Sending…' : 'Send enquiry'">Send enquiry</span> ${icon('arrow', 'h-4 w-4')}</button><p class="flex items-center gap-2 text-[13px] text-muted">${icon('lock', 'h-4 w-4 text-brand-500')} We reply within one business day.</p></div>
</form>`;
}

export function contactSection(opts = {}) {
  return `
<section id="enquiry" class="section">
  <div class="container grid gap-10 lg:grid-cols-12 lg:gap-12">
    <div class="lg:col-span-5">
      <h2 class="h2">${opts.title || 'Tell us what you’d like to take off your team’s plate.'}</h2>
      <p class="lead mt-6">${opts.lead || 'Share the work, volumes and timelines. We’ll review your requirements and come back with a practical remote support proposal.'}</p>
      <dl class="mt-8 divide-y divide-line border-y border-line">
        ${[['Response time', 'Within one business day', 'clock'], ['First conversation', 'Free and without obligation', 'handshake'], ['Confidentiality', 'Respected from the first email', 'lock']].map(([t, d, ic]) => `<div class="flex items-center justify-between gap-6 py-4 text-[15px]"><dt class="flex items-center gap-3 text-muted">${badge(ic, { size: 'sm' })}${t}</dt><dd class="text-right font-medium text-navy-900">${d}</dd></div>`).join('')}
      </dl>
      <p class="mt-8 text-[15px] text-muted">Prefer email? <a href="mailto:${site.email}" class="link">${site.email}</a></p>
      <div class="mt-8 overflow-hidden rounded-xl">${pic(opts.photo || 'office-collab', 'A bright, modern workspace with desks and plants', 'aspect-[16/10] w-full object-cover')}</div>
    </div>
    <div class="form-card lg:col-span-7 lg:self-start">
      <h3 class="text-xl">Send us your requirements</h3><p class="mb-5 mt-1 text-[14px] text-muted">A few details are enough to start the conversation.</p>
      ${enquiryForm(opts)}
    </div>
  </div>
</section>`;
}

export function ctaBand(title = 'Ready to streamline your operations?', lead = 'Partner with AXION Remote Services for reliable, flexible and cost-effective remote support.') {
  return `
<section class="relative isolate overflow-hidden bg-navy-950">
  ${pic('hero-slide-office', '', 'absolute inset-0 -z-20 h-full w-full object-cover')}
  <div class="absolute inset-0 -z-10 bg-navy-950/80" aria-hidden="true"></div>
  <div class="container py-20 sm:py-28 lg:flex lg:items-end lg:justify-between lg:gap-12">
    <div class="max-w-2xl"><h2 class="text-3xl leading-tight !text-white sm:text-4xl">${title}</h2><p class="mt-4 text-lg text-navy-200">${lead}</p></div>
    <div class="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0"><a href="/contact/" data-track="cta_band" class="btn-white">Book a consultation</a><a href="/services/" class="btn-ghost-light">Explore services</a></div>
  </div>
</section>`;
}

export function serviceCard(s) {
  return `<article class="group relative flex flex-col">
    <div class="overflow-hidden rounded-2xl">${img(s.img, s.imgAlt, 'aspect-[4/3] w-full object-cover')}</div>
    <div class="flex flex-1 flex-col pt-6">
      <h3 class="text-2xl leading-snug"><a href="/services/${s.slug}/" class="after:absolute after:inset-0 group-hover:text-brand-600">${s.name}</a></h3>
      <p class="mt-2 leading-relaxed text-muted">${s.summary}</p>
      <span class="mt-4 text-[15px] font-semibold text-navy-900 underline decoration-line underline-offset-4 group-hover:decoration-brand-500">Explore service</span>
    </div>
  </article>`;
}

// Process is a genuine sequence → numbered timeline.
const STEP_IMG = [['about-collaboration', 'A modern office building interior'], ['operations-team', 'Workflow notes on a planning whiteboard'], ['hero-slide-office', 'A quiet modern office with glass meeting rooms'], ['bpo-support', 'Delivering day-to-day remote support']];
export function processSteps({ dark = false } = {}) {
  return `<ol class="grid gap-10 border-t ${dark ? 'border-white/15' : 'border-navy-900/15'} sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">${PROCESS.map(([t, d], i) => `
    <li class="relative pt-8">
      <span class="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-accent-500' : dark ? 'bg-white/40' : 'bg-navy-900'}"></span>
      <div class="flex items-center justify-between"><span class="font-display text-lg ${dark ? 'text-brand-200' : 'text-brand-600'}">Step ${i + 1}</span>${badge(['users', 'target', 'sliders', 'handshake'][i], { dark })}</div>
      <h3 class="mt-2 text-[28px] ${dark ? '!text-white' : ''}">${t}</h3>
      <p class="mt-3 leading-relaxed ${dark ? 'text-navy-200' : 'text-muted'}">${d}</p>
      <div class="mt-6 overflow-hidden rounded-2xl">${pic(STEP_IMG[i][0], STEP_IMG[i][1], 'aspect-[4/3] w-full object-cover')}</div>
    </li>`).join('')}</ol>`;
}

const IND_IMG = ['industry-energy', 'industry-banking', 'industry-insolvency', 'industry-finance', 'engineering-designs', 'industry-engineering', 'healthcare-documentation', 'industry-professional'];
export function industryGrid({ dark = true } = {}) {
  return `<ul class="grid border-t ${dark ? 'border-white/15' : 'border-line'} sm:grid-cols-2">${industries.map((ind, i) => `
    <li class="group flex items-start gap-6 border-b ${dark ? 'border-white/15' : 'border-line'} py-6 ${i % 2 === 0 ? 'sm:pr-8' : 'sm:border-l sm:pl-8'}">
      <div class="relative w-24 shrink-0 sm:w-32"><div class="overflow-hidden rounded-lg">${pic(IND_IMG[i], ind.name, 'aspect-[4/3] w-full object-cover')}</div>${badge(ind.icon, { dark, size: 'sm', cls: `!absolute -bottom-3 -right-3 ${dark ? '!bg-brand-500 !bg-none !text-white !ring-4 !ring-navy-950' : '!bg-white !bg-none !ring-4 !ring-white'}` })}</div>
      <div><h3 class="text-[22px] ${dark ? '!text-white' : ''}">${ind.name}</h3><p class="mt-1.5 text-[15px] leading-relaxed ${dark ? 'text-navy-200' : 'text-muted'}">${ind.text}</p></div>
    </li>`).join('')}</ul>`;
}

// Markets as an information table: region, market, time difference from India.
const TZ = { usa: '9.5–12.5 h behind India', canada: '9.5–13.5 h behind India', uk: '4.5–5.5 h behind India', europe: '3.5–5.5 h behind India', germany: '3.5–4.5 h behind India', 'middle-east': '1.5–2.5 h behind India', singapore: '2.5 h ahead of India', australia: '2.5–5.5 h ahead of India', 'new-zealand': '6.5–7.5 h ahead of India' };
const REGION = { usa: 'North America', canada: 'North America', uk: 'Europe', germany: 'Europe', europe: 'Europe', 'middle-east': 'Middle East', singapore: 'Asia-Pacific', australia: 'Asia-Pacific', 'new-zealand': 'Asia-Pacific' };
// City photography for each market (Unsplash licence; see README credits).
export const CITY = {
  usa: ['Aerial view of the Manhattan skyline in New York'],
  canada: ['The Toronto skyline and CN Tower across Lake Ontario'],
  uk: ['Tower Bridge and the City of London skyline at sunset'],
  australia: ['Sydney Harbour with the Opera House and city skyline'],
  'new-zealand': ['The Auckland skyline and Sky Tower from the harbour'],
  singapore: ['Marina Bay Sands and the Singapore waterfront'],
  germany: ['The Frankfurt skyline along the River Main'],
  'middle-east': ['The Burj Khalifa and downtown Dubai skyline at dusk'],
  europe: ['Historic canal houses along the water in Amsterdam'],
};
export const cityImg = (slug, cls, opts = {}) => img(`city-${slug}`, CITY[slug][0], cls, opts);

// Representative city and IANA time zone per market, used by the live clocks.
export const ZONE = {
  usa: ['New York', 'America/New_York'], canada: ['Toronto', 'America/Toronto'], uk: ['London', 'Europe/London'],
  germany: ['Frankfurt', 'Europe/Berlin'], europe: ['Amsterdam', 'Europe/Amsterdam'], 'middle-east': ['Dubai', 'Asia/Dubai'],
  singapore: ['Singapore', 'Asia/Singapore'], australia: ['Sydney', 'Australia/Sydney'], 'new-zealand': ['Auckland', 'Pacific/Auckland'],
};
// A live clock: filled in by main.js, so it is always the visitor's real "now".
export const clock = (tz, cls = '') => `<time class="tabular-nums lining-nums ${cls}" data-clock="${tz}">--:--</time>`;

export function countryGrid() {
  const order = ['usa', 'canada', 'uk', 'germany', 'europe', 'middle-east', 'singapore', 'australia', 'new-zealand'];
  return `<div class="border-t border-navy-900/15">
    <div class="hidden grid-cols-[170px_1fr_1fr_120px_40px] gap-x-6 py-3 text-[13px] text-muted lg:grid"><span>Region</span><span>Market</span><span>Time difference</span><span>Local time now</span><span></span></div>
    ${order.map((slug) => { const c = countries.find((x) => x.slug === slug); return `
    <a href="/outsourcing/${c.slug}/" class="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-t border-navy-900/15 py-5 lg:grid-cols-[170px_1fr_1fr_120px_40px]">
      <span class="text-sm text-muted max-lg:col-start-1 max-lg:row-start-2">${REGION[slug]}<span class="lg:hidden"> · ${TZ[slug]}</span></span>
      <span class="flex items-center gap-4 font-display text-xl text-navy-900 group-hover:text-brand-600 max-lg:row-start-1">${cityImg(slug, 'hidden h-12 w-[72px] shrink-0 rounded object-cover sm:block')}${c.name}</span>
      <span class="text-[15px] text-muted max-lg:hidden">${TZ[slug]}</span>
      <span class="text-right font-display text-xl text-navy-900 max-lg:row-span-2 max-lg:row-start-1 max-lg:col-start-2 lg:text-left">${clock(ZONE[slug][1])}<span class="block font-sans text-xs text-muted">${ZONE[slug][0]}</span></span>
      <span class="hidden h-10 w-10 place-items-center rounded-full border border-navy-900/15 text-navy-900 transition group-hover:border-navy-900 group-hover:bg-navy-900 group-hover:text-white lg:grid">${icon('arrow', 'h-4 w-4')}</span>
    </a>`; }).join('')}</div>`;
}

export function layout(meta, body) {
  return `${head(meta)}
<body class="min-h-screen" x-data="{navOpen:false}" :class="navOpen && 'overflow-hidden'">
${header(meta.path)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>`;
}
