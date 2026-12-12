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
      ${link('products.html', 'Products', 'products')}
      ${link('about.html', 'About', 'about')}
      ${link('inquiry.html', 'Inquiry', 'inquiry')}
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
      <div class="footer-links">${cats}<a href="${base}products.html">All Products</a><a href="${base}sitemap.html">Site Map</a></div>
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
  <img class="hero-bg" src="assets/images/products/effect-02.jpg" alt="Cold spark effects on stage">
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

<section class="cta-band">
  <div class="cta-inner">
    <div class="section-kicker">B2B Inquiries Welcome</div>
    <h2>Need a Complete Effect Package?</h2>
    <p>Tell us your project requirements and our team will help you select the right equipment configuration.</p>
    <a href="inquiry.html" class="btn">Submit an Inquiry</a>
  </div>
</section>`;

  const schema = {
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
  };
  write('index.html', page({ title: 'Stage Special Effects Equipment Manufacturer', path: '', active: 'home', schema,
    keywords: 'stage effects manufacturer, cold spark machine, flame projector, CO2 jet, confetti machine, fog machine, China stage equipment' }, content));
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
    const schema = {
      '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: c.name + ' — QIXIN', url: SITE_ORIGIN + '/' + c.id + '.html',
      description: c.desc,
      mainEntity: { '@type': 'ItemList', numberOfItems: list.length,
        itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.model + ' ' + p.name, url: SITE_ORIGIN + '/products/' + p.id + '.html' })) }
    };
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
    const schema = {
      '@context': 'https://schema.org', '@type': 'Product',
      name: p.model + ' ' + p.name, model: p.model,
      description: p.tag,
      category: c.name,
      image: SITE_ORIGIN + '/assets/images/products/' + p.image,
      url: SITE_ORIGIN + '/products/' + p.id + '.html',
      brand: { '@type': 'Brand', name: 'QIXIN' },
      manufacturer: { '@type': 'Organization', name: SITE.company },
      additionalProperty: p.specs.map(s => ({ '@type': 'PropertyValue', name: s.label, value: s.value }))
    };
    write('products/' + p.id + '.html', page({ title: p.model + ' ' + p.name, path: 'products/' + p.id + '.html', active: 'products', schema, base: B,
      description: p.model + ' ' + p.name + ' — ' + p.tag + ' Full specifications and B2B inquiry.',
      keywords: p.model + ', ' + p.name + ', ' + c.name + ', QIXIN stage effects', image: p.image }, content));
  });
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

/* INQUIRY */
function buildInquiry() {
  const opts = PRODUCTS.map(p => `<option value="${esc(p.model + ' — ' + p.name)}">${esc(p.model)} — ${esc(p.name)}</option>`).join('');
  const content = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span>Inquiry</div>
    <h1>B2B Inquiry</h1>
    <p>Tell us what you need. We will respond with model options, specifications and pricing.</p>
  </div>
</section>
${qrChannels()}
<section class="alt">
  <div class="wrap">
    <div class="section-head" style="margin-bottom:28px"><div class="section-kicker">Or Use the Form</div><h2>Send a Written Inquiry</h2><p>Prefer email? Prepare a structured inquiry below and copy it to your chosen channel.</p></div>
    <form class="form-wrap" id="inquiryForm">
      <div class="form-row">
        <div class="field"><label for="inqName">Your Name *</label><input id="inqName" name="name" required placeholder="Full name"></div>
        <div class="field"><label for="inqCompany">Company *</label><input id="inqCompany" name="company" required placeholder="Company name"></div>
      </div>
      <div class="form-row">
        <div class="field"><label for="inqEmail">Email *</label><input id="inqEmail" name="email" type="email" required placeholder="name@company.com"></div>
        <div class="field"><label for="inqCountry">Country / Region</label><input id="inqCountry" name="country" placeholder="Country"></div>
      </div>
      <div class="form-row">
        <div class="field"><label for="inqProduct">Product of Interest</label><select id="inqProduct" name="product"><option value="">— Select a model —</option>${opts}</select></div>
        <div class="field"><label for="inqQty">Estimated Quantity</label><input id="inqQty" name="quantity" placeholder="e.g. 10 units"></div>
      </div>
      <div class="field"><label for="inqMessage">Project Details / Message *</label><textarea id="inqMessage" name="message" required placeholder="Describe your event, venue size, control requirements or any customization needed."></textarea></div>
      <button type="submit" class="btn btn-block">Prepare Inquiry</button>
      <p class="form-note">Your inquiry is formatted below so it can be copied and sent to our sales team.</p>
      <div class="inquiry-result" id="inquiryResult">
        <h3>Inquiry Ready</h3>
        <pre id="inquiryOutput"></pre>
        <button type="button" class="btn btn-sm" id="copyInquiry">Copy Inquiry</button>
      </div>
    </form>
  </div>
</section>`;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'B2B Inquiry', url: SITE_ORIGIN + '/inquiry.html', description: 'Submit a B2B inquiry to QIXIN Stage Effects.' };
  write('inquiry.html', page({ title: 'B2B Inquiry', path: 'inquiry.html', active: 'inquiry', schema,
    keywords: 'stage equipment quotation, B2B inquiry, QIXIN stage effects quote' }, content));
}

/* SITEMAP HTML */
function buildSiteMap() {
  const rows = [
    ['Home', 'index.html'], ['Product Catalogue', 'products.html'], ['About Us', 'about.html'],
    ['B2B Inquiry', 'inquiry.html'], ['Contact', 'contact.html']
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

/* ROBOTS + XML SITEMAP */
function buildRobotsAndXml() {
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

Host: ${SITE_ORIGIN}
Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
  write('robots.txt', robot);

  const urls = ['index.html', 'products.html', 'about.html', 'inquiry.html', 'contact.html', 'sitemap.html']
    .concat(CATEGORIES.map(c => c.id + '.html'))
    .concat(PRODUCTS.map(p => 'products/' + p.id + '.html'));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>\n    <loc>${SITE_ORIGIN}/${u === 'index.html' ? '' : u}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${u === 'index.html' ? '1.0' : u === 'products.html' ? '0.9' : u.startsWith('products/') ? '0.6' : '0.7'}</priority>\n  </url>`).join('\n')}
</urlset>
`;
  write('sitemap.xml', xml);
}

/* ---------- run ---------- */
buildHome();
buildProducts();
buildCategories();
buildDetails();
buildAbout();
buildContact();
buildInquiry();
buildSiteMap();
build404();
buildRobotsAndXml();
console.log('Built:', PRODUCTS.length, 'product pages +', CATEGORIES.length, 'category pages + core pages');
