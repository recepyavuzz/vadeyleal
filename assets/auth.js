/* giriş ve üyelik ortak yardımcıları (prototip: kayıtlar bu cihazda tutulur, şifre ve kod saklanmaz) */
(function () {
  function digits(t) { var d = String(t || '').replace(/\D/g, ''); if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1); if (d.length === 12 && d.slice(0, 2) === '90') d = d.slice(2); return d; }
  function validTel(t) { return /^5\d{9}$/.test(digits(t)); }
  function nice(t) { var d = digits(t); return d.length === 10 ? '0 (' + d.slice(0, 3) + ') ' + d.slice(3, 6) + ' ' + d.slice(6, 8) + ' ' + d.slice(8) : t; }
  function save(u) { VY.store.set('prof_' + digits(u.tel), u); if (u.email) VY.store.set('profmail_' + u.email.toLowerCase(), digits(u.tel)); }
  function byTel(t) { return VY.store.get('prof_' + digits(t), null); }
  function byMail(e) { var t = VY.store.get('profmail_' + String(e).toLowerCase(), null); return t ? byTel(t) : null; }
  function next() { var n = VY.qs('next') || 'hesabim.html'; return /^[a-z\-]+\.html([?#][^\s]*)?$/i.test(n) ? n : 'hesabim.html'; }
  function login(u, msg) { VY.store.set('user', u); VY.toast(msg || ('Hoş geldin, ' + u.name.split(' ')[0])); setTimeout(function () { location.href = next(); }, 700); }
  /* SMS doğrulama adımı: kutuyu verilen kabın içine çizer */
  function otp(box, tel, onOk, onBack) {
    var isMail = String(tel).indexOf('@') > -1;
    box.innerHTML =
      '<form novalidate class="otpf" style="display:flex;flex-direction:column;gap:12px;text-align:left">' +
      '<p style="margin:0;font-size:15px;color:var(--metin-2);text-align:center"><b style="color:var(--metin)">' + VY.esc(isMail ? tel : nice(tel)) + '</b> ' + (isMail ? 'adresine' : 'numarasına') + ' gönderilen 6 haneli kodu gir.</p>' +
      '<label class="field"><span class="sr">Doğrulama kodu</span><input class="input otp" name="kod" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••"><span class="err-msg">6 haneli kodu yaz.</span></label>' +
      '<button type="submit" class="btn btn-primary btn-block">Doğrula</button>' +
      '<div style="display:flex;justify-content:space-between;font-size:14px"><button type="button" class="linkbtn js-otp-back">' + (isMail ? 'E-postayı' : 'Numarayı') + ' değiştir</button><button type="button" class="linkbtn js-otp-re" disabled>Tekrar gönder (60)</button></div>' +
      '<p class="note" style="margin:0;font-size:12.5px;text-align:center">Prototip: kod gönderilmez, herhangi 6 rakam kabul edilir.</p></form>';
    var f = box.querySelector('form'), k = f.kod, re = box.querySelector('.js-otp-re'), n = 60, tm;
    function tick() { n--; re.textContent = n > 0 ? 'Tekrar gönder (' + n + ')' : 'Tekrar gönder'; re.disabled = n > 0; if (n <= 0) clearInterval(tm); }
    tm = setInterval(tick, 1000);
    re.addEventListener('click', function () { VY.toast('Kod tekrar gönderildi'); n = 60; re.disabled = true; clearInterval(tm); tm = setInterval(tick, 1000); });
    box.querySelector('.js-otp-back').addEventListener('click', function () { clearInterval(tm); onBack(); });
    k.addEventListener('input', function () { k.value = k.value.replace(/\D/g, '').slice(0, 6); k.closest('.field').classList.remove('err'); });
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!/^\d{6}$/.test(k.value)) { k.closest('.field').classList.add('err'); k.focus(); return; } clearInterval(tm); onOk(); });
    setTimeout(function () { k.focus(); }, 50);
  }
  window.VYA = { digits: digits, validTel: validTel, nice: nice, save: save, byTel: byTel, byMail: byMail, login: login, otp: otp, next: next };
})();
