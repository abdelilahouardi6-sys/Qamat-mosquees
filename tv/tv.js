/* Écran télé Qamat : affichage, réglages, données. Écrit en ES5 pour les anciennes télés. */
(function () {
  'use strict';

  var E = window.QamatEngine;
  // Mêmes valeurs que ../config.js, qui utilise une syntaxe trop récente pour les anciennes télés.
  // La clé « publishable » est publique : elle ne permet que de lire.
  var API = 'https://qckjmohrdlnxbyfufxwf.supabase.co/rest/v1/';
  var KEY = 'sb_publishable_3DCdiM5eMZTu4SBAUu36sg_wL2aUeAL';
  var SITE = 'https://abdelilahouardi6-sys.github.io/Qamat-mosquees';
  var DEMO_ID = '53cb45d4-f224-4c15-b701-17acfa014cd2';
  var STORE = 'qamat-tv';
  var REFRESH_MS = 5 * 60000;

  var AR = {
    fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء', jumua: 'الجمعة',
    adhan: 'الأذان', iqama: 'الإقامة', sunrise: 'الشروق', tarawih: 'التراويح',
    toAdhan: 'الأذان بعد', toIqama: 'الإقامة بعد', toJumua: 'الجمعة بعد', nowAdhan: 'حان وقت الصلاة',
    prayer: 'أقيمت الصلاة', quiet: 'يرجى إغلاق الهواتف', tomorrow: 'غدًا',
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
    fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', jumua: 'Jumu’a',
    adhan: 'Adhan', iqama: 'Iqama', sunrise: 'Lever du soleil', tarawih: 'Tarawih',
    toAdhan: 'Adhan dans', toIqama: 'Iqama dans', toJumua: 'Jumu’a dans', nowAdhan: 'C’est l’heure de la prière',
    prayer: 'Prière en cours', quiet: 'Merci d’éteindre vos téléphones', tomorrow: 'demain',
    days: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
    months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    since: 'Iqama publiées par la mosquée, en vigueur depuis le {d}', none: 'La mosquée n’a pas encore publié ses iqama', offline: 'Hors ligne : derniers horaires connus',
    qr: 'Les iqama sur votre téléphone', pick: 'Choisissez votre mosquée', pickHelp: 'La télé garde ce choix : la prochaine fois, les horaires s’affichent directement.',
    filter: 'Chercher une mosquée', ready: 'Iqama publiées', notReady: 'Adhan seulement pour l’instant', change: 'Changer de mosquée', lang: 'Langue', clock: 'Heure',
    hijriAdj: 'Date hégirienne', full: 'Plein écran', close: 'Fermer', mosque: 'Mosquée', loadErr: 'La liste ne s’est pas chargée. Vérifiez Internet.',
    retry: 'Réessayer', missing: 'Mosquée introuvable', demo: 'Démonstration',
  };
  var EN = {
    fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', jumua: 'Jumu’a',
    adhan: 'Adhan', iqama: 'Iqama', sunrise: 'Sunrise', tarawih: 'Tarawih',
    toAdhan: 'Adhan in', toIqama: 'Iqama in', toJumua: 'Jumu’a in', nowAdhan: 'It is time to pray',
    prayer: 'Prayer in progress', quiet: 'Please turn off your phones', tomorrow: 'tomorrow',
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
  };
  function save() { write(STORE, opt); }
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
    var left = 5;
    function got(name, pick) {
      return function (r) {
        out[name] = Array.isArray(r) ? pick(r) : undefined;
        if (--left || id !== opt.id) return;
        // La fiche et les horaires sont indispensables ; le reste garde sa dernière valeur connue.
        online = out.mosque !== undefined && out.schedules !== undefined;
        if (online && !out.mosque) { showPicker(T().missing); return; }
        if (!online) {
          if (data) renderNews();
          else setTimeout(refresh, 15000);
          return;
        }
        ['approved', 'news', 'tarawih'].forEach(function (k) {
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
    request('POST', 'rpc/get_mosque_news', keys, got('news', function (r) { return r; }));
    request('POST', 'rpc/get_mosque_tarawih', { p_mosque_keys: [id], p_hijri_year: h ? h.year : 1448 },
      got('tarawih', function (r) { return r[0] ? { year: h.year, time: E.hhmm(r[0].start_time) } : null; }));
  }

  // --- Affichage ---------------------------------------------------------------------------------------

  var state = null;
  var shown = {};
  function set(id, text) {
    if (shown[id] !== text) { shown[id] = text; $(id).textContent = text; }
  }

  function layout() {
    var w = window.innerWidth, h = window.innerHeight, tall = h > w;
    var unit = tall ? Math.min(w / 56.25, h / 100) : Math.min(w / 100, h / 56.25);
    document.documentElement.style.fontSize = unit + 'px';
    document.body.className = (tall ? 'portrait ' : '') + (Math.min(w, h) < 500 ? 'small ' : '') + (opt.l === 'ar' ? 'rtl ' : '') +
      (/idle/.test(document.body.className) ? 'idle' : '');
    fitName();
  }

  function fitName() {
    var n = $('name');
    if (!n.clientWidth) return;
    for (var size = 3.5; size >= 1.8; size -= 0.1) {
      n.style.fontSize = size + 'rem';
      if (n.scrollWidth <= n.clientWidth) break;
    }
  }

  function renderStatic() {
    var t = T();
    document.documentElement.lang = opt.l;
    $('picker').hidden = true;
    $('screen').hidden = false;
    $('name').textContent = data.mosque.name;
    $('name').dir = 'auto';
    $('city').textContent = data.mosque.city || '';
    document.title = data.mosque.name + ' – Qamat';
    $('qrText').textContent = t.qr;
    var qr = window.qrcode(0, 'M');
    qr.addData(SITE + '/?id=' + encodeURIComponent(data.mosque.id));
    qr.make();
    $('qr').innerHTML = qr.createSvgTag({ cellSize: 8, margin: 0, scalable: true });
    $('tag').hidden = isNaN(demo);
    $('tag').textContent = t.demo;
    layout();
    renderNews();
  }

  /** Cartes des prières et bas de l'écran : redessinés seulement quand la situation change. */
  function renderBoard(st, w) {
    var t = T();
    var today = E.dayTimes(data, w.iso, zone);
    // L'Isha d'hier peut finir après minuit : on garde alors le tableau d'hier jusqu'à la fin de la prière.
    if (st.iso < w.iso) today = st.day;
    var cards = $('cards');
    clear(cards);
    E.KEYS.forEach(function (k) {
      var jum = k === 'dhuhr' && today.friday && today.jumua.length > 0;
      var on = st.key === k || (jum && st.key === 'jumua');
      // Après l'Isha, la carte en or annonce la prière de demain, avec ses heures de demain.
      var d = on && st.tomorrow ? st.day : today;
      if (on && st.tomorrow) jum = st.key === 'jumua';
      var c = el('div', 'card' + (on ? ' on' : ''));
      var soon = on && st.tomorrow;
      c.appendChild(ar('div', 'ar', AR[jum ? 'jumua' : k] + (soon && opt.l === 'ar' ? ' ' + AR.tomorrow : '')));
      c.appendChild(el('div', 'la', t[jum ? 'jumua' : k] + (soon ? ' ' + t.tomorrow : '')));
      var a = el('div', 'adh');
      a.appendChild(document.createTextNode(t.adhan));
      a.appendChild(el('b', null, clock(d.adhan[k])));
      c.appendChild(a);
      var lbl = el('div', 'lbl');
      if (opt.l !== 'ar') {
        lbl.appendChild(el('span', null, AR[jum ? 'jumua' : 'iqama']));
        lbl.appendChild(el('span', 'sep', ' · '));
      }
      lbl.appendChild(el('span', null, t[jum ? 'jumua' : 'iqama']));
      c.appendChild(lbl);
      if (jum) c.appendChild(el('div', 'iq' + (d.jumua.length === 2 ? ' two' : d.jumua.length > 2 ? ' three' : ''), d.jumua.map(clock).join(' · ')));
      else c.appendChild(el('div', 'iq' + (d.iqama[k] ? '' : ' no'), d.iqama[k] ? clock(d.iqama[k]) : '–'));
      cards.appendChild(c);
    });

    var extra = $('extra');
    clear(extra);
    function item(key, value) {
      var i = el('div', 'item');
      i.appendChild(el('div', 'k', both(key)));
      i.appendChild(el('div', 'v', value));
      extra.appendChild(i);
    }
    item('sunrise', clock(today.sunrise));
    if (!today.friday && today.jumua.length) item('jumua', today.jumua.map(clock).join(' · '));
    // Tarawih : dès la veille au soir du 1er Ramadan, et plus le dernier soir.
    var night = E.hijri(E.addDays(w.iso, 1), opt.hij);
    if (night && night.month === 9 && data.tarawih && data.tarawih.year === night.year && data.tarawih.time) item('tarawih', clock(data.tarawih.time));

    var h = E.hijri(w.iso, opt.hij);
    set('hijri', h ? h.day + ' ' + AR.hijri[h.month - 1] + ' ' + h.year : '');
    $('hijri').dir = 'rtl';
    $('hijri').style.textAlign = 'inherit';
    set('greg', t.days[w.weekday] + (opt.l === 'ar' ? ' ' : opt.l === 'en' ? ', ' : ' ') + longDate(w.iso, t) + ' ' + w.iso.slice(0, 4));

    var name = st.key === 'jumua' && st.day.jumua.length > 1 ? ' ' + (st.index + 1) : '';
    var label = both(st.key) + name;
    $('next').className = 'next' + (st.phase === 'iqama' && st.key !== 'jumua' || st.phase === 'now' ? ' soon' : '');
    set('nextWhat', both(st.phase === 'now' ? 'nowAdhan' : st.phase === 'adhan' ? 'toAdhan' : st.key === 'jumua' ? 'toJumua' : 'toIqama'));
    set('nextName', label);
    var iq = st.day.iqama[st.key];
    var a = st.day.adhan[st.key === 'jumua' ? 'dhuhr' : st.key];
    set('nextAt', st.key === 'jumua' ? clock(st.time) + (st.tomorrow ? ' ' + t.tomorrow : '')
      : t.adhan + ' ' + clock(a) + (iq ? '  ·  ' + t.iqama + ' ' + clock(iq) : '') + (st.tomorrow ? '  ·  ' + t.tomorrow : ''));

    $('prayer').hidden = st.phase !== 'prayer';
    if (st.phase === 'prayer') {
      set('prayerAr', st.key === 'jumua' ? AR.jumua : AR.prayer);
      set('prayerName', opt.l === 'ar' ? AR[st.key] : t[st.key] + ' · ' + t.prayer);
      set('prayerQuiet', both('quiet'));
    }
  }

  var newsAt = 0;
  function renderNews() {
    var box = $('news');
    clear(box);
    var list = (data.news || []).filter(function (n) { return n && n.title; });
    if (!online) {
      box.className = 'news quiet';
      box.textContent = T().offline;
      return;
    }
    if (list.length) {
      var n = list[newsAt % list.length];
      box.className = 'news';
      box.dir = 'auto';
      var when = n.event_date ? longDate(n.event_date, T()) + (E.hhmm(n.event_time) ? ' ' + clock(E.hhmm(n.event_time)) : '') + ' · ' : '';
      box.appendChild(el('b', null, when + n.title));
      if (n.body) box.appendChild(document.createTextNode(n.body.length > 130 ? n.body.slice(0, 127) + '…' : n.body));
      return;
    }
    box.className = 'news quiet';
    var day = E.dayTimes(data, E.wall(now(), zone).iso, zone);
    var any = E.KEYS.some(function (k) { return day.iqama[k]; });
    box.textContent = !any ? T().none : day.since ? T().since.replace('{d}', longDate(day.since, T())) : '';
  }

  function countdown(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return (h ? h + ':' : '') + E.pad2(m) + ':' + E.pad2(s % 60);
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
      renderBoard(state, w);
      // Contre le marquage de la dalle : tout l'écran bouge de quelques pixels au fil des minutes.
      var p = [[0, 0], [2, 1], [3, -1], [1, -2], [-2, -1], [-3, 1]][w.m % 6];
      $('screen').style.transform = $('screen').style.webkitTransform = 'translate(' + p[0] + 'px,' + p[1] + 'px)';
    }
    set('hm', hm);
    set('sec', E.pad2(w.s));
    set('nextCount', state.phase === 'now' ? clock(state.time) : countdown(state.target - ms));
    if (state.phase === 'prayer') set('prayerClock', hm);
    // La nuit, la page se recharge pour prendre les nouveautés, seulement si Internet marche.
    if (w.h === 2 && w.m === 30 && online && Date.now() - started > 3600000) location.reload();
  }
  var started = Date.now();

  // --- Réglages (touche OK, clic) --------------------------------------------------------------------------

  function button(text, selected, onClick) {
    var b = el('button', selected ? 'sel' : '', text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }
  function closeMenu() { $('menu').hidden = true; }
  function openMenu() {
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
    var last = el('div', 'row');
    var root = document.documentElement;
    var full = root.requestFullscreen || root.webkitRequestFullscreen;
    if (full) last.appendChild(button(t.full, false, function () { closeMenu(); full.call(root); }));
    var c = button(t.close, false, closeMenu);
    last.appendChild(c);
    box.appendChild(last);
    $('menu').hidden = false;
    c.focus();
  }

  // --- Choix de la mosquée -----------------------------------------------------------------------------------

  function plain(s) {
    s = s.toLowerCase();
    return s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s;
  }

  function showPicker(message) {
    var t = T();
    $('screen').hidden = $('prayer').hidden = $('tag').hidden = true;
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
  }
  document.addEventListener('visibilitychange', stayAwake);
  stayAwake();

  // Après une coupure de courant sans Internet, la page et les derniers horaires s'ouvrent quand même.
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(null, function () { /* télé ancienne */ });

  window.addEventListener('resize', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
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
  setInterval(function () { newsAt++; if (data && !$('screen').hidden) renderNews(); }, 15000);
  setInterval(tick, 250);
})();
