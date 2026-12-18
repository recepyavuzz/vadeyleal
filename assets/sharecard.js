/* vadeyleal.com – ilan paylaşım görseli oluşturucu (Story / 4:5 / 1:1) */
(function () {
  'use strict';
  var FORMATS = { story: [1080, 1920], p45: [1080, 1350], sq: [1080, 1080] };
  var C = { mavi: '#0A60D5', lacivert: '#0A1F44', koyu: '#122E5E', beyaz: '#FFFFFF', acik: '#DCE8FB', yesil: '#0B6B3A' };
  var F = 'Rubik, "Segoe UI", Arial, sans-serif';
  var imgCache = {};

  function loadImg(src) {
    if (!src) return Promise.resolve(null);
    if (imgCache[src]) return imgCache[src];
    imgCache[src] = new Promise(function (res) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = function () { res(null); };
      im.src = src;
    });
    return imgCache[src];
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function cover(ctx, im, x, y, w, h, r) {
    ctx.save();
    if (r) { rr(ctx, x, y, w, h, r); ctx.clip(); }
    if (im) {
      var s = Math.max(w / im.width, h / im.height), iw = im.width * s, ih = im.height * s;
      ctx.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
    } else { ctx.fillStyle = C.koyu; ctx.fillRect(x, y, w, h); }
    ctx.restore();
  }
  function font(ctx, w, s) { ctx.font = w + ' ' + s + 'px ' + F; }
  function wrap(ctx, text, maxW, maxLines) {
    var words = String(text).split(/ +/), lines = [], cur = '';
    words.forEach(function (wd) {
      var t = cur ? cur + ' ' + wd : wd;
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = t;
    });
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (ctx.measureText(last + '…').width > maxW && last.length) last = last.slice(0, -1);
      lines[maxLines - 1] = last.replace(/\s+$/, '') + '…';
    }
    return lines;
  }
  function pill(ctx, text, x, y, size, bg, fg, padX) {
    font(ctx, 600, size); padX = padX || size * 0.7;
    var w = ctx.measureText(text).width + padX * 2, h = size * 1.9;
    ctx.fillStyle = bg; rr(ctx, x, y, w, h, h / 2); ctx.fill();
    ctx.fillStyle = fg; ctx.textBaseline = 'middle'; ctx.fillText(text, x + padX, y + h / 2 + 1);
    ctx.textBaseline = 'alphabetic';
    return w;
  }
  // vadeyleal logosu (sitedeki iki renkli kutu)
  function logo(ctx, x, y, s) {
    font(ctx, 700, s);
    var w1 = ctx.measureText('vadeyle').width, w2 = ctx.measureText('al').width, p = s * 0.32, h = s * 1.45;
    ctx.fillStyle = C.mavi; rr(ctx, x, y, w1 + p * 2, h, s * 0.16); ctx.fill();
    ctx.fillStyle = C.koyu; rr(ctx, x + w1 + p * 2 + s * 0.06, y, w2 + p * 2, h, s * 0.16); ctx.fill();
    ctx.fillStyle = C.beyaz; ctx.textBaseline = 'middle';
    ctx.fillText('vadeyle', x + p, y + h / 2 + s * 0.02);
    ctx.fillText('al', x + w1 + p * 3 + s * 0.06, y + h / 2 + s * 0.02);
    font(ctx, 600, s * 0.5);
    ctx.fillText('.com', x + w1 + w2 + p * 4 + s * 0.2, y + h / 2 + s * 0.05);
    ctx.textBaseline = 'alphabetic';
    return h;
  }
  function qr(ctx, url, x, y, size) {
    if (typeof window.qrcode !== 'function') return;
    var q = window.qrcode(0, 'M'); q.addData(url); q.make();
    var n = q.getModuleCount(), pad = size * 0.08, cell = (size - pad * 2) / n;
    ctx.fillStyle = C.beyaz; rr(ctx, x, y, size, size, size * 0.08); ctx.fill();
    ctx.fillStyle = C.lacivert;
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++)
      if (q.isDark(r, c)) ctx.fillRect(Math.floor(x + pad + c * cell), Math.floor(y + pad + r * cell), Math.ceil(cell), Math.ceil(cell));
  }
  function pin(ctx, cx, cy, r) {
    ctx.fillStyle = C.acik; ctx.beginPath(); ctx.arc(cx, cy - r * 0.4, r, Math.PI * 0.85, Math.PI * 2.15);
    ctx.lineTo(cx, cy + r * 1.3); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.lacivert; ctx.beginPath(); ctx.arc(cx, cy - r * 0.4, r * 0.4, 0, Math.PI * 2); ctx.fill();
  }
  function grad(ctx, y0, y1, a0, a1) {
    var g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, 'rgba(10,31,68,' + a0 + ')'); g.addColorStop(1, 'rgba(10,31,68,' + a1 + ')');
    return g;
  }

  // Satıcı rozeti + logo (üst köşeler)
  function topBadges(ctx, d, W, m, ims) {
    pill(ctx, d.sellerType, m, m, W * 0.03, 'rgba(10,31,68,.82)', C.beyaz);
    if (d.verified) {
      font(ctx, 600, W * 0.03);
      var t = '✓ Onaylı satıcı', w = ctx.measureText(t).width + W * 0.042;
      pill(ctx, t, W - m - w, m, W * 0.03, '#E3F6EA', C.yesil);
    }
  }
  function sellerChip(ctx, d, x, y, h, maxW, ims) {
    // beyaz kutu: satıcı logosu + adı
    var lg = ims.logo, pad = h * 0.18, lw = 0, lh = 0;
    if (lg) { lh = h - pad * 2; lw = Math.min(lh * 3, lh * lg.width / lg.height); lh = lw * lg.height / lg.width; }
    font(ctx, 600, h * 0.36);
    var name = d.sellerName, tw = ctx.measureText(name).width;
    var w = pad + (lg ? lw + pad : h * 0.12) + tw + h * 0.3;
    while (w > maxW && name.length > 3) { name = name.slice(0, -2) + '…'; tw = ctx.measureText(name).width; w = pad + (lg ? lw + pad : h * 0.12) + tw + h * 0.3; }
    ctx.fillStyle = C.beyaz; rr(ctx, x, y, w, h, h * 0.22); ctx.fill();
    var tx = x + h * 0.3;
    if (lg) { ctx.drawImage(lg, x + pad, y + (h - lh) / 2, lw, lh); tx = x + pad * 2 + lw; }
    ctx.fillStyle = C.lacivert; ctx.textBaseline = 'middle'; ctx.fillText(name, tx, y + h / 2 + 1); ctx.textBaseline = 'alphabetic';
    return w;
  }

  // Bilgi bloğu: alttan yukarı çizilir. Dönen değer: bloğun üst kenarı
  function infoBlock(ctx, d, o, W, H, m, bottom, ims, compact) {
    var s = W / 1080, y = bottom;
    // alt satır: logo + QR
    var qs = o.qr ? 190 * s : 0, logoS = 54 * s;
    if (o.qr) { qr(ctx, d.url, W - m - qs, y - qs, qs); }
    var lh = logoS * 1.45;
    logo(ctx, m, y - lh, logoS);
    y -= Math.max(qs, lh) + 40 * s;
    // fiyat kartı
    var cardH = 200 * s;
    ctx.fillStyle = C.mavi; rr(ctx, m, y - cardH, W - m * 2, cardH, 28 * s); ctx.fill();
    ctx.fillStyle = C.beyaz;
    font(ctx, 800, 92 * s); ctx.fillText(d.monthly, m + 40 * s, y - cardH + 112 * s);
    var mw = ctx.measureText(d.monthly).width;
    font(ctx, 600, 40 * s); ctx.fillText('/ ay', m + 52 * s + mw, y - cardH + 112 * s);
    font(ctx, 400, 32 * s); ctx.fillStyle = C.acik;
    ctx.fillText(d.sub || ('Peşinat ' + d.down + '  ·  ' + d.months + ' ay vade'), m + 40 * s, y - cardH + 164 * s);
    y -= cardH + 30 * s;
    // özellikler
    if (o.feat && d.feats.length) {
      var fx = m;
      d.feats.forEach(function (f) { fx += pill(ctx, f, fx, y - 60 * s, 30 * s, 'rgba(255,255,255,.16)', C.beyaz) + 14 * s; });
      y -= 60 * s + 26 * s;
    }
    // konum
    if (o.loc) {
      font(ctx, 400, 36 * s); ctx.fillStyle = C.acik;
      pin(ctx, m + 13 * s, y - 14 * s, 13 * s);
      ctx.fillStyle = C.acik; ctx.fillText(d.place, m + 40 * s, y); y -= 36 * s + 22 * s;
    }
    // başlık
    font(ctx, 700, (compact ? 56 : 64) * s);
    var lines = wrap(ctx, String(d.title).replace(/ (m²|m2)/g, '\u00a0$1'), W - m * 2, 2), lhT = (compact ? 66 : 76) * s;
    ctx.fillStyle = C.beyaz;
    for (var i = lines.length - 1; i >= 0; i--) { ctx.fillText(lines[i], m, y); y -= lhT; }
    y += lhT - (compact ? 56 : 64) * s;
    // satıcı logosu
    if (o.noChip) return y - (compact ? 56 : 64) * s;
    var chipH = 84 * s;
    y -= 26 * s + chipH;
    sellerChip(ctx, d, m, y, chipH, W * 0.5, ims);
    return y;
  }

  function draw(cv, d, o, ims) {
    var tries = [o, Object.assign({}, o, { feat: false }), Object.assign({}, o, { feat: false, noChip: true })];
    for (var i = 0; i < tries.length; i++) { if (drawOnce(cv, d, tries[i], ims) || i === tries.length - 1) return; }
  }
  function drawOnce(cv, d, o, ims) {
    var wh = FORMATS[o.format], W = wh[0], H = wh[1], s = W / 1080, m = 64 * s;
    cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d');
    ctx.fillStyle = C.lacivert; ctx.fillRect(0, 0, W, H);
    var compact = o.format === 'sq';

    if (o.tpl === 'marka') {
      cover(ctx, ims.photos[0], 0, 0, W, H);
      ctx.fillStyle = grad(ctx, H * (compact ? 0.02 : 0.25), H, 0, 0.96); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = grad(ctx, 0, H * 0.18, 0.55, 0); ctx.fillRect(0, 0, W, H * 0.18);
      topBadges(ctx, d, W, m, ims);
      return infoBlock(ctx, d, o, W, H, m, H - m, ims, compact) > m + 80 * s;
    } else if (o.tpl === 'one') {
      // üstte fotoğraf, altta lacivert panel, büyük "TAKSİTLE" vurgusu
      var ph = o.format === 'story' ? H * 0.46 : (o.format === 'p45' ? H * 0.36 : H * 0.26);
      cover(ctx, ims.photos[0], 0, 0, W, ph);
      ctx.fillStyle = grad(ctx, ph * 0.55, ph, 0, 1); ctx.fillRect(0, 0, W, ph);
      topBadges(ctx, d, W, m, ims);
      var top = infoBlock(ctx, d, o, W, H, m, H - m, ims, compact);
      if (top < ph - 20 * s) return false;
      // şerit
      var bandY = Math.max(ph - 40 * s, 0);
      if (top - bandY > 140 * s) {
        font(ctx, 800, 58 * s); var t = d.band || (d.months + ' AY TAKSİTLE');
        var bw = ctx.measureText(t).width + 70 * s;
        ctx.fillStyle = '#FFD54A'; rr(ctx, m, bandY, bw, 96 * s, 18 * s); ctx.fill();
        ctx.fillStyle = C.lacivert; ctx.textBaseline = 'middle'; ctx.fillText(t, m + 35 * s, bandY + 50 * s); ctx.textBaseline = 'alphabetic';
      }
      return true;
    } else { // kolaj
      var n = Math.min(3, ims.photos.filter(Boolean).length) || 1, g = 12 * s;
      var colH = o.format === 'story' ? H * 0.5 : (o.format === 'p45' ? H * 0.42 : H * 0.3);
      var p = ims.photos.filter(Boolean);
      if (n >= 3) {
        var bigW = (W - g) * 0.62, smW = W - bigW - g, smH = (colH - g) / 2;
        cover(ctx, p[0], 0, 0, bigW, colH); cover(ctx, p[1], bigW + g, 0, smW, smH); cover(ctx, p[2], bigW + g, smH + g, smW, smH);
      } else if (n === 2) {
        var hw = (W - g) / 2; cover(ctx, p[0], 0, 0, hw, colH); cover(ctx, p[1], hw + g, 0, hw, colH);
      } else cover(ctx, p[0], 0, 0, W, colH);
      ctx.fillStyle = grad(ctx, colH * 0.6, colH, 0, 0.9); ctx.fillRect(0, 0, W, colH);
      ctx.fillStyle = grad(ctx, 0, H * 0.12, 0.5, 0); ctx.fillRect(0, 0, W, H * 0.12);
      topBadges(ctx, d, W, m, ims);
      if (d.photoCount > 3) pill(ctx, '+' + (d.photoCount - 3) + ' fotoğraf', W - m - 230 * s, colH - m - 52 * s, 28 * s, 'rgba(10,31,68,.8)', C.beyaz);
      return infoBlock(ctx, d, o, W, H, m, H - m, ims, compact) > colH - 20 * s;
    }
  }

  window.VYCard = {
    formats: FORMATS,
    render: function (cv, d, o) {
      var ims = { photos: [], logo: null };
      var jobs = d.photos.slice(0, 3).map(loadImg);
      jobs.push(loadImg(d.sellerLogo));
      var fontReady = (document.fonts && document.fonts.load)
        ? Promise.all([document.fonts.load('700 40px Rubik'), document.fonts.load('800 40px Rubik'), document.fonts.load('400 40px Rubik'), document.fonts.load('600 40px Rubik')]).catch(function () {})
        : Promise.resolve();
      return Promise.all([Promise.all(jobs), fontReady]).then(function (r) {
        var res = r[0]; ims.logo = res.pop(); ims.photos = res;
        draw(cv, d, o, ims);
      });
    }
  };
})();
