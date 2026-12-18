/* vadeyleal.com – ÖRNEK ilan verisi. Gerçek ilan değildir; satıcı adları uydurmadır. */
window.VY_SELLERS = {
  katilim: { name: 'Katılım bankası', plural: 'Katılım bankaları', desc: 'Bankanın kendi mülkleri, vadeli satış.' },
  banka:   { name: 'Banka', plural: 'Bankalar', desc: 'Bankaların elindeki konut, işyeri ve arsalar.' },
  gyo:     { name: 'GYO', plural: 'GYO’lar', desc: 'Gayrimenkul yatırım ortaklıklarının projeleri.' },
  insaat:  { name: 'İnşaat şirketi', plural: 'İnşaat şirketleri', desc: 'Ruhsatlı, teminatlı projelerde taksitli satış.' },
  devren:  { name: 'Bireysel', plural: 'Bireysel satıcılar', desc: 'Mülk sahibinden; kooperatif hissesi ve hak devirleri dahil.' },
  emlak:   { name: 'Emlak ofisi', plural: 'Emlak ofisleri', desc: 'Yetki belgeli gayrimenkul ofisleri.' }
};
window.VY_TYPES = { konut: 'Konut', isyeri: 'İşyeri', arsa: 'Arsa' };

window.VY_LISTINGS = [
  { id: 113, title: 'Havuzlu sitede 2+1 Daire, 110 m²', type: 'konut', city: 'İstanbul', district: 'Çekmeköy', seller: 'emlak', sellerName: 'Nestup360', sellerLogo: 'images/logos/nestup360.png', verified: true,
    agent: { name: 'Vahit Yıldırım', photo: 'images/danisman-vahit.jpg', tel: '0 (544) 944 50 58', yetki: '3800779' },
    cash: 6900000, down: 2000000, months: 60, monthly: 98000, delivery: 'Hemen teslim', project: false,
    img: ['images/eltes-bloklar.jpg', 'images/eltes-salon.jpg', 'images/eltes-oda.jpg', 'images/eltes-banyo.jpg', 'images/eltes-giris.jpg', 'images/eltes-havuz.jpg', 'images/eltes-spor.jpg'],
    m2: 110, rooms: '2+1', floor: 'Ara kat', age: 'İkinci el', heating: 'Radyatörlü',
    features: ['Site içinde', 'Açık havuz', 'Spor salonu', 'Otopark', 'Güvenlikli giriş', 'Amerikan mutfak'],
    desc: 'Havuzlu ve spor salonlu, güvenlikli sitede boş, hemen teslim daire. Amerikan mutfaklı geniş salon, laminat zemin. Ödeme planı satıcıyla birlikte belirlenmiştir.' },
  { id: 101, title: '2+1 Daire, 95 m²', type: 'konut', city: 'Kayseri', district: 'Kocasinan', seller: 'katilim', sellerName: 'Albaraka Türk', sellerLogo: 'images/logos/albaraka.png', verified: true,
    cash: 2350000, down: 780000, months: 60, monthly: 32500, delivery: 'Hemen teslim', project: false, img: ['images/ilan-c2.jpg', 'images/ilan-c5.jpg', 'images/ilan-c6.jpg', 'images/ilan-c7.jpg', 'images/ilan-c3.jpg'],
    m2: 95, rooms: '2+1', floor: '3. kat', age: '8 yıllık', heating: 'Doğalgaz kombi',
    features: ['Asansör', 'Otopark', 'Balkon', 'Site içinde'],
    desc: 'Bankanın kendi mülkü olan, kiracısız ve hemen teslim edilebilir daire. Ödeme planı banka tarafından belirlenmiştir; peşinat sonrası tapu devri yapılır.' },
  { id: 102, title: 'İmarlı arsa, 520 m²', type: 'arsa', city: 'Bursa', district: 'Nilüfer', seller: 'katilim', sellerName: 'Albaraka Türk', sellerLogo: 'images/logos/albaraka.png', verified: true,
    cash: 1720000, down: 600000, months: 36, monthly: 38000, delivery: 'Hemen teslim', project: false, img: ['images/arsa-bursa.jpg', 'images/hero-sehir.jpg'],
    m2: 520, rooms: '—', floor: '—', age: '—', heating: '—',
    features: ['Konut imarlı', 'Yola cepheli', 'Elektrik ve su yakın'],
    desc: 'Konut imarlı, yola cepheli arsa. Tapu devri peşinatla birlikte yapılır, kalan tutar 36 ayda ödenir.' },
  { id: 103, title: '3+1 Daire, 130 m²', type: 'konut', city: 'Ankara', district: 'Etimesgut', seller: 'insaat', sellerName: 'Örnek Yapı A.Ş.', verified: true,
    cash: 3250000, down: 1200000, months: 48, monthly: 54000, delivery: 'Teslim 2027', project: true, img: ['images/ilan-a3.jpg', 'images/ilan-a4.jpg', 'images/ilan-a2.jpg', 'images/ilan-a6.jpg', 'images/ilan-a8.jpg'],
    m2: 130, rooms: '3+1', floor: '5. kat', age: 'Yeni (proje)', heating: 'Yerden ısıtma',
    features: ['Yapı ruhsatı var', 'Tamamlama teminatı var', 'Kapalı otopark', 'Çocuk parkı'],
    desc: 'Ruhsatlı ve teminatlı projede yeni daire. Ödeme doğrudan inşaat şirketine yapılır, teslim 2027 yılı olarak planlanmıştır.' },
  { id: 104, title: 'Dükkân, 85 m²', type: 'isyeri', city: 'İstanbul', district: 'Esenyurt', seller: 'gyo', sellerName: 'Örnek GYO A.Ş.', verified: false,
    cash: 4900000, down: 1500000, months: 60, monthly: 72000, delivery: 'Hemen teslim', project: false, img: ['images/dukkan-istanbul.jpg', 'images/hero-sehir.jpg'],
    m2: 85, rooms: '—', floor: 'Zemin kat', age: '4 yıllık', heating: 'Klima',
    features: ['Cadde üzeri', 'Vitrinli', 'Depo alanı'],
    desc: 'Ana cadde üzerinde, vitrinli dükkân. Satıcı doğrulaması devam ediyor.' },
  { id: 105, title: '1+1 Daire, 60 m²', type: 'konut', city: 'İzmir', district: 'Bornova', seller: 'insaat', sellerName: 'Örnek İnşaat Ltd.', verified: true,
    cash: 1950000, down: 500000, months: 48, monthly: 36500, delivery: 'Teslim 2026 sonu', project: true, img: ['images/ilan-c1.jpg', 'images/ilan-c8.jpg', 'images/ilan-c9.jpg', 'images/ilan-c10.jpg', 'images/ilan-c4.jpg'],
    m2: 60, rooms: '1+1', floor: '2. kat', age: 'Yeni (proje)', heating: 'Doğalgaz kombi',
    features: ['Yapı ruhsatı var', 'Tamamlama teminatı var', 'Metroya yakın'],
    desc: 'Üniversiteye ve metroya yakın 1+1 daire. Yatırımlık ve öğrenciye kiralamaya uygun.' },
  { id: 106, title: '3+1 Daire, 145 m²', type: 'konut', city: 'Konya', district: 'Selçuklu', seller: 'katilim', sellerName: 'Albaraka Türk', sellerLogo: 'images/logos/albaraka.png', verified: true,
    cash: 2780000, down: 700000, months: 72, monthly: 35500, delivery: 'Hemen teslim', project: false, img: ['images/ilan-b5.jpg', 'images/ilan-b8.jpg', 'images/ilan-b6.jpg', 'images/ilan-b10.jpg'],
    m2: 145, rooms: '3+1', floor: '4. kat', age: '12 yıllık', heating: 'Doğalgaz kombi',
    features: ['Asansör', 'Açık otopark', 'İki banyo'],
    desc: 'Geniş, aile yaşamına uygun 3+1 daire. Bankanın kendi mülkü, uzun vadeli ödeme planıyla.' },
  { id: 107, title: 'Tarla, 2.400 m²', type: 'arsa', city: 'Antalya', district: 'Döşemealtı', seller: 'katilim', sellerName: 'Albaraka Türk', sellerLogo: 'images/logos/albaraka.png', verified: true,
    cash: 1450000, down: 450000, months: 24, monthly: 46000, delivery: 'Hemen teslim', project: false, img: ['images/arsa-bursa.jpg', 'images/hero-sehir.jpg'],
    m2: 2400, rooms: '—', floor: '—', age: '—', heating: '—',
    features: ['Tarla vasfında', 'Kadastro yoluna cepheli'],
    desc: 'Tarım ve bahçe kullanımına uygun tarla. İmar durumu belediyeden ayrıca sorgulanmalıdır.' },
  { id: 108, title: 'Ofis, 120 m²', type: 'isyeri', city: 'Ankara', district: 'Çankaya', seller: 'katilim', sellerName: 'Albaraka Türk', sellerLogo: 'images/logos/albaraka.png', verified: true,
    cash: 3900000, down: 1100000, months: 48, monthly: 66000, delivery: 'Hemen teslim', project: false, img: ['images/dukkan-istanbul.jpg', 'images/hero-sehir.jpg'],
    m2: 120, rooms: '4 oda', floor: '6. kat', age: '15 yıllık', heating: 'Merkezi sistem',
    features: ['Asansör', 'Güvenlik', 'Toplantı odası'],
    desc: 'İş merkezinde, metroya yürüme mesafesinde ofis.' },
  { id: 109, title: '2+1 Kooperatif hissesi', type: 'konut', city: 'Kocaeli', district: 'İzmit', seller: 'devren', sellerName: 'Recep Y.', verified: true,
    cash: 650000, down: 650000, months: 36, monthly: 31000, delivery: 'Teslim 2027', project: true, img: ['images/ilan-d2.jpg', 'images/ilan-d5.jpg', 'images/ilan-d9.jpg', 'images/ilan-d8.jpg'],
    devir: { kurum: 'kooperatif', kurumAdi: 'Örnek Konut Yapı Kooperatifi', bedel: 650000, toplam: 60, odenen: 24, aylik: 31000, pesinat: 'odendi', artis: 'yillik', guncel: 'Aralık 2026', belge: true },
    m2: 105, rooms: '2+1', floor: '—', age: 'Yeni (proje)', heating: 'Doğalgaz kombi',
    features: ['Kooperatif hissesi', 'Devir yönetim kuruluna bildirilir'],
    desc: 'Kooperatif hissemi devrediyorum. Peşinat ve 24 taksit ödendi, kalan taksitleri alıcı kooperatife öder. Devir kooperatif yönetim kurulunun onayıyla yapılır.' },
  { id: 114, title: 'TOKİ 2+1 Daire, 90 m²', type: 'konut', city: 'Kayseri', district: 'Talas', seller: 'devren', sellerName: 'Mehmet K.', verified: true,
    cash: 420000, down: 420000, months: 202, monthly: 9850, delivery: 'Teslim 2027', project: true, img: ['images/ilan-a5.jpg', 'images/ilan-a7.jpg', 'images/ilan-a1.jpg'],
    devir: { kurum: 'toki', kurumAdi: 'TOKİ', bedel: 420000, toplam: 240, odenen: 38, aylik: 9850, pesinat: 'odendi', artis: 'toki', guncel: 'Aralık 2026', belge: true },
    m2: 90, rooms: '2+1', floor: '3. kat', age: 'Yeni (proje)', heating: 'Doğalgaz kombi',
    features: ['TOKİ projesi', 'Peşinat ödendi', '38 taksit ödendi'],
    desc: 'TOKİ hak sahipliğimi devrediyorum. Peşinat ve 38 taksit ödendi. Taksitler TOKİ’nin belirlediği şekilde Ocak ve Temmuz aylarında güncellenir. Devir işlemi TOKİ’nin kurallarına göre yapılır.' },
  { id: 110, title: '4+1 Daire, 180 m²', type: 'konut', city: 'Kayseri', district: 'Melikgazi', seller: 'insaat', sellerName: 'Örnek Yapı A.Ş.', verified: true,
    cash: 4600000, down: 1600000, months: 60, monthly: 61000, delivery: 'Teslim 2027', project: true, img: ['images/ilan-b1.jpg', 'images/ilan-b2.jpg', 'images/ilan-b3.jpg', 'images/ilan-b7.jpg', 'images/ilan-b4.jpg', 'images/ilan-b9.jpg'],
    m2: 180, rooms: '4+1', floor: '7. kat', age: 'Yeni (proje)', heating: 'Yerden ısıtma',
    features: ['Yapı ruhsatı var', 'Tamamlama teminatı var', 'Havuz', 'Kapalı otopark'],
    desc: 'Site içinde, sosyal alanlı projede geniş 4+1 daire.' },
  { id: 111, title: 'Depo, 300 m²', type: 'isyeri', city: 'Bursa', district: 'Osmangazi', seller: 'gyo', sellerName: 'Örnek GYO A.Ş.', verified: true,
    cash: 5200000, down: 1800000, months: 48, monthly: 82000, delivery: 'Hemen teslim', project: false, img: ['images/dukkan-istanbul.jpg', 'images/hero-sehir.jpg'],
    m2: 300, rooms: '—', floor: 'Zemin kat', age: '10 yıllık', heating: '—',
    features: ['Tır girişine uygun', 'Yüksek tavan'],
    desc: 'Sanayi bölgesinde, lojistiğe uygun depo.' },
  { id: 112, title: '2+1 Daire, 90 m²', type: 'konut', city: 'Kayseri', district: 'Talas', seller: 'emlak', sellerName: 'Nestup360', sellerLogo: 'images/logos/nestup360.png', verified: true,
    agent: { name: 'Vahit Yıldırım', photo: 'images/danisman-vahit.jpg', tel: '0 (544) 944 50 58', yetki: '3800779' },
    cash: 1580000, down: 160000, months: 120, monthly: 16500, delivery: 'Teslim 2028', project: true, img: ['images/ilan-d1.jpg', 'images/ilan-d3.jpg', 'images/ilan-d4.jpg', 'images/ilan-d6.jpg', 'images/ilan-d7.jpg'],
    m2: 90, rooms: '2+1', floor: '—', age: 'Yeni (proje)', heating: 'Doğalgaz kombi',
    features: ['Uzun vade', 'Düşük peşinat', 'Site içinde'],
    desc: 'Nestup360 aracılığıyla, müteahhidin vadeli satışa sunduğu projede 2+1 daire. Ödeme planı satıcı tarafından belirlenmiştir.' }
];

/* bireysel devir ilanları: kurum ve taksit artış tipleri */
window.VY_DEVIR = {
  kurum: { toki: 'TOKİ', kooperatif: 'Kooperatif', muteahhit: 'Müteahhit sözleşmesi', emlakkonut: 'Emlak Konut', diger: 'Diğer' },
  artis: {
    toki: 'Ocak ve Temmuz’da, sözleşmedeki endekse göre (çoğunlukla memur maaş artışı)',
    yillik: 'Yılda bir, kooperatif genel kurulunun kararıyla',
    sabit: 'Sabit taksit, artış yok',
    diger: 'Sözleşmeye göre (açıklamada yazıyor)'
  },
  pesinat: { odendi: 'Ödendi', kismen: 'Kısmen ödendi', odenmedi: 'Ödenmedi', yok: 'Peşinat yok' }
};

/* bireysel ilan ücreti: tek seferlik, otomatik yenilenmez (örnek tutar) */
window.VY_FEE = { sure: '1 ay', gun: 30, tutar: 299 };

/* Öne çıkan vadeli projeler (örnek): ilan id'sine bağlı proje bilgileri */
window.VY_PROJECTS = [
  { id: 110, name: 'Melikgazi Kule Evleri', units: '3+1, 4+1', m2: '140 – 180 m²', teslim: '2027 · 4. çeyrek', img: 'images/ilan-b1.jpg' },
  { id: 103, name: 'Etimesgut Park Evleri', units: '2+1, 3+1', m2: '95 – 130 m²', teslim: '2027 · 3. çeyrek', img: 'images/ilan-a3.jpg' },
  { id: 112, name: 'Talas Vadi Evleri', units: '1+1, 2+1', m2: '65 – 90 m²', teslim: '2028 · 2. çeyrek', img: 'images/ilan-d1.jpg' },
  { id: 105, name: 'Bornova Bahçe Konutları', units: '1+1, 2+1', m2: '60 – 90 m²', teslim: '2026 · 4. çeyrek', img: 'images/ilan-c1.jpg' }
];

/* Çözüm ortakları (logoları izinle kullanılıyor). name, ilanlardaki sellerName ile eşleşir. */
window.VY_PARTNERS = [
  { name: 'Albaraka Türk', type: 'Katılım bankası', logo: 'images/logos/albaraka.png' },
  { name: 'Emlak Konut GYO', type: 'GYO', logo: 'images/logos/emlak-konut.png' },
  { name: 'Galip Kılınç İnşaat', type: 'İnşaat şirketi', logo: 'images/logos/galip-kilinc.png' },
  { name: 'Egeyapı', type: 'İnşaat şirketi', logo: 'images/logos/egeyapi.png' },
  { name: 'Nestup360', type: 'Emlak ofisi', logo: 'images/logos/nestup360.png' },
  { name: 'RE/MAX', type: 'Emlak ofisi ağı', logo: 'images/logos/remax.png' },
  { name: 'Coldwell Banker', type: 'Emlak ofisi ağı', logo: 'images/logos/coldwell-banker.png' },
  { name: 'Avantaj Gayrimenkul', type: 'Emlak ofisi', logo: 'images/logos/avantaj.png' }
];
