/*
 * Light/dark override for the masthead toggle.
 *
 * The system preference is the default. A click stores only an explicit
 * override in localStorage; the head's <meta name="color-scheme"> carries it
 * and assets/css/main.scss maps it back onto color-scheme, so the palette
 * itself never depends on JavaScript. This file only keeps that meta, the
 * button state and the browser UI color in sync.
 */
(function () {
  var KEY = 'color-scheme';
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="color-scheme"]');
  var button = document.querySelector('.theme-toggle');
  var colorMeta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;

  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function isDark() {
    var mode = stored();
    if (mode === 'dark') return true;
    if (mode === 'light') return false;
    return media.matches;
  }

  function paint() {
    var mode = stored();
    var dark = isDark();
    meta.content = mode || 'light dark';
    root.setAttribute('data-scheme', dark ? 'dark' : 'light');
    if (colorMeta) colorMeta.content = dark ? '#14181c' : '#ffffff';
    if (button) {
      var label = dark ? 'Switch to light theme' : 'Switch to dark theme';
      button.setAttribute('aria-label', label);
      button.title = label;
    }
  }

  if (button) {
    button.addEventListener('click', function () {
      /* toggling back to the system preference drops the override instead of
         pinning it: the OS may switch schemes on its own later */
      var target = isDark() ? 'light' : 'dark';
      var system = media.matches ? 'dark' : 'light';
      try {
        if (target === system) localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, target);
      } catch (e) {}
      paint();
    });
  }

  if (media.addEventListener) media.addEventListener('change', paint);
  else if (media.addListener) media.addListener(paint);

  /* the override can change in another tab */
  window.addEventListener('storage', function (event) {
    if (event.key === KEY || event.key === null) paint();
  });

  paint();
})();
