/* Shared building blocks: page shell, header, footer, and the Zunera brand pieces
   (banner, tagline, process strip, follow pill, glyphs). Illustrations live in art.js.
   Every page in templates/pages.js is wrapped by layout(). */

const fs = require('fs');
const path = require('path');
const { sparkle } = require('./art');

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* "FROM ORIGIN TO *your* TABLE"  ->  the starred part becomes the Playfair italic accent */
const hl = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');

/* ---------- Glyphs: traced from the carton, inlined once as an SVG sprite ---------- */
const GLYPH_DIR = path.join(__dirname, '..', 'site', 'assets', 'glyphs');
const GLYPHS = ['instagram', 'globe', 'mail', 'phone', 'arrow-down-left', 'chevron', 'diamond'];
const sprite = () => '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + GLYPHS.map((g) => {
  const svg = fs.readFileSync(path.join(GLYPH_DIR, g + '.svg'), 'utf8');
  const vb = svg.match(/viewBox="([^"]+)"/)[1];
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/fill="#[0-9A-Fa-f]+"/g, 'fill="currentColor"');
  return `<symbol id="g-${g}" viewBox="${vb}">${inner}</symbol>`;
}).join('') + '</svg>';
const icon = (name, cls = '') => `<svg class="glyph ${cls}" aria-hidden="true"><use href="#g-${name}"/></svg>`;

/* Arrow in a little disc: the site's "go" mark */
const go = `<span class="go" aria-hidden="true">${icon('chevron')}</span>`;
const ext = '<span class="ext" aria-hidden="true">↗</span>';

/* ---------- Brand pieces ---------- */
const banner = (text, size = 'md') => `<span class="banner banner-${size}" data-banner><span class="banner-text">${esc(text).replace(/&amp;/g, '<em>&amp;</em>')}</span></span>`;
const tagline = (items, cls = '') => `<p class="tagline ${cls}">${items.map((t) => `<span>${esc(t)}</span>`).join(icon('diamond', 'dia'))}</p>`;
const processStrip = (steps, cls = '') => `<ol class="strip ${cls}" aria-label="How it comes together">${steps.map((s, i) => `<li>${i ? icon('chevron', 'chev') : ''}<span>${esc(s.title)}</span></li>`).join('')}</ol>`;
const followPill = (site, tone = '') => `<a class="follow ${tone}" href="${esc(site.social.instagram)}" target="_blank" rel="noopener"><strong>Follow us at</strong>${icon('instagram', 'ig')}<span>${esc(site.social.instagramHandle.replace(/^@/, ''))}</span></a>`;
const ruled = (text, tag = 'h2', cls = '') => `<${tag} class="ruled ${cls}">${icon('arrow-down-left', 'dl')}<span>${hl(text)}</span></${tag}>`;

/* A described slot for a photo that still needs to be shot */
const slot = (title, brief, cls = '') => `<div class="slot ${cls}" role="img" aria-label="Photo slot: ${esc(title)}">
  <svg class="slot-cam" viewBox="0 0 120 120" aria-hidden="true"><path d="M22 44h18l8-12h24l8 12h18v48H22z"/><circle cx="60" cy="66" r="15"/></svg>
  <span class="slot-tag">Photo slot</span><strong>${esc(title)}</strong><span class="slot-brief">${esc(brief)}</span></div>`;

/* ---------- Header and footer ---------- */

function header(site, root, active) {
  const links = site.nav.map((n) =>
    `<a href="${root}${n.href}"${active === n.href ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('');
  return `
<a class="skip" href="#main">Skip to content</a>
<div class="announce">${tagline(site.announcement)}</div>
<header class="site-header" data-header>
  <div class="wrap header-row">
    <a class="brand" href="${root}index.html" aria-label="Zunera home"><img src="${root}assets/brand/zunera-wordmark-carton.svg" alt="Zunera" width="2293" height="515"></a>
    <nav class="nav" aria-label="Main">${links}</nav>
    <div class="header-cta">
      <a class="btn btn-ghost btn-sm hide-sm" href="${root}enquiry.html">Enquire</a>
      <a class="search-btn" href="${root}search.html" aria-label="Search the site" data-search-open><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></a>
      <a class="btn btn-primary btn-sm header-amazon" href="${esc(site.amazonStore)}" target="_blank" rel="noopener">Shop on Amazon ${ext}</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="drawer" data-nav-toggle><span></span><span></span><span class="sr">Menu</span></button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" data-drawer hidden>
  <nav aria-label="Mobile">
    ${site.nav.map((n, i) => `<a href="${root}${n.href}"><em>0${i + 1}</em>${esc(n.label)}</a>`).join('')}
    <a href="${root}enquiry.html"><em>0${site.nav.length + 1}</em>Enquire</a>
    <a href="${esc(site.amazonStore)}" target="_blank" rel="noopener"><em>0${site.nav.length + 2}</em>Shop on Amazon</a>
  </nav>
  ${followPill(site)}
</div>`;
}

function footer(site, products, root) {
  const c = site.contact;
  return `
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-cta">
      <div><p class="footer-big">${hl('GOOD THINGS, WELL *sourced.*')}</p>${flourish('flourish-left')}</div>
      <div class="btn-row">
        <a class="btn btn-saffron btn-lg" href="${esc(site.amazonStore)}" target="_blank" rel="noopener">Shop on Amazon ${ext}</a>
        <a class="btn btn-outline-light btn-lg" href="${root}enquiry.html">Trade enquiry ${go}</a>
      </div>
    </div>
    <div class="footer-top">
      <div class="footer-brand">
        <h2 class="foot-h">Instagram</h2>
        ${followPill(site, 'follow-cream')}
      </div>
      <div>
        <h2 class="foot-h">Shop</h2>
        <ul class="foot-shop">${(site.highlights || []).map((s) => products.find((p) => p.slug === s)).filter(Boolean).map((p) => `<li><a href="${root}products/${p.slug}.html">${esc(p.name)}</a></li>`).join('')}<li class="foot-more"><a href="${root}shop.html">See the full range ${go}</a></li></ul>
      </div>
      <div>
        <h2 class="foot-h">Company</h2>
        <ul>
          <li><a href="${root}about.html">Our story</a></li>
          <li><a href="${root}recipes.html">Recipes</a></li>
          <li><a href="${root}gifting.html">Corporate gifting</a></li>
          <li><a href="${root}trade.html">Trade &amp; bulk</a></li>
          <li><a href="${root}enquiry.html">Enquiry form</a></li>
          <li><a href="${root}contact.html">Contact us</a></li>${site.newsletter && site.newsletter.endpoint ? `
          <li><a href="${root}newsletter.html">Newsletter</a></li>` : ''}
          <li><a href="${esc(site.amazonStore)}" target="_blank" rel="noopener">Amazon store ${ext}</a></li>
        </ul>
      </div>
      <div class="foot-info">
        <h2 class="foot-h">Imported and Distributed by:</h2>
        <p>${c.addressLines.map(esc).join('<br>')}</p>
        <ul class="contacts">
          <li><a href="https://wa.me/${esc(c.whatsapp)}" target="_blank" rel="noopener">${icon('phone')}${esc(c.whatsappDisplay)}</a></li>
          <li><a href="tel:${esc(c.phone2Link)}">${icon('phone')}${esc(c.phone2)}</a></li>
          <li><a href="mailto:${esc(c.email)}">${icon('mail')}${esc(c.email)}</a></li>
          <li><a href="https://${esc(c.website)}" target="_blank" rel="noopener">${icon('globe')}${esc(c.website)}</a></li>
        </ul>
      </div>
    </div>
    <img class="footer-mark" src="${root}assets/brand/zunera-wordmark-cream.svg" alt="Zunera" width="2293" height="515" loading="lazy">
    <div class="footer-base">
      <span>© <span data-year>2026</span> Zunera</span>
      <a href="${root}terms.html">Terms</a>
      <a href="${root}returns.html">Returns &amp; complaints</a>
      <a href="${root}privacy.html">Privacy policy</a>
      <a href="${root}privacy.html#cookies">Cookies</a>
      <a href="${root}data-deletion.html">Data deletion</a>
      ${site.legal.fssai ? `<span>FSSAI No. ${esc(site.legal.fssai)}</span>` : ''}
      ${site.legal.gst ? `<span>GST ${esc(site.legal.gst)}</span>` : ''}
    </div>
  </div>
</footer>`;
}

/* The thin line-and-diamond flourish used as a divider in the Instagram posts */
const flourish = (cls = '') => `<svg class="flourish ${cls}" viewBox="0 0 260 22" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M4 11H96M164 11H256"/><path d="M96 11c6 0 9-6 15-6 4 0 5 3 3 5M164 11c-6 0-9-6-15-6-4 0-5 3-3 5M96 11c6 0 9 6 15 6 4 0 5-3 3-5M164 11c-6 0-9 6-15 6-4 0-5-3-3-5"/></g><path d="M130 3l8 8-8 8-8-8z" fill="currentColor"/><circle cx="117" cy="11" r="1.6" fill="currentColor"/><circle cx="143" cy="11" r="1.6" fill="currentColor"/></svg>`;

/* Search engines show about 155 characters of a description; cut at a word boundary */
const clip = (s, n = 155) => {
  s = String(s || '').replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, n - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '') + '…';
};

function layout({ site, products, root = '', active = '', title, titleFull, description, path = '', image, imageAlt, ogType = 'website', jsonld = [], noindex = false, bodyClass = '', themeColor = '#E5BE7D', content }) {
  const fullTitle = titleFull || (title ? `${title} | Zunera` : 'Zunera | Dates & Dry Fruits in India');
  const desc = clip(description || site.description);
  const url = site.domain + '/' + path;
  const img = site.domain + '/' + (image || 'assets/carton/carton-front.jpg');
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
${site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">` : ''}
<meta name="theme-color" content="${themeColor}">
<meta property="og:site_name" content="Zunera">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${ogType}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:alt" content="${esc(imageAlt || 'Zunera dates and dry fruits')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(img)}">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
<link rel="icon" type="image/svg+xml" href="${root}assets/brand/zunera-mark-olive.svg">
<link rel="apple-touch-icon" href="${root}assets/brand/apple-touch-icon.png">
<link rel="preload" href="${root}assets/fonts/Poppins-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}assets/fonts/Poppins-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}css/styles.css?v=${site.assetVersion || ''}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${bodyClass}">
${sprite()}
${header(site, root, active)}
<main id="main" tabindex="-1">
${content}
</main>
${footer(site, products, root)}
<div class="search-sheet" data-search-sheet data-root="${root}" hidden>
  <div class="search-panel" role="dialog" aria-modal="true" aria-label="Search">
    <form class="search-form" action="${root}search.html" role="search">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
      <input type="search" name="q" placeholder="Search dates, nuts, recipes…" aria-label="Search" autocomplete="off" data-search-input>
      <button type="button" class="search-close" aria-label="Close search" data-search-close>Esc</button>
    </form>
    <div class="search-results" data-search-results aria-live="polite"></div>
  </div>
</div>
<script src="${root}js/main.js?v=${site.assetVersion || ''}" defer></script>
</body>
</html>
`;
}

module.exports = { layout, esc, hl, icon, go, ext, banner, tagline, processStrip, followPill, ruled, slot, sparkle, clip, flourish };
