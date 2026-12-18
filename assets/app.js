/* vadeyleal.com – ortak betikler (prototip) */
(function () {
  'use strict';

  /* ---------- kayıt (tarayıcıda, sadece bu cihazda) ---------- */
  var mem = {};
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem('vy_' + k); return v ? JSON.parse(v) : (k in mem ? mem[k] : d); }
      catch (e) { return k in mem ? mem[k] : d; }
    },
    set: function (k, v) {
      mem[k] = v;
      try { localStorage.setItem('vy_' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  /* ---------- yardımcılar ---------- */
  function tl(n) { return '₺' + Math.round(n).toLocaleString('tr-TR'); }
  function num(s) { var d = String(s == null ? '' : s).replace(/[^\d]/g, ''); return d ? parseInt(d, 10) : 0; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(name) { return new URLSearchParams(location.search).get(name); }
  function calc(l) {
    var total = l.down + l.months * l.monthly;
    var diff = total - l.cash;
    return { total: total, diff: diff, pct: l.cash ? diff / l.cash * 100 : 0, rest: l.cash - l.down };
  }
  function isDevir(l) { return !!(l && l.devir); }
  function devirInfo(l) {
    var d = l.devir || {}, D = window.VY_DEVIR || { kurum: {}, artis: {}, pesinat: {} };
    var kalan = Math.max(0, (d.toplam || 0) - (d.odenen || 0));
    return { bedel: d.bedel || 0, toplam: d.toplam || 0, odenen: d.odenen || 0, kalan: kalan, aylik: d.aylik || 0,
      kurum: d.kurumAdi || D.kurum[d.kurum] || '', kurumTip: D.kurum[d.kurum] || '', artis: D.artis[d.artis] || '', artar: d.artis && d.artis !== 'sabit',
      pesinat: D.pesinat[d.pesinat] || '', guncel: d.guncel || '', belge: !!d.belge,
      kalanBugun: kalan * (d.aylik || 0), oran: d.toplam ? Math.round((d.odenen || 0) / d.toplam * 100) : 0 };
  }
  function pct(p) { return '%' + (Math.round(p * 10) / 10).toLocaleString('tr-TR'); }
  function allListings() { return window.VY_LISTINGS || []; }
  function byId(id) { id = Number(id); return allListings().filter(function (l) { return l.id === id; })[0]; }
  function sellerName(k) { return (window.VY_SELLERS[k] || {}).name || k; }

  /* ---------- ikonlar ---------- */
  var I = {
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5',
    heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
    plus: 'M12 5v14M5 12h14',
    bookmark: 'M6 3h12v18l-6-4-6 4z',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6',
    menu: 'M4 7h16M4 12h16M4 17h16',
    close: 'M6 6l12 12M18 6L6 18',
    check: 'M5 12l5 5 9-10',
    house: 'M8 30L32 10l24 20M14 26v28h36V26M27 38h10v16H27z'
  };
  function ico(p, size, sw) {
    return '<svg width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + p + '"></path></svg>';
  }
  function logo(sm) {
    return '<span class="logo-word"><span>vadeyle</span><span>al</span></span>' + (sm ? '' : '<span class="logo-com">.com</span>');
  }

  /* ---------- kullanıcı ---------- */
  function user() { return store.get('user', null); }
  function requireLogin(next) {
    if (user()) return true;
    location.href = 'giris.html?next=' + encodeURIComponent(next || (location.pathname.split('/').pop() + location.search));
    return false;
  }

  /* ---------- favoriler ---------- */
  function favs() { return store.get('favs', []); }
  function isFav(id) { return favs().indexOf(Number(id)) > -1; }
  function toggleFav(id) {
    id = Number(id); var f = favs(); var i = f.indexOf(id);
    if (i > -1) { f.splice(i, 1); toast('Favorilerden çıkarıldı'); } else { f.push(id); toast('Favorilere eklendi'); }
    store.set('favs', f); return i === -1;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fav]');
    if (!b) return;
    e.preventDefault();
    var on = toggleFav(b.getAttribute('data-fav'));
    document.querySelectorAll('[data-fav="' + b.getAttribute('data-fav') + '"]').forEach(function (x) {
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
      x.setAttribute('aria-label', on ? 'Favorilerden çıkar' : 'Favorilere ekle');
    });
    document.dispatchEvent(new CustomEvent('vy:favs'));
  });

  /* ---------- ilan kartı ---------- */
  function card(l) {
    var c = calc(l), f = isFav(l.id);
    var img = l.img && l.img[0]
      ? '<img src="' + esc(l.img[0]) + '" alt="" loading="lazy">'
      : '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#9DB8E3" stroke-width="2" aria-hidden="true"><path d="' + I.house + '"></path></svg>';
    return '<article class="lc">' +
      '<div class="lc-img">' + img +
        '<span class="badge">' + esc(sellerName(l.seller)) + '</span>' +
        (l.verified ? '<span class="verified">' + ico(I.check, 13, 3) + 'Onaylı satıcı</span>' : '') +
        '<button type="button" class="fav" data-fav="' + l.id + '" aria-pressed="' + f + '" aria-label="' + (f ? 'Favorilerden çıkar' : 'Favorilere ekle') + '">' + ico(I.heart, 20) + '</button>' +
      '</div>' +
      '<div class="lc-body">' +
        '<div><a class="lc-title" href="ilan.html?id=' + l.id + '">' + esc(l.title) + '</a><div class="lc-place">' + esc(l.city + ', ' + l.district) + '</div></div>' +
        (isDevir(l) ? (function (d) {
          return '<div class="lc-price"><b>' + tl(d.aylik) + '</b><span>/ ay · kalan ' + d.kalan + '</span></div>' +
            '<div class="lc-facts"><div><small>Devir bedeli</small><strong>' + tl(d.bedel) + '</strong></div><div><small>Ödenen taksit</small><strong>' + d.odenen + ' / ' + d.toplam + '</strong></div></div>' +
            '<div class="lc-fin">' + esc(d.kurumTip + ' devri · ' + l.delivery) + (d.artar ? ' · Taksit artışlı' : '') + '</div>';
        })(devirInfo(l)) :
        '<div class="lc-price"><b>' + tl(l.monthly) + '</b><span>/ ay · ' + l.months + ' ay</span></div>' +
        '<div class="lc-facts"><div><small>Peşinat</small><strong>' + tl(l.down) + '</strong></div><div><small>Vadeli toplam</small><strong>' + tl(c.total) + '</strong></div></div>' +
        '<div class="lc-fin">' + esc(l.delivery) + ' · Vade farkı ' + pct(c.pct) + '</div>') +
        '<a class="btn btn-line btn-block" href="ilan.html?id=' + l.id + '">Detaylı incele</a>' +
      '</div></article>';
  }

  /* ---------- toast ---------- */
  var tEl, tTimer;
  function toast(msg) {
    if (!tEl) { tEl = document.createElement('div'); tEl.className = 'toast'; tEl.setAttribute('role', 'status'); document.body.appendChild(tEl); }
    tEl.textContent = msg; tEl.classList.add('show');
    clearTimeout(tTimer); tTimer = setTimeout(function () { tEl.classList.remove('show'); }, 2200);
  }

  /* ---------- modal ---------- */
  function openModal(id) {
    var m = document.getElementById(id); if (!m) return;
    m.classList.add('open'); m.setAttribute('aria-hidden', 'false');
    var f = m.querySelector('input,select,textarea,button'); if (f) setTimeout(function () { f.focus(); }, 50);
  }
  function closeModal(m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-close]');
    if (c) { closeModal(c.closest('.modal')); return; }
    if (e.target.classList && e.target.classList.contains('modal')) closeModal(e.target);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal.open').forEach(closeModal);
    document.body.classList.remove('menu-open');
  });

  /* ---------- form doğrulama ---------- */
  function validate(form) {
    var ok = true, first = null;
    form.querySelectorAll('[data-req]').forEach(function (el) {
      var wrap = el.closest('.field') || el.closest('.check-wrap');
      var v = el.type === 'checkbox' ? el.checked : el.value.trim();
      var rule = el.getAttribute('data-req');
      var bad = !v;
      if (!bad && rule === 'email') bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      if (!bad && rule === 'tel') bad = num(v).toString().length < 10;
      if (!bad && rule === 'num') bad = num(v) <= 0;
      if (wrap) wrap.classList.toggle('err', bad);
      if (bad) { ok = false; if (!first) first = el; }
    });
    if (first) first.focus();
    return ok;
  }
  // Para alanlarında yazarken binlik ayırıcı
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el.matches || !el.matches('[data-money]')) return;
    var n = num(el.value);
    el.value = n ? n.toLocaleString('tr-TR') : '';
  });

  /* ---------- üst menü, yan menü, alt çubuk, alt bilgi ---------- */
  var NAV = [
    ['Konut', 'ilanlar.html?tip=konut', 'konut'],
    ['İşyeri', 'ilanlar.html?tip=isyeri', 'isyeri'],
    ['Arsa', 'ilanlar.html?tip=arsa', 'arsa'],
    ['Projeler', 'ilanlar.html?teslim=proje', 'proje'],
    ['Bankalardan', 'ilanlar.html?satici=banka,katilim', 'banka'],
    ['Devren satış', 'ilanlar.html?satici=devren', 'devren']
  ];
  function renderChrome() {
    var page = document.body.getAttribute('data-page') || '';
    var navKey = document.body.getAttribute('data-nav') || '';
    var u = user();
    var hd = document.getElementById('site-header');
    if (hd) {
      hd.className = 'site-header';
      hd.innerHTML =
        '<div class="hd">' +
          '<button type="button" class="burger" aria-label="Menüyü aç" aria-expanded="false" aria-controls="drawer">' + ico(I.menu, 26, 2.2) + '</button>' +
          '<a href="index.html" class="logo" aria-label="vadeyleal.com ana sayfa">' + logo() + '</a>' +
          '<nav class="hd-nav" aria-label="Ana menü">' + NAV.map(function (n) {
            return '<a href="' + n[1] + '"' + (navKey === n[2] ? ' aria-current="page"' : '') + '>' + n[0] + '</a>';
          }).join('') + '</nav>' +
          '<span class="hd-spacer" aria-hidden="true"></span>' +
          '<div class="hd-act">' +
            '<div class="acct">' +
              '<button type="button" class="acct-btn" aria-expanded="false" aria-controls="acct-menu">' +
                (u ? '<span class="av">' + esc(u.name.charAt(0).toUpperCase()) + '</span><span class="acct-t"><b>' + esc(u.name.split(' ')[0]) + '</b><small>' + (u.tip === 'kurumsal' ? 'Kurumsal hesap' : 'Hesabım') + '</small></span>'
                   : '<span class="acct-t"><small>Giriş yap</small><b>veya <em>Üye ol</em></b></span>' + ico(I.user, 22)) +
              '</button>' +
              '<div class="acct-menu" id="acct-menu" hidden>' +
                (u ? '<a href="hesabim.html#ilanlarim">İlanlarım</a><a href="hesabim.html#basvurular">Başvurularım</a>' + (u.tip === 'kurumsal' ? '<a href="hesabim.html#gelen">Gelen başvurular</a><a href="hesabim.html#paketler">Paketlerim</a>' : '') +
                     '<a href="favoriler.html">Favorilerim</a><a href="aramalar.html">Kayıtlı aramalarım</a><hr><button type="button" class="js-logout">Çıkış yap</button>'
                   : '<a class="btn btn-primary btn-block" href="giris.html">Üye Girişi</a><a class="acct-reg" href="uye-ol.html">vadeyleal’a Üye Ol</a><hr>' +
                     '<a href="giris.html?next=aramalar.html">Kayıtlı aramalarım</a><a href="giris.html?next=favoriler.html">Favorilerim</a><a href="giris.html?next=hesabim.html%23basvurular">Başvurularım</a><a href="giris.html?next=hesabim.html%23ilanlarim">İlanlarım</a>') +
              '</div>' +
            '</div>' +
            '<a class="btn btn-primary" href="ilan-ver.html">' + ico(I.plus, 18, 2.2) + 'İlan Ver</a>' +
          '</div>' +
        '</div>';
      var drawer = document.createElement('nav');
      drawer.className = 'drawer'; drawer.id = 'drawer'; drawer.setAttribute('aria-label', 'Mobil menü');
      drawer.innerHTML =
        '<div class="drawer-top"><a href="index.html" class="logo sm" aria-label="Ana sayfa">' + logo(true) + '</a>' +
        '<button type="button" class="icon-btn" data-menu-close aria-label="Menüyü kapat">' + ico(I.close, 24, 2.2) + '</button></div>' +
        NAV.map(function (n) { return '<a class="dl" href="' + n[1] + '">' + n[0] + '</a>'; }).join('') +
        '<a class="dl" href="kurumsal.html">Kurumsal üyelik</a>' +
        '<div style="display:flex;flex-direction:column;gap:10px;margin-top:20px">' +
          (u ? '<a class="btn btn-line btn-block" href="hesabim.html">Hesabım (' + esc(u.name.split(' ')[0]) + ')</a>'
             : '<a class="btn btn-line btn-block" href="giris.html">Üye Girişi</a><a class="btn btn-line btn-block" href="uye-ol.html">Üye Ol</a>') +
'<a class="btn btn-primary btn-block" href="ilan-ver.html">' + ico(I.plus, 18, 2.2) + 'İlan Ver</a>' +
        '</div>';
      var ov = document.createElement('div'); ov.className = 'overlay'; ov.setAttribute('data-menu-close', '');
      hd.after(drawer); drawer.after(ov);

      var tb = document.createElement('nav');
      tb.className = 'tabbar'; tb.setAttribute('aria-label', 'Hızlı menü');
      function t(key, href, label, icon) {
        return '<a class="tb" href="' + href + '"' + (page === key ? ' aria-current="page"' : '') + '>' + ico(icon, 24) + '<span>' + label + '</span></a>';
      }
      tb.innerHTML = (/[?&]firsat=1/.test(location.search) ? t('x', 'ilanlar.html', 'İlan Ara', I.search) : t('ara', 'ilanlar.html', 'İlan Ara', I.search)) + t('favoriler', 'favoriler.html', 'Favorilerim', I.heart) +
        '<a class="tb tb-v" href="ilanlar.html?firsat=1&amp;sira=fark"' + (/[?&]firsat=1/.test(location.search) ? ' aria-current="page"' : '') + '><span class="tb-plus" aria-hidden="true"><svg viewBox="0 0 56 56" width="50" height="50"><circle cx="28" cy="28" r="28" fill="#0A60D5"/><path d="M240 0Q225 0 218.0 8.0Q211 16 206 25L15 489Q14 493 14 497Q14 506 21.0 513.0Q28 520 37 520H179Q193 520 200.0 512.5Q207 505 210 498L306 227L403 498Q406 505 413.0 512.5Q420 520 434 520H575Q585 520 591.5 513.0Q598 506 598 497Q598 493 597 489L407 25Q403 16 395.5 8.0Q388 0 373 0Z" fill="#fff" transform="translate(28,31) scale(0.06,-0.06) translate(-306,-260)"/></svg></span><span>Son fırsatlar</span></a>' +
        t('aramalar', 'aramalar.html', 'Aramalarım', I.bookmark) + t('hesap', u ? 'hesabim.html' : 'giris.html', 'Hesabım', I.user);
      document.body.appendChild(tb);

      var ab = hd.querySelector('.acct-btn'), am = hd.querySelector('.acct-menu');
      function acct(open) { am.hidden = !open; ab.setAttribute('aria-expanded', open ? 'true' : 'false'); }
      ab.addEventListener('click', function (e) { e.stopPropagation(); acct(am.hidden); });
      document.addEventListener('click', function (e) { if (!am.hidden && !e.target.closest('.acct')) acct(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !am.hidden) { acct(false); ab.focus(); } });
      document.addEventListener('click', function (e) { if (e.target.closest('.js-logout')) { store.set('user', null); location.href = 'index.html'; } });
      var burger = hd.querySelector('.burger');
      burger.addEventListener('click', function () { document.body.classList.add('menu-open'); burger.setAttribute('aria-expanded', 'true'); drawer.querySelector('a').focus(); });
      document.addEventListener('click', function (e) {
        if (e.target.closest('[data-menu-close]')) { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); }
      });
    }
    var ft = document.getElementById('site-footer');
    if (ft) {
      ft.className = 'site-footer';
      ft.innerHTML =
        '<div class="ft"><span style="display:flex;align-items:center;gap:14px"><a href="index.html" class="logo sm" aria-label="Ana sayfa">' + logo(true) + '</a><span>© 2026</span></span>' +
        '<nav aria-label="Alt menü"><a href="sayfa.html?s=hakkimizda">Hakkımızda</a><a href="kurumsal.html">Satıcılar için</a><a href="sayfa.html?s=dogrulama">Doğrulama kuralları</a><a href="blog.html">Rehber</a><a href="sayfa.html?s=kvkk">KVKK</a><a href="sayfa.html?s=iletisim">İletişim</a></nav></div>' +
        '<div class="proto-note">Bu bir prototiptir: ilanlar ve satıcılar örnektir, girilen bilgiler sadece bu cihazda tutulur.</div>';
    }
  }

  window.VY = { store: store, tl: tl, num: num, esc: esc, qs: qs, calc: calc, pct: pct, isDevir: isDevir, devirInfo: devirInfo, all: allListings, byId: byId,
    sellerName: sellerName, card: card, ico: ico, I: I, user: user, requireLogin: requireLogin, favs: favs, isFav: isFav,
    toast: toast, openModal: openModal, closeModal: closeModal, validate: validate };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderChrome); else renderChrome();
})();
