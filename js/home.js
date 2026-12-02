(function(){
  'use strict';
  var pf = document.getElementById('pf');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- theme ----
  var saved = localStorage.getItem('bb-theme');
  if (saved === 'light' || saved === 'dark') pf.setAttribute('data-theme', saved);
  function applyThemeLabel(){
    var light = pf.getAttribute('data-theme') === 'light';
    document.getElementById('themeToggle').setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  }
  applyThemeLabel();
  document.getElementById('themeToggle').addEventListener('click', function(){
    var next = pf.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    pf.setAttribute('data-theme', next);
    localStorage.setItem('bb-theme', next);
    applyThemeLabel();
  });

  // ---- loader ----
  var loader = document.getElementById('loader');
  var loaderPct = document.getElementById('loaderPct');
  var loaderBar = document.getElementById('loaderBar');
  var statEls = { c1: document.getElementById('statC1'), c2: document.getElementById('statC2'), c3: document.getElementById('statC3'), c4: document.getElementById('statC4') };
  function setStats(t){
    statEls.c1.textContent = Math.round(6 * t);
    statEls.c2.innerHTML = Math.round(500 * t) + '<span class="cy">K</span>';
    statEls.c3.textContent = Math.round(2 * t);
    statEls.c4.textContent = Math.round(3 * t);
  }
  if (reduce) {
    loader.classList.add('out');
    loader.style.display = 'none';
    setStats(1);
  } else {
    var start = Date.now();
    var timer = setInterval(function(){
      var ms = Date.now() - start;
      var pct = Math.min(100, Math.round(ms / 14));
      loaderPct.innerHTML = pct + '<span class="cy">%</span>';
      loaderBar.style.width = pct + '%';
      var raw = Math.max(0, Math.min(1, (ms - 2500) / 1700));
      var t = 1 - Math.pow(1 - raw, 3);
      setStats(t);
      if (ms > 2400) loader.classList.add('out');
      if (raw >= 1) { clearInterval(timer); setTimeout(function(){ loader.style.display = 'none'; }, 850); }
    }, 40);
  }

  // ---- approach words reveal ----
  var text = 'Most data projects die between the notebook and the business. My work starts from the question you need answered and ends in production: tested pipelines, dashboards people open, and models with honest numbers.';
  var holder = document.getElementById('approachWords');
  text.split(' ').forEach(function(w){
    var span = document.createElement('span');
    span.className = 'w';
    span.textContent = w + ' ';
    holder.appendChild(span);
  });

  // ---- marquee pause ----
  var marq = document.getElementById('marq');
  var marqToggle = document.getElementById('marqToggle');
  var paused = false;
  marqToggle.addEventListener('click', function(){
    paused = !paused;
    marq.setAttribute('data-paused', paused ? 'true' : 'false');
    marqToggle.textContent = paused ? 'Play' : 'Pause';
  });

  // ---- custom cursor ----
  var cur = document.getElementById('cur');
  var curLabel = document.getElementById('curLabel');
  if (window.matchMedia('(hover:hover)').matches) {
    document.addEventListener('mousemove', function(e){
      cur.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    });
    document.querySelectorAll('a.proj').forEach(function(a){
      a.addEventListener('mouseenter', function(){ cur.setAttribute('data-on', 'true'); curLabel.textContent = 'View'; });
      a.addEventListener('mouseleave', function(){ cur.setAttribute('data-on', 'false'); curLabel.textContent = ''; });
    });
  }

  // ---- hero particle canvas ----
  var cv = document.getElementById('heroCanvas');
  var hero = document.getElementById('heroSection');
  var ctx = cv.getContext('2d');
  var W, H, dpr, nodes, mx = -9999, my = -9999, raf;
  function build(){
    var r = cv.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(10, r.width); H = Math.max(10, r.height);
    cv.width = W * dpr; cv.height = H * dpr;
    var n = Math.round(Math.min(140, (W * H) / 11000));
    nodes = [];
    for (var i = 0; i < n; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.4 + 0.8 });
  }
  function loop(){
    var css = getComputedStyle(cv);
    var cy = css.getPropertyValue('--cy').trim() || '#64C9D7';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    var L = 150;
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      if (!reduce) { a.x += a.vx; a.y += a.vy; }
      if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
      var dmx = mx - a.x, dmy = my - a.y, dm = Math.sqrt(dmx * dmx + dmy * dmy);
      if (dm < 220) { a.x += dmx * 0.006; a.y += dmy * 0.006; }
    }
    ctx.lineWidth = 1; ctx.strokeStyle = cy; ctx.fillStyle = cy;
    for (var i2 = 0; i2 < nodes.length; i2++) {
      var a2 = nodes[i2];
      for (var j = i2 + 1; j < nodes.length; j++) {
        var b = nodes[j]; var dx = a2.x - b.x, dy = a2.y - b.y; var d = dx * dx + dy * dy;
        if (d < L * L) { ctx.globalAlpha = (1 - Math.sqrt(d) / L) * 0.32; ctx.beginPath(); ctx.moveTo(a2.x, a2.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      var dmx2 = mx - a2.x, dmy2 = my - a2.y, dm2 = Math.sqrt(dmx2 * dmx2 + dmy2 * dmy2);
      if (dm2 < 220) { ctx.globalAlpha = (1 - dm2 / 220) * 0.8; ctx.beginPath(); ctx.moveTo(a2.x, a2.y); ctx.lineTo(mx, my); ctx.stroke(); }
      ctx.globalAlpha = dm2 < 220 ? 1 : 0.6; ctx.beginPath(); ctx.arc(a2.x, a2.y, a2.r + (dm2 < 220 ? 1 : 0), 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(loop);
  }
  hero.addEventListener('mousemove', function(e){
    var r = cv.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
  });
  hero.addEventListener('mouseleave', function(){ mx = -9999; my = -9999; });
  window.addEventListener('resize', build);
  build(); loop();

  // ---- brief form (no backend; opens an email draft with the details) ----
  document.getElementById('briefForm').addEventListener('submit', function(e){
    e.preventDefault();
    var name = document.getElementById('f-name').value;
    var email = document.getElementById('f-email').value;
    var company = document.getElementById('f-company').value;
    var service = document.getElementById('f-service').value;
    var budget = document.getElementById('f-budget').value;
    var timeline = document.getElementById('f-time').value;
    var msg = document.getElementById('f-msg').value;
    var body = 'Name: ' + name + '\nEmail: ' + email + '\nCompany: ' + company + '\nService: ' + service + '\nBudget: ' + budget + '\nTimeline: ' + timeline + '\n\n' + msg;
    var url = 'https://mail.google.com/mail/?view=cm&fs=1&to=brahmanandmathpati10@gmail.com&su=' + encodeURIComponent('Project enquiry from ' + (name || 'website')) + '&body=' + encodeURIComponent(body);
    window.open(url, '_blank', 'noopener');
  });
})();
