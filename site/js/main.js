/* Zunera — small, dependency-free interactions. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Year in the footer */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Header hairline once the page scrolls */
  var header = $('[data-header]');
  var onScroll = function () { if (header) header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var toggle = $('[data-nav-toggle]');
  var drawer = $('[data-drawer]');
  if (toggle && drawer) {
    var setMenu = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
      document.body.classList.toggle('menu-open', open);
    };
    toggle.addEventListener('click', function () { setMenu(drawer.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) { setMenu(false); toggle.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1020) setMenu(false); });
  }

  /* Home: date finder. One bite and one sweetness at a time; dates that do not fit fade back. */
  var finder = $('[data-finder-box]');
  if (finder) {
    finder.hidden = false;
    var wall = $$('[data-date-wall] > li'), count = $('[data-finder-count]'), want = { bite: '', sweet: '' };
    var sift = function () {
      var n = 0;
      wall.forEach(function (li) {
        var fits = (!want.bite || li.getAttribute('data-bite').split(' ').indexOf(want.bite) > -1) && (!want.sweet || li.getAttribute('data-sweet') === want.sweet);
        li.classList.toggle('off', !fits);
        if (fits) n++;
      });
      /* Dates that fit move to the front, so nobody has to scroll to find them */
      var list = wall[0].parentNode;
      wall.filter(function (li) { return !li.classList.contains('off'); }).concat(wall.filter(function (li) { return li.classList.contains('off'); }))
        .forEach(function (li) { list.appendChild(li); });
      count.textContent = !want.bite && !want.sweet ? '' : n === 0 ? 'None fit both. Try clearing one.' : n === 1 ? '1 date fits.' : n + ' dates fit.';
    };
    $$('[data-finder]', finder).forEach(function (b) {
      b.addEventListener('click', function () {
        var g = b.getAttribute('data-finder'), v = b.getAttribute('data-value');
        want[g] = want[g] === v ? '' : v;
        $$('[data-finder="' + g + '"]', finder).forEach(function (o) { o.setAttribute('aria-pressed', String(o.getAttribute('data-value') === want[g])); });
        sift();
      });
    });
  }

  /* Recipes: category filter */
  var filters = $('[data-filters]');
  if (filters) {
    filters.hidden = false;
    var chips = $$('[data-filter]', filters), cards = $$('[data-filter-grid] > li'), told = $('[data-filter-count]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter'), n = 0;
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        cards.forEach(function (li) { li.hidden = !(f === 'all' || li.getAttribute('data-cat') === f); if (!li.hidden) n++; });
        if (told) told.textContent = n + (n === 1 ? ' recipe' : ' recipes');
      });
    });
  }

  /* Product page: the pack you choose goes into the WhatsApp message */
  var order = $('[data-order]');
  if (order) {
    order.addEventListener('submit', function (e) { e.preventDefault(); });
    var setOrder = function () {
      var picked = $('input[name="size"]:checked', order), name = order.getAttribute('data-name');
      var text = picked && picked.value === 'bulk' ? "Hi Zunera, I'd like to ask about " + name + ' in a bulk carton.'
        : "Hi Zunera, I'd like to order " + name + (picked ? ' (' + picked.value + ')' : '') + '.';
      $$('[data-order-link]').forEach(function (a) { a.href = 'https://wa.me/' + order.getAttribute('data-wa') + '?text=' + encodeURIComponent(text); });
    };
    order.addEventListener('change', setOrder);
    setOrder();
    /* On phones, an order bar appears once the main button has scrolled away */
    var bar = $('[data-order-bar]'), main = $('[data-order-main]');
    if (bar && main) {
      var check = function () {
        var on = main.getBoundingClientRect().bottom < 0;
        if (on === bar.classList.contains('show')) return;
        bar.classList.toggle('show', on);
        bar.setAttribute('aria-hidden', String(!on));
        $('a', bar).tabIndex = on ? 0 : -1;
      };
      window.addEventListener('scroll', check, { passive: true });
      window.addEventListener('resize', check);
      check();
    }
  }

  /* Forms: build a message and hand it to WhatsApp or the email app. Nothing is stored. */
  $$('form[data-enquiry]').forEach(function (form) {
    /* Pre-select from links like enquiry.html?type=trade&product=almonds */
    var params = new URLSearchParams(window.location.search);
    var type = params.get('type');
    var product = params.get('product');
    if (type) { var r = $('input[data-type="' + type.replace(/[^a-z]/g, '') + '"]', form); if (r) r.checked = true; }
    if (product) { var c = $('input[data-product="' + product.replace(/[^a-z-]/g, '') + '"]', form); if (c) c.checked = true; }

    var channel = 'whatsapp';
    $$('[data-send]', form).forEach(function (b) {
      b.addEventListener('click', function () { channel = b.getAttribute('data-send'); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {};
      $$('input, select, textarea', form).forEach(function (el) {
        if (!el.name) return;
        if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return;
        var v = el.value.trim();
        if (!v) return;
        data[el.name] = data[el.name] ? data[el.name] + ', ' + v : v;
      });
      var error = $('[data-form-error]', form);
      var name = $('[name="Name"]', form), phone = $('[name="Phone"]', form), email = $('[name="Email"]', form);
      var badMail = data.Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.Email);
      var bad = !data.Name ? name : badMail ? email : !data.Phone && !data.Email ? phone : null;
      [name, phone, email].forEach(function (el) { if (el) el.removeAttribute('aria-invalid'); });
      if (error) {
        error.hidden = !bad;
        error.textContent = bad === name ? 'Please add your name.' : bad === email ? 'That email address looks incomplete.' : bad ? 'Please add a phone number or an email so we can reply.' : '';
      }
      if (bad) { bad.setAttribute('aria-invalid', 'true'); bad.focus(); return; }

      var subject = form.getAttribute('data-subject') || 'Enquiry from eatzunera.com';
      var lines = Object.keys(data).map(function (k) { return k + ': ' + data[k]; });
      var url;
      if (channel === 'email') {
        url = 'mailto:' + form.getAttribute('data-email') +
          '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(lines.join('\n'));
        window.location.href = url;
      } else {
        url = 'https://wa.me/' + form.getAttribute('data-wa') +
          '?text=' + encodeURIComponent('*' + subject + '*\n' + lines.join('\n'));
        window.open(url, '_blank', 'noopener');
      }
    });
  });

  /* Instagram reels: play silently on a loop while on screen, pause when scrolled away.
     Nothing loads until a reel is near the screen, and nothing moves for people who prefer less motion. */
  var reels = $$('video[data-autoplay]');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reels.length && !calm && 'IntersectionObserver' in window) {
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.35 });
    reels.forEach(function (v) { watcher.observe(v); });
  }

  /* Site search. The index (search-index.json) is built with the site and loaded only when needed. */
  var sheet = $('[data-search-sheet]');
  var root = sheet ? sheet.getAttribute('data-root') : '';
  var index = null, loading = null;
  var loadIndex = function () {
    if (index) return Promise.resolve(index);
    if (!loading) loading = fetch(root + 'search-index.json').then(function (r) { return r.json(); }).then(function (d) { index = d; return d; });
    return loading;
  };
  var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9& ]+/g, ' '); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var find = function (q) {
    var terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return index.map(function (row) {
      var title = ' ' + norm(row.t), names = ' ' + norm(row.n) + ' ', rest = ' ' + norm(row.k + ' ' + row.d + ' ' + row.x), score = 0;
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i], w = ' ' + t;
        if (names.indexOf(w + ' ') > -1) score += 12;
        else if (title.indexOf(w) > -1 || names.indexOf(w) > -1) score += 10;
        else if (title.indexOf(t) > -1) score += 6;
        else if (rest.indexOf(w) > -1) score += 3;
        else if (t.length > 3 && rest.indexOf(t) > -1) score += 1;
        else return null;
      }
      if (row.k !== 'Page' && row.k !== 'Recipe') score += 0.5;
      return { row: row, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).map(function (h) { return h.row; });
  };
  var render = function (box, q, limit) {
    if (!q.trim()) { box.innerHTML = ''; return; }
    loadIndex().then(function () {
      var hits = find(q), shown = limit ? hits.slice(0, limit) : hits;
      box.innerHTML = hits.length
        ? '<ul>' + shown.map(function (h) {
            return '<li><a href="' + root + h.u + '"><span class="kind">' + esc(h.k) + '</span><strong>' + esc(h.t) + '</strong><small>' + esc(h.d) + '</small></a></li>';
          }).join('') + '</ul>' + (limit && hits.length > limit ? '<a class="search-all" href="' + root + 'search.html?q=' + encodeURIComponent(q) + '">See all ' + hits.length + ' results</a>' : '')
        : '<p class="search-empty">Nothing found for “' + esc(q) + '”. Try a product, an ingredient or a recipe name.</p>';
    }).catch(function () { box.innerHTML = '<p class="search-empty">Search is not available right now.</p>'; });
  };
  var wire = function (form, limit) {
    var input = $('[data-search-input]', form.parentNode), box = $('[data-search-results]', form.parentNode);
    if (!input || !box) return null;
    var timer;
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { render(box, input.value, limit); }, 120); });
    /* In the pop-up, Enter opens the full results page; on the results page it just refreshes the list */
    if (!limit) form.addEventListener('submit', function (e) { e.preventDefault(); render(box, input.value, 0); history.replaceState(null, '', '?q=' + encodeURIComponent(input.value)); });
    return input;
  };
  if (sheet) {
    var sheetInput = wire($('form', sheet), 6);
    var opener = null;
    var openSearch = function () {
      opener = document.activeElement;
      sheet.hidden = false; document.body.classList.add('search-open');
      loadIndex(); setTimeout(function () { sheetInput.focus(); }, 60);
    };
    var closeSearch = function () {
      if (sheet.hidden) return;
      sheet.hidden = true; document.body.classList.remove('search-open');
      if (opener && opener.focus) opener.focus();
    };
    /* Keep Tab inside the open search panel */
    sheet.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = $$('input, button, a[href]', sheet), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    $$('[data-search-open]').forEach(function (a) { a.addEventListener('click', function (e) { if ($('[data-search-page]')) return; e.preventDefault(); openSearch(); }); });
    $('[data-search-close]', sheet).addEventListener('click', closeSearch);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) closeSearch(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !sheet.hidden) closeSearch();
      if (e.key === '/' && sheet.hidden && !/input|textarea|select/i.test((document.activeElement || {}).tagName)) { e.preventDefault(); openSearch(); }
    });
  }
  var pageForm = $('[data-search-page]');
  if (pageForm) {
    var pageInput = wire(pageForm, 0);
    var q = new URLSearchParams(window.location.search).get('q') || '';
    if (pageInput) { pageInput.value = q; if (q) render($('[data-search-results]', pageForm.parentNode), q, 0); pageInput.focus(); }
  }
})();
