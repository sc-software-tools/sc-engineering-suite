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
