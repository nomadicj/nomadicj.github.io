---
layout: null
sitemap:
  exclude: 'yes'
---

// The initial theme is set by an inline script in <head> so the page
// doesn't flash the wrong colours. This only wires up the toggle button.
(function () {
  var button = document.querySelector('.theme-toggle');
  if (!button) return;

  button.addEventListener('click', function () {
    var root = document.documentElement;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();
