import { site, services, industries, whyChoose, security, homeFaqs, countries, oilGas, process as PROCESS } from './data.mjs';
import {
  abs, icon, img, layout, pageHero, breadcrumbs, sectionHead, faqBlock, contactSection, ctaBand, serviceCard, processSteps,
  industryGrid, countryGrid, breadcrumbSchema, faqSchema, orgId, countryHreflang, enquiryForm, CITY, cityImg, clock, pic, photoBand, badge,
} from './components.mjs';
import { posts } from './blog.mjs';

const check = (t, cls = '') => `<li class="check-li ${cls}"><span class="check-dot">${icon('check', 'h-3.5 w-3.5')}</span><span>${t}</span></li>`;
const svcBySlug = (slug) => services.find((s) => s.slug === slug);
// Articles that point at a page (via post.related.href), for "Related reading" blocks.
const relatedPosts = (href) => posts.filter((p) => p.related.href === href);
const readingBlock = (list, title = 'Related reading') => (list.length ? `
<section class="py-14">
  <div class="container">
    <div class="mb-8 flex items-end justify-between gap-6"><h2 class="text-2xl sm:text-3xl">${title}</h2><a href="/blog/" class="hidden items-center gap-2 text-sm font-semibold text-brand-600 sm:inline-flex">All articles ${icon('arrow', 'h-4 w-4')}</a></div>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${list.map((p) => `<article class="group relative overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-soft"><div class="overflow-hidden">${pic(p.image, p.imageAlt, 'aspect-[16/9] w-full object-cover')}</div><div class="p-6"><p class="text-[12px] font-semibold text-brand-600">${p.category}</p><h3 class="mt-2 text-lg leading-snug"><a href="/blog/${p.slug}/" class="after:absolute after:inset-0 group-hover:text-brand-600">${p.title}</a></h3></div></article>`).join('')}</div>
  </div>
</section>` : '');

const serviceSchema = (s, extra = {}) => ({
  '@type': 'Service', '@id': abs(`/services/${s.slug}/#service`), name: s.name, serviceType: s.short, description: s.description,
  url: abs(`/services/${s.slug}/`), provider: { '@id': orgId }, image: abs(`/assets/img/${s.img}.webp`),
  areaServed: countries.flatMap((c) => c.areaServed),
  hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.items.map(([n]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })) },
  ...extra,
});
const webPage = (path, name, description, type = 'WebPage') => ({ '@type': type, '@id': abs(path) + '#webpage', url: abs(path), name, description, isPartOf: { '@id': abs('/#website') }, about: { '@id': orgId }, inLanguage: 'en' });

// ═══════════════════════════ HOME ═══════════════════════════
// Hero slider: [image, alt text]. Change or reorder slides here.
const HERO_SLIDES = [
  ['hero-team', 'A modern open-plan office with a glass-walled meeting area'],
  ['oil-gas-offshore', 'An offshore oil and gas production platform at sea'],
  ['cad-drafting', 'CAD drawings being prepared on a monitor'],
];
export function home() {
  const path = '/';
  const title = 'AXION Remote Services | Global Remote Business Outsourcing';
  const description = 'Remote CAD drafting, bookkeeping, data entry, medical coding, BPO & admin, with oil & gas as our priority sector. Serving the USA, Canada, UK and more.';
  const med = svcBySlug('medical-coding-services');
  const bpo = svcBySlug('business-process-outsourcing');
  const INDI = ['industry-energy', 'industry-banking', 'industry-insolvency', 'industry-finance', 'engineering-designs', 'industry-engineering', 'healthcare-documentation', 'industry-professional'];
  const eyebrow = (t, light = false) => `<p class="eyebrow !mb-4 !flex ${light ? '!text-brand-200 before:!bg-brand-400' : ''}">${t}</p>`;
  const head = (eb, h, p, light = false) => `<div class="mx-auto mb-12 max-w-3xl text-center lg:mb-14">${eyebrow(eb, light)}<h2 class="h2 ${light ? '!text-white' : ''}">${h}</h2>${p ? `<p class="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.8] ${light ? 'text-navy-200' : 'text-muted'}">${p}</p>` : ''}</div>`;
  const tick = (t, light = false) => `<li class="flex items-start gap-3 text-[15px] font-medium ${light ? 'text-white' : 'text-navy-900'}"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${light ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-600 ring-1 ring-brand-200'}">${icon('check', 'h-3 w-3')}</span><span>${t}</span></li>`;
  const pill = '!rounded-full !px-7';
  const body = `
<!-- HERO: split layout, photo with two floating notes -->
<section class="relative isolate overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 text-white">
  <div class="pointer-events-none absolute -left-40 bottom-[-30%] -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(143,176,220,.22),transparent_65%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute -right-40 -top-48 -z-10 h-[460px] w-[460px] rounded-full border border-white/10 shadow-[0_0_0_48px_rgba(255,255,255,.035),0_0_0_100px_rgba(255,255,255,.02)]" aria-hidden="true"></div>
  <div class="container relative grid items-center gap-8 py-8 sm:gap-12 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
    <div>
      <div class="animate-rise">${eyebrow('Your global business support partner', true)}</div>
      <h1 data-split-now class="max-w-[16ch] text-[2.3rem] leading-[1.1] sm:text-[3.2rem] lg:text-[3.6rem] !text-white">Your trusted partner for <span class="hl-light">global remote business support</span></h1>
      <p class="animate-rise mt-5 text-[17px] font-semibold text-brand-200 [animation-delay:200ms]">${site.slogan}</p>
      <p class="animate-rise mt-4 max-w-xl text-[17px] leading-[1.8] text-navy-100 [animation-delay:280ms]">Reliable, efficient and scalable remote solutions for businesses worldwide. Oil &amp; gas drafting and documentation, engineering drawings, accounts, data, medical coding and administration, handled by a skilled team in India.</p>
      <div class="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:360ms]">
        <a href="/contact/" data-track="home_hero_primary" class="btn-white ${pill}">Talk to an expert ${icon('arrow', 'h-4 w-4')}</a>
        <a href="#services" data-track="home_hero_secondary" class="btn-ghost-light ${pill}">Explore our services</a>
      </div>
      <p class="animate-rise mt-8 flex flex-wrap items-center gap-x-3 [animation-delay:440ms] gap-y-2 text-[14px] text-navy-200">${['droplet', 'drafting', 'calculator', 'database', 'medical'].map((i) => `<span class="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20">${icon(i, 'h-4 w-4')}</span>`).join('')}<span class="ml-1">Oil &amp; gas, engineering, accounting, data and administration</span></p>
    </div>
    <div class="animate-rise relative order-first [animation-delay:250ms] lg:order-none">
      <div data-tilt class="hero-frame relative overflow-hidden rounded-[20px] border-[5px] sm:rounded-[26px] sm:border-[8px] border-white/90 bg-navy-900 shadow-[0_28px_70px_-20px_rgba(0,0,0,.6)]" x-data="heroSlider(${HERO_SLIDES.length})" @mouseenter="paused=true" @mouseleave="paused=false" @touchstart.passive="tx=$event.touches[0].clientX" @touchend="swipe($event.changedTouches[0].clientX)" role="region" aria-roledescription="carousel" aria-label="Highlights">
        <div class="relative aspect-[4/3] sm:aspect-[5/4]">
          ${HERO_SLIDES.map(([im, alt], i) => `<div class="hero-slide ${i === 0 ? 'is-active' : ''}" :class="{ 'is-active': n === ${i} }" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${HERO_SLIDES.length}" ${i ? 'aria-hidden="true" :aria-hidden="n !== ' + i + '"' : ':aria-hidden="n !== 0"'}>${pic(im, alt, 'h-full w-full object-cover', i === 0 ? { eager: true } : {})}</div>`).join('')}
          <span class="pointer-events-none absolute inset-x-0 top-0 z-[2] h-1/3 bg-gradient-to-b from-navy-950/55 to-transparent" aria-hidden="true"></span>
        </div>
        <div class="absolute left-3 top-2 z-10 flex items-center gap-3 sm:left-4 sm:top-3">
          <div class="flex gap-0.5">${HERO_SLIDES.map((_, i) => `<button type="button" @click="go(${i})" class="hero-dot ${i === 0 ? 'is-active' : ''}" :class="{ 'is-active': n === ${i}, 'is-paused': paused }" aria-label="Show slide ${i + 1}"><span></span></button>`).join('')}</div>
        </div>
        <div class="absolute bottom-3 right-3 z-10 flex gap-2 sm:bottom-4 sm:right-4">
          <button type="button" @click="go(n - 1)" aria-label="Previous slide" class="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lg ring-1 ring-black/5 backdrop-blur transition hover:bg-white hover:scale-105 sm:h-11 sm:w-11">${icon('arrow', 'h-4 w-4 rotate-180')}</button>
          <button type="button" @click="go(n + 1)" aria-label="Next slide" class="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lg ring-1 ring-black/5 backdrop-blur transition hover:bg-white hover:scale-105 sm:h-11 sm:w-11">${icon('arrow', 'h-4 w-4')}</button>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- FACTS BAR: real figures only -->
<section class="border-t border-white/10 bg-navy-950 text-white">
  <div class="container grid grid-cols-2 gap-y-6 py-7 lg:grid-cols-4">
    ${[[site.foundingYear, 'Established in India'], ['6', 'Service lines under one roof'], ['9', 'International markets supported'], ['8', 'Industries we work with']].map(([n, t], i) => `<div class="flex items-center gap-4 px-2 lg:px-6 ${i ? 'lg:border-l lg:border-white/15' : ''}"><b class="text-[1.7rem] font-semibold tabular-nums text-brand-200" data-count="${n}" data-from="${n > 1000 ? 2000 : 0}">${n}</b><span class="text-[13px] leading-snug text-navy-100">${t}</span></div>`).join('')}
  </div>
</section>

<!-- INDUSTRY STRIP: continuous, pauses on hover -->
<section class="border-b border-line bg-white py-6" aria-label="Industries we support" data-no-reveal>
  <div class="marquee overflow-hidden">
    <ul class="marquee-track" role="list">
      ${[0, 1].map((k) => industries.map((ind) => `<li class="flex shrink-0 items-center gap-3 px-8 text-[15px] font-medium text-navy-800" ${k ? 'aria-hidden="true"' : ''}><span class="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">${icon(ind.icon, 'h-4 w-4')}</span>${ind.name}</li>`).join('')).join('')}
    </ul>
  </div>
</section>

<!-- OIL & GAS: priority sector feature -->
<section class="section relative overflow-hidden bg-white" id="oil-and-gas">
  <div class="container grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
    <div class="relative pb-10 pr-6 sm:pr-14">
      <div class="overflow-hidden rounded-[26px] shadow-[0_28px_70px_-20px_rgba(1,31,68,.35)]">${pic('oil-gas-offshore', 'An offshore oil and gas production platform at sea', 'aspect-[4/3.3] w-full object-cover')}</div>
      <div class="absolute bottom-0 right-0 w-[46%] overflow-hidden rounded-[20px] border-[6px] border-white shadow-[0_18px_45px_-15px_rgba(1,31,68,.35)]">${pic('oil-gas-engineer', 'An oil pump jack working in an oilfield', 'aspect-[4/3.4] w-full object-cover')}</div>
      <div class="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-navy-950/85 px-4 py-2 text-[13px] font-semibold text-white backdrop-blur">${icon('droplet', 'h-4 w-4 text-brand-400')} Priority sector</div>
    </div>
    <div>
      ${eyebrow('Oil &amp; Gas and oilfield services')}
      <h2 class="h2">Remote support built for <span class="hl">oil &amp; gas operations</span></h2>
      <p class="mt-5 text-[16px] leading-[1.8] text-muted">${oilGas.intro}</p>
      <ul class="mt-8 grid gap-3.5 sm:grid-cols-2">${oilGas.areas.map(([, t]) => tick(t)).join('')}</ul>
      <div class="mt-9 flex flex-wrap gap-3">
        <a href="${oilGas.path}" data-track="home_oilgas_primary" class="btn-accent ${pill}">Explore oil &amp; gas support ${icon('arrow', 'h-4 w-4')}</a>
        <a href="/contact/" data-track="home_oilgas_secondary" class="btn-light ${pill}">Talk to an expert</a>
      </div>
    </div>
  </div>
</section>

<!-- ABOUT: photo collage + story -->
<section class="section" id="about">
  <div class="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
    <div class="relative h-[400px] sm:h-[500px]">
      <span class="absolute -left-3 bottom-[3%] h-16 w-16 rounded-full bg-brand-200" aria-hidden="true"></span>
      <span class="absolute -right-1 top-[27%] h-24 w-24 rounded-full bg-brand-500" aria-hidden="true"></span>
      <div class="absolute right-[7%] top-0 h-[78%] w-[72%] overflow-hidden rounded-[20px] shadow-[0_18px_45px_-15px_rgba(1,31,68,.3)]">${pic('about-collaboration', 'A modern office building interior with glass and steel', 'h-full w-full object-cover')}</div>
      <div class="absolute bottom-[4%] left-0 z-10 h-[46%] w-[55%] overflow-hidden rounded-[18px] border-[7px] border-white shadow-[0_18px_40px_-15px_rgba(1,31,68,.3)]">${pic('engineering-designs', 'A technical professional reviewing engineering designs', 'h-full w-full object-cover')}</div>
      <div class="absolute -bottom-[1%] right-0 z-20 h-[40%] w-[39%] overflow-hidden rounded-[18px] border-[7px] border-white shadow-[0_18px_40px_-15px_rgba(1,31,68,.3)]">${pic('healthcare-documentation', 'Organised files and records in a filing drawer', 'h-full w-full object-cover')}</div>
      <div class="absolute left-[4%] top-[7%] z-30 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_30px_-10px_rgba(1,31,68,.3)]"><strong class="block text-[15px] tracking-[0.12em] text-navy-900">AXION</strong><span class="text-[12px] leading-snug text-muted">Remote support<br>with a human touch</span></div>
    </div>
    <div>
      ${eyebrow(`Established in India in ${site.foundingYear}`)}
      <h2 class="h2 max-w-xl">International experience. Reliable remote expertise.</h2>
      <p class="mt-6 text-[16px] leading-[1.85] text-muted">AXION Remote Services is a professional remote business support and outsourcing provider, delivering administrative, technical, engineering and business process solutions to multinational companies, with oil &amp; gas and oilfield services as our priority sector. Established in India in ${site.foundingYear} in collaboration with Canadian business associates, AXION was founded to give international businesses dependable, cost-effective and high-quality remote operational support.</p>
      <p class="mt-4 text-[16px] leading-[1.85] text-muted">We help organisations manage essential functions remotely, improving efficiency, optimising costs and freeing teams to focus on core business.</p>
      <ul class="mt-8 grid gap-3.5 sm:grid-cols-2">${whyChoose.map(([t]) => tick(t.replace('Long-Term Business Partnerships', 'Long-term client partnerships'))).join('')}</ul>
      <a href="/about/" class="btn-dark ${pill} mt-9">Discover AXION ${icon('arrow', 'h-4 w-4')}</a>
    </div>
  </div>
</section>

<!-- SERVICES: tall photo cards with an overlapping panel -->
<section class="section bg-gradient-to-b from-mist to-white" id="services">
  <div class="container">
    <div class="mx-auto mb-14 max-w-3xl text-center">
      ${eyebrow('Remote business support services')}
      <h2 class="h2">A complete range of <span class="hl">remote services</span></h2>
      <p class="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.8] text-muted">From oil &amp; gas drafting, CAD and engineering documentation to bookkeeping, medical coding, data entry, back-office operations and virtual administrative assistance, our support is shaped around your business requirements.</p>
      <ul class="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-3 text-left">${['Support shaped around your workflow', 'Clear communication and defined processes', 'Quality-conscious delivery and review'].map((t) => tick(t)).join('')}</ul>
      <a href="/contact/" data-track="services_cta" class="btn-accent ${pill} mt-8">Discuss your requirements ${icon('arrow', 'h-4 w-4')}</a>
    </div>
    <div class="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      ${services.map((s) => `<article class="group relative flex flex-col items-center">
        <div class="w-full overflow-hidden rounded-[20px] shadow-[0_12px_30px_-12px_rgba(1,31,68,.2)]">${img(s.img, s.imgAlt, 'aspect-[4/3.6] w-full object-cover transition duration-700 group-hover:scale-[1.04]')}</div>
        <div class="relative z-10 -mt-20 flex w-[86%] flex-1 flex-col items-center rounded-2xl border-b-2 border-brand-500 bg-white px-6 pb-6 pt-7 text-center shadow-[0_14px_36px_-12px_rgba(1,31,68,.18)]">
          <h3 class="text-[1.2rem] leading-snug"><a href="/services/${s.slug}/" class="after:absolute after:inset-0">${s.name}</a></h3>
          <p class="mt-3 line-clamp-3 text-[14px] leading-relaxed text-muted">${s.summary}</p>
          <span class="mt-5 grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-white transition group-hover:translate-x-1 group-hover:bg-navy-700" aria-hidden="true">${icon('arrow', 'h-5 w-5')}</span>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>

<!-- WHAT THE TEAMS HANDLE: task lists per service -->
<section class="section bg-mist">
  <div class="container">
    ${head('What our remote teams can support', 'Specialist services for everyday business operations', 'The practical tasks and workflows that can be included in a tailored remote support engagement.')}
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      ${services.map((s) => `<article class="group rounded-[18px] border border-line bg-white p-7 shadow-[0_10px_28px_-16px_rgba(1,31,68,.15)]">
        <div class="flex items-center gap-4">${badge(s.icon)}<h3 class="text-[1.1rem]"><a href="/services/${s.slug}/" class="hover:text-brand-600">${s.short}</a></h3></div>
        <ul class="mt-5 space-y-2 text-[14px] text-muted">${s.items.slice(0, 6).map(([n]) => `<li class="flex gap-2.5"><span class="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"></span>${n}</li>`).join('')}</ul>
      </article>`).join('')}
    </div>
  </div>
</section>

<!-- MEDICAL CODING BAND -->
<section class="relative overflow-hidden bg-gradient-to-br from-navy-950 to-navy-800 py-20 text-white sm:py-24">
  <div class="pointer-events-none absolute -right-24 -top-60 h-[440px] w-[440px] rounded-full border border-white/10 shadow-[0_0_0_55px_rgba(255,255,255,.03),0_0_0_110px_rgba(255,255,255,.02)]" aria-hidden="true"></div>
  <div class="container relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
    <div>
      ${eyebrow('Healthcare operations', true)}
      <h2 class="h2 !text-white">Medical coding support with accuracy at the centre.</h2>
      <p class="mt-5 text-[16px] leading-[1.8] text-navy-200">${med.intro || med.summary}</p>
      <div class="mt-8 grid gap-5 sm:grid-cols-2">${med.items.slice(0, 4).map(([t, d]) => `<div class="border-l-2 border-brand-500 pl-4"><b class="block text-[15px] font-semibold text-white">${t}</b><span class="text-[13px] leading-snug text-navy-200">${d}</span></div>`).join('')}</div>
      <a href="/services/${med.slug}/" class="btn-accent ${pill} mt-9">Medical coding services ${icon('arrow', 'h-4 w-4')}</a>
    </div>
    <div class="overflow-hidden rounded-[24px] border-[7px] border-white/10 shadow-[0_20px_55px_rgba(0,0,0,.35)]">${pic('medical-coding', 'Stethoscopes resting on a calculator keyboard', 'aspect-[4/3] w-full object-cover')}</div>
  </div>
</section>

<!-- BPO -->
<section class="section">
  <div class="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
    <div>
      ${eyebrow('Business process outsourcing')}
      <h2 class="h2">Give your team more room to focus.</h2>
      <p class="mt-6 text-[16px] leading-[1.85] text-muted">Delegate repeatable operational tasks and create more capacity for strategic work. The support model is built around your processes, volumes and service expectations, from one remote professional to a dedicated team, including field tickets, procurement and admin for oil &amp; gas operations.</p>
      <ul class="mt-8 grid gap-3.5 sm:grid-cols-2">${bpo.items.slice(0, 6).map(([t]) => tick(t)).join('')}</ul>
      <a href="/services/${bpo.slug}/" class="btn-dark ${pill} mt-9">Plan your BPO workflow ${icon('arrow', 'h-4 w-4')}</a>
    </div>
    <div class="relative overflow-hidden rounded-[24px] shadow-[0_18px_55px_-20px_rgba(1,31,68,.35)]">
      ${pic('bpo-support', 'A headset on a stand beside a tidy work desk', 'aspect-[4/3.4] w-full object-cover')}
      <div class="absolute bottom-5 left-5 rounded-xl bg-white px-4 py-3 shadow-lg"><strong class="block text-[14px] text-navy-900">Flexible operational capacity</strong><span class="text-[12px] text-brand-600">Designed around your workflow</span></div>
    </div>
  </div>
</section>

<!-- INDUSTRIES: dark section, photo cards -->
<section class="section relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" id="industries">
  <div class="container relative">
    ${head('Industry expertise', 'Remote support across <span class="hl-light">multiple industries</span>', 'Specialised operational support for oil and gas, banking, financial services, insolvency, insurance, engineering, construction, healthcare and other professional sectors.', true)}
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      ${industries.map((ind, i) => `<article class="group relative overflow-hidden rounded-[20px] border ${ind.priority ? 'border-brand-400/60 bg-white/[0.09]' : 'border-white/10 bg-white/[0.05]'} transition duration-300 hover:-translate-y-1.5 hover:border-brand-400/50">
        <div class="relative h-44 overflow-hidden">${pic(INDI[i], ind.name, 'h-full w-full object-cover transition duration-500 group-hover:scale-105')}<span class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-950/70 to-transparent"></span>${ind.priority ? '<span class="absolute left-3 top-3 rounded-full bg-brand-500 px-3 py-1 text-[12px] font-semibold text-white">Priority sector</span>' : ''}</div>
        <div class="p-6">${badge(ind.icon, { dark: true, size: 'sm' })}<h3 class="mt-4 text-[1.05rem] !text-white">${ind.href ? `<a href="${ind.href}" class="after:absolute after:inset-0">${ind.name}</a>` : ind.name}</h3><p class="mt-2 text-[14px] leading-relaxed text-navy-200">${ind.text}</p>${ind.href ? `<span class="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-400">Learn more ${icon('arrow', 'h-3.5 w-3.5')}</span>` : ''}</div>
      </article>`).join('')}
    </div>
    <div class="mt-8 flex flex-col items-start justify-between gap-5 rounded-[18px] border border-white/15 bg-white/[0.05] px-6 py-5 sm:flex-row sm:items-center">
      <div><p class="text-[13px] font-semibold text-brand-200">Flexible across sectors</p><p class="mt-1 text-[14px] text-navy-100">Support adapted to your processes, priorities and service standards.</p></div>
      <a href="/industries/" class="btn-accent ${pill} shrink-0">More about industries ${icon('arrow', 'h-4 w-4')}</a>
    </div>
  </div>
</section>

<!-- PROCESS: four numbered cards (a real sequence) -->
<section class="section">
  <div class="container">
    ${head('How we work', 'A flexible approach built around your operations.', 'We work closely with each client to understand its processes, identify suitable outsourcing opportunities and develop remote support that fits existing operations.')}
    <ol class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      ${PROCESS.map(([t, d], i) => `<li class="relative min-h-[230px] rounded-[20px] border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-white p-7">
        <span class="absolute right-6 top-5 text-[2.5rem] font-bold leading-none text-brand-500/80">0${i + 1}</span>
        ${badge(['users', 'target', 'sliders', 'handshake'][i])}
        <h3 class="mt-6 text-[1.25rem]">${t}</h3>
        <p class="mt-2 text-[14px] leading-relaxed text-muted">${d}</p>
      </li>`).join('')}
    </ol>
  </div>
</section>

<!-- WHY AXION -->
<section class="section bg-mist">
  <div class="container">
    ${head('Why choose AXION', 'A dependable extension of your business', 'International business understanding, combined with flexible remote delivery, so essential work is handled with confidence.')}
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      ${whyChoose.map(([t, d, ic]) => `<article class="group rounded-[18px] border border-line bg-white p-7 shadow-[0_10px_28px_-16px_rgba(1,31,68,.15)]">${badge(ic)}<h3 class="mt-5 text-[1.1rem]">${t}</h3><p class="mt-2 text-[14px] leading-relaxed text-muted">${d}</p></article>`).join('')}
    </div>
  </div>
</section>

<!-- VISION & MISSION -->
<section class="bg-gradient-to-br from-navy-900 to-navy-700 py-16 sm:py-20">
  <div class="container grid gap-6 md:grid-cols-2">
    ${[['Our vision', 'A trusted international remote services partner', 'To become a trusted international remote services partner, supporting businesses worldwide through professional expertise, technology-driven solutions and reliable operational support.', 'globe'], ['Our mission', 'Helping organisations operate more efficiently', 'To deliver high-quality, flexible and cost-effective remote business services while building long-term relationships based on trust, performance and professionalism.', 'target']].map(([eb, h, p, ic]) => `<article class="rounded-[20px] border border-white/15 bg-white/[0.05] p-8 sm:p-10">${badge(ic, { dark: true })}${'<div class="mt-6">' + eyebrow(eb, true) + '</div>'}<h2 class="text-[1.6rem] !text-white">${h}</h2><p class="mt-4 text-[15px] leading-[1.8] text-navy-100">${p}</p></article>`).join('')}
  </div>
</section>

<!-- SECURITY -->
<section class="section bg-mist">
  <div class="container">
    ${head('Data security, confidentiality & compliance', 'Your information. Our responsibility.', 'Business information, financial records, customer data, medical records and engineering documents are handled with a responsible, security-conscious approach.')}
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      ${security.map(([t, d, ic]) => `<article class="group rounded-[18px] border border-line bg-white p-7">${badge(ic)}<h3 class="mt-5 text-[1.1rem]">${t}</h3><p class="mt-2 text-[14px] leading-relaxed text-muted">${d}</p></article>`).join('')}
    </div>
    <p class="mx-auto mt-8 max-w-4xl rounded-xl border-l-[3px] border-brand-500 bg-brand-50 px-5 py-4 text-[14px] leading-relaxed text-navy-800">Every client may have different security requirements. We align our operational practices with the requirements agreed for each engagement. <a href="/data-security/" class="font-semibold text-brand-600 underline underline-offset-4">How we protect client information</a></p>
  </div>
</section>

<!-- MARKETS -->
<section class="section">
  <div class="container">
    ${head('Where we work', 'Nine markets, four regions, your time zone', 'Working hours overlap with yours, so calls, reviews and handovers happen when your team is online.')}
    ${countryGrid()}
  </div>
</section>

<!-- CAPABILITIES -->
<section class="section bg-mist">
  <div class="container">
    ${head('How we add value', 'Support built around the work that matters.', 'Examples of the operational areas our services are designed to support.')}
    <div class="grid gap-6 md:grid-cols-3">
      ${[['industry-finance', 'Financial operations', 'Clearer finance workflows', 'Bookkeeping, reconciliations and reporting preparation that keep essential financial tasks organised.', '/services/accounting-bookkeeping-services/', 'Accounting support'], ['healthcare-documentation', 'Healthcare operations', 'Structured documentation support', 'Medical coding assistance and documentation review aligned to your agreed processes and scope.', '/services/medical-coding-services/', 'Medical coding'], ['cad-drafting', 'Technical delivery', 'More organised project delivery', 'CAD drafting, technical documentation and data support for project-focused teams.', '/services/cad-drafting-engineering-services/', 'Drafting support']].map(([im, k, h, p, href, l]) => `<article class="group overflow-hidden rounded-[20px] bg-white shadow-[0_14px_40px_-18px_rgba(1,31,68,.2)] transition hover:-translate-y-1.5">
        <div class="overflow-hidden">${pic(im, h, 'aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105')}</div>
        <div class="p-7"><p class="text-[13px] font-semibold text-brand-600">${k}</p><h3 class="mt-2 text-[1.25rem]">${h}</h3><p class="mt-2 text-[14px] leading-relaxed text-muted">${p}</p><a href="${href}" class="link mt-4 text-[14px]">${l} ${icon('arrow', 'h-4 w-4')}</a></div>
      </article>`).join('')}
    </div>
  </div>
</section>

${readingBlock(posts.slice(0, 3), 'Latest insights')}
${faqBlock(homeFaqs, { photo: '' })}

<!-- CONTACT: pitch panel + form -->
<section id="enquiry" class="bg-gradient-to-br from-brand-50 via-white to-mist py-20 sm:py-24">
  <div class="container grid gap-6 lg:grid-cols-12">
    <div class="flex flex-col justify-center rounded-[22px] bg-gradient-to-br from-navy-800 to-brand-600 p-5 text-white sm:p-11 lg:col-span-5">
      ${eyebrow('Ready to get started?', true)}
      <h2 class="h2 !text-white">Make space for the work that moves you forward.</h2>
      <p class="mt-5 text-[16px] leading-[1.8] text-navy-100">Tell us where your team needs support. We’ll come back with a practical service approach around your goals, processes and workload.</p>
      <a href="mailto:${site.email}" class="mt-8 inline-flex max-w-full items-center gap-2.5 rounded-full bg-white px-4 py-3.5 text-[13px] [overflow-wrap:anywhere] sm:gap-3 sm:px-6 sm:text-[14px] font-semibold text-navy-900 transition hover:bg-brand-50">${icon('mail', 'h-4 w-4 text-brand-600')} ${site.email}</a>
      <dl class="mt-10 space-y-4 border-t border-white/25 pt-7">${[['Response time', 'Within one business day', 'clock'], ['First conversation', 'Free and without obligation', 'handshake'], ['Confidentiality', 'Respected from the first email', 'lock']].map(([t, d, ic]) => `<div class="flex items-center gap-4">${badge(ic, { dark: true, size: 'sm' })}<div><dt class="text-[13px] text-navy-100">${t}</dt><dd class="font-semibold">${d}</dd></div></div>`).join('')}</dl>
    </div>
    <div class="form-card lg:col-span-7">
      <div class="mb-5"><h3 class="text-[1.4rem]">Tell us about your requirements</h3><p class="mt-1 text-[14px] text-muted">Share a few details to start the conversation.</p></div>
      ${enquiryForm({ source: 'home' })}
    </div>
  </div>
</section>`;
  return { path, html: layout({ path, title, description, schema: [webPage(path, title, description), faqSchema(homeFaqs)] }, body) };
}

// ═══════════════════════════ ABOUT ═══════════════════════════
export function about() {
  const path = '/about/';
  const title = 'About AXION Remote Services | Since 2021';
  const description = 'Established in India in 2021 with Canadian business associates, AXION provides international businesses with dependable, cost-effective remote support.';
  const crumbs = [['Home', '/'], ['About Us', path]];
  const body = `
${pageHero({ eyebrow: 'About us', h1: 'Dependable remote support for international businesses', lead: 'Delivering reliable, efficient and scalable remote solutions to businesses worldwide.', crumbs, image: 'about-collaboration', imageAlt: 'A modern office building interior with glass and steel' })}
<section class="section">
  <div class="container grid gap-12 lg:grid-cols-[1.15fr_.85fr]">
    <div class="prose-axion max-w-none">
      <span class="eyebrow">Who we are</span>
      <h2 class="h2 !mt-0">About AXION Remote Services</h2>
      <p class="!mt-5">AXION Remote Services is a professional remote business support and outsourcing service provider, delivering a wide range of administrative, technical, engineering, and business process solutions to multinational companies across various industries.</p>
      <p>Established in India in 2021 in collaboration with Canadian business associates, AXION Remote Services was founded with a vision to provide international businesses with dependable, cost-effective, and high-quality remote operational support.</p>
      <p>Building on extensive international industry experience and a strong understanding of global business requirements, we support organisations by managing essential business functions remotely, enabling them to improve operational efficiency, optimise costs, and focus on their core business activities.</p>
      <p>Oil &amp; gas is our priority sector: we support operators, oilfield service companies and EPC contractors with drafting, documentation, field data and accounting. <a href="/industries/oil-and-gas/">See our oil &amp; gas support</a>.</p>
      <p>Our clients and target industries include oilfield and energy companies, banking institutions, insolvency firms, insurance companies, engineering organisations, and other multinational businesses.</p>
    </div>
    <div class="space-y-5">
      <div class="overflow-hidden rounded-2xl">${pic('about-collaboration', 'A modern office building interior', 'aspect-[16/10] w-full object-cover')}</div>
      <div class="rounded-2xl bg-navy-950 p-8 sm:p-10"><h2 class="text-2xl !text-white">Our vision</h2><p class="mt-4 font-display text-xl leading-snug text-navy-100">To become a trusted international remote services partner, supporting businesses worldwide through professional expertise, technology-driven solutions, and reliable operational support.</p></div>
      <div class="rounded-2xl border border-line p-8 sm:p-10"><h2 class="text-2xl">Our mission</h2><p class="mt-4 font-display text-xl leading-snug text-navy-700">To help organisations operate more efficiently by delivering high-quality, flexible, and cost-effective remote business services while building long-term relationships based on trust, performance, and professionalism.</p></div>
    </div>
  </div>
  <div class="container mt-16 lg:mt-24">${photoBand([['hero-team', 'A modern open-plan office'], ['cad-drafting', 'CAD drafting for an engineering client'], ['accounting', 'Bookkeeping and accounts support'], ['medical-coding', 'Medical coding and healthcare administration']])}</div>
</section>
<section class="section bg-soft-wash">
  <div class="container">
    ${sectionHead('Our approach', 'Every business has unique operational requirements', 'We work closely with our clients to understand their processes, identify suitable outsourcing opportunities, and develop customised remote support solutions — whether you need an individual remote professional, a dedicated team, or ongoing back-office support.')}
    ${processSteps()}
  </div>
</section>
<section class="section">
  <div class="container">
    ${sectionHead('Why choose us', 'What sets AXION apart')}
    <div class="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">${whyChoose.map(([t, d, i]) => `<div class="group border-t-2 border-navy-900 pt-6">${badge(i)}<h3 class="mt-5 text-2xl">${t}</h3><p class="mt-2 text-[15px] leading-relaxed text-muted">${d}</p></div>`).join('')}</div>
  </div>
</section>
${ctaBand()}`;
  return { path, html: layout({ path, title, description, schema: [webPage(path, title, description, 'AboutPage'), breadcrumbSchema(crumbs)] }, body) };
}

// ═══════════════════════════ SERVICES INDEX ═══════════════════════════
export function servicesIndex() {
  const path = '/services/';
  const title = 'Remote Outsourcing Services | AXION Remote Services';
  const description = 'CAD drafting, data entry & back-office, bookkeeping, medical coding, BPO and virtual admin support for international businesses. Explore AXION services.';
  const crumbs = [['Home', '/'], ['Services', path]];
  const body = `
${pageHero({ eyebrow: 'Our services', h1: 'Remote services for every core business function', lead: 'A comprehensive range of remote services designed to meet the diverse operational requirements of businesses across industries.', crumbs, image: 'data-analyst', imageAlt: 'A laptop showing a data dashboard on a desk' })}
<section class="section">
  <div class="container">${sectionHead('What we offer', 'Choose the support your team needs')}<div class="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">${services.map(serviceCard).join('')}</div></div>
</section>
<section class="section bg-soft-wash">
  <div class="container space-y-6">
    ${services.map((s, i) => `<article class="card grid gap-8 p-6 sm:p-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
      <div class="overflow-hidden rounded-2xl ${i % 2 ? 'lg:order-2' : ''}">${img(s.img, s.imgAlt, 'aspect-[3/2] w-full object-cover')}</div>
      <div>${badge(s.icon, { size: 'lg' })}<h2 class="no-bar mt-5 text-2xl sm:text-3xl"><a href="/services/${s.slug}/" class="hover:text-brand-600">${s.name}</a></h2><p class="mt-3 leading-relaxed text-muted">${s.intro.split('. ')[0]}.</p>
      <ul class="mt-5 grid gap-2.5 sm:grid-cols-2">${s.items.map(([n]) => check(n, '!text-sm')).join('')}</ul>
      <a href="/services/${s.slug}/" class="btn-primary mt-6">Learn more ${icon('arrow', 'h-4 w-4')}</a></div>
    </article>`).join('')}
  </div>
</section>
${contactSection({ source: 'services_index' })}`;
  const itemList = { '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/services/${s.slug}/`), name: s.name })) };
  return { path, html: layout({ path, title, description, schema: [webPage(path, title, description, 'CollectionPage'), itemList, breadcrumbSchema(crumbs)] }, body) };
}

// ═══════════════════════════ SERVICE DETAIL ═══════════════════════════
const SECOND_IMG = { 'cad-drafting': 'engineering-designs', 'data-analyst': 'operations-team', accounting: 'industry-finance', 'medical-coding': 'healthcare-documentation', 'bpo-support': 'office-collab', 'operations-team': 'about-collaboration' };
// Oil & gas callout for the services that feed into the oil & gas offer.
function ogFor(slug) {
  const area = oilGas.areas.find((a) => a[3] === slug);
  if (!area) return '';
  return `<a href="${oilGas.path}" class="group block overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-soft">
        ${pic('oil-gas-refinery', 'Refinery storage tanks and process units', 'aspect-[16/9] w-full object-cover')}
        <div class="p-7"><span class="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-600">Priority sector · Oil &amp; Gas</span><h2 class="no-bar mt-2 text-xl">${area[1]} for oil &amp; gas</h2><p class="mt-2 text-sm leading-relaxed text-muted">${area[2]}</p><span class="link mt-4 inline-flex items-center gap-1.5 text-sm">Explore oil &amp; gas support ${icon('arrow', 'h-4 w-4')}</span></div>
      </a>`;
}

const CAP_ICONS = {
  drafting: ['drafting', 'layers', 'building', 'clipboard'], database: ['database', 'clipboard', 'layers', 'eye'],
  calculator: ['calculator', 'bank', 'trending', 'clipboard'], medical: ['medical', 'clipboard', 'shield', 'pulse'],
  layers: ['users', 'layers', 'clipboard', 'sliders'], briefcase: ['briefcase', 'mail', 'clock', 'clipboard'],
};
export function servicePage(s) {
  const path = `/services/${s.slug}/`;
  const crumbs = [['Home', '/'], ['Services', '/services/'], [s.short, path]];
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const body = `
${pageHero({ eyebrow: 'Our services', h1: s.name, lead: s.summary, crumbs, image: s.img, imageAlt: s.imgAlt, cta: ['#enquiry', 'Get a free proposal'] })}
<section class="section">
  <div class="container grid gap-12 lg:grid-cols-[1.25fr_.75fr]">
    <div>
      <span class="eyebrow">Overview</span>
      <h2 class="h2">${s.name} for international businesses</h2>
      <p class="lead mt-5">${s.intro}</p>
      <div class="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
        <div class="col-span-2 overflow-hidden rounded-2xl">${pic(SECOND_IMG[s.img], `${s.short} work in progress at AXION`, 'aspect-[4/3] h-full w-full object-cover')}</div>
        <div class="overflow-hidden rounded-2xl">${pic(s.img, s.imgAlt, 'aspect-[2/3] h-full w-full object-cover sm:aspect-auto')}</div>
      </div>
      <h3 class="mt-14 text-2xl sm:text-3xl">Our capabilities</h3>
      <div class="mt-6 grid gap-4 sm:grid-cols-2">${s.items.map(([n, d], i) => { const ic = CAP_ICONS[s.icon]?.[i % 4] || ['layers', 'clipboard', 'target', 'shield'][i % 4]; return `<div class="group spot cap-card relative flex gap-4 overflow-hidden rounded-xl border border-brand-100 tint-card p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft"><span aria-hidden="true" class="pointer-events-none absolute -bottom-5 -right-5 text-brand-500/10 transition duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-brand-500/20">${icon(ic, 'h-24 w-24')}</span>${badge(ic, { size: 'sm' })}<div class="relative"><h4 class="font-display text-[17px] font-bold text-navy-900">${n}</h4><p class="mt-1.5 text-sm leading-relaxed text-muted">${d}</p></div></div>`; }).join('')}</div>
      <h3 class="mt-14 text-2xl sm:text-3xl">Why businesses choose AXION</h3>
      <div class="mt-6 grid gap-4 sm:grid-cols-3">${s.benefits.map(([t, d], i) => `<div class="group rounded-2xl bg-mist p-6">${badge(['trending', 'target', 'shield'][i % 3], { size: 'sm' })}<h4 class="mt-4 font-display text-lg font-medium text-navy-900">${t}</h4><p class="mt-1 text-sm leading-relaxed text-muted">${d}</p></div>`).join('')}</div>
    </div>
    <aside class="space-y-6 lg:sticky lg:top-28 lg:self-start">
      <div class="overflow-hidden rounded-2xl bg-navy-950 text-white">
        ${pic('hero-team', 'A modern open-plan office', 'aspect-[16/10] w-full object-cover')}
        <div class="p-7">
        <h2 class="text-xl font-semibold !text-white">Who we support</h2>
        <ul class="mt-4 space-y-3">${s.who.map((w) => `<li class="flex items-start gap-3 text-[15px] text-navy-100/90"><span class="mt-0.5 text-brand-200">${icon('check', 'h-5 w-5')}</span>${w}</li>`).join('')}</ul>
      </div></div>
      ${ogFor(s.slug)}
      <div class="rounded-2xl border border-line p-7">
        <h2 class="text-xl font-semibold">Other services</h2>
        <ul class="mt-2">${services.filter((x) => x.slug !== s.slug).map((x) => `<li><a href="/services/${x.slug}/" class="flex items-center justify-between border-b border-line py-3 text-[15px] font-medium text-navy-900 hover:text-brand-600">${x.short} ${icon('arrow', 'h-4 w-4')}</a></li>`).join('')}</ul>
      </div>
      <div class="rounded-2xl bg-gradient-to-br from-navy-900 to-brand-700 p-7 text-white"><h2 class="text-xl !text-white">Need ${s.short.toLowerCase()} support?</h2><p class="mt-2 text-sm text-navy-100">Tell us about the work and we’ll propose a support arrangement within one business day.</p><a href="#enquiry" data-track="service_sidebar_cta" class="btn-accent mt-5 w-full !rounded-md">Get a free proposal ${icon('arrow', 'h-4 w-4')}</a></div>
    </aside>
  </div>
</section>
<section class="section bg-soft-wash">
  <div class="container">${sectionHead('How it works', `Getting started with ${s.short.toLowerCase()} support`)}${processSteps()}</div>
</section>
<section class="py-14">
  <div class="container">
    <h2 class="text-center text-2xl">${s.short} services for clients in</h2>
    <div class="mt-6 flex flex-wrap justify-center gap-2">${countries.map((c) => `<a href="/outsourcing/${c.slug}/" class="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy-900 transition hover:border-brand-400 hover:text-brand-600">${cityImg(c.slug, 'h-8 w-8 rounded-full object-cover')}${c.name}</a>`).join('')}</div>
  </div>
</section>
${readingBlock(relatedPosts(path))}
${faqBlock(s.faqs, { title: `${s.short}: frequently asked questions` })}
<section class="section">
  <div class="container">${sectionHead('Related services', 'You may also need')}<div class="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">${related.map(serviceCard).join('')}</div></div>
</section>
${contactSection({ source: `service_${s.slug}`, service: s.name, title: `Talk to us about ${s.short.toLowerCase()} support.` })}`;
  return { path, html: layout({ path, title: s.title, description: s.description, schema: [webPage(path, s.title, s.description), serviceSchema(s), breadcrumbSchema(crumbs), faqSchema(s.faqs)] }, body) };
}

// ═══════════════════════════ INDUSTRIES ═══════════════════════════
export function industriesPage() {
  const path = '/industries/';
  const title = 'Industries We Serve | AXION Remote Services';
  const description = 'Remote support for oil & gas, banking, insolvency, insurance, engineering, construction, healthcare and corporate services businesses worldwide.';
  const crumbs = [['Home', '/'], ['Industries', path]];
  const features = [
    ['oil-gas-refinery', 'Oil & Gas and Energy', 'Our priority sector: drafting, engineering documentation, field data, contract accounting and back-office support for operators and oilfield service companies.', 'oil-gas'],
    ['industry-banking', 'Banking & Financial Services', 'Reconciliations, financial data processing and accounting support for banks and financial institutions.', 'accounting-bookkeeping-services'],
    ['industry-insolvency', 'Insolvency & Restructuring', 'Case administration, document handling and financial data support for insolvency and restructuring firms.', 'business-process-outsourcing'],
    ['industry-engineering', 'Engineering & Construction', 'CAD drafting, as-built drawings and engineering documentation to keep project teams organised.', 'cad-drafting-engineering-services'],
    ['medical-coding', 'Healthcare & Medical Services', 'Medical coding and healthcare admin support with confidentiality at the centre.', 'medical-coding-services'],
    ['industry-professional', 'Professional & Corporate Services', 'Flexible administrative, bookkeeping and BPO support for corporate and professional teams.', 'remote-administrative-services'],
  ];
  const body = `
${pageHero({ eyebrow: 'Industries', h1: 'Industry-aware remote support', lead: 'AXION Remote Services aims to support businesses across multiple industries — shaping our support around the way your organisation works.', crumbs, image: 'industry-engineering', imageAlt: 'Tower cranes over a building under construction' })}
<section class="section">
  <div class="container">
    <div class="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">${features.map(([im, t, d, slug], fi) => { const ic = ['droplet', 'bank', 'scale', 'drafting', 'pulse', 'briefcase'][fi]; const og = slug === 'oil-gas'; return `<article class="group ${og ? 'sm:col-span-2 lg:col-span-1' : ''}"><div class="relative"><div class="overflow-hidden rounded-2xl ${og ? 'ring-2 ring-brand-500 ring-offset-4' : ''}">${img(im, t + ' – AXION Remote Services', 'aspect-[3/2] w-full object-cover')}</div>${og ? '<span class="absolute left-4 top-4 rounded-full bg-brand-500 px-3 py-1 text-[12px] font-semibold text-white">Priority sector</span>' : ''}${badge(ic, { size: 'lg', cls: '!absolute -bottom-7 left-6 !bg-white !bg-none' })}</div><div class="pt-12"><h2 class="no-bar text-2xl">${t}</h2><p class="mt-2 text-[15px] leading-relaxed text-muted">${d}</p><a href="${og ? oilGas.path : `/services/${slug}/`}" class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">${og ? 'Explore oil &amp; gas support' : 'Related service'} ${icon('arrow', 'h-4 w-4')}</a></div></article>`; }).join('')}</div>
  </div>
</section>
<section class="section bg-navy-950">
  <div class="container">${sectionHead('All industries', 'Sectors we support', 'Our clients and target industries include oilfield and energy companies, banking institutions, insolvency firms, insurance companies, engineering organisations, and other multinational businesses.', { light: true })}${industryGrid()}</div>
</section>
${ctaBand('Don’t see your industry listed?', 'Our flexible remote support model adapts to most professional and corporate environments. Let’s talk about your requirements.')}`;
  return { path, html: layout({ path, title, description, schema: [webPage(path, title, description, 'CollectionPage'), breadcrumbSchema(crumbs)] }, body) };
}

// ═══════════════════════════ OIL & GAS (priority industry) ═══════════════════════════
export function oilGasPage() {
  const o = oilGas;
  const path = o.path;
  const crumbs = [['Home', '/'], ['Industries', '/industries/'], ['Oil & Gas', path]];
  const svc = {
    '@type': 'Service', '@id': abs(path + '#service'), name: 'Oil & Gas Outsourcing Services', serviceType: 'Remote business support for the oil and gas industry',
    description: o.description, url: abs(path), provider: { '@id': orgId }, image: abs('/assets/img/oil-gas-hero.webp'), areaServed: countries.flatMap((c) => c.areaServed),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Oil & Gas support', itemListElement: o.areas.map(([, n]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n.replace(/&amp;/g, '&') } })) },
  };
  const body = `
${pageHero({ eyebrow: 'Priority sector · Oil &amp; Gas', h1: o.h1, lead: o.lead, crumbs, image: 'oil-gas-hero', imageAlt: 'A semi-submersible drilling rig offshore' })}
<section class="section">
  <div class="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
    <div>
      <span class="eyebrow">Overview</span>
      <h2 class="h2">More capacity for the paperwork behind every well, pipeline and project</h2>
      <p class="lead mt-5">${o.intro}</p>
      <ul class="mt-8 space-y-3">${o.who.map((w) => check(w)).join('')}</ul>
    </div>
    <div class="grid grid-cols-2 gap-3 sm:gap-5">
      <div class="col-span-2 overflow-hidden rounded-2xl">${pic('oil-gas-refinery', 'Refinery storage tanks and process units at golden hour', 'aspect-[16/9] w-full object-cover')}</div>
      <div class="overflow-hidden rounded-2xl">${pic('oil-gas-engineer', 'An oil pump jack working in an oilfield', 'aspect-[4/3] w-full object-cover')}</div>
      <div class="overflow-hidden rounded-2xl">${pic('oil-gas-pipeline', 'A pipeline running through a mountain valley', 'aspect-[4/3] w-full object-cover')}</div>
    </div>
  </div>
</section>
<section class="section bg-soft-wash">
  <div class="container">
    ${sectionHead('What we handle', 'Oil &amp; gas support services', 'Remote support across engineering, data, finance and administration, shaped around your standards and systems.')}
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${o.areas.map(([ic, t, d, slug]) => `<article class="group flex flex-col rounded-2xl border border-line bg-white p-7 transition hover:-translate-y-1 hover:border-brand-400/60 hover:shadow-soft">${badge(ic)}<h3 class="mt-5 text-xl">${t}</h3><p class="mt-2 flex-1 text-[15px] leading-relaxed text-muted">${d}</p><a href="/services/${slug}/" class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">Related service ${icon('arrow', 'h-4 w-4')}</a></article>`).join('')}</div>
  </div>
</section>
<section class="section relative isolate overflow-hidden bg-navy-950 text-white">
  ${pic('industry-energy', '', 'absolute inset-0 -z-20 h-full w-full object-cover opacity-30')}
  <div class="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950 via-navy-950/90 to-navy-900/70" aria-hidden="true"></div>
  <div class="container">
    ${sectionHead('Why AXION', 'Why oil &amp; gas teams work with us', '', { light: true })}
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${o.why.map(([ic, t, d]) => `<div class="rounded-2xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur">${badge(ic, { dark: true, size: 'sm' })}<h3 class="mt-5 text-lg !text-white">${t}</h3><p class="mt-2 text-[14px] leading-relaxed text-navy-200">${d}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section">
  <div class="container">${sectionHead('How it works', 'Getting started with oil &amp; gas support')}${processSteps()}</div>
</section>
${readingBlock(relatedPosts(path), 'Oil &amp; gas guides')}
${faqBlock(o.faqs, { title: 'Oil &amp; gas support: frequently asked questions', photo: 'oil-gas-engineer' })}
${contactSection({ source: 'industry_oil_gas', service: 'Oil & Gas support', title: 'Tell us about your oil &amp; gas workload.', photo: 'oil-gas-offshore' })}`;
  return { path, html: layout({ path, title: o.title, description: o.description, ogImage: '/assets/img/oil-gas-og.jpg', schema: [webPage(path, o.title, o.description), svc, breadcrumbSchema(crumbs), faqSchema(o.faqs)] }, body) };
}

// ═══════════════════════════ BLOG ═══════════════════════════
const fmtDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const readMins = (html) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 220));
const postMeta = (p, light = false) => `<p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] ${light ? 'text-navy-100' : 'text-muted'}"><span class="rounded-full ${light ? 'bg-white/15 text-white' : 'bg-brand-50 text-brand-600'} px-3 py-1 font-semibold">${p.category}</span><time datetime="${p.date}">${fmtDate(p.date)}</time><span aria-hidden="true">·</span><span>${readMins(p.body)} min read</span></p>`;
const postCard = (p, { big = false } = {}) => `<article class="group relative flex flex-col overflow-hidden rounded-[20px] border border-line bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-soft ${big ? 'sm:col-span-2 lg:grid lg:grid-cols-2' : ''}">
  <div class="overflow-hidden">${pic(p.image, p.imageAlt, `w-full object-cover transition duration-500 group-hover:scale-105 ${big ? 'aspect-[16/10] lg:h-full lg:aspect-auto' : 'aspect-[16/10]'}`)}</div>
  <div class="flex flex-1 flex-col p-6 ${big ? 'lg:justify-center lg:p-12' : 'sm:p-7'}">
    ${postMeta(p)}
    <h2 class="no-bar mt-4 ${big ? 'text-2xl sm:text-[2rem] sm:leading-tight' : 'text-xl'}"><a href="/blog/${p.slug}/" class="after:absolute after:inset-0 group-hover:text-brand-600">${p.title}</a></h2>
    <p class="mt-3 flex-1 text-[15px] leading-relaxed text-muted">${p.excerpt}</p>
    <span class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">Read article ${icon('arrow', 'h-4 w-4')}</span>
  </div>
</article>`;

export function blogIndex() {
  const path = '/blog/';
  const title = 'Outsourcing Guides & Insights | AXION Remote Services';
  const description = 'Practical guides on outsourcing drafting, bookkeeping, back-office and oil & gas support from the AXION Remote Services team.';
  const crumbs = [['Home', '/'], ['Blog', path]];
  const body = `
${pageHero({ eyebrow: 'Insights', h1: 'The AXION blog', lead: 'Practical guides on outsourcing, remote teams and running leaner operations, from drafting and document control to bookkeeping and back-office support.', crumbs, image: 'office-collab', imageAlt: 'A bright, modern workspace with desks and plants', ctas: false })}
<section class="section bg-soft-wash">
  <div class="container grid gap-7 sm:grid-cols-2">${posts.map((p, i) => postCard(p, { big: i === 0 })).join('')}</div>
</section>
${ctaBand('Have a workload you’d like to hand over?', 'Tell us about the tasks taking up your team’s time and we’ll suggest a practical place to start.')}`;
  const schema = [webPage(path, title, description, 'CollectionPage'), breadcrumbSchema(crumbs),
    { '@type': 'Blog', '@id': abs(path + '#blog'), url: abs(path), name: 'AXION Remote Services Blog', publisher: { '@id': orgId }, blogPost: posts.map((p) => ({ '@id': abs(`/blog/${p.slug}/#article`) })) }];
  return { path, html: layout({ path, title, description, schema }, body) };
}

export function blogPost(p) {
  const path = `/blog/${p.slug}/`;
  const crumbs = [['Home', '/'], ['Blog', '/blog/'], [p.seoTitle || p.title, path]];
  const others = posts.filter((x) => x.slug !== p.slug);
  const body = `
<section class="relative isolate overflow-hidden bg-navy-950 text-white">
  <div class="absolute inset-0 -z-20">${pic(p.image, '', 'h-full w-full object-cover', { eager: true })}</div>
  <div class="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/55" aria-hidden="true"></div>
  <div class="container py-16 sm:py-20 lg:py-24">
    <div class="max-w-3xl">
      <div class="animate-rise">${breadcrumbs(crumbs, { light: true })}</div>
      <div class="animate-rise mt-2 [animation-delay:80ms]">${postMeta(p, true)}</div>
      <h1 class="animate-rise mt-5 text-[2rem] leading-[1.12] !text-white [animation-delay:160ms] sm:text-[2.6rem] lg:text-[3rem]">${p.title}</h1>
      <p class="animate-rise mt-5 max-w-2xl text-lg leading-relaxed text-navy-100 [animation-delay:240ms]">${p.excerpt}</p>
      <p class="animate-rise mt-7 flex items-center gap-3 text-[14px] text-navy-100 [animation-delay:320ms]"><img src="/favicon.svg" alt="" width="36" height="36" class="h-9 w-9 rounded-full bg-white p-1.5"><span>By the <strong class="text-white">AXION Remote Services</strong> team</span></p>
    </div>
  </div>
</section>
<section class="section">
  <div class="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
    <article class="min-w-0">
      <div class="overflow-hidden rounded-2xl">${pic(p.image, p.imageAlt, 'aspect-[16/9] w-full object-cover')}</div>
      <div class="prose-axion mt-10 max-w-3xl text-[17px]">${p.body}</div>
      <div class="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <a href="/blog/" class="inline-flex items-center gap-2 text-sm font-semibold text-brand-600"><span class="rotate-180">${icon('arrow', 'h-4 w-4')}</span> All articles</a>
        <a href="/contact/" data-track="blog_bottom_cta" class="btn-primary">Book a consultation</a>
      </div>
    </article>
    <aside class="space-y-6 lg:sticky lg:top-28 lg:self-start">
      <div class="overflow-hidden rounded-2xl bg-navy-950 p-7 text-white">
        <p class="text-[13px] font-semibold text-brand-200">Related service</p>
        <h2 class="mt-2 text-xl !text-white">${p.related.label}</h2>
        <p class="mt-2 text-sm leading-relaxed text-navy-200">See how AXION can take this work off your team’s plate.</p>
        <a href="${p.related.href}" class="btn-white mt-5 !rounded-full">Learn more ${icon('arrow', 'h-4 w-4')}</a>
      </div>
      <div class="rounded-2xl border border-line p-7">
        <h2 class="text-xl">More articles</h2>
        <ul class="mt-4 space-y-5">${others.map((o) => `<li><a href="/blog/${o.slug}/" class="group flex gap-4"><span class="block w-24 shrink-0 overflow-hidden rounded-lg">${pic(o.image, '', 'aspect-[4/3] w-full object-cover')}</span><span><span class="block text-[12px] font-semibold text-brand-600">${o.category}</span><span class="mt-1 block text-[15px] font-semibold leading-snug text-navy-900 group-hover:text-brand-600">${o.title}</span></span></a></li>`).join('')}</ul>
      </div>
      <div class="rounded-2xl bg-mist p-7"><h2 class="text-xl">Talk to us</h2><p class="mt-2 text-sm text-muted">Call <a href="tel:${site.phone.replace(/[^\d+]/g, '')}" class="link">${site.phone}</a> or email <a href="mailto:${site.email}" class="link break-all">${site.email}</a>.</p></div>
    </aside>
  </div>
</section>
${ctaBand()}`;
  const article = {
    '@type': 'BlogPosting', '@id': abs(path + '#article'), mainEntityOfPage: abs(path), headline: p.title, description: p.description,
    image: [abs(`/assets/img/og-${p.image}.jpg`), abs(`/assets/img/${p.image}.webp`)], datePublished: p.date, dateModified: p.updated || p.date, articleSection: p.category,
    wordCount: p.body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
    author: { '@type': 'Organization', name: site.name, url: abs('/') }, publisher: { '@id': orgId }, inLanguage: 'en',
  };
  return { path, html: layout({ path, title: p.seoTitle || p.title, description: p.description, ogType: 'article', ogImage: `/assets/img/og-${p.image}.jpg`, article: { published: p.date, modified: p.updated || p.date, section: p.category }, schema: [webPage(path, p.title, p.description), article, breadcrumbSchema(crumbs)] }, body) };
}

// ═══════════════════════════ DATA SECURITY ═══════════════════════════
export function dataSecurity() {
  const path = '/data-security/';
  const title = 'Data Security & Confidentiality | AXION Remote Services';
  const description = 'How AXION protects client information: confidentiality, data protection, access control, client compliance, secure handling and employee responsibility.';
  const crumbs = [['Home', '/'], ['Data Security', path]];
  const body = `
${pageHero({ eyebrow: 'Trust and security', h1: 'Data Security, Confidentiality &amp; Compliance', lead: 'Our Commitment: Your Information, Our Responsibility.', crumbs, image: 'healthcare-documentation', imageAlt: 'Organised files and records in a filing drawer', ctas: false })}
<section class="section">
  <div class="container max-w-4xl">
    <div class="prose-axion text-lg">
      <p>At AXION Remote Services, we understand that confidentiality, data protection, and information security are essential when providing remote business support to organisations across different industries.</p>
      <p>We recognise the importance of protecting sensitive business information, financial records, customer data, medical records, engineering documents, and other confidential information entrusted to us by our clients.</p>
      <p>We are committed to maintaining a responsible and security-conscious approach to handling client information throughout our service delivery processes. Our approach focuses on:</p>
    </div>
  </div>
  <div class="container mt-14">${photoBand([['healthcare-documentation', 'Confidential healthcare records handled securely'], ['data-analyst', 'Access-controlled data processing'], ['accounting', 'Financial records handled with care']])}</div>
  <div class="container mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${security.map(([t, d, i]) => `<div class="group spot cap-card relative overflow-hidden rounded-2xl border border-brand-100 tint-card p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft"><span aria-hidden="true" class="pointer-events-none absolute -bottom-6 -right-6 text-brand-500/10 transition duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-brand-500/20">${icon(i, 'h-28 w-28')}</span><div class="relative">${badge(i, { size: 'lg' })}<h2 class="no-bar mt-5 text-2xl">${t}</h2><p class="mt-2 text-[15px] leading-relaxed text-muted">${d}</p></div></div>`).join('')}</div>
  <div class="container mt-12 max-w-4xl">
    <p class="text-lg leading-relaxed text-muted">We understand that every client may have different security requirements. Accordingly, we aim to align our operational practices with the applicable requirements and agreed standards of each client engagement.</p>
    <div class="mt-14 grid items-center gap-10 sm:grid-cols-2"><figure class="border-l-2 border-accent-500 pl-8"><blockquote class="font-display text-2xl leading-tight text-navy-900 sm:text-3xl">Your information, our responsibility.</blockquote><figcaption class="mt-3 text-sm text-muted">The AXION commitment to every client</figcaption></figure><div class="overflow-hidden rounded-2xl">${pic('office-collab', 'A bright, modern workspace', 'aspect-[4/3] w-full object-cover')}</div></div>
  </div>
</section>
${contactSection({ source: 'data_security', title: 'Have specific security requirements?', lead: 'Share your information-security policies and we will discuss how our working practices align with your requirements.' })}`;
  return { path, html: layout({ path, title, description, schema: [webPage(path, title, description), breadcrumbSchema(crumbs)] }, body) };
}

// ═══════════════════════════ CONTACT ═══════════════════════════
export function contact() {
  const path = '/contact/';
  const title = 'Contact AXION | Free Outsourcing Consultation';
  const description = 'Contact AXION Remote Services for a free consultation on remote CAD drafting, bookkeeping, data entry, medical coding, BPO and admin support.';
  const crumbs = [['Home', '/'], ['Contact', path]];
  const body = `
${pageHero({ eyebrow: 'Contact', h1: 'Let’s talk about your remote support needs', lead: 'Tell us about your requirements and our team will respond within one business day with next steps.', crumbs, image: 'remote-call', imageAlt: 'Headphones and a laptop on a work desk', ctas: false })}
<section class="section !pt-10">
  <div class="container grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
    <div class="space-y-5">
      <a href="mailto:${site.email}" class="card group flex items-center gap-4 border-brand-100 tint-card p-6 transition hover:border-navy-900/30">${badge('mail')}<span class="min-w-0"><span class="block text-sm font-semibold text-muted">Email us</span><span class="block break-all font-display text-lg font-semibold text-navy-900">${site.email}</span></span></a>
      ${site.phone ? `<a href="tel:${site.phone.replace(/[^\d+]/g, '')}" class="card group flex items-center gap-4 border-brand-100 tint-card p-6 transition hover:border-navy-900/30">${badge('phone')}<span><span class="block text-sm font-semibold text-muted">Call us</span><span class="block font-display text-lg font-semibold text-navy-900">${site.phone}</span></span></a>` : ''}
      ${site.whatsapp ? `<a href="https://wa.me/${site.whatsapp}" rel="noopener" target="_blank" class="card group flex items-center gap-4 border-brand-100 tint-card p-6 transition hover:border-navy-900/30">${badge('whatsapp')}<span><span class="block text-sm font-semibold text-muted">WhatsApp</span><span class="block font-display text-lg font-semibold text-navy-900">Chat with us</span></span></a>` : ''}
      <div class="card group flex items-center gap-4 border-brand-100 tint-card p-6">${badge('pin')}<span><span class="block text-sm font-semibold text-muted">Head office</span><span class="block font-display text-lg font-semibold text-navy-900">${[site.addressLocality, site.addressRegion, site.addressCountry].filter(Boolean).join(', ')}</span><span class="block text-sm text-muted">Serving clients worldwide</span></span></div>
      <div class="card group flex items-center gap-4 border-brand-100 tint-card p-6">${badge('clock')}<span><span class="block text-sm font-semibold text-muted">Working hours</span><span class="block font-display text-lg font-semibold text-navy-900">Aligned to your time zone</span><span class="block text-sm text-muted">Overlap hours arranged per engagement</span></span></div>
    </div>
    <div class="space-y-5">
      <div class="form-card">
        <span class="eyebrow !mb-3">Send us a message</span>
        <h2 class="mb-5 text-2xl sm:text-[1.75rem]">Request a free consultation</h2>
        ${enquiryForm({ source: 'contact_page' })}
      </div>
      <div class="grid grid-cols-3 gap-3">
        <div class="overflow-hidden rounded-2xl">${pic('office-collab', 'A bright, modern workspace', 'aspect-[4/3] h-full w-full object-cover')}</div>
        <div class="overflow-hidden rounded-2xl">${pic('hero-team', 'A modern open-plan office', 'aspect-[4/3] h-full w-full object-cover')}</div>
        <div class="overflow-hidden rounded-2xl">${pic('operations-team', 'Workflow notes on a planning whiteboard', 'aspect-[4/3] h-full w-full object-cover')}</div>
      </div>
    </div>
  </div>
</section>`;
  const contactPage = { ...webPage(path, title, description, 'ContactPage') };
  return { path, html: layout({ path, title, description, schema: [contactPage, breadcrumbSchema(crumbs)] }, body) };
}

// ═══════════════════════════ OUTSOURCING HUB ═══════════════════════════
export function outsourcingHub() {
  const path = '/outsourcing/';
  const title = 'Global Outsourcing Locations | AXION Remote Services';
  const description = 'Remote outsourcing for businesses in the USA, Canada, UK, Australia, New Zealand, Singapore, Germany, the Middle East and Europe.';
  const crumbs = [['Home', '/'], ['Global Locations', path]];
  const body = `
${pageHero({ eyebrow: 'Where we work', h1: 'Remote outsourcing services for businesses worldwide', lead: 'We support international clients across North America, Europe, Asia-Pacific and the Middle East, with working hours aligned to your time zone.', crumbs, image: 'office-collab', imageAlt: 'A bright, modern workspace with desks and plants' })}
<section class="section">
  <div class="container grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">${countries.map((c) => `
    <a href="/outsourcing/${c.slug}/" class="group flex flex-col">
      <div class="overflow-hidden rounded-2xl">${cityImg(c.slug, 'aspect-[3/2] w-full object-cover')}</div>
      <div class="mt-6 flex items-center gap-4">${badge('globe', { size: 'sm' })}<h2 class="no-bar text-2xl group-hover:text-brand-600">Outsourcing for ${c.name}</h2></div>
      <p class="mt-2 flex-1 text-[15px] leading-relaxed text-muted">${c.timezone}</p>
      <span class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">Learn more ${icon('arrow', 'h-4 w-4')}</span>
    </a>`).join('')}</div>
</section>
<section class="pb-20"><div class="container">${photoBand([['remote-call', 'Headphones and a laptop ready for client calls'], ['office-collab', 'A bright, modern workspace'], ['hero-team', 'A modern open-plan office'], ['operations-team', 'Workflow notes on a planning whiteboard']])}</div></section>
${contactSection({ source: 'outsourcing_hub', photo: 'remote-call' })}`;
  return { path, html: layout({ path, title, description, hreflang: countryHreflang(), schema: [webPage(path, title, description, 'CollectionPage'), breadcrumbSchema(crumbs)] }, body) };
}

// ═══════════════════════════ COUNTRY LANDING ═══════════════════════════
const countryFormName = { usa: 'United States', canada: 'Canada', uk: 'United Kingdom', australia: 'Australia', 'new-zealand': 'New Zealand', singapore: 'Singapore', germany: 'Germany', 'middle-east': 'United Arab Emirates', europe: '' };

export function countryPage(c) {
  const path = `/outsourcing/${c.slug}/`;
  const crumbs = [['Home', '/'], ['Global Locations', '/outsourcing/'], [c.name, path]];
  const featured = c.featured.map(svcBySlug);
  const faqs = [
    [`Do you work with businesses in ${c.fullName}?`, `Yes. AXION Remote Services supports businesses in ${c.fullName} with remote CAD drafting, accounting and bookkeeping, data entry, medical coding, BPO and administrative services.`],
    ['How do time zones work?', c.timezone],
    ['How is our data protected?', c.compliance + ' Access to client information is limited to authorised personnel.'],
    ['How do we get started?', 'Send us an enquiry describing the work. We will discuss your processes, identify suitable tasks, and propose a support arrangement — an individual professional, a dedicated team or ongoing back-office support.'],
  ];
  const body = `
${pageHero({ eyebrow: `Outsourcing for ${c.name}`, h1: c.h1, lead: c.intro, crumbs, image: `city-${c.slug}`, imageAlt: CITY[c.slug][0] })}
<section class="bg-navy-950 py-10">
  <div class="container grid gap-6 sm:grid-cols-3">
    ${[['clock', 'Time-zone friendly', 'Overlap hours arranged for ' + c.name + ' clients'], ['shield', 'Confidential by design', 'Aligned with your data-protection requirements'], ['trending', 'Cost-effective', 'Optimise operating costs without compromising quality']].map(([i, t, d]) => `<div class="group flex items-center gap-4">${badge(i, { dark: true })}<span><strong class="block font-display text-lg font-semibold text-white">${t}</strong><span class="text-sm text-navy-100/75">${d}</span></span></div>`).join('')}
  </div>
</section>
<section class="section">
  <div class="container">
    ${sectionHead(`Popular with ${c.name} clients`, `Outsourcing services for businesses in ${c.fullName}`, `The services ${c.name} businesses most often outsource to AXION — plus our full range of remote support.`)}
    <div class="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">${featured.map(serviceCard).join('')}</div>
    <div class="mt-12 flex flex-wrap justify-center gap-2">${services.filter((s) => !c.featured.includes(s.slug)).map((s) => `<a href="/services/${s.slug}/" class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 hover:border-brand-400 hover:text-brand-600">${s.name}</a>`).join('')}</div>
  </div>
</section>
<section class="section bg-soft-wash">
  <div class="container grid gap-12 lg:grid-cols-2">
    <div>
      <span class="eyebrow">Why ${c.name} businesses choose AXION</span>
      <h2 class="h2">A reliable remote partner for ${c.fullName}</h2>
      <ul class="mt-8 space-y-5">
        ${check(`<span><strong class="block text-navy-900">Working hours that suit you</strong><span class="font-normal text-muted">${c.timezone}</span></span>`)}
        ${check(`<span><strong class="block text-navy-900">Respect for your compliance requirements</strong><span class="font-normal text-muted">${c.compliance}</span></span>`)}
        ${check('<span><strong class="block text-navy-900">International business experience</strong><span class="font-normal text-muted">Founded in 2021 in collaboration with Canadian business associates and built for multinational clients.</span></span>')}
        ${check('<span><strong class="block text-navy-900">Flexible, scalable engagement</strong><span class="font-normal text-muted">An individual professional, a dedicated team, or ongoing back-office support.</span></span>')}
      </ul>
    </div>
    <div class="overflow-hidden rounded-2xl border border-line bg-white">
      ${cityImg(c.slug, 'aspect-[16/9] w-full object-cover')}
      <div class="p-8 sm:p-10">
      <h2 class="text-2xl">Key industries we support in ${c.name}</h2>
      <ul class="mt-4">${c.focus.map((f) => `<li class="flex items-center gap-3 border-b border-line py-4 font-medium text-navy-900"><span class="text-brand-500">${icon('check', 'h-5 w-5')}</span>${f}</li>`).join('')}</ul>
      <a href="/industries/" class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">All industries ${icon('arrow', 'h-4 w-4')}</a>
    </div></div>
  </div>
</section>
<section class="section">
  <div class="container">${sectionHead('Our process', 'Getting started is simple')}${processSteps()}</div>
</section>
${faqBlock(faqs, { title: `Outsourcing to AXION from ${c.fullName}` })}
${contactSection({ source: `country_${c.slug}`, country: countryFormName[c.slug], title: `Get remote support for your ${c.name} business.` })}
<section class="pb-16"><div class="container"><h2 class="text-center text-2xl">We also support businesses in</h2><div class="mt-6 flex flex-wrap justify-center gap-2">${countries.filter((x) => x.slug !== c.slug).map((x) => `<a href="/outsourcing/${x.slug}/" class="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy-900 transition hover:border-brand-400 hover:text-brand-600">${cityImg(x.slug, 'h-8 w-8 rounded-full object-cover')}${x.name}</a>`).join('')}</div></div></section>`;
  const svc = { '@type': 'Service', '@id': abs(path) + '#service', name: `Remote outsourcing services – ${c.name}`, description: c.description, provider: { '@id': orgId }, areaServed: c.areaServed, url: abs(path), serviceType: 'Business process outsourcing',
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Services', itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}/`) } })) } };
  return { path, html: layout({ path, title: c.title, description: c.description, hreflang: countryHreflang(), schema: [webPage(path, c.title, c.description), svc, breadcrumbSchema(crumbs), faqSchema(faqs)] }, body) };
}

// ═══════════════════════════ UTILITY PAGES ═══════════════════════════
export function thankYou() {
  const path = '/thank-you/';
  const body = `
<section class="bg-mist">
  <div class="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
    <span class="grid h-16 w-16 place-items-center rounded-full border border-line text-brand-600">${icon('check', 'h-10 w-10')}</span>
    <h1 class="mt-8 text-3xl sm:text-4xl">Thank you — we’ve received your enquiry</h1>
    <p class="lead mx-auto mt-5 max-w-xl">A member of the AXION team will review your requirements and reply within one business day. If it’s urgent, email us at <a class="font-semibold text-brand-600 underline" href="mailto:${site.email}">${site.email}</a>.</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3"><a href="/services/" class="btn-primary">Explore Services</a><a href="/" class="btn-light">Back to Home</a></div>
  </div>
  <div class="container pb-20">${photoBand([['office-collab', 'A bright, modern workspace'], ['hero-team', 'A modern open-plan office'], ['remote-call', 'Headphones and a laptop on a desk']])}</div>
</section>
<script>try{if(sessionStorage.getItem('axion_lead')){sessionStorage.removeItem('axion_lead');window.gtag&&gtag('event','enquiry_thank_you_view');}}catch(e){}</script>`;
  return { path, html: layout({ path, title: 'Thank You', description: 'Thank you for contacting AXION Remote Services.', noindex: true }, body) };
}

export function privacy() {
  const path = '/privacy-policy/';
  const title = 'Privacy Policy';
  const description = 'How AXION Remote Services collects, uses and protects personal information submitted through this website.';
  const crumbs = [['Home', '/'], ['Privacy Policy', path]];
  const body = `
${pageHero({ h1: 'Privacy Policy', image: 'healthcare-documentation', imageAlt: 'Confidential information handled with care', lead: `Last updated: ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`, crumbs, ctas: false })}
<section class="section"><div class="container max-w-3xl prose-axion">
<p><strong>TODO (client): have this policy reviewed by your legal advisor before launch.</strong></p>
<h2>Who we are</h2><p>${site.name} (“AXION”, “we”, “us”) provides remote business support and outsourcing services. Contact: <a href="mailto:${site.email}">${site.email}</a>.</p>
<h2>Information we collect</h2><p>When you submit an enquiry we collect the details you provide — name, business email, company, phone number, country, service of interest and message — together with basic technical information about how you reached our website (landing page, referrer and campaign parameters).</p>
<h2>How we use it</h2><ul><li>To respond to your enquiry and discuss our services.</li><li>To maintain records of business communications.</li><li>To understand and improve the performance of our website.</li></ul><p>We do not sell your personal information.</p>
<h2>Analytics and cookies</h2><p>We use Google Analytics 4 to understand website usage. For visitors in the UK, EU/EEA and Switzerland, analytics cookies are only set after you accept them via our cookie banner. You can change your choice at any time by clearing your browser’s site data.</p>
<h2>Legal basis (UK/EU visitors)</h2><p>We process enquiry data on the basis of our legitimate interest in responding to business enquiries and, where applicable, your consent.</p>
<h2>Retention</h2><p>Enquiry data is kept only as long as necessary to handle your request and maintain business records, after which it is securely deleted.</p>
<h2>Your rights</h2><p>Depending on where you live (for example under the UK/EU GDPR, Canada’s PIPEDA, Australia’s Privacy Act or the California CCPA), you may have rights to access, correct, delete or restrict the use of your personal information. To exercise these rights, email <a href="mailto:${site.email}">${site.email}</a>.</p>
<h2>International transfers</h2><p>Our team is based in India. Information you send us may be processed in India and other countries where our service providers operate, with appropriate safeguards.</p>
<h2>Client data</h2><p>Information we handle while delivering services to clients is governed by the relevant client agreement. See our <a href="/data-security/">Data Security, Confidentiality &amp; Compliance</a> page.</p>
</div></section>`;
  return { path, html: layout({ path, title, description, schema: [breadcrumbSchema(crumbs)] }, body) };
}


const legalPage = (path, title, description, h1, html) => {
  const crumbs = [['Home', '/'], [h1, path]];
  const body = `
${pageHero({ h1, lead: 'Effective date: 2 September 2026', crumbs, ctas: false, image: path.includes('cookie') ? 'data-analyst' : 'about-collaboration', imageAlt: 'A modern workspace' })}
<section class="section"><div class="container max-w-3xl prose-axion">${html}</div></section>`;
  return { path, html: layout({ path, title, description, schema: [breadcrumbSchema(crumbs)] }, body) };
};

export function terms() {
  return legalPage('/terms-and-conditions/', 'Terms & Conditions', 'Terms governing the use of the AXION Remote Services website and services.', 'Terms &amp; Conditions', `
<p>These Terms govern the use of our website and services provided by ${site.name}.</p>
<h2>1. Our Services</h2><p>${site.name} provides:</p><ul>${services.map((s) => `<li>${s.name}</li>`).join('')}</ul><p>The exact scope of work will be outlined in individual agreements.</p>
<h2>2. Client Responsibilities</h2><p>Clients agree to:</p><ul><li>Provide accurate and complete information</li><li>Give timely access to required systems or documents</li><li>Review deliverables promptly</li><li>Pay invoices on time</li></ul><p>We are not responsible for errors caused by incomplete or incorrect information provided by the client.</p>
<h2>3. Payments</h2><ul><li>Fees are defined in service agreements</li><li>Payments must be made within agreed terms</li><li>Late payments may result in paused services</li></ul>
<h2>4. Confidentiality</h2><p>Both parties agree to keep business information confidential. This obligation continues even after services end. See our <a href="/data-security/">Data Security, Confidentiality &amp; Compliance</a> page.</p>
<h2>5. Intellectual Property</h2><ul><li>Clients retain ownership of their original data</li><li>Deliverables become the client’s property after full payment</li><li>AXION retains ownership of internal tools and processes</li></ul>
<h2>6. Limitation of Liability</h2><p>To the extent permitted by law, AXION is not liable for indirect or consequential damages. Total liability will not exceed the amount paid for services during the previous 12 months.</p>
<h2>7. Termination</h2><p>Either party may terminate services according to the agreed contract terms.</p>
<h2>Contact</h2><p>Questions about these Terms: <a href="mailto:${site.email}">${site.email}</a>.</p>`);
}

export function cookies() {
  return legalPage('/cookie-policy/', 'Cookie Policy', 'How AXION Remote Services uses cookies and analytics on this website, and how to manage them.', 'Cookie Policy', `
<p>This policy explains how ${site.name} uses cookies on our website.</p>
<h2>1. What Are Cookies?</h2><p>Cookies are small files stored on your device that help websites function properly.</p>
<h2>2. How We Use Cookies</h2><p>We use cookies to:</p><ul><li>Ensure website functionality</li><li>Improve user experience</li><li>Analyse website traffic (Google Analytics 4)</li></ul><p>We do not use cookies for advertising.</p>
<h2>3. Your Choices</h2><p>Visitors from the UK, EU/EEA and Switzerland are asked for consent before analytics cookies are set. You can also disable cookies through your browser settings — some features of the website may not work properly if cookies are disabled. To reset your choice on this site, clear this site’s data in your browser.</p>
<h2>4. Updates</h2><p>We may update this policy occasionally. The latest version will always be posted on our website. See also our <a href="/privacy-policy/">Privacy Policy</a>.</p>`);
}

export function notFound() {
  const path = '/404.html';
  const body = `
<section class="bg-hero-wash"><div class="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
  <p class="font-display text-7xl font-bold text-brand-200">404</p>
  <h1 class="mt-4 text-3xl font-semibold sm:text-4xl">Page not found</h1>
  <p class="lead mt-4 max-w-lg">The page you’re looking for doesn’t exist or has moved.</p>
  <div class="mt-8 flex flex-wrap justify-center gap-3"><a href="/" class="btn-primary">Go to Home</a><a href="/services/" class="btn-light">Our Services</a><a href="/contact/" class="btn-light">Contact Us</a></div>
</div><div class="container pb-20">${photoBand([['cad-drafting', 'CAD drafting'], ['accounting', 'Accounting and bookkeeping'], ['medical-coding', 'Medical coding'], ['operations-team', 'Remote administration']])}</div></section>`;
  return { path, html: layout({ path: '/404/', title: 'Page Not Found', description: 'Page not found.', noindex: true }, body) };
}
