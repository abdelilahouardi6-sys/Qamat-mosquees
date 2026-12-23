/*
 * Décor de l'écran télé : le vrai ciel au-dessus de la mosquée, et sa façade à cinq arches.
 * Le soleil est placé à sa hauteur réelle : il passe par chaque prière à l'heure de l'adhan.
 * Dessiné une fois par minute (canvas + SVG), sans animation : léger pour une télé. ES5.
 */
window.QamatSky = (function () {
  'use strict';
  var RAD = Math.PI / 180;

  /** Hauteur du soleil en degrés (formules simplifiées de l'Astronomical Almanac, à 0,1° près). */
  function sunAltitude(ms, lat, lon) {
    var n = ms / 86400000 + 2440587.5 - 2451545;
    var g = (357.528 + 0.9856003 * n) * RAD;
    var q = 280.46 + 0.9856474 * n;
    var l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
    var e = 23.439 * RAD;
    var dec = Math.asin(Math.sin(e) * Math.sin(l));
    var ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l));
    var ha = (280.46062 + 360.98564737 * n + lon) * RAD - ra;
    return Math.asin(Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(ha)) / RAD;
  }

  /** Âge de la lune, de 0 (nouvelle) à 1. */
  function moonAge(ms) {
    var a = ((ms - Date.UTC(2000, 0, 6, 18, 14)) / 86400000 / 29.530588853) % 1;
    return a < 0 ? a + 1 : a;
  }

  // Hauteur du soleil → couleurs du ciel (haut, milieu, horizon), des collines et du mur.
  var KEYS = [
    [-18, [4, 9, 26], [9, 20, 48], [20, 36, 74], [6, 13, 32], [20, 34, 62]],
    [-11, [7, 15, 40], [20, 36, 78], [58, 66, 112], [9, 17, 40], [26, 40, 72]],
    [-5, [17, 34, 80], [70, 66, 118], [196, 106, 92], [20, 26, 56], [58, 54, 82]],
    [0, [28, 62, 122], [120, 100, 136], [226, 128, 74], [44, 44, 74], [128, 90, 82]],
    [7, [25, 80, 146], [60, 116, 170], [190, 146, 116], [44, 72, 104], [176, 128, 86]],
    [15, [19, 78, 146], [38, 108, 172], [92, 148, 190], [36, 82, 118], [190, 146, 98]],
    [90, [16, 74, 144], [34, 106, 174], [88, 150, 196], [34, 84, 120], [198, 154, 104]],
  ];
  /*
   * Mélanges de couleurs. sky : premières lignes de KEYS (nuit et aube) remplacées ; wall : mur de nuit et de jour ;
   * band/star : frise ; arches : [haut, bas, contour] de chaque prière, dans l'ordre Fajr → Isha.
   */
  var one = function (a) { return [a, a, a, a, a]; };
  var THEMES = {
    bleu: { band: '#0B1B36', star: '#E9BE62', arches: one(['#050C1C', '#12264A', '#E9BE62']) },
    // Cinq prières, cinq couleurs : celle du ciel à l'heure de chacune.
    prieres: {
      sky: [
        [-18, [10, 12, 48], [40, 28, 92], [122, 54, 112], [24, 16, 56], [84, 62, 100]],
        [-11, [16, 24, 76], [72, 48, 122], [184, 84, 116], [30, 24, 70], [104, 74, 104]],
        [-5, [24, 44, 104], [112, 74, 138], [232, 118, 92], [36, 30, 76], [132, 88, 96]]
      ],
      band: '#1C1240', star: '#F2C566',
      arches: [['#1B1F6B', '#3E4BB0', '#A9B8FF'], ['#04405F', '#0A76A0', '#7FE0FF'], ['#6B3A00', '#A86410', '#FFD27A'], ['#6E1420', '#B83A34', '#FFB09A'], ['#33124F', '#6A2E93', '#E0B0FF']]
    },
    // Terre cuite et zellige vert, ciel violet.
    zellige: {
      sky: [
        [-18, [14, 10, 46], [52, 26, 90], [142, 56, 92], [32, 14, 52], [150, 78, 50]],
        [-11, [20, 20, 70], [84, 44, 116], [196, 86, 92], [40, 20, 62], [160, 84, 54]],
        [-5, [28, 42, 100], [118, 72, 130], [234, 120, 84], [48, 28, 70], [172, 92, 60]]
      ],
      band: '#0B4A41', star: '#F6D27A',
      arches: one(['#04302C', '#0C6256', '#F0C468'])
    },
    // Nuit turquoise, mur émeraude, arches prune et cuivre.
    emeraude: {
      sky: [
        [-18, [3, 20, 40], [6, 62, 82], [30, 128, 118], [4, 38, 50], [22, 88, 76]],
        [-11, [6, 34, 62], [18, 92, 108], [96, 152, 126], [6, 48, 60], [28, 98, 84]],
        [-5, [18, 58, 104], [70, 118, 134], [236, 160, 98], [16, 58, 72], [36, 108, 92]]
      ],
      day: [44, 128, 108], band: '#3A1230', star: '#F2A56B',
      arches: one(['#2A0C2A', '#642452', '#F2A56B'])
    }
  };
  var theme = THEMES.bleu, keys = KEYS;
  function setTheme(name) {
    theme = THEMES[name] || THEMES.bleu;
    keys = (theme.sky || KEYS.slice(0, 3)).concat(KEYS.slice(3).map(function (k) { return theme.day ? k.slice(0, 5).concat([theme.day]) : k; }));
  }
  function palette(alt) {
    var KEYS = keys;
    var i = 1;
    while (i < KEYS.length - 1 && alt > KEYS[i][0]) i++;
    var a = KEYS[i - 1], b = KEYS[i];
    var t = Math.max(0, Math.min(1, (alt - a[0]) / (b[0] - a[0])));
    return [1, 2, 3, 4, 5].map(function (k) {
      return a[k].map(function (v, j) { return Math.round(v + (b[k][j] - v) * t); });
    });
  }
  function rgb(c, k) {
    k = k || 1;
    return 'rgb(' + c.map(function (v) { return Math.max(0, Math.min(255, Math.round(v * k))); }).join(',') + ')';
  }

  // Étoiles toujours aux mêmes places.
  var STARS = [];
  (function () {
    var s = 7;
    function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    for (var i = 0; i < 260; i++) STARS.push([rnd(), Math.pow(rnd(), 1.4), 0.04 + 0.11 * Math.pow(rnd(), 4), 0.3 + 0.7 * rnd()]);
  })();

  /**
   * g = { W, H, u, horizon, top, rtl } en rem (u = pixels par rem).
   * axis = { from, to } : instants aux deux bords. Renvoie les fonctions de placement.
   */
  function geometry(g, axis, place) {
    var peak = 1;
    for (var t = axis.from; t <= axis.to; t += 600000) peak = Math.max(peak, sunAltitude(t, place.latitude, place.longitude));
    return {
      x: function (ms) {
        var v = (ms - axis.from) / (axis.to - axis.from) * g.W;
        return g.rtl ? g.W - v : v;
      },
      y: function (ms) {
        var a = sunAltitude(ms, place.latitude, place.longitude);
        var scale = (g.horizon - g.top) / peak;
        // Sous l'horizon, la courbe s'aplatit en douceur : la nuit tient dans peu de place.
        return a >= 0 ? g.horizon - a * scale : g.horizon + g.under * (1 - Math.exp(a * scale / g.under));
      },
    };
  }

  function drawSky(canvas, g, axis, place, now, marks) {
    var c = canvas.getContext('2d');
    var u = g.u, W = canvas.width / u, H = canvas.height / u, ox = (W - g.W) / 2, oy = (H - g.H) / 2;
    var alt = sunAltitude(now, place.latitude, place.longitude);
    var p = palette(alt);
    var geo = geometry(g, axis, place);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.scale(u, u);
    var sky = c.createLinearGradient(0, 0, 0, oy + g.horizon + g.under);
    sky.addColorStop(0, rgb(p[0]));
    sky.addColorStop(0.55, rgb(p[1]));
    sky.addColorStop(1, rgb(p[2]));
    c.fillStyle = sky;
    c.fillRect(0, 0, W, H);

    var night = Math.max(0, Math.min(1, (-alt - 4) / 9));
    if (night) {
      c.fillStyle = '#fff';
      STARS.forEach(function (s) {
        c.globalAlpha = night * s[3] * (1 - 0.6 * s[1]);
        c.beginPath();
        c.arc(s[0] * W, s[1] * (oy + g.horizon), s[2], 0, 7);
        c.fill();
      });
      c.globalAlpha = 1;
    }

    c.translate(ox, oy);
    var shown = now >= axis.from && now <= axis.to;
    var sx = geo.x(now), sy = geo.y(now);
    if (shown && alt > -14) {
      // Lueur du soleil, large et basse à l'aube et au couchant.
      var r = alt > 8 ? 20 : 34;
      var glow = c.createRadialGradient(sx, Math.min(sy, g.horizon), 0, sx, Math.min(sy, g.horizon), r);
      var k = alt > 0 ? 0.6 : 0.6 * (1 + alt / 14);
      glow.addColorStop(0, 'rgba(255,214,140,' + k + ')');
      glow.addColorStop(0.35, 'rgba(255,170,95,' + k * 0.4 + ')');
      glow.addColorStop(1, 'rgba(255,150,90,0)');
      c.fillStyle = glow;
      c.fillRect(sx - r, -oy, 2 * r, H);
    }

    // Chemin du soleil : plein pour ce qui est passé, pointillé pour ce qui vient.
    function path(from, to, dash, color, width) {
      if (to <= from) return;
      c.beginPath();
      for (var i = 0; i <= 160; i++) {
        var t = from + (to - from) * i / 160;
        if (i) c.lineTo(geo.x(t), geo.y(t)); else c.moveTo(geo.x(t), geo.y(t));
      }
      if (c.setLineDash) c.setLineDash(dash);
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
      if (c.setLineDash) c.setLineDash([]);
    }

    if (shown && sy < g.horizon + 1.4) {
      c.fillStyle = alt > 5 ? '#FFF3CF' : '#FFD08A';
      c.beginPath();
      c.arc(sx, sy, 1.7, 0, 7);
      c.fill();
    }

    // Collines : le soleil se couche derrière.
    c.fillStyle = rgb(p[3]);
    c.beginPath();
    c.moveTo(-ox, H);
    for (var hx = -ox; hx <= g.W + ox + 1; hx += 1) {
      c.lineTo(hx, g.horizon + 0.5 - 1.1 * Math.sin(hx / 9 + 1) - 0.6 * Math.sin(hx / 3.7) * Math.sin(hx / 17));
    }
    c.lineTo(g.W + ox, H);
    c.fill();

    var wide = (axis.to - axis.from) * ox / g.W; // fenêtre plus large que l'écran prévu : jusqu'aux bords
    path(axis.from - wide, axis.to + wide, [0.25, 0.75], 'rgba(255,255,255,.6)', 0.2);
    path(axis.from - wide, Math.min(now, axis.to + wide), [], 'rgba(255,226,160,.95)', 0.28);
    marks.forEach(function (m) {
      c.beginPath();
      c.arc(geo.x(m.at), geo.y(m.at), m.on ? 0.95 : m.small ? 0.5 : 0.7, 0, 7);
      c.fillStyle = m.on ? '#FFD978' : m.at <= now ? '#FFE9BC' : rgb(p[1]);
      c.fill();
      c.lineWidth = 0.24;
      c.strokeStyle = '#fff';
      c.stroke();
    });
    if (shown && sy >= g.horizon - 0.6) {
      // Sous l'horizon : un simple anneau, le soleil est caché.
      c.beginPath();
      c.arc(sx, sy, 0.75, 0, 7);
      c.fillStyle = '#FFB45E';
      c.fill();
    }
    return { geo: geo, wall: p[4], alt: alt };
  }

  /** La lune du soir, avec sa vraie phase. */
  function drawMoon(canvas, now, size) {
    canvas.width = canvas.height = size;
    var c = canvas.getContext('2d');
    var r = size * 0.42, m = size / 2, a = moonAge(now), k = Math.cos(2 * Math.PI * a);
    c.fillStyle = 'rgba(255,255,255,.16)';
    c.beginPath();
    c.arc(m, m, r, 0, 7);
    c.fill();
    c.fillStyle = '#FFF1CC';
    c.beginPath();
    var side = a < 0.5 ? 1 : -1; // croissante : éclairée à droite (hémisphère nord)
    for (var i = 0; i <= 60; i++) {
      var t = -Math.PI / 2 + Math.PI * i / 60;
      c.lineTo(m + side * r * Math.cos(t), m + r * Math.sin(t));
    }
    for (i = 60; i >= 0; i--) {
      t = -Math.PI / 2 + Math.PI * i / 60;
      c.lineTo(m + side * k * r * Math.cos(t), m + r * Math.sin(t));
    }
    c.fill();
  }

  /** Contour d'une arche en fer à cheval brisé, de bas en haut puis en bas. */
  function arch(cx, half, base, head) {
    var ys = head + half * 1.36, R = half * 1.12;
    return 'M' + (cx - half) + ' ' + base + 'V' + ys + 'A' + R + ' ' + R + ' 0 0 1 ' + cx + ' ' + head +
      'A' + R + ' ' + R + ' 0 0 1 ' + (cx + half) + ' ' + ys + 'V' + base;
  }

  /**
   * Façade. f = { W, H, half } ; on = arche allumée ; part = part du temps écoulée (0 à 1) ou null.
   * Que des nombres et des couleurs calculés ici : rien ne vient des données.
   */
  function facade(f, wall, on, part, past) {
    var s = '<svg viewBox="-60 0 ' + (f.W + 120) + ' ' + f.H + '" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg" style="width:' + (f.W + 120) + 'rem;height:' + f.H + 'rem">';
    var star = 'M2 .5L2.44 .94H3.06V1.56L3.5 2L3.06 2.44V3.06H2.44L2 3.5L1.56 3.06H.94V2.44L.5 2L.94 1.56V.94H1.56Z';
    s += '<defs><pattern id="z" width="4" height="4" patternUnits="userSpaceOnUse"><path d="' + star + '" fill="none" stroke="' + rgb(wall, 0.62) + '" stroke-width=".16"/>' +
      '<path d="M0 2H.5M3.5 2H4M2 0V.5M2 3.5V4" stroke="' + rgb(wall, 0.62) + '" stroke-width=".16"/></pattern>' +
      '<pattern id="b" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="translate(0 2.35) scale(.3)"><path d="' + star + '" fill="' + theme.star + '"/></pattern>' +
      '<linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + rgb(wall, 1.08) + '"/><stop offset="1" stop-color="' + rgb(wall, 0.72) + '"/></linearGradient>' +
      '<linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3C860"/><stop offset=".6" stop-color="#FFE7A3"/><stop offset="1" stop-color="#FFF4D2"/></linearGradient>' +
      theme.arches.map(function (a, i) { return '<linearGradient id="d' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a[0] + '"/><stop offset="1" stop-color="' + a[1] + '"/></linearGradient>'; }).join('') +
      '<radialGradient id="h"><stop offset="0" stop-color="#FFD978" stop-opacity=".75"/><stop offset="1" stop-color="#FFD978" stop-opacity="0"/></radialGradient></defs>';
    // Merlons en escalier
    var top = 1.9, m = ''; // la frise (pattern b) commence à top + 0,45
    for (var x = -60; x < f.W + 60; x += 2.5) m += 'M' + x + ' ' + (top + 0.1) + 'v-.7h.45v-.6h.4v-.6h.8v.6h.4v.6h.45v.7z';
    s += '<path d="' + m + '" fill="' + rgb(wall, 1.08) + '"/>';
    s += '<rect x="-60" y="' + top + '" width="' + (f.W + 120) + '" height="' + (f.H - top) + '" fill="url(#w)"/>';
    s += '<rect x="-60" y="' + top + '" width="' + (f.W + 120) + '" height="' + (f.H - top) + '" fill="url(#z)" opacity=".55"/>';
    s += '<rect x="-60" y="' + (top + 0.35) + '" width="' + (f.W + 120) + '" height="1.4" fill="' + theme.band + '"/><rect x="-60" y="' + (top + 0.45) + '" width="' + (f.W + 120) + '" height="1.2" fill="url(#b)"/>';
    f.centers.forEach(function (cx, i) {
      var p = arch(cx, f.half, f.base, f.head), lit = i === on;
      if (lit) s += '<ellipse cx="' + cx + '" cy="' + (f.head + 7) + '" rx="' + f.half * 1.75 + '" ry="13" fill="url(#h)"/>';
      s += '<path d="' + p + '" fill="none" stroke="' + rgb(wall, 0.45) + '" stroke-width="1.5"/>';
      s += '<path d="' + p + '" fill="url(#' + (lit ? 'l' : 'd' + i) + ')" stroke="' + (lit ? '#7A5414' : theme.arches[i][2]) + '" stroke-width="' + (lit ? 0.9 : 0.34) + '"' + (past[i] ? ' stroke-opacity=".5"' : '') + '/>';
      // Entre l'adhan et l'iqama, le contour de l'arche se remplit de lumière.
      if (lit && part !== null) s += '<path id="ring" d="' + p + '" fill="none" stroke="#fff" stroke-width=".9"/>';
    });
    return s + '</svg>';
  }

  return { setTheme: setTheme, sunAltitude: sunAltitude, moonAge: moonAge, drawSky: drawSky, drawMoon: drawMoon, facade: facade, arch: arch };
})();
