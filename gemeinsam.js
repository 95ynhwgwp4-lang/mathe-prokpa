/* Mathe-Lernkartei 2CD – gemeinsame Teile für App (index.html) und Lehrer-Übersicht (lehrer.html).
   Version 4. WH-Code, Live-Code, Kennwort, Prüfcode, Sicherung, Datum, Prüfung der Einstellungen. */
(function (G) {
  'use strict';
  var APP_VERSION = 4;
  var SALZ = 'M2CD-26|';
  var START = Date.UTC(2026, 0, 1);
  var ALPH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // 31 Zeichen, ohne 0 O 1 I L

  function tagNr(d) { d = d || new Date(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - START) / 864e5); }
  function tagDatum(n) { var d = new Date(START + n * 864e5); return d.getUTCFullYear() + '-' + zz(d.getUTCMonth() + 1) + '-' + zz(d.getUTCDate()); }
  function tagLesbar(n) { var d = new Date(START + n * 864e5); return d.getUTCDate() + '.' + (d.getUTCMonth() + 1) + '.' + d.getUTCFullYear(); }
  function zz(n) { return (n < 10 ? '0' : '') + n; }
  function wocheKey(d) {
    d = d || new Date(); var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), tag = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - tag); var j = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return t.getUTCFullYear() + '-W' + zz(Math.ceil(((t - j) / 864e5 + 1) / 7));
  }
  function pruefcode(t) {
    var h = 0x811c9dc5, s = SALZ + t;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return ('0000' + h.toString(36)).slice(-5);
  }

  /* ---------- WH-Code ----------
     Inhalt: Tag (seit 1.1.2026), Nachhol ja/nein, Modus (0 = zufällig aus Kapiteln, 1 = 4 bestimmte Begriffe),
     dazu Kapitel (Bits) oder 4 Begriffe (Nummer in VOKABELN). 9 Zeichen + 1 Prüfzeichen, Form XXXXX-XXXXX. */
  function pruefzeichen(s) { var z = 7; for (var i = 0; i < s.length; i++) z = (z * 3 + ALPH.indexOf(s[i]) * (i + 1)) % 31; return ALPH[z]; }
  function whCodeBauen(o) {
    var payload = 0, i;
    if (o.modus === 1) { for (i = 0; i < 4; i++) payload = payload * 128 + (o.nummern[i] & 127); }
    else { o.kapitel.forEach(function (k) { var j = G.KAPITEL.map(function (x) { return x.k; }).indexOf(k); if (j >= 0) payload |= (1 << j); }); }
    var v = ((payload * 2 + (o.modus ? 1 : 0)) * 2 + (o.nachhol ? 1 : 0)) * 2048 + (o.tag & 2047);
    var s = '';
    for (i = 8; i >= 0; i--) { s = ALPH[(v % 31 + 7 * i + 11) % 31] + s; v = Math.floor(v / 31); } // je Stelle verschoben, damit Codes nicht mit AAAA beginnen
    s += pruefzeichen(s);
    return s.slice(0, 5) + '-' + s.slice(5);
  }
  function whCodeLesen(text) {
    var s = String(text || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (s.length !== 10) return { fehler: 'Der Code hat 10 Zeichen, zum Beispiel ABCDE-FGHJK.' };
    for (var i = 0; i < 10; i++) if (ALPH.indexOf(s[i]) < 0) return { fehler: 'Im Code kommen 0, O, 1, I und L nie vor. Schau noch einmal genau hin.' };
    if (pruefzeichen(s.slice(0, 9)) !== s[9]) return { fehler: 'Der Code ist falsch abgetippt. Schau noch einmal genau hin.' };
    var v = 0; for (i = 0; i < 9; i++) v = v * 31 + ((ALPH.indexOf(s[i]) - 7 * i - 11) % 31 + 62) % 31;
    var tag = v % 2048; v = Math.floor(v / 2048);
    var nachhol = v % 2 === 1; v = Math.floor(v / 2);
    var modus = v % 2; v = Math.floor(v / 2);
    var r = { code: s.slice(0, 5) + '-' + s.slice(5), tag: tag, nachhol: nachhol, modus: modus, ids: [], kapitel: [] };
    if (modus === 1) {
      var n = []; for (i = 0; i < 4; i++) { n.unshift(v % 128); v = Math.floor(v / 128); }
      r.ids = n.map(function (x) { return G.VOKABELN[x] ? G.VOKABELN[x].id : null; });
      if (r.ids.some(function (x) { return !x; })) return { fehler: 'Dieser Code passt nicht zu den Begriffen in der App. Bitte die App neu laden.' };
    } else {
      G.KAPITEL.forEach(function (k, j) { if (v & (1 << j)) r.kapitel.push(k.k); });
      if (!r.kapitel.length) return { fehler: 'Der Code ist falsch abgetippt. Schau noch einmal genau hin.' };
    }
    r.basis = tag + '-' + modus + '-' + (modus ? r.ids.join(',') : r.kapitel.join(''));
    return r;
  }
  function whGueltig(r, heute) {
    heute = heute == null ? tagNr() : heute;
    if (!r.nachhol) return r.tag === heute ? '' : (r.tag < heute ? 'Dieser Code war nur am ' + tagLesbar(r.tag) + ' gültig. Frag nach einem Nachhol-Code.' : 'Dieser Code gilt erst am ' + tagLesbar(r.tag) + '.');
    if (heute < r.tag) return 'Dieser Code gilt erst ab ' + tagLesbar(r.tag) + '.';
    if (heute - r.tag > 7) return 'Dieser Nachhol-Code ist abgelaufen (älter als 7 Tage).';
    return '';
  }

  /* ---------- Live-Code ----------
     Inhalt: Tag, Startminute (0–1439), Dauer in Minuten (1–15), Kapitel (Bits). Eigene Verschiebung und eigenes
     Prüfzeichen, damit ein Live-Code nicht als Wiederholungs-Code durchgeht (und umgekehrt). */
  function pruefzeichenLive(s) { var z = 19; for (var i = 0; i < s.length; i++) z = (z * 5 + ALPH.indexOf(s[i]) * (i + 2)) % 31; return ALPH[z]; }
  function liveCodeBauen(o) {
    var bits = 0, i;
    o.kapitel.forEach(function (k) { var j = G.KAPITEL.map(function (x) { return x.k; }).indexOf(k); if (j >= 0) bits |= (1 << j); });
    var v = ((bits * 16 + (o.minuten & 15)) * 1440 + (o.startMin % 1440)) * 2048 + (o.tag & 2047), s = '';
    for (i = 8; i >= 0; i--) { s = ALPH[(v % 31 + 5 * i + 17) % 31] + s; v = Math.floor(v / 31); }
    s += pruefzeichenLive(s);
    return s.slice(0, 5) + '-' + s.slice(5);
  }
  function liveCodeLesen(text) {
    var s = String(text || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (s.length !== 10) return { fehler: 'Der Code hat 10 Zeichen, zum Beispiel ABCDE-FGHJK.' };
    for (var i = 0; i < 10; i++) if (ALPH.indexOf(s[i]) < 0) return { fehler: 'Im Code kommen 0, O, 1, I und L nie vor. Schau noch einmal genau hin.' };
    if (pruefzeichenLive(s.slice(0, 9)) !== s[9]) {
      if (pruefzeichen(s.slice(0, 9)) === s[9]) return { fehler: 'Das ist ein Code für die Wiederholung. Geh zur Übersicht und tippe auf „Wiederholung“.' };
      return { fehler: 'Der Code ist falsch abgetippt. Schau noch einmal genau hin.' };
    }
    var v = 0; for (i = 0; i < 9; i++) v = v * 31 + ((ALPH.indexOf(s[i]) - 5 * i - 17) % 31 + 62) % 31;
    var tag = v % 2048; v = Math.floor(v / 2048);
    var startMin = v % 1440; v = Math.floor(v / 1440);
    var minuten = v % 16; v = Math.floor(v / 16);
    var r = { code: s.slice(0, 5) + '-' + s.slice(5), tag: tag, startMin: startMin, minuten: minuten, kapitel: [] };
    G.KAPITEL.forEach(function (k, j) { if (v & (1 << j)) r.kapitel.push(k.k); });
    if (!r.kapitel.length || !minuten) return { fehler: 'Der Code ist falsch abgetippt. Schau noch einmal genau hin.' };
    return r;
  }
  function uhrzeit(min) { return zz(Math.floor(min / 60) % 24) + ':' + zz(min % 60); }
  /* Startzeitpunkt (Millisekunden) eines Live-Codes nach der Uhr dieses Geräts */
  function liveStart(r) { var d = new Date(START + r.tag * 864e5); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), Math.floor(r.startMin / 60), r.startMin % 60).getTime(); }

  /* ---------- Kennwort der Lehrer-Übersicht (nur eine Hürde, kein echter Schutz) ---------- */
  function kennwortHash(k) { k = String(k || '').trim(); if (!k) return ''; var h = k; for (var i = 0; i < 500; i++) h = pruefcode('KW|' + i + '|' + h + '|' + k); return h; }

  /* ---------- Sicherung ----------
     MLK1.<Sterne-Antworten-Richtig-Lerntage-LetzterTag-E-L-F>.<Abzeichen>.<ID-Fach-Stufe-Nächster-Richtig-Falsch_...>.<Prüfzeichen> */
  var b36 = function (n) { return Math.max(0, Math.round(n || 0)).toString(36); };
  function sicherungCode(S) {
    var kopf = [S.sterne, S.antworten, S.richtig, S.lerntage, S.letzterTag, S.stufen.E, S.stufen.L, S.stufen.F].map(b36).join('-');
    var karten = Object.keys(S.karten).map(function (id) { var k = S.karten[id]; return [id, k.f, k.s || 0, b36(k.n), b36(k.r), b36(k.w)].join('-'); }).join('_');
    var t = 'MLK1.' + kopf + '.' + (S.abz || []).join('+') + '.' + karten;
    return t + '.' + pruefcode(t).slice(0, 3);
  }
  function sicherungLesen(code) {
    var t = String(code || '').replace(/\s+/g, '').trim(), m = t.match(/MLK1\.[0-9a-z\-]+\.[A-Za-z0-9_+]*\.[A-Za-z0-9\-_]*\.[0-9a-z]{3}/);
    if (!m) return { fehler: 'Das ist kein Sicherungscode. Er beginnt mit MLK1.' };
    t = m[0]; var teile = t.split('.');
    if (pruefcode(teile.slice(0, 4).join('.')).slice(0, 3) !== teile[4]) return { fehler: 'Der Sicherungscode ist unvollständig oder verändert. Bitte ganz kopieren.' };
    var k = teile[1].split('-').map(function (x) { return parseInt(x, 36) || 0; });
    var S = { sterne: k[0], antworten: k[1], richtig: k[2], lerntage: k[3], letzterTag: k[4], stufen: { E: k[5], L: k[6], F: k[7] },
      abz: teile[2] ? teile[2].split('+') : [], karten: {} };
    if (teile[3]) teile[3].split('_').forEach(function (e) {
      var p = e.split('-'); if (p.length < 6) return;
      S.karten[p[0]] = { f: +p[1], s: +p[2], n: parseInt(p[3], 36), r: parseInt(p[4], 36), w: parseInt(p[5], 36) };
    });
    return S;
  }

  /* ---------- Einstellungen prüfen ---------- */
  var STANDARD = { titel: 'MatheWortschatz', klasse: '2CD', formularLink: '', freigeschaltet: 'TS', kartenProRunde: 10, neueProTag: 10,
    klassenziel: 2000, klassenzielBelohnung: '', klassenstand: null, klassenstandDatum: '', whZeitanzeige: true, liveMinuten: 7, abgabetag: '25',
    lehrerKennwort: '', version: APP_VERSION };
  function einstellungen() {
    var E = G.EINSTELLUNGEN, out = {}, k;
    for (k in STANDARD) out[k] = STANDARD[k];
    if (E && typeof E === 'object') for (k in E) out[k] = E[k];
    return out;
  }
  function einstellungsProbleme() {
    var P = [], E = G.EINSTELLUNGEN;
    if (!G.VOKABELN || !G.VOKABELN.length) P.push('Die Datei vokabeln.js fehlt oder ist kaputt. Es gibt keine Begriffe.');
    if (!E || typeof E !== 'object') { P.push('Die Datei einstellungen.js fehlt oder ist kaputt (zum Beispiel ein fehlendes Komma). Abgeben geht so nicht.'); return P; }
    var L = String(E.formularLink || '');
    if (!L) P.push('Im Feld „Forms-Link“ steht nichts. Abgeben geht so nicht.');
    else {
      if (!/^https:\/\//.test(L)) P.push('Der Forms-Link beginnt nicht mit https://.');
      if (L.indexOf('XXX') < 0) P.push('Im Forms-Link fehlt XXX. Dort setzt die App das Ergebnis ein.');
      if (!/forms\.(office|cloud\.microsoft|microsoft)/.test(L)) P.push('Der Forms-Link sieht nicht nach Microsoft Forms aus.');
    }
    var fr = String(E.freigeschaltet || ''), bek = (G.KAPITEL || []).map(function (x) { return x.k; });
    if (!fr) P.push('Es ist kein Kapitel freigeschaltet.');
    fr.split('').forEach(function (b) {
      if (bek.indexOf(b) < 0) P.push('Kapitel „' + b + '“ ist freigeschaltet, gibt es aber nicht.');
      else if (!(G.VOKABELN || []).some(function (v) { return v.kap === b; })) P.push('Kapitel „' + b + '“ hat keine Begriffe.');
    });
    [['kartenProRunde', 'Karten pro Runde'], ['neueProTag', 'Neue Karten pro Tag']].forEach(function (f) { if (E[f[0]] != null && !(E[f[0]] >= 1 && E[f[0]] <= 50)) P.push('„' + f[1] + '“ muss zwischen 1 und 50 liegen.'); });
    if (E.liveMinuten != null && !(E.liveMinuten >= 1 && E.liveMinuten <= 15)) P.push('Die Dauer der Live-Runde muss zwischen 1 und 15 Minuten liegen.');
    if (E.abgabetag != null && !/^[0-6]{1,7}$/.test(String(E.abgabetag))) P.push('Bitte mindestens einen Abgabetag auswählen.');
    if (E.version != null && E.version !== APP_VERSION) P.push('einstellungen.js gehört zu einer anderen App-Version (' + E.version + ' statt ' + APP_VERSION + ').');
    return P;
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sauber(s) { return String(s || '').replace(/[|~\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function mische(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  G.MLK = { APP_VERSION: APP_VERSION, tagNr: tagNr, tagDatum: tagDatum, tagLesbar: tagLesbar, wocheKey: wocheKey, pruefcode: pruefcode,
    whCodeBauen: whCodeBauen, whCodeLesen: whCodeLesen, whGueltig: whGueltig, liveCodeBauen: liveCodeBauen, liveCodeLesen: liveCodeLesen, liveStart: liveStart, uhrzeit: uhrzeit, kennwortHash: kennwortHash, sicherungCode: sicherungCode, sicherungLesen: sicherungLesen,
    einstellungen: einstellungen, einstellungsProbleme: einstellungsProbleme, esc: esc, sauber: sauber, mische: mische };
})(window);
