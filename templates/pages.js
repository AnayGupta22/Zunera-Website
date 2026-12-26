/* Page bodies. Each function returns the HTML that goes inside <main>.
   Copy lives here; products and recipes come from content/*.json. */

const fs = require('fs');
const path = require('path');
const { esc, hl, icon, wa, waButton, processStrip } = require('./layout');

const OUT = path.join(__dirname, '..', 'site');
const has = (rel) => fs.existsSync(path.join(OUT, rel));
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);

/* "Medjool Dates" -> "Medjool"; other names stay whole */
const nick = (p) => p.name.replace(/ Dates$/, '');

/* ---------- Pictures ---------- */

/* The painted corners from the carton, small file for phones and cards */
const botanical = (name, root, cls, sizes) => `<img class="${cls}" src="${root}assets/brand/${name}.webp" srcset="${root}assets/brand/${name}-sm.webp 340w, ${root}assets/brand/${name}.webp ${name === 'dates-figs' ? '760' : '700'}w" sizes="${sizes}" alt="" loading="lazy" width="${name === 'dates-figs' ? '760' : '700'}" height="${name === 'dates-figs' ? '638' : '822'}">`;

/* A product photo, or a sand panel with the carton's painted botanicals where there is no photo yet */
const productPic = (p, root, { wide = false, eager = false, alt: altText, sizes = '(max-width: 640px) 46vw, 300px' } = {}) => {
  const base = 'assets/img/products/' + p.slug;
  if (!has(base + '.webp')) {
    const art = p.category === 'dates' ? 'dates-figs' : 'almonds-cashews';
    return `<span class="pic painted painted-${art}">${botanical(art, root, 'pic-art', '(max-width: 859px) 40vw, 240px')}<img class="pic-mark" src="${root}assets/brand/zunera-wordmark-olive.svg" alt="" loading="lazy" width="2293" height="515"></span>`;
  }
  const alt = altText === undefined ? p.photo || `${p.name}, close up` : altText;
  if (wide) {
    return `<picture class="pic"><source media="(max-width: 859px)" srcset="${root}${base}-wide.webp"><img src="${root}${base}.webp" alt="${esc(alt)}" width="640" height="800" fetchpriority="high"></picture>`;
  }
  return `<span class="pic"><img src="${root}${base}.webp" srcset="${root}${base}-sm.webp 360w, ${root}${base}.webp 640w" sizes="${sizes}" alt="${esc(alt)}" width="640" height="800"${eager ? '' : ' loading="lazy"'}></span>`;
};

const scene = (root, name, alt, w, h, cls = '', sm = 0, sizes = '(max-width: 859px) 100vw, 50vw', eager = false) =>
  `<img class="${cls}" src="${root}assets/img/scenes/${name}.webp"${sm ? ` srcset="${root}assets/img/scenes/${name}-sm.webp ${sm}w, ${root}assets/img/scenes/${name}.webp ${w}w" sizes="${sizes}"` : ''} alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

const recipePic = (r, root, { sizes = '(max-width: 640px) 92vw, 380px', eager = false, alt = r.name } = {}) =>
  `<img src="${root}assets/img/recipes/${r.slug}.webp" srcset="${root}assets/img/recipes/${r.slug}-sm.webp 420w, ${root}assets/img/recipes/${r.slug}.webp 900w" sizes="${sizes}" alt="${esc(alt)}" width="900" height="900"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

/* ---------- Pieces ---------- */

const more = (href, label, cls = '') => `<a class="more ${cls}" href="${href}">${esc(label)}${icon('arrow')}</a>`;

const card = (p, root) => `
<li><a class="card" href="${root}products/${p.slug}.html">
  ${productPic(p, root, { alt: '' })}
  <span class="card-name">${esc(nick(p))}</span>
  <span class="card-line">${esc(p.short)}</span>
</a></li>`;

const recipeCard = (r, root, cls = '') => `
<li class="${cls}" data-cat="${esc(r.category.toLowerCase())}"><a class="card rcard" href="${root}recipes/${r.slug}.html">
  <span class="pic pic-sq">${recipePic(r, root, { alt: '' })}</span>
  <span class="card-name">${esc(r.name)}</span>
  <span class="card-line">${esc(r.category)} · ${esc(r.prep.split(',')[0])} prep</span>
</a></li>`;

const head = (title, lead = '', link = '', tag = 'h2') => `
<header class="head">
  <${tag} class="h1">${hl(title)}</${tag}>
  ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}${link}
</header>`;

/* The opening of an inside page: heading and lead on sand, with a corner of the carton's painted leaves */
const opening = (title, lead, extra = '', art = 'almonds-cashews') => `
<section class="opening">
  ${botanical(art, '{{ROOT}}', 'opening-art', '(max-width: 859px) 29vw, 24vw').replace(' loading="lazy"', '')}
  <div class="wrap">
    <h1 class="display">${hl(title)}</h1>
    ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
    ${extra}
  </div>
</section>`;
const open = (root, ...a) => opening(...a).replace(/\{\{ROOT\}\}/g, root);

const BITE = { soft: 'Soft', chewy: 'Chewy', firm: 'Firm' };
const SWEET = { light: 'Lightly sweet', balanced: 'Balanced', rich: 'Very sweet' };

/* ---------- home ---------- */

function home({ site, products, recipes, root }) {
  const dates = products.filter((p) => p.category === 'dates');
  const rest = products.filter((p) => p.category !== 'dates');
  const pick = ['date-and-nut-laddoos', 'stuffed-medjool-dates', 'kesar-badam-milk', 'eggless-date-and-walnut-cake'].map((s) => recipes.find((r) => r.slug === s)).filter(Boolean);
  const chip = (group, key, label) => `<button type="button" class="chip" aria-pressed="false" data-finder="${group}" data-value="${key}">${esc(label)}</button>`;
  const posts = site.instagramPosts && site.instagramPosts.length
    ? site.instagramPosts
    : [1, 2, 3, 4, 5].map((n) => ({ src: `assets/social/post-${n}.jpg`, link: site.social.instagram, alt: `Zunera Instagram post ${n} of 5` }));
  return `
<section class="hero">
  <div class="hero-copy">
    ${botanical('dates-figs', root, 'hero-art', '330px')}
    <div class="hero-text">
      <h1 class="display display-xl">KNOW YOUR <em>dates.</em></h1>
      <p class="lead">Eighteen kinds of dates, from dark, soft Ajwa to pale, dry chuara, and the nuts and dried fruit to go with them.</p>
      <div class="btns">
        <a class="btn btn-solid" href="#finder">Find your date</a>
        ${waButton(site, 'Order on WhatsApp', "Hi Zunera, I'd like to place an order.", 'btn-line')}
      </div>
    </div>
  </div>
  <div class="hero-photo">${scene(root, 'hero', 'Gold and green Zunera date boxes with a white bowl of dark dates on a stone table', 900, 1600, '', 640, '(max-width: 859px) 100vw, 52vw', true)}</div>
</section>

<section class="sec" id="finder">
  <div class="wrap">
    ${head('WHICH ONE IS *yours?*', 'Every date has its own bite and its own sweetness. Pick what you like and see which ones fit.')}
    <div class="finder" data-finder-box hidden>
      <div class="chips" role="group" aria-label="Bite"><span class="chips-label">Bite</span>${Object.keys(BITE).map((k) => chip('bite', k, BITE[k])).join('')}</div>
      <div class="chips" role="group" aria-label="Sweetness"><span class="chips-label">Sweetness</span>${Object.keys(SWEET).map((k) => chip('sweet', k, SWEET[k])).join('')}</div>
      <p class="finder-count" data-finder-count aria-live="polite"></p>
    </div>
    <ul class="date-wall" data-date-wall>
      ${dates.map((p) => `<li data-bite="${p.bite.join(' ')}" data-sweet="${p.sweet}"><a href="${root}products/${p.slug}.html"><span class="date-shape"><img src="${root}assets/img/swatches/${has(`assets/img/swatches/${p.slug}.webp`) ? p.slug : 'painted'}.webp" alt="" loading="lazy" width="240" height="240"></span><strong>${esc(nick(p))}</strong>${p.origin ? `<small>${esc(p.origin)}</small>` : ''}</a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="sec boxes">
  <div class="wrap duo">
    <div class="duo-photo">${scene(root, 'gold-green', 'The gold and green Zunera 5 kg date boxes side by side', 1600, 1073, '', 800, '(max-width: 859px) 100vw, 56vw')}</div>
    <div class="duo-copy">
      <h2 class="h1">GOLD <em>or</em> GREEN?</h2>
      <dl class="grades">
        <div><dt>Zunera Gold</dt><dd>Our premium grade, chosen for superior quality and an indulgent taste. The one to gift.</dd></div>
        <div><dt>Zunera Green</dt><dd>Consistent quality for everyday enjoyment. The one to keep on the table.</dd></div>
      </dl>
      <p>Both come in a 5 kg box.</p>
      ${waButton(site, 'Ask about the boxes', "Hi Zunera, I'd like to know more about the Gold and Green 5 kg date boxes.", 'btn-solid')}
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${head('AND THE *rest* OF THE BOWL.', 'Badam, kaju, pista, akhrot, anjeer, khubani and two kinds of black raisin.', more(root + 'shop.html', 'See the whole range'))}
    <ul class="row-scroll">${rest.map((p) => card(p, root)).join('')}</ul>
  </div>
</section>

<section class="sec sand">
  <div class="wrap">
    ${head('NOW *cook* SOMETHING.', 'Laddoos, kheer, milkshakes and cakes, each made with something from our range.', more(root + 'recipes.html', `All ${recipes.length} recipes`))}
    <ul class="grid grid-4">${pick.map((r) => recipeCard(r, root)).join('')}</ul>
  </div>
</section>

<section class="sec">
  <div class="wrap tiles">
    <a class="tile" href="${root}gifting.html">
      ${scene(root, 'hamper', 'A Zunera gift hamper with a gold date box, jars of nuts, raisins, figs and a notebook', 1000, 1333, '', 640)}
      <span class="tile-copy"><strong class="h2">GIFTS, YOUR <em>way.</em></strong><span>Date and dry fruit boxes for clients, teams, weddings and festivals.</span><span class="more">Plan a gift${icon('arrow')}</span></span>
    </a>
    <a class="tile" href="${root}trade.html">
      ${scene(root, 'range', 'Zunera date boxes, an open tray of dates and two pouches on a stone counter', 1600, 1073, '', 800)}
      <span class="tile-copy"><strong class="h2">BUYING IN <em>bulk?</em></strong><span>Cartons and retail packs for shops, kitchens and distributors.</span><span class="more">See trade supply${icon('arrow')}</span></span>
    </a>
  </div>
</section>

<section class="sec deep">
  <div class="wrap story-band">
    <h2 class="h1">${hl('WE BUILD PRODUCTS, NOT JUST *supply* THEM.')}</h2>
    <div>
      <p class="lead">Good dates are decided long before they are packed: which orchard, which harvest, which grade. So that is where we start.</p>
      ${more(root + 'about.html', 'Read our story')}
    </div>
    ${processStrip(site.steps)}
  </div>
</section>

<section class="sec insta">
  <div class="wrap">
    ${head('SEEN ON *instagram.*', '', `<a class="follow" href="${esc(site.social.instagram)}" target="_blank" rel="noopener"><strong>Follow us at</strong>${icon('instagram')}<span>eatzunera</span></a>`)}
    <ul class="insta-row">
      ${posts.map((p) => `<li><a href="${esc(p.link)}" target="_blank" rel="noopener">${p.videoSrc
        ? `<video src="${root}${esc(p.videoSrc)}" poster="${root}${esc(p.src)}" muted loop playsinline preload="none" width="808" height="1080" aria-label="${esc(p.alt)}" data-autoplay></video>`
        : `<img src="${root}${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" width="808" height="1080">`}</a></li>`).join('')}
    </ul>
  </div>
</section>`;
}

/* ---------- range ---------- */

function shop({ site, products, root }) {
  const lead = {
    dates: 'Not sure where to begin? Medjool if you like them soft and sweet, Mabroom if you like a chew.',
    nuts: 'For the kitchen, the snack bowl and the box you take to someone’s house.',
    'dried-fruit': 'Raisins with and without seeds, soft anjeer and tangy apricots.'
  };
  return `
${open(root, 'THE WHOLE *range.*', 'Dates, nuts and dried fruit. Tap one to see how it tastes, how to eat it and how to order it.', `
    <nav class="jump" aria-label="Jump to">${site.categories.map((c) => `<a class="chip" href="#${c.id}">${esc(c.label)} <small>${products.filter((p) => p.category === c.id).length}</small></a>`).join('')}</nav>`)}
${site.categories.map((c) => `
<section class="sec tight" id="${c.id}">
  <div class="wrap">
    ${head('*' + c.label + '*', lead[c.id])}
    <ul class="grid grid-4">${products.filter((p) => p.category === c.id).map((p) => card(p, root)).join('')}</ul>
  </div>
</section>`).join('')}
<section class="sec sand center">
  <div class="wrap narrow">
    <h2 class="h1">${hl('CAN’T *decide?*')}</h2>
    <p class="lead">Tell us who it’s for and what they like. We’ll suggest something.</p>
    <div class="btns">${waButton(site, 'Ask on WhatsApp', "Hi Zunera, can you help me choose?", 'btn-solid')}<a class="btn btn-line" href="${root}index.html#finder">Use the date finder</a></div>
  </div>
</section>`;
}

/* ---------- product ---------- */

const scale = (label, opts, on) => `
<div class="scale"><dt>${label}</dt><dd>${Object.keys(opts).map((k) => `<span${on.includes(k) ? ' class="on"' : ''}>${on.includes(k) ? '' : '<span class="sr">not </span>'}${esc(opts[k])}</span>`).join('')}</dd></div>`;

function similar(p, products) {
  if (p.category !== 'dates') return products.filter((x) => x.category === p.category && x !== p).concat(products.filter((x) => x.category !== 'dates' && x.category !== p.category)).slice(0, 4);
  return products.filter((x) => x.category === 'dates' && x !== p)
    .map((x, i) => ({ x, s: (x.bite.some((b) => p.bite.includes(b)) ? 2 : 0) + (x.sweet === p.sweet ? 2 : 0) - i / 100 }))
    .sort((a, b) => b.s - a.s).slice(0, 4).map((o) => o.x);
}

function product({ site, products, recipes = [], root, p }) {
  const isDate = p.category === 'dates';
  const order = (size) => `Hi Zunera, I'd like to order ${p.name}${size ? ' (' + size + ')' : ''}.`;
  const made = recipes.filter((r) => r.products.includes(p.slug)).slice(0, 4);
  const cat = (site.categories.find((c) => c.id === p.category) || {}).label;
  return `
<div class="wrap crumbs-row"><nav class="crumbs" aria-label="Breadcrumb"><a href="${root}shop.html">Our range</a>${icon('chevron')}<a href="${root}shop.html#${p.category}">${esc(cat)}</a>${icon('chevron')}<span aria-current="page">${esc(nick(p))}</span></nav></div>
<section class="pdp">
  <div class="wrap pdp-grid">
    <div class="pdp-photo">${productPic(p, root, { wide: true })}</div>
    <div class="pdp-info">
      <h1 class="display">${hl(p.title)}</h1>
      ${p.origin || p.aka ? `<p class="pdp-from">${[p.origin ? 'From ' + p.origin : '', p.aka ? 'Also called ' + p.aka : ''].filter(Boolean).map(esc).join(' · ')}</p>` : ''}
      <p class="lead">${esc(p.description)}</p>
      ${isDate ? `<dl class="scales">${scale('Bite', BITE, p.bite)}${scale('Sweetness', SWEET, [p.sweet])}</dl>` : ''}
      <form class="order" data-order data-wa="${esc(site.contact.whatsapp)}" data-name="${esc(p.name)}">
        ${p.sizes.length ? `<fieldset><legend>Pack</legend><div class="chips">${p.sizes.map((s, i) => `<label class="chip"><input type="radio" name="size" value="${esc(s)}"${i ? '' : ' checked'}><span>${esc(s)}</span></label>`).join('')}<label class="chip"><input type="radio" name="size" value="bulk"><span>Bulk carton</span></label></div></fieldset>` : ''}
        <div class="btns" data-order-main>
          <a class="btn btn-solid btn-lg" href="${wa(site, order(p.sizes[0]))}" target="_blank" rel="noopener" data-order-link>${icon('chat')}Order on WhatsApp</a>
          <a class="btn btn-line btn-lg" href="${root}enquiry.html?type=trade&amp;product=${p.slug}">Bulk enquiry</a>
          ${/\/dp\/|amzn\./.test(p.amazon) ? `<a class="btn btn-line btn-lg" href="${esc(p.amazon)}" target="_blank" rel="noopener">Buy on Amazon</a>` : ''}
        </div>
        <p class="small">Your message opens in WhatsApp, ready to send. We reply with the price and delivery.</p>
      </form>
      <dl class="facts">
        ${Object.keys(p.notes).map((k) => `<div><dt>${esc(k)}</dt><dd>${esc(p.notes[k])}</dd></div>`).join('')}
        <div><dt>Keeping</dt><dd>${esc(p.storage)}${isDate ? ' Check and rinse dates before you eat them.' : ''}</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="sec sand">
  <div class="wrap eat">
    <h2 class="h1">${hl('HOW WE’D *eat* THEM.')}</h2>
    <ol class="eat-list">${p.enjoy.map((e) => `<li>${esc(e)}</li>`).join('')}</ol>
  </div>
</section>

${made.length ? `
<section class="sec">
  <div class="wrap">
    ${head('GOOD *in* THESE.', '', more(root + 'recipes.html', 'All recipes'))}
    <ul class="grid grid-4">${made.map((r) => recipeCard(r, root)).join('')}</ul>
  </div>
</section>` : ''}

<section class="sec${made.length ? ' top-line' : ''}">
  <div class="wrap">
    ${head(isDate ? 'IF YOU LIKE *these.*' : 'GOES *well* WITH.', '', more(root + 'shop.html', 'The whole range'))}
    <ul class="grid grid-4">${similar(p, products).map((x) => card(x, root)).join('')}</ul>
  </div>
</section>
<div class="order-bar" data-order-bar aria-hidden="true"><strong>${esc(nick(p))}</strong><a class="btn btn-solid btn-sm" tabindex="-1" href="${wa(site, order(p.sizes[0]))}" target="_blank" rel="noopener" data-order-link>${icon('chat')}Order</a></div>`;
}

/* ---------- our story ---------- */

function about({ site, products, root }) {
  const order = ['Saudi Arabia', 'Jordan', 'Iran', 'UAE', 'Oman', 'Tunisia', 'Afghanistan', 'California, USA', 'India', 'Chile & Kashmir'];
  const from = order.map((o) => [o, products.filter((p) => p.origin === o)]).filter((x) => x[1].length);
  return `
${open(root, 'WE BRING THE SOURCE *closer.*', 'Zunera began with Ajwa dates from Saudi Arabia. Today we import, pack and supply dates and dry fruits from Iran, Oman, Afghanistan and beyond.')}
<section class="sec">
  <div class="wrap duo duo-flip">
    <div class="duo-photo">${scene(root, 'flatlay', 'Bowls of almonds, pistachios, mixed nuts, raisins, figs and dates beside a gold Zunera date box', 1400, 939)}</div>
    <div class="duo-copy prose">
      <h2 class="h2">${hl('IT IS DECIDED AT THE *source.*')}</h2>
      <p>Good dates and dry fruits are decided long before they are packed: which orchard, which harvest, which grade. So that is where we start.</p>
      <p>We choose the origin first and the product second, bring it into India, then sort, grade and pack it for homes, festivals and businesses here.</p>
      <p>The packs are ours too, because quality isn’t just about what’s inside.</p>
    </div>
  </div>
</section>

<section class="sec sand">
  <div class="wrap">
    ${head('WHERE IT ALL *comes* FROM.')}
    <dl class="origins">${from.map(([o, list]) => `<div><dt>${esc(o)}</dt><dd>${list.map((p) => `<a href="${root}products/${p.slug}.html">${esc(nick(p))}</a>`).join('')}</dd></div>`).join('')}</dl>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${head('HOW IT COMES *together.*')}
    <ol class="steps steps-5">${site.steps.map((s) => `<li><strong>${esc(s.title)}</strong><span>${esc(s.body)}</span></li>`).join('')}</ol>
    ${site.hasFloorPhoto ? `<img class="floor" src="${root}assets/img/packing-floor.jpg" alt="A Zunera sorting and packing floor" loading="lazy">` : ''}
  </div>
</section>

<section class="sec deep center">
  <div class="wrap narrow">
    <h2 class="h1">${hl('ROOTED IN SOURCING. DRIVEN BY *quality.*')}</h2>
    <p class="lead">Zunera is imported and distributed by Foodsy Exports, Jagadhri, Haryana.</p>
    <div class="btns"><a class="btn btn-cream" href="${root}shop.html">See the range</a><a class="btn btn-line-light" href="${root}contact.html">Talk to us</a></div>
  </div>
</section>`;
}

/* ---------- trade ---------- */

function trade({ site, products, root }) {
  const formats = [
    ['Bulk cartons', 'For wholesale, kitchens and sweet makers. Clearly labelled, and built to stack and travel.'],
    ['Retail packs', 'Zunera pouches and boxes, ready for your shelf or counter.'],
    ['Your own label', 'Packed under your brand by Foodsy Exports, the company that imports and distributes Zunera.']
  ];
  const steps = [
    ['Enquiry', 'Tell us the product, grade, quantity and pack you need.'],
    ['Sample and quotation', 'We send a sample along with the price, so you can check before you commit.'],
    ['Packing', 'Your order is packed in the format you agreed.'],
    ['Dispatch', 'It leaves for your shop, kitchen or warehouse.']
  ];
  const text = "Hi Zunera, I'd like to ask about bulk supply.";
  return `
${open(root, 'DRY FRUITS & DATES IN *bulk.*', 'For retailers, wholesalers, hotels, caterers, bakeries and sweet makers who need the same grade every time.', `
    <div class="btns"><a class="btn btn-solid" href="${root}enquiry.html?type=trade">Send a trade enquiry</a>${waButton(site, 'WhatsApp us', text, 'btn-line')}</div>`)}
<section class="sec">
  <div class="wrap duo">
    <figure class="duo-photo carton"><img src="${root}assets/carton/carton-front.jpg" alt="Front of the Zunera bulk carton: sand board with painted dates, figs, almonds and cashews" width="1492" height="1011" loading="lazy"></figure>
    <div class="duo-copy">
      <h2 class="h1">${hl('THREE WAYS TO *buy.*')}</h2>
      <dl class="grades">${formats.map((f) => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>

<section class="sec sand">
  <div class="wrap">
    ${head('HOW AN ORDER *runs.*')}
    <ol class="steps">${steps.map((s) => `<li><strong>${esc(s[0])}</strong><span>${esc(s[1])}</span></li>`).join('')}</ol>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${head('WHAT WE *supply.*', 'All of it is available in bulk. Tap Enquire and the form opens with the product already chosen.')}
    <table class="supply">
      <thead><tr><th scope="col">Product</th><th scope="col">Origin</th><th scope="col"><span class="sr">Enquire</span></th></tr></thead>
      ${site.categories.map((c) => `<tbody><tr class="supply-cat"><th colspan="3" scope="colgroup">${esc(c.label)}</th></tr>
      ${products.filter((p) => p.category === c.id).map((p) => `<tr><th scope="row"><a href="${root}products/${p.slug}.html">${esc(p.name)}</a></th><td>${esc(p.origin || 'Ask us')}</td><td><a class="more" href="${root}enquiry.html?type=trade&amp;product=${p.slug}" aria-label="Enquire about ${esc(p.name)}">Enquire${icon('arrow')}</a></td></tr>`).join('')}</tbody>`).join('')}
    </table>
  </div>
</section>`;
}

/* ---------- gifting ---------- */

function gifting({ site, products, root }) {
  const text = "Hi Zunera, I'd like to talk about gifting.";
  const custom = [
    ['The box', 'Start with our gold or green box, or have one made for you: size, colour, finish and inserts.'],
    ['What goes in', 'Any mix from our dates, nuts and dried fruit.'],
    ['Your name on it', 'Your logo on the box, the sleeve or the seal.'],
    ['A note', 'A card in every box, in your words.']
  ];
  const steps = [
    ['Share the brief', 'The occasion, how many gifts, your budget and the date you need them by.'],
    ['Pick the details', 'We come back with box, mix and design options.'],
    ['We make and pack', 'Boxes are made, branded, filled and sealed.'],
    ['We deliver', 'To one address or to many, across India.']
  ];
  const fill = ['ajwa-dates', 'medjool-dates', 'figs', 'almonds', 'cashews', 'pistachios', 'apricots', 'walnut-kernels'].map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  return `
<section class="hero hero-gift">
  <div class="hero-copy">
    ${botanical('almonds-cashews', root, 'hero-art', '270px')}
    <div class="hero-text">
      <h1 class="display">GIFTS WORTH <em>opening.</em></h1>
      <p class="lead">Date and dry fruit boxes for clients, teams, weddings and festivals. Use ours, or have one built around you.</p>
      <div class="btns"><a class="btn btn-solid" href="${root}enquiry.html?type=gifting">Plan your gifts</a>${waButton(site, 'WhatsApp us', text, 'btn-line')}</div>
    </div>
  </div>
  <div class="hero-photo">${scene(root, 'hamper', 'A Zunera gift hamper with a gold date box, jars of nuts, raisins, figs and a notebook', 1000, 1333, '', 640, '(max-width: 859px) 100vw, 52vw', true)}</div>
</section>

<section class="sec">
  <div class="wrap">
    ${head('MAKE IT *yours.*', 'Change one detail or all of them.')}
    <dl class="quad">${custom.map((s) => `<div><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join('')}</dl>
  </div>
</section>

<section class="sec tight">
  <div class="wrap pair">
    <figure>${scene(root, 'festive', 'A gold Zunera date box with brass bowls of dates, nuts and figs, and lit diyas', 1080, 620)}<figcaption>Diwali, Eid, Raksha Bandhan and weddings</figcaption></figure>
    <figure>${scene(root, 'office', 'A gold Zunera date box and a bowl of dates on an office desk', 1080, 980)}<figcaption>Client thank-yous, New Year and team milestones</figcaption></figure>
  </div>
</section>

<section class="sec sand">
  <div class="wrap">
    ${head('FROM BRIEF TO *doorstep.*')}
    <ol class="steps">${steps.map((s) => `<li><strong>${esc(s[0])}</strong><span>${esc(s[1])}</span></li>`).join('')}</ol>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${head('FILL IT WITH THE *good* STUFF.', '', more(root + 'shop.html', 'See the whole range'))}
    <ul class="row-scroll">${fill.map((p) => card(p, root)).join('')}</ul>
  </div>
</section>

<section class="sec deep center">
  <div class="wrap narrow">
    <h2 class="h1">${hl('WHAT’S THE *occasion?*')}</h2>
    <p class="lead">Send us the numbers and the date. We reply within one working day.</p>
    <div class="btns"><a class="btn btn-cream" href="${root}enquiry.html?type=gifting">Send a gifting enquiry</a>${waButton(site, 'WhatsApp us', text, 'btn-line-light')}</div>
  </div>
</section>`;
}

/* ---------- recipes ---------- */

function recipes({ recipes, root }) {
  const cats = [...new Set(recipes.map((r) => r.category))];
  return `
${open(root, 'COOK WITH *Zunera.*', 'Festive sweets, quick breakfasts, chutneys and milkshakes, all built on dates and dry fruits.', `
    <div class="chips filters" role="group" aria-label="Filter recipes" data-filters hidden>
      <button type="button" class="chip" aria-pressed="true" data-filter="all">All</button>
      ${cats.map((c) => `<button type="button" class="chip" aria-pressed="false" data-filter="${esc(c.toLowerCase())}">${esc(c)}</button>`).join('')}
    </div>`)}
<section class="sec tight">
  <div class="wrap">
    <h2 class="sr">All recipes</h2>
    <ul class="grid grid-3" data-filter-grid>${recipes.map((r) => recipeCard(r, root)).join('')}</ul>
    <p class="sr" data-filter-count aria-live="polite"></p>
  </div>
</section>`;
}

function recipe({ site, recipes, products, root, r }) {
  const used = r.products.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  const i = recipes.indexOf(r);
  const next = [1, 2, 3, 4].map((n) => recipes[(i + n) % recipes.length]).filter((x) => x !== r);
  const src = (r.sources || []).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join(' and ');
  return `
<div class="wrap crumbs-row"><nav class="crumbs" aria-label="Breadcrumb"><a href="${root}recipes.html">Recipes</a>${icon('chevron')}<span aria-current="page">${esc(r.name)}</span></nav></div>
<section class="rec-top">
  <div class="wrap rec-top-grid">
    <div class="rec-photo">${recipePic(r, root, { sizes: '(max-width: 859px) 100vw, 560px', eager: true })}</div>
    <div class="rec-intro">
      <h1 class="display">${hl(r.title)}</h1>
      <p class="lead">${esc(r.intro)}</p>
      <dl class="times"><div><dt>Prep</dt><dd>${esc(r.prep)}</dd></div><div><dt>Cook</dt><dd>${esc(r.cook)}</dd></div><div><dt>${/^Serves/.test(r.serves) ? 'Serves' : 'Makes'}</dt><dd>${esc(r.serves.replace(/^(Makes|Serves) /, '').replace(/^(about|one|\d)/, (m) => m.charAt(0).toUpperCase() + m.slice(1)))}</dd></div></dl>
      ${src ? `<p class="small">Adapted from ${src}.</p>` : ''}
    </div>
  </div>
</section>

<section class="sec tight">
  <div class="wrap rec-body">
    <aside class="need">
      <h2 class="h2">${hl('YOU’LL *need*')}</h2>
      <ul>${r.ingredients.map((x) => /:$/.test(x)
        ? `<li class="need-head">${esc(x.slice(0, -1))}</li>`
        : `<li><label><input type="checkbox"><span>${esc(x)}</span></label></li>`).join('')}</ul>
    </aside>
    <div class="method">
      <h2 class="h2">${hl('THE *method*')}</h2>
      <ol>${r.steps.map((s, n) => `<li id="step-${n + 1}">${esc(s)}</li>`).join('')}</ol>
      <div class="tip"><h3>Good to know</h3><p>${esc(r.tip)}</p></div>
    </div>
  </div>
</section>

<section class="sec sand">
  <div class="wrap">
    ${head('FROM OUR *range.*', '', waButton(site, 'Order these', `Hi Zunera, I'm making ${low(r.name)} and I'd like to order: ${used.map((p) => p.name).join(', ')}.`, 'btn-solid'))}
    <ul class="row-scroll">${used.map((p) => card(p, root)).join('')}</ul>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${head('MORE TO *cook.*', '', more(root + 'recipes.html', 'All recipes'))}
    <ul class="grid grid-4">${next.map((m) => recipeCard(m, root)).join('')}</ul>
  </div>
</section>`;
}

/* ---------- search ---------- */

function search({ root }) {
  return `
${open(root, 'FIND IT *fast.*', '', `
    <form class="search-form search-form-lg" action="${root}search.html" role="search" data-search-page>
      ${icon('search')}
      <input type="search" name="q" placeholder="Try ajwa, badam or kheer" aria-label="Search" autocomplete="off" data-search-input>
    </form>
    <div class="search-results search-results-lg" data-search-results aria-live="polite"></div>
    <noscript><p>Search needs JavaScript. You can browse <a href="${root}shop.html">the range</a> or <a href="${root}recipes.html">the recipes</a> instead.</p></noscript>`)}`;
}

/* ---------- contact and enquiry ---------- */

const formAttrs = (site) => `data-enquiry data-wa="${esc(site.contact.whatsapp)}" data-email="${esc(site.contact.email)}" novalidate`;

const sendButtons = `
  <p class="form-error" data-form-error role="alert" hidden></p>
  <div class="btns">
    <button class="btn btn-solid btn-lg" type="submit" data-send="whatsapp">${icon('chat')}Send on WhatsApp</button>
    <button class="btn btn-line btn-lg" type="submit" data-send="email">${icon('mail')}Send by email</button>
  </div>
  <p class="small">This opens WhatsApp or your email app with the message filled in. You press send there. Nothing is stored on this website.</p>`;

function contact({ site, root }) {
  const c = site.contact;
  return `
${open(root, 'LET’S *talk.*', 'About an order, a product or working together. We reply within one working day.')}
<section class="sec">
  <div class="wrap contact-grid">
    <div class="reach">
      <a class="reach-main" href="${wa(site, 'Hi Zunera, ')}" target="_blank" rel="noopener">${icon('chat')}<span><strong>WhatsApp</strong>${esc(c.whatsappDisplay)}</span></a>
      <a href="tel:${esc(c.phone2Link)}">${icon('phone')}<span><strong>Call</strong>${esc(c.phone2)}</span></a>
      <a href="mailto:${esc(c.email)}">${icon('mail')}<span><strong>Email</strong>${esc(c.email)}</span></a>
      <a href="${esc(site.social.instagram)}" target="_blank" rel="noopener">${icon('instagram')}<span><strong>Instagram</strong>eatzunera</span></a>
      <p>${esc(c.hours)}</p>
      <p><strong>Imported and Distributed by:</strong><br>${c.addressLines.map(esc).join('<br>')}</p>
      <p class="small">FSSAI No. ${esc(site.legal.fssai)}<br>GST ${esc(site.legal.gst)}</p>
    </div>
    <form class="form" ${formAttrs(site)} data-subject="Message from eatzunera.com">
      <h2 class="h2">${hl('SEND A *message*')}</h2>
      <div class="field-row">
        <label class="field"><span>Your name</span><input type="text" name="Name" autocomplete="name" required></label>
        <label class="field"><span>Phone or WhatsApp</span><input type="tel" name="Phone" autocomplete="tel"></label>
      </div>
      <label class="field"><span>Email</span><input type="email" name="Email" autocomplete="email"></label>
      <label class="field"><span>How can we help?</span><textarea name="Message" rows="5"></textarea></label>
      ${sendButtons}
      <p class="small">Buying in bulk or planning gifts? <a href="${root}enquiry.html">The enquiry form</a> asks the right questions.</p>
    </form>
  </div>
</section>`;
}

function enquiry({ site, products, root }) {
  const types = [['trade', 'Trade & bulk'], ['gifting', 'Gifting'], ['retail', 'Stocking Zunera'], ['general', 'Something else']];
  const qty = ['Not sure yet', 'Under 25 kg', '25 to 100 kg', '100 to 500 kg', '500 kg and above'];
  return `
${open(root, 'TELL US WHAT YOU *need.*', 'A few details are enough. We come back with availability, packs and pricing within one working day.')}
<section class="sec">
  <div class="wrap narrow-form">
    <form class="form" ${formAttrs(site)} data-subject="Enquiry from eatzunera.com">
      <fieldset>
        <legend class="h3">What is this about?</legend>
        <div class="chips">${types.map((t, i) => `<label class="chip"><input type="radio" name="Enquiry type" value="${esc(t[1])}" data-type="${t[0]}"${i === 0 ? ' checked' : ''}><span>${esc(t[1])}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset>
        <legend class="h3">Which products?</legend>
        ${site.categories.map((c) => `<p class="chips-label">${esc(c.label)}</p><div class="chips">${products.filter((p) => p.category === c.id).map((p) => `<label class="chip"><input type="checkbox" name="Products" value="${esc(p.name)}" data-product="${p.slug}"><span>${esc(nick(p))}</span></label>`).join('')}</div>`).join('')}
        <label class="field"><span>Roughly how much?</span><select name="Quantity">${qty.map((q) => `<option>${esc(q)}</option>`).join('')}</select></label>
      </fieldset>
      <fieldset>
        <legend class="h3">About you</legend>
        <div class="field-row">
          <label class="field"><span>Your name</span><input type="text" name="Name" autocomplete="name" required></label>
          <label class="field"><span>Company or shop</span><input type="text" name="Company" autocomplete="organization"></label>
          <label class="field"><span>Phone or WhatsApp</span><input type="tel" name="Phone" autocomplete="tel"></label>
          <label class="field"><span>Email</span><input type="email" name="Email" autocomplete="email"></label>
        </div>
        <label class="field"><span>City</span><input type="text" name="City" autocomplete="address-level2"></label>
        <label class="field"><span>Anything else we should know?</span><textarea name="Message" rows="4" placeholder="Grade, pack, delivery date"></textarea></label>
      </fieldset>
      ${sendButtons}
    </form>
  </div>
</section>`;
}

/* ---------- policies ---------- */

function privacy({ site, root }) {
  const c = site.contact;
  const sections = [
    ['Who we are', `<p>Zunera is a brand of ${esc(site.legal.company)}, ${esc(c.addressLines.slice(1).join(', '))}. This policy covers the website eatzunera.com and explains what information we receive through it and how we use it.</p>`],
    ['What this website collects', `<p>You can browse the whole site without giving us any personal information. There are no accounts and no checkout. To order, you message us on WhatsApp or by email.</p>
      <p>Our contact and enquiry forms do not send anything to our servers. When you press a send button, your message opens in WhatsApp or in your own email app, already filled in, and you decide whether to send it. If you do, we receive what you chose to include, such as your name, phone number, email address, company, city and message.</p>
      <p>The site search runs entirely in your browser. What you type is not sent to us.</p>`],
    ['Cookies and tracking', `<p>This website does not set cookies and does not use analytics, advertising or tracking tools. Our fonts and images are served from our own site. If we add analytics in future, we will update this page first.</p>`],
    ['Hosting', `<p>The site is hosted on GitHub Pages. Like any web host, GitHub may record basic technical information, such as your IP address, to keep the service running securely. You can read <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub's privacy statement</a>.</p>`],
    ['Other websites', `<p>Links to WhatsApp, Instagram, Amazon and other sites take you to services with their own privacy policies. We are not responsible for how they handle your information.</p>`],
    ['How we use your information', `<p>We use the details you send us only to reply to you, to prepare quotations, samples and orders, and to keep the business records we are required to keep by law, such as tax and food-safety records.</p>`],
    ['Sharing', `<p>We do not sell or rent your personal information. We share it only where needed to complete what you asked for, for example with a courier delivering your order, or where the law requires us to.</p>`],
    ['How long we keep it', `<p>We keep your messages for as long as we need them to respond to you and to meet our legal and accounting obligations, and then delete them.</p>`],
    ['Your rights', `<p>Under India's Digital Personal Data Protection Act, 2023, you can ask us what personal information we hold about you, ask us to correct or delete it, and withdraw any consent you have given. Email us at <a href="mailto:${esc(c.email)}">${esc(c.email)}</a> and we will respond. Our <a href="data-deletion.html">data deletion page</a> explains how to ask us to delete your information.</p>`],
    ['Children', `<p>This website is not directed at children, and we do not knowingly collect personal information from anyone under 18.</p>`],
    ['Questions and grievances', `<p>For any question or complaint about your personal information, contact us:</p>
      <p>${c.addressLines.map(esc).join('<br>')}<br>Email: <a href="mailto:${esc(c.email)}">${esc(c.email)}</a><br>Phone: ${esc(c.whatsappDisplay)}</p>`],
    ['Changes to this policy', `<p>If this policy changes, the new version will be posted on this page with a new date.</p>`]
  ];
  return `
${open(root, 'PRIVACY *policy.*', 'Last updated 26 December 2026.')}
<section class="sec">
  <div class="wrap prose">
    ${sections.map((s) => `<h2>${esc(s[0])}</h2>${s[1]}`).join('\n    ')}
  </div>
</section>`;
}

function dataDeletion({ site, root }) {
  const c = site.contact;
  return `
${open(root, 'DELETING YOUR *data.*', 'How to ask us to delete any information we hold about you. Last updated 19 November 2026.')}
<section class="sec">
  <div class="wrap prose">
    <h2>What we hold</h2>
    <p>eatzunera.com does not have accounts or logins, and does not store personal information on its own. The only Facebook or Instagram data our website uses is the public posts from our own Instagram account, @eatzunera, which we show on our home page. We do not collect or store data about people who visit the site or interact with our posts.</p>
    <p>If you have contacted us by WhatsApp, email or phone, we hold the details you chose to send us, such as your name, phone number and message.</p>
    <h2>How to ask for deletion</h2>
    <p>Email <a href="mailto:${esc(c.email)}?subject=${encodeURIComponent('Data deletion request')}">${esc(c.email)}</a> with the subject "Data deletion request". Tell us the name and the phone number or email address you used to contact us, so we can find your details.</p>
    <p>We will confirm that we have received your request, delete your personal information within 30 days, and write back to confirm when it is done. We may keep records that the law requires us to keep, such as tax invoices, and will tell you if that applies.</p>
    <h2>Removing our app's access</h2>
    <p>You can also remove access for any app connected to your Facebook or Instagram account at any time, in Facebook under Settings and privacy, then Settings, then Apps and websites.</p>
    <h2>Questions</h2>
    <p>${c.addressLines.map(esc).join('<br>')}<br>Email: <a href="mailto:${esc(c.email)}">${esc(c.email)}</a><br>Phone: ${esc(c.whatsappDisplay)}</p>
    <p>See also our <a href="${root}privacy.html">privacy policy</a>.</p>
  </div>
</section>`;
}

function notFound({ root }) {
  return `
${open(root, 'NOTHING *here.*', 'The page you were looking for has moved or never existed.', `
    <div class="btns"><a class="btn btn-solid" href="${root}shop.html">See the range</a><a class="btn btn-line" href="${root}index.html">Back to home</a></div>`)}`;
}

module.exports = { home, shop, product, about, trade, gifting, recipes, recipe, contact, enquiry, notFound, search, privacy, dataDeletion };
