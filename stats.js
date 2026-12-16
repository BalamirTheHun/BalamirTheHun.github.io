// Balamir's Studio - ziyaretci sayaci
(function () {
  var A = 'https://istatistik-api.balamirsstudio.workers.dev';
  var f = document.querySelector('footer');
  if (!f) return;

  // Ayni gun icinde ayni kisi 1 kez sayilir (Istanbul saatine gore)
  var day = new Date(Date.now() + 3 * 3600 * 1000).toISOString().slice(0, 10), u = 1;
  try { if (localStorage.getItem('bs-v') === day) u = 0; else localStorage.setItem('bs-v', day); } catch (e) {}

  var css = document.createElement('style');
  css.textContent = '.vs{margin:22px auto 0;max-width:760px;border-top:1px solid #ffffff22;padding-top:18px}' +
    '.vs h4{margin:0 0 10px;color:#ffd27a;font-size:15px;letter-spacing:.5px}' +
    '.vs-row{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}' +
    '.vs-k{background:#ffffff10;border:1px solid #ffd27a33;border-radius:10px;padding:8px 12px;min-width:84px}' +
    '.vs-k b{display:block;font-size:20px;color:#ffd27a}.vs-k small{font-size:12px;color:#c9cbf0}' +
    '.vs-c{margin-top:10px;font-size:13px;color:#c9cbf0}.vs-c span{display:inline-flex;align-items:center;gap:5px;margin:3px 8px}' +
    '.vs-c img{width:20px;height:15px;border-radius:2px;object-fit:cover}';
  document.head.appendChild(css);

  var box = document.createElement('div');
  box.className = 'vs';
  box.innerHTML = '<h4>📊 Ziyaretçi istatistikleri</h4><div class="vs-row" id="vs-row">…</div><div class="vs-c" id="vs-c"></div>';
  f.appendChild(box);

  var names; try { names = new Intl.DisplayNames(['tr'], { type: 'region' }); } catch (e) {}
  function nm(c) { try { return (names && names.of(c)) || c; } catch (e) { return c; } }
  function n(x) { return Number(x || 0).toLocaleString('tr-TR'); }
  function k(t, v) { return '<div class="vs-k"><b>' + n(v) + '</b><small>' + t + '</small></div>'; }
  function show(s) {
    document.getElementById('vs-row').innerHTML =
      k('Bugün', s.today) + k('Bu hafta', s.week) + k('Bu ay', s.month) + k('Bu yıl', s.year) + k('Toplam', s.total);
    var c = (s.countries || []).filter(function (r) { return /^[A-Z]{2}$/.test(r.c) && r.c !== 'XX' && r.c !== 'T1'; });
    document.getElementById('vs-c').innerHTML = c.length ? 'En çok ziyaret eden ülkeler: ' + c.map(function (r) {
      return '<span><img src="https://flagcdn.com/40x30/' + r.c.toLowerCase() + '.png" alt="" loading="lazy">' + nm(r.c) + ' ' + n(r.n) + '</span>';
    }).join('') : '';
  }

  fetch(A + '/hit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ u: u }), keepalive: true })
    .catch(function () {})
    .then(function () { return fetch(A + '/stats'); })
    .then(function (r) { return r.json(); })
    .then(show)
    .catch(function () { box.style.display = 'none'; });
})();
