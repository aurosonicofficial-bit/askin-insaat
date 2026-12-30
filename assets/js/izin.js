/* Çerez izni: Google çerezleri yalnız "Kabul et" denince yazılır. Tercih localStorage 'cerez' içinde durur. */
(function () {
  var AD = 'cerez', kutu = null;
  function oku() { try { return localStorage.getItem(AD); } catch (e) { return null; } }
  function en() { var d = document.documentElement.lang || 'tr'; try { d = localStorage.getItem('lang') || d; } catch (e) {} return !/^tr/i.test(d); }
  function cerezSil() {
    var h = location.hostname, alan = ['', '; domain=' + h, '; domain=.' + h.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var ad = c.split('=')[0].trim();
      if (/^_(ga|gcl)/.test(ad)) alan.forEach(function (d) { document.cookie = ad + '=; Max-Age=0; path=/' + d; });
    });
  }
  function sec(v) {
    try { localStorage.setItem(AD, v); } catch (e) {}
    var d = v === 'evet' ? 'granted' : 'denied';
    if (typeof gtag === 'function') gtag('consent', 'update', { ad_storage: d, ad_user_data: d, ad_personalization: 'denied', analytics_storage: d });
    if (v !== 'evet') cerezSil();
    if (kutu) { kutu.remove(); kutu = null; }
  }
  function ac() {
    if (kutu) return;
    var e = en();
    kutu = document.createElement('div');
    kutu.id = 'cerez-izin';
    kutu.setAttribute('role', 'region');
    kutu.setAttribute('aria-label', e ? 'Cookie choice' : 'Çerez tercihi');
    kutu.innerHTML = '<style>#cerez-izin{position:fixed;left:16px;bottom:16px;z-index:9999;width:min(420px,calc(100vw - 32px));box-sizing:border-box;padding:18px 20px;background:#fff;color:#23211e;border:1px solid #d9d2c7;border-radius:6px;box-shadow:0 10px 34px rgba(35,33,30,.2);font:400 14px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}#cerez-izin p{margin:0 0 14px}#cerez-izin a{color:inherit;text-decoration:underline}#cerez-izin div{display:flex;gap:10px}#cerez-izin button{flex:1;min-height:44px;border:1px solid #6d5535;border-radius:4px;font:600 14px/1 inherit;font-family:inherit;cursor:pointer;background:#fff;color:#4d3b23}#cerez-izin button[data-v=evet]{background:#6d5535;color:#fff}#cerez-izin button:focus-visible{outline:3px solid #b9935a;outline-offset:2px}@media(max-width:640px){#cerez-izin{bottom:88px}}</style>' +
      '<p>' + (e ? 'We would like to use Google cookies to see which pages and ads help our visitors. <a href="/gizlilik.html#english">Details</a>' : 'Hangi sayfaların ve reklamların işe yaradığını görmek için Google çerezleri kullanmak istiyoruz. <a href="/gizlilik.html">Ayrıntılar</a>') + '</p>' +
      '<div><button type="button" data-v="hayir">' + (e ? 'Decline' : 'Reddet') + '</button><button type="button" data-v="evet">' + (e ? 'Accept' : 'Kabul et') + '</button></div>';
    kutu.addEventListener('click', function (o) { var v = o.target.getAttribute && o.target.getAttribute('data-v'); if (v) sec(v); });
    document.body.appendChild(kutu);
  }
  document.addEventListener('click', function (o) { if (o.target.closest && o.target.closest('[data-cerez-ac]')) ac(); });
  if (!oku()) ac();
})();
