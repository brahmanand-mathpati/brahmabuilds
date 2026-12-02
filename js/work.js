(function(){
  'use strict';
  var pf = document.getElementById('pf');
  var saved = localStorage.getItem('bb-theme');
  if (saved === 'light' || saved === 'dark') pf.setAttribute('data-theme', saved);
  function applyLabel(){
    var light = pf.getAttribute('data-theme') === 'light';
    document.getElementById('themeToggle').setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  }
  applyLabel();
  document.getElementById('themeToggle').addEventListener('click', function(){
    var next = pf.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    pf.setAttribute('data-theme', next);
    localStorage.setItem('bb-theme', next);
    applyLabel();
  });
})();
