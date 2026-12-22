/* adhan 4.4.6, licence MIT, https://github.com/batoulapps/adhan-js. Version ES5 pour les anciennes télés. */
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
!function (t, e) { "object" == typeof exports && "undefined" != typeof module ? e(exports) : "function" == typeof define && define.amd ? define(["exports"], e) : e((t = "undefined" != typeof globalThis ? globalThis : t || self).adhan = {}); }(this, function (t) {
    "use strict";
    function e(t, e, n) { return (e = function (t) { var e = function (t, e) { if ("object" != typeof t || !t)
        return t; var n = t[Symbol.toPrimitive]; if (void 0 !== n) {
        var r = n.call(t, e);
        if ("object" != typeof r)
            return r;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    } return ("string" === e ? String : Number)(t); }(t, "string"); return "symbol" == typeof e ? e : e + ""; }(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t; }
    function n(t, e) { var n = Object.keys(t); if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(t);
        e && (r = r.filter(function (e) { return Object.getOwnPropertyDescriptor(t, e).enumerable; })), n.push.apply(n, r);
    } return n; }
    function r(t) { for (var r = 1; r < arguments.length; r++) {
        var i = null != arguments[r] ? arguments[r] : {};
        r % 2 ? n(Object(i), !0).forEach(function (n) { e(t, n, i[n]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(i)) : n(Object(i)).forEach(function (e) { Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(i, e)); });
    } return t; }
    var i = { Shafi: "shafi", Hanafi: "hanafi" };
    var a = { MiddleOfTheNight: "middleofthenight", SeventhOfTheNight: "seventhofthenight", TwilightAngle: "twilightangle", recommended: function (t) { return t.latitude > 48 ? a.SeventhOfTheNight : a.MiddleOfTheNight; } };
    var s = /** @class */ (function () {
        function s(t, e) {
            this.latitude = t, this.longitude = e;
        }
        return s;
    }());
    var o = { Nearest: "nearest", Up: "up", None: "none" };
    function h(t, e) { var n = t.getFullYear(), r = t.getMonth(), i = t.getDate() + e, a = t.getHours(), s = t.getMinutes(), o = t.getSeconds(); return new Date(n, r, i, a, s, o); }
    function u(t, e) { return l(t, 60 * e); }
    function l(t, e) { return new Date(t.getTime() + 1e3 * e); }
    function c(t) { var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.Nearest; var n = t.getUTCSeconds(); var r = n >= 30 ? 60 - n : -1 * n; return e === o.Up ? r = 60 - n : e === o.None && (r = 0), l(t, r); }
    function d(t) { return t % 4 == 0 && (t % 100 != 0 || t % 400 == 0); }
    function g(t) { var e = 0; var n = [31, d(t.getFullYear()) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; for (var r_1 = 0; r_1 < t.getMonth(); r_1++)
        e += n[r_1]; return e += t.getDate(), e; }
    function m(t) { return t instanceof Date && !isNaN(t.valueOf()); }
    function f(t) { return t * Math.PI / 180; }
    function M(t) { return 180 * t / Math.PI; }
    function p(t, e) { return t - e * Math.floor(t / e); }
    function b(t) { return p(t, 360); }
    var w = { General: "general", Ahmer: "ahmer", Abyad: "abyad" }, A = { meanSolarLongitude: function (t) { var e = t; return b(280.4664567 + 36000.76983 * e + 3032e-7 * Math.pow(e, 2)); }, meanLunarLongitude: function (t) { return b(218.3165 + 481267.8813 * t); }, ascendingLunarNodeLongitude: function (t) { var e = t; return b(125.04452 - 1934.136261 * e + .0020708 * Math.pow(e, 2) + Math.pow(e, 3) / 45e4); }, meanSolarAnomaly: function (t) { var e = t; return b(357.52911 + 35999.05029 * e - 1537e-7 * Math.pow(e, 2)); }, solarEquationOfTheCenter: function (t, e) { var n = t, r = f(e); return (1.914602 - .004817 * n - 14e-6 * Math.pow(n, 2)) * Math.sin(r) + (.019993 - 101e-6 * n) * Math.sin(2 * r) + 289e-6 * Math.sin(3 * r); }, apparentSolarLongitude: function (t, e) { var n = t, r = 125.04 - 1934.136 * n; return b(e + A.solarEquationOfTheCenter(n, A.meanSolarAnomaly(n)) - .00569 - .00478 * Math.sin(f(r))); }, meanObliquityOfTheEcliptic: function (t) { var e = t; return 23.439291 - .013004167 * e - 1.639e-7 * Math.pow(e, 2) + 5.036e-7 * Math.pow(e, 3); }, apparentObliquityOfTheEcliptic: function (t, e) { var n = 125.04 - 1934.136 * t; return e + .00256 * Math.cos(f(n)); }, meanSiderealTime: function (t) { var e = t; return b(280.46061837 + 360.98564736629 * (36525 * e + 2451545 - 2451545) + 387933e-9 * Math.pow(e, 2) - Math.pow(e, 3) / 3871e4); }, nutationInLongitude: function (t, e, n, r) { var i = e, a = n, s = r; return -17.2 / 3600 * Math.sin(f(s)) - 1.32 / 3600 * Math.sin(2 * f(i)) - .23 / 3600 * Math.sin(2 * f(a)) + .21 / 3600 * Math.sin(2 * f(s)); }, nutationInObliquity: function (t, e, n, r) { var i = e, a = n, s = r; return 9.2 / 3600 * Math.cos(f(s)) + .57 / 3600 * Math.cos(2 * f(i)) + .1 / 3600 * Math.cos(2 * f(a)) - .09 / 3600 * Math.cos(2 * f(s)); }, altitudeOfCelestialBody: function (t, e, n) { var r = t, i = e, a = n, s = Math.sin(f(r)) * Math.sin(f(i)), o = Math.cos(f(r)) * Math.cos(f(i)) * Math.cos(f(a)); return M(Math.asin(s + o)); }, approximateTransit: function (t, e, n) { var r = t, i = p((n + -1 * r - e) / 360, 1), a = p((12 - r / 15) / 24, 1); return i - a > .5 ? i - 1 : a - i > .5 ? i + 1 : i; }, correctedTransit: function (t, e, n, r, i, a) { var s = t, o = r, h = i, u = a, l = -1 * e, c = b(n + 360.985647 * s), d = b(A.interpolateAngles(o, h, u, s)); var g; return 24 * (s + ((g = c - l - d) >= -180 && g <= 180 ? g : g - 360 * Math.round(g / 360)) / -360); }, correctedHourAngle: function (t, e, n, r, i, a, s, o, h, u, l) { var c = t, d = e, g = i, m = a, p = s, w = o, j = h, T = u, S = l, v = -1 * n.longitude, y = Math.sin(f(d)) - Math.sin(f(n.latitude)) * Math.sin(f(j)), D = Math.cos(f(n.latitude)) * Math.cos(f(j)), O = M(Math.acos(y / D)), N = r ? c + O / 360 : c - O / 360, P = b(g + 360.985647 * N), C = b(A.interpolateAngles(m, p, w, N)), L = A.interpolate(j, T, S, N), F = P - v - C; return 24 * (N + (A.altitudeOfCelestialBody(n.latitude, L, F) - d) / (360 * Math.cos(f(L)) * Math.cos(f(n.latitude)) * Math.sin(f(F)))); }, interpolate: function (t, e, n, r) { var i = t - e, a = n - t; return t + r / 2 * (i + a + r * (a - i)); }, interpolateAngles: function (t, e, n, r) { var i = b(t - e), a = b(n - t); return t + r / 2 * (i + a + r * (a - i)); }, julianDay: function (t, e, n) { var r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0; var i = Math.trunc, a = i(e > 2 ? t : t - 1), s = i(e > 2 ? e : e + 12), o = n + r / 24, h = i(a / 100), u = i(2 - h + i(h / 4)); return i(365.25 * (a + 4716)) + i(30.6001 * (s + 1)) + o + u - 1524.5; }, julianCentury: function (t) { return (t - 2451545) / 36525; }, seasonAdjustedMorningTwilight: function (t, e, n, r) { var i = 75 + 28.65 / 55 * Math.abs(t), a = 75 + 19.44 / 55 * Math.abs(t), s = 75 + 32.74 / 55 * Math.abs(t), o = 75 + 48.1 / 55 * Math.abs(t), h = function () { var r = A.daysSinceSolstice(e, n, t); return r < 91 ? i + (a - i) / 91 * r : r < 137 ? a + (s - a) / 46 * (r - 91) : r < 183 ? s + (o - s) / 46 * (r - 137) : r < 229 ? o + (s - o) / 46 * (r - 183) : r < 275 ? s + (a - s) / 46 * (r - 229) : a + (i - a) / 91 * (r - 275); }(); return l(r, Math.round(-60 * h)); }, seasonAdjustedEveningTwilight: function (t, e, n, r, i) { var a, s, o, h; i === w.Ahmer ? (a = 62 + 17.4 / 55 * Math.abs(t), s = 62 - 7.16 / 55 * Math.abs(t), o = 62 + 5.12 / 55 * Math.abs(t), h = 62 + 19.44 / 55 * Math.abs(t)) : i === w.Abyad ? (a = 75 + 25.6 / 55 * Math.abs(t), s = 75 + 7.16 / 55 * Math.abs(t), o = 75 + 36.84 / 55 * Math.abs(t), h = 75 + 1.488 * Math.abs(t)) : (a = 75 + 25.6 / 55 * Math.abs(t), s = 75 + 2.05 / 55 * Math.abs(t), o = 75 - 9.21 / 55 * Math.abs(t), h = 75 + 6.14 / 55 * Math.abs(t)); var u = function () { var r = A.daysSinceSolstice(e, n, t); return r < 91 ? a + (s - a) / 91 * r : r < 137 ? s + (o - s) / 46 * (r - 91) : r < 183 ? o + (h - o) / 46 * (r - 137) : r < 229 ? h + (o - h) / 46 * (r - 183) : r < 275 ? o + (s - o) / 46 * (r - 229) : s + (a - s) / 91 * (r - 275); }(); return l(r, Math.round(60 * u)); }, daysSinceSolstice: function (t, e, n) { var r; var i = d(e) ? 173 : 172, a = d(e) ? 366 : 365; return n >= 0 ? (r = t + 10, r >= a && (r -= a)) : (r = t - i, r < 0 && (r += a)), r; } };
    var j = /** @class */ (function () {
        function j(t) {
            var e = A.julianCentury(t), n = A.meanSolarLongitude(e), r = A.meanLunarLongitude(e), i = A.ascendingLunarNodeLongitude(e), a = f(A.apparentSolarLongitude(e, n)), s = A.meanSiderealTime(e), o = A.nutationInLongitude(e, n, r, i), h = A.nutationInObliquity(e, n, r, i), u = A.meanObliquityOfTheEcliptic(e), l = f(A.apparentObliquityOfTheEcliptic(e, u));
            this.declination = M(Math.asin(Math.sin(l) * Math.sin(a))), this.rightAscension = b(M(Math.atan2(Math.cos(l) * Math.sin(a), Math.cos(a)))), this.apparentSiderealTime = s + 3600 * o * Math.cos(f(u + h)) / 3600;
        }
        return j;
    }());
    var T = /** @class */ (function () {
        function T(t, e) {
            var n = A.julianDay(t.getFullYear(), t.getMonth() + 1, t.getDate(), 0);
            this.observer = e, this.solar = new j(n), this.prevSolar = new j(n - 1), this.nextSolar = new j(n + 1);
            var r = A.approximateTransit(e.longitude, this.solar.apparentSiderealTime, this.solar.rightAscension), i = -50 / 60;
            this.approxTransit = r, this.transit = A.correctedTransit(r, e.longitude, this.solar.apparentSiderealTime, this.solar.rightAscension, this.prevSolar.rightAscension, this.nextSolar.rightAscension), this.sunrise = A.correctedHourAngle(r, i, e, !1, this.solar.apparentSiderealTime, this.solar.rightAscension, this.prevSolar.rightAscension, this.nextSolar.rightAscension, this.solar.declination, this.prevSolar.declination, this.nextSolar.declination), this.sunset = A.correctedHourAngle(r, i, e, !0, this.solar.apparentSiderealTime, this.solar.rightAscension, this.prevSolar.rightAscension, this.nextSolar.rightAscension, this.solar.declination, this.prevSolar.declination, this.nextSolar.declination);
        }
        T.prototype.hourAngle = function (t, e) { return A.correctedHourAngle(this.approxTransit, t, this.observer, e, this.solar.apparentSiderealTime, this.solar.rightAscension, this.prevSolar.rightAscension, this.nextSolar.rightAscension, this.solar.declination, this.prevSolar.declination, this.nextSolar.declination); };
        T.prototype.afternoon = function (t) { var e = Math.abs(this.observer.latitude - this.solar.declination), n = t + Math.tan(f(e)), r = M(Math.atan(1 / n)); return this.hourAngle(r, !0); };
        return T;
    }());
    var S = { AqrabBalad: "AqrabBalad", AqrabYaum: "AqrabYaum", Unresolved: "Unresolved" }, v = function (t) { return !isNaN(t.sunrise) && !isNaN(t.sunset); }, y = function (t, e) { var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1; if (n > Math.ceil(182.5))
        return null; var i = new Date(e.getTime()); i.setDate(i.getDate() + r * n); var a = h(i, 1), s = new T(i, t), o = new T(a, t); return v(s) && v(o) ? { date: e, tomorrow: a, coordinates: t, solarTime: s, tomorrowSolarTime: o } : y(t, e, n + (r > 0 ? 0 : 1), -r); }, D = function (t, e, n) { var i = new T(e, r(r({}, t), {}, { latitude: n })), a = h(e, 1), o = new T(a, r(r({}, t), {}, { latitude: n })); return v(i) && v(o) ? { date: e, tomorrow: a, coordinates: new s(n, t.longitude), solarTime: i, tomorrowSolarTime: o } : Math.abs(n) >= 65 ? D(t, e, n - .5 * Math.sign(n)) : null; };
    var O = /** @class */ (function () {
        function O(t) {
            var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, h = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
            e(this, "madhab", i.Shafi), e(this, "highLatitudeRule", a.MiddleOfTheNight), e(this, "adjustments", { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }), e(this, "methodAdjustments", { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }), e(this, "polarCircleResolution", S.Unresolved), e(this, "rounding", o.Nearest), e(this, "shafaq", w.General), this.method = t, this.fajrAngle = n, this.ishaAngle = r, this.ishaInterval = s, this.maghribAngle = h, null === this.method && (this.method = "Other");
        }
        O.prototype.nightPortions = function () { switch (this.highLatitudeRule) {
            case a.MiddleOfTheNight: return { fajr: .5, isha: .5 };
            case a.SeventhOfTheNight: return { fajr: 1 / 7, isha: 1 / 7 };
            case a.TwilightAngle: return { fajr: this.fajrAngle / 60, isha: this.ishaAngle / 60 };
            default: throw "Invalid high latitude rule found when attempting to compute night portions: ".concat(this.highLatitudeRule);
        } };
        return O;
    }());
    var N = { MuslimWorldLeague: function () { var t = new O("MuslimWorldLeague", 18, 17); return t.methodAdjustments.dhuhr = 1, t; }, Egyptian: function () { var t = new O("Egyptian", 19.5, 17.5); return t.methodAdjustments.dhuhr = 1, t; }, Karachi: function () { var t = new O("Karachi", 18, 18); return t.methodAdjustments.dhuhr = 1, t; }, UmmAlQura: function () { return new O("UmmAlQura", 18.5, 0, 90); }, Dubai: function () { var t = new O("Dubai", 18.2, 18.2); return t.methodAdjustments = r(r({}, t.methodAdjustments), {}, { sunrise: -3, dhuhr: 3, asr: 3, maghrib: 3 }), t; }, MoonsightingCommittee: function () { var t = new O("MoonsightingCommittee", 18, 18); return t.methodAdjustments = r(r({}, t.methodAdjustments), {}, { dhuhr: 5, maghrib: 3 }), t; }, NorthAmerica: function () { var t = new O("NorthAmerica", 15, 15); return t.methodAdjustments.dhuhr = 1, t; }, Kuwait: function () { return new O("Kuwait", 18, 17.5); }, Qatar: function () { return new O("Qatar", 18, 0, 90); }, Singapore: function () { var t = new O("Singapore", 20, 18); return t.methodAdjustments.dhuhr = 1, t.rounding = o.Up, t; }, Tehran: function () { return new O("Tehran", 17.7, 14, 0, 4.5); }, Turkey: function () { var t = new O("Turkey", 18, 17); return t.methodAdjustments = r(r({}, t.methodAdjustments), {}, { sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7 }), t; }, Other: function () { return new O("Other", 0, 0); } }, P = { Fajr: "fajr", Sunrise: "sunrise", Dhuhr: "dhuhr", Asr: "asr", Maghrib: "maghrib", Isha: "isha", None: "none" };
    var C = /** @class */ (function () {
        function C(t) {
            return this.hours = Math.floor(t), this.minutes = Math.floor(60 * (t - this.hours)), this.seconds = Math.floor(60 * (t - (this.hours + this.minutes / 60)) * 60), this;
        }
        C.prototype.utcDate = function (t, e, n) { return new Date(Date.UTC(t, e, n, this.hours, this.minutes, this.seconds)); };
        return C;
    }());
    var L = /** @class */ (function () {
        function L(t, e, n) {
            var _a, _b, _c;
            this.coordinates = t, this.date = e, this.calculationParameters = n;
            var r, a, s, o, d, f, M, p, b = new T(e, t);
            s = new C(b.transit).utcDate(e.getFullYear(), e.getMonth(), e.getDate()), a = new C(b.sunrise).utcDate(e.getFullYear(), e.getMonth(), e.getDate()), d = new C(b.sunset).utcDate(e.getFullYear(), e.getMonth(), e.getDate());
            var w = h(e, 1);
            var j = new T(w, t);
            var v = n.polarCircleResolution;
            if ((!m(a) || !m(d) || isNaN(j.sunrise)) && v !== S.Unresolved) {
                var n_1 = (function (t, e, n) { var r = { date: e, tomorrow: h(e, 1), coordinates: n, solarTime: new T(e, n), tomorrowSolarTime: new T(h(e, 1), n) }; switch (t) {
                    case S.AqrabYaum: return y(n, e) || r;
                    case S.AqrabBalad: {
                        var t_1 = n.latitude;
                        return D(n, e, t_1 - .5 * Math.sign(t_1)) || r;
                    }
                    default: return r;
                } })(v, e, t);
                b = n_1.solarTime, j = n_1.tomorrowSolarTime;
                var r_2 = [e.getFullYear(), e.getMonth(), e.getDate()];
                s = (_a = new C(b.transit)).utcDate.apply(_a, __spreadArray([], __read(r_2), false)), a = (_b = new C(b.sunrise)).utcDate.apply(_b, __spreadArray([], __read(r_2), false)), d = (_c = new C(b.sunset)).utcDate.apply(_c, __spreadArray([], __read(r_2), false));
            }
            o = new C(b.afternoon(function (t) { switch (t) {
                case i.Shafi: return 1;
                case i.Hanafi: return 2;
                default: throw "Invalid Madhab";
            } }(n.madhab))).utcDate(e.getFullYear(), e.getMonth(), e.getDate());
            var O = new C(j.sunrise).utcDate(w.getFullYear(), w.getMonth(), w.getDate()), N = (Number(O) - Number(d)) / 1e3;
            r = new C(b.hourAngle(-1 * n.fajrAngle, !1)).utcDate(e.getFullYear(), e.getMonth(), e.getDate()), "MoonsightingCommittee" === n.method && t.latitude >= 55 && (p = N / 7, r = l(a, -p));
            var P = function () { if ("MoonsightingCommittee" === n.method)
                return A.seasonAdjustedMorningTwilight(t.latitude, g(e), e.getFullYear(), a); {
                var t_2 = n.nightPortions().fajr;
                return p = t_2 * N, l(a, -p);
            } }();
            if ((isNaN(r.getTime()) || P > r) && (r = P), n.ishaInterval > 0)
                M = u(d, n.ishaInterval);
            else {
                M = new C(b.hourAngle(-1 * n.ishaAngle, !0)).utcDate(e.getFullYear(), e.getMonth(), e.getDate()), "MoonsightingCommittee" === n.method && t.latitude >= 55 && (p = N / 7, M = l(d, p));
                var r_3 = function () { if ("MoonsightingCommittee" === n.method)
                    return A.seasonAdjustedEveningTwilight(t.latitude, g(e), e.getFullYear(), d, n.shafaq); {
                    var t_3 = n.nightPortions().isha;
                    return p = t_3 * N, l(d, p);
                } }();
                (isNaN(M.getTime()) || r_3 < M) && (M = r_3);
            }
            if (f = d, n.maghribAngle) {
                var t_4 = new C(b.hourAngle(-1 * n.maghribAngle, !0)).utcDate(e.getFullYear(), e.getMonth(), e.getDate());
                d < t_4 && M > t_4 && (f = t_4);
            }
            var L = (n.adjustments.fajr || 0) + (n.methodAdjustments.fajr || 0), F = (n.adjustments.sunrise || 0) + (n.methodAdjustments.sunrise || 0), q = (n.adjustments.dhuhr || 0) + (n.methodAdjustments.dhuhr || 0), Y = (n.adjustments.asr || 0) + (n.methodAdjustments.asr || 0), x = (n.adjustments.maghrib || 0) + (n.methodAdjustments.maghrib || 0), I = (n.adjustments.isha || 0) + (n.methodAdjustments.isha || 0);
            this.fajr = c(u(r, L), n.rounding), this.sunrise = c(u(a, F), n.rounding), this.dhuhr = c(u(s, q), n.rounding), this.asr = c(u(o, Y), n.rounding), this.sunset = c(d, n.rounding), this.maghrib = c(u(f, x), n.rounding), this.isha = c(u(M, I), n.rounding);
        }
        L.prototype.timeForPrayer = function (t) { return t === P.Fajr ? this.fajr : t === P.Sunrise ? this.sunrise : t === P.Dhuhr ? this.dhuhr : t === P.Asr ? this.asr : t === P.Maghrib ? this.maghrib : t === P.Isha ? this.isha : null; };
        L.prototype.currentPrayer = function () { var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Date; return t >= this.isha ? P.Isha : t >= this.maghrib ? P.Maghrib : t >= this.asr ? P.Asr : t >= this.dhuhr ? P.Dhuhr : t >= this.sunrise ? P.Sunrise : t >= this.fajr ? P.Fajr : P.None; };
        L.prototype.nextPrayer = function () { var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Date; return t >= this.isha ? P.None : t >= this.maghrib ? P.Isha : t >= this.asr ? P.Maghrib : t >= this.dhuhr ? P.Asr : t >= this.sunrise ? P.Dhuhr : t >= this.fajr ? P.Sunrise : P.Fajr; };
        return L;
    }());
    t.CalculationMethod = N, t.CalculationParameters = O, t.Coordinates = s, t.HighLatitudeRule = a, t.Madhab = i, t.PolarCircleResolution = S, t.Prayer = P, t.PrayerTimes = L, t.Qibla = function (t) { var e = new s(21.4225241, 39.8261818), n = Math.sin(f(e.longitude) - f(t.longitude)), r = Math.cos(f(t.latitude)) * Math.tan(f(e.latitude)), i = Math.sin(f(t.latitude)) * Math.cos(f(e.longitude) - f(t.longitude)); return b(M(Math.atan2(n, r - i))); }, t.Rounding = o, t.Shafaq = w, t.SunnahTimes = /** @class */ (function () {
        function SunnahTimes(t) {
            var e = h(t.date, 1), n = (new L(t.coordinates, e, t.calculationParameters).fajr.getTime() - t.maghrib.getTime()) / 1e3;
            this.middleOfTheNight = c(l(t.maghrib, n / 2)), this.lastThirdOfTheNight = c(l(t.maghrib, n * (2 / 3)));
        }
        return SunnahTimes;
    }());
});
//# sourceMappingURL=adhan.umd.min.js.map
