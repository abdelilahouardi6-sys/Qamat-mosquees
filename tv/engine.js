/*
 * Calculs de l'écran télé : adhan, iqama, Jumu'a, date hégirienne, prochaine prière.
 * Mêmes règles que l'app Qamat (calculationMethod.ts, mosqueService.ts, prayerTime.ts, hijriCalendar.ts).
 * Écrit en ES5 : beaucoup de télés ont un navigateur ancien.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./lib/adhan.js'), require('./lib/tz-lookup.js'));
  } else {
    root.QamatEngine = factory(root.adhan, root.tzlookup);
  }
})(this, function (adhan, tzlookup) {
  'use strict';

  var MIN = 60000;
  var KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  /** Durée de l'écran « prière en cours » après l'iqama (minutes). */
  var PRAYER_MIN = 10;
  var JUMUA_MIN = 30;

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  // --- Fuseau horaire de la mosquée -----------------------------------------------------------

  var formatters = {};
  function formatter(zone) {
    if (!(zone in formatters)) {
      try {
        formatters[zone] = new Intl.DateTimeFormat('en-US', {
          timeZone: zone, hour12: false, year: 'numeric', month: 'numeric', day: 'numeric',
          hour: 'numeric', minute: 'numeric', second: 'numeric',
        });
      } catch (e) {
        formatters[zone] = null; // Fuseau inconnu de la télé : on garde son horloge.
      }
    }
    return formatters[zone];
  }

  var offsets = {};
  /** Minutes à ajouter à l'heure UTC pour avoir l'heure de la mosquée. */
  function offsetMin(zone, ms) {
    var own = -new Date(ms).getTimezoneOffset();
    var f = zone && formatter(zone);
    if (!f) return own;
    // Les changements d'heure tombent sur un quart d'heure : une seule lecture par quart d'heure.
    var quarter = Math.floor(ms / (15 * MIN)) * 15 * MIN;
    var key = zone + quarter;
    if (!(key in offsets)) {
      var m = /(\d+)\D+(\d+)\D+(\d+)\D+(\d+)\D+(\d+)\D+(\d+)(?:\D*([AP])M)?/.exec(f.format(new Date(quarter)));
      if (!m) return own;
      var h = +m[4] % 24;
      if (m[7]) h = (h % 12) + (m[7] === 'P' ? 12 : 0);
      offsets[key] = Math.round((Date.UTC(+m[3], +m[1] - 1, +m[2], h, +m[5], +m[6]) - quarter) / MIN);
    }
    return offsets[key];
  }

  function zoneOf(place) {
    try {
      return tzlookup(place.latitude, place.longitude);
    } catch (e) {
      return null;
    }
  }

  /** Horloge murale de la mosquée : { iso, h, m, s, weekday }. */
  function wall(ms, zone) {
    var d = new Date(ms + offsetMin(zone, ms) * MIN);
    return {
      iso: d.toISOString().slice(0, 10),
      h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds(),
      weekday: d.getUTCDay(),
    };
  }

  /** Instant où l'horloge de la mosquée affiche hhmm le jour iso. */
  function instant(iso, hhmm, zone) {
    var p = iso.split('-');
    var t = hhmm.split(':');
    var w = Date.UTC(+p[0], +p[1] - 1, +p[2], +t[0], +t[1]);
    var guess = w - offsetMin(zone, w) * MIN;
    return w - offsetMin(zone, guess) * MIN;
  }

  function addDays(iso, n) {
    var p = iso.split('-');
    return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n)).toISOString().slice(0, 10);
  }

  function weekday(iso) {
    var p = iso.split('-');
    return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay();
  }

  // --- Méthode de calcul de l'adhan -------------------------------------------------------------

  var CUSTOM = { Morocco: [19, 17], Algeria: [18, 17], Tunisia: [18, 18] };
  var ALIASES = {
    isna: 'NorthAmerica', northamerica: 'NorthAmerica', mwl: 'MuslimWorldLeague', muslimworldleague: 'MuslimWorldLeague',
    egyptian: 'Egyptian', egypt: 'Egyptian', karachi: 'Karachi', ummalqura: 'UmmAlQura', makkah: 'UmmAlQura',
    dubai: 'Dubai', qatar: 'Qatar', kuwait: 'Kuwait', singapore: 'Singapore', jakim: 'Singapore', tehran: 'Tehran',
    turkey: 'Turkey', diyanet: 'Turkey', moonsightingcommittee: 'MoonsightingCommittee', moonsighting: 'MoonsightingCommittee',
    morocco: 'Morocco', maroc: 'Morocco', algeria: 'Algeria', algerie: 'Algeria', tunisia: 'Tunisia', tunisie: 'Tunisia',
  };
  /** Méthode usuelle et école hanafite (H) d'après le fuseau, quand la mosquée n'a pas de méthode. */
  var ZONES = {
    'Asia/Riyadh': 'UmmAlQura', 'Asia/Aden': 'UmmAlQura', 'Asia/Bahrain': 'UmmAlQura', 'Asia/Muscat': 'UmmAlQura',
    'Asia/Dubai': 'Dubai', 'Asia/Qatar': 'Qatar', 'Asia/Kuwait': 'Kuwait', 'Africa/Cairo': 'Egyptian',
    'Africa/Khartoum': 'Egyptian', 'Africa/Tripoli': 'Egyptian', 'Asia/Damascus': 'Egyptian', 'Asia/Beirut': 'Egyptian',
    'Asia/Amman': 'Egyptian', 'Asia/Gaza': 'Egyptian', 'Asia/Hebron': 'Egyptian', 'Asia/Baghdad': 'Egyptian',
    'Asia/Karachi': 'Karachi H', 'Asia/Kolkata': 'Karachi H', 'Asia/Calcutta': 'Karachi H', 'Asia/Dhaka': 'Karachi H',
    'Asia/Kabul': 'Karachi H', 'Asia/Colombo': 'Karachi', 'Asia/Kathmandu': 'Karachi', 'Asia/Katmandu': 'Karachi',
    'Europe/Istanbul': 'Turkey H', 'Asia/Baku': 'Turkey', 'Asia/Tehran': 'Tehran', 'Asia/Singapore': 'Singapore',
    'Asia/Kuala_Lumpur': 'Singapore', 'Asia/Kuching': 'Singapore', 'Asia/Jakarta': 'Singapore',
    'Asia/Pontianak': 'Singapore', 'Asia/Makassar': 'Singapore', 'Asia/Jayapura': 'Singapore', 'Asia/Brunei': 'Singapore',
    'Africa/Casablanca': 'Morocco', 'Africa/Algiers': 'Algeria', 'Africa/Tunis': 'Tunisia',
    'Asia/Samarkand': 'MuslimWorldLeague H', 'Asia/Tashkent': 'MuslimWorldLeague H', 'Asia/Almaty': 'MuslimWorldLeague H',
    'Asia/Qyzylorda': 'MuslimWorldLeague H', 'Asia/Qostanay': 'MuslimWorldLeague H', 'Asia/Aqtobe': 'MuslimWorldLeague H',
    'Asia/Aqtau': 'MuslimWorldLeague H', 'Asia/Atyrau': 'MuslimWorldLeague H', 'Asia/Oral': 'MuslimWorldLeague H',
    'Asia/Dushanbe': 'MuslimWorldLeague H', 'Asia/Bishkek': 'MuslimWorldLeague H', 'Asia/Ashgabat': 'MuslimWorldLeague H',
  };

  function zoneDefaults(zone) {
    var known = ZONES[zone];
    if (known) {
      var p = known.split(' ');
      return { method: p[0], hanafi: p[1] === 'H' };
    }
    // Canada et États-Unis : tous les fuseaux America/* au nord du Mexique ; les mosquées de la base ont déjà leur méthode.
    var na = /^America\/(St_Johns|Halifax|Glace_Bay|Moncton|Goose_Bay|Blanc-Sablon|Toronto|Iqaluit|Atikokan|Winnipeg|Resolute|Rankin_Inlet|Regina|Swift_Current|Edmonton|Cambridge_Bay|Inuvik|Vancouver|Creston|Dawson_Creek|Fort_Nelson|Whitehorse|Dawson|New_York|Detroit|Kentucky\/.*|Indiana\/.*|Chicago|Menominee|North_Dakota\/.*|Denver|Boise|Phoenix|Los_Angeles|Anchorage|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak)$/;
    return { method: na.test(zone || '') || zone === 'Pacific/Honolulu' ? 'NorthAmerica' : 'MuslimWorldLeague', hanafi: false };
  }

  function methodFromName(name) {
    if (typeof name !== 'string') return null;
    var s = name.toLowerCase().replace(/[éè]/g, 'e').replace(/[^a-z]/g, '');
    return ALIASES.hasOwnProperty(s) ? ALIASES[s] : null;
  }

  function calcParams(mosque, zone) {
    var def = zoneDefaults(zone);
    var method = methodFromName(mosque.calculation_method) || def.method;
    var params;
    if (CUSTOM[method]) {
      params = adhan.CalculationMethod.Other();
      params.fajrAngle = CUSTOM[method][0];
      params.ishaAngle = CUSTOM[method][1];
    } else {
      params = adhan.CalculationMethod[method]();
    }
    if (def.hanafi) params.madhab = adhan.Madhab.Hanafi;
    params.highLatitudeRule = adhan.HighLatitudeRule.recommended(new adhan.Coordinates(mosque.latitude, mosque.longitude));
    params.polarCircleResolution = adhan.PolarCircleResolution.AqrabYaum;
    return params;
  }

  // --- Iqama publiées ----------------------------------------------------------------------------

  function minutes(t) {
    var p = t.split(':');
    return +p[0] * 60 + +p[1];
  }

  function hhmm(v) {
    var m = /^(\d{1,2}):([0-5]\d)(?::\d\d)?$/.exec(typeof v === 'string' ? v.trim() : '');
    return m && +m[1] < 24 ? pad2(+m[1]) + ':' + m[2] : null;
  }

  function plus(t, n) {
    var v = (((minutes(t) + n) % 1440) + 1440) % 1440;
    return pad2(Math.floor(v / 60)) + ':' + pad2(v % 60);
  }

  function num(v) {
    return v === null || v === undefined || v === '' || !isFinite(Number(v)) ? null : Number(v);
  }

  function parseList(v) {
    if (typeof v === 'string') {
      try { v = JSON.parse(v); } catch (e) { return []; }
    }
    return Array.isArray(v) ? v : [];
  }

  /** L'horaire en vigueur ce jour-là : le plus récent qui a déjà commencé. */
  function ruleFor(schedules, iso) {
    var best = null;
    (schedules || []).forEach(function (r) {
      var from = String(r.schedule_date || '').slice(0, 10);
      if (!from || from > iso) return;
      var bestFrom = best && String(best.schedule_date).slice(0, 10);
      if (!best || from > bestFrom || (from === bestFrom && String(r.created_at) > String(best.created_at))) best = r;
    });
    return best;
  }

  function jumuaOf(rule, approved) {
    var list = rule ? parseList(rule.jummah_details) : [];
    if (!list.length && rule) list = parseList(rule.jummah_times);
    var out = [];
    list.forEach(function (s) {
      var t = hhmm(s && typeof s === 'object' ? s.time : s);
      if (t && out.indexOf(t) < 0) out.push(t);
    });
    if (!out.length && approved && hhmm(approved.jummah)) out.push(hhmm(approved.jummah));
    return out.sort();
  }

  /**
   * Horaires d'une mosquée pour un jour.
   * data = { mosque, schedules, approved } ; approved = iqama des fidèles acceptées par l'équipe.
   * Une iqama inconnue, ou impossible ce jour-là (avant l'adhan ou après la prière suivante), vaut null.
   */
  function dayTimes(data, iso, zone) {
    var m = data.mosque;
    var p = iso.split('-');
    var pt = new adhan.PrayerTimes(
      new adhan.Coordinates(m.latitude, m.longitude), new Date(+p[0], +p[1] - 1, +p[2], 12), calcParams(m, zone));
    var at = function (d) {
      var w = wall(d.getTime(), zone);
      return pad2(w.h) + ':' + pad2(w.m);
    };
    var adh = {};
    KEYS.forEach(function (k) { adh[k] = at(pt[k]); });
    var sunrise = at(pt.sunrise);
    var rule = ruleFor(data.schedules, iso);
    var ok = data.approved || {};
    var limit = { fajr: sunrise, dhuhr: adh.asr, asr: adh.maghrib, maghrib: adh.isha };
    var iqama = {};
    KEYS.forEach(function (k) {
      var t;
      if (k === 'maghrib') {
        var off = num(rule && rule.maghrib_offset_min);
        if (off === null) off = num(ok.maghrib_offset_min);
        t = off === null ? null : plus(adh.maghrib, off);
      } else {
        t = hhmm(rule && rule[k + '_iqama']) || hhmm(ok[k]);
      }
      // En été, aux hautes latitudes, l'Isha peut passer minuit : une iqama plus « petite » est alors le lendemain.
      var late = k === 'isha' && t && minutes(t) < 240;
      if (t && !late && minutes(t) < minutes(adh[k])) t = null;
      if (t && limit[k] && minutes(limit[k]) > minutes(adh[k]) && minutes(t) >= minutes(limit[k])) t = null;
      iqama[k] = t;
    });
    return {
      iso: iso, friday: weekday(iso) === 5, adhan: adh, sunrise: sunrise, iqama: iqama,
      jumua: jumuaOf(rule, ok), since: rule ? String(rule.schedule_date).slice(0, 10) : null,
    };
  }

  /** Prières d'un jour, dans l'ordre, avec leurs instants. Le vendredi, la Jumu'a remplace Dhuhr. */
  function events(day, zone) {
    var out = [];
    KEYS.forEach(function (k) {
      if (k === 'dhuhr' && day.friday && day.jumua.length) {
        day.jumua.forEach(function (t, i) {
          out.push({ key: 'jumua', index: i, iso: day.iso, adhan: null, iqama: instant(day.iso, t, zone), time: t });
        });
        return;
      }
      var a = instant(day.iso, day.adhan[k], zone);
      if (k === 'isha' && minutes(day.adhan[k]) < 240) a = instant(addDays(day.iso, 1), day.adhan[k], zone);
      var q = day.iqama[k] ? instant(day.iso, day.iqama[k], zone) : null;
      if (q !== null && q < a) q = instant(addDays(day.iso, 1), day.iqama[k], zone);
      out.push({ key: k, iso: day.iso, adhan: a, iqama: q, time: day.iqama[k] || day.adhan[k] });
    });
    return out;
  }

  /**
   * Où en est-on ? phase :
   *  adhan  : compte à rebours vers l'adhan
   *  iqama  : l'adhan est passé, compte à rebours vers l'iqama (ou vers la Jumu'a)
   *  prayer : l'iqama vient d'avoir lieu
   *  now    : l'adhan vient de passer et l'iqama n'est pas connue
   */
  function status(data, now, zone) {
    var today = wall(now, zone).iso;
    // Hier compte aussi : en été, l'Isha peut tomber après minuit.
    for (var d = -1; d <= 2; d++) {
      var day = dayTimes(data, addDays(today, d), zone);
      var list = events(day, zone);
      for (var i = 0; i < list.length; i++) {
        var e = list[i];
        var len = (e.key === 'jumua' ? JUMUA_MIN : PRAYER_MIN) * MIN;
        // Deux Jumu'a rapprochées : le compte à rebours de la suivante passe avant.
        if (e.key === 'jumua' && list[i + 1] && list[i + 1].key === 'jumua') len = Math.min(len, (list[i + 1].iqama - e.iqama) / 2);
        var end = (e.iqama !== null ? e.iqama : e.adhan) + len;
        if (now >= end) continue;
        var r = { key: e.key, index: e.index, iso: e.iso, time: e.time, tomorrow: d > 0, day: day };
        if (e.iqama !== null && now >= e.iqama) { r.phase = 'prayer'; r.target = end; }
        else if (e.adhan !== null && now < e.adhan) { r.phase = 'adhan'; r.target = e.adhan; }
        else if (e.iqama !== null) { r.phase = 'iqama'; r.target = e.iqama; }
        else { r.phase = 'now'; r.target = end; }
        return r;
      }
    }
    return null;
  }

  // --- Date hégirienne (Umm al-Qura, même table que l'app) ------------------------------------------

  var MASKS = [
    698, 1461, 1450, 3413, 2714, 2350, 622, 1373, 2778, 1748, 1701, 2855, 2637, 1197, 1389, 2906,
    1876, 3913, 3730, 3366, 2646, 854, 1717, 2986, 2962, 2853, 1675, 2715, 1370, 2778, 1460, 3497,
    2898, 2714, 1334, 630, 1397, 2802, 1748, 1705, 1365, 685, 1213, 2490, 1396, 2921, 2898, 2709,
    1325, 2653, 1242, 2777, 1714, 3733, 3626, 3222, 2350, 2733, 1386, 3429, 3402, 3349, 1579, 3163,
    1338, 1717, 3506, 3428, 3369, 2645, 1197, 2413, 2794, 1768, 3793, 3492, 3402, 2666, 730, 1465,
    2930];

  function hijri(iso, offset) {
    var p = iso.split('-');
    var left = Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000) + (offset || 0) - 17785;
    for (var y = 0; y < MASKS.length && left >= 0; y++) {
      for (var m = 0; m < 12; m++) {
        var len = (MASKS[y] >> m) & 1 ? 30 : 29;
        if (left < len) return { year: 1440 + y, month: m + 1, day: left + 1 };
        left -= len;
      }
    }
    return null;
  }

  /**
   * Jours blancs (13, 14 et 15 du mois hégirien) à annoncer ce jour-là, ou null.
   * Annoncés deux jours avant, jusqu'au Maghrib du dernier. Pas pendant le Ramadan (jeûne obligatoire) ;
   * en Dhou al-hijja, le 13 est un jour de tachriq, où l'on ne jeûne pas : seulement les 14 et 15.
   * when : 'today', 'tomorrow' (dès le Maghrib pour le lendemain) ou 'soon'.
   */
  function whiteDays(iso, offset, afterMaghrib) {
    var h = hijri(iso, offset);
    if (!h || h.month === 9) return null;
    var first = h.month === 12 ? 14 : 13;
    var day = afterMaghrib ? h.day + 1 : h.day;
    if (h.day < first - 2 || day > 15) return null;
    return {
      from: addDays(iso, first - h.day), to: addDays(iso, 15 - h.day),
      when: day >= first ? (afterMaghrib ? 'tomorrow' : 'today') : h.day === first - 1 ? 'tomorrow' : 'soon',
    };
  }

  /**
   * Milieu de la nuit et début du dernier tiers, pour la nuit qui commence le soir du jour donné.
   * Même règle que l'app (PrayerBoard.tsx, nightTimes) : du Maghrib au Fajr suivant, dont la durée est comptée avec
   * le Fajr du jour (une minute d'écart au plus). L'heure affichée suit le changement d'heure s'il tombe cette nuit-là.
   */
  function nightTimes(day, zone) {
    if (minutes(day.adhan.maghrib) < 720) return null; // Soleil couché après minuit, près des pôles.
    var from = instant(day.iso, day.adhan.maghrib, zone);
    var length = (minutes(day.adhan.fajr) + 1440 - minutes(day.adhan.maghrib)) * MIN;
    if (length <= 0 || length >= 1440 * MIN) return null;
    var at = function (part) {
      var w = wall(Math.round((from + length * part) / MIN) * MIN, zone);
      return pad2(w.h) + ':' + pad2(w.m);
    };
    return { middle: at(1 / 2), lastThird: at(2 / 3) };
  }

  /** Ramadan ce jour-là, ou bientôt (15 jours avant, comme la carte de l'app) : { year, day, days } ou { year, inDays, start }. */
  function ramadan(iso, offset) {
    var h = hijri(iso, offset);
    if (!h) return null;
    if (h.month === 9) {
      var days = h.day;
      while (hijri(addDays(iso, days - h.day + 1), offset).month === 9) days++;
      return { year: h.year, day: h.day, days: days };
    }
    for (var i = 1; i <= 15; i++) {
      var next = hijri(addDays(iso, i), offset);
      if (next && next.month === 9) return { year: next.year, inDays: i, start: addDays(iso, i) };
    }
    return null;
  }

  /**
   * Heures du jeûne à montrer maintenant, ou null hors Ramadan (règles de l'app, ramadan.ts et tarawih.ts) :
   * imsak = Fajr moins `before` minutes, iftar = adhan du Maghrib. Dès le Maghrib, celles du lendemain.
   * tarawih : le soir qui précède chaque jour de jeûne ; heure publiée, ou '' pour « après l'Isha ».
   */
  function fasting(data, now, zone, offset, before) {
    var iso = wall(now, zone).iso;
    var period = ramadan(iso, offset);
    if (!period) return null;
    var tomorrow = addDays(iso, 1);
    var next = ramadan(tomorrow, offset);
    var fastTomorrow = !!(next && next.day);
    var today = dayTimes(data, iso, zone);
    var sunset = instant(iso, today.adhan.maghrib, zone);
    var after = now >= sunset;
    var r = { period: period, tomorrow: after, imsak: null, iftar: null, tarawih: null, next: null, sunset: period.day ? sunset : null };
    if (after ? fastTomorrow : period.day) {
      var day = after ? dayTimes(data, tomorrow, zone) : today;
      r.imsak = plus(day.adhan.fajr, -before);
      r.iftar = day.adhan.maghrib;
      var imsakAt = instant(day.iso, day.adhan.fajr, zone) - before * MIN;
      r.next = now < imsakAt ? { kind: 'imsak', at: imsakAt } : { kind: 'iftar', at: instant(day.iso, r.iftar, zone) };
    } else if (period.day) r.iftar = today.adhan.maghrib; // Soir du dernier jour.
    if (fastTomorrow) {
      var t = data.tarawih && data.tarawih.year === next.year && data.tarawih.time;
      r.tarawih = t || '';
      if (t) r.tarawihAt = instant(minutes(t) < 180 ? tomorrow : iso, t, zone);
    }
    r.night = after ? (fastTomorrow ? next.day : 0) : period.day || 0;
    return r;
  }

  return {
    ramadan: ramadan, fasting: fasting, nightTimes: nightTimes, whiteDays: whiteDays, KEYS: KEYS, zoneOf: zoneOf, wall: wall, instant: instant, addDays: addDays, weekday: weekday,
    dayTimes: dayTimes, status: status, hijri: hijri, hhmm: hhmm, pad2: pad2,
  };
});
