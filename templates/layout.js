/* The page shell (head, header, footer) and the small pieces every page shares.
   Every page in templates/pages.js is wrapped by layout(). */

const fs = require('fs');
const path = require('path');

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* "KNOW YOUR *dates.*"  ->  the starred part becomes the Playfair italic accent */
const hl = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');

/* ---------- Glyphs: traced from the carton, inlined once as an SVG sprite ---------- */
const GLYPH_DIR = path.join(__dirname, '..', 'site', 'assets', 'glyphs');
const GLYPHS = ['instagram', 'globe', 'mail', 'phone', 'arrow-down-left', 'chevron', 'diamond'];
const LINE = {
  search: '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  close: '<path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  chat: '<path d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.7-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8.6 8.2c.3-.5.9-.5 1.2 0l.7 1.3c.2.3.1.7-.2 1l-.4.4c.6 1.2 1.5 2.1 2.8 2.7l.5-.5c.2-.3.6-.3.9-.1l1.3.7c.5.3.6.8.2 1.3-.6.8-1.5 1.1-2.5.8-2.5-.8-4.3-2.6-5-5-.2-.7 0-1.3.5-1.8z" fill="currentColor"/>'
};
const sprite = () => '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + GLYPHS.map((g) => {
  const svg = fs.readFileSync(path.join(GLYPH_DIR, g + '.svg'), 'utf8');
  const vb = svg.match(/viewBox="([^"]+)"/)[1];
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/fill="#[0-9A-Fa-f]+"/g, 'fill="currentColor"');
  return `<symbol id="g-${g}" viewBox="${vb}">${inner}</symbol>`;
}).join('') + Object.keys(LINE).map((k) => `<symbol id="g-${k}" viewBox="0 0 24 24">${LINE[k]}</symbol>`).join('') + '</svg>';
const icon = (name, cls = '') => `<svg class="glyph ${cls}" aria-hidden="true"><use href="#g-${name}"/></svg>`;

/* A WhatsApp link with the message already written */
const wa = (site, text) => `https://wa.me/${esc(site.contact.whatsapp)}${text ? '?text=' + encodeURIComponent(text) : ''}`;
const waButton = (site, label, text, cls = '') => `<a class="btn ${cls}" href="${wa(site, text)}" target="_blank" rel="noopener">${icon('chat')}${esc(label)}</a>`;

/* The carton's process line: SOURCE > IMPORT > QUALITY > PACK > SUPPLY */
const processStrip = (steps, cls = '') => `<ol class="strip ${cls}" aria-label="How it comes together">${steps.map((s, i) => `<li>${i ? icon('chevron') : ''}<span>${esc(s.title)}</span></li>`).join('')}</ol>`;

/* ---------- Header and footer ---------- */

const ORDER_TEXT = "Hi Zunera, I'd like to place an order.";

function header(site, root, active) {
  const links = (cls) => site.nav.map((n) => `<a href="${root}${n.href}"${active === n.href ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('');
  return `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="wrap header-row">
    <button class="icon-btn nav-toggle" type="button" aria-expanded="false" aria-controls="drawer" data-nav-toggle><span class="bars" aria-hidden="true"></span><span class="sr">Menu</span></button>
    <a class="brand" href="${root}index.html" aria-label="Zunera home"><img src="${root}assets/brand/zunera-wordmark-olive.svg" alt="Zunera" width="2293" height="515"></a>
    <nav class="nav" aria-label="Main">${links()}</nav>
    <div class="header-end">
      <a class="icon-btn" href="${root}search.html" aria-label="Search the site" data-search-open>${icon('search')}</a>
      ${waButton(site, 'Order', ORDER_TEXT, 'btn-solid btn-sm header-order')}
    </div>
  </div>
  <div class="drawer" id="drawer" data-drawer hidden>
    <nav aria-label="Mobile">${links()}<a href="${root}enquiry.html">Enquiry form</a></nav>
    ${waButton(site, 'Order on WhatsApp', ORDER_TEXT, 'btn-solid')}
    <a class="drawer-ig" href="${esc(site.social.instagram)}" target="_blank" rel="noopener">${icon('instagram')}eatzunera</a>
  </div>
</header>`;
}

function footer(site, products, root) {
  const c = site.contact;
  const list = (cat) => products.filter((p) => p.category === cat);
  const link = (p) => `<li><a href="${root}products/${p.slug}.html">${esc(p.name.replace(/ Dates$/, ''))}</a></li>`;
  return `
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <img src="${root}assets/brand/zunera-wordmark-cream.svg" alt="Zunera" width="2293" height="515" loading="lazy">
        <p>${esc(site.tagline)}</p>
        <a class="follow" href="${esc(site.social.instagram)}" target="_blank" rel="noopener"><strong>Follow us at</strong>${icon('instagram')}<span>${esc(site.social.instagramHandle.replace(/^@/, ''))}</span></a>
      </div>
      <nav class="foot-dates" aria-label="Dates"><h2>Dates</h2><ul class="cols">${list('dates').map(link).join('')}</ul></nav>
      <nav aria-label="Nuts and dried fruit"><h2>Nuts &amp; dried fruit</h2><ul>${list('nuts').concat(list('dried-fruit')).map(link).join('')}</ul></nav>
      <nav aria-label="Zunera"><h2>Zunera</h2><ul>${site.nav.map((n) => `<li><a href="${root}${n.href}">${esc(n.label)}</a></li>`).join('')}<li><a href="${root}enquiry.html">Enquiry form</a></li></ul></nav>
    </div>
    <div class="foot-info">
      <p><strong>Imported and Distributed by:</strong><br>${c.addressLines.map(esc).join(', ')}</p>
      <ul class="contacts">
        <li><a href="${wa(site)}" target="_blank" rel="noopener">${icon('phone')}${esc(c.whatsappDisplay)}</a></li>
        <li><a href="tel:${esc(c.phone2Link)}">${icon('phone')}${esc(c.phone2)}</a></li>
        <li><a href="mailto:${esc(c.email)}">${icon('mail')}${esc(c.email)}</a></li>
        <li><a href="https://${esc(c.website)}" target="_blank" rel="noopener">${icon('globe')}${esc(c.website)}</a></li>
      </ul>
    </div>
    <div class="foot-base">
      <span>© <span data-year>2026</span> Zunera</span>
      <span>FSSAI No. ${esc(site.legal.fssai)}</span>
      <span>GST ${esc(site.legal.gst)}</span>
      <a href="${root}privacy.html">Privacy policy</a>
      <a href="${root}data-deletion.html">Data deletion</a>
    </div>
  </div>
</footer>`;
}

/* Search engines show about 155 characters of a description; cut at a word boundary */
const clip = (s, n = 155) => {
  s = String(s || '').replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, n - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '') + '…';
};

function layout({ site, products, root = '', active = '', title, titleFull, description, path = '', image, imageAlt, ogType = 'website', jsonld = [], noindex = false, bodyClass = '', preload = '', content }) {
  const fullTitle = titleFull || (title ? `${title} | Zunera` : 'Zunera | Dates & Dry Fruits in India');
  const desc = clip(description || site.description);
  const url = site.domain + '/' + path;
  const img = site.domain + '/' + (image || 'assets/img/scenes/share.jpg');
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
${noindex || site.preview ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
${site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">` : ''}
<meta name="theme-color" content="#FCF6EA">
<meta property="og:site_name" content="Zunera">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${ogType}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:alt" content="${esc(imageAlt || 'Gold and green Zunera date boxes')}">
<meta name="twitter:card" content="summary_large_image">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
<link rel="icon" type="image/svg+xml" href="${root}assets/brand/zunera-mark-olive.svg">
<link rel="apple-touch-icon" href="${root}assets/brand/apple-touch-icon.png">
<link rel="preload" href="${root}assets/fonts/Poppins-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}assets/fonts/PlayfairDisplay-Italic-Variable.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="${root}css/styles.css?v=${site.assetVersion || ''}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${bodyClass}">
${sprite()}
${header(site, root, active)}
<main id="main">
${content}
</main>
${footer(site, products, root)}
<div class="search-sheet" data-search-sheet data-root="${root}" hidden>
  <div class="search-panel" role="dialog" aria-modal="true" aria-label="Search">
    <form class="search-form" action="${root}search.html" role="search">
      ${icon('search')}
      <input type="search" name="q" placeholder="Search dates, nuts, recipes" aria-label="Search" autocomplete="off" data-search-input>
      <button type="button" class="icon-btn" aria-label="Close search" data-search-close>${icon('close')}</button>
    </form>
    <div class="search-results" data-search-results aria-live="polite"></div>
  </div>
</div>
<script src="${root}js/main.js?v=${site.assetVersion || ''}" defer></script>
</body>
</html>
`;
}

module.exports = { layout, esc, hl, icon, wa, waButton, processStrip, clip };
