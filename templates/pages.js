/* Every page of the site. Copy lives right here in plain text: edit it, then run `node build.js`.
   Headings use *stars* around the ONE word that takes the Playfair italic accent. */

const { esc, hl, icon, go, ext, banner, tagline, processStrip, followPill, ruled, slot, sparkle, flourish } = require('./layout');
const { fruit, icon2, stamp, burst } = require('./art');

/* ---------- shared pieces ---------- */

const CREAM = '#FBE5C1', INK = '#2D301C';
const tone = (p) => `--c:${p.color};--on:${p.on === 'cream' ? CREAM : INK};--on-soft:${p.on === 'cream' ? '#FBE5C1' : '#2D301C'}`;
const no = (n) => (n < 10 ? '0' : '') + n;

const card = (p, root, products) => `
<a class="pc reveal" href="${root}products/${p.slug}.html" data-cat="${p.category}" style="${tone(p)}">
  <span class="pc-top"><span class="pc-origin">${esc(p.origin)}</span><span class="pc-no">${no(products.indexOf(p) + 1)}</span></span>
  ${p.image
    ? `<span class="pc-photo"><img src="${root}${p.image}" alt="${esc(p.imageAlt)}" loading="lazy">${fruit(p.slug)}</span>`
    : `<span class="pc-art pc-art-tall">${fruit(p.slug)}</span>`}
  <span class="pc-name">${hl(p.title)}</span>
  <span class="pc-short">${esc(p.short)}</span>
  <span class="pc-cta">View ${go}</span>
</a>`;

const journey = (site, lead, extra = '') => `
<section class="sec bg-olive journey scallop" id="journey">
  <div class="wrap">
    <header class="journey-head">
      ${ruled('HOW IT COMES *together*', 'h2', 'on-dark reveal')}
      <p class="lead reveal">${esc(lead)}</p>
    </header>
    <ol class="stops">
      ${site.steps.map((s, i) => `<li class="stop reveal"><span class="stop-disc">${icon2(s.icon)}</span><em>${no(i + 1)}</em><strong>${esc(s.title)}</strong><span>${esc(s.body)}</span></li>`).join('')}
    </ol>
    ${extra}
  </div>
</section>`;

const tradeBand = (root) => `
<section class="sec bg-plum band scallop">
  <div class="wrap band-row">
    <div class="band-copy">
      <p class="eyebrow">Trade &amp; bulk</p>
      <h2 class="h1">${hl('BUYING FOR A *business?*')}</h2>
      ${flourish('flourish-left')}
      <p class="lead">Bulk packs, retail-ready packs and gifting programmes. Our trade desk replies within one working day.</p>
      <div class="btn-row">
        <a class="btn btn-saffron btn-lg" href="${root}enquiry.html?type=trade">Send an enquiry ${go}</a>
        <a class="btn btn-outline-light btn-lg" href="${root}trade.html">How we supply</a>
      </div>
    </div>
    <div class="band-art">${icon2('pack', 'band-box')}${icon2('supply', 'band-truck')}${burst('Reply in', '1 working day', 'burst-saffron')}</div>
  </div>
</section>`;

const pile = (slugs) => `<div class="pile" aria-hidden="true">${slugs.map((s, i) => fruit(s, 'pile-' + i)).join('')}${sparkle('sp sp-a')}${sparkle('sp sp-b')}</div>`;

const pageHero = ({ bg = 'bg-sand', eyebrow, title, lead, extra = '', art = '' }) => `
<section class="sec phero ${bg}">
  <div class="wrap phero-grid">
    <div>
      <p class="eyebrow reveal">${esc(eyebrow)}</p>
      <h1 class="mega reveal">${hl(title)}</h1>
      <p class="lead reveal">${esc(lead)}</p>
      ${extra}
    </div>
    <div class="phero-art reveal">${art}</div>
  </div>
</section>`;

/* ---------- home ---------- */

function home({ site, products, recipes, root }) {
  const bySlug = (s) => products.find((p) => p.slug === s);
  /* The home page shows the highlights listed in content/site.json; the full range lives on the shop page */
  const picks = (site.highlights || []).map(bySlug).filter(Boolean);
  /* The shelf shows a second set, so nothing in the slider above it appears twice */
  const shelf = (site.favourites || site.highlights || []).map(bySlug).filter(Boolean);
  const marquee = ['Sourced at origin', 'Sorted and checked', 'Packed with care', 'Packed in India'].map((t) => `<span>${t}</span>${icon('diamond', 'dia')}`).join('');
  const momentColor = { morning: '#E2A93B', chai: '#9C462D', gifting: '#6E3B4E', kitchen: '#AEBB6E' };
  const momentOn = { morning: INK, chai: CREAM, gifting: CREAM, kitchen: INK };
  const hotspots = [[22, 30, '5 kg gift box'], [62, 22, '10 kg gift box'], [87, 60, '200 g pouch'], [30, 70, 'Tray of dates']];

  return `
<section class="sec bg-sand hero">
  ${sparkle('sp hero-sp-a')}${sparkle('sp hero-sp-b')}${sparkle('sp hero-sp-c')}
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <div class="reveal">${banner('Dry fruits & dates')}</div>
      <h1 class="mega reveal">${hl('FROM ORIGIN TO *your* TABLE.')}</h1>
      <p class="lead reveal">We source dates and dry fruits from the places they are grown, then sort, check and pack them for homes and businesses across India.</p>
      <div class="btn-row reveal">
        <a class="btn btn-primary btn-lg" href="${root}shop.html">Explore the range ${go}</a>
        <a class="btn btn-cream btn-lg" href="${root}trade.html">Trade &amp; bulk</a>
      </div>
    </div>
    <div class="stage-wrap reveal">
      <div class="stage" data-stage>
        ${picks.map((p, i) => `
        <a class="slide${i === 0 ? ' on' : ''}" href="${root}products/${p.slug}.html" style="${tone(p)}" data-slide${i ? ' tabindex="-1" aria-hidden="true"' : ''}>
          <span class="slide-word" aria-hidden="true">${esc(p.name.split(' ')[0])}</span>
          <span class="slide-top"><span class="pc-origin">Sourced from ${esc(p.origin)}</span></span>
          <span class="slide-art">${fruit(p.slug)}</span>
          <span class="slide-foot"><span class="slide-name">${hl(p.title)}</span><span class="slide-short">${esc(p.short)}</span></span>
        </a>`).join('')}
        <div class="stage-ui">
          <span class="stage-count"><b data-stage-now>01</b> / ${no(picks.length)}</span>
          <button type="button" class="round" data-stage-prev aria-label="Previous product">${icon('chevron', 'flip')}</button>
          <button type="button" class="round" data-stage-next aria-label="Next product">${icon('chevron')}</button>
        </div>
      </div>
      ${stamp('st-hero', 'ROOTED IN SOURCING ◆ DRIVEN BY QUALITY ◆ ', root, 'stage-stamp')}
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true"><div class="marquee-track">${marquee}${marquee}${marquee}${marquee}${marquee}${marquee}</div></div>

<section class="sec bg-cream range" id="range">
  <div class="wrap">
    <header class="sec-head">
      <div>
        <p class="eyebrow reveal">Highlights</p>
        <h2 class="h1 reveal">${hl('A FEW *favourites.*')}</h2>
      </div>
      <div class="shelf-nav reveal">
        <p class="lead">Start with these, then explore the full range of dates and dry fruits.</p>
        <button type="button" class="round" data-shelf-prev aria-label="Scroll range left">${icon('chevron', 'flip')}</button>
        <button type="button" class="round" data-shelf-next aria-label="Scroll range right">${icon('chevron')}</button>
      </div>
    </header>
  </div>
  <div class="shelf" data-shelf>
    ${shelf.map((p) => card(p, root, shelf)).join('')}
    <a class="pc pc-amazon pc-all reveal" href="${root}shop.html">
      <span class="pc-top"><span class="pc-origin">The full range</span></span>
      <span class="pc-art">${burst('See the', 'range')}</span>
      <span class="pc-name">${hl('THE WHOLE *range*')}</span>
      <span class="pc-short">Every date and dry fruit we carry, in one place.</span>
      <span class="pc-cta">Go to the shop ${go}</span>
    </a>
  </div>
  <div class="wrap"><div class="btn-row center-row reveal"><a class="btn btn-primary btn-lg" href="${root}shop.html">See the full range ${go}</a></div></div>
</section>

<section class="sec bg-peach moments scallop">
  <div class="wrap">
    <header class="sec-head center">
      <p class="eyebrow reveal">Find your pick</p>
      <h2 class="h1 reveal">${hl('A HANDFUL FOR EVERY *moment.*')}</h2>
    </header>
    <div class="mtiles reveal" role="tablist" aria-label="Moments">
      ${site.moments.map((m, i) => `<button role="tab" type="button" class="mtile" id="tab-${m.id}" aria-controls="panel-${m.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''} data-moment="${m.id}" style="--c:${momentColor[m.id]};--on:${momentOn[m.id]}">${icon2(m.icon)}<span>${esc(m.label)}</span></button>`).join('')}
    </div>
    ${site.moments.map((m, i) => `
    <div class="moment-panel" role="tabpanel" id="panel-${m.id}" aria-labelledby="tab-${m.id}"${i ? ' hidden' : ''}>
      <p class="moment-line">“${esc(m.line)}”</p>
      <div class="picks">
        ${m.products.map(bySlug).filter(Boolean).map((p) => `
        <a class="pick" href="${root}products/${p.slug}.html" style="${tone(p)}">
          <span class="pick-art">${fruit(p.slug)}</span>
          <span class="pick-text"><strong>${esc(p.name)}</strong><small>${esc(p.short)}</small></span>
          ${go}
        </a>`).join('')}
      </div>
    </div>`).join('')}
  </div>
</section>

<section class="sec bg-cream scallop">
  <div class="wrap">
    <header class="sec-head">
      <div><p class="eyebrow reveal">Recipes</p><h2 class="h1 reveal">${hl('FROM THE *kitchen.*')}</h2></div>
      <a class="btn btn-cream reveal" href="${root}recipes.html">All recipes ${go}</a>
    </header>
    <div class="grid three rc-grid">${(recipes || []).slice(0, 3).map((r) => recipeCard(r, root)).join('')}</div>
  </div>
</section>

<section class="sec bg-sand packs">
  <div class="wrap packs-grid">
    <div class="packs-copy">
      <p class="eyebrow reveal">The packs</p>
      <h2 class="h1 reveal">${hl('BIG BOXES, SMALL *pouches.*')}</h2>
      <p class="lead reveal">Gift boxes in gold and green for the days that matter, and pouches for every other day. Every pack is designed for Zunera.</p>
      <a class="btn btn-primary reveal" href="${esc(site.amazonStore)}" target="_blank" rel="noopener">Shop on Amazon ${ext}</a>
    </div>
    <figure class="hotshot reveal">
      <img src="${root}assets/img/range.jpg" alt="Zunera date gift boxes in gold and green, two pouches and an open tray of dates on a marble counter" width="1600" height="1073" loading="lazy">
      ${hotspots.map((h) => `<span class="hot${h[0] > 70 ? ' hot-r' : ''}" style="left:${h[0]}%;top:${h[1]}%"><i></i><b>${esc(h[2])}</b></span>`).join('')}
    </figure>
  </div>
</section>

<section class="sec bg-terra band scallop">
  <div class="wrap band-row">
    <div class="band-copy">
      <p class="eyebrow">Corporate gifting</p>
      <h2 class="h1">${hl('GIFTS, BUILT FROM *scratch.*')}</h2>
      ${flourish('flourish-left')}
      <p class="lead">Custom boxes, your logo, your choice of dates and dry fruits, and a personal note. Delivered across India.</p>
      <div class="btn-row">
        <a class="btn btn-saffron btn-lg" href="${root}gifting.html">Explore gifting ${go}</a>
        <a class="btn btn-outline-light btn-lg" href="${root}enquiry.html?type=gifting">Send a gifting enquiry</a>
      </div>
    </div>
    <div class="band-art">${icon2('gifting', 'band-box')}${icon2('tag', 'band-truck')}${burst('Fully', 'custom', 'burst-saffron')}</div>
  </div>
</section>

${journey(site, "Quality isn't just about what's inside the pack. It is every step between the orchard and your shelf.")}

${tradeBand(root)}

<section class="sec bg-olive insta">
  <div class="wrap">
    <header class="insta-head">
      <div>
        <p class="eyebrow reveal">Follow along</p>
        <h2 class="h1 reveal">${hl('MEET THE *brand.*')}</h2>
        ${flourish('flourish-left')}
      </div>
      <a class="ig-profile reveal" href="${esc(site.social.instagram)}" target="_blank" rel="noopener">
        <span class="ig-avatar"><img src="${root}assets/brand/apple-touch-icon.png" alt="" width="180" height="180"></span>
        <span class="ig-who"><strong>${esc(site.social.instagramHandle.replace('@', ''))}</strong><small>Dates &amp; dry fruits, sourced with care</small></span>
        <span class="ig-follow">Follow</span>
      </a>
    </header>
  </div>
  <div class="insta-row">
    ${(site.instagramPosts && site.instagramPosts.length
      ? site.instagramPosts
      : [1, 2, 3, 4, 5].map((n) => ({ src: `assets/social/post-${n}.jpg`, link: site.social.instagram, alt: `Zunera Instagram post ${n} of 5` }))
    ).map((p) => `<a class="post reveal" href="${esc(p.link)}" target="_blank" rel="noopener">${p.videoSrc
      ? `<video src="${root}${esc(p.videoSrc)}" poster="${root}${esc(p.src)}" muted loop playsinline preload="none" width="808" height="1080" aria-label="${esc(p.alt)}" data-autoplay></video>`
      : `<img src="${root}${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" width="808" height="1080">`}<span class="post-cta">${icon('instagram', 'post-ig')}<span>View on Instagram</span></span></a>`).join('')}
  </div>
</section>`;
}

/* ---------- shop ---------- */

function shop({ site, products, root }) {
  const filters = `
    <div class="filters reveal" role="group" aria-label="Filter products">
      <button type="button" class="chip-btn" aria-pressed="true" data-filter="all">All</button>
      ${site.categories.map((c) => `<button type="button" class="chip-btn" aria-pressed="false" data-filter="${c.id}">${esc(c.label)}</button>`).join('')}
    </div>`;
  return `
${pageHero({ eyebrow: 'The range', title: 'CHOSEN AT ORIGIN, PACKED FOR *you.*', lead: 'Dates from Saudi Arabia, Jordan, the UAE, Oman, Iran and Tunisia, and dry fruits for every day, sorted and checked before they are packed. Pick one to see tasting notes and pack sizes.', extra: filters, art: pile(['almonds', 'figs', 'apricots']) })}
<section class="sec bg-cream tight scallop">
  <div class="wrap">
    <div class="grid" data-shop-grid>
      ${products.map((p) => card(p, root, products)).join('')}
    </div>
    <p class="fineprint center">Zunera is sold online through Amazon. Prices, delivery and checkout are shown on Amazon. For bulk and gifting, <a href="${root}enquiry.html">send an enquiry</a>.</p>
  </div>
</section>`;
}

/* ---------- product ---------- */

function product({ site, products, recipes = [], root, p }) {
  const i = products.indexOf(p);
  const cookWith = recipes.filter((r) => r.products.includes(p.slug));
  const more = [1, 2, 3].map((n) => products[(i + n) % products.length]);
  const noteTones = ['#E2A93B', '#AEBB6E', '#F0C9A8'];
  const facts = `<dl class="facts reveal">
          <div><dt>Storage</dt><dd>${esc(p.storage)}</dd></div>
        </dl>`;
  return `
<section class="sec pdp" style="${tone(p)}">
  <span class="pdp-word" aria-hidden="true">${esc(p.name.split(' ')[0])}</span>
  <div class="wrap pdp-grid">
    <div class="pdp-copy">
      <nav class="crumbs reveal" aria-label="Breadcrumb"><a href="${root}shop.html">Shop</a>${icon('chevron', 'crumb-chev')}<span>${esc(p.name)}</span></nav>
      <p class="pc-origin reveal">Sourced from ${esc(p.origin)}</p>
      <h1 class="mega reveal">${hl(p.title)}</h1>
      <p class="pdp-short reveal">${esc(p.short)}</p>
      <p class="lead reveal">${esc(p.description)}</p>
      <div class="sizes reveal"><span class="eyebrow">Pack sizes</span>${p.sizes.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
      <div class="btn-row reveal">
        <a class="btn btn-cream btn-lg" href="${esc(p.amazon)}" target="_blank" rel="noopener">Find on Amazon ${ext}</a>
        <a class="btn btn-on btn-lg" href="${root}enquiry.html?type=trade&amp;product=${p.slug}">Bulk enquiry</a>
      </div>
      <p class="fineprint reveal">Price, delivery and checkout are on Amazon.</p>
    </div>
    <div class="pdp-art reveal">
      ${sparkle('sp sp-a')}${sparkle('sp sp-b')}
      ${p.image
        ? `<figure class="pdp-photo"><img src="${root}${p.image}" alt="${esc(p.imageAlt)}" width="900" height="800"></figure>${fruit(p.slug, 'sticker')}`
        : fruit(p.slug, 'float')}
      ${stamp('st-pdp', esc(`SOURCED FROM ${p.origin.toUpperCase()} ◆ PACKED WITH CARE ◆ `), root, 'pdp-stamp')}
      ${p.badge ? burst(esc(p.badge.split(' ')[0]), esc(p.badge.split(' ').slice(1).join(' ')), 'burst-cream pdp-burst') : ''}
    </div>
  </div>
</section>

<section class="sec bg-cream notes-sec scallop">
  <div class="wrap">
    <div class="notes">
      ${Object.keys(p.notes).map((k, n) => `<div class="note reveal" style="--c:${noteTones[n % 3]}"><p class="note-label">${esc(k)}</p><p>${esc(p.notes[k])}</p></div>`).join('')}
    </div>
    ${p.image || !p.photo ? `<div class="enjoy-grid solo">
      <div>
        ${ruled('HOW TO *enjoy*', 'h2', 'reveal')}
        <ol class="enjoy-list">
          ${p.enjoy.map((e, n) => `<li class="reveal"><em>${no(n + 1)}</em><span>${esc(e)}</span></li>`).join('')}
        </ol>
      </div>
      ${facts}
    </div>` : `<div class="enjoy-grid">
      <div>
        ${ruled('HOW TO *enjoy*', 'h2', 'reveal')}
        <ol class="enjoy-list">
          ${p.enjoy.map((e, n) => `<li class="reveal"><em>${no(n + 1)}</em><span>${esc(e)}</span></li>`).join('')}
        </ol>
        ${facts}
      </div>
      <div class="reveal"><figure class="taped"><img src="${root}${p.photo}" alt="${esc(p.photoAlt)}" width="1200" height="1200" loading="lazy"></figure></div>
    </div>`}
  </div>
</section>
${cookWith.length ? `
<section class="sec bg-peach scallop">
  <div class="wrap">
    <header class="sec-head">
      <div><p class="eyebrow reveal">Recipes</p><h2 class="h1 reveal">${hl('COOK WITH *it.*')}</h2></div>
      <a class="btn btn-cream reveal" href="${root}recipes.html">All recipes ${go}</a>
    </header>
    <div class="grid three rc-grid">${cookWith.map((r) => recipeCard(r, root)).join('')}</div>
  </div>
</section>` : ''}

<section class="sec bg-sand tight more scallop">
  <div class="wrap">
    <header class="sec-head">
      <h2 class="h1 reveal">${hl('ALSO FROM THE *range.*')}</h2>
      <a class="btn btn-cream reveal" href="${root}shop.html">See all ${go}</a>
    </header>
    <div class="grid three">${more.map((m) => card(m, root, products)).join('')}</div>
  </div>
</section>
<div class="buybar" data-buybar>
  <span><strong>${esc(p.name)}</strong><small>${esc(p.sizes[0])}${p.sizes.length > 1 ? ' and more' : ''}</small></span>
  <a class="btn btn-saffron btn-sm" href="${esc(p.amazon)}" target="_blank" rel="noopener">Find on Amazon ${ext}</a>
</div>`;
}

/* ---------- about ---------- */

function about({ site, root }) {
  const values = [
    ['Rooted in sourcing.', 'We choose origins first and products second, and every product page tells you where it comes from.', '#E2A93B', 'source'],
    ['Driven by quality.', 'Every lot is sorted and checked before it is packed. If we would not serve it, we do not ship it.', '#AEBB6E', 'quality'],
    ['Built for India.', 'Formats, sizes and packaging made for Indian homes, festivals and businesses.', '#F0C9A8', 'pack']
  ];
  return `
${pageHero({ bg: 'bg-olive', eyebrow: 'Our story', title: 'WE BUILD PRODUCTS, NOT JUST *supply* THEM.', lead: 'From trusted origins to the Indian market, we carefully import, sort, pack and supply quality dry fruits and dates.', art: pile(['ajwa-dates', 'pistachios', 'raisins']) })}

<section class="sec bg-sand scallop">
  <div class="wrap story">
    <div class="story-photos reveal">
      <figure class="polaroid pol-a"><img src="${root}assets/img/flatlay.jpg" alt="Bowls of almonds, pistachios, raisins, figs and dates beside a gold Zunera dates box" loading="lazy" width="1600" height="1073"><figcaption>Sorted lot by lot</figcaption></figure>
      <figure class="polaroid pol-b"><img src="${root}assets/img/gift-boxes.jpg" alt="Gold and green Zunera date gift boxes on travertine" loading="lazy" width="1400" height="939"><figcaption>Our gift boxes</figcaption></figure>
    </div>
    <div class="story-copy">
      <p class="eyebrow reveal">Why we exist</p>
      <h2 class="h1 reveal">${hl('WE BRING THE SOURCE *closer.*')}</h2>
      <p class="reveal">Good dates and dry fruits are decided long before they are packed. They are decided at the source: which orchard, which harvest, which grade.</p>
      <p class="reveal">So that is where we start. We select at origin, import directly, and every lot is sorted, graded and packed before it reaches you.</p>
      <p class="reveal">The packaging gets the same attention, because quality isn't just about what's inside the pack.</p>
    </div>
  </div>
</section>

<section class="sec bg-cream scallop">
  <div class="wrap">
    <header class="sec-head"><div><p class="eyebrow reveal">What we stand on</p><h2 class="h1 reveal">${hl('THREE *promises.*')}</h2></div></header>
    <div class="vcards">
      ${values.map((v, i) => `<div class="vcard reveal" style="--c:${v[2]}"><span class="vcard-top"><em>${no(i + 1)}</em>${icon2(v[3])}</span><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p></div>`).join('')}
    </div>
  </div>
</section>


<section class="sec bg-cocoa coords scallop">
  <div class="wrap coords-grid">
    <div>
      <p class="eyebrow reveal">How it is packed</p>
      <p class="coords-num reveal">Sorted. Graded. Sealed.</p>
      <p class="lead reveal">Zunera is packed at units across India, and every pack is sorted, graded and sealed to the same standard.</p>
      <a class="btn btn-saffron reveal" href="${root}contact.html">Get in touch ${go}</a>
    </div>
    <div class="reveal">${site.hasFloorPhoto
      ? `<figure class="taped taped-wide"><img src="${root}assets/img/packing-floor.jpg" alt="A Zunera sorting and packing floor" loading="lazy"></figure>`
      : `<figure class="taped taped-wide"><img src="${root}assets/carton/carton-front.jpg" alt="Front panel of the Zunera bulk carton" width="1492" height="1011" loading="lazy"></figure>`}</div>
  </div>
</section>`;
}

/* ---------- trade ---------- */

function trade({ site, products, root }) {
  const supply = [
    ['Bulk packs', 'Printed cartons for wholesale and kitchens. Clearly labelled, built to stack and travel.', '#E2A93B', 'pack'],
    ['Retail-ready packs', 'Pouches and boxes, ready for your shelf or counter.', '#AEBB6E', 'quality'],
    ['Gifting programmes', 'Gift boxes for festivals, weddings and corporate orders.', '#F0C9A8', 'gifting']
  ];
  const who = ['Retailers', 'Wholesalers & distributors', 'Hotels, restaurants & caterers', 'Sweet makers & bakeries', 'Corporate gifting teams'];
  return `
<section class="sec bg-sand phero trade-hero">
  <div class="wrap trade-hero-grid">
    <div>
      <p class="eyebrow reveal">Trade &amp; bulk</p>
      <h1 class="mega reveal">${hl('BULK PACK FOR *trade.*')}</h1>
      <p class="lead reveal">We import, sort and pack dates and dry fruits for partners who need consistent grades and dependable supply.</p>
      <div class="btn-row reveal">
        <a class="btn btn-primary btn-lg" href="${root}enquiry.html?type=trade">Send a trade enquiry ${go}</a>
        <a class="btn btn-cream btn-lg" href="https://wa.me/${esc(site.contact.whatsapp)}" target="_blank" rel="noopener">WhatsApp us</a>
      </div>
    </div>
    <div class="carton-stack reveal">
      <img class="carton-a" src="${root}assets/carton/carton-front.jpg" alt="Front panel of the Zunera bulk carton" width="1492" height="1011">
      <img class="carton-b" src="${root}assets/carton/carton-side-contact.jpg" alt="Side panel of the Zunera bulk carton with FSSAI, GST and contact details" width="507" height="692" loading="lazy">
      ${burst('Bulk', 'pack', 'burst-terra carton-burst')}
    </div>
  </div>
</section>

<section class="sec bg-cream scallop">
  <div class="wrap">
    <header class="sec-head">
      <div><p class="eyebrow reveal">What we supply</p><h2 class="h1 reveal">${hl('THREE FORMATS, ONE *source.*')}</h2></div>
      <p class="lead reveal">Tell us what you sell and how you sell it. We will suggest the format that suits the product and the purpose.</p>
    </header>
    <div class="vcards">
      ${supply.map((s, i) => `<div class="vcard reveal" style="--c:${s[2]}"><span class="vcard-top"><em>${no(i + 1)}</em>${icon2(s[3])}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="sec bg-olive tight whoband scallop">
  <div class="wrap whoband-grid">
    <div class="reveal">
      <p class="eyebrow">Who we work with</p>
      <ul class="who-list">${who.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
    </div>
    <div class="reveal">
      <p class="eyebrow">One team, origin to dispatch</p>
      ${processStrip(site.steps, 'strip-lg')}
      <p class="lead">We follow every step, so the grade you approve is the grade you receive. <a class="inline-link" href="${root}index.html#journey">See how it comes together</a></p>
    </div>
  </div>
</section>

<section class="sec bg-sand scallop">
  <div class="wrap">
    <header class="sec-head"><div><p class="eyebrow reveal">Available for trade</p><h2 class="h1 reveal">${hl('THE *range.*')}</h2></div></header>
    <div class="table-card reveal">
      <table class="trade-table">
        <thead><tr><th>Product</th><th>Origin</th><th>Retail packs</th><th>Bulk</th><th><span class="sr">Enquire</span></th></tr></thead>
        <tbody>
          ${products.map((p) => `<tr>
            <td><a class="tt-name" href="${root}products/${p.slug}.html"><span class="tt-dot" style="${tone(p)}">${fruit(p.slug)}</span>${esc(p.name)}</a></td>
            <td data-label="Origin">${esc(p.origin)}</td>
            <td data-label="Retail packs">${p.sizes.map(esc).join(', ')}</td>
            <td data-label="Bulk">Carton, on enquiry</td>
            <td><a class="text-link" href="${root}enquiry.html?type=trade&amp;product=${p.slug}">Enquire ${go}</a></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="btn-row center-row reveal">
      <a class="btn btn-primary btn-lg" href="${root}enquiry.html?type=trade">Send a trade enquiry ${go}</a>
    </div>
  </div>
</section>`;
}

/* ---------- corporate gifting ---------- */

function gifting({ site, products, root }) {
  const bySlug = (s) => products.find((p) => p.slug === s);
  const wa = `https://wa.me/${esc(site.contact.whatsapp)}?text=${encodeURIComponent("Hi Zunera, I'd like to talk about corporate gifting.")}`;
  const custom = [
    ['Boxes from scratch', 'Want something new? We design and make a box just for you: size, colour, finish and inserts.', '#E2A93B', 'pack'],
    ['Our gift boxes', 'Or start with the gold and green Zunera gift boxes, ready to fill and send.', '#AEBB6E', 'gifting'],
    ['Your logo', 'Your company logo on the box, the sleeve or the seal.', '#F0C9A8', 'tag'],
    ['The mix', 'Choose what goes inside from our dates and dry fruits, in any combination.', '#E7C9A0', 'kitchen'],
    ['A personal note', 'A message card in every box, written your way.', '#E3A68C', 'note'],
    ['Pan-India delivery', 'Delivered to one office, or to many addresses across India.', '#B9C48A', 'supply']
  ];
  const occasions = ['Diwali', 'Eid', 'Raksha Bandhan', 'New Year', 'Weddings', 'Client thank-yous', 'Team milestones', 'Events & conferences'];
  const steps = [
    ['Share the brief', 'The occasion, how many gifts, your budget and the date you need them by.', 'note'],
    ['Pick the details', 'We come back with box, mix and design options for you to choose from.', 'quality'],
    ['We make and pack', 'Boxes are made, branded, filled and sealed.', 'pack'],
    ['We deliver', 'To one address or many, anywhere in India.', 'supply']
  ];
  const fill = ['ajwa-dates', 'medjool-dates', 'sukkari-rutab-dates', 'almonds', 'cashews', 'pistachios', 'walnut-kernels', 'figs', 'apricots'].map(bySlug).filter(Boolean);
  return `
${pageHero({ bg: 'bg-plum', eyebrow: 'Corporate gifting', title: 'GIFTS, BUILT FROM *scratch.*', lead: 'Date and dry fruit gift boxes for festivals, clients and teams. Start with one of our boxes, or have us make yours from the ground up: the box, the mix, the logo and the note.',
    extra: `<div class="btn-row reveal"><a class="btn btn-saffron btn-lg" href="${root}enquiry.html?type=gifting">Plan your gifts ${go}</a><a class="btn btn-outline-light btn-lg" href="${wa}" target="_blank" rel="noopener">WhatsApp us</a></div>`,
    art: `<figure class="taped gift-photo"><img src="${root}assets/img/gift-boxes.jpg" alt="Gold and green Zunera date gift boxes on travertine" width="1400" height="939"></figure>${burst('Fully', 'custom', 'burst-saffron gift-burst')}${sparkle('sp sp-a')}${sparkle('sp sp-b')}` })}

<section class="sec bg-cream scallop">
  <div class="wrap">
    <header class="sec-head">
      <div><p class="eyebrow reveal">Make it yours</p><h2 class="h1 reveal">${hl('EVERYTHING CAN BE *customised.*')}</h2></div>
      <p class="lead reveal">Change one detail or all of them. Tell us what you have in mind and we will build the gift around it.</p>
    </header>
    <div class="vcards">
      ${custom.map((s, i) => `<div class="vcard reveal" style="--c:${s[2]}"><span class="vcard-top"><em>${no(i + 1)}</em>${icon2(s[3])}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="sec bg-olive tight whoband scallop">
  <div class="wrap">
    <p class="eyebrow reveal">Made for</p>
    <ul class="who-list reveal">${occasions.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
  </div>
</section>

<section class="sec bg-sand scallop">
  <div class="wrap">
    <header class="sec-head"><div><p class="eyebrow reveal">How it works</p><h2 class="h1 reveal">${hl('FROM BRIEF TO *doorstep.*')}</h2></div></header>
    <ol class="gsteps">
      ${steps.map((s, i) => `<li class="reveal"><span class="stop-disc">${icon2(s[2])}</span><em>${no(i + 1)}</em><strong>${esc(s[0])}</strong><span>${esc(s[1])}</span></li>`).join('')}
    </ol>
  </div>
</section>

<section class="sec bg-peach scallop">
  <div class="wrap">
    <header class="sec-head center"><p class="eyebrow reveal">What goes inside</p><h2 class="h1 reveal">${hl('FILL IT WITH THE *good stuff.*')}</h2></header>
    <div class="picks">
      ${fill.map((p) => `
      <a class="pick reveal" href="${root}products/${p.slug}.html" style="${tone(p)}">
        <span class="pick-art">${fruit(p.slug)}</span>
        <span class="pick-text"><strong>${esc(p.name)}</strong><small>${esc(p.short)}</small></span>
        ${go}
      </a>`).join('')}
    </div>
    <div class="btn-row center-row reveal"><a class="btn btn-cream btn-lg" href="${root}shop.html">See the whole range ${go}</a></div>
  </div>
</section>

<section class="sec bg-terra band scallop">
  <div class="wrap band-row">
    <div class="band-copy">
      <p class="eyebrow">Corporate gifting</p>
      <h2 class="h1">${hl("TELL US WHAT YOU'RE *planning.*")}</h2>
      ${flourish('flourish-left')}
      <p class="lead">Share the occasion, the numbers and the date. Our team replies within one working day.</p>
      <div class="btn-row">
        <a class="btn btn-saffron btn-lg" href="${root}enquiry.html?type=gifting">Send a gifting enquiry ${go}</a>
        <a class="btn btn-outline-light btn-lg" href="${wa}" target="_blank" rel="noopener">WhatsApp us</a>
      </div>
    </div>
    <div class="band-art">${icon2('gifting', 'band-box')}${icon2('note', 'band-truck')}${burst('Reply in', '1 working day', 'burst-saffron')}</div>
  </div>
</section>`;
}

/* ---------- recipes ---------- */

const recipeArt = (r, cls = '') => `<span class="rc-art ${cls}">${r.products.slice(0, 3).map((s) => fruit(s)).join('')}</span>`;

/* cls: '' for a normal card, ' rc-feature' for the large lead card, ' rc-feature rc-wide' for a full-width card */
const recipeCard = (r, root, cls = '') => `
<a class="pc rc reveal${cls}" href="${root}recipes/${r.slug}.html" data-cat="${esc(r.category.toLowerCase())}" style="${tone(r)}">
  <span class="pc-top"><span class="pc-origin">${esc(r.category)}</span><span class="rc-time">${esc(r.prep.split(',')[0])}</span></span>
  ${r.image
    ? `<span class="pc-photo rc-photo"><img src="${root}${r.image}" alt="${esc(r.name)}" loading="lazy" width="1200" height="1200">${fruit(r.products[0])}</span>`
    : recipeArt(r)}
  <span class="rc-body">
    <span class="pc-name">${hl(r.title)}</span>
    <span class="pc-short">${esc(r.intro)}</span>
    <span class="pc-cta">Read the recipe ${go}</span>
  </span>
</a>`;

function recipes({ recipes, root }) {
  const cats = [...new Set(recipes.map((r) => r.category))];
  const filters = `
    <div class="filters reveal" role="group" aria-label="Filter recipes">
      <button type="button" class="chip-btn" aria-pressed="true" data-filter="all">All</button>
      ${cats.map((c) => `<button type="button" class="chip-btn" aria-pressed="false" data-filter="${esc(c.toLowerCase())}">${esc(c)}</button>`).join('')}
    </div>`;
  return `
${pageHero({ bg: 'bg-peach', eyebrow: 'Recipes', title: 'COOK WITH *Zunera.*', lead: 'Simple recipes for everyday breakfasts, festive sweets and everything in between, all made with Zunera dates and dry fruits.', extra: filters, art: `<div class="phero-ico">${icon2('cook')}</div>${sparkle('sp sp-a')}${sparkle('sp sp-b')}` })}
<section class="sec bg-cream tight scallop">
  <div class="wrap">
    <div class="grid three rc-grid" data-shop-grid>
      ${recipes.map((r, i) => {
        /* The first card is large (2 columns). The last card stretches so the final row has no gap. */
        const rem = (recipes.length + 1) % 3, last = i === recipes.length - 1 && i > 0;
        return recipeCard(r, root, i === 0 ? ' rc-feature' : last && rem === 1 ? ' rc-feature rc-wide' : last && rem === 2 ? ' rc-feature' : '');
      }).join('')}
    </div>
  </div>
</section>`;
}

function recipe({ recipes, products, root, r }) {
  const bySlug = (s) => products.find((p) => p.slug === s);
  const used = r.products.map(bySlug).filter(Boolean);
  const i = recipes.indexOf(r);
  const more = [1, 2, 3].map((n) => recipes[(i + n) % recipes.length]).filter((x) => x !== r);
  return `
<section class="sec pdp recipe-hero" style="${tone(r)}">
  <span class="pdp-word" aria-hidden="true">${esc(r.category)}</span>
  <div class="wrap pdp-grid">
    <div class="pdp-copy">
      <nav class="crumbs reveal" aria-label="Breadcrumb"><a href="${root}recipes.html">Recipes</a>${icon('chevron', 'crumb-chev')}<span>${esc(r.name)}</span></nav>
      <p class="pc-origin reveal">${esc(r.category)}</p>
      <h1 class="mega reveal">${hl(r.title)}</h1>
      <p class="lead reveal">${esc(r.intro)}</p>
      <div class="sizes reveal">
        <span class="tag">Prep: ${esc(r.prep)}</span><span class="tag">Cook: ${esc(r.cook)}</span><span class="tag">${esc(r.serves)}</span>
      </div>
      ${(r.sources || []).length ? `<p class="fineprint reveal">Recipe adapted from ${r.sources.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join(' and ')}.</p>` : ''}
    </div>
    <div class="pdp-art reveal">
      ${sparkle('sp sp-a')}${sparkle('sp sp-b')}
      ${r.image
        ? `<figure class="pdp-photo"><img src="${root}${r.image}" alt="${esc(r.name)}" width="1200" height="1200"></figure>${fruit(r.products[0], 'sticker')}`
        : recipeArt(r, 'rc-art-lg float')}
    </div>
  </div>
</section>

<section class="sec bg-cream notes-sec scallop">
  <div class="wrap recipe-grid">
    <aside class="ingredients reveal">
      <h2 class="h2">${hl('YOU WILL *need*')}</h2>
      <ul>${r.ingredients.map((x) => /:$/.test(x)
        ? `<li class="ing-head">${esc(x.slice(0, -1))}</li>`
        : `<li><label><input type="checkbox"><span>${esc(x)}</span></label></li>`).join('')}</ul>
      <p class="fineprint">Tick things off as you go.</p>
    </aside>
    <div>
      ${ruled('THE *method*', 'h2', 'reveal')}
      <ol class="enjoy-list">
        ${r.steps.map((s, n) => `<li class="reveal"><em>${no(n + 1)}</em><span>${esc(s)}</span></li>`).join('')}
      </ol>
      <div class="tipbox reveal"><strong>Good to know</strong><p>${esc(r.tip)}</p></div>
      ${(r.sources || []).length ? `<p class="source reveal">Adapted from ${r.sources.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join(' and ')}.</p>` : ''}
      ${r.image ? '' : `<div class="reveal"><div class="taped">${slot(r.name + ' photo', r.photoBrief)}</div></div>`}
    </div>
  </div>
</section>

<section class="sec bg-peach scallop">
  <div class="wrap">
    <header class="sec-head center"><p class="eyebrow reveal">Made with</p><h2 class="h1 reveal">${hl('FROM THE *pantry.*')}</h2></header>
    <div class="picks">
      ${used.map((p) => `
      <a class="pick reveal" href="${root}products/${p.slug}.html" style="${tone(p)}">
        <span class="pick-art">${fruit(p.slug)}</span>
        <span class="pick-text"><strong>${esc(p.name)}</strong><small>${esc(p.short)}</small></span>
        ${go}
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="sec bg-sand tight more scallop">
  <div class="wrap">
    <header class="sec-head">
      <h2 class="h1 reveal">${hl('MORE TO *cook.*')}</h2>
      <a class="btn btn-cream reveal" href="${root}recipes.html">All recipes ${go}</a>
    </header>
    <div class="grid three rc-grid">${more.map((m) => recipeCard(m, root)).join('')}</div>
  </div>
</section>`;
}

/* ---------- search ---------- */

function search({ root }) {
  return `
<section class="sec bg-sand phero search-page">
  <div class="wrap">
    <p class="eyebrow">Search</p>
    <h1 class="mega">${hl('FIND IT *fast.*')}</h1>
    <form class="search-form search-form-lg" action="${root}search.html" role="search" data-search-page>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
      <input type="search" name="q" placeholder="Try ajwa, badam, kheer or gifting" aria-label="Search" autocomplete="off" data-search-input>
    </form>
    <div class="search-results search-results-lg" data-search-results aria-live="polite"></div>
  </div>
</section>`;
}

/* ---------- newsletter ----------
   Each sign-up goes to a small Google script that writes one row into the private sheet
   "Newsletter sign-ups (Foodsy and Zunera)". Its address is newsletter.endpoint in content/site.json.
   While that is empty, build.js leaves out this page and every link to it. */

function newsletter({ site, root }) {
  const n = site.newsletter, c = site.contact;
  const mail = `<a href="mailto:${esc(c.email)}?subject=${encodeURIComponent('Unsubscribe from the newsletter')}">${esc(c.email)}</a>`;
  return `
${pageHero({ bg: 'bg-peach', eyebrow: 'Newsletter', title: 'NOTES FROM THE *source.*', lead: 'A short email from Foodsy Exports and Zunera, for people who cook with dates and dry fruits and people who sell them.', art: `<div class="phero-ico">${icon2('note')}</div>${sparkle('sp sp-a')}${sparkle('sp sp-b')}` })}
<section class="sec bg-sand tight scallop">
  <div class="wrap enquiry-grid">
    <form class="form reveal" action="${esc(n.endpoint)}" method="post" data-newsletter="signup" novalidate>
      <h2 class="h2">${hl('SIGN *up.*')}</h2>
      <input type="hidden" name="kind" value="signup">
      <input type="hidden" name="agreed" value="${esc(n.consent)}">
      <label class="field"><span>Email</span><input type="email" name="email" autocomplete="email" maxlength="254" required></label>
      <label class="field"><span>Name (optional)</span><input type="text" name="name" autocomplete="name" maxlength="80"></label>
      <fieldset class="news-who">
        <legend class="news-legend">I am a</legend>
        <div class="choice-row">
          <label class="choice"><input type="radio" name="who" value="Shopper" required><span>Shopper</span></label>
          <label class="choice"><input type="radio" name="who" value="Trade buyer"><span>Trade buyer</span></label>
        </div>
      </fieldset>
      <label class="news-trap" aria-hidden="true">Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label>
      <label class="consent"><input type="checkbox" name="ok" value="yes" required><span>${esc(n.consent)}</span></label>
      <p class="form-error" role="alert" data-form-error hidden><span class="err-dot" aria-hidden="true">!</span><span data-form-error-text></span></p>
      <div class="btn-row"><button class="btn btn-primary btn-lg" type="submit">Sign up ${go}</button></div>
      <p class="fineprint">We keep these details in a private list and use them only to send you the newsletter. See our <a href="${root}privacy.html">privacy policy</a>.</p>
    </form>
    <aside class="panel enquiry-aside news-aside reveal">
      ${ruled("WHAT'S *inside*", 'h2', 'ruled-sm on-dark')}
      <ul class="next-list">
        <li>${icon2('quality')}<span>Dates and dry fruits worth knowing, and how to tell them apart.</span></li>
        <li>${icon2('kitchen')}<span>A recipe to cook with them.</span></li>
        <li>${icon2('pack')}<span>For trade buyers: seasons to plan for, and pack formats.</span></li>
      </ul>
      <p class="panel-note">To stop at any time, use the <a href="#unsubscribe">unsubscribe form</a> below.</p>
    </aside>
  </div>
</section>
<section class="sec bg-cream tight scallop" id="unsubscribe">
  <div class="wrap news-stop">
    <form class="form" action="${esc(n.endpoint)}" method="post" data-newsletter="stop" novalidate>
      <h2 class="h2">${hl('UNSUBSCRIBE *here.*')}</h2>
      <input type="hidden" name="kind" value="stop">
      <label class="field"><span>Email you signed up with</span><input type="email" name="email" autocomplete="email" maxlength="254" required></label>
      <p class="form-error" role="alert" data-form-error hidden><span class="err-dot" aria-hidden="true">!</span><span data-form-error-text></span></p>
      <div class="btn-row"><button class="btn btn-cream btn-lg" type="submit">Unsubscribe</button></div>
      <p class="fineprint">Or email ${mail} with the word Unsubscribe.</p>
    </form>
  </div>
</section>`;
}

/* ---------- privacy ---------- */

function privacy({ site }) {
  const c = site.contact;
  const news = !!(site.newsletter && site.newsletter.endpoint);
  const sections = [
    ['Who we are', `<p>Zunera is a brand of ${esc(site.legal.company)}, ${esc(c.addressLines.slice(1).join(', '))}. This policy covers the website eatzunera.com and explains what information we receive through it and how we use it.</p>`],
    ['What this website collects', `<p>You can browse the whole site without giving us any personal information. There are no accounts and no checkout: products are sold through Amazon.</p>
      <p>Our contact and enquiry forms do not send anything to our servers. When you press a send button, your message opens in WhatsApp or in your own email app, already filled in, and you decide whether to send it. If you do, WhatsApp or your email provider carries it to us, and we receive what you chose to include, such as your name, phone number, email address, company, city and message.</p>
      <p>We need only your name and one way to reach you, a phone number or an email address. Everything else on the forms is optional.</p>
      <p>The site search runs in your browser. If you open the full results page, your search words become part of the page address, which our host may record like any other page visit.</p>`],
    ...(news ? [['Newsletter', `<p>If you sign up for our newsletter, we record your email address, your name if you give it, whether you are a shopper or a trade buyer, the date, and the consent wording you agreed to. We use this only to send you the newsletter.</p>
      <p>The sign-up form sends these details to a private Google Sheet in our company's Google account. Google stores them for us, under <a class="inline-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's privacy policy</a>.</p>
      <p>You can stop at any time with the <a class="inline-link" href="newsletter.html#unsubscribe">unsubscribe form</a>, or by emailing us. After you unsubscribe, we keep your address marked as unsubscribed so that we do not write to you again. Ask us to delete it and we will.</p>`]] : []),
    ['Cookies and tracking', `<p>This website does not set cookies and does not use analytics, advertising or tracking tools. Our fonts, images and Instagram pictures are served from our own site. That is why you do not see a cookie banner. If this ever changes, we will update this page first and ask for your choice where one is needed.</p>`],
    ['Hosting', `<p>The site is hosted on GitHub Pages. Like any web host, GitHub may record basic technical information, such as your IP address, to keep the service running securely. You can read <a class="inline-link" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub's privacy statement</a>.</p>`],
    ['Other websites', `<p>Links to Amazon, WhatsApp, Instagram and other sites take you to services with their own privacy policies. We are not responsible for how they handle your information.</p>`],
    ['How we use your information', `<p>We use the details you send us only to reply to you, to prepare quotations, samples and orders, and to keep the business records we are required to keep by law, such as tax and food-safety records.</p>`],
    ['Sharing', `<p>We do not sell or rent your personal information. We share it only where needed to complete what you asked for, for example with a courier delivering your order, or where the law requires us to.</p>`],
    ['How long we keep it', `<p>We keep your messages for as long as we need them to respond to you and to meet our legal and accounting obligations, and then delete them.</p>`],
    ['Your rights', `<p>You can ask us what personal information we hold about you, ask us to correct or delete it, and withdraw any consent you have given. These are the rights set out in India's Digital Personal Data Protection Act, 2023. Email us at <a class="inline-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a> and we will respond. Our <a class="inline-link" href="data-deletion.html">data deletion page</a> explains how to ask us to delete your information.</p>`],
    ['Children', `<p>This website is not directed at children, and we do not knowingly collect personal information from anyone under 18. If you are under 18, please ask a parent or guardian to contact us for you.</p>`],
    ['Questions and grievances', `<p>For any question or complaint about your personal information, contact us:</p>
      <p>${c.addressLines.map(esc).join('<br>')}<br>Email: <a class="inline-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a><br>Phone: ${esc(c.whatsappDisplay)}</p>`],
    ['Changes to this policy', `<p>If this policy changes, the new version will be posted on this page with a new date.</p>`]
  ];
  return `
${pageHero({ eyebrow: 'Privacy policy', title: 'YOUR INFORMATION, *respected.*', lead: 'Last updated 27 December 2026.' })}
<section class="sec bg-cream scallop">
  <div class="wrap prose">
    ${sections.map((s) => `<h2 class="h2"${s[0] === 'Cookies and tracking' ? ' id="cookies"' : ''}>${esc(s[0])}</h2>${s[1]}`).join('\n    ')}
  </div>
</section>`;
}

/* ---------- data deletion (required by Meta for apps that use Facebook or Instagram data) ---------- */

function dataDeletion({ site, root }) {
  const c = site.contact;
  const news = !!(site.newsletter && site.newsletter.endpoint);
  return `
${pageHero({ eyebrow: 'Data deletion', title: 'DELETING YOUR *data.*', lead: 'How to ask us to delete any information we hold about you. Last updated 27 December 2026.' })}
<section class="sec bg-cream">
  <div class="wrap prose">
    <h2 class="h2">What we hold</h2>
    <p>eatzunera.com does not have accounts or logins, and does not store personal information on its own. The only Facebook or Instagram data our website uses is the public posts from our own Instagram account, @eatzunera, which we show on our home page. The website does not collect or store data about people who visit it or interact with our posts${news ? ', apart from what you give us if you sign up for our newsletter' : ''}.</p>
    <p>If you have contacted us by WhatsApp, email or phone, we hold the details you chose to send us, such as your name, phone number and message.</p>${news ? `
    <p>If you signed up for our <a class="inline-link" href="${root}newsletter.html">newsletter</a>, we hold your email address, your name if you gave it, whether you are a shopper or a trade buyer, the date and what you agreed to.</p>` : ''}
    <h2 class="h2">How to ask for deletion</h2>
    <p>Email <a class="inline-link" href="mailto:${esc(c.email)}?subject=${encodeURIComponent('Data deletion request')}">${esc(c.email)}</a> with the subject "Data deletion request". Tell us the name and the phone number or email address you used to contact us, so we can find your details.</p>
    <p>We will confirm that we have received your request, delete your personal information within 30 days, and write back to confirm when it is done. We may keep records that the law requires us to keep, such as tax invoices, and will tell you if that applies.</p>
    <h2 class="h2">Removing our app's access</h2>
    <p>You can also remove access for any app connected to your Facebook or Instagram account at any time, in Facebook under Settings and privacy, then Settings, then Apps and websites.</p>
    <h2 class="h2">Questions</h2>
    <p>${c.addressLines.map(esc).join('<br>')}<br>Email: <a class="inline-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a><br>Phone: ${esc(c.whatsappDisplay)}</p>
    <p>See also our <a class="inline-link" href="${root}privacy.html">privacy policy</a>.</p>
  </div>
</section>`;
}

/* ---------- returns and complaints ---------- */

function returns({ site, root }) {
  const c = site.contact;
  const mail = `<a class="inline-link" href="mailto:${esc(c.email)}?subject=${encodeURIComponent('Problem with my Zunera pack')}">${esc(c.email)}</a>`;
  return `
${pageHero({ eyebrow: 'Returns & complaints', title: 'SOMETHING NOT *right?*', lead: 'If a pack reaches you damaged, or is not what it should be, email us and we will look into it.' })}
<section class="sec bg-cream">
  <div class="wrap prose">
    <h2 class="h2">What to do</h2>
    <p>Email ${mail} and tell us what is wrong. Please include:</p>
    <ul>
      <li>your name and a phone number or email address we can reply to</li>
      <li>your order details: the product, where you bought it and when</li>
      <li>a photo of the problem, and one of the label on the pack</li>
    </ul>
    <p>Please keep the pack and what is left in it while we look into it. If anything looks or smells wrong, do not eat it.</p>
    <h2 class="h2">What happens next</h2>
    <p>We review each case, using the details and photos you send.</p>
    <h2 class="h2">Bought on Amazon or in a shop?</h2>
    <p>You can write to us in the same way. You can also raise it with the seller you bought from, who may have a returns process of their own.</p>
    <h2 class="h2">Bulk and gifting orders</h2>
    <p>Send us the same details, with your quotation or invoice number.</p>
    <h2 class="h2">Your rights</h2>
    <p>Nothing on this page takes away the rights you have under Indian consumer law.</p>
    <h2 class="h2">Who you are dealing with</h2>
    <p>${c.addressLines.map(esc).join('<br>')}<br>Email: ${mail}<br>Phone: ${esc(c.whatsappDisplay)}<br>${esc(c.hours)}</p>
    <p>For a question about your personal information, see our <a class="inline-link" href="${root}privacy.html">privacy policy</a>.</p>
  </div>
</section>`;
}

/* ---------- terms of use ---------- */

function terms({ site, root }) {
  const c = site.contact;
  const sections = [
    ['Who we are', `<p>eatzunera.com is the website of Zunera, a brand of ${esc(site.legal.company)}, ${esc(c.addressLines.slice(1).join(', '))}. FSSAI No. ${esc(site.legal.fssai)}. GST ${esc(site.legal.gst)}. By using this website you agree to these terms.</p>`],
    ['What this website is for', `<p>The site shows our range and lets you contact us. You cannot place an order or pay here, and nothing on it is an offer to sell at a particular price.</p>`],
    ['Buying our products', `<p>Our Amazon links open Amazon, where the price, delivery and payment terms are the ones shown there by Amazon and the seller. For bulk and gifting, an enquiry is a request for information, not an order. We settle the products, quantity, price and delivery with you directly.</p>`],
    ['Product information', `<p>We take care to describe products correctly. Dates, nuts and dried fruit are farm produce, so size, colour and taste vary from lot to lot, and photos and drawings are a guide. Always read the label on the pack you receive. Where the label and this website differ, go by the label.</p>`],
    ['Allergies and recipes', `<p>Our range includes almonds, cashews, pistachios and walnuts. If you have a food allergy, read the pack label and ask us before you eat or serve a product. Recipes are ideas for home cooking and are not dietary or medical advice.</p>`],
    ['If something is wrong with a pack', `<p>See <a class="inline-link" href="${root}returns.html">returns and complaints</a>.</p>`],
    ['Our name and content', `<p>The Zunera name, logo and packaging are ours. Please ask us before you copy text or pictures from this site for anything other than personal use.</p>`],
    ['Links to other websites', `<p>We link to sites such as Amazon, WhatsApp, Instagram and the sources of our recipes. We do not control them and are not responsible for what they show or do.</p>`],
    ['The law that applies', `<p>Indian law applies to these terms. Nothing in them limits a right you have under Indian consumer law.</p>`],
    ['Changes and questions', `<p>If these terms change, the new version will be posted here with a new date. For questions, email <a class="inline-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a> or call ${esc(c.whatsappDisplay)}.</p>`]
  ];
  return `
${pageHero({ eyebrow: 'Terms of use', title: 'THE *terms.*', lead: 'Last updated 27 December 2026.' })}
<section class="sec bg-cream">
  <div class="wrap prose">
    ${sections.map((s) => `<h2 class="h2">${esc(s[0])}</h2>${s[1]}`).join('\n    ')}
  </div>
</section>`;
}

/* ---------- forms ---------- */

const formAttrs = (site) => `data-enquiry data-wa="${esc(site.contact.whatsapp)}" data-email="${esc(site.contact.email)}" novalidate`;

const sendButtons = `
  <p class="form-error" data-form-error role="alert" hidden><span class="err-dot" aria-hidden="true">!</span>Please add your name and a phone number or email so we can reply.</p>
  <div class="btn-row">
    <button class="btn btn-primary btn-lg" type="submit" data-send="whatsapp">Send on WhatsApp ${go}</button>
    <button class="btn btn-cream btn-lg" type="submit" data-send="email">Send by email</button>
  </div>
  <p class="fineprint">Sending opens WhatsApp or your email app with the message filled in. Nothing is stored on this website.</p>
  <p class="fineprint">We use what you send only to reply to you and handle your request. See our <a href="privacy.html">privacy policy</a>.</p>`;

function contact({ site, root }) {
  const c = site.contact;
  return `
${pageHero({ bg: 'bg-saffron', eyebrow: 'Contact us', title: "LET'S *talk.*", lead: 'A question about an order, a product or a partnership. We reply within one working day.', art: `<div class="phero-ico">${icon2('chai')}</div>${sparkle('sp sp-a')}${sparkle('sp sp-b')}` })}
<section class="sec bg-sand tight scallop">
  <div class="wrap contact-grid">
    <div class="panel reveal">
      <div class="info-block">
        <p class="info-label">Imported and Distributed by:</p>
        <p>${c.addressLines.map(esc).join('<br>')}</p>
      </div>
      <div class="info-block">
        <p class="info-label">Marketed by:</p>
        <p>Zunera (${esc(site.social.instagramHandle)})</p>
      </div>
      <ul class="contacts contacts-lg">
        <li><a href="https://wa.me/${esc(c.whatsapp)}" target="_blank" rel="noopener">${icon('phone')}<span>${esc(c.whatsappDisplay)}</span><small>WhatsApp</small></a></li>
        <li><a href="tel:${esc(c.phone2Link)}">${icon('phone')}<span>${esc(c.phone2)}</span><small>Call</small></a></li>
        <li><a href="mailto:${esc(c.email)}">${icon('mail')}<span>${esc(c.email)}</span></a></li>
        <li><a href="https://${esc(c.website)}" target="_blank" rel="noopener">${icon('globe')}<span>${esc(c.website)}</span></a></li>
      </ul>
      <p class="panel-note">${esc(c.hours)}</p>
      <div class="statutory"><span>FSSAI No. ${esc(site.legal.fssai)}</span><span>GST Number: ${esc(site.legal.gst)}</span></div>
      ${followPill(site, 'follow-cream')}
    </div>
    <form class="form reveal" ${formAttrs(site)} data-subject="Message from eatzunera.com">
      <h2 class="h2">${hl('SEND A *message.*')}</h2>
      <div class="field-row">
        <label class="field"><span>Your name</span><input type="text" name="Name" autocomplete="name" required></label>
        <label class="field"><span>Phone or WhatsApp</span><input type="tel" name="Phone" autocomplete="tel"></label>
      </div>
      <label class="field"><span>Email</span><input type="email" name="Email" autocomplete="email"></label>
      <label class="field"><span>How can we help? <i>Optional</i></span><textarea name="Message" rows="5"></textarea></label>
      ${sendButtons}
      <p class="fineprint">Buying in bulk? The <a href="${root}enquiry.html">enquiry form</a> asks the right questions. Problem with a pack? See <a href="${root}returns.html">returns and complaints</a>.</p>
    </form>
  </div>
</section>`;
}

function enquiry({ site, products, root }) {
  const types = [['trade', 'Trade & bulk'], ['gifting', 'Corporate gifting'], ['retail', 'Retail & distribution'], ['general', 'Something else']];
  const qty = ['Not sure yet', 'Under 25 kg', '25 to 100 kg', '100 to 500 kg', '500 kg and above'];
  return `
${pageHero({ bg: 'bg-pistachio', eyebrow: 'Enquiry form', title: 'TELL US WHAT YOU *need.*', lead: 'Share a few details and our trade desk will come back with availability, formats and pricing within one working day.', art: `<div class="phero-ico">${icon2('pack')}</div>${sparkle('sp sp-a')}${sparkle('sp sp-b')}` })}
<section class="sec bg-sand tight scallop">
  <div class="wrap enquiry-grid">
    <form class="form reveal" ${formAttrs(site)} data-subject="Enquiry from eatzunera.com">
      <fieldset>
        <legend><em>01</em>What is this about?</legend>
        <div class="choice-row">
          ${types.map((t, i) => `<label class="choice"><input type="radio" name="Enquiry type" value="${esc(t[1])}" data-type="${t[0]}"${i === 0 ? ' checked' : ''}><span>${esc(t[1])}</span></label>`).join('')}
        </div>
      </fieldset>
      <fieldset>
        <legend><em>02</em>Which products?</legend>
        <div class="choice-row">
          ${site.categories.map((c) => `<p class="choice-group">${esc(c.label)}</p>${products.filter((p) => p.category === c.id).map((p) => `<label class="choice choice-fruit"><input type="checkbox" name="Products" value="${esc(p.name)}" data-product="${p.slug}"><span>${fruit(p.slug)}${esc(p.name)}</span></label>`).join('')}`).join('')}
        </div>
        <label class="field"><span>Approximate quantity</span>
          <select name="Quantity">${qty.map((q) => `<option>${esc(q)}</option>`).join('')}</select>
        </label>
      </fieldset>
      <fieldset>
        <legend><em>03</em>About you</legend>
        <div class="field-row">
          <label class="field"><span>Your name</span><input type="text" name="Name" autocomplete="name" required></label>
          <label class="field"><span>Company or shop <i>Optional</i></span><input type="text" name="Company" autocomplete="organization"></label>
        </div>
        <div class="field-row">
          <label class="field"><span>Phone or WhatsApp</span><input type="tel" name="Phone" autocomplete="tel"></label>
          <label class="field"><span>Email</span><input type="email" name="Email" autocomplete="email"></label>
        </div>
        <label class="field"><span>City <i>Optional</i></span><input type="text" name="City" autocomplete="address-level2"></label>
        <label class="field"><span>Anything else we should know? <i>Optional</i></span><textarea name="Message" rows="4" placeholder="Grades, pack format, delivery date"></textarea></label>
      </fieldset>
      ${sendButtons}
    </form>
    <aside class="panel enquiry-aside reveal">
      ${ruled('WHAT HAPPENS *next*', 'h2', 'ruled-sm on-dark')}
      <ol class="next-list">
        <li>${icon2('quality')}<span>We read your enquiry and check stock and grades.</span></li>
        <li>${icon2('pack')}<span>You receive formats, quantities and a quotation.</span></li>
        <li>${icon2('supply')}<span>Samples and dispatch are arranged once you approve.</span></li>
      </ol>
      <p class="panel-note">Prefer to talk? WhatsApp <a href="https://wa.me/${esc(site.contact.whatsapp)}" target="_blank" rel="noopener">${esc(site.contact.whatsappDisplay)}</a>, ${esc(site.contact.hours)}.</p>
    </aside>
  </div>
</section>`;
}

function notFound({ root }) {
  return `
${pageHero({ bg: 'bg-peach', eyebrow: 'Page not found', title: 'THIS SHELF IS *empty.*', lead: 'The page you were looking for has moved or never existed. The good stuff is one step away.', art: pile(['cashews', 'raisins']), extra: `<div class="btn-row reveal"><a class="btn btn-primary btn-lg" href="${root}shop.html">Explore the range ${go}</a><a class="btn btn-cream btn-lg" href="${root}index.html">Back to home</a></div>` })}`;
}

module.exports = { returns, terms, newsletter, home, shop, product, about, trade, gifting, recipes, recipe, contact, enquiry, notFound, search, privacy, dataDeletion };
