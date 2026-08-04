/* Shared chrome: mockup banner, layout switcher, style switcher.
   Theme choice persists across layouts so you can hold a style and walk the
   three layouts, or hold a layout and walk the three styles. */

const LAYOUTS = [
  { id:'gallery',  file:'gallery.html',  label:'Gallery',    blurb:'The photography is the product' },
  { id:'heritage', file:'heritage.html', label:'Heritage',   blurb:'27 years is the reason to trust it' },
  { id:'spec',     file:'spec.html',     label:'Spec Sheet', blurb:'Purpose-built, and here are the numbers' }
];

const THEMES = [
  { id:'neutral', label:'Neutral' },
  { id:'creator', label:'Creator' },
  { id:'mustang', label:'Mustang' }
];

function currentTheme() {
  const q = new URLSearchParams(location.search).get('style');
  if (q && THEMES.some(t => t.id === q)) return q;
  try {
    const s = localStorage.getItem('mm-theme');
    if (s && THEMES.some(t => t.id === s)) return s;
  } catch (e) {}
  return 'neutral';
}

function setTheme(id) {
  document.documentElement.setAttribute('data-theme', id);
  try { localStorage.setItem('mm-theme', id); } catch (e) {}
  document.querySelectorAll('[data-theme-btn]').forEach(a => {
    a.setAttribute('aria-current', a.dataset.themeBtn === id ? 'true' : 'false');
  });
}

/* apply before paint to avoid a flash of the wrong theme */
document.documentElement.setAttribute('data-theme', currentTheme());

function buildChrome(activeLayout) {
  const theme = currentTheme();

  const layoutLinks = LAYOUTS.map(l =>
    `<a href="${l.file}" title="${l.blurb}" aria-current="${l.id === activeLayout}">${l.label}</a>`
  ).join('');

  const themeLinks = THEMES.map(t =>
    `<a href="#" data-theme-btn="${t.id}" aria-current="${t.id === theme}">${t.label}</a>`
  ).join('');

  const bar = document.createElement('div');
  bar.id = 'mockbar';
  bar.innerHTML = `
    <div class="mb-in">
      <span class="mb-tag">Mockup</span>
      <span class="mb-txt"><b>Not Mustang Armament's real website.</b> An unaffiliated concept — real catalog, real photos. <a href="about.html" style="color:#ffcf2d;text-decoration:underline">what this is</a></span>
      <span class="mb-sp"></span>
      <span class="sw"><span class="sw-lab">Layout</span>${layoutLinks}</span>
      <span class="sw"><span class="sw-lab">Style</span>${themeLinks}</span>
    </div>`;
  document.body.prepend(bar);

  bar.querySelectorAll('[data-theme-btn]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); setTheme(a.dataset.themeBtn); });
  });
  setTheme(theme);
}

/* ---------- shared renderers ---------- */
function productCard(p, w) {
  return `<a class="card" href="#">
    <div class="card-img">
      <span class="tag${p.stock ? '' : ' out'}">${p.stock ? 'In stock' : 'Build to order'}</span>
      <img loading="lazy" src="${img(p.h, w || 800)}" alt="${p.name}">
    </div>
    <div class="card-b">
      <div class="cal">${p.cal}</div>
      <h3>${p.name}</h3>
      <div class="price">${money(p.price)}</div>
      <div class="fin">Financing available at checkout</div>
    </div>
  </a>`;
}

function siteHeader() {
  return `
  <div class="util"><div class="wrap">
    <span>Fredericksburg, Virginia</span>
    <span>Federally licensed manufacturer</span>
    <span class="sp"></span>
    <span>Create account</span><span>Sign in</span>
  </div></div>
  <div class="nav"><div class="wrap">
    <a class="brand" href="gallery.html"><img src="${img(LOGO, 420)}" alt="Mustang Armament &amp; Consulting"></a>
    <a class="n" href="#rifles">Rifles</a>
    <a class="n" href="#built">How it's built</a>
    <a class="n" href="#story">The name</a>
    <a class="n" href="#more">Suppressors &amp; training</a>
    <a class="cta" href="#rifles">Shop in stock</a>
  </div></div>`;
}

function siteFooter() {
  return `<footer><div class="wrap">
    <div>
      <h4>Mustang Armament</h4>
      <div style="max-width:30ch">American billet AR manufacturer. Veteran owned. Fredericksburg, Virginia 22406.</div>
    </div>
    <div><h4>Rifles</h4><a href="#">Chesty Series</a><a href="#">Fox Series</a><a href="#">Classic Series</a><a href="#">AR-9 Series</a></div>
    <div><h4>More</h4><a href="#">Suppressors</a><a href="#">Custom builds</a><a href="#">Training Division</a><a href="#">Consulting</a></div>
    <div><h4>Support</h4><a href="#">Contact</a><a href="#">Manual &amp; warranty</a><a href="#">Store policies</a><a href="#">Privacy</a></div>
    <div><h4>This page</h4><a href="about.html">What this mockup is</a></div>
  </div></footer>`;
}

function mockNote(text) {
  return `<div class="wrap" style="padding:1.6rem 0 2.2rem"><div class="notebox">${text}</div></div>`;
}
