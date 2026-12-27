/* Écran télé Qamat : affichage, réglages, données. Écrit en ES5 pour les anciennes télés. */
(function () {
  'use strict';

  var E = window.QamatEngine;
  var S = window.QamatSky;
  var H = window.QamatHadiths;
  var F = window.QamatFonds;
  // Mêmes valeurs que ../config.js, qui utilise une syntaxe trop récente pour les anciennes télés.
  // La clé « publishable » est publique : elle ne permet que de lire.
  var API = 'https://qckjmohrdlnxbyfufxwf.supabase.co/rest/v1/';
  var KEY = 'sb_publishable_3DCdiM5eMZTu4SBAUu36sg_wL2aUeAL';
  var SITE = 'https://abdelilahouardi6-sys.github.io/Qamat-mosquees';
  var DEMO_ID = '53cb45d4-f224-4c15-b701-17acfa014cd2';
  var STORE = 'qamat-tv';
  var REFRESH_MS = 5 * 60000;

  var AR = {
    hadith: 'حديث اليوم', bukhari: 'صحيح البخاري', muslim: 'صحيح مسلم', donate: 'ادعم مسجدك',
    ramadan: 'رمضان', imsak: 'الإمساك', iftar: 'الإفطار', iftarNow: 'حان وقت الإفطار', afterIsha: 'بعد العشاء', dayOf: 'اليوم {a} من {b}', imsakRow: 'الإمساك قبل الفجر',
    beforeIftar: 'قبل الإفطار · الساعة', firstDay: 'أول أيام الصيام: {d}', startsIn: 'بعد {n} يومًا', startsInFew: 'بعد {n} أيام', startsIn2: 'بعد يومين', lastTen: 'العشر الأواخر: تحرّوا ليلة القدر',
    back: 'الخلفية', backSky: 'سماء المسجد', backAuto: 'حسب الصلاة', photo: 'الصورة',
    middle: 'منتصف الليل', lastThird: 'الثلث الأخير من الليل',
    fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء', jumua: 'الجمعة',
    adhan: 'الأذان', adhanOf: 'أذان', iqamaOf: 'إقامة', h: 'س', min: 'د', s: 'ث', before: 'قبل إقامة {p} · الساعة', iqama: 'الإقامة', sunrise: 'الشروق', tarawih: 'التراويح',
    nowAdhan: 'حان وقت الصلاة',
    prayer: 'أقيمت الصلاة', quiet: 'يرجى إغلاق الهواتف', rows: 'سوّوا صفوفكم', tomorrow: 'غدًا', today: 'اليوم', colon: ': ', white: 'الأيام البيض', fast: 'يُستحب الصيام', range: 'من {a} إلى {b}',
    days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    hijri: ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'],
    since: 'مواقيت الإقامة من المسجد، سارية منذ {d}', none: 'لم ينشر المسجد أوقات الإقامة بعد', offline: 'بدون إنترنت: آخر المواقيت المعروفة',
    qr: 'أوقات الإقامة على هاتفك', pick: 'اختر مسجدك', pickHelp: 'تُحفظ هذه الصفحة على التلفاز: المرة القادمة تظهر المواقيت مباشرة.',
    filter: 'ابحث عن مسجد', ready: 'الإقامة منشورة', notReady: 'الأذان فقط حاليًا', change: 'تغيير المسجد', lang: 'اللغة', clock: 'الساعة',
    hijriAdj: 'التاريخ الهجري', full: 'ملء الشاشة', close: 'إغلاق', mosque: 'المسجد', loadErr: 'تعذر تحميل القائمة. تحقق من الإنترنت.',
    retry: 'إعادة المحاولة', missing: 'المسجد غير موجود', demo: 'عرض تجريبي',
  };
  var FR = {
    hadith: 'Hadith du jour', bukhari: 'Sahih al-Bukhari', muslim: 'Sahih Muslim', donate: 'Soutenez votre mosquée',
    ramadan: 'Ramadan', imsak: 'Imsak', iftar: 'Iftar', iftarNow: 'C’est l’heure de l’iftar', afterIsha: 'après Isha', dayOf: 'Jour {a} sur {b}', imsakRow: 'Imsak avant Fajr',
    beforeIftar: 'avant l’iftar · il est', firstDay: 'Premier jour : {d}', startsIn: 'dans {n} jours', lastTen: 'Les dix dernières nuits : cherchez la Nuit du Destin',
    back: 'Fond', backSky: 'Ciel de la mosquée', backAuto: 'Selon la prière', photo: 'Photo',
    middle: 'Milieu de la nuit', lastThird: 'Dernier tiers',
    fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', jumua: 'Jumu’a',
    adhan: 'Adhan', adhanOf: 'Adhan', iqamaOf: 'Iqama', h: 'h', min: 'min', s: 's', before: 'avant l’iqama {p} · il est', iqama: 'Iqama', sunrise: 'Lever', tarawih: 'Tarawih',
    nowAdhan: 'C’est l’heure de la prière',
    prayer: 'Prière en cours', quiet: 'Merci d’éteindre vos téléphones', rows: 'Alignez les rangs', tomorrow: 'demain', today: 'aujourd’hui', colon: ' : ', white: 'Jours blancs', fast: 'jeûne recommandé', range: 'du {a} au {b}',
    days: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
    months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    since: 'Iqama publiées par la mosquée, en vigueur depuis le {d}', none: 'La mosquée n’a pas encore publié ses iqama', offline: 'Hors ligne : derniers horaires connus',
    qr: 'Les iqama sur votre téléphone', pick: 'Choisissez votre mosquée', pickHelp: 'La télé garde ce choix : la prochaine fois, les horaires s’affichent directement.',
    filter: 'Chercher une mosquée', ready: 'Iqama publiées', notReady: 'Adhan seulement pour l’instant', change: 'Changer de mosquée', lang: 'Langue', clock: 'Heure',
    hijriAdj: 'Date hégirienne', full: 'Plein écran', close: 'Fermer', mosque: 'Mosquée', loadErr: 'La liste ne s’est pas chargée. Vérifiez Internet.',
    retry: 'Réessayer', missing: 'Mosquée introuvable', demo: 'Démonstration',
  };
  var EN = {
    hadith: 'Hadith of the day', bukhari: 'Sahih al-Bukhari', muslim: 'Sahih Muslim', donate: 'Support your mosque',
    ramadan: 'Ramadan', imsak: 'Imsak', iftar: 'Iftar', iftarNow: 'It is iftar time', afterIsha: 'after Isha', dayOf: 'Day {a} of {b}', imsakRow: 'Imsak before Fajr',
    beforeIftar: 'until iftar · it is', firstDay: 'First day: {d}', startsIn: 'in {n} days', lastTen: 'The last ten nights: seek Laylat al-Qadr',
    back: 'Background', backSky: 'Mosque sky', backAuto: 'Follows the prayer', photo: 'Photo',
    middle: 'Middle of the night', lastThird: 'Last third',
    fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', jumua: 'Jumu’a',
    adhan: 'Adhan', adhanOf: 'Adhan', iqamaOf: 'Iqama', h: 'h', min: 'min', s: 's', before: 'until {p} iqama · it is', iqama: 'Iqama', sunrise: 'Sunrise', tarawih: 'Tarawih',
    nowAdhan: 'It is time to pray',
    prayer: 'Prayer in progress', quiet: 'Please turn off your phones', rows: 'Straighten the rows', tomorrow: 'tomorrow', today: 'today', colon: ': ', white: 'White days', fast: 'recommended fast', range: '{a} to {b}',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    since: 'Iqama times published by the mosque, in effect since {d}', none: 'The mosque has not published its iqama times yet', offline: 'Offline: last known times',
    qr: 'Iqama times on your phone', pick: 'Choose your mosque', pickHelp: 'The TV remembers this choice: next time, the times appear right away.',
    filter: 'Search for a mosque', ready: 'Iqama times published', notReady: 'Adhan only for now', change: 'Change mosque', lang: 'Language', clock: 'Clock',
    hijriAdj: 'Hijri date', full: 'Full screen', close: 'Close', mosque: 'Mosque', loadErr: 'The list did not load. Check the Internet connection.',
    retry: 'Try again', missing: 'Mosque not found', demo: 'Demo',
  };
  var LANGS = { fr: FR, en: EN, ar: AR };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function ar(tag, cls, text) {
    var n = el(tag, cls, text);
    n.lang = 'ar';
    n.dir = 'rtl';
    return n;
  }

  // --- Réglages : dans l'adresse (?id=…&l=fr), sinon mémorisés par la télé ------------------------------

  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search);
    try { return m ? decodeURIComponent(m[1].replace(/\+/g, '%20')) : null; } catch (e) { return null; }
  }
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* Télé sans mémoire : tant pis. */ }
  }

  var saved = read(STORE) || {};
  var idOk = /^[0-9a-zA-Z-]{6,64}$/;
  var opt = {
    id: idOk.test(param('id') || '') ? param('id') : idOk.test(saved.id || '') ? saved.id : null,
    l: LANGS[param('l')] ? param('l') : LANGS[saved.l] ? saved.l : 'fr',
    h12: param('h') ? param('h') === '12' : !!saved.h12,
    hij: saved.hij === 1 || saved.hij === -1 ? saved.hij : 0,
    imsak: [0, 5, 10, 15, 20].indexOf(saved.imsak) >= 0 ? saved.imsak : 10,
    back: backOk(param('fond')) ? param('fond') : backOk(saved.back) ? saved.back : 'ciel',
  };
  function save() { write(STORE, opt); }
  /** Fond : « ciel » (dessiné), « auto » (une photo par prière) ou le nom d'une photo. */
  function backOk(id) { return id === 'ciel' || id === 'auto' || !!fond(id); }
  function fond(id) {
    for (var i = 0; i < F.length; i++) if (F[i].id === id) return F[i];
    return null;
  }
  function T() { return LANGS[opt.l]; }
  /** Texte dans la langue choisie, avec l'arabe devant quand ce n'est pas déjà de l'arabe. */
  function both(key) { return opt.l === 'ar' ? AR[key] : AR[key] + ' · ' + T()[key]; }

  // --- Heure ------------------------------------------------------------------------------------------

  /** Correction de l'horloge de la télé, d'après l'heure du serveur. */
  var drift = 0;
  /** ?now=2026-12-25T11:58:00-05:00 : montrer l'écran à un autre moment (démonstration, essais). */
  var demo = param('now') ? new Date(param('now')).getTime() - Date.now() : NaN;
  function now() { return Date.now() + (isNaN(demo) ? drift : demo); }

  function clock(t) {
    if (!opt.h12) return t;
    var p = t.split(':');
    return (+p[0] % 12 || 12) + ':' + p[1];
  }
  function longDate(iso, t) {
    var p = iso.split('-');
    return +p[2] + ' ' + t.months[+p[1] - 1];
  }

  // --- Données ------------------------------------------------------------------------------------------

  function request(method, path, body, done) {
    var x = new XMLHttpRequest();
    x.open(method, API + path);
    x.timeout = 20000;
    x.setRequestHeader('apikey', KEY);
    if (body) x.setRequestHeader('Content-Type', 'application/json');
    x.onload = function () {
      var data = null;
      if (x.status >= 200 && x.status < 300) {
        try { data = JSON.parse(x.responseText); } catch (e) { /* réponse illisible */ }
        var server = new Date(x.getResponseHeader('Date') || '').getTime();
        if (!isNaN(server)) {
          var gap = server + 500 - Date.now();
          drift = Math.abs(gap) > 20000 ? gap : 0;
        }
      }
      done(data);
    };
    x.onerror = x.ontimeout = function () { done(null); };
    x.send(body ? JSON.stringify(body) : null);
  }

  var data = null; // { mosque, schedules, approved, news, tarawih, at }
  var zone = null;
  var online = true;

  function useData(d) {
    data = d;
    zone = E.zoneOf(d.mosque);
    state = null;
    renderStatic();
    tick();
  }

  function refresh() {
    var id = opt.id;
    if (!id) return;
    var enc = encodeURIComponent(id);
    var out = {};
    var left = 6;
    function got(name, pick) {
      return function (r) {
        out[name] = Array.isArray(r) ? pick(r) : undefined;
        if (--left || id !== opt.id) return;
        // La fiche et les horaires sont indispensables ; le reste garde sa dernière valeur connue.
        online = out.mosque !== undefined && out.schedules !== undefined;
        if (online && !out.mosque) { showPicker(T().missing); return; }
        if (!online) {
          if (data) renderNews();
          else {
            // Rien à montrer : lien erroné ou pas d'Internet. On propose la liste et on réessaie.
            if ($('picker').hidden) showPicker(T().loadErr);
            setTimeout(refresh, 15000);
          }
          return;
        }
        ['approved', 'news', 'tarawih', 'donation'].forEach(function (k) {
          if (out[k] === undefined) out[k] = (data && data[k]) || null;
        });
        out.at = Date.now();
        write(STORE + '-' + id, out);
        useData(out);
      };
    }
    var keys = { p_mosque_keys: [id] };
    var h = E.hijri(new Date(now()).toISOString().slice(0, 10), 5);
    request('GET', 'mosques?select=id,name,city,latitude,longitude,calculation_method&id=eq.' + enc, null, got('mosque', function (r) { return r[0] || null; }));
    request('GET', 'iqama_schedules?select=*&mosque_id=eq.' + enc + '&order=schedule_date.desc&limit=120', null, got('schedules', function (r) { return r; }));
    request('POST', 'rpc/get_approved_iqama', keys, got('approved', function (r) { return r[0] ? r[0].payload : null; }));
    // Lien de don saisi par le responsable dans l'app : https seulement, comme dans l'app.
    request('POST', 'rpc/get_donation_links', keys, got('donation', function (r) {
      var url = r[0] && r[0].url;
      return typeof url === 'string' && /^https:\/\/[^\s\/?#]+\.[^\s]+$/i.test(url) ? url : null;
    }));
    loadLogo(id);
    request('POST', 'rpc/get_mosque_news', keys, got('news', function (r) { return r; }));
    request('POST', 'rpc/get_mosque_tarawih', { p_mosque_keys: [id], p_hijri_year: h ? h.year : 1448 },
      got('tarawih', function (r) { return r[0] ? { year: h.year, time: E.hhmm(r[0].start_time) } : null; }));
  }

  /** Logo envoyé par la mosquée (page logo.html) : relu au plus toutes les 6 heures, gardé par la télé. */
  var logo = null, logoAt = 0, logoFor = null;
  function loadLogo(id) {
    if (logoFor !== id) {
      logoFor = id;
      logo = read(STORE + '-logo-' + id);
      logoAt = 0;
      showLogo();
    }
    if (Date.now() - logoAt < 6 * 3600000) return;
    logoAt = Date.now();
    request('POST', 'rpc/get_mosque_logo', { p_mosque_key: id }, function (r) {
      if (!Array.isArray(r) || logoFor !== id) return;
      var image = r[0] && r[0].image;
      logo = typeof image === 'string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(image) ? image : null;
      write(STORE + '-logo-' + id, logo);
      showLogo();
    });
  }
  function showLogo() {
    $('logo').hidden = !logo;
    if (logo) $('logo').src = logo;
    $('who').className = 'who' + (logo ? ' has' : '');
    fitName();
  }

  // --- Affichage ---------------------------------------------------------------------------------------

  var state = null;
  var shown = {};
  function set(id, text) {
    if (shown[id] !== text) { shown[id] = text; $(id).textContent = text; }
  }

  // --- Photo de fond --------------------------------------------------------------------------------------

  var photo = null; // { fond, img, veil } : la dernière photo arrivée
  var photoAsked = '';
  /** Photo à afficher pour la prière annoncée, ou null : fond dessiné, ou photo pas encore arrivée. */
  function backdrop(lit, tall) {
    if (opt.back === 'ciel') return null;
    var f = opt.back === 'auto' ? F.filter(function (x) { return x.prayer === E.KEYS[lit]; })[0] : fond(opt.back);
    var src = 'fonds/' + f.id + (tall ? '-v' : '') + '.jpg';
    if (photoAsked !== src) {
      photoAsked = src;
      var img = new Image();
      img.onload = function () {
        if (photoAsked !== src) return;
        photo = { fond: f, img: img, veil: f.veil };
        minute = ''; // redessine l'écran avec la photo
      };
      // Pas d'Internet : le fond en place reste, nouvel essai dans une minute.
      img.onerror = function () { setTimeout(function () { if (photoAsked === src) photoAsked = ''; }, 60000); };
      img.src = src;
    }
    return photo;
  }

  var unit = 10;
  function layout() {
    var w = window.innerWidth, h = window.innerHeight, tall = h > w;
    unit = tall ? Math.min(w / 56.25, h / 100) : Math.min(w / 100, h / 56.25);
    document.documentElement.style.fontSize = unit + 'px';
    document.body.className = (tall ? 'portrait ' : '') + (Math.min(w, h) < 500 ? 'small ' : '') + (opt.l === 'ar' ? 'rtl ' : '') +
      (/photo/.test(document.body.className) ? 'photo ' : '') + (/idle/.test(document.body.className) ? 'idle' : '');
    fitName();
    minute = ''; // redessine le ciel à la bonne taille
  }

  function fitName() {
    var n = $('name');
    if (!n.clientWidth) return;
    // Sur deux lignes au plus, en réduisant l'écriture si le nom est très long.
    n.style.fontSize = '3.1rem';
    var two = n.scrollHeight > 3.1 * 1.15 * unit + 2;
    $('who').classList[two ? 'add' : 'remove']('long');
    for (var size = two ? 2.6 : 3.1; size >= 1.7; size -= 0.1) {
      n.style.fontSize = size + 'rem';
      if (n.scrollHeight <= size * 1.15 * 2 * unit + 2) break;
    }
  }

  function renderStatic() {
    var t = T();
    document.documentElement.lang = opt.l;
    $('picker').hidden = true;
    minute = '';
    $('screen').hidden = false;
    $('name').textContent = data.mosque.name;
    $('name').dir = 'auto';
    $('city').textContent = data.mosque.city || '';
    document.title = data.mosque.name + ' – Qamat';
    $('qrText').textContent = t.qr;
    drawQr($('qr'), SITE + '/?id=' + encodeURIComponent(data.mosque.id));
    $('give').hidden = !data.donation;
    $('foot').className = 'foot' + (data.donation ? ' both' : '');
    $('giveText').textContent = t.donate;
    if (data.donation) drawQr($('giveQr'), data.donation);
    $('tag').hidden = isNaN(demo);
    $('tag').textContent = t.demo;
    layout();
    renderNews();
  }

  function drawQr(box, text) {
    var qr = window.qrcode(0, 'M');
    qr.addData(text);
    qr.make();
    box.innerHTML = qr.createSvgTag({ cellSize: 8, margin: 0, scalable: true });
  }

  /** Place de l'écran en rem : couché, ou en hauteur (totem). */
  function shape() {
    var tall = window.innerHeight > window.innerWidth;
    return tall
      ? { tall: true, W: 56.25, H: 100, top: 40, horizon: 51.5, under: 5, facade: { W: 56.25, H: 42, half: 4.7, head: 6, base: 33.2, first: 5.9, step: 11.1 } }
      : { tall: false, W: 100, H: 56.25, top: 10.6, horizon: 27, under: 3.4, facade: { W: 100, H: 24.65, half: 7.3, head: 4.4, base: 18.95, first: 10.4, step: 19.8 } };
  }

  /** Rectangles (en pixels) des textes posés sur le ciel, avec une marge. */
  function textZones() {
    var zones = [], range = document.createRange(), pad = 1.3 * unit;
    function add(b, side) {
      if (b.width) zones.push({ left: b.left - side, right: b.right + side, top: b.top - pad, bottom: b.bottom + pad });
    }
    [].forEach.call(document.querySelectorAll('#marks .n, #marks .t, #name, #city, #hijri, #greg'), function (n) {
      range.selectNodeContents(n);
      add(range.getBoundingClientRect(), pad);
    });
    ['night', 'white', 'fast', 'moon'].forEach(function (id) { add($(id).getBoundingClientRect(), pad); });
    // Le milieu change chaque seconde : on lui garde une largeur fixe.
    var c = $('center').getBoundingClientRect(), middle = (c.left + c.right) / 2, half = 22 * unit;
    zones.push({ left: middle - half, right: middle + half, top: c.top, bottom: c.bottom + pad });
    return zones;
  }

  /** Le ciel, la façade et les textes : redessinés une fois par minute ou quand la situation change. */
  function renderBoard(st, w, ms) {
    var t = T(), rtl = opt.l === 'ar';
    var today = E.dayTimes(data, w.iso, zone);
    // L'Isha d'hier peut finir après minuit : on garde alors le tableau d'hier jusqu'à la fin de la prière.
    if (st.iso < w.iso) today = st.day;
    var g = shape(), f = g.facade;
    g.u = unit;
    g.rtl = rtl;

    // Le ciel, d'une heure avant Fajr à une heure après Isha
    function moment(hhmm) { return E.instant(today.iso, hhmm, zone); }
    var ishaAt = moment(today.adhan.isha);
    if (ishaAt < moment(today.adhan.maghrib)) ishaAt += 86400000;
    var fajrAt = moment(today.adhan.fajr);
    var margin = (ishaAt - fajrAt) * (g.tall ? 0.06 : 0.088);
    var axis = { from: fajrAt - margin, to: ishaAt + margin };
    var marks = E.KEYS.map(function (k) {
      return { key: k, at: k === 'isha' ? ishaAt : moment(today.adhan[k]), time: today.adhan[k], on: !st.tomorrow && (st.key === k || (k === 'dhuhr' && st.key === 'jumua')) };
    });
    marks.push({ key: 'sunrise', at: moment(today.sunrise), time: today.sunrise, small: true });
    var lit = st.key === 'jumua' ? 1 : E.KEYS.indexOf(st.key);
    var back = backdrop(lit, g.tall);
    document.body.classList[back ? 'add' : 'remove']('photo');
    $('credit').hidden = !back;
    if (back) set('credit', t.photo + t.colon + back.fond.by);
    var canvas = $('sky');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var sky = S.drawSky(canvas, g, axis, data.mosque, ms, marks, null, back);

    var box = $('marks');
    clear(box);
    var placed = marks.map(function (m) { 
      // Le texte s'écarte un peu du chemin : vers la gauche le matin, vers la droite l'après-midi.
      var aside = m.small ? -1.8 : m.key === 'maghrib' ? 1.4 : m.key === 'asr' ? 0.7 : 0;
      return { m: m, x: sky.geo.x(m.at) + (rtl ? -aside : aside), y: sky.geo.y(m.at) };
    });
    // Isha et Maghrib proches (été) : on écarte les textes, pas les points.
    placed.sort(function (a, b) { return a.x - b.x; });
    for (var i = placed.length - 1; i >= 0; i--) {
      var far = i === placed.length - 1 ? g.W - 0.5 - 4 : placed[i + 1].x - 8.2;
      if (placed[i].x > far) placed[i].x = far;
    }
    for (i = 0; i < placed.length; i++) {
      var near = i ? placed[i - 1].x + 8.2 : 4.5;
      if (placed[i].x < near) placed[i].x = near;
    }
    placed.forEach(function (q) {
      var m = q.m;
      var d = el('div', 'mark' + (m.on ? ' on' : '') + (m.small ? ' small' : ''));
      d.appendChild(el('div', 'n', (m.small ? '' : t.adhanOf + ' ') + t[m.key === 'dhuhr' && today.friday && today.jumua.length ? 'jumua' : m.key]));
      d.appendChild(el('div', 't', clock(m.time)));
      d.style.left = q.x + 'rem';
      d.style.top = (q.y - (m.small ? 4.6 : 6)) + 'rem';
      box.appendChild(d);
    });

    // La façade : une arche par prière
    f.centers = E.KEYS.map(function (k, n) { var x = f.first + n * f.step; return rtl ? f.W - x : x; });
    var past = E.KEYS.map(function (k, n) { return st.tomorrow ? n !== lit : n < lit; });
    ring = st.phase === 'iqama' && st.key !== 'jumua' ? { from: E.instant(st.iso, st.day.adhan[st.key], zone), to: st.target } : null;
    $('facade').innerHTML = S.facade(f, sky.wall, lit, ring ? 0 : null, past, !!back);
    if (ring && $('ring').getTotalLength) {
      ring.length = $('ring').getTotalLength();
      $('ring').style.strokeDasharray = ring.length;
    } else ring = null;
    var arches = $('arches');
    clear(arches);
    E.KEYS.forEach(function (k, n) {
      var on = n === lit;
      // Après l'Isha, l'arche allumée annonce la prière de demain, avec ses heures de demain.
      var d = on && st.tomorrow ? st.day : today;
      var jum = k === 'dhuhr' && d.friday && d.jumua.length > 0;
      var name = jum ? 'jumua' : k;
      var c = el('div', 'arch' + (on ? ' on' : past[n] ? ' past' : ''));
      c.style.left = f.centers[n] + 'rem';
      c.appendChild(ar('div', 'ar', AR[name]));
      c.appendChild(el('div', 'la', t[name]));
      var a = el('div', 'adh', clock(d.adhan[k]));
      a.insertBefore(el('span', null, t.adhan), a.firstChild);
      c.appendChild(a);
      if (jum) c.appendChild(el('div', 'iq' + (d.jumua.length === 2 ? ' two' : d.jumua.length > 2 ? ' three' : ''), d.jumua.map(clock).join(d.jumua.length === 2 && !g.tall ? ' · ' : ' ')));
      else c.appendChild(el('div', 'iq' + (d.iqama[k] ? '' : ' no'), d.iqama[k] ? clock(d.iqama[k]) : '–'));
      c.appendChild(el('div', 'lbl', on && st.tomorrow ? t.tomorrow : jum ? '' : t.iqama));
      arches.appendChild(c);
    });

    // Heures de la nuit : jusqu'au Fajr, celles de la nuit en cours ; ensuite, celles de la nuit qui vient.
    var hours = E.nightTimes(ms < E.instant(w.iso, E.dayTimes(data, w.iso, zone).adhan.fajr, zone) ? E.dayTimes(data, E.addDays(w.iso, -1), zone) : E.dayTimes(data, w.iso, zone), zone);
    var nightBox = $('night');
    clear(nightBox);
    nightBox.hidden = !hours;
    ['middle', 'lastThird'].forEach(function (k) {
      if (!hours) return;
      var d = el('div', 'part');
      d.appendChild(ar('div', 'ar', AR[k]));
      if (!rtl) d.appendChild(el('div', 'la', t[k]));
      d.appendChild(el('div', 't', clock(hours[k])));
      nightBox.appendChild(d);
    });

    var extra = $('extra');
    clear(extra);
    function item(key, value) {
      var i = el('div', 'item');
      i.appendChild(el('div', 'k', both(key)));
      i.appendChild(el('div', 'v', value));
      extra.appendChild(i);
    }
    if (g.tall) item('sunrise', clock(today.sunrise));
    if (!today.friday && today.jumua.length) item('jumua', today.jumua.map(clock).join(' · '));
    var h = E.hijri(w.iso, opt.hij);
    set('hijri', h ? h.day + ' ' + AR.hijri[h.month - 1] + ' ' + h.year : '');
    $('hijri').dir = 'rtl';
    $('hijri').style.textAlign = 'inherit';
    set('greg', t.days[w.weekday] + (opt.l === 'en' ? ', ' : ' ') + longDate(w.iso, t) + ' ' + w.iso.slice(0, 4));
    var white = E.whiteDays(w.iso, opt.hij, ms >= moment(today.adhan.maghrib) && today.iso === w.iso);
    $('white').hidden = !white;
    if (white) {
      set('white1', both('white'));
      set('white2', white.when === 'soon' ? t.fast : (white.when === 'today' ? t.today : t.tomorrow) + t.colon + t.fast);
      // « du 22 au 24 décembre », ou « du 30 novembre au 2 décembre »
      var sameMonth = white.from.slice(0, 7) === white.to.slice(0, 7);
      set('white3', t.range.replace('{a}', sameMonth ? String(+white.from.slice(8)) : longDate(white.from, t)).replace('{b}', longDate(white.to, t)));
    }
    fast = E.fasting(data, ms, zone, opt.hij, opt.imsak);
    renderFast(st, ms, !!white);
    S.drawMoon($('moon'), ms, Math.round(5 * unit));

    // De nuit, le ciel est redessiné une fois les textes placés, sans étoile autour d'eux.
    if (sky.alt < -4 && !back) S.drawSky(canvas, g, axis, data.mosque, ms, marks, textZones());

    $('prayer').hidden = st.phase !== 'prayer';
    if (st.phase === 'prayer') {
      $('prayerArch').setAttribute('d', S.arch(20, 13, 31, 1));
      set('prayerAr', st.key === 'jumua' ? AR.jumua : AR.prayer);
      set('prayerName', rtl ? AR[st.key] : t[st.key] + ' · ' + t.prayer);
      var quiet = $('prayerQuiet');
      clear(quiet);
      (st.key === 'jumua' ? ['quiet'] : ['rows', 'quiet']).forEach(function (k) { quiet.appendChild(el('div', null, both(k))); });
    }
  }

  /** Encadré du Ramadan, à la place des jours blancs : jour du mois, imsak, iftar, tarawih. */
  var fast = null;
  var IFTAR_DUA = 'ذَهَبَ الظَّمأُ، وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللهُ';
  function renderFast(st, ms, taken) {
    var box = $('fast'), t = T(), rtl = opt.l === 'ar';
    clear(box);
    // Avant le Ramadan, les jours blancs de Chaabane passent d'abord.
    box.hidden = !fast || taken;
    if (box.hidden) return;
    var p = fast.period;
    // Au coucher du soleil : l'invocation de la rupture du jeûne.
    if (fast.sunset && ms >= fast.sunset && ms < fast.sunset + 20 * 60000) {
      box.className = 'now';
      box.appendChild(ar('div', 'w1', AR.iftarNow));
      if (!rtl) box.appendChild(el('div', 'w2', t.iftarNow));
      box.appendChild(ar('div', 'dua', IFTAR_DUA));
      return;
    }
    box.className = '';
    box.appendChild(el('div', 'w1', both('ramadan')));
    var line;
    if (p.day) {
      // Dès le Maghrib, les heures sont celles du lendemain : on le dit.
      var ahead = fast.tomorrow && fast.imsak;
      line = (ahead ? t.tomorrow + ' · ' : '') + t.dayOf.replace('{a}', p.day + (ahead ? 1 : 0)).replace('{b}', p.days);
      // Quand le compte à rebours est déjà au milieu de l'écran, on ne le répète pas ici.
      if (fast.next && fast.next.kind === 'iftar' && st.key !== 'maghrib') line = t.dayOf.replace(/\{a\}.*\{b\}/, p.day + '/' + p.days) + ' · ' + t.iftar + ' ' + inWord() + ' ' + inMinutes(fast.next.at - ms);
    } else if (p.inDays === 1) line = t.tomorrow;
    else line = (rtl && p.inDays === 2 ? t.startsIn2 : rtl && p.inDays <= 10 ? t.startsInFew : t.startsIn).replace('{n}', p.inDays);
    box.appendChild(el('div', 'w2', line));
    if (!p.day) box.appendChild(el('div', 'w3', t.firstDay.replace('{d}', t.days[E.weekday(p.start)] + ' ' + longDate(p.start, t))));
    var parts = el('div', 'parts');
    [['imsak', fast.imsak], ['iftar', fast.iftar], ['tarawih', fast.tarawih]].forEach(function (x) {
      if (x[1] === null) return;
      var d = el('div', 'part');
      d.appendChild(ar('div', 'ar', AR[x[0]]));
      if (!rtl) d.appendChild(el('div', 'la', t[x[0]]));
      d.appendChild(el('div', x[1] ? 't' : 't after', x[1] ? clock(x[1]) : t.afterIsha));
      parts.appendChild(d);
    });
    if (parts.firstChild) box.appendChild(parts);
  }
  function inMinutes(ms) {
    var m = Math.ceil(ms / 60000), t = T();
    return (m >= 60 ? Math.floor(m / 60) + ' ' + t.h + ' ' + E.pad2(m % 60) : m) + ' ' + t.min;
  }

  /**
   * Grand texte du milieu : l'heure, ou le compte à rebours dans les 10 dernières minutes avant l'iqama.
   * Il s'écrit « 3 min 36 » et jamais « 03:36 » : en grand, on le prendrait pour l'heure.
   */
  var ring = null;
  function renderCenter(st, ms, hm, sec) {
    var t = T(), key = st.key;
    var name = (opt.l === 'ar' ? AR[key] : t[key]) + (key === 'jumua' && st.day.jumua.length > 1 ? ' ' + (st.index + 1) : '');
    // Ramadan : l'imsak, l'iftar et les tarawih prennent la place de l'adhan annoncé.
    var meal = null, target = st.target;
    if (fast && st.phase === 'adhan') {
      if (key === 'fajr' && fast.tarawihAt > ms) { meal = 'tarawih'; target = fast.tarawihAt; }
      else if (fast.next && fast.next.at > ms && (key === 'fajr' ? fast.next.kind === 'imsak' : key === 'maghrib' && fast.next.kind === 'iftar')) { meal = fast.next.kind; target = fast.next.at; }
    }
    var left = countdown(target - ms);
    var u = $('under'), iqama = st.phase === 'iqama' && key !== 'jumua';
    var soon = (iqama || meal === 'iftar') && target - ms <= 10 * 60000;
    if (!soon) set('big', hm);
    else if (shown.big !== String(left)) {
      shown.big = String(left);
      showCount($('big'), left);
    }
    $('center').className = 'center' + (soon ? ' count' : '') + (soon || st.phase === 'now' ? ' soon' : '');
    set('sec', soon ? '' : sec);
    var line = [soon ? (meal ? t.beforeIftar : t.before.replace('{p}', name)) + ' ' : meal ? t[meal] + ' ' + inWord() + ' ' : st.phase === 'now' ? t.nowAdhan + ' ' : key === 'jumua' ? name + ' ' + inWord() + ' ' : (iqama ? t.iqamaOf : t.adhanOf) + ' ' + name + ' ' + inWord() + ' ',
      soon ? hm : st.phase === 'now' ? clock(st.time) : left];
    if (shown.under !== line.join('')) {
      shown.under = line.join('');
      clear(u);
      u.dir = opt.l === 'ar' ? 'rtl' : 'ltr';
      u.appendChild(document.createTextNode(line[0]));
      var b = el('b');
      if (typeof line[1] === 'string') b.textContent = line[1];
      else showCount(b, line[1]);
      u.appendChild(b);
    }
    if (ring && $('ring')) $('ring').style.strokeDashoffset = ring.length * (1 - Math.max(0, Math.min(1, (ms - ring.from) / (ring.to - ring.from))));
  }
  function inWord() { return opt.l === 'ar' ? 'بعد' : opt.l === 'en' ? 'in' : 'dans'; }

  var newsAt = 0;
  function renderNews() {
    var box = $('news');
    clear(box);
    var slides = [], t = T(), iso = E.wall(now(), zone).iso;
    (data.news || []).forEach(function (n) {
      if (!n || !n.title) return;
      var when = n.event_date ? longDate(n.event_date, t) + (E.hhmm(n.event_time) ? ' ' + clock(E.hhmm(n.event_time)) : '') + ' · ' : '';
      slides.push({ title: when + n.title, text: n.body ? (n.body.length > 130 ? n.body.slice(0, 127) + '…' : n.body) : '', dir: 'auto' });
    });
    // Les dix dernières nuits, comme la carte Ramadan de l'app.
    if (fast && fast.period.day >= 20 && !(fast.tomorrow && !fast.imsak)) {
      slides.push({ title: AR.lastTen, text: opt.l === 'ar' ? '' : t.lastTen, dir: 'auto' });
    }
    // Le hadith du jour : l'arabe, puis la traduction, chacun assez grand pour être lu de loin.
    var h = H.of(iso, !!(fast && fast.period.day)), book = h[0] === 'b' ? 'bukhari' : 'muslim';
    slides.push({ title: AR.hadith + ' · ' + AR[book] + ' ' + h[1], text: h[2], dir: 'rtl', lang: 'ar', cls: ' hadith' });
    if (opt.l !== 'ar') slides.push({ title: t.hadith + ' · ' + t[book] + ' ' + h[1], text: h[opt.l === 'en' ? 4 : 3], dir: 'ltr', cls: ' hadith' });
    var day = E.dayTimes(data, iso, zone);
    var any = E.KEYS.some(function (k) { return day.iqama[k]; });
    var info = !any ? t.none : day.since ? t.since.replace('{d}', longDate(day.since, t)) : '';
    if (info) slides.push({ text: info, dir: 'auto', cls: ' quiet' });
    if (!online) slides.unshift({ text: t.offline, dir: 'auto', cls: ' quiet' });

    var x = slides[newsAt % slides.length];
    box.className = 'news' + (x.cls || '');
    box.dir = x.dir;
    box.lang = x.lang || opt.l;
    if (x.title) box.appendChild(el('b', null, x.title));
    if (x.text) box.appendChild(el('div', 'txt', x.text));
    fitNews();
  }
  /** Texte long : l'écriture diminue jusqu'à tenir dans le bandeau. */
  function fitNews() {
    var box = $('news');
    box.style.fontSize = '';
    // On additionne les lignes : scrollHeight ne compte pas ce qui dépasse en haut d'un texte centré.
    function tall() {
      var h = 0;
      for (var i = 0; i < box.children.length; i++) h += box.children[i].offsetHeight;
      return h > box.clientHeight || box.scrollHeight > box.clientHeight + 1;
    }
    for (var size = 2.1; tall() && size >= 1.1; size -= 0.1) box.style.fontSize = size.toFixed(1) + 'rem';
  }

  /**
   * Temps restant : « 57 min 20 s » ou « 1 h 03 min ».
   * Jamais « 57:20 » ni « 19:58 », qu'on prendrait pour une heure.
   */
  function countdown(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000)), t = T();
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    if (h) {
      m = Math.ceil((s % 3600) / 60);
      if (m === 60) { h++; m = 0; }
      return [[h, t.h], [E.pad2(m), t.min]];
    }
    return [[m, t.min], [E.pad2(s % 60), t.s]];
  }
  function showCount(node, parts) {
    clear(node);
    parts.forEach(function (p) {
      node.appendChild(el('span', 'num', p[0]));
      node.appendChild(el('small', null, p[1]));
    });
  }

  var minute = '';
  function tick() {
    if (!data || $('screen').hidden) return;
    var ms = now();
    var w = E.wall(ms, zone);
    var hm = clock(E.pad2(w.h) + ':' + E.pad2(w.m));
    if (!state || ms >= state.target || minute !== w.iso + hm) {
      minute = w.iso + hm;
      state = E.status(data, ms, zone);
      renderBoard(state, w, ms);
      // Contre le marquage de la dalle : tout l'écran bouge de quelques pixels au fil des minutes.
      var p = [[0, 0], [2, 1], [3, -1], [1, -2], [-2, -1], [-3, 1]][w.m % 6];
      $('screen').style.transform = $('screen').style.webkitTransform = 'translate(' + p[0] + 'px,' + p[1] + 'px)';
    }
    renderCenter(state, ms, hm, E.pad2(w.s));
    if (state.phase === 'prayer') set('prayerClock', hm);
    // La nuit, la page se recharge pour prendre les nouveautés, seulement si Internet marche.
    if (w.h === 2 && w.m === 30 && online && Date.now() - started > 3600000) location.reload();
  }
  var started = Date.now();

  // --- Nouvelles versions ----------------------------------------------------------------------------------

  /** Une version plus récente est en ligne : la page se recharge seule, jamais pendant une prière ou un réglage. */
  function checkVersion() {
    var x = new XMLHttpRequest();
    x.open('GET', location.pathname + '?t=' + Date.now());
    x.onload = function () {
      var m = x.status === 200 && /data-version="(\w+)"/.exec(x.responseText);
      var busy = !$('menu').hidden || $('screen').hidden || (state && state.phase !== 'adhan');
      if (m && m[1] !== document.documentElement.getAttribute('data-version') && !busy) location.reload();
    };
    x.send();
  }

  // --- Réglages (touche OK, clic) --------------------------------------------------------------------------

  function button(text, selected, onClick) {
    var b = el('button', selected ? 'sel' : '', text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }
  function closeMenu() { $('menu').hidden = true; }
  /** at : fond qu'on vient de choisir ; le menu se rouvre dessus, pour en essayer d'autres à la suite. */
  function openMenu(at) {
    var t = T(), box = $('menuBox');
    clear(box);
    box.dir = opt.l === 'ar' ? 'rtl' : 'ltr';
    function row(label, choices, current, apply) {
      var r = el('div', 'row');
      r.appendChild(el('span', null, label));
      choices.forEach(function (c) {
        r.appendChild(button(c[1], c[0] === current, function () {
          apply(c[0]);
          save();
          state = null;
          renderStatic();
          tick();
          openMenu();
        }));
      });
      box.appendChild(r);
    }
    var first = el('div', 'row');
    first.appendChild(el('span', null, t.mosque));
    first.appendChild(button(t.change, false, function () { closeMenu(); showPicker(); }));
    box.appendChild(first);
    row(t.lang, [['fr', 'العربية + Français'], ['en', 'العربية + English'], ['ar', 'العربية']], opt.l, function (v) { opt.l = v; });
    row(t.clock, [[false, '24 h'], [true, '12 h']], opt.h12, function (v) { opt.h12 = v; });
    row(t.hijriAdj, [[-1, '−1'], [0, '0'], [1, '+1']], opt.hij, function (v) { opt.hij = v; });
    row(t.imsakRow, [0, 5, 10, 15, 20].map(function (n) { return [n, n + ' ' + t.min]; }), opt.imsak, function (v) { opt.imsak = v; });
    var backs = el('div', 'row backs');
    backs.appendChild(el('span', null, t.back));
    var tiles = el('div', 'tiles');
    backs.appendChild(tiles);
    [{ id: 'ciel', name: t.backSky }, { id: 'auto', name: t.backAuto }].concat(F).forEach(function (f) {
      var b = button('', f.id === opt.back, function () {
        opt.back = f.id;
        save();
        state = null;
        tick();
        openMenu(f.id);
      });
      var img = el('img');
      img.alt = '';
      img.src = 'fonds/' + f.id + '-mini.jpg';
      b.appendChild(img);
      b.appendChild(document.createTextNode(f[opt.l] || f.name));
      b.setAttribute('data-back', f.id);
      tiles.appendChild(b);
    });
    box.appendChild(backs);
    var last = el('div', 'row');
    var root = document.documentElement;
    var full = root.requestFullscreen || root.webkitRequestFullscreen;
    if (full) last.appendChild(button(t.full, false, function () { closeMenu(); full.call(root); }));
    var c = button(t.close, false, closeMenu);
    last.appendChild(c);
    box.appendChild(last);
    $('menu').hidden = false;
    var chosen = typeof at === 'string' && box.querySelector('[data-back="' + at + '"]');
    (chosen || c).focus();
  }

  // --- Choix de la mosquée -----------------------------------------------------------------------------------

  function plain(s) {
    s = s.toLowerCase();
    return s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s;
  }

  function showPicker(message) {
    var t = T();
    $('screen').hidden = $('prayer').hidden = $('tag').hidden = true;
    $('sky').width = 1; // efface le ciel
    $('picker').hidden = false;
    $('picker').dir = opt.l === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = opt.l;
    layout();
    $('pickTitle').textContent = t.pick;
    $('pickHelp').textContent = message || t.pickHelp;
    $('pickFilter').placeholder = t.filter;
    $('pickFilter').setAttribute('aria-label', t.filter);
    clear($('pickLang'));
    [['fr', 'Français'], ['en', 'English'], ['ar', 'العربية']].forEach(function (l) {
      $('pickLang').appendChild(button(l[1], l[0] === opt.l, function () { opt.l = l[0]; save(); showPicker(); }));
    });
    var list = $('pickList');
    clear(list);
    var rows = null, ready = null;
    function draw() {
      if (!rows || !ready) return;
      clear(list);
      var q = plain($('pickFilter').value.trim());
      rows.filter(function (m) { return !q || plain(m.name + ' ' + (m.city || '')).indexOf(q) >= 0; }).forEach(function (m) {
        var b = button(m.name, false, function () {
          opt.id = m.id;
          save();
          data = read(STORE + '-' + m.id);
          // L'adresse garde la mosquée : on peut l'enregistrer comme page d'accueil de la télé.
          if (window.history && history.replaceState) history.replaceState(null, '', location.pathname + '?id=' + encodeURIComponent(m.id));
          if (data) useData(data);
          refresh();
        });
        b.appendChild(el('small', ready[m.id] ? 'ok' : '', [m.city, ready[m.id] ? t.ready : t.notReady].filter(Boolean).join(' · ')));
        list.appendChild(b);
      });
    }
    function failed() {
      clear(list);
      $('pickHelp').textContent = t.loadErr;
      list.appendChild(button(t.retry, false, function () { showPicker(); }));
    }
    $('pickFilter').oninput = draw;
    request('GET', 'mosques?select=id,name,city,latitude&order=name', null, function (r) {
      if (!Array.isArray(r)) { failed(); return; }
      rows = r.filter(function (m) { return m.id !== DEMO_ID && m.latitude !== null; });
      draw();
    });
    request('GET', 'iqama_schedules?select=mosque_id', null, function (r) {
      ready = {};
      (Array.isArray(r) ? r : []).forEach(function (s) { ready[s.mosque_id] = true; });
      draw();
    });
  }

  // --- Télécommande et souris ------------------------------------------------------------------------------------

  /** Flèches de la télécommande : va au bouton le plus proche dans cette direction. */
  function move(dx, dy) {
    var root = !$('menu').hidden ? $('menu') : $('picker');
    var all = root.querySelectorAll('button,input');
    var cur = root.contains(document.activeElement) ? document.activeElement : null;
    if (!cur) { if (all[0]) all[0].focus(); return; }
    var a = cur.getBoundingClientRect(), best = null, score = Infinity;
    for (var i = 0; i < all.length; i++) {
      var b = all[i].getBoundingClientRect();
      var x = (b.left + b.width / 2) - (a.left + a.width / 2), y = (b.top + b.height / 2) - (a.top + a.height / 2);
      var ahead = x * dx + y * dy, side = Math.abs(x * dy) + Math.abs(y * dx);
      if (ahead < 4) continue;
      // D'abord ce qui est en face (même ligne ou même colonne), sinon le plus proche.
      var facing = dx ? b.top < a.bottom && b.bottom > a.top : b.left < a.right && b.right > a.left;
      if (dx && !facing) continue;
      var s = facing ? ahead + side / 100 : 5000 + ahead + side * 2;
      if (s < score) { score = s; best = all[i]; }
    }
    if (best) {
      best.focus();
      if (best.scrollIntoView) best.scrollIntoView(false);
    }
  }

  document.addEventListener('keydown', function (ev) {
    var k = ev.keyCode;
    var choosing = !$('menu').hidden || !$('picker').hidden;
    if (k >= 37 && k <= 40 && choosing) {
      if (document.activeElement === $('pickFilter') && (k === 37 || k === 39)) return;
      move(k === 37 ? -1 : k === 39 ? 1 : 0, k === 38 ? -1 : k === 40 ? 1 : 0);
      ev.preventDefault();
    } else if (k === 13 && !choosing) {
      openMenu();
      ev.preventDefault();
    } else if ((k === 27 || k === 461 || k === 10009) && !$('menu').hidden) { // Échap, retour LG, retour Samsung
      closeMenu();
      ev.preventDefault();
    }
  });
  $('screen').addEventListener('click', openMenu);
  $('prayer').addEventListener('click', openMenu);
  $('menu').addEventListener('click', function (ev) { if (ev.target === $('menu')) closeMenu(); });

  var idle;
  function wake() {
    document.body.classList.remove('idle');
    clearTimeout(idle);
    idle = setTimeout(function () { document.body.classList.add('idle'); }, 4000);
  }
  document.addEventListener('mousemove', wake);
  wake();

  // Empêche la mise en veille là où le navigateur le permet.
  function stayAwake() {
    if (navigator.wakeLock && document.visibilityState === 'visible') {
      navigator.wakeLock.request('screen').then(null, function () { /* refusé : réglage de la télé */ });
    }
    playAwake();
  }
  /** Beaucoup de télés ignorent wakeLock : le film caché derrière le ciel doit toujours tourner. */
  function playAwake() {
    var film = $('awake');
    if (!film || !film.play || (!film.paused && !film.error)) return;
    if (film.error) film.load();
    film.muted = true;
    var started = film.play();
    if (started && started.then) started.then(null, function () { /* refusé : nouvel essai à la minute ou à la touche suivante */ });
  }
  setInterval(playAwake, 60000);
  document.addEventListener('keydown', playAwake);
  document.addEventListener('click', playAwake);
  document.addEventListener('visibilitychange', stayAwake);
  stayAwake();

  // Après une coupure de courant sans Internet, la page et les derniers horaires s'ouvrent quand même.
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(null, function () { /* télé ancienne */ });

  window.addEventListener('resize', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
  // Les polices arrivent après le premier affichage : on remesure le bandeau.
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { fitName(); if ($('news').firstChild) fitNews(); });
  layout();
  if (opt.id) {
    save();
    var cached = read(STORE + '-' + opt.id);
    if (cached && cached.mosque) useData(cached);
    refresh();
  } else {
    showPicker();
  }
  setInterval(refresh, REFRESH_MS);
  setInterval(checkVersion, REFRESH_MS);
  setInterval(function () { newsAt++; if (data && !$('screen').hidden) renderNews(); }, 15000);
  setInterval(tick, 250);
})();
