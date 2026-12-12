// Accessibility: tables that scroll sideways on narrow screens can be reached and scrolled with the keyboard.
document$.subscribe(function () {
  document.querySelectorAll('.md-typeset__scrollwrap').forEach(function (el) {
    if (el.scrollWidth > el.clientWidth) { el.setAttribute('tabindex', '0'); el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Table, scrolls sideways'); }
  });
});

// Each app's own colours on its section of the site (the same "flair" the apps use: a gradient bar, a soft wash, a
// glow on the logo). The section comes from the address, so the home page and shared pages keep the suite colours.
(function () {
  var sections = { 'sc-quality': 'quality', 'delivery-insight': 'deliverylens', 'release-readiness': 'releaseready', 'audit-evidence': 'auditbinder' };
  function mark() {
    var first = location.pathname.split('/').filter(Boolean)[0] || '';
    var app = sections[first];
    if (app) document.documentElement.setAttribute('data-app', app);
    else document.documentElement.removeAttribute('data-app');
  }
  mark();
  if (window.document$) document$.subscribe(mark);
})();

// Identity: a banner at the top of each app's main page and of the home page, and app colours on the home page cards.
(function () {
  var icons = { quality: 'assets/img/sc-quality/icon.svg', deliverylens: 'assets/img/delivery-insight-icon.svg',
                releaseready: 'assets/img/release-readiness-icon.svg', auditbinder: 'assets/img/audit-evidence-icon.svg',
                suite: 'assets/img/sc-engineering-mark-512.png' };
  var cardApp = { 'sc-quality': 'quality', 'delivery-insight': 'deliverylens', 'release-readiness': 'releaseready', 'audit-evidence': 'auditbinder' };
  function root() { var b = document.querySelector('link[rel="icon"]'); return b ? b.href.replace(/favicon\.svg.*$/, '') : '/'; }
  function hero() {
    var parts = location.pathname.split('/').filter(Boolean);
    var app = document.documentElement.getAttribute('data-app');
    var isHome = parts.length === 0 || (parts.length === 1 && parts[0] === 'index.html');
    if (isHome) { document.documentElement.setAttribute('data-app', 'suite'); app = 'suite'; }
    var isMain = isHome || (app && parts.length === 1);
    var art = document.querySelector('.md-content__inner');
    if (!art || !isMain || art.querySelector('.app-hero')) return;
    var h1 = art.querySelector('h1'); if (!h1) return;
    var p = h1.nextElementSibling && h1.nextElementSibling.tagName === 'P' ? h1.nextElementSibling : null;
    var box = document.createElement('div'); box.className = 'app-hero';
    var img = document.createElement('img'); img.src = root() + icons[app]; img.alt = ''; img.className = 'app-hero__icon';
    var text = document.createElement('div'); text.className = 'app-hero__text';
    h1.parentNode.insertBefore(box, h1); box.appendChild(img); box.appendChild(text); text.appendChild(h1); if (p) text.appendChild(p);
    if (isHome) art.querySelectorAll('.grid.cards > ul > li, .grid.cards > ol > li').forEach(function (li) {
      var a = li.querySelector('a[href]'); if (!a) return;
      var key = (a.getAttribute('href') || '').replace(/^\.?\//, '').split('/')[0];
      if (cardApp[key]) li.setAttribute('data-card-app', cardApp[key]);
    });
  }
  hero();
  if (window.document$) document$.subscribe(hero);
})();

// The browser tab shows the icon of the app whose section you are in; the suite icon everywhere else.
(function () {
  var tabIcons = { quality: 'assets/img/sc-quality/icon.svg', deliverylens: 'assets/img/delivery-insight-icon.svg',
                   releaseready: 'assets/img/release-readiness-icon.svg', auditbinder: 'assets/img/audit-evidence-icon.svg' };
  function setIcon() {
    var link = document.querySelector('link[rel="icon"]'); if (!link) return;
    if (!link.dataset.suite) link.dataset.suite = link.href;
    var root = link.dataset.suite.replace(/favicon\.svg.*$/, '');
    var app = document.documentElement.getAttribute('data-app');
    link.href = tabIcons[app] ? root + tabIcons[app] : link.dataset.suite;
  }
  setIcon();
  if (window.document$) document$.subscribe(setIcon);
})();

// Phones show tables as cards: each cell carries its column name so it can be shown beside the value.
(function () {
  function label() {
    document.querySelectorAll('.md-typeset table:not([class])').forEach(function (t) {
      var heads = [].map.call(t.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
      t.querySelectorAll('tbody tr').forEach(function (tr) {
        [].forEach.call(tr.children, function (td, i) { if (heads[i] && !td.hasAttribute('data-label')) td.setAttribute('data-label', heads[i]); });
      });
    });
  }
  label();
  if (window.document$) document$.subscribe(label);
})();
