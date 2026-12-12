/* QIXIN Stage Effects — site interactions */

document.addEventListener('DOMContentLoaded', () => {

  /* mobile nav */
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  /* active nav item */
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#mainNav a').forEach(a => {
    if (a.getAttribute('href') === here) a.classList.add('active');
  });

  /* product filters */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('productSearch');
  const cards = Array.from(document.querySelectorAll('.product-card'));
  const counter = document.getElementById('resultCount');
  let currentCat = 'all';

  function applyFilters() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const okCat = currentCat === 'all' || card.dataset.cat === currentCat;
      const text = card.dataset.search || '';
      const okQ = !q || text.includes(q);
      const show = okCat && okQ;
      card.style.display = show ? '' : 'none';
      if (show) shown++;
    });
    if (counter) counter.textContent = shown;
    const none = document.getElementById('noResults');
    if (none) none.style.display = shown ? 'none' : 'block';
  }

  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.filter;
    applyFilters();
  }));
  if (searchInput) searchInput.addEventListener('input', applyFilters);

  /* search term from URL (?q=) — supports site SearchAction */
  const urlQ = new URLSearchParams(location.search).get('q');
  if (searchInput && urlQ) {
    searchInput.value = urlQ;
    applyFilters();
  }

  /* detail gallery thumbnails */
  const mainImg = document.getElementById('detailMainImg');
  document.querySelectorAll('.detail-thumbs img').forEach(t => {
    t.addEventListener('click', () => {
      if (!mainImg) return;
      mainImg.src = t.dataset.full || t.src;
      document.querySelectorAll('.detail-thumbs img').forEach(x => x.classList.remove('active'));
      t.classList.add('active');
    });
  });

  /* inquiry form */
  const form = document.getElementById('inquiryForm');
  if (form) {
    const productSelect = document.getElementById('inqProduct');
    const preset = new URLSearchParams(location.search).get('product');
    if (productSelect && preset) productSelect.value = preset;

    form.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(form);
      const lines = [
        'QIXIN — B2B PRODUCT INQUIRY',
        '--------------------------------',
        'Name:        ' + (fd.get('name') || '-'),
        'Company:     ' + (fd.get('company') || '-'),
        'Email:       ' + (fd.get('email') || '-'),
        'Country:     ' + (fd.get('country') || '-'),
        'Product:     ' + (fd.get('product') || '-'),
        'Quantity:    ' + (fd.get('quantity') || '-'),
        'Message:     ' + (fd.get('message') || '-'),
        '--------------------------------',
        'Submitted:   ' + new Date().toISOString()
      ].join('\n');
      const result = document.getElementById('inquiryResult');
      const out = document.getElementById('inquiryOutput');
      if (out) out.textContent = lines;
      if (result) result.style.display = 'block';
      const copy = document.getElementById('copyInquiry');
      if (copy) {
        copy.onclick = () => {
          navigator.clipboard.writeText(lines).then(() => {
            copy.textContent = 'Copied';
            setTimeout(() => { copy.textContent = 'Copy Inquiry'; }, 1800);
          });
        };
      }
      form.reset();
    });
  }
});
