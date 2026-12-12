/* ============================================================
   QIXIN Stage Effects — static site generator
   Run: node build.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { SITE_ORIGIN } = require('./site.config.js');

const ROOT = __dirname;
const TODAY = '2026-12-12';

/* load data.js into a sandbox and pull out the constants */
const sandbox = { console };
vm.createContext(sandbox);
const dataSrc = fs.readFileSync(path.join(ROOT, 'assets/js/data.js'), 'utf8') +
  '\n;globalThis.__QIXIN_DATA = { SITE, CATEGORIES, PRODUCTS, catById, productsByCat };';
vm.runInContext(dataSrc, sandbox);
const { SITE, CATEGORIES, PRODUCTS, catById, productsByCat } = sandbox.__QIXIN_DATA;

/* ---------- shared partials ---------- */
const ICONS = {
  spark: '<svg viewBox="0 0 24 24"><path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 22c4.4 0 7-3 7-7 0-4-3-6-4-9-1 2-2 3-3 3 0-3-1-5-3-7 0 4-4 7-4 13 0 4 2.6 7 7 7z"/><path d="M12 22c2 0 3-1.5 3-3.5 0-2-1.5-3-2-4.5-.5 1.2-1 2-2 2 0-1.5-1-2.5-2-3 0 2-2 3.5-2 5.5 0 2 1 3.5 5 3.5z"/></svg>',
  co2: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.5 3.5M15.6 15.6l3.5 3.5M19.1 4.9l-3.5 3.5M8.4 15.6l-3.5 3.5"/></svg>',
  confetti: '<svg viewBox="0 0 24 24"><path d="M4 20l6-16 4 10 6-10"/><path d="M3 4h4M17 4h4M3 20h4M17 20h4M12 2v3M12 19v3"/></svg>',
  fog: '<svg viewBox="0 0 24 24"><path d="M4 16h16M4 20h16M7 12c0-3 2-5 5-5s5 2 5 5"/><path d="M10 7c0-2 1-3 2-4 1 1 2 2 2 4"/></svg>',
  bubble: '<svg viewBox="0 0 24 24"><circle cx="8" cy="9" r="4"/><circle cx="16" cy="14" r="5"/><circle cx="17" cy="5" r="2"/></svg>',
  consumables: '<svg viewBox="0 0 24 24"><path d="M4 7l8-4 8 4v10l-8 4-8-4z"/><path d="M4 7l8 4 8-4M12 11v10"/></svg>'
};

function icon(id) { return ICONS[id] || ICONS.spark; }

function header(active, base = "") {
  const link = (href, label, key) => `<a href="${base}${href}"${active === key ? ' class="active"' : ''}>${label}</a>`;
  return `
<header class="site-header">
  <div class="header-inner">
    <a href="${base}index.html" class="brand" aria-label="QIXIN home">
      <span class="brand-mark" aria-hidden="true"></span>
      <span class="brand-name">QI<span>XIN</span></span>
    </a>
    <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">☰</button>
    <nav class="nav" id="mainNav">
      ${link('index.html', 'Home', 'home')}
      ${link('about.html', 'About', 'about')}
      ${link('products.html', 'Products', 'products')}
      ${link('applications.html', 'Applications', 'applications')}
      ${link('capabilities.html', 'Manufacturing &amp; OEM', 'capabilities')}
      ${link('process.html', 'How to Order', 'process')}
      ${link('news.html', 'News', 'news')}
      ${link('contact.html', 'Contact', 'contact')}
      <a href="${base}inquiry.html" class="nav-cta">Get a Quote</a>
    </nav>
  </div>
</header>`;
}

function footer(base = "") {
  const cats = CATEGORIES.map(c => `<a href="${base}${c.id}.html">${c.name}</a>`).join('');
  return `
<footer class="site-footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <a href="${base}index.html" class="brand"><span class="brand-mark" aria-hidden="true"></span><span class="brand-name">QI<span>XIN</span></span></a>
      <p>${SITE.description}</p>
    </div>
    <div class="footer-col">
      <h4>Product Range</h4>
      <div class="footer-links">${cats}<a href="${base}products.html">All Products</a></div>
    </div>
    <div class="footer-col">
      <h4>Resources</h4>
      <div class="footer-links"><a href="${base}applications.html">Applications</a><a href="${base}capabilities.html">Manufacturing &amp; OEM</a><a href="${base}process.html">How to Order</a><a href="${base}news.html">News &amp; Guides</a><a href="${base}buying-guide.html">Buying Guide</a><a href="${base}faq.html">FAQ</a><a href="${base}about.html">About Us</a><a href="${base}sitemap.html">Site Map</a></div>
    </div>
    <div class="footer-col footer-contact">
      <h4>Contact</h4>
      <div class="footer-qr"><img src="${base}assets/images/qr/qr-wechat.png" alt="WeChat QR code" loading="lazy"></div>
      <p>Email <b>—</b></p>
      <p>Tel <b>—</b></p>
      <div class="footer-channels"><a href="${base}contact.html#channels">WeChat · WhatsApp · LINE · Messenger · KAKAO</a></div>
    </div>
  </div>
  <div class="footer-bottom">© 2026 ${SITE.company}. All rights reserved. &nbsp;·&nbsp; Website: — &nbsp;·&nbsp; Service hours: —</div>
</footer>`;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function jsonSafe(o) { return JSON.stringify(o).replace(/</g, '\\u003c'); }

function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.company,
    alternateName: SITE.brand,
    url: SITE_ORIGIN + '/',
    description: SITE.description,
    knowsAbout: CATEGORIES.map(c => c.name)
  };
}

function crumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => {
      const li = { '@type': 'ListItem', position: i + 1, name: it.name };
      if (it.url) li.item = SITE_ORIGIN + '/' + it.url;
      return li;
    })
  };
}

function metaHead(opt) {
  const url = SITE_ORIGIN + '/' + (opt.path || '');
  const title = opt.title + ' | QIXIN Stage Effects';
  const desc = opt.description || SITE.description;
  const img = SITE_ORIGIN + '/assets/images/products/' + (opt.image || 'effect-02.jpg');
  const schema = Array.isArray(opt.schema) ? opt.schema : [opt.schema];
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="keywords" content="${esc(opt.keywords || 'stage effects equipment, B2B stage equipment manufacturer, China stage effects supplier')}">
  <link rel="canonical" href="${esc(url)}">
  <meta property="og:type" content="${opt.ogType || 'website'}">
  <meta property="og:site_name" content="QIXIN Stage Effects">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(img)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%230a0c0b'/%3E%3Ccircle cx='16' cy='16' r='9' fill='none' stroke='%23c6ff3d' stroke-width='3'/%3E%3Ccircle cx='16' cy='16' r='3' fill='%23c6ff3d'/%3E%3C/svg%3E">
  <link rel="stylesheet" href="${opt.base || ''}assets/css/style.css">
  <script type="application/ld+json">${jsonSafe(orgSchema())}</script>
  <script type="application/ld+json">${jsonSafe(schema.length === 1 ? schema[0] : {'@context':'https://schema.org','@graph':schema})}</script>
</head>
<body>`;
}

function footScripts(base = "") {
  return `
<script src="${base}assets/js/data.js"></script>
<script src="${base}assets/js/main.js"></script>
</body>
</html>`;
}

function page(opt, content) {
  return metaHead(opt) + header(opt.active, opt.base) + content + footer(opt.base) + footScripts(opt.base);
}

/* ---------- card ---------- */
function productCard(p, base = "") {
  const c = catById(p.cat);
  const specs = p.specs.slice(0, 2).map(s => `${s.label}: ${s.value}`).join(' · ');
  return `<a class="product-card" href="${base}products/${p.id}.html" data-cat="${p.cat}" data-search="${esc((p.model + ' ' + p.name + ' ' + p.tag + ' ' + c.name).toLowerCase())}">
    <div class="product-media">
      <img src="${base}assets/images/products/${p.image}" alt="${esc(p.model)} ${esc(p.name)}" loading="lazy">
      <span class="product-badge">${esc(p.model)}</span>
    </div>
    <div class="product-body">
      <div class="product-model">${esc(c.name)}</div>
      <h3 class="product-name">${esc(p.name)}</h3>
      <p class="product-tag">${esc(p.tag)}</p>
      <div class="product-meta"><span>${esc(specs)}</span></div>
      <div class="card-foot"><span class="btn btn-outline btn-sm">View Details</span></div>
    </div>
  </a>`;
}

/* ---------- pages ---------- */
function write(rel, html) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
}

/* HOME */
function buildHome() {
  const categories = CATEGORIES.map(c => `
    <a class="cat-card" href="${c.id}.html">
      <div class="cat-no">${c.no} / ${c.cn}</div>
      <div class="cat-icon">${icon(c.icon)}</div>
      <h3>${esc(c.name)}</h3>
      <p>${esc(c.desc)}</p>
      <span class="cat-link">Explore Range →</span>
    </a>`).join('');

  const featured = ['qx-sp02', 'qx-f180', 'qx-c012', 'qx-f01', 'qx-fg01', 'qx-w02', 'qx-b01', 'qx-sn01']
    .map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean).map(p => productCard(p)).join('');

  const content = `
<section class="hero">
  <img class="hero-bg" src="assets/images/products/hero-bg.jpg" alt="Stage spark effects at a live concert" fetchpriority="high">
  <div class="wrap hero-inner">
    <span class="eyebrow">Guangzhou Qixin Stage Equipment Co., Ltd.</span>
    <h1>Stage Effects<em>Built to Perform</em></h1>
    <p class="lead">From cold spark fountains to dry-ice low fog — QIXIN manufactures a complete range of special-effects equipment for concerts, theatres, venues and live productions worldwide.</p>
    <div class="hero-actions">
      <a href="products.html" class="btn">Explore Equipment</a>
      <a href="inquiry.html" class="btn btn-outline">Send an Inquiry</a>
    </div>
  </div>
  <div class="hero-scroll">Scroll to discover</div>
</section>

<div class="stats">
  <div class="stats-grid">
    <div class="stat"><div class="stat-num">07</div><div class="stat-label">Product Categories</div></div>
    <div class="stat"><div class="stat-num">${PRODUCTS.length}</div><div class="stat-label">Equipment Models</div></div>
    <div class="stat"><div class="stat-num">DMX</div><div class="stat-label">Control Compatible</div></div>
    <div class="stat"><div class="stat-num">110/220</div><div class="stat-label">Dual Voltage Options</div></div>
  </div>
</div>

<section>
  <div class="wrap">
    <div class="section-head">
      <div class="section-kicker">What We Make</div>
      <h2>Seven Effect Categories</h2>
      <p>A single-source product range covering every stage effect — from ignition to atmosphere.</p>
    </div>
    <div class="cat-grid">${categories}</div>
  </div>
</section>

<section class="alt">
  <div class="wrap">
    <div class="section-head">
      <div class="section-kicker">Selected Equipment</div>
      <h2>Popular Models</h2>
      <p>A selection of high-demand machines from across the QIXIN catalogue.</p>
    </div>
    <div class="product-grid">${featured}</div>
    <div style="text-align:center;margin-top:36px"><a href="products.html" class="btn btn-outline">View All ${PRODUCTS.length} Products</a></div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="section-head">
      <div class="section-kicker">Where Effects Work</div>
      <h2>Built for Every Stage</h2>
      <p>QIXIN equipment supports productions of every scale — from arena tours and theatres to weddings, clubs and corporate shows.</p>
    </div>
    <div class="app-grid">
      ${[['concerts', 'Concerts & Tours', 'Spark bursts, flame columns and CO2 hits synchronized to the music.'],
         ['weddings', 'Weddings & Events', 'Indoor cold spark fountains, low fog and bubbles for first dances.'],
         ['theatre', 'Theatres & Arts', 'Haze for light beams, low fog for scene transitions, spark cues for drama.'],
         ['clubs', 'Nightclubs & DJ', 'CO2 jets, gas columns, foam and confetti blasters for dance floors.'],
         ['festivals', 'Festivals & Outdoor', 'Large-format flame projectors, confetti cannons and CO2 effects.'],
         ['corporate', 'TV & Corporate', 'Clean spark moments, streamer shots and haze for launches and awards.']]
        .map(([id, name, desc]) => `<a class="app-card" href="applications.html#${id}"><h3>${esc(name)}</h3><p>${esc(desc)}</p><span class="cat-link">See Use Cases →</span></a>`).join('')}
    </div>
    <div style="text-align:center;margin-top:36px"><a href="applications.html" class="btn btn-outline">Explore Applications</a></div>
  </div>
</section>

<section class="cta-band">
  <div class="cta-inner">
    <div class="section-kicker">B2B Inquiries Welcome</div>
    <h2>Need a Complete Effect Package?</h2>
    <p>Tell us your project requirements and our team will help you select the right equipment configuration.</p>
    <a href="inquiry.html" class="btn">Submit an Inquiry</a>
  </div>
</section>`;

  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'WebPage',
      name: 'QIXIN Stage Effects — Stage Special Effects Equipment Manufacturer',
      description: SITE.description, url: SITE_ORIGIN + '/',
      isPartOf: { '@type': 'WebSite', name: 'QIXIN Stage Effects', url: SITE_ORIGIN + '/' },
      mainEntity: {
        '@type': 'ItemList', numberOfItems: CATEGORIES.length,
        itemListElement: CATEGORIES.map((c, i) => ({
          '@type': 'ListItem', position: i + 1, name: c.name, url: SITE_ORIGIN + '/' + c.id + '.html'
        }))
      }
    },
    {
      '@context': 'https://schema.org', '@type': 'WebSite',
      name: 'QIXIN Stage Effects', url: SITE_ORIGIN + '/',
      publisher: { '@type': 'Organization', name: SITE.company },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: SITE_ORIGIN + '/products.html?q={search_term_string}' },
        'query-input': 'required name=search_term_string'
      }
    }
  ];
  write('index.html', page({ title: 'Stage Special Effects Equipment Manufacturer', path: '', active: 'home', schema,
    keywords: 'stage effects manufacturer, cold spark machine, flame projector, CO2 jet, confetti machine, fog machine, China stage equipment',
    image: 'hero-bg.jpg' }, content));
}

/* PRODUCTS */
function buildProducts() {
  const filters = `<button class="filter-btn active" data-filter="all">All (${PRODUCTS.length})</button>` +
    CATEGORIES.map(c => `<button class="filter-btn" data-filter="${c.id}">${esc(c.name)} (${productsByCat(c.id).length})</button>`).join('');
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>Products</div>
    <h1>Product Catalogue</h1>
    <p>Browse ${PRODUCTS.length} stage effect machines and accessories across seven categories. Open any model for full technical specifications.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="search-box"><input type="search" id="productSearch" placeholder="Search by model, name or keyword…" aria-label="Search products"></div>
    <div class="filters">${filters}</div>
    <div class="section-kicker center" style="margin-bottom:22px"><span id="resultCount">${PRODUCTS.length}</span> models shown</div>
    <div class="product-grid">${PRODUCTS.map(p => productCard(p)).join('')}</div>
    <div class="no-results" id="noResults" style="display:none">No products matched your search. Try a different keyword.</div>
  </div>
</section>`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: 'QIXIN Product Catalogue', url: SITE_ORIGIN + '/products.html',
    description: SITE.description,
    mainEntity: { '@type': 'ItemList', numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.model + ' ' + p.name, url: SITE_ORIGIN + '/products/' + p.id + '.html' })) }
  };
  write('products.html', page({ title: 'Product Catalogue', path: 'products.html', active: 'products', schema,
    keywords: 'QIXIN product catalogue, stage effect machines, spark flame CO2 confetti fog bubble snow machines' }, content));
}

/* CATEGORY PAGES */
function buildCategories() {
  CATEGORIES.forEach(c => {
    const list = productsByCat(c.id);
    const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><a href="products.html">Products</a><span>/</span>${esc(c.name)}</div>
    <div class="cat-icon" style="width:46px;height:46px">${icon(c.icon)}</div>
    <h1>${esc(c.name)}</h1>
    <p>${esc(c.desc)} ${list.length} models available.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="product-grid">${list.map(p => productCard(p)).join('')}</div>
    <div style="text-align:center;margin-top:38px"><a href="products.html" class="btn btn-outline">View All Products</a></div>
  </div>
</section>`;
    const schema = [
      {
        '@context': 'https://schema.org', '@type': 'CollectionPage',
        name: c.name + ' — QIXIN', url: SITE_ORIGIN + '/' + c.id + '.html',
        description: c.desc,
        mainEntity: { '@type': 'ItemList', numberOfItems: list.length,
          itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.model + ' ' + p.name, url: SITE_ORIGIN + '/products/' + p.id + '.html' })) }
      },
      crumbSchema([
        { name: 'Home', url: '' },
        { name: 'Products', url: 'products.html' },
        { name: c.name }
      ])
    ];
    write(c.id + '.html', page({ title: c.name, path: c.id + '.html', active: 'products', schema,
      description: c.desc + ' Explore ' + list.length + ' QIXIN models with full specifications.',
      keywords: c.name + ', ' + c.cn + ', QIXIN, ' + list.map(p => p.model).join(', '),
      image: list[0] ? list[0].image : 'effect-02.jpg' }, content));
  });
}

/* PRODUCT DETAIL PAGES */
function buildDetails() {
  const B = '../';
  PRODUCTS.forEach(p => {
    const c = catById(p.cat);
    const related = productsByCat(p.cat).filter(x => x.id !== p.id).slice(0, 4);
    const specs = p.specs.map(s => `<tr><td>${esc(s.label)}</td><td>${esc(s.value)}</td></tr>`).join('');
    const features = p.features.map(f => `<li>${esc(f)}</li>`).join('');
    const content = `
<section>
  <div class="wrap">
    <div class="crumbs" style="padding-top:34px"><a href="${B}index.html">Home</a><span>/</span><a href="${B}products.html">Products</a><span>/</span><a href="${B}${c.id}.html">${esc(c.name)}</a><span>/</span>${esc(p.model)}</div>
    <div class="detail-grid">
      <div>
        <div class="detail-media"><img id="detailMainImg" src="${B}assets/images/products/${p.image}" alt="${esc(p.model)} ${esc(p.name)}"></div>
        <div class="detail-thumbs">
          <img class="active" src="${B}assets/images/products/${p.image}" data-full="${B}assets/images/products/${p.image}" alt="${esc(p.model)}">
          <img src="${B}assets/images/products/${p.sheet}" data-full="${B}assets/images/products/${p.sheet}" alt="${esc(p.model)} catalogue page">
        </div>
      </div>
      <div class="detail-info">
        <div class="detail-sub">${esc(c.cn)} &nbsp;/&nbsp; ${esc(c.name)}</div>
        <h1>${esc(p.name)}</h1>
        <div class="detail-sub">${esc(p.model)}</div>
        <p class="detail-lead">${esc(p.tag)}</p>
        <ul class="feature-list">${features}</ul>
        <div class="detail-actions">
          <a href="${B}inquiry.html?product=${encodeURIComponent(p.model + ' — ' + p.name)}" class="btn">Request a Quote</a>
          <a href="${B}products.html" class="btn btn-outline">All Products</a>
        </div>
      </div>
    </div>

    <div style="margin-top:64px">
      <div class="section-head" style="margin-bottom:28px"><div class="section-kicker">Technical Data</div><h2>Specifications</h2></div>
      <table class="spec-table">
        <thead><tr><th>Parameter</th><th>Value</th></tr></thead>
        <tbody>${specs}</tbody>
      </table>
      <p class="spec-caption">Specifications as published in the QIXIN 2026 catalogue · Confirm final details before ordering</p>
    </div>

    ${related.length ? `<div class="related">
      <div class="section-head" style="margin-bottom:28px"><div class="section-kicker">Same Category</div><h2>Related Equipment</h2></div>
      <div class="product-grid">${related.map(x => `<a class="product-card" href="${x.id}.html"><div class="product-media"><img src="${B}assets/images/products/${x.image}" alt="${esc(x.name)}" loading="lazy"></div><div class="product-body"><div class="product-model">${esc(x.model)}</div><h3 class="product-name">${esc(x.name)}</h3><p class="product-tag">${esc(x.tag)}</p><div class="card-foot"><span class="btn btn-outline btn-sm">View Details</span></div></div></a>`).join('')}</div>
    </div>` : ''}
  </div>
</section>`;
    const schema = [
      {
        '@context': 'https://schema.org', '@type': 'Product',
        name: p.model + ' ' + p.name, model: p.model, sku: p.model,
        description: p.tag,
        category: c.name,
        image: SITE_ORIGIN + '/assets/images/products/' + p.image,
        url: SITE_ORIGIN + '/products/' + p.id + '.html',
        brand: { '@type': 'Brand', name: 'QIXIN' },
        manufacturer: { '@type': 'Organization', name: SITE.company },
        additionalProperty: p.specs.map(s => ({ '@type': 'PropertyValue', name: s.label, value: s.value }))
      },
      crumbSchema([
        { name: 'Home', url: '' },
        { name: 'Products', url: 'products.html' },
        { name: c.name, url: c.id + '.html' },
        { name: p.model }
      ])
    ];
    write('products/' + p.id + '.html', page({ title: p.model + ' ' + p.name, path: 'products/' + p.id + '.html', active: 'products', schema, base: B,
      description: p.model + ' ' + p.name + ' — ' + p.tag + ' Full specifications and B2B inquiry.',
      keywords: p.model + ', ' + p.name + ', ' + c.name + ', QIXIN stage effects', image: p.image }, content));
  });
}

/* ORDER / PROCUREMENT PROCESS */
function buildProcess() {
  const steps = [
    ['Send Inquiry', 'Submit the model numbers, estimated quantities, your country and project details through the quote request page or any of the QR contact channels.'],
    ['Confirm Configuration', 'The sales team confirms voltage, control options and any customization requirements, and checks engineering feasibility and lead time.'],
    ['Receive Quotation', 'Pricing is prepared based on the confirmed models and quantities, together with packing details.'],
    ['Confirm the Order', 'Quantities, trade terms and payment terms are agreed case by case and confirmed in writing before production starts.'],
    ['Production', 'Machines are manufactured and checked before packing, following the confirmed configuration.'],
    ['Export Packing', 'Equipment is packed in export cartons — product size and packing size are published on every product page for truck-pack planning.'],
    ['Shipment', 'Shipping is arranged according to the agreed terms, with documents provided for customs clearance.'],
    ['After-Sales Support', 'Technical support, consumables reordering and spare parts supply continue through the same contact channels.']
  ];
  const cards = steps.map(([t, d], i) => `
      <div class="step-card" id="step-${i + 1}">
        <div class="step-no">${String(i + 1).padStart(2, '0')}</div>
        <h3>${esc(t)}</h3>
        <p>${esc(d)}</p>
      </div>`).join('');
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>How to Order</div>
    <h1>Order Process</h1>
    <p>From first inquiry to after-sales support — how a QIXIN B2B order moves step by step.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="step-grid">${cards}</div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="prose">
      <h2>What to Prepare Before Inquiring</h2>
      <p>A complete first message shortens the process considerably. Include the model numbers you are interested in, the estimated quantity, your country (so the correct voltage is confirmed), the type of event or installation, and your expected timeline. If you are unsure which models fit, describe the venue and the effects you want — the team will propose a configuration.</p>
      <h2>Payment and Shipping</h2>
      <p>Payment options, trade terms and shipping methods are confirmed during the quotation stage and agreed in writing before production. Gas cylinders and other regulated consumables follow separate transport rules, which are also confirmed at quotation.</p>
      <h2>Reordering Consumables</h2>
      <p>Spark powder, haze and smoke fluid, confetti paper, CO2 gas and other consumables can be reordered at any time through the <a href="consumables.html">consumables category</a> or the same contact channels — include the machine model so the correct consumables are matched.</p>
    </div>
    <div style="text-align:center;margin-top:44px"><a href="inquiry.html" class="btn">Start With an Inquiry</a></div>
  </div>
</section>`;
  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage',
      name: 'Order Process — QIXIN', url: SITE_ORIGIN + '/process.html',
      description: 'QIXIN B2B order process: inquiry, configuration confirmation, quotation, order confirmation, production, export packing, shipment and after-sales support.' },
    { '@context': 'https://schema.org', '@type': 'HowTo',
      name: 'How to Order QIXIN Stage Effects Equipment',
      description: 'The B2B ordering process for QIXIN stage effect equipment, from first inquiry to after-sales support.',
      step: steps.map(([t, d], i) => ({ '@type': 'HowToStep', position: i + 1, name: t, text: d, url: SITE_ORIGIN + '/process.html#step-' + (i + 1) })) }
  ];
  write('process.html', page({ title: 'Order Process', path: 'process.html', active: 'process',
    description: 'How to order from QIXIN: inquiry, configuration confirmation, quotation, production, export packing, shipment and after-sales support for B2B buyers.',
    keywords: 'how to order stage equipment, stage effects ordering process, B2B procurement stage effects, QIXIN order process',
    schema, image: 'effect-03.jpg' }, content));
}

/* ABOUT */
function buildAbout() {
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>About Us</div>
    <h1>About QIXIN</h1>
    <p>Stage special effects equipment manufactured in Guangzhou, China.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="about-intro"><p>QIXIN is a stage effects equipment manufacturer based in Guangzhou, China. The company develops and produces effects machines for the concert, theatre, event and installation markets.</p></div>
    <div class="prose">
      <h2>Who We Are</h2>
      <p>Guangzhou Qixin Stage Equipment Co., Ltd. (QIXIN) is a manufacturer of stage special effects equipment. Our product range covers spark, flame, CO2, confetti, fog and haze, bubble and snow effects, together with the consumables and accessories those systems require.</p>
      <h2>What We Build</h2>
      <p>Every machine in the QIXIN catalogue is designed for professional entertainment use. Control options include DMX512, remote control, electric control and manual operation, depending on the model. Most units are available for 110V or 220V power supply to support installations in different regions.</p>
      <h3>Product Focus</h3>
      <ul>
        <li>Spark machines — cold spark fountains, waterfall and rotating spark systems, and mobile battery power.</li>
        <li>Flame projectors — single-head to five-head units with flame heights from 1 m to 10 m.</li>
        <li>CO2 effects — jet machines, cannons, handheld guns and LED gas column guns.</li>
        <li>Confetti systems — rainbow machines, blasters, launchers, ribbon machines and swirl units.</li>
        <li>Fog and haze — dry ice machines, water mist machines, smoke jets, haze machines and low-fog systems.</li>
        <li>Bubble and snow — smoke bubble machines, foam machines and snow machines.</li>
        <li>Consumables — haze and smoke fluids, confetti papers, CO2 cylinders, cables and rigging accessories.</li>
      </ul>
      <h2>Working With Us</h2>
      <p>This website is an English-language product showcase prepared for international B2B buyers. Full technical data is published for every model. To discuss specifications, quantities, customization or project packages, please use the inquiry form and include the model numbers you are interested in.</p>
    </div>
    <div style="text-align:center;margin-top:44px"><a href="products.html" class="btn">Browse Products</a></div>
  </div>
</section>`;
  const schema = { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About QIXIN', url: SITE_ORIGIN + '/about.html', description: SITE.description };
  write('about.html', page({ title: 'About Us', path: 'about.html', active: 'about', schema,
    keywords: 'about QIXIN, Guangzhou Qixin Stage Equipment, stage effects manufacturer' }, content));
}

/* ---------- QR contact channels ---------- */
function qrChannels(base = '') {
  const channels = [
    ['wechat', '微信 / WeChat', 'For clients in China'],
    ['whatsapp', 'WhatsApp', 'For international enquiries'],
    ['line', 'LINE', 'For LINE users'],
    ['messenger', 'Messenger', 'For Messenger users'],
    ['kakao', 'KAKAO', 'For KakaoTalk users']
  ];
  return `
<section id="channels">
  <div class="wrap">
    <div class="section-head">
      <div class="section-kicker">Channels / Contact Channels</div>
      <h2>Scan and Share Your Brief</h2>
      <p class="qr-intro">Choose the channel that suits your region. Send the product models, quantity and your project details — a short brief is enough to start.</p>
    </div>
    <div class="qr-grid">
      ${channels.map(([id, name, desc]) => `<div class="qr-card"><h3>${name}</h3><img src="${base}assets/images/qr/qr-${id}.png" alt="${name} QR code" loading="lazy"><p>${desc}</p></div>`).join('')}
    </div>
    <p class="qr-note">QR codes shown are placeholders — replace them with the official QIXIN channel codes before launch.</p>
  </div>
</section>`;
}

/* ---------- social platform links ---------- */
function socialLinks() {
  const platforms = [
    ['WhatsApp', 'https://www.whatsapp.com/'],
    ['WeChat', 'https://www.wechat.com/'],
    ['LINE', 'https://line.me/'],
    ['Messenger', 'https://www.messenger.com/'],
    ['KakaoTalk', 'https://www.kakao.com/'],
    ['Facebook', 'https://www.facebook.com/'],
    ['Instagram', 'https://www.instagram.com/'],
    ['YouTube', 'https://www.youtube.com/'],
    ['TikTok', 'https://www.tiktok.com/'],
    ['X', 'https://x.com/']
  ];
  return `
<section>
  <div class="wrap">
    <div class="section-head" style="margin-bottom:34px">
      <div class="section-kicker">Global Platforms</div>
      <h2>Find Us on Social Platforms</h2>
      <p>QIXIN is active on the major global messaging and social platforms. Pick the one you use most and start the conversation there.</p>
    </div>
    <div class="social-links">
      ${platforms.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}
    </div>
  </div>
</section>`;
}

/* CONTACT — details intentionally blank until supplied */
function buildContact() {
  const cards = `
    <div class="contact-card"><div class="cat-icon">${icon('confetti')}</div><h3>Product Inquiries</h3><p>For model selection, quotations and project packages — use the inquiry form.</p></div>
    <div class="contact-card"><div class="cat-icon">${icon('co2')}</div><h3>Technical Support</h3><p>For specifications, control protocols and operating guidance — include the model number.</p></div>
    <div class="contact-card"><div class="cat-icon">${icon('consumables')}</div><h3>Consumables & Spares</h3><p>For fluids, papers, cylinders and replacement parts — list the equipment model.</p></div>`;
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>Contact</div>
    <h1>Contact</h1>
    <p>Reach the QIXIN team for equipment inquiries and technical questions.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="contact-grid">${cards}</div>
    <div style="text-align:center;margin-bottom:20px"><a href="inquiry.html" class="btn btn-outline">Open Inquiry Form</a></div>
  </div>
</section>
${qrChannels()}`.replace('<div class="wrap">', '<div class="wrap">');
  const schema = { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact QIXIN', url: SITE_ORIGIN + '/contact.html', description: 'Contact QIXIN Stage Effects for product inquiries and technical support.' };
  write('contact.html', page({ title: 'Contact', path: 'contact.html', active: 'contact', schema,
    keywords: 'contact QIXIN stage effects, stage equipment inquiry' }, content));
}

/* INQUIRY — quote request via channels, no web form */
function buildInquiry() {
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>Get a Quote</div>
    <h1>Get a Quote</h1>
    <p>Three steps: scan a channel, send your models and quantities, receive a quotation.</p>
  </div>
</section>
${qrChannels()}
${socialLinks()}
<section class="alt">
  <div class="wrap">
    <div class="prose">
      <h2>What to Include in Your Quote Request</h2>
      <p>A complete first message shortens the quotation process considerably. Include the model numbers you are interested in, the estimated quantity, your country — so the correct voltage configuration is confirmed — the type of event or installation, and your expected timeline.</p>
      <p>If you are unsure which models fit your project, describe the venue and the effects you want. The team will propose a configuration, confirm feasibility and lead time, and quote on that basis. The full sequence is described on the <a href="process.html">order process page</a>.</p>
      <h2>Model References Ready to Send</h2>
      <p>Browse the <a href="products.html">product catalogue</a> and open any model for its full specification table — the model number on each page is exactly what the quotation is based on.</p>
    </div>
    <div style="text-align:center;margin-top:44px"><a href="products.html" class="btn btn-outline">Browse the Catalogue</a></div>
  </div>
</section>`;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Get a Quote', url: SITE_ORIGIN + '/inquiry.html', description: 'Request a QIXIN stage effects quotation via WeChat, WhatsApp, LINE, Messenger and KAKAO channels.' };
  write('inquiry.html', page({ title: 'Get a Quote', path: 'inquiry.html', active: '', schema,
    keywords: 'stage equipment quotation, stage effects quote request, QIXIN price inquiry' }, content));
}

/* ---------- news / guides articles ---------- */
function fmtDate(d) {
  const M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const [y, m, day] = d.split('-');
  return M[+m - 1] + ' ' + (+day) + ', ' + y;
}

const ARTICLES = [
  {
    slug: 'cold-spark-machines-guide', title: 'Cold Spark Machines: How They Work and Where They Fit',
    cat: 'Spark Machines', date: '2026-12-12', img: 'effect-03.jpg',
    desc: 'How cold spark machines produce low-temperature indoor spark effects, what to check before running them, and which venues they suit best.',
    body: [
      { p: 'Cold spark machines have become one of the most requested effects at weddings, product launches and concerts. The machines project a fountain of bright, low-temperature sparks upward from a compact stage-safe housing, and because the sparks cool almost instantly, the effect can be run close to performers, decor and audiences — always subject to the venue own safety rules.' },
      { h: 'How the Effect Works' },
      { p: 'A cold spark machine feeds specially manufactured powder granules through a heated head. The granules ignite on contact and are projected upward, producing a controlled fountain of sparks. Spray height, duration and timing are set on the machine and triggered through DMX512 or a wireless remote, so cues can be synchronized with music and lighting.' },
      { h: 'Typical Use Cases' },
      { ul: ['First dances and grand entrances at weddings', 'Product reveals and award moments at corporate events', 'Stage finales combined with CO2 and confetti', 'Photo and video moments that need a vertical highlight'] },
      { h: 'Indoor Use and Safety' },
      { p: 'Cold spark machines are widely used indoors because the sparks are low-temperature, but they are still an active pyrotechnic-style effect. Always operate according to the manual, obtain venue approval, keep the effect clear of flammable materials, and run a full test before the performance. Local regulations differ, so confirm the requirements for each venue in advance.' },
      { h: 'Choosing a Model' },
      { p: 'The QIXIN range covers compact 650W waterfall units, rotating-head machines and mobile battery-powered options, with spray heights from around 1.5 m to 5 m. Compare the specification tables in the <a href="../spark.html">spark machine category</a>, or read the <a href="../buying-guide.html">buying guide</a> to plan power and control for the whole show.' }
    ]
  },
  {
    slug: 'flame-projectors-venue-planning', title: 'Flame Projectors: Heights, Setups and Venue Planning',
    cat: 'Flame Projectors', date: '2026-12-08', img: 'effect-05.jpg',
    desc: 'Flame projector heights from 1 m to 10 m, single-head to five-head configurations, and the venue checks to make before programming fire effects.',
    body: [
      { p: 'Flame projectors create the tallest and most dramatic effects in the QIXIN range, with flame heights from 1 m up to 10 m depending on the model. They are a fixture at festivals, stadium shows and large club productions — and they demand more planning than any other effect category.' },
      { h: 'Heights and Head Configurations' },
      { p: 'Single-head units produce a precise vertical column, ideal for a defined stage moment. Five-head models fire several columns in sequence or together, building a wide wall of flame across a stage edge. Each head is addressed separately over DMX512, so an operator can build rising sequences rather than simple on-off hits.' },
      { h: 'Venue Planning' },
      { ul: ['Confirm the safe distance from the effect to the audience, decor and rigging', 'Check wind exposure for outdoor stages and adjust flame height accordingly', 'Verify the fuel or gas supply and keep a backup for long shows', 'Review local regulations for open-flame effects at the specific venue'] },
      { h: 'Integrating Fire With the Rest of the Show' },
      { p: 'Flame reads best when it is rare and synchronized: a single hit on a drop or a sequence at the finale. Combining short flame hits with CO2 plumes and confetti keeps the finale varied instead of repetitive. See the <a href="../flame.html">flame projector range</a> for per-model heights and power figures.' }
    ]
  },
  {
    slug: 'co2-effects-explained', title: 'CO2 Effects Explained: Jets, Guns and Gas Columns',
    cat: 'CO2 Jets & Guns', date: '2026-12-05', img: 'effect-06.jpg',
    desc: 'The CO2 effect family — jet machines, handheld guns, LED gas columns — and how to plan gas supply for a full show.',
    body: [
      { p: 'CO2 effects produce dense white plumes that catch light beautifully and dissipate in seconds. They are the standard choice for music drops, DJ booths and sports presentations because the effect is instant, repeatable and leaves no residue.' },
      { h: 'The Effect Family' },
      { ul: ['Jet machines — fixed plumes from the stage edge or risers, ideal for synchronized hits', 'Handheld guns — roaming effects for DJs, MCs and club performers', 'LED gas columns — upright plumes with color-changing illumination', 'Directed jets — angled downward to create rolling low clouds across a stage'] },
      { h: 'Gas Supply Planning' },
      { p: 'Every CO2 cue consumes gas, so the cylinder bank must be sized for the whole show plus a reserve. Connect machines to a shared supply with proper regulators, keep cylinders secured and upright, and confirm transport rules for gas at the quotation stage — regulated consumables follow separate shipping requirements.' },
      { h: 'Where CO2 Fits Best' },
      { p: 'CO2 is at its best in high-energy environments: club drops, festival stages, sports entrances and television faints where a quick, clean hit is needed. Browse the <a href="../co2.html">CO2 jets and guns category</a> to compare jet heights, power and control options.' }
    ]
  },
  {
    slug: 'confetti-streamer-launchers', title: 'Confetti and Streamers: Matching the Launcher to the Moment',
    cat: 'Confetti Machines', date: '2026-12-01', img: 'effect-09.jpg',
    desc: 'Continuous blowers, cartridge launchers, ribbon and swirl machines — how to match each confetti system to the right show moment.',
    body: [
      { p: 'Confetti remains the most recognizable celebratory effect on stage. Getting it right is less about the paper and more about the launcher: each system in the QIXIN range covers a different kind of moment, from slow shimmering falls to explosive bursts.' },
      { h: 'Launcher Types' },
      { ul: ['Continuous blowers — feed a steady stream of confetti across long passages, ideal for dance floors', 'Cartridge launchers — fire a powerful single burst from stage or truss positions', 'Ribbon and swirl machines — release slow-falling streamers that stay photogenic for longer'] },
      { h: 'Paper, Shapes and Flight' },
      { p: 'Rectangular metallic pieces catch light and fall fast; tissue shapes fall slower and read softer on camera; streamers travel further and untangle less. Shape and weight decide how long the effect stays in the air, so plan the paper style together with the cue length.' },
      { h: 'Indoor Planning' },
      { p: 'For indoor shows, agree cleanup responsibility with the venue in advance and keep blower intakes clear. For finale programming, combine a blower wall with cartridge bursts for layered coverage. Compare systems in the <a href="../confetti.html">confetti machines category</a>.' }
    ]
  },
  {
    slug: 'fog-haze-low-fog-differences', title: 'Fog, Haze and Low Fog: Choosing the Right Atmosphere',
    cat: 'Fog & Haze', date: '2026-11-26', img: 'effect-11.jpg',
    desc: 'Haze for light beams, fog for volume, low fog for floor-hugging atmosphere — what each machine type actually does on stage.',
    body: [
      { p: 'Atmosphere machines are the most misunderstood category in stage effects. Fog, haze and low fog each do a different job, and choosing the wrong one is the most common mistake in show planning.' },
      { h: 'Haze: The Light Beam Enabler' },
      { p: 'Haze is a fine, subtle particle layer spread evenly across the venue. It is what makes light beams and laser fans visible. A haze machine runs continuously at low output for the entire show, so fluid capacity and even distribution matter more than burst power.' },
      { h: 'Fog: Volume on Demand' },
      { p: 'Fog machines produce thick, fast-dispersing volumes used to hide scene changes or fill a stage for a moment. Smoke jets add fast vertical bursts that read well from a distance and pair naturally with CO2 for variety.' },
      { h: 'Low Fog: Atmosphere at Floor Level' },
      { p: 'Dry-ice and water-based low-fog systems produce fog that hugs the floor — the classic wedding-dance and theatrical-scene effect. Water-based machines avoid the handling requirements of dry ice and are simpler for rental fleets. Compare systems and fluid consumption in the <a href="../fog.html">fog and haze category</a>.' }
    ]
  },
  {
    slug: 'snow-foam-effects-seasonal-shows', title: 'Snow and Foam Effects for Seasonal and Themed Shows',
    cat: 'Bubble & Snow', date: '2026-11-22', img: 'effect-13.jpg',
    desc: 'Snow machines, foam machines and smoke bubbles — planning seasonal effects for theme events, clubs and Christmas shows.',
    body: [
      { p: 'Snow and foam effects carry entire themed productions: Christmas shows, winter markets, foam parties and children events. They differ from flash effects like spark and flame — they run for minutes at a time, so coverage, mess and machine placement drive the plan.' },
      { h: 'Snow Machines' },
      { p: 'Snow machines blow a foam-based snowfall that settles gently across a defined area. Coverage width and throw distance decide how many units an event needs; placing machines on risers or truss spreads the fall more evenly than floor placement.' },
      { h: 'Foam and Smoke Bubbles' },
      { p: 'Foam machines fill dance floors for party moments, while smoke bubble machines release individual bubbles filled with fog that pop into small clouds — a favorite for photo moments and children shows. Both need floor drainage planning for indoor venues.' },
      { h: 'Planning the Mess' },
      { p: 'Agree cleanup and floor protection with the venue before booking, and keep machines and fluid away from electronics and stage wings. The <a href="../bubble.html">bubble and snow category</a> lists output figures and tank sizes for each model.' }
    ]
  },
  {
    slug: 'dmx512-stage-effects-introduction', title: 'DMX512 for Stage Effects: A Practical Introduction',
    cat: 'Control', date: '2026-11-18', img: 'effect-15.jpg',
    desc: 'How DMX512 control ties stage effect machines into the lighting rig — channels, addressing and practical cue programming.',
    body: [
      { p: 'DMX512 is the control language of professional lighting, and most QIXIN machines speak it. Connecting effects to the same console as the lighting rig is what turns individual machines into a synchronized show.' },
      { h: 'Why DMX for Effects' },
      { p: 'With DMX, a spark fountain, a CO2 jet and a confetti blower become channels on the console, fired alongside lighting cues with frame-accurate timing. Manual triggering cannot deliver that precision for a programmed show.' },
      { h: 'Channels and Addressing' },
      { ul: ['Count the DMX channels per machine — published on every QIXIN product page', 'Assign non-overlapping start addresses across the chain', 'Group machines that fire together onto adjacent channels for easier programming', 'Keep the daisy chain terminated and avoid splitting runs'] },
      { h: 'When There Is No Console' },
      { p: 'For small events, remote-controlled and electric-control models cover the same needs without a console. A practical setup mixes both: DMX for the headline moments, remote for walk-around effects. The <a href="../buying-guide.html">buying guide</a> walks through full control planning.' }
    ]
  },
  {
    slug: 'stage-effects-consumables-planning', title: 'Planning Consumables for a Show Season',
    cat: 'Consumables', date: '2026-11-15', img: 'effect-18.jpg',
    desc: 'Spark powder, haze fluid, CO2 gas and confetti paper — estimating, storing and reordering the consumables behind every effect show.',
    body: [
      { p: 'Effects machines are only half of the running cost. Every show consumes powder, fluid, gas and paper, and running short mid-season is the most avoidable failure in event production.' },
      { h: 'Know What Each Machine Uses' },
      { ul: ['Spark machines — spark powder, consumed per second of spray time', 'Haze and fog machines — water-based fluid, consumed per hour of running', 'CO2 effects — gas cylinders, consumed per cue and refilled or swapped', 'Confetti machines — paper and streamers, consumed per cue'] },
      { h: 'Estimating Per Show' },
      { p: 'Build the estimate from the cue sheet: count seconds of spark time, hours of haze running and the number of bursts, then add a spare margin of at least twenty percent. Track consumption per show for the first few events — real figures beat estimates quickly.' },
      { h: 'Storage and Reordering' },
      { p: 'Store powder and fluid sealed and dry, keep cylinders upright and secured, and keep paper flat. The <a href="../consumables.html">consumables and accessories category</a> covers fluids, papers, cylinders, cables and rigging accessories — reorder through the same channel used for machines.' }
    ]
  },
  {
    slug: 'sourcing-stage-effects-china-checklist', title: 'Sourcing Stage Effects Equipment from China: A B2B Checklist',
    cat: 'B2B Sourcing', date: '2026-11-20', img: 'effect-02.jpg',
    desc: 'A practical checklist for international buyers evaluating Chinese stage effect manufacturers — specifications, customization, packing and the order path.',
    body: [
      { p: 'Guangzhou is one of the world largest production hubs for entertainment technology, and stage effects are a core part of that cluster. For an international buyer, the difference between suppliers shows up in how much detail they publish and how the order is run.' },
      { h: 'What a Good Supplier Publishes' },
      { ul: ['Full specification tables per model — power, control, spray heights, weights', 'Both product size and packing size, for truck-pack and warehouse planning', 'Voltage options — 110V and 220V configurations for the destination market', 'Control options — DMX512, remote, electric and manual per model'] },
      { h: 'Customization and OEM' },
      { p: 'Branding, housing color, voltage configuration and control options are commonly negotiable. The practical test is process: a serious manufacturer confirms feasibility and lead time before quoting rather than promising everything at first contact. See the <a href="../capabilities.html">manufacturing and OEM page</a> for how QIXIN runs this.' },
      { h: 'The Order Path' },
      { p: 'A clean B2B order runs inquiry, configuration confirmation, quotation, production and shipment, with trade terms agreed in writing before production starts. The full sequence is on the <a href="../process.html">order process page</a>, and the <a href="../inquiry.html">quote request page</a> lists the direct contact channels to start it.' }
    ]
  }
];

function newsCard(a) {
  return `<a class="news-card" href="news/${a.slug}.html">
    <div class="news-media"><img src="assets/images/products/${a.img}" alt="${esc(a.title)}" loading="lazy"><span class="news-cat">${esc(a.cat)}</span></div>
    <div class="news-body">
      <div class="news-date">${fmtDate(a.date)}</div>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.desc)}</p>
      <span class="cat-link">Read Article →</span>
    </div>
  </a>`;
}

function articleBlocks(a) {
  return a.body.map(b => {
    if (b.h) return `<h2>${b.h}</h2>`;
    if (b.ul) return `<ul>${b.ul.map(li => `<li>${li}</li>`).join('')}</ul>`;
    return `<p>${b.p}</p>`;
  }).join('');
}

function pageUrl(n) { return n === 1 ? 'news.html' : 'news-' + n + '.html'; }

function buildNews() {
  const PER = 9;
  const totalPages = Math.max(1, Math.ceil(ARTICLES.length / PER));
  for (let n = 1; n <= totalPages; n++) {
    const items = ARTICLES.slice((n - 1) * PER, n * PER);
    let pager = '<div class="pager">';
    if (n > 1) pager += `<a href="${pageUrl(n - 1)}">‹</a>`;
    for (let i = 1; i <= totalPages; i++) pager += i === n ? `<span class="active">${i}</span>` : `<a href="${pageUrl(i)}">${i}</a>`;
    if (n < totalPages) pager += `<a href="${pageUrl(n + 1)}">›</a>`;
    pager += '</div>';
    const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>News</div>
    <h1>News &amp; Guides</h1>
    <p>Practical guides and industry notes on stage special effects equipment — sparks, flame, CO2, confetti, atmosphere and B2B sourcing.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="news-grid">${items.map(a => newsCard(a)).join('')}</div>
    ${pager}
  </div>
</section>`;
    const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: 'News & Guides — QIXIN', url: SITE_ORIGIN + '/' + pageUrl(n),
      description: 'Guides and industry notes on stage special effects equipment.',
      mainEntity: { '@type': 'ItemList', numberOfItems: items.length,
        itemListElement: items.map((a, i) => ({ '@type': 'ListItem', position: (n - 1) * PER + i + 1, name: a.title, url: SITE_ORIGIN + '/news/' + a.slug + '.html' })) } };
    write(pageUrl(n), page({ title: n === 1 ? 'News & Guides' : 'News & Guides — Page ' + n, path: pageUrl(n), active: 'news', schema,
      description: 'QIXIN news and guides: cold spark machines, flame projectors, CO2 effects, confetti, fog and haze, DMX control, consumables and B2B sourcing guides.',
      keywords: 'stage effects guides, cold spark machine guide, flame projector safety, CO2 effects explained, confetti launcher types, fog haze differences, DMX512 stage effects',
      image: items[0].img }, content));
  }
  ARTICLES.forEach(a => {
    const B = '../';
    const body = articleBlocks(a);
    const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="${B}index.html">Home</a><span>/</span><a href="${B}news.html">News</a><span>/</span>Article</div>
    <div class="news-date" style="margin-bottom:12px">${esc(a.cat)} · ${fmtDate(a.date)}</div>
    <h1>${esc(a.title)}</h1>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="prose">${body}</div>
    <div style="text-align:center;margin-top:44px;display:flex;justify-content:center;gap:14px;flex-wrap:wrap">
      <a href="${B}products.html" class="btn btn-outline">Browse Products</a>
      <a href="${B}inquiry.html" class="btn">Get a Quote</a>
    </div>
  </div>
</section>`;
    const schema = [
      { '@context': 'https://schema.org', '@type': 'Article',
        headline: a.title, description: a.desc,
        image: SITE_ORIGIN + '/assets/images/products/' + a.img,
        datePublished: a.date, dateModified: a.date,
        mainEntityOfPage: SITE_ORIGIN + '/news/' + a.slug + '.html',
        publisher: { '@type': 'Organization', name: SITE.company } },
      crumbSchema([
        { name: 'Home', url: '' },
        { name: 'News', url: 'news.html' },
        { name: a.title }
      ])
    ];
    write('news/' + a.slug + '.html', page({ title: a.title, path: 'news/' + a.slug + '.html', active: 'news', schema, base: B,
      description: a.desc, keywords: a.title + ', ' + a.cat + ', stage effects, QIXIN', image: a.img }, content));
  });
}

/* APPLICATIONS */
function buildApplications() {
  const apps = [
    ['concerts', 'Concerts & Tours', 'High-impact moments for arena and club stages — spark bursts, flame columns, CO2 hits and confetti drops synchronized to the music.', ['spark', 'flame', 'co2', 'confetti']],
    ['weddings', 'Weddings & Private Events', 'Indoor-safe cold spark fountains for first dances and grand entrances, with low fog and bubbles for atmosphere.', ['spark', 'fog', 'bubble']],
    ['theatre', 'Theatres & Performing Arts', 'Haze for light beams, low fog for scene transitions and controlled spark effects for dramatic cues.', ['fog', 'spark', 'flame']],
    ['clubs', 'Nightclubs & DJ Shows', 'CO2 jets, gas columns, foam and confetti blasters that keep dance floors active all night.', ['co2', 'bubble', 'confetti']],
    ['festivals', 'Festivals & Outdoor Shows', 'Large-format flame projectors, confetti cannons and CO2 effects for open-air stages and crowd moments.', ['flame', 'confetti', 'co2']],
    ['corporate', 'TV, Corporate & Launches', 'Clean spark moments, streamer shots and haze for television sets, product launches and award ceremonies.', ['spark', 'confetti', 'fog']]
  ];
  const cards = apps.map(([id, name, desc, cats]) => `
      <div class="app-card" id="${id}">
        <h3>${esc(name)}</h3>
        <p>${esc(desc)}</p>
        <div class="app-links">${cats.map(cid => `<a href="${catById(cid).id}.html">${esc(catById(cid).name)}</a>`).join('')}</div>
      </div>`).join('');
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>Applications</div>
    <h1>Applications</h1>
    <p>Where QIXIN stage effects are used — matched to the venue, the moment and the audience.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="app-grid">${cards}</div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="prose">
      <h2>Planning an Effect Program</h2>
      <p>Most productions combine three effect layers: an ignition moment that draws attention (spark or flame), an atmospheric layer that shapes light and mood (haze or low fog), and a celebratory finale (confetti, CO2 or snow). Choosing one machine per layer keeps the setup compact while covering every cue in the show.</p>
      <p>Indoor venues need special attention to ceiling height, ventilation and fire-safety rules — which is why cold spark fountains and water-based low fog are the most requested indoor effects. Outdoor venues generally allow larger flame heights, confetti cannons and CO2 plumes, subject to local regulations and audience distances.</p>
      <p>All DMX-compatible QIXIN machines can share a single control console, so effect cues stay synchronized with lighting and music. For smaller events, remote-controlled models allow manual triggering without a console.</p>
      <h2>Build Your Package</h2>
      <p>Browse the categories above to shortlist models for your venue type, then send the model list through the <a href="inquiry.html">quote request page</a>. The sales team will confirm compatibility, voltage and configuration for your project.</p>
    </div>
  </div>
</section>`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebPage',
    name: 'Stage Effect Applications — QIXIN', url: SITE_ORIGIN + '/applications.html',
    description: 'Where QIXIN stage effects are used: concerts, weddings, theatres, nightclubs, festivals and corporate shows.',
    mainEntity: { '@type': 'ItemList', numberOfItems: apps.length,
      itemListElement: apps.map(([id, name], i) => ({ '@type': 'ListItem', position: i + 1, name, url: SITE_ORIGIN + '/applications.html#' + id })) }
  };
  write('applications.html', page({ title: 'Applications', path: 'applications.html', active: 'applications',
    description: 'QIXIN stage effects applications: spark, flame, CO2, confetti, fog and snow machines for concerts, weddings, theatres, clubs, festivals and corporate events.',
    keywords: 'stage effects applications, concert special effects, wedding cold spark, theatre haze effects, nightclub CO2 jet, festival flame projector',
    schema, image: 'effect-05.jpg' }, content));
}

/* CAPABILITIES / MANUFACTURING & OEM */
function buildCapabilities() {
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>Manufacturing &amp; OEM</div>
    <h1>Manufacturing &amp; OEM</h1>
    <p>How QIXIN designs, builds and supports its stage effect equipment.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="prose">
      <h2>Manufacturing Base</h2>
      <p>QIXIN (Guangzhou Qixin Stage Equipment Co., Ltd.) manufactures stage special effects equipment in Guangzhou, China — one of the world's largest production hubs for professional entertainment technology. The product range is developed around the daily needs of rental companies, venues, event agencies and show designers.</p>
      <h2>Complete Product Range</h2>
      <p>The catalogue covers ${CATEGORIES.length} effect categories and ${PRODUCTS.length} models: spark machines, flame projectors, CO2 jets and guns, confetti machines, fog and haze systems, bubble and snow machines, plus the consumables and accessories that keep those systems running.</p>
      <h3>Engineering and Control</h3>
      <p>Machines are engineered for professional touring and installation use. Control options across the range include DMX512, wireless remote, electric control and manual operation. Most models are available in AC110V or AC220V so equipment can be configured for the destination market.</p>
      <h2>OEM &amp; Customization</h2>
      <p>Customization — such as branding, housing color, voltage configuration, control options and effect parameters — is discussed case by case. Send the target models and your requirements through the <a href="inquiry.html">quote request page</a>; engineering feasibility and lead time are confirmed before quotation.</p>
      <h2>Packing &amp; Export</h2>
      <p>Every product page publishes both product size and packing size, so integrators can plan truck packs and storage in advance. Machines are packed in export cartons; shipping options and trade terms are confirmed with the sales team during the inquiry process.</p>
      <h2>How an Order Works</h2>
      <ul>
        <li>Inquiry — send model numbers, quantities, country (for voltage) and project details.</li>
        <li>Specification — the team confirms configuration, customization options and timeline.</li>
        <li>Quotation — pricing based on confirmed models and quantities.</li>
        <li>Production — manufacturing with quality checks before packing.</li>
        <li>Shipment — export packing and shipping arranged per the agreed terms.</li>
      </ul>
      <p>Full details — including payment confirmation, packing and after-sales support — are on the <a href="process.html">order process page</a>.</p>
      <h2>Start With a Shortlist</h2>
      <p>Not sure which models fit your project? The <a href="buying-guide.html">buying guide</a> walks through venue, control and consumables planning, or simply <a href="inquiry.html">describe your show</a> and the team will propose a configuration.</p>
    </div>
    <div style="text-align:center;margin-top:44px"><a href="inquiry.html" class="btn">Discuss Your Requirements</a></div>
  </div>
</section>`;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage',
    name: 'Manufacturing & OEM — QIXIN', url: SITE_ORIGIN + '/capabilities.html',
    description: 'QIXIN manufacturing capabilities: complete stage effect range, DMX512 control, 110V/220V options, OEM customization and export packing.' };
  write('capabilities.html', page({ title: 'Manufacturing & OEM', path: 'capabilities.html', active: 'capabilities',
    description: 'QIXIN stage effect manufacturing and OEM: 7 categories, ' + PRODUCTS.length + ' models, DMX512 control, dual voltage, OEM customization and export packing from Guangzhou.',
    keywords: 'stage effects manufacturer China, OEM stage equipment, stage effect OEM ODM, Guangzhou stage equipment factory', schema }, content));
}

/* FAQ */
function buildFaq() {
  const faqs = [
    ['What power supply do QIXIN machines use?',
     'Most models are available in AC110V or AC220V at 50/60 Hz. The exact voltage options are listed in each product page specification table — state your country when inquiring so the correct configuration is confirmed.'],
    ['How are the machines controlled?',
     'Depending on the model: DMX512, wireless remote, electric control or manual operation. Product pages list the DMX channel count where applicable, and remote-controlled models can be triggered without a console.'],
    ['What spray or throw heights can I expect?',
     'Heights vary by model — spark machines typically reach 1.5 to 5 m, flame projectors from 1 m up to 10 m, and CO2 jets several meters. Exact figures for each machine are published in its specification table.'],
    ['Which consumables do the machines need?',
     'Spark machines use spark powder; haze and smoke machines use fluid; confetti machines use paper and streamers; CO2 effects require CO2 gas; dry ice machines use dry ice; foam machines use foam fluid. The Consumables & Accessories category lists fluids, papers, cylinders, cables and rigging accessories.'],
    ['Are cold spark machines suitable for indoor events?',
     'Cold spark machines produce low-temperature sparks and are widely used indoors at weddings, launches and theatre shows. They must still be operated according to the manual, venue safety rules and local regulations — always run a test before the performance.'],
    ['Can different effect machines run together?',
     'Yes — DMX-compatible machines can be connected to one DMX console and fired in synchronized scenes with lighting cues. For simple setups, remote-controlled models can be triggered manually.'],
    ['Do you offer OEM or customization?',
     'Yes — customization such as branding, housing color, voltage configuration and control options is discussed case by case. Send your requirements through the quote request page and feasibility plus lead time will be confirmed before quotation.'],
    ['Do you work with international buyers?',
     'Yes — this English catalogue is prepared for international B2B buyers. Shipping options and trade terms are confirmed with the sales team during the inquiry process.'],
    ['What should my inquiry include?',
     'Model numbers, estimated quantities, your country (for voltage configuration), the event or installation type, and your expected timeline. That is enough for the team to reply with model options and pricing.'],
    ['How is the equipment packed?',
     'Every product page lists product size and packing size. Machines ship in export cartons; gas cylinders and other regulated consumables follow separate transport rules confirmed at quotation.']
  ];
  const list = faqs.map(([q, a]) => `<div class="faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('');
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>FAQ</div>
    <h1>Frequently Asked Questions</h1>
    <p>Practical answers about voltage, control, consumables, customization and ordering.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="faq-list">${list}</div>
    <div class="section-head" style="margin-top:56px"><div class="section-kicker">Next Step</div><h2>Planning a Purchase?</h2><p>The buying guide walks through venue, power and consumables planning — or send your model list directly.</p></div>
    <div style="text-align:center;display:flex;justify-content:center;gap:14px;flex-wrap:wrap"><a href="buying-guide.html" class="btn btn-outline">Read the Buying Guide</a><a href="inquiry.html" class="btn">Send an Inquiry</a></div>
  </div>
</section>`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    name: 'QIXIN Stage Effects FAQ', url: SITE_ORIGIN + '/faq.html',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  };
  write('faq.html', page({ title: 'FAQ', path: 'faq.html', active: '',
    description: 'QIXIN stage effects FAQ: voltage options, DMX control, spark machine indoor use, consumables, OEM customization and international B2B ordering.',
    keywords: 'stage effects FAQ, cold spark machine FAQ, stage equipment voltage, DMX512 stage effects, stage effect consumables', schema }, content));
}

/* BUYING GUIDE */
function buildGuide() {
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>Buying Guide</div>
    <h1>Stage Effects Buying Guide</h1>
    <p>A practical framework for selecting, powering and controlling stage effect equipment.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="prose">
      <h2>Start From the Venue</h2>
      <p>The venue decides most of the specification. Indoor spaces set the limits: ceiling height determines usable spark and flame effects, ventilation determines how much haze or smoke is comfortable, and the power supply determines how many machines can run at once. Outdoor venues open up larger flame projectors, confetti cannons and CO2 plumes, but introduce wind and audience-distance considerations.</p>
      <h3>Indoor Checklist</h3>
      <p>Measure ceiling height at the effect position, confirm the power circuits (voltage and breaker capacity), check the ventilation or HVAC setup, and review the venue's fire-safety rules before shortlisting machines. Cold spark fountains and water-based low fog are the most common indoor choices because of their controlled output.</p>
      <h3>Outdoor Checklist</h3>
      <p>Confirm weather exposure, gas supply for CO2 or flame effects, safe distances between effects and the audience, and local regulations for open-flame effects. Flame heights from 1 m to 10 m across the QIXIN range allow scaling from private events to festival stages.</p>
      <h2>Match Effects to Show Moments</h2>
      <p>Structure the package around the cues in your show rather than around individual machines:</p>
      <ul>
        <li>Entrances and reveals — cold spark fountains for a controlled, photogenic moment.</li>
        <li>Music drops and accents — CO2 jets and gas columns for impact and reach.</li>
        <li>Atmosphere and lighting — haze or low fog so beams and profiles read on camera.</li>
        <li>Romance and theme — bubbles, smoke bubbles or snow for weddings and seasonal shows.</li>
        <li>Finale — confetti blasters, streamer launchers and flame projectors together.</li>
      </ul>
      <h2>Plan Power and Control</h2>
      <p>Add up the rated power of every machine to size the power distribution, and confirm whether the venue provides 110V or 220V — most QIXIN models are available in both. On the control side, count DMX channels per unit and reserve console capacity; if no console is available, choose models with wireless remote or electric control.</p>
      <h2>Budget the Consumables</h2>
      <p>Effects equipment is only half of the running cost. Spark powder, haze and smoke fluid, confetti paper and streamers, CO2 gas and foam fluid are consumed per show. Estimate usage per performance, add a spare margin, and review the <a href="consumables.html">consumables category</a> so the order covers everything the machines need.</p>
      <h2>Check Safety and Compliance</h2>
      <p>Operate every machine according to its manual, train the operators who will fire the cues, obtain venue approval for indoor effects, and follow local fire regulations. Running a full test before each show is standard practice for professional productions.</p>
      <h2>Shortlist and Inquire</h2>
      <p>Use the catalogue filters to shortlist models by category, open each product page for the full specification table, then send the model list, quantities and country through the <a href="inquiry.html">quote request page</a> — the team will confirm configuration, voltage and pricing.</p>
    </div>
    <div style="text-align:center;margin-top:44px"><a href="products.html" class="btn">Browse the Catalogue</a></div>
  </div>
</section>`;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage',
    name: 'Stage Effects Buying Guide — QIXIN', url: SITE_ORIGIN + '/buying-guide.html',
    description: 'How to choose stage effects equipment: venue planning, effect-to-moment mapping, power and DMX control planning, consumables budgeting and safety compliance.' };
  write('buying-guide.html', page({ title: 'Stage Effects Buying Guide', path: 'buying-guide.html', active: '',
    description: 'Stage effects buying guide: how to choose spark, flame, CO2, confetti and fog equipment by venue, power supply, control system and consumables.',
    keywords: 'stage effects buying guide, how to choose stage effects, stage effect equipment selection, cold spark buying guide, DMX stage effects planning',
    schema, image: 'effect-09.jpg' }, content));
}

/* SITEMAP HTML */
function buildSiteMap() {
  const rows = [
    ['Home', 'index.html'], ['Product Catalogue', 'products.html'], ['Applications', 'applications.html'],
    ['Manufacturing & OEM', 'capabilities.html'], ['Order Process', 'process.html'], ['News & Guides', 'news.html'],
    ['Buying Guide', 'buying-guide.html'], ['FAQ', 'faq.html'],
    ['About Us', 'about.html'], ['Get a Quote', 'inquiry.html'], ['Contact', 'contact.html']
  ].concat(CATEGORIES.map(c => [c.name, c.id + '.html'])).concat([['HTML Site Map', 'sitemap.html']]);
  const main = rows.map((r, i) => `<tr><td>${String(i + 1).padStart(2, '0')}</td><td><a href="${r[1]}">${esc(r[0])}</a></td><td>${esc(r[1])}</td></tr>`).join('');
  const prodRows = PRODUCTS.map((p, i) => `<tr><td>${i + 1}</td><td><a href="products/${p.id}.html">${esc(p.model)} ${esc(p.name)}</a></td><td>${esc(catById(p.cat).name)}</td></tr>`).join('');
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>Site Map</div>
    <h1>Site Map</h1>
    <p>All pages of the QIXIN Stage Effects website.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="section-head"><div class="section-kicker">Navigation</div><h2>Main Pages</h2></div>
    <table class="spec-table"><thead><tr><th>#</th><th>Page</th><th>File</th></tr></thead><tbody>${main}</tbody></table>
    <div class="section-head" style="margin-top:60px"><div class="section-kicker">Catalogue</div><h2>All Products</h2></div>
    <table class="spec-table"><thead><tr><th>#</th><th>Product</th><th>Category</th></tr></thead><tbody>${prodRows}</tbody></table>
    <div class="section-head" style="margin-top:60px"><div class="section-kicker">News</div><h2>Articles &amp; Guides</h2></div>
    <table class="spec-table"><thead><tr><th>#</th><th>Article</th><th>Category</th></tr></thead><tbody>${ARTICLES.map((a, i) => `<tr><td>${i + 1}</td><td><a href="news/${a.slug}.html">${esc(a.title)}</a></td><td>${esc(a.cat)}</td></tr>`).join('')}</tbody></table>
  </div>
</section>`;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Site Map', url: SITE_ORIGIN + '/sitemap.html' };
  write('sitemap.html', page({ title: 'Site Map', path: 'sitemap.html', active: '', schema,
    keywords: 'QIXIN site map, stage effects website map' }, content));
}

/* 404 — no canonical / OG / structured data / redirects */
function build404() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page Not Found | QIXIN Stage Effects</title>
  <meta name="description" content="The page you requested was not found.">
  <meta name="robots" content="noindex,follow">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%230a0c0b'/%3E%3Ccircle cx='16' cy='16' r='9' fill='none' stroke='%23c6ff3d' stroke-width='3'/%3E%3C/svg%3E">
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
${header('')}
<section class="notfound">
  <div class="wrap">
    <div class="code">404</div>
    <h1>Page Not Found</h1>
    <p>The page you requested does not exist or has been moved.</p>
    <div class="notfound-links">
      <a href="index.html" class="btn">Back to Home</a>
      <a href="sitemap.html" class="btn btn-outline">View Site Map</a>
    </div>
  </div>
</section>
${footer()}
<script src="assets/js/data.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>`;
  write('404.html', html);
}

/* ROBOTS + XML SITEMAP + LLM DISCOVERY FILES */
function buildRobotsAndXml() {
  const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'anthropic-ai', 'PerplexityBot',
    'Google-Extended', 'Applebot', 'Applebot-Extended', 'Bytespider', 'meta-externalagent', 'Amazonbot', 'CCBot'];
  const robot = `# QIXIN Stage Effects — robots.txt
User-agent: *
Allow: /
Allow: /assets/

User-agent: Baiduspider
Allow: /
Allow: /assets/

User-agent: Googlebot
Allow: /
Allow: /assets/

${aiBots.map(b => `User-agent: ${b}\nAllow: /\n`).join('\n')}
Host: ${SITE_ORIGIN}
Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
  write('robots.txt', robot);

  const urls = ['index.html', 'products.html', 'applications.html', 'capabilities.html', 'process.html', 'news.html', 'faq.html', 'buying-guide.html', 'about.html', 'inquiry.html', 'contact.html', 'sitemap.html']
    .concat(CATEGORIES.map(c => c.id + '.html'))
    .concat(ARTICLES.map(a => 'news/' + a.slug + '.html'))
    .concat(PRODUCTS.map(p => 'products/' + p.id + '.html'));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>\n    <loc>${SITE_ORIGIN}/${u === 'index.html' ? '' : u}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${u === 'index.html' ? '1.0' : u === 'products.html' ? '0.9' : u.startsWith('products/') ? '0.6' : '0.7'}</priority>\n  </url>`).join('\n')}
</urlset>
`;
  write('sitemap.xml', xml);

  /* llms.txt — concise site map for AI answer engines */
  const O = SITE_ORIGIN;
  const core = [
    ['Home', '/', SITE.description],
    ['Product Catalogue', '/products.html', `All ${PRODUCTS.length} stage effect machines across ${CATEGORIES.length} categories with full specifications.`],
    ['Applications', '/applications.html', 'Where the equipment is used: concerts, weddings, theatres, nightclubs, festivals and corporate shows.'],
    ['Manufacturing & OEM', '/capabilities.html', 'Manufacturing base, product range, OEM customization, packing and export process.'],
    ['How to Order', '/process.html', 'Eight-step B2B order process: inquiry, configuration, quotation, production, packing, shipment and after-sales.'],
    ['Stage Effects Buying Guide', '/buying-guide.html', 'Venue planning, effect selection, power and control planning, consumables budgeting and safety.'],
    ['FAQ', '/faq.html', 'Voltage, control, spark indoor use, consumables, OEM and ordering questions answered.'],
    ['News & Guides', '/news.html', 'Guides on spark, flame, CO2, confetti, fog, snow, DMX control, consumables and B2B sourcing.'],
    ['About', '/about.html', 'Company profile of Guangzhou Qixin Stage Equipment Co., Ltd.'],
    ['Get a Quote', '/inquiry.html', 'Quote request channels: WeChat, WhatsApp, LINE, Messenger and KAKAO.'],
    ['Contact', '/contact.html', 'Contact channels for product inquiries and technical support.']
  ];
  const llms = [
    `# ${SITE.brand} Stage Effects`, '',
    `> ${SITE.company} (${SITE.brand}) manufactures stage special effects equipment — spark machines, flame projectors, CO2 jets, confetti machines, fog and haze machines, bubble and snow machines, and stage consumables — for live events, theatres, venues and installations worldwide.`, '',
    '## Pages', '',
    ...core.map(([n, p, d]) => `- [${n}](${O}${p}): ${d}`), '',
    '## Product Categories', '',
    ...CATEGORIES.map(c => `- [${c.name}](${O}/${c.id}.html): ${c.desc} ${productsByCat(c.id).length} models.`), '',
    '## Products', '',
    ...PRODUCTS.map(p => `- [${p.model} ${p.name}](${O}/products/${p.id}.html): ${p.tag} (Category: ${catById(p.cat).name})`), ''
  ].join('\n');
  write('llms.txt', llms);

  /* llms-full.txt — extended version with per-product specifications */
  const full = [
    `# ${SITE.brand} Stage Effects — Full Product Reference`, '',
    `> ${SITE.company} (${SITE.brand}), Guangzhou, China. Stage special effects equipment manufacturer for B2B buyers.`, '',
    '## Categories', '',
    ...CATEGORIES.map(c => `- ${c.name} (${c.cn}): ${c.desc}`), '',
    '## Products', ''
  ].join('\n');
  const fullBody = PRODUCTS.map(p => {
    const c = catById(p.cat);
    return [
      `### ${p.model} — ${p.name}`,
      `- Category: ${c.name}`,
      `- Page: ${O}/products/${p.id}.html`,
      `- Summary: ${p.tag}`,
      '- Features:',
      ...p.features.map(f => `  - ${f}`),
      '- Specifications:',
      ...p.specs.map(s => `  - ${s.label}: ${s.value}`), ''
    ].join('\n');
  }).join('\n');
  write('llms-full.txt', full + '\n' + fullBody);
}

/* ---------- run ---------- */
buildHome();
buildProducts();
buildCategories();
buildDetails();
buildApplications();
buildCapabilities();
buildProcess();
buildNews();
buildFaq();
buildGuide();
buildAbout();
buildContact();
buildInquiry();
buildSiteMap();
build404();
buildRobotsAndXml();
console.log('Built:', PRODUCTS.length, 'product pages +', CATEGORIES.length, 'category pages + core pages + applications/capabilities/faq/guide');
