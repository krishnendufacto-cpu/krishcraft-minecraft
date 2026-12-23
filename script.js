/* ==========================================================
   KrishCraft.minecraft - script
   Ye file mods-data.js wali "mods" list padhti hai aur page par cards banati hai.
   Search, filters aur menu yahin se chalte hain.
   Naya mod jodne ke liye sirf mods-data.js edit karein, yahan kuch badalne ki zarurat nahi.

   FUTURE (abhi band hai, fake data nahi dikhaya gaya):
   - ratings / reviews      -> mods-data.js mein "rating" field, card par stars
   - featured / popular     -> "featured: true" wale mods upar ek alag row mein
   - galleries              -> "gallery" list, screenshot slider
   - version history        -> "history" list, purane versions ke download
   - creator profiles       -> creator ke naam par page
   - admin upload           -> ye GitHub Pages par seedha nahi hota; README.md dekhein
   ========================================================== */

(function () {
  'use strict';

  // Site ki categories. Yahi naam mods-data.js ke "category" mein likhne hain.
  var CATEGORIES = ['Add-ons', 'Behavior Packs', 'Resource Packs', 'Shaders', 'Maps', 'Other Content'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // mods-data.js se list lo. Agar file load na ho to khali list.
  var allMods = (typeof mods !== 'undefined' && Array.isArray(mods)) ? mods : [];

  // Sabse nayi file pehle (date ke hisaab se). Array.sort stable hota hai.
  var sorted = allMods.slice().sort(function (a, b) {
    var da = a.date || '';
    var db = b.date || '';
    if (da === db) return 0;
    return da < db ? 1 : -1;
  });

  var el = {
    search: document.getElementById('search'),
    version: document.getElementById('f-version'),
    category: document.getElementById('f-category'),
    format: document.getElementById('f-format'),
    reset: document.getElementById('reset'),
    grid: document.getElementById('grid'),
    count: document.getElementById('count'),
    empty: document.getElementById('empty'),
    emptyTitle: document.getElementById('empty-title'),
    emptyText: document.getElementById('empty-text'),
    navLinks: document.querySelectorAll('.nav-list [data-go]')
  };

  var state = { query: '', version: '', category: '', format: '' };

  // Agar phone par "reduced motion" on hai to video ki jagah sirf photo dikhayein
  var REDUCE_MOTION = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- small helpers ---------- */

  // "1.21.80" -> [1, 21, 80]
  function parseVersion(v) {
    return String(v || '0').split('.').map(function (n) {
      return parseInt(n, 10) || 0;
    });
  }

  // -1 agar a < b, 0 agar barabar, 1 agar a > b
  function compareVersion(a, b) {
    var A = parseVersion(a);
    var B = parseVersion(b);
    var len = Math.max(A.length, B.length);
    for (var i = 0; i < len; i++) {
      var x = A[i] || 0;
      var y = B[i] || 0;
      if (x !== y) return x < y ? -1 : 1;
    }
    return 0;
  }

  // "2026-11-12" -> "12 Nov 2026"
  function formatDate(iso) {
    var p = String(iso || '').split('-');
    if (p.length !== 3) return iso || '—';
    var month = parseInt(p[1], 10) - 1;
    return parseInt(p[2], 10) + ' ' + (MONTHS[month] || '') + ' ' + p[0];
  }

  function make(tag, className, textValue) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (textValue !== undefined && textValue !== null) node.textContent = textValue;
    return node;
  }

  function option(value, label) {
    var o = document.createElement('option');
    o.value = value;
    o.textContent = label;
    return o;
  }

  // Modrinth / CurseForge wale external link ka sahi label.
  // File hamare paas ho to ye use nahi hota.
  function externalLabel(url) {
    var host = '';
    try {
      host = new URL(url).hostname.toLowerCase();
    } catch (err) {
      host = '';
    }
    if (host.indexOf('modrinth.com') !== -1) return 'Download on Modrinth';
    if (host.indexOf('curseforge.com') !== -1) return 'View on CurseForge';
    return 'Original page kholein';
  }

  /* ---------- filter dropdowns ---------- */

  function buildSelects() {
    // Version dropdown: list ke min engine versions, chhote se bade.
    var seen = {};
    var versions = [];
    allMods.forEach(function (m) {
      if (m.minEngine && !seen[m.minEngine]) {
        seen[m.minEngine] = true;
        versions.push(m.minEngine);
      }
    });
    versions.sort(compareVersion);

    el.version.appendChild(option('', 'Sab versions'));
    versions.forEach(function (v) {
      el.version.appendChild(option(v, 'Minecraft ' + v + ' par chalne wali'));
    });

    el.category.appendChild(option('', 'Sab categories'));
    CATEGORIES.forEach(function (c) {
      el.category.appendChild(option(c, c));
    });
  }

  // Filters ko state ke hisaab se UI mein dikhayein
  function syncControls() {
    el.search.value = state.query;
    el.version.value = state.version;
    el.category.value = state.category;
    el.format.value = state.format;
  }

  /* ---------- filtering ---------- */

  function matches(m) {
    if (state.category && m.category !== state.category) return false;
    if (state.format && m.format !== state.format) return false;
    // Pack wahi dikhe jo chosen version par chal sake (uska min engine chosen se kam ya barabar ho)
    if (state.version && compareVersion(m.minEngine, state.version) > 0) return false;

    if (state.query) {
      var haystack = [m.name, m.creator, m.category, m.type, m.description, m.format, m.packVersion]
        .join(' ')
        .toLowerCase();
      var words = state.query.split(/\s+/);
      for (var i = 0; i < words.length; i++) {
        if (words[i] && haystack.indexOf(words[i]) === -1) return false;
      }
    }
    return true;
  }

  /* ---------- building cards ---------- */

  function addRow(list, label, value) {
    list.appendChild(make('dt', '', label));
    list.appendChild(make('dd', '', value));
  }

  function buildCard(m) {
    var article = make('article', 'card');

    // Photo (ya chhota loop video, agar mods-data.js mein "video" likha ho)
    var thumb = make('div', 'thumb');
    var media;
    if (m.video && !REDUCE_MOTION) {
      media = document.createElement('video');
      media.muted = true;
      media.loop = true;
      media.autoplay = true;
      media.playsInline = true;
      media.setAttribute('muted', '');
      media.setAttribute('playsinline', '');
      media.setAttribute('role', 'img');
      media.setAttribute('aria-label', m.imageAlt || m.name || '');
      if (m.icon) media.poster = m.icon;
      var source = document.createElement('source');
      source.src = m.video;
      source.type = 'video/mp4';
      media.appendChild(source);
    } else {
      media = document.createElement('img');
      media.src = m.icon || '';
      media.alt = m.imageAlt || '';
      media.loading = 'lazy';
      media.decoding = 'async';
    }
    if (m.imagePosition) media.style.objectPosition = m.imagePosition;
    // Chhota square logo ka poora frame dikhe (kata na jaye)
    if (m.video) thumb.classList.add('thumb-fit');
    thumb.appendChild(media);
    if (m.format) thumb.appendChild(make('span', 'badge', m.format));
    article.appendChild(thumb);

    // Text
    var body = make('div', 'card-body');
    body.appendChild(make('p', 'card-cat', (m.category || '') + (m.type ? ' / ' + m.type : '')));
    body.appendChild(make('h3', 'card-title', m.name || 'Naam nahi'));

    var meta = make('dl', 'meta');
    addRow(meta, 'Creator', m.creator || '—');
    addRow(meta, 'Version', 'Minecraft ' + (m.minEngine || '—'));
    addRow(meta, 'Pack version', m.packVersion || '—');
    addRow(meta, 'Size', m.size || '—');
    addRow(meta, 'File date', formatDate(m.date));
    body.appendChild(meta);

    body.appendChild(make('p', 'card-desc', m.description || ''));

    // Buttons
    var actions = make('div', 'card-actions');
    var title = m.name || 'file';

    if (m.file) {
      // Site ki apni file: seedha download
      var dl = make('a', 'btn btn-download', 'Download');
      dl.href = m.file;
      dl.setAttribute('download', '');
      dl.setAttribute('aria-label', 'Download: ' + title);
      actions.appendChild(dl);
    } else if (m.externalUrl) {
      // Kisi aur site ki file: original page par bhejo
      // mods-data.js mein "buttonLabel" ho to wahi label, nahi to host ke hisaab se
      var extText = m.buttonLabel || externalLabel(m.externalUrl);
      var ext = make('a', 'btn btn-link', extText);
      ext.href = m.externalUrl;
      ext.target = '_blank';
      ext.rel = 'noopener noreferrer';
      ext.setAttribute('aria-label', extText + ': ' + title);
      actions.appendChild(ext);
    } else {
      var soon = make('span', 'btn btn-ghost', 'Jaldi aayega');
      soon.setAttribute('aria-disabled', 'true');
      actions.appendChild(soon);
    }

    if (m.source) {
      var src = make('a', 'btn btn-link', 'Original page');
      src.href = m.source;
      src.target = '_blank';
      src.rel = 'noopener noreferrer';
      src.setAttribute('aria-label', 'Original page: ' + title);
      actions.appendChild(src);
    }

    body.appendChild(actions);
    article.appendChild(body);
    return article;
  }

  /* ---------- main render ---------- */

  function setEmpty(show, title, text) {
    el.empty.hidden = !show;
    if (show) {
      el.emptyTitle.textContent = title;
      el.emptyText.textContent = text;
    }
  }

  function updateNav() {
    var activeKey = state.category || 'home';
    el.navLinks.forEach(function (a) {
      var key = a.getAttribute('data-go');
      if (key === activeKey) {
        a.setAttribute('aria-current', 'page');
        a.classList.add('is-active');
      } else {
        a.removeAttribute('aria-current');
        a.classList.remove('is-active');
      }
    });
  }

  function render() {
    var shown = sorted.filter(matches);

    el.grid.textContent = '';
    shown.forEach(function (m) {
      el.grid.appendChild(buildCard(m));
    });

    el.count.textContent = shown.length === 1
      ? '1 file dikh rahi hai'
      : shown.length + ' files dikh rahi hain';

    if (shown.length > 0) {
      setEmpty(false);
    } else {
      var categoryHasItems = state.category
        ? sorted.some(function (m) { return m.category === state.category; })
        : sorted.length > 0;

      if (state.category && !categoryHasItems) {
        // Category khali hai: "coming soon" state, koi fake item nahi
        setEmpty(true,
          'Jaldi aayega!',
          state.category + ' mein abhi koi file nahi hai. Nayi files aate hi yahin dikhengi.');
      } else {
        setEmpty(true,
          'Koi file nahi mili',
          'Search ya filter badal kar dekhein, ya "Filter saaf karein" dabayein.');
      }
    }

    updateNav();
  }

  /* ---------- events ---------- */

  el.search.addEventListener('input', function () {
    state.query = el.search.value.trim().toLowerCase();
    render();
  });

  el.version.addEventListener('change', function () {
    state.version = el.version.value;
    render();
  });

  el.category.addEventListener('change', function () {
    state.category = el.category.value;
    render();
  });

  el.format.addEventListener('change', function () {
    state.format = el.format.value;
    render();
  });

  el.reset.addEventListener('click', function () {
    state = { query: '', version: '', category: '', format: '' };
    syncControls();
    render();
  });

  // Upar wale menu ke links: Home, categories, Latest Updates
  el.navLinks.forEach(function (a) {
    a.addEventListener('click', function () {
      var key = a.getAttribute('data-go');
      if (key === 'home' || key === 'latest') {
        state = { query: '', version: '', category: '', format: '' };
      } else {
        state = { query: '', version: '', category: key, format: '' };
      }
      syncControls();
      render();
      // Baaki kaam (page ko #mods ya #top par le jaana) browser apne aap karta hai
    });
  });

  /* ---------- start ---------- */

  buildSelects();
  syncControls();
  render();
})();
