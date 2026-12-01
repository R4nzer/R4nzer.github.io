/*
 * English / 中文 switch.
 *
 * Both languages are already in the document; this only puts `zh` on <html>
 * so the CSS in assets/css/main.scss hides the other one, and remembers the
 * choice for the next visit. The pre-paint script in _includes/head/custom.html
 * applies the stored value before first paint, so nothing flashes.
 */
(function () {
  var KEY = 'lang';
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="color-scheme"]');

  function stored() {
    var value = null;
    try { value = localStorage.getItem(KEY); } catch (e) {}
    if (value === null) {
      /* first visit: follow the browser, the way the reference site does not */
      value = (navigator.language || 'en').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
    }
    return value;
  }

  function apply(zh) {
    root.classList.toggle('zh', zh);
    root.setAttribute('lang', zh ? 'zh-Hans' : 'en');
    /* one page, two titles */
    document.title = zh ? 'Runze Ma \u00b7 \u4e2a\u4eba\u4e3b\u9875' : 'Runze Ma - Homepage';
    var button = document.querySelector('.lang-toggle');
    if (button) {
      var label = zh ? 'Switch to English' : '切换到中文';
      button.setAttribute('aria-label', label);
      button.title = zh ? 'English' : '中文';
    }
  }

  apply(stored() === 'zh');

  var button = document.querySelector('.lang-toggle');
  if (button) {
    button.addEventListener('click', function () {
      var zh = !root.classList.contains('zh');
      apply(zh);
      try { localStorage.setItem(KEY, zh ? 'zh' : 'en'); } catch (e) {}
    });
  }

  /* another tab changed it */
  window.addEventListener('storage', function (event) {
    if (event.key === KEY || event.key === null) apply(stored() === 'zh');
  });
})();
