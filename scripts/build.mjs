// Static site generator: writes every page + SEO files into dist/.
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, services, countries } from './data.mjs';
import { abs, countryHreflang } from './components.mjs';
import * as P from './pages.mjs';
import { posts } from './blog.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');
if (existsSync(out)) rmSync(out, { recursive: true });

const pages = [
  P.home(), P.about(), P.servicesIndex(), ...services.map(P.servicePage), P.industriesPage(), P.oilGasPage(), P.blogIndex(), ...posts.map(P.blogPost), P.dataSecurity(),
  P.contact(), P.outsourcingHub(), ...countries.map(P.countryPage), P.thankYou(), P.privacy(), P.terms(), P.cookies(), P.notFound(),
];

const write = (rel, content) => { const f = join(out, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, content); };
const minify = (html) => html.replace(/\n\s+/g, '\n').replace(/<!--(?!\[)[\s\S]*?-->/g, '');

for (const p of pages) write(p.path.endsWith('.html') ? p.path : join(p.path, 'index.html'), minify(p.html));

// Assets
cpSync(join(root, 'src/assets/img'), join(out, 'assets/img'), { recursive: true });
mkdirSync(join(out, 'assets/js'), { recursive: true });
for (const f of ['main.js', 'alpine.min.js', 'alpine-collapse.min.js']) cpSync(join(root, 'src/js', f), join(out, 'assets/js', f));
cpSync(join(root, 'src/static'), out, { recursive: true }); // favicons, _headers, .well-known/

// ── sitemap.xml (with hreflang annotations for country pages) ──
const today = new Date().toISOString().slice(0, 10);
// Blog URLs carry their real publish/update dates; everything else the build date.
const postDate = (x) => x.updated || x.date;
const lastmod = (path) => { const b = posts.find((x) => path === `/blog/${x.slug}/`); return b ? postDate(b) : path === '/blog/' ? posts.map(postDate).sort().pop() : today; };
const indexable = pages.filter((p) => !['/thank-you/', '/404.html'].includes(p.path));
const priority = (p) => (p === '/' ? '1.0' : p.startsWith('/services/') || p.startsWith('/outsourcing/') ? '0.9' : p.startsWith('/blog/') ? '0.6' : ['/privacy-policy/', '/terms-and-conditions/', '/cookie-policy/'].includes(p) ? '0.3' : '0.7');
const alt = countryHreflang().map((h) => `    <xhtml:link rel="alternate" hreflang="${h.lang}" href="${h.href}"/>`).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${indexable.map((p) => `  <url>
    <loc>${abs(p.path)}</loc>
    <lastmod>${lastmod(p.path)}</lastmod>
    <priority>${priority(p.path)}</priority>
${p.path.startsWith('/outsourcing/') ? alt + '\n' : ''}${(() => { const s = services.find((x) => p.path === `/services/${x.slug}/`); const c = countries.find((x) => p.path === `/outsourcing/${x.slug}/`); const b = posts.find((x) => p.path === `/blog/${x.slug}/`); const im = s ? s.img : c ? `city-${c.slug}` : b ? b.image : ''; return im ? `    <image:image><image:loc>${abs(`/assets/img/${im}.webp`)}</image:loc></image:image>\n` : ''; })()}  </url>`).join('\n')}
</urlset>
`);

// ── RSS feed for the blog ──
const x = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
write('blog/rss.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${x(site.name)} Blog</title>
  <link>${abs('/blog/')}</link>
  <atom:link href="${abs('/blog/rss.xml')}" rel="self" type="application/rss+xml"/>
  <description>Practical guides on outsourcing, remote teams and back-office support.</description>
  <language>en</language>
${posts.map((p) => `  <item>
    <title>${x(p.title)}</title>
    <link>${abs(`/blog/${p.slug}/`)}</link>
    <guid isPermaLink="true">${abs(`/blog/${p.slug}/`)}</guid>
    <pubDate>${new Date(p.date + 'T09:00:00Z').toUTCString()}</pubDate>
    <category>${x(p.category)}</category>
    <description>${x(p.excerpt)}</description>
  </item>`).join('\n')}
</channel>
</rss>
`);

write('robots.txt', `User-agent: *
Allow: /
Disallow: /thank-you/

Sitemap: ${abs('/sitemap.xml')}
`);

write('site.webmanifest', JSON.stringify({
  name: site.name, short_name: site.shortName, start_url: '/', display: 'standalone', background_color: '#ffffff', theme_color: '#011f44',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

console.log(`Built ${pages.length} pages → dist/`);
