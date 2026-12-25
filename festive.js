/* Spesh Exchange festive layer: active 20 Dec 2026 to 5 Jan 2027 (Lagos time). */
(function () {
  var now = new Date(), q = location.search;
  var START = new Date('2026-12-20T00:00:00+01:00'), END = new Date('2027-01-05T23:59:59+01:00');
  var NY = new Date('2027-01-01T00:00:00+01:00');
  var force = (q.match(/festive=(xmas|ny)/) || [])[1];
  if (!force && (now < START || now > END)) return;
  var mode = force || (now >= NY ? 'ny' : 'xmas');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = document.createElement('style');
  css.textContent =
    '.fx-lights{position:relative;height:26px;overflow:hidden;background:linear-gradient(#0B3B29,#062217)}' +
    '.fx-lights svg{position:absolute;inset:0;width:100%;height:26px}' +
    '.fx-b{animation:fxTw 1.4s ease-in-out infinite alternate}@keyframes fxTw{from{opacity:.35}to{opacity:1}}' +
    '.fx-greet{display:inline-flex;align-items:center;gap:9px;white-space:nowrap;margin:0 0 14px;padding:10px 18px 10px 12px;border-radius:14px;max-width:100%;background:linear-gradient(135deg,#0B3B29,#14503A);color:#F6E3A1;font:600 12.5px/1.2 Inter,sans-serif;box-shadow:0 8px 24px rgba(11,59,41,.25);border:1px solid rgba(226,184,87,.45)}' +
    '.fx-greet small{display:block;margin-top:4px;font:700 9.5px Montserrat,Inter,sans-serif;letter-spacing:.22em;color:#E2B857}.fx-ic{font-size:22px}' +
    '.fx-greet b{display:block;font:italic 700 20px/1 Cardo,Georgia,serif;color:#F6E3A1;background:linear-gradient(180deg,#FFF4CF,#E2B857);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '.fx-hat{position:absolute;left:-7px;top:-13px;width:30px;height:24px;pointer-events:none;transform:rotate(-18deg)}' +
    '.fx-snow{position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden}' +
    '.fx-f{position:absolute;top:-20px;animation:fxFall linear infinite;opacity:.75}@keyframes fxFall{to{transform:translateY(105vh) rotate(200deg)}}' +
    '.fx-bell{position:fixed;left:14px;bottom:86px;z-index:60;display:flex;align-items:center;gap:8px;padding:0 14px 0 6px;height:46px;border-radius:999px;border:1px solid rgba(226,184,87,.6);background:#0B3B29;color:#F6E3A1;font:600 13px Inter,sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.25);cursor:pointer}' +
    '.fx-bell i{width:34px;height:34px;border-radius:50%;background:linear-gradient(180deg,#F6E3A1,#C9972B);display:flex;align-items:center;justify-content:center;animation:fxRing 2.4s ease-in-out infinite}' +
    '@keyframes fxRing{0%,70%,100%{transform:rotate(0)}75%{transform:rotate(-16deg)}85%{transform:rotate(14deg)}92%{transform:rotate(-8deg)}}' +
    '.fx-bell.min span{display:none}.fx-bell.min{padding:0 6px}' +
    '@media (min-width:900px){.fx-bell{bottom:24px}}' +
    '@media (prefers-reduced-motion:reduce){.fx-b,.fx-f,.fx-bell i{animation:none}}';
  document.head.appendChild(css);

  // 1. Twinkling lights under the menu
  var nav = document.querySelector('nav');
  var cols = ['#E2B857', '#C8102E', '#12B76A', '#F6E3A1'], w = 420, svg = '<svg viewBox="0 0 ' + w + ' 26" preserveAspectRatio="none"><path d="M0 4 Q26 20 52 6 T104 6 T156 6 T208 6 T260 6 T312 6 T364 6 T420 4" fill="none" stroke="#2f4a3c" stroke-width="1.2"/>';
  for (var i = 0; i < 24; i++) {
    var x = 8 + i * 17.5, y = 9 + Math.abs(Math.sin(i * 1.3)) * 6, c = cols[i % 4];
    svg += '<ellipse class="fx-b" cx="' + x + '" cy="' + (y + 5) + '" rx="2.6" ry="4" fill="' + c + '" style="animation-delay:' + (i % 5) * 0.28 + 's;filter:drop-shadow(0 0 3px ' + c + ')"/>';
  }
  var lights = document.createElement('div');
  lights.className = 'fx-lights'; lights.innerHTML = svg + '</svg>';
  if (nav && nav.parentNode) nav.parentNode.insertBefore(lights, nav.nextSibling);

  // 2. Santa hat on the logo (Christmas only)
  var brand = document.querySelector('nav .brand svg');
  if (brand && mode === 'xmas') {
    brand.parentNode.style.position = 'relative';
    var hat = document.createElement('span');
    hat.innerHTML = '<svg class="fx-hat" viewBox="0 0 40 32"><path d="M4 26 C8 12 18 4 30 6 C34 7 37 12 36 18 L28 14 C24 18 22 22 22 26 Z" fill="#C8102E"/><rect x="2" y="24" width="24" height="7" rx="3.5" fill="#fff"/><circle cx="36" cy="19" r="4" fill="#fff"/></svg>';
    brand.parentNode.appendChild(hat.firstChild);
  }

  // 3. Greeting above the headline
  var hero = document.querySelector('.hero .pill');
  if (hero) {
    var g = document.createElement('div');
    g.className = 'fx-greet';
    g.innerHTML = mode === 'xmas'
      ? '<span aria-hidden="true" class="fx-ic">🎄</span><span><b>Season’s Greetings</b><small>FROM SPESH EXCHANGE</small></span>'
      : '<span aria-hidden="true" class="fx-ic">✨</span><span><b>Happy New Year 2027</b><small>FROM SPESH EXCHANGE</small></span>';
    hero.parentNode.insertBefore(g, hero);
    hero.parentNode.insertBefore(document.createElement('br'), hero);
  }

  // 4. Gentle falling snow and gold sparkles
  if (!reduce) {
    var sn = document.createElement('div'); sn.className = 'fx-snow';
    var h = '';
    for (var k = 0; k < 22; k++) {
      var gold = k % 3 === 0;
      h += '<span class="fx-f" style="left:' + (Math.random() * 100).toFixed(1) + '%;font-size:' + (10 + Math.random() * 10).toFixed(0) + 'px;color:' + (gold ? '#E2B857' : '#9EC9DE') +
        ';animation-duration:' + (10 + Math.random() * 10).toFixed(1) + 's;animation-delay:-' + (Math.random() * 20).toFixed(1) + 's">' + (gold ? '✦' : '❄') + '</span>';
    }
    sn.innerHTML = h; document.body.appendChild(sn);
  }

  // 5. Bell button with a short jingle (browsers only allow sound after a tap)
  var bell = document.createElement('button');
  bell.className = 'fx-bell'; bell.type = 'button'; bell.setAttribute('aria-label', 'Play festive jingle');
  bell.innerHTML = '<i><svg width="18" height="18" viewBox="0 0 24 24" fill="#0B3B29"><path d="M12 2a1.5 1.5 0 0 1 1.5 1.5v.7A6.5 6.5 0 0 1 18.5 10.5v4l2 2.5H3.5l2-2.5v-4A6.5 6.5 0 0 1 10.5 4.2v-.7A1.5 1.5 0 0 1 12 2zm-2.5 17h5a2.5 2.5 0 0 1-5 0z"/></svg></i><span>Tap for a festive tune</span>';
  document.body.appendChild(bell);
  setTimeout(function () { bell.classList.add('min'); }, 9000);

  var ctx, playing = false;
  function jingle() {
    if (playing) return; playing = true;
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume && ctx.resume(); } catch (e) { playing = false; return; }
    var t0 = ctx.currentTime + 0.05, b = 0.27, f = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
    // "Jingle Bells" chorus (public-domain melody, 1857), played on synthesised bells
    var notes = [['E',1],['E',1],['E',2],['E',1],['E',1],['E',2],['E',1],['G',1],['C',1.5],['D',.5],['E',4],
                 ['F',1],['F',1],['F',1.5],['F',.5],['F',1],['E',1],['E',1],['E',.5],['E',.5],['E',1],['D',1],['D',1],['E',1],['D',2],['G',2]];
    var master = ctx.createGain(); master.gain.value = 0.22; master.connect(ctx.destination);
    var t = t0;
    notes.forEach(function (n) {
      [1, 2.76, 5.4].forEach(function (m, j) {
        var o = ctx.createOscillator(), gn = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f[n[0]] * m;
        gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime([0.9, 0.25, 0.08][j], t + 0.01);
        gn.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.5, n[1] * b * 2.2));
        o.connect(gn); gn.connect(master); o.start(t); o.stop(t + n[1] * b * 2.4 + 0.1);
      });
      t += n[1] * b;
    });
    // sleigh-bell shaker on every beat
    var len = ctx.sampleRate * 0.12, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var s = 0; s < len; s++) d[s] = (Math.random() * 2 - 1) * Math.pow(1 - s / len, 3);
    for (var tt = t0; tt < t; tt += b) {
      var src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), sg = ctx.createGain();
      src.buffer = buf; hp.type = 'highpass'; hp.frequency.value = 6000; sg.gain.value = 0.35;
      src.connect(hp); hp.connect(sg); sg.connect(master); src.start(tt);
    }
    setTimeout(function () { playing = false; }, (t - t0 + 1) * 1000);
  }
  bell.addEventListener('click', function (e) { e.stopPropagation(); jingle(); bell.classList.add('min'); });
  // Plays once per visit on the visitor's first tap anywhere on the page
  var played = false;
  try { played = sessionStorage.getItem('fxPlayed') === '1'; } catch (e) {}
  if (!played) {
    document.addEventListener('pointerdown', function first() {
      document.removeEventListener('pointerdown', first);
      try { sessionStorage.setItem('fxPlayed', '1'); } catch (e) {}
      jingle();
    }, { once: true });
  }
})();
