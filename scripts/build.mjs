// Static site generator: writes every page + SEO files into dist/.
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, services, countries } from './data.mjs';
import { abs, countryHreflang } from './components.mjs';
import * as P from './pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');
if (existsSync(out)) rmSync(out, { recursive: true });

const pages = [
  P.home(), P.about(), P.servicesIndex(), ...services.map(P.servicePage), P.industriesPage(), P.oilGasPage(), P.dataSecurity(),
  P.contact(), P.outsourcingHub(), ...countries.map(P.countryPage), P.thankYou(), P.privacy(), P.terms(), P.cookies(), P.notFound(),
];

const write = (rel, content) => { const f = join(out, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, content); };
const minify = (html) => html.replace(/\n\s+/g, '\n').replace(/<!--(?!\[)[\s\S]*?-->/g, '');

for (const p of pages) write(p.path.endsWith('.html') ? p.path : join(p.path, 'index.html'), minify(p.html));

// Assets
cpSync(join(root, 'src/assets/img'), join(out, 'assets/img'), { recursive: true });
mkdirSync(join(out, 'assets/js'), { recursive: true });
for (const f of ['main.js', 'alpine.min.js', 'alpine-collapse.min.js']) cpSync(join(root, 'src/js', f), join(out, 'assets/js', f));
cpSync(join(root, 'src/static'), out, { recursive: true }); // favicons, .htaccess, _headers, api/, .well-known/

// ── sitemap.xml (with hreflang annotations for country pages) ──
const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !['/thank-you/', '/404.html'].includes(p.path));
const priority = (p) => (p === '/' ? '1.0' : p.startsWith('/services/') || p.startsWith('/outsourcing/') ? '0.9' : ['/privacy-policy/', '/terms-and-conditions/', '/cookie-policy/'].includes(p) ? '0.3' : '0.7');
const alt = countryHreflang().map((h) => `    <xhtml:link rel="alternate" hreflang="${h.lang}" href="${h.href}"/>`).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${indexable.map((p) => `  <url>
    <loc>${abs(p.path)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority(p.path)}</priority>
${p.path.startsWith('/outsourcing/') ? alt + '\n' : ''}${(() => { const s = services.find((x) => p.path === `/services/${x.slug}/`); const c = countries.find((x) => p.path === `/outsourcing/${x.slug}/`); const im = s ? s.img : c ? `city-${c.slug}` : ''; return im ? `    <image:image><image:loc>${abs(`/assets/img/${im}.webp`)}</image:loc></image:image>\n` : ''; })()}  </url>`).join('\n')}
</urlset>
`);

write('robots.txt', `User-agent: *
Allow: /
Disallow: /api/
Disallow: /thank-you/

Sitemap: ${abs('/sitemap.xml')}
`);

write('site.webmanifest', JSON.stringify({
  name: site.name, short_name: site.shortName, start_url: '/', display: 'standalone', background_color: '#ffffff', theme_color: '#011f44',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

console.log(`Built ${pages.length} pages → dist/`);
