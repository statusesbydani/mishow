(function () {
  var root = document.documentElement;
  var stored = localStorage.getItem('theme');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var initial = stored || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  window.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.theme-toggle');
    var navBtn = document.querySelector('.nav-toggle-btn');
    var navLinks = document.querySelector('.nav-links');

    function updateIcon() {
      if (!toggle) return;
      toggle.textContent = root.getAttribute('data-theme') === 'dark' ? '☀' : '☾';
    }
    updateIcon();

    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateIcon();
      });
    }

    if (navBtn && navLinks) {
      navBtn.addEventListener('click', function () {
        navLinks.classList.toggle('open');
      });
    }
  });
})();
