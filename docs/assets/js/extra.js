// Accessibility: tables that scroll sideways on narrow screens can be reached and scrolled with the keyboard.
document$.subscribe(function () {
  document.querySelectorAll('.md-typeset__scrollwrap').forEach(function (el) {
    if (el.scrollWidth > el.clientWidth) { el.setAttribute('tabindex', '0'); el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Table, scrolls sideways'); }
  });
});
