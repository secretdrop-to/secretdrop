(function () {
  var root = document.documentElement;
  var onionHosts = {
    'relay.secretdrop.to': 'relaysdwbfw2ey2btzywtebmvytqqr5gw47udzw3qgx4shsqcbvuplid.onion',
    'xmr.secretdrop.to': 'xmrsdtohptk6rfvqkcwteu3ucwg4ujd5jrf77oxtnvxaqhd76e5v4zad.onion'
  };
  var themeHosts = Object.keys(onionHosts).concat(Object.values(onionHosts));
  function load(key) {
    try {
      return sessionStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  var theme = load('sd_theme');
  var note = /^#theme=(light|dark)$/.exec(location.hash);
  if (note) {
    theme = note[1];
    history.replaceState(history.state, '', location.pathname + location.search);
    try {
      sessionStorage.setItem('sd_theme', theme);
    } catch (e) {}
  }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  root.setAttribute('data-theme', theme);

  var now = new Date();
  var monthDay = (now.getMonth() + 1) * 100 + now.getDate();
  var season = '';
  if (monthDay >= 1201 || monthDay <= 106) season = 'christmas';
  else if (monthDay >= 212 && monthDay <= 214) season = 'valentine';
  else if (monthDay >= 416 && monthDay <= 422) season = 'birthday';
  else if (monthDay >= 1025 && monthDay <= 1031) season = 'halloween';
  if (season) root.setAttribute('data-season', season);

  var langs = root.getAttribute('data-translations');
  var lang = (load('sd_lang') || navigator.language || 'en').toLowerCase().split('-')[0];
  if (langs && langs.split(' ').indexOf(lang) !== -1) {
    window._langEarly = { code: lang, res: fetch('/lang/' + lang + '.json') };
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try {
          sessionStorage.setItem('sd_theme', next);
        } catch (e) {}
      });
    }
    if (location.hostname.endsWith('.onion')) {
      document.querySelectorAll('a[data-onion]').forEach(function (link) {
        link.protocol = 'http:';
        link.hostname = onionHosts[link.hostname];
      });
    }
  });

  function passTheme(e) {
    var link = e.target.closest('a[href]');
    var chosen = load('sd_theme');
    if (!link || link.hash || themeHosts.indexOf(link.hostname) === -1) return;
    if (chosen !== 'light' && chosen !== 'dark') return;
    var href = link.href;
    link.href = href + '#theme=' + chosen;
    setTimeout(function () {
      link.href = href;
    }, 0);
  }
  document.addEventListener('click', passTheme);
  document.addEventListener('auxclick', passTheme);
})();
