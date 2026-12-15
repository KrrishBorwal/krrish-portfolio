/* Minimal intro loader: name, 0-100 counter, hairline progress bar */
(function () {
  var body = document.body;
  if (!body) return;

  var loader = document.createElement('div');
  loader.id = 'kb-loader';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML =
    '<div class="kb-name"><span>Krrish Borwal</span></div>' +
    '<div class="kb-sub">Finance &amp; Data</div>' +
    '<div class="kb-count" id="kb-count">000</div>' +
    '<div class="kb-track"><div class="kb-bar" id="kb-bar"></div></div>';
  body.insertBefore(loader, body.firstChild);

  var countEl = document.getElementById('kb-count');
  var barEl = document.getElementById('kb-bar');

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DURATION = reduced ? 500 : 2200;
  var loaded = document.readyState === 'complete';
  var shown = 0, start = performance.now();

  window.addEventListener('load', function () { loaded = true; });
  setTimeout(function () { loaded = true; }, 8000); // safety: never get stuck

  document.documentElement.style.overflow = 'hidden';
  body.style.overflow = 'hidden';

  function finish() {
    setTimeout(function () {
      loader.classList.add('kb-done');
      document.documentElement.style.overflow = '';
      body.style.overflow = '';
      setTimeout(function () { loader.remove(); }, 1000);
    }, 300);
  }

  function tick(now) {
    var t = Math.min((now - start) / DURATION, 1);
    var value = Math.round((1 - Math.pow(1 - t, 3)) * 100);
    if (!loaded) value = Math.min(value, 99); // hold at 99 until fully loaded
    if (value > shown) shown = value;
    countEl.textContent = String(shown).padStart(3, '0');
    barEl.style.width = shown + '%';
    if (shown >= 100) { finish(); return; }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
