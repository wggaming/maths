/* Maths en jeu : les ateliers du CP au CM2 (programme de l'école primaire).
   Chaque atelier fabrique ses questions au hasard (gen). 3 parties gratuites par appareil (moteur.js).
   Les dessins (dizaines, fractions, horloge, pièces, droite graduée) sont en SVG, faits ici. */
(function () {
  'use strict';
  /* La synthèse vocale lit « 1 900 » comme deux nombres : on retire l'espace des milliers avant de parler (commun.js reste inchangé). */
  if (window.WG && window.WG.dire && !window.WG.dire.milliers) { var dire0 = window.WG.dire, sansEsp = function (x) { return typeof x === 'string' ? x.replace(/(\d)[\u00a0\u202f ](?=\d{3}(?!\d))/g, '$1') : x; }; window.WG.dire = function (t, l, v) { return dire0.call(this, Array.isArray(t) ? t.map(function (m) { return Array.isArray(m) ? [sansEsp(m[0]), m[1]] : sansEsp(m); }) : sansEsp(t), l, v); }; window.WG.dire.milliers = true; }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var nb = function (x) { return String(x).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  /* Lecture à voix haute : « 1 h 30 » → « une heure 30 », « 45 min » → « 45 minutes ». */
  var ditH = function (s) { return String(s).replace(/(\d+) h(?: (\d+))?( min)?/g, function (_, h, m, mn) { return (+h === 1 ? 'une heure' : h + ' heures') + (m ? (mn ? ' et ' + (+m) + (+m > 1 ? ' minutes' : ' minute') : ' ' + (+m)) : ''); }).replace(/(\d+) min\b/g, function (_, m) { return m + (+m > 1 ? ' minutes' : ' minute'); }); };
  /* Lecture d'une fraction : 3/4 → « 3 quarts », 1/2 → « un demi ». */
  var ditFr = function (n, d) { n = +n; d = +d; var N = { 2: ['demi', 'demis'], 3: ['tiers', 'tiers'], 4: ['quart', 'quarts'], 5: ['cinquième'], 6: ['sixième'], 7: ['septième'], 8: ['huitième'], 9: ['neuvième'], 10: ['dixième'], 100: ['centième'], 1000: ['millième'] }[d]; if (!N) return n + ' sur ' + d; return (n === 1 ? 'un' : n) + ' ' + (n > 1 ? (N[1] || N[0] + 's') : N[0]); };
  /* Noms dits à voix haute pour les emojis des choix. */
  var NOM_EMO = { '🔴': 'le rond rouge', '🔵': 'le rond bleu', '🟡': 'le rond jaune', '🟢': 'le rond vert', '🐱': 'le chat', '🐶': 'le chien', '🐰': 'le lapin', '🐻': 'l\'ours', '⭐': 'l\'étoile', '🌙': 'la lune', '☀️': 'le soleil', '☁️': 'le nuage', '🍎': 'la pomme', '🍌': 'la banane', '🍐': 'la poire', '🍇': 'le raisin', '🔺': 'le triangle rouge', '🟦': 'le carré bleu', '⚪': 'le rond blanc', '🟩': 'le carré vert', '🌸': 'la fleur', '🐟': 'le poisson', '🎈': 'le ballon', '🍪': 'le biscuit', '⚽': 'le ballon de foot', '🎁': 'le cadeau' };
  var dec = function (x, k) { return nb(Number(x.toFixed(k === undefined ? 3 : k)).toString()); };
  var fr = function (n, d) { return '<span class="fr"><span>' + n + '</span><span>' + d + '</span></span>'; };
  var svg = function (w, h, c) { return '<svg class="sch" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" role="img">' + c + '</svg>'; };

  /* ---------- nouveaux jeux CP et CM1 (programmes BO n° 41 du 31 octobre 2024 au CP ; cycle 3 en vigueur en CM1 depuis la rentrée 2025 : probabilités et algèbre) ---------- */
  var MOTIFS = [['🔴', '🔵', '🟡', '🟢'], ['🐱', '🐶', '🐰', '🐻'], ['⭐', '🌙', '☀️', '☁️'], ['🍎', '🍌', '🍐', '🍇'], ['🔺', '🟦', '⚪', '🟩']];
  var ORDS = ['premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième'];
  var OBJ_D = ['🍎', '⭐', '🎈', '🌸', '🐟', '🍪', '⚽', '🎁'];
  var DIRS = [[1, 0, '→', 'à droite'], [-1, 0, '←', 'à gauche'], [0, -1, '↑', 'vers le haut'], [0, 1, '↓', 'vers le bas']];
  function quadrillage(sx, sy, pos) {
    var u = 52, c = '';
    for (var i = 0; i <= 5; i++) c += '<line x1="' + (4 + i * u) + '" y1="4" x2="' + (4 + i * u) + '" y2="' + (4 + 5 * u) + '" class="t"/><line x1="4" y1="' + (4 + i * u) + '" x2="' + (4 + 5 * u) + '" y2="' + (4 + i * u) + '" class="t"/>';
    c += '<text x="' + (4 + sx * u + u / 2) + '" y="' + (4 + sy * u + u / 2 + 12) + '" text-anchor="middle" style="font-size:34px">🤖</text>';
    pos.forEach(function (p) { c += '<text x="' + (4 + p[0] * u + u / 2) + '" y="' + (4 + p[1] * u + u / 2 + 11) + '" text-anchor="middle" style="font-size:30px">' + p[2] + '</text>'; });
    return svg(268, 268, c);
  }
  var RUBANS = [['#ef476f', 'rouge'], ['#4d96ff', 'bleu'], ['#06d6a0', 'vert'], ['#ffc300', 'jaune']];
  var COUL = [['🔴', 'rouge'], ['🔵', 'bleue'], ['🟢', 'verte'], ['🟡', 'jaune']];
  var PROBA = ['impossible', 'peu probable', 'une chance sur deux', 'probable', 'certain'];
  var DE = [['On lance un dé à 6 faces. Obtenir 7, c\'est…', 'impossible', 'Un dé à 6 faces va de 1 à 6 : le 7 ne peut pas sortir.'], ['On lance un dé à 6 faces. Obtenir un nombre entre 1 et 6, c\'est…', 'certain', 'Toutes les faces vont de 1 à 6 : ça arrive à coup sûr.'], ['On lance un dé à 6 faces. Obtenir un nombre pair, c\'est…', 'une chance sur deux', '3 faces paires (2, 4, 6) sur 6 faces : une chance sur deux.'], ['On lance un dé à 6 faces. Obtenir 6, c\'est…', 'peu probable', 'Une seule face sur 6.'], ['On lance un dé à 6 faces. Obtenir plus que 1, c\'est…', 'probable', '5 faces sur 6 conviennent (2, 3, 4, 5, 6).'], ['On lance une pièce. Obtenir pile, c\'est…', 'une chance sur deux', 'Pile ou face : deux issues qui ont autant de chances.'], ['On lance un dé à 6 faces. Obtenir 0, c\'est…', 'impossible', 'Il n\'y a pas de 0 sur un dé.']];
  function sac(l) { return '<div style="font-size:30px;line-height:1.3;letter-spacing:3px;max-width:300px;margin:auto;padding:8px 10px;border:3px solid #a0522d;border-radius:18px 18px 40px 40px">' + l.join('') + '</div>'; }

  /* ---------- 08/12/2026 (Matthieu : « rendre les jeux assez visuels, avec des schémas ou des animations ») ---------- */
  /* Corrections animées : après une erreur, l'enfant VOIT le calcul se faire (on compte, on complète la boîte de 10, on distribue, on barre). */
  (function () {
    if (typeof document === 'undefined' || document.getElementById('an-css')) return;
    var st = document.createElement('style'); st.id = 'an-css';
    st.textContent = '.an{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:4px 8px;margin:10px auto 6px;font-size:clamp(24px,6.5vw,32px);line-height:1.15}'
      + '.an .rg{width:100%;height:0}'
      + '.an .it{display:inline-block;position:relative;opacity:0;animation:an-pop .35s ease-out forwards}'
      + '.an .it.vu{opacity:1;animation:none}'
      + '.an .it i{position:absolute;right:-6px;top:-8px;font-style:normal;font-size:12px;font-weight:700;background:#3b82f6;color:#fff;border-radius:9px;padding:0 5px;line-height:17px;font-family:system-ui,sans-serif}'
      + '.an .it.out{opacity:1;animation:an-out .5s ease-in forwards}'
      + '.an .it.out::after{content:"";position:absolute;left:-2px;right:-2px;top:50%;border-top:4px solid #e0457b;transform:rotate(-30deg);opacity:0;animation:an-pop .3s ease-out forwards;animation-delay:inherit}'
      + '.an .bx{display:inline-flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:4px;min-width:3.2em;max-width:6.6em;min-height:1.6em;padding:6px 5px;font-size:.88em;border:3px solid #3b82f6;border-radius:16px;background:rgba(59,130,246,.08)}'
      + '.an .bx.b2{border-color:#f59e0b;background:rgba(245,158,11,.1)}'
      + '.an .dix{display:grid;grid-template-columns:repeat(5,1.45em);gap:3px;padding:5px;border:3px solid #334155;border-radius:10px}'
      + '.an .dix>span{height:1.4em;display:flex;align-items:center;justify-content:center;border:2px dashed #cbd5e1;border-radius:8px}'
      + '.an .col{display:inline-flex;flex-direction:column;align-items:center;gap:3px}'
      + '.an .col b{font-size:14px;font-family:system-ui,sans-serif;color:#334155;opacity:0;animation:an-pop .3s ease-out forwards;animation-delay:inherit}'
      + '.an .b10,.an .c1{display:inline-block}.an .b10{width:16px;height:150px;border-radius:3px;background:repeating-linear-gradient(#4d96ff 0 13px,#fff 13px 15px);border:1px solid #2563eb}'
      + '.an .c1{width:16px;height:16px;border-radius:3px;background:#ff8c42;border:1px solid #c2410c}'
      + '.an .it.mq{border:2px dashed #f59e0b;border-radius:50%;background:rgba(253,230,138,.5);padding:0 2px}'
      + '.an .eg{width:100%;text-align:center;font-size:18px;font-weight:700;font-family:system-ui,sans-serif;opacity:0;animation:an-pop .4s ease-out forwards}'
      + '.an .ln{display:flex;align-items:center;justify-content:center;gap:6px;width:100%}'
      + '.an .ln>b,.an .lb{font:700 14px system-ui,sans-serif;color:#334155;min-width:2em;opacity:0;animation:an-pop .3s ease-out forwards}'
      + '.an .p100{display:inline-block;width:32px;height:32px;border:1px solid #2563eb;background-color:#4d96ff;background-image:linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px);background-size:3.2px 3.2px}'
      + '.an .b10.pt{width:6px;height:32px;background:repeating-linear-gradient(#4d96ff 0 2.4px,#fff 2.4px 3.2px)}.an .c1.pt{width:9px;height:9px}'
      + '.an .bil,.an .pc{display:inline-flex;align-items:center;justify-content:center;font:700 13px system-ui,sans-serif}'
      + '.an .bil{padding:5px 7px;border-radius:5px;background:#bbf7d0;border:2px solid #16a34a;color:#14532d}'
      + '.an .pc{width:30px;height:30px;border-radius:50%;background:#fde68a;border:2px solid #ca8a04;color:#713f12}'
      + '.an .cl{display:flex;width:100%;max-width:300px;height:40px;border:2px solid #334155;border-radius:6px;overflow:hidden;background:#fff}'
      + '.an .cl>span{flex:1;position:relative;border-right:2px solid #334155;display:flex;align-items:center;justify-content:center;font:700 13px system-ui,sans-serif;color:#334155}'
      + '.an .cl>span:last-child{border-right:0}.an .cl>span>b{position:relative}'
      + '.an .cl .it{position:absolute;left:0;top:0;right:0;bottom:0;background:#ffd166}'
      + '.an .sq{display:inline-block;width:14px;height:14px;margin-right:1px;background:#a7f3d0;border:1px solid #059669}'
      + '@keyframes an-pop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}'
      + '@keyframes an-out{to{opacity:.3}}'
      + '@media (prefers-reduced-motion:reduce){.an .it,.an .col b,.an .eg{animation:none;opacity:1}.an .it.out{opacity:.3}}';
    document.head.appendChild(st);
  })();
  var AN_pas = function (n) { return Math.min(0.3, 3.2 / Math.max(n, 1)); };
  var AN_it = function (e, t, badge, cls) { return '<span class="it' + (cls ? ' ' + cls : '') + '" style="animation-delay:' + t.toFixed(2) + 's">' + e + (badge != null ? '<i>' + badge + '</i>' : '') + '</span>'; };
  var AN_fin = function (txt, t) { return '<span class="eg" style="animation-delay:' + t.toFixed(2) + 's">' + txt + '</span>'; };
  var AN = function (c) { return '<span class="an" aria-hidden="true">' + c + '</span>'; };
  /* compter un à un, rangés par 5 */
  function anCompter(e, n) { var p = AN_pas(n), c = ''; for (var i = 0; i < n; i++) c += (i && i % 5 === 0 ? '<span class="rg"></span>' : '') + AN_it(e, i * p, i + 1); return AN(c + AN_fin('Il y en a ' + n + '.', n * p + .2)); }
  /* la boîte de 10 : a déjà là, on complète en comptant */
  function anDix(e, a) { var p = .35, c = ''; for (var i = 0; i < 10; i++) c += '<span>' + (i < a ? AN_it(e, 0, null, 'vu') : AN_it('🟠', (i - a) * p, i - a + 1)) + '</span>'; return AN('<span class="dix">' + c + '</span>' + AN_fin(a + ' + ' + (10 - a) + ' = 10', (10 - a) * p + .2)); }
  /* le double : un paquet, le même paquet, on compte tout */
  function anDouble(e, n) { var p = AN_pas(2 * n), A = '', B = ''; for (var i = 0; i < n; i++) { A += AN_it(e, i * p, i + 1); B += AN_it(e, (n + i) * p, n + i + 1); } return AN('<span class="bx">' + A + '</span><span class="bx b2">' + B + '</span>' + AN_fin(n + ' + ' + n + ' = ' + 2 * n, 2 * n * p + .2)); }
  /* la moitié : on distribue un à un, chacun son tour */
  function anMoitie(e, n) { var p = AN_pas(2 * n), A = '', B = ''; for (var i = 0; i < 2 * n; i++) { var x = AN_it(e, i * p, Math.floor(i / 2) + 1); if (i % 2) B += x; else A += x; } return AN('<span class="bx">' + A + '</span><span class="bx b2">' + B + '</span>' + AN_fin('Chaque part : ' + n, 2 * n * p + .2)); }
  /* dizaines : 10, 20, 30… puis 31, 32… */
  function anDizaines(n) { var d = Math.floor(n / 10), u = n % 10, p = .45, c = '', t = 0;
    for (var i = 0; i < d; i++, t += p) c += '<span class="col" style="animation-delay:' + t.toFixed(2) + 's"><span class="it" style="animation-delay:' + t.toFixed(2) + 's"><span class="b10"></span></span><b>' + (i + 1) * 10 + '</b></span>';
    for (var k = 0; k < u; k++, t += p) c += '<span class="col" style="animation-delay:' + t.toFixed(2) + 's"><span class="it" style="animation-delay:' + t.toFixed(2) + 's"><span class="c1"></span></span><b>' + (d * 10 + k + 1) + '</b></span>';
    return AN(c + AN_fin(n, t + .2)); }
  /* petits problèmes CP : on voit ce qui arrive, part ou manque */
  function anProbleme(e, t, a, b, rep) { var p, c = '', i;
    if (t === 0) { p = AN_pas(b); for (i = 0; i < a; i++) c += AN_it(e, 0, null, 'vu'); c += '<span class="rg"></span>'; for (i = 0; i < b; i++) c += AN_it(e, .3 + i * p, a + i + 1, 'mq'); return AN(c + AN_fin(a + ' + ' + b + ' = ' + (a + b), .5 + b * p)); }
    if (t === 1) { p = AN_pas(b); for (i = 0; i < a; i++) c += (i && i % 5 === 0 ? '<span class="rg"></span>' : '') + (i < a - b ? AN_it(e, 0, null, 'vu') : AN_it(e, .3 + (i - a + b) * p, null, 'out')); return AN(c + AN_fin('Il en reste ' + (a - b) + '.', .6 + b * p)); }
    if (t === 2) { p = AN_pas(a + b); var A = '', B = ''; for (i = 0; i < a; i++) A += AN_it(e, i * p, i + 1); for (i = 0; i < b; i++) B += AN_it(e, (a + i) * p, a + i + 1); return AN('<span class="bx">' + A + '</span><span class="bx b2">' + B + '</span>' + AN_fin(a + ' + ' + b + ' = ' + (a + b), (a + b) * p + .2)); }
    p = AN_pas(rep); for (i = 0; i < b; i++) c += AN_it(e, 0, null, 'vu'); c += '<span class="rg"></span>'; for (i = 0; i < rep; i++) c += AN_it(e, .3 + i * p, i + 1, 'mq'); return AN(c + AN_fin(b + ' + ' + rep + ' = ' + (b + rep), .5 + rep * p)); }


  /* ---------- corrections animées CE1 → CM2 (08/12/2026, « fais aussi pour les plus grands ») ---------- */
  var AN_t = function (t) { return 'animation-delay:' + t.toFixed(2) + 's'; };
  var AN_lb = function (txt, t) { return '<b class="lb" style="' + AN_t(t) + '">' + txt + '</b>'; };
  /* centaines, dizaines, unités : plaques de 100, barres de 10, cubes, on compte 100, 200… */
  function anCdu(n) { var c = Math.floor(n / 100), d = Math.floor(n / 10) % 10, u = n % 10, p = .22, h = '', t = 0, v = 0;
    [[c, 100, 'p100'], [d, 10, 'b10 pt'], [u, 1, 'c1 pt']].forEach(function (x) { if (!x[0]) return; var r = '';
      for (var i = 0; i < x[0]; i++, t += p) r += '<span class="it" style="' + AN_t(t) + '"><span class="' + x[2] + '"></span></span>';
      v += x[0] * x[1]; h += '<span class="ln">' + r + '<b style="' + AN_t(t) + '">' + v + '</b></span>'; t += .3; });
    return AN(h + AN_fin(pl(c, 'centaine') + ', ' + pl(d, 'dizaine') + ', ' + pl(u, 'unité') + ' : ' + n, t)); }
  /* partager en k parts : on distribue un par un, chacun son tour */
  function anParts(e, n, k) { var p = AN_pas(n), B = []; for (var j = 0; j < k; j++) B.push('');
    for (var i = 0; i < n; i++) B[i % k] += AN_it(e, i * p, null);
    return AN(B.map(function (x, j) { return '<span class="col"><span class="bx' + (j % 2 ? ' b2' : '') + '">' + x + '</span>' + AN_lb(n / k, n * p) + '</span>'; }).join('') + AN_fin('Chacun en a ' + n / k + '.', n * p + .2)); }
  var AN_eur = function (v, t) { return AN_it('<span class="' + (v >= 5 ? 'bil' : 'pc') + '">' + v + ' €</span>', t, null); };
  /* argent : billets et pièces arrivent, on garde le total en tête */
  function anArgent(l) { var p = .5, h = '', s = 0;
    l.forEach(function (v, i) { s += v; h += '<span class="col">' + AN_eur(v, i * p) + AN_lb(s + ' €', i * p) + '</span>'; });
    return AN(h + AN_fin('En tout : ' + s + ' €', l.length * p + .2)); }
  /* rendre la monnaie : on part du prix et on complète jusqu'au billet */
  function anRendre(prix, b) { var p = .45, h = '', v = prix, t = .2, l = [];
    while (v < b) { var x = (v % 10 === 0 && b - v >= 10) ? 10 : 1; v += x; l.push([x, v]); }
    h += '<span class="col"><span class="bil" style="background:#e2e8f0;border-color:#64748b;color:#334155">' + prix + ' €</span><b class="lb" style="opacity:1;animation:none">prix</b></span>';
    l.forEach(function (x, i) { h += '<span class="col">' + AN_eur(x[0], t + i * p) + AN_lb(x[1] + ' €', t + i * p) + '</span>'; });
    return AN(h + AN_fin('On rend ' + (b - prix) + ' €', t + l.length * p + .2)); }
  /* des paquets tous pareils : les paquets arrivent, on compte de b en b */
  function anGroupes(e, a, b) { var p = .55, h = '';
    for (var i = 0; i < a; i++) h += '<span class="col"><span class="it" style="' + AN_t(i * p) + '"><span class="bx' + (i % 2 ? ' b2' : '') + '">' + new Array(b + 1).join(e) + '</span></span>' + AN_lb((i + 1) * b, i * p) + '</span>';
    return AN(h + AN_fin(a + ' × ' + b + ' = ' + a * b, a * p + .2)); }
  /* faire des paquets de t : chaque paquet se ferme, il reste r */
  function anPaquets(e, n, t) { var k = Math.floor(n / t), r = n % t, p = .5, h = '', i;
    for (i = 0; i < k; i++) h += '<span class="col"><span class="it" style="' + AN_t(i * p) + '"><span class="bx' + (i % 2 ? ' b2' : '') + '">' + new Array(t + 1).join(e) + '</span></span>' + AN_lb(i + 1, i * p) + '</span>';
    for (i = 0; i < r; i++) h += AN_it(e, k * p + .2 + i * .25, null, 'mq');
    return AN(h + AN_fin(k + ' paquet' + (k > 1 ? 's' : '') + (r ? ', reste ' + r : ', reste 0'), k * p + r * .25 + .4)); }
  /* division : on avance de d en d, puis le reste */
  function anSauts(d, q, r) { var p = AN_pas(q) + .1, h = '';
    for (var i = 0; i < q; i++) h += '<span class="col">' + AN_it('<span class="pc" style="background:#bfdbfe;border-color:#2563eb;color:#1e3a8a">' + d + '</span>', i * p, null) + AN_lb((i + 1) * d, i * p) + '</span>';
    if (r) h += '<span class="col">' + AN_it('<span class="pc">' + r + '</span>', q * p + .2, null, 'mq') + AN_lb('reste', q * p + .2) + '</span>';
    return AN(h + AN_fin((d * q + r) + ' = ' + d + ' × ' + q + ' + ' + r, q * p + .6)); }
  /* une bande partagée en d parts égales, on colorie n parts ; lab(i) écrit dans la part */
  function anBande(n, d, lab, fin) { var p = Math.min(.45, 3 / d), h = '';
    for (var i = 0; i < d; i++) h += '<span>' + (i < n ? AN_it('', .3 + i * p, null) : '') + '<b>' + (lab ? lab(i) : '') + '</b></span>';
    return AN('<span class="cl">' + h + '</span>' + AN_fin(fin, .5 + n * p)); }
  function anFrac(n, d) { return anBande(n, d, function (i) { return i < n ? i + 1 : ''; }, n + ' part' + (n > 1 ? 's' : '') + ' coloriée' + (n > 1 ? 's' : '') + ' sur ' + d + ' : ' + n + '/' + d); }
  /* fraction d'une quantité : q partagé en d, chaque part vaut k, on en prend n */
  function anFracDe(n, d, q, fin) { var k = q / d; return anBande(n, d, function () { return k; }, fin || (q + ' ÷ ' + d + ' = ' + k + ', puis ' + n + ' × ' + k + ' = ' + n * k)); }
  /* aire : les rangées de carreaux arrivent l'une après l'autre */
  function anRangees(L, l) { var p = Math.min(.5, 3.5 / l), h = '';
    for (var i = 0; i < l; i++) h += '<span class="ln"><span class="it" style="' + AN_t(i * p) + '">' + new Array(L + 1).join('<span class="sq"></span>') + '</span><b style="' + AN_t(i * p) + '">' + (i + 1) * L + '</b></span>';
    return AN(h + AN_fin(l + ' × ' + L + ' = ' + l * L, l * p + .2)); }
  /* périmètre : on fait le tour, côté après côté */
  function anTour(L, l) { var p = .6, h = '', s = 0;
    [L, l, L, l].forEach(function (x, i) { s += x; h += '<span class="col">' + AN_it('<span class="bil" style="background:#e0e7ff;border-color:#4f46e5;color:#312e81">' + ['➡️', '⬇️', '⬅️', '⬆️'][i] + ' ' + x + '</span>', i * p, null) + AN_lb(s + ' cm', i * p) + '</span>'; });
    return AN(h + AN_fin('Le tour : ' + s + ' cm', 4 * p + .2)); }

  /* ---------- dessins ---------- */
  function dizaines(n) {
    var d = Math.floor(n / 10), u = n % 10, c = '', x = 6, s = 14;
    for (var i = 0; i < d; i++) { for (var j = 0; j < 10; j++) c += '<rect x="' + x + '" y="' + (6 + j * s) + '" width="' + (s - 2) + '" height="' + (s - 2) + '" rx="2" fill="#4d96ff"/>'; c += '<rect x="' + (x - 2) + '" y="4" width="' + (s + 2) + '" height="' + (10 * s + 2) + '" rx="4" fill="none" stroke="#23264a" stroke-width="1.5"/>'; x += s + 10; }
    x += 6;
    for (var k = 0; k < u; k++) c += '<rect x="' + (x + (k % 2) * s) + '" y="' + (6 + (9 - Math.floor(k / 2)) * s) + '" width="' + (s - 2) + '" height="' + (s - 2) + '" rx="2" fill="#ff8c42"/>';
    return svg(Math.max(x + 2 * s + 6, 60), 152, c);
  }
  function barre(n, d) {
    var w = 300, c = '';
    for (var i = 0; i < d; i++) c += '<rect x="' + (4 + i * w / d) + '" y="6" width="' + (w / d) + '" height="56" class="f' + (i < n ? ' on' : '') + '"/>';
    return svg(308, 68, c);
  }
  function disque(n, d) {
    var c = '', r = 70, cx = 76, cy = 76;
    if (d === 1) return svg(152, 152, '<circle cx="76" cy="76" r="70" class="f' + (n ? ' on' : '') + '"/>');
    for (var i = 0; i < d; i++) {
      var a0 = -Math.PI / 2 + i * 2 * Math.PI / d, a1 = a0 + 2 * Math.PI / d;
      c += '<path d="M' + cx + ' ' + cy + 'L' + (cx + r * Math.cos(a0)).toFixed(1) + ' ' + (cy + r * Math.sin(a0)).toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + (d === 2 ? 1 : 0) + ' 1 ' + (cx + r * Math.cos(a1)).toFixed(1) + ' ' + (cy + r * Math.sin(a1)).toFixed(1) + 'Z" class="f' + (i < n ? ' on' : '') + '"/>';
    }
    return svg(152, 152, c);
  }
  function horloge(h, m) {
    var c = '<circle cx="80" cy="80" r="74" class="f" stroke-width="4"/>';
    for (var i = 1; i <= 12; i++) { var a = i * Math.PI / 6 - Math.PI / 2; c += '<text x="' + (80 + 56 * Math.cos(a)).toFixed(1) + '" y="' + (86 + 56 * Math.sin(a)).toFixed(1) + '" text-anchor="middle" style="font-size:17px">' + i + '</text>'; }
    for (var k = 0; k < 60; k++) { var b = k * Math.PI / 30, l = k % 5 ? 4 : 8; c += '<line x1="' + (80 + 72 * Math.cos(b)).toFixed(1) + '" y1="' + (80 + 72 * Math.sin(b)).toFixed(1) + '" x2="' + (80 + (72 - l) * Math.cos(b)).toFixed(1) + '" y2="' + (80 + (72 - l) * Math.sin(b)).toFixed(1) + '" class="t" stroke-width="' + (k % 5 ? 1 : 2) + '"/>'; }
    var ah = ((h % 12) + m / 60) * Math.PI / 6 - Math.PI / 2, am = m * Math.PI / 30 - Math.PI / 2;
    c += '<line x1="80" y1="80" x2="' + (80 + 38 * Math.cos(ah)).toFixed(1) + '" y2="' + (80 + 38 * Math.sin(ah)).toFixed(1) + '" stroke="#ef476f" stroke-width="7" stroke-linecap="round"/>';
    c += '<line x1="80" y1="80" x2="' + (80 + 60 * Math.cos(am)).toFixed(1) + '" y2="' + (80 + 60 * Math.sin(am)).toFixed(1) + '" stroke="#4d96ff" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="80" r="5" fill="#23264a"/>';
    return svg(160, 160, c);
  }
  function argent(l) {
    var c = '', x = 6, y = 8, H = 0;
    l.forEach(function (v) {
      if (v >= 5) { if (x + 92 > 330) { x = 6; y += H + 8; H = 0; } c += '<rect x="' + x + '" y="' + y + '" width="88" height="48" rx="6" fill="' + (v === 5 ? '#b9c3cf' : v === 10 ? '#f4a3a3' : '#8fb8ec') + '" stroke="#23264a" stroke-width="1.5"/><text x="' + (x + 44) + '" y="' + (y + 31) + '" text-anchor="middle" style="font-size:20px;fill:#23264a">' + v + ' €</text>'; x += 96; H = Math.max(H, 48); }
      else { var r = v === 2 ? 26 : v === 1 ? 23 : 20; if (x + 2 * r + 4 > 330) { x = 6; y += H + 8; H = 0; } c += '<circle cx="' + (x + r) + '" cy="' + (y + r) + '" r="' + r + '" fill="' + (v >= 1 ? '#e6c35c' : '#d98b4a') + '" stroke="#8a6d1f" stroke-width="' + (v >= 1 ? 5 : 2) + '"/><text x="' + (x + r) + '" y="' + (y + r + 6) + '" text-anchor="middle" style="font-size:' + (v >= 1 ? 17 : 13) + 'px;fill:#23264a">' + (v >= 1 ? v + ' €' : Math.round(v * 100) + ' c') + '</text>'; x += 2 * r + 8; H = Math.max(H, 2 * r); }
    });
    return svg(336, y + H + 8, c);
  }
  function droite(a, pas, k) {
    var c = '<line x1="14" y1="40" x2="326" y2="40" class="t"/>';
    for (var i = 0; i <= 10; i++) { var x = 20 + i * 30; c += '<line x1="' + x + '" y1="' + (i % 10 ? 32 : 24) + '" x2="' + x + '" y2="' + (i % 10 ? 48 : 56) + '" class="t"/>'; }
    c += '<text x="20" y="76" text-anchor="middle">' + nb(a) + '</text><text x="320" y="76" text-anchor="middle">' + dec(a + 10 * pas) + '</text>';
    c += '<path d="M' + (20 + k * 30) + ' 30 l-8 -14 h16z" fill="#ef476f"/><text x="' + (20 + k * 30) + '" y="12" text-anchor="middle" style="fill:#ef476f">?</text>';
    return svg(340, 84, c);
  }
  function rectangle(L, l, grille) {
    var u = Math.min(28, 280 / L, 150 / l), w = L * u, h = l * u, c = '';
    if (grille) { for (var i = 0; i < L; i++) for (var j = 0; j < l; j++) c += '<rect x="' + (30 + i * u) + '" y="' + (12 + j * u) + '" width="' + u + '" height="' + u + '" class="f on" style="opacity:.75"/>'; }
    else c += '<rect x="60" y="12" width="' + w + '" height="' + h + '" class="f" stroke-width="3"/>';
    if (!grille) c += '<text x="' + (60 + w / 2) + '" y="' + (h + 34) + '" text-anchor="middle">' + L + ' cm</text><text x="52" y="' + (17 + h / 2) + '" text-anchor="end">' + l + ' cm</text>';
    return svg(Math.max((grille ? 30 : 60) + w + 10, 120), h + (grille ? 20 : 44), c);
  }

  function angle(deg) {
    var ox = deg > 90 ? 130 : 20, r = 110, a = -deg * Math.PI / 180, x = ox + r * Math.cos(a), y = 130 + r * Math.sin(a), c = '';
    c += '<line x1="' + ox + '" y1="130" x2="' + (ox + 120) + '" y2="130" class="t" stroke-width="4"/><line x1="' + ox + '" y1="130" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" class="t" stroke-width="4"/>';
    if (deg === 90) c += '<path d="M' + ox + ' 112 h18 v18" fill="none" stroke="#ef476f" stroke-width="3"/>';
    else c += '<path d="M' + (ox + 30) + ' 130 A30 30 0 0 0 ' + (ox + 30 * Math.cos(a)).toFixed(1) + ' ' + (130 + 30 * Math.sin(a)).toFixed(1) + '" fill="none" stroke="#ef476f" stroke-width="3"/>';
    return svg(ox + 130, 140, c);
  }
  /* ---------- CM1 (06/12) : géométrie, multiples, fractions > 1, diagrammes, masses et contenances ---------- */
  var PT = function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); };
  function codage(p, q, n) { /* n petits traits au milieu de [pq] : côtés de même longueur */
    var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, c = '';
    for (var i = 0; i < n; i++) { var o = (i - (n - 1) / 2) * 6, cx = mx + ux * o, cy = my + uy * o; c += '<line x1="' + (cx - uy * 7).toFixed(1) + '" y1="' + (cy + ux * 7).toFixed(1) + '" x2="' + (cx + uy * 7).toFixed(1) + '" y2="' + (cy - ux * 7).toFixed(1) + '" stroke="#ef476f" stroke-width="2.5"/>'; }
    return c;
  }
  function droit(s, p, q) { /* petit carré d'angle droit au sommet s, entre les côtés [sp] et [sq] */
    var u = function (a) { var dx = a[0] - s[0], dy = a[1] - s[1], L = Math.sqrt(dx * dx + dy * dy); return [dx / L * 13, dy / L * 13]; }, a = u(p), b = u(q);
    return '<path d="M' + PT([s[0] + a[0], s[1] + a[1]]) + ' L' + PT([s[0] + a[0] + b[0], s[1] + a[1] + b[1]]) + ' L' + PT([s[0] + b[0], s[1] + b[1]]) + '" fill="none" stroke="#ef476f" stroke-width="2.5"/>';
  }
  function tourner(l, deg, cx, cy) { var a = deg * Math.PI / 180, co = Math.cos(a), si = Math.sin(a); return l.map(function (p) { var x = p[0] - cx, y = p[1] - cy; return [cx + x * co - y * si, cy + x * si + y * co]; }); }
  /* [nom, article, sommets (avant rotation), codage : [[i, j, traits]], angles droits : [sommet, voisin, voisin]] */
  var FIGURES = {
    'carré': ['un carré', [[50, 30], [170, 30], [170, 150], [50, 150]], [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]], [[0, 1, 3], [1, 0, 2], [2, 1, 3], [3, 2, 0]]],
    'rectangle': ['un rectangle', [[25, 45], [195, 45], [195, 135], [25, 135]], [[0, 1, 2], [2, 3, 2], [1, 2, 1], [3, 0, 1]], [[0, 1, 3], [1, 0, 2], [2, 1, 3], [3, 2, 0]]],
    'losange': ['un losange', [[110, 15], [165, 90], [110, 165], [55, 90]], [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]], []],
    'triangle équilatéral': ['un triangle équilatéral', [[110, 22], [180, 143], [40, 143]], [[0, 1, 1], [1, 2, 1], [2, 0, 1]], []],
    'triangle isocèle': ['un triangle isocèle', [[110, 15], [160, 155], [60, 155]], [[0, 1, 2], [2, 0, 2]], []],
    'triangle rectangle': ['un triangle rectangle', [[45, 25], [45, 150], [185, 150]], [], [[1, 0, 2]]]
  };
  var DEFS_FIG = [['J\'ai 4 côtés de même longueur et 4 angles droits.', 'carré'], ['J\'ai 4 angles droits, 2 longueurs et 2 largeurs.', 'rectangle'], ['J\'ai 4 côtés de même longueur, mais aucun angle droit.', 'losange'], ['Je suis un triangle : mes 3 côtés ont la même longueur.', 'triangle équilatéral'], ['Je suis un triangle : seulement 2 de mes côtés ont la même longueur, et je n\'ai pas d\'angle droit.', 'triangle isocèle'], ['Je suis un triangle et j\'ai un angle droit.', 'triangle rectangle'], ['J\'ai 4 côtés et 4 angles droits, mais mes 4 côtés ne sont pas tous de même longueur.', 'rectangle'], ['Je suis un triangle : mes 3 angles sont égaux.', 'triangle équilatéral']];
  function figure(nom, rot) {
    var F = FIGURES[nom], s = tourner(F[1], rot, 110, 90), c = '<polygon points="' + s.map(PT).join(' ') + '" class="f" stroke-width="3"/>';
    F[2].forEach(function (k) { c += codage(s[k[0]], s[k[1]], k[2]); });
    F[3].forEach(function (k) { c += droit(s[k[0]], s[k[1]], s[k[2]]); });
    return svg(220, 180, c);
  }
  function cercle(type, a) {
    var O = [110, 95], r = 78, P = function (t) { t = t * Math.PI / 180; return [O[0] + r * Math.cos(t), O[1] + r * Math.sin(t)]; }, A = P(a), B = type === 'rayon' ? O : P(a + (type === 'diamètre' ? 180 : R0(a)));
    var c = '<circle cx="110" cy="95" r="78" class="f" stroke-width="3"/><circle cx="110" cy="95" r="3.5" fill="currentColor" style="fill:var(--ink)"/><text x="116" y="' + (type === 'rayon' || type === 'diamètre' ? 115 : 112) + '">O</text>';
    c += '<line x1="' + A[0].toFixed(1) + '" y1="' + A[1].toFixed(1) + '" x2="' + B[0].toFixed(1) + '" y2="' + B[1].toFixed(1) + '" stroke="#ef476f" stroke-width="4" stroke-linecap="round"/>';
    return svg(220, 190, c);
  }
  function R0(a) { return 100 + (a % 3) * 15; } /* corde : écart de 100° à 130°, jamais 180° */
  function deuxDroites(type, rot) {
    var a = rot * Math.PI / 180, b = (rot + (type === 'perpendiculaires' ? 90 : type === 'parallèles' ? 0 : (rot % 2 ? 50 : 125))) * Math.PI / 180, c = '';
    var ligne = function (cx, cy, t, col) { var dx = Math.cos(t) * 150, dy = Math.sin(t) * 150; return '<line x1="' + (cx - dx).toFixed(1) + '" y1="' + (cy - dy).toFixed(1) + '" x2="' + (cx + dx).toFixed(1) + '" y2="' + (cy + dy).toFixed(1) + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/>'; };
    if (type === 'parallèles') { var o = 32; c = ligne(150 - Math.sin(a) * o, 90 + Math.cos(a) * o, a, '#4d96ff') + ligne(150 + Math.sin(a) * o, 90 - Math.cos(a) * o, a, '#ef476f'); }
    else c = ligne(150, 90, a, '#4d96ff') + ligne(150 + Math.cos(a) * 30, 90 + Math.sin(a) * 30, b, '#ef476f');
    return '<svg class="sch" viewBox="0 0 300 180" width="300" role="img"><clipPath id="cl2"><rect width="300" height="180"/></clipPath><g clip-path="url(#cl2)">' + c + '</g></svg>';
  }
  /* Symétrie : figure sur quadrillage, axe rouge vertical ou horizontal */
  function symQuad(cel, vert, n) {
    var u = 26, c = '', w = n * u, x0 = 6, y0 = 6;
    for (var i = 0; i <= n; i++) c += '<line x1="' + (x0 + i * u) + '" y1="' + y0 + '" x2="' + (x0 + i * u) + '" y2="' + (y0 + w) + '" stroke="#b8bccc" stroke-width="1"/><line x1="' + x0 + '" y1="' + (y0 + i * u) + '" x2="' + (x0 + w) + '" y2="' + (y0 + i * u) + '" stroke="#b8bccc" stroke-width="1"/>';
    cel.forEach(function (p) { c += '<rect x="' + (x0 + p[0] * u) + '" y="' + (y0 + p[1] * u) + '" width="' + u + '" height="' + u + '" fill="#4d96ff" opacity=".85"/>'; });
    var m = x0 + w / 2;
    c += vert ? '<line x1="' + m + '" y1="0" x2="' + m + '" y2="' + (w + 12) + '" stroke="#ef476f" stroke-width="4" stroke-dasharray="8 5"/>' : '<line x1="0" y1="' + m + '" x2="' + (w + 12) + '" y2="' + m + '" stroke="#ef476f" stroke-width="4" stroke-dasharray="8 5"/>';
    return svg(w + 12, w + 12, c);
  }
  function demiForme(R, n) { /* cellules connexes dans la moitié gauche (colonnes 0..n/2-1), au moins une contre l'axe */
    var h = n / 2, set = {}, l = [[h - 1, R.ent(1, n - 2)]]; set[l[0].join()] = 1;
    var k = R.ent(4, 7);
    while (l.length < k) { var p = R.un(l), d = R.un([[1, 0], [-1, 0], [0, 1], [0, -1]]), q = [p[0] + d[0], p[1] + d[1]]; if (q[0] >= 0 && q[0] < h && q[1] >= 0 && q[1] < n && !set[q.join()]) { set[q.join()] = 1; l.push(q); } }
    return l;
  }
  var AXES = [['un carré', 4, 'Les 2 médianes et les 2 diagonales.'], ['un rectangle (pas carré)', 2, 'Les 2 droites qui joignent les milieux des côtés opposés ; les diagonales ne sont pas des axes.'], ['un losange (pas carré)', 2, 'Ses 2 diagonales.'], ['un triangle équilatéral', 3, 'Une droite par sommet, qui coupe le côté opposé en son milieu.'], ['un triangle isocèle (pas équilatéral)', 1, 'La droite qui passe par le sommet principal et le milieu de la base.'], ['un cercle', 'une infinité', 'Toute droite qui passe par le centre est un axe de symétrie.']];
  /* Patron de cube : on « fait rouler » un dé sur les cases ; c'est un patron si les 6 cases touchent 6 faces différentes */
  function estPatron(cel) {
    var s = {}; cel.forEach(function (p) { s[p.join()] = 1; });
    for (var i = 0; i < cel.length; i++) { var p = cel[i]; if (s[[p[0] + 1, p[1]].join()] && s[[p[0], p[1] + 1].join()] && s[[p[0] + 1, p[1] + 1].join()]) return false; }
    var vu = {}, faces = {}, file = [[cel[0], [0, 1, 2, 3, 4, 5]]]; vu[cel[0].join()] = 1; /* [dessous, dessus, nord, sud, est, ouest] */
    while (file.length) { var e = file.shift(), p0 = e[0], d = e[1]; if (faces[d[0]]) return false; faces[d[0]] = 1;
      [[1, 0, [d[4], d[5], d[2], d[3], d[1], d[0]]], [-1, 0, [d[5], d[4], d[2], d[3], d[0], d[1]]], [0, -1, [d[2], d[3], d[1], d[0], d[4], d[5]]], [0, 1, [d[3], d[2], d[0], d[1], d[4], d[5]]]].forEach(function (m) { var q = [p0[0] + m[0], p0[1] + m[1]]; if (s[q.join()] && !vu[q.join()]) { vu[q.join()] = 1; file.push([q, m[2]]); } }); }
    return Object.keys(faces).length === 6;
  }
  function hexomino(R) { var set = {}, l = [[1, 1]]; set['1,1'] = 1; while (l.length < 6) { var p = R.un(l), d = R.un([[1, 0], [-1, 0], [0, 1], [0, -1]]), q = [p[0] + d[0], p[1] + d[1]]; if (q[0] >= 0 && q[0] < 5 && q[1] >= 0 && q[1] < 4 && !set[q.join()]) { set[q.join()] = 1; l.push(q); } } return l; }
  function patron(cel) { var u = 34, c = ''; cel.forEach(function (p) { c += '<rect x="' + (4 + p[0] * u) + '" y="' + (4 + p[1] * u) + '" width="' + u + '" height="' + u + '" class="f on" stroke-width="2.5"/>'; }); return svg(5 * u + 8, 4 * u + 8, c); }
  /* Diagramme en barres : [thème, question « Quel … », [emoji, nom]] */
  var SONDAGES = [['fruit', 'ont choisi', [['🍎', 'la pomme'], ['🍌', 'la banane'], ['🍓', 'la fraise'], ['🍊', 'l\'orange'], ['🍐', 'la poire'], ['🍒', 'la cerise']]],
    ['sport', 'ont choisi', [['⚽', 'le football'], ['🏊', 'la natation'], ['🥋', 'le judo'], ['🎾', 'le tennis'], ['🚴', 'le vélo'], ['🏀', 'le basket']]],
    ['animal', 'ont choisi', [['🐶', 'le chien'], ['🐱', 'le chat'], ['🐰', 'le lapin'], ['🐹', 'le hamster'], ['🐠', 'le poisson'], ['🐦', 'l\'oiseau']]],
    ['instrument', 'ont choisi', [['🎸', 'la guitare'], ['🎹', 'le piano'], ['🥁', 'la batterie'], ['🎻', 'le violon'], ['🎺', 'la trompette']]]];
  function diagramme(cats, vals) {
    var max = Math.max.apply(null, vals), top = max % 2 ? max + 1 : max + 2, H = 150, bw = 280 / cats.length, c = '';
    for (var g = 0; g <= top; g++) { var y = 10 + H - g * H / top; c += '<line x1="34" y1="' + y.toFixed(1) + '" x2="320" y2="' + y.toFixed(1) + '" stroke="#b8bccc" stroke-width="' + (g % 2 ? .5 : 1) + '"' + (g % 2 ? ' stroke-dasharray="3 3"' : '') + '/>' + (g % 2 ? '' : '<text x="28" y="' + (y + 5).toFixed(1) + '" text-anchor="end" style="font-size:13px">' + g + '</text>'); }
    vals.forEach(function (v, i) { var h = v * H / top, x = 40 + i * bw + bw * .18; c += '<rect x="' + x.toFixed(1) + '" y="' + (10 + H - h).toFixed(1) + '" width="' + (bw * .64).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="#4d96ff" rx="3"/><text x="' + (x + bw * .32).toFixed(1) + '" y="' + (H + 38) + '" text-anchor="middle" style="font-size:24px">' + cats[i][0] + '</text>'; });
    return svg(326, H + 48, c);
  }
  /* [objet, unité adaptée, ordre de grandeur, unités aussi acceptables (exclues des leurres)] */
  var MASSES = [['un éléphant', 't', '5 t', []], ['un camion chargé', 't', '30 t', []], ['une baleine bleue', 't', '150 t', []], ['un enfant de CM1', 'kg', '30 kg', []], ['un cartable rempli', 'kg', '4 kg', []], ['un vélo', 'kg', '12 kg', []], ['un sac de pommes de terre', 'kg', '5 kg', []], ['une pomme', 'g', '150 g', []], ['une gomme', 'g', '20 g', []], ['une lettre', 'g', '20 g', []], ['une plaquette de beurre', 'g', '250 g', []], ['un moustique', 'mg', '2 mg', []], ['un grain de riz', 'mg', '25 mg', []], ['une voiture', 't', '1 t', ['kg']], ['une fourmi', 'mg', '5 mg', []], ['un crayon', 'g', '6 g', []]];
  var CONTENANCES = [['une piscine', 'hL', '1 000 hL', ['L']], ['une baignoire', 'L', '150 L', ['hL']], ['un arrosoir', 'L', '10 L', []], ['un seau', 'L', '10 L', []], ['un verre', 'cL', '20 cL', ['mL']], ['une tasse', 'cL', '25 cL', ['mL']], ['une cuillère à café', 'mL', '5 mL', []], ['une goutte d\'eau', 'mL', '0,05 mL', []], ['une canette', 'cL', '33 cL', ['mL']], ['un réservoir de voiture', 'L', '50 L', []], ['une citerne de camion', 'hL', '300 hL', ['L']], ['un flacon de parfum', 'mL', '50 mL', ['cL']]];
  var UNITE_NOM = { mg: 'milligramme', g: 'gramme', kg: 'kilogramme', t: 'tonne', mL: 'millilitre', cL: 'centilitre', L: 'litre', hL: 'hectolitre' };
  /* ---------- CM2 (06/12, « et après du CM2 ») : exemples de mise en œuvre CM2 (eduscol, cycle 3 en vigueur depuis 2025) ---------- */
  function diviseurs(n) { var l = []; for (var i = 1; i <= n; i++) if (n % i === 0) l.push(i); return l; }
  function pgFrac(n, d) { return fr(n, d); }
  function camembert(parts) { /* parts : [[fraction du tour, couleur, emoji]] */
    var c = '', a = -Math.PI / 2, cx = 80, cy = 80, r = 72;
    parts.forEach(function (p) { var b = a + p[0] * 2 * Math.PI, m = (a + b) / 2; c += '<path d="M' + cx + ' ' + cy + 'L' + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + (p[0] > .5 ? 1 : 0) + ' 1 ' + (cx + r * Math.cos(b)).toFixed(1) + ' ' + (cy + r * Math.sin(b)).toFixed(1) + 'Z" fill="' + p[1] + '" stroke="#fff" stroke-width="2"/><text x="' + (cx + r * .6 * Math.cos(m)).toFixed(1) + '" y="' + (cy + r * .6 * Math.sin(m) + 9).toFixed(1) + '" text-anchor="middle" style="font-size:24px">' + p[2] + '</text>'; a = b; });
    return svg(160, 160, c);
  }
  var CAMEMBERTS = [[[.5, '#4d96ff'], [.25, '#ffd166'], [.25, '#ef476f']], [[.5, '#4d96ff'], [.5, '#ffd166']], [[.25, '#4d96ff'], [.25, '#ffd166'], [.25, '#ef476f'], [.25, '#06d6a0']], [[.75, '#4d96ff'], [.25, '#ffd166']], [[.5, '#4d96ff'], [.125, '#ffd166'], [.125, '#ef476f'], [.25, '#06d6a0']]];
  var PART_NOM = { .5: 'la moitié', .25: 'le quart', .75: 'les trois quarts', .125: 'le huitième' };
  /* Problèmes du CM2 : comparaison multiplicative, parties-tout, dénombrement, optimisation */
  var PRENOMS = ['Léa', 'Tom', 'Inès', 'Hugo', 'Jade', 'Noé', 'Lina', 'Sacha'];
  var ISSUES = [['On lance un dé à 6 faces. Combien y a-t-il d\'issues possibles ?', 6, 'Le dé peut tomber sur 1, 2, 3, 4, 5 ou 6 : 6 issues.'], ['On lance une pièce. Combien y a-t-il d\'issues possibles ?', 2, 'Pile ou face : 2 issues.'], ['On fait tourner une roue de 8 cases numérotées de 1 à 8. Combien d\'issues sont possibles ?', 8, 'La flèche peut s\'arrêter sur chacune des 8 cases.'], ['On tire une carte parmi les 4 as d\'un jeu (cœur, carreau, trèfle, pique). Combien d\'issues possibles ?', 4, 'Chaque as peut sortir : 4 issues.'], ['On lance deux pièces. Combien y a-t-il d\'issues possibles ?', 4, 'Pile-pile, pile-face, face-pile, face-face : 4 issues.'], ['On tire une boule dans un sac de 3 boules : une rouge, une verte, une bleue. Combien d\'issues possibles ?', 3, 'Rouge, verte ou bleue : 3 issues.'], ['On lance un dé à 6 faces. Combien d\'issues donnent un nombre pair ?', 3, '2, 4 et 6 : 3 issues.'], ['On lance un dé à 6 faces. Combien d\'issues donnent un nombre plus grand que 4 ?', 2, '5 et 6 : 2 issues.']];
  var HASARD2 = [['J\'ai obtenu pile 5 fois de suite. Au lancer suivant, pile est…', 'aussi probable que face', ['plus probable que face', 'moins probable que face', 'impossible'], 'La pièce ne se souvient pas des lancers d\'avant : chaque lancer est indépendant, il y a toujours une chance sur deux.'], ['Au dé, le 6 n\'est pas sorti depuis 10 lancers. Au prochain lancer, le 6…', 'a toujours une chance sur six', ['va forcément sortir', 'a plus de chances de sortir', 'ne peut plus sortir'], 'Chaque lancer est indépendant : une chance sur six, comme toujours.'], ['On lance un dé. Obtenir un nombre entre 1 et 6, c\'est…', 'certain', ['impossible', 'peu probable', 'une chance sur deux'], 'Toutes les faces portent un nombre de 1 à 6.'], ['On lance un dé. Obtenir 7, c\'est…', 'impossible', ['certain', 'peu probable', 'une chance sur six'], 'Aucune face ne porte le 7.']];
  var OBJ_SOLIDES = [['🎲', 'un dé', 'le cube'], ['🧊', 'un glaçon', 'le cube'], ['📦', 'un carton', 'le pavé'], ['🧱', 'une brique', 'le pavé'], ['⚽', 'un ballon', 'la boule'], ['🌍', 'la Terre', 'la boule'], ['🥫', 'une boîte de conserve', 'le cylindre'], ['🕯️', 'une bougie', 'le cylindre'], ['🍦', 'un cornet de glace', 'le cône'], ['🔺', 'une pyramide d\'Égypte', 'la pyramide']];
  /* [combien de…, quel solide, réponse, image, explication] (cube, pavé : faces, arêtes, sommets au programme du CE1) */
  var COMPTE_SOLIDES = [['de faces', 'le cube', 6, '🎲', 'Le cube a 6 faces carrées.'], ['d\'arêtes', 'le cube', 12, '🎲', 'Le cube a 12 arêtes : 4 en haut, 4 en bas, 4 debout.'], ['de sommets', 'le cube', 8, '🎲', 'Le cube a 8 sommets : 4 en haut, 4 en bas.'], ['de faces', 'le pavé', 6, '📦', 'Le pavé a 6 faces rectangulaires.'], ['d\'arêtes', 'le pavé', 12, '📦', 'Le pavé a 12 arêtes, comme le cube.'], ['de sommets', 'le pavé', 8, '📦', 'Le pavé a 8 sommets, comme le cube.'], ['de faces plates', 'le cylindre', 2, '🥫', 'Le cylindre a 2 faces plates en forme de disque.'], ['de faces plates', 'la boule', 0, '⚽', 'La boule n\'a aucune face plate.']];
  var SOLIDES = [['le cube', '🎲', 'J\'ai 6 faces carrées, toutes pareilles.'], ['le pavé', '📦', 'J\'ai 6 faces rectangulaires, comme une boîte à chaussures.'], ['la boule', '⚽', 'Je suis toute ronde : je n\'ai ni face plate, ni arête.'], ['le cylindre', '🥫', 'J\'ai 2 faces plates en forme de disque et je peux rouler.'], ['le cône', '🍦', 'J\'ai une face plate en disque et une pointe.'], ['la pyramide', '🔺', 'Ma base est un polygone et mes autres faces sont des triangles qui se rejoignent en un sommet.']];
  var OBJ = [['🍎', 'pommes'], ['⭐', 'étoiles'], ['🐟', 'poissons'], ['🚗', 'voitures'], ['🎈', 'ballons'], ['🐞', 'coccinelles'], ['🍓', 'fraises'], ['🦆', 'canards']];
  function grille(e, n) { var s = ''; for (var i = 0; i < n; i++) s += (i && i % 5 === 0 ? '<span style="width:100%"></span>' : '') + '<span>' + e + '</span>'; return '<div class="em-grille">' + s + '</div>'; }
  /* doubles et moitiés (CP) : deux paquets pareils, côte à côte, rangés par 5 pour compter d'un coup d'œil ; « + » pour le double, trait de partage pour la moitié */
  function paquet(e, n, coul) { var s = ''; for (var i = 0; i < n; i++) s += '<span>' + e + '</span>'; return '<div style="display:grid;grid-template-columns:repeat(' + Math.min(n, 5) + ',auto);justify-content:center;align-content:center;gap:2px;font-size:clamp(18px,4.6vw,32px);line-height:1.15;padding:8px 4px;border:3px solid ' + coul + ';border-radius:16px;background:color-mix(in srgb,' + coul + ' 12%,transparent)">' + s + '</div>'; }
  function deuxPaquets2(e, a, b) { return '<div style="display:flex;justify-content:center;align-items:center;gap:6px">' + paquet(e, a, '#3b82f6') + paquet(e, b, '#f59e0b') + '</div>'; }
  function deuxPaquets(e, n, signe) { var milieu = signe === '+' ? '<b style="font-size:clamp(28px,7vw,40px)">+</b>' : '<span style="align-self:stretch;border-left:4px dashed #e0457b;margin:0 2px"></span>'; return '<div style="display:flex;justify-content:center;align-items:center;gap:6px">' + paquet(e, n, '#3b82f6') + milieu + paquet(e, n, '#f59e0b') + '</div>'; }
  var ch = function (l) { return l.map(function (v) { return { t: nb(v), v: v }; }); };
  /* accords : 1 dizaine, 0 unité, 2 dizaines ; « de » élidé devant une voyelle */
  var pl = function (n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); };
  var de = function (m) { return /^[aeiouyéèêâîôûh]/i.test(m) ? 'd\'' + m : 'de ' + m; };
  var permute = function (n) { var s = String(n); return s.length === 2 && s[0] !== s[1] && s[1] !== '0' ? +(s[1] + s[0]) : n + 20; };


  /* ---------- Calculs de Noël (en tête de chaque classe en décembre ; réplique de l'atelier « L'hiver » de sciences) ---------- */
  function noel(niv) {
    return function (R) {
      var t = R.ent(0, 3), a, b, c, q, rep, ex, e;
      if (niv === 'CP') {
        if (t === 0) { a = R.ent(5, 12); b = R.ent(1, a - 1); e = '🎁'; q = 'Le Père Noël a ' + a + ' cadeaux dans sa hotte. Il en dépose ' + b + ' sous le sapin. Combien en reste-t-il dans la hotte ?'; rep = a - b; ex = a + ' − ' + b + ' = ' + rep; }
        else if (t === 1) { a = R.ent(2, 9); b = R.ent(2, 9); e = '🎄'; q = 'Sur le sapin, il y a ' + a + ' boules rouges et ' + b + ' boules dorées. Combien de boules en tout ?'; rep = a + b; ex = a + ' + ' + b + ' = ' + rep; }
        else if (t === 2) { a = R.ent(1, 9); e = '⭐'; q = 'Il faut 10 étoiles pour décorer la classe. On en a déjà ' + a + '. Combien en manque-t-il ?'; rep = 10 - a; ex = a + ' + ' + rep + ' = 10'; }
        else { a = R.ent(2, 5); e = '🧦'; q = 'Il y a ' + a + ' chaussettes devant la cheminée. Dans chacune, 2 bonbons. Combien de bonbons en tout ?'; rep = a * 2; ex = a + ' fois 2 = ' + rep + ' (c\'est le double de ' + a + ')'; }
      } else if (niv === 'CE1') {
        if (t === 0) { a = R.ent(21, 59); b = R.ent(11, 39); e = '🎄'; q = 'Il y a ' + a + ' boules sur le sapin et ' + b + ' encore dans la boîte. Combien de boules en tout ?'; rep = a + b; ex = a + ' + ' + b + ' = ' + rep; }
        else if (t === 1) { a = R.ent(2, 9); e = '🦌'; q = 'Le traîneau est tiré par ' + a + ' rennes. Chaque renne a 4 pattes. Combien de pattes en tout ?'; rep = a * 4; ex = a + ' × 4 = ' + rep; }
        else if (t === 2) { a = 24; b = R.ent(5, 20); e = '📅'; q = 'Le calendrier de l\'Avent a 24 cases. ' + (b) + ' sont déjà ouvertes. Combien en reste-t-il à ouvrir ?'; rep = a - b; ex = '24 − ' + b + ' = ' + rep; }
        else { a = R.ent(2, 6) * 10; b = R.ent(1, 4) * 5; e = '🍪'; q = 'Maman a fait ' + a + ' petits sablés de Noël. On en mange ' + b + '. Combien en reste-t-il ?'; rep = a - b; ex = a + ' − ' + b + ' = ' + rep; }
      } else if (niv === 'CE2') {
        if (t === 0) { a = R.ent(3, 9); b = R.ent(4, 9); e = '🧝'; q = 'Un lutin emballe ' + a + ' cadeaux par heure. Combien en emballe-t-il en ' + b + ' heures ?'; rep = a * b; ex = a + ' × ' + b + ' = ' + rep; }
        else if (t === 1) { a = R.ent(3, 8); b = R.ent(2, 4) * a; c = R.ent(2, 4); e = '🍫'; q = 'On partage ' + (a * c) + ' chocolats entre ' + c + ' enfants, à parts égales. Combien de chocolats pour chacun ?'; rep = a; ex = (a * c) + ' ÷ ' + c + ' = ' + a; }
        else if (t === 2) { a = R.ent(12, 35); b = R.ent(5, 15); e = '💶'; q = 'Un jeu coûte ' + a + ' € et un livre ' + b + ' €. Combien coûtent les deux cadeaux ?'; rep = a + b; ex = a + ' + ' + b + ' = ' + rep + ' €'; }
        else { a = R.ent(125, 480); b = R.ent(100, a - 20); e = '✉️'; q = 'Le Père Noël a reçu ' + a + ' lettres. Il en a lu ' + b + '. Combien lui en reste-t-il à lire ?'; rep = a - b; ex = a + ' − ' + b + ' = ' + rep; }
      } else if (niv === 'CM1') {
        if (t === 0) { c = R.ent(4, 9); a = c * R.ent(6, 12) + R.ent(1, c - 1); e = '🍬'; q = 'On range ' + a + ' papillotes par sachets de ' + c + '. Combien de sachets complets ?'; rep = Math.floor(a / c); ex = a + ' ÷ ' + c + ' = ' + rep + ', reste ' + (a % c); }
        else if (t === 1) { a = R.ent(1, 3); b = R.un([15, 30, 45]); c = R.un([18, 19, 20]); e = '⏰'; q = 'Le repas de Noël commence à ' + c + ' h. Il dure ' + a + ' h ' + b + ' min. À quelle heure finit-il ? (donne l\'heure, sans les minutes)'; rep = c + a; ex = c + ' h + ' + a + ' h ' + b + ' min = ' + (c + a) + ' h ' + b + ' min'; }
        else if (t === 2) { a = R.ent(3, 9); b = R.ent(11, 25); e = '🎁'; q = 'Chaque cadeau demande ' + b + ' cm de ruban. Combien de cm pour ' + a + ' cadeaux ?'; rep = a * b; ex = b + ' × ' + a + ' = ' + rep + ' cm'; }
        else { a = R.ent(2, 9) * 100; e = '🎄'; b = R.ent(1, 3); q = 'Un sapin de ' + b + ' m mesure combien de centimètres ?'; rep = b * 100; ex = '1 m = 100 cm, donc ' + b + ' m = ' + rep + ' cm'; if (R.ent(0, 1)) { q = 'La guirlande mesure ' + a + ' cm. Combien de mètres ?'; rep = a / 100; ex = a + ' cm = ' + (a / 100) + ' m (100 cm = 1 m)'; } }
      } else {
        if (t === 0) { c = R.un([[4, 8], [4, 12], [4, 16], [6, 12], [8, 16], [6, 18]]); a = c[0]; c = c[1]; b = R.un([150, 200, 250]); e = '🍰'; q = 'Pour une bûche pour ' + a + ' personnes, il faut ' + b + ' g de chocolat. Combien de grammes pour ' + c + ' personnes ?'; rep = b / a * c; ex = b + ' ÷ ' + a + ' × ' + c + ' = ' + rep + ' g'; }
        else if (t === 1) { a = R.un([20, 40, 60, 80]); b = R.un([10, 25, 50]); e = '🏷️'; q = 'Un jouet coûte ' + a + ' €. Il est soldé à −' + b + ' %. Combien coûte-t-il maintenant ?'; rep = a - a * b / 100; ex = b + ' % de ' + a + ' = ' + (a * b / 100) + ' €, donc ' + a + ' − ' + (a * b / 100) + ' = ' + rep + ' €'; }
        else if (t === 2) { a = R.un([3, 4, 5]); b = R.ent(12, 30); e = '🛷'; q = 'Le traîneau parcourt ' + b + ' km en ' + a + ' minutes. À cette vitesse, combien de km en ' + (a * 4) + ' minutes ?'; rep = b * 4; ex = (a * 4) + ' min, c\'est 4 fois ' + a + ' min : ' + b + ' × 4 = ' + rep + ' km'; }
        else { a = R.ent(2, 4); b = R.un([0.5, 0.25, 0.75]); e = '🥛'; q = 'Une recette de chocolat chaud demande ' + String(b).replace('.', ',') + ' L de lait par personne. Combien de litres pour ' + (a * 4) + ' personnes ?'; rep = b * a * 4; ex = String(b).replace('.', ',') + ' × ' + (a * 4) + ' = ' + nb(rep) + ' L'; }
      }
      var leurres = [rep + 1, rep - 1, rep + 10, rep - 10, rep + 2, rep * 2].filter(function (x) { return x > 0 && x !== rep; });
      return { cle: 'noel' + niv + t + q.length + rep, vis: '<span style="font-size:clamp(56px,16vw,88px);line-height:1" aria-hidden="true">' + e + '</span>', q: q, rep: rep, choix: ch(R.qcm(rep, R.mel(leurres), 4)), cols: 2, expl: ex };
    };
  }

  /* ===================== CP (06/12, « tu peux faire des jeux CP aussi ») : attendus de fin de CP, programme de cycle 2 (BO n° 41 du 31/10/2024) ===================== */
  function regleCp(n) {
    var u = 24, x0 = 16, c = '<rect x="' + x0 + '" y="10" width="' + n * u + '" height="16" rx="3" fill="#ef476f"/>';
    c += '<rect x="4" y="34" width="' + (13 * u + 8) + '" height="40" rx="4" fill="#ffe8a3" stroke="#b08900" stroke-width="2"/>';
    for (var i = 0; i <= 12; i++) { var x = x0 + i * u; c += '<line x1="' + x + '" y1="34" x2="' + x + '" y2="' + (i % 5 ? 48 : 54) + '" stroke="#5b4300" stroke-width="2"/><text x="' + x + '" y="68" text-anchor="middle" font-size="13" fill="#5b4300">' + i + '</text>';
      if (i < 12) c += '<line x1="' + (x + u / 2) + '" y1="34" x2="' + (x + u / 2) + '" y2="41" stroke="#5b4300" stroke-width="1"/>'; }
    return svg(13 * u + 16, 80, c);
  }
  var POIDS_CP = [['🪶', 'la plume'], ['✏️', 'le crayon'], ['🍎', 'la pomme'], ['📕', 'le livre'], ['🍍', 'l\'ananas'], ['🧱', 'la brique'], ['🍉', 'la pastèque']];
  function balanceCp(g, d, pencheG) {
    var k = pencheG ? 16 : -16, yg = 60 + k, yd = 60 - k, c = '<polygon points="120,60 100,140 140,140" fill="#8d99ae"/><rect x="70" y="138" width="100" height="10" rx="3" fill="#8d99ae"/>';
    c += '<line x1="40" y1="' + yg + '" x2="200" y2="' + yd + '" stroke="#2b2d42" stroke-width="8" stroke-linecap="round"/><circle cx="120" cy="60" r="6" fill="#2b2d42"/>';
    [[40, yg, g], [200, yd, d]].forEach(function (p) { c += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + p[0] + '" y2="' + (p[1] + 40) + '" stroke="#2b2d42" stroke-width="2"/><path d="M8 ' + (p[1] + 40) + ' h64 l-8 10 h-48 z" fill="#adb5bd" transform="translate(' + (p[0] - 40) + ' 0)"/><text x="' + p[0] + '" y="' + (p[1] + 37) + '" text-anchor="middle" style="font-size:34px">' + p[2] + '</text>'; });
    return svg(240, 150, c);
  }
  var RANGEE = [['🐶', 'le chien'], ['🐱', 'le chat'], ['🐰', 'le lapin'], ['🐸', 'la grenouille'], ['🐷', 'le cochon'], ['🦊', 'le renard'], ['🐻', 'l\'ours'], ['🐵', 'le singe']];
  var SOLIDES_CP = [['🎲', 'ce dé', 'le cube'], ['🧊', 'ce glaçon', 'le cube'], ['📦', 'ce carton', 'le pavé'], ['🧱', 'cette brique', 'le pavé'], ['🧈', 'cette plaquette de beurre', 'le pavé'], ['⚽', 'ce ballon', 'la boule'], ['🏀', 'ce ballon de basket', 'la boule'], ['🌍', 'la Terre', 'la boule'], ['🔮', 'cette boule de cristal', 'la boule'], ['🎱', 'cette boule de billard', 'la boule']];
  var PART_CP = [['🍬', 'bonbons'], ['🍪', 'gâteaux'], ['🍓', 'fraises'], ['🧸', 'oursons'], ['🎈', 'ballons'], ['⭐', 'étoiles']];
  /* ---------- CE1 et CE2 (06/12 soir) ---------- */
  var CE_FRAC = { 2: 'un demi', 3: 'un tiers', 4: 'un quart', 5: 'un cinquième', 6: 'un sixième', 8: 'un huitième', 10: 'un dixième' };
  var CE_ENF = [['Léa', 'f'], ['Tom', 'm'], ['Jade', 'f'], ['Hugo', 'm'], ['Lina', 'f'], ['Noé', 'm'], ['Zoé', 'f'], ['Malo', 'm']];
  var CE_JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  var CE_MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var CE_TEMPS = [['Combien de jours y a-t-il dans une semaine ?', 7, 'Une semaine = 7 jours, du lundi au dimanche.'], ['Combien de mois y a-t-il dans une année ?', 12, 'Une année = 12 mois, de janvier à décembre.'], ['Combien de jours y a-t-il dans 2 semaines ?', 14, '7 + 7 = 14 jours.'], ['Combien de jours y a-t-il dans 3 semaines ?', 21, '7 + 7 + 7 = 21 jours.'], ['Combien d\'heures y a-t-il dans une journée entière ?', 24, 'Un jour entier (jour et nuit) = 24 heures.'], ['Combien de minutes y a-t-il dans une heure ?', 60, '1 heure = 60 minutes.'], ['Combien de jours y a-t-il au mois de janvier ?', 31, 'Janvier a 31 jours. Astuce : compte sur les bosses de tes poings !'], ['Combien de jours y a-t-il au mois d\'avril ?', 30, 'Avril a 30 jours.'], ['Combien de jours d\'école y a-t-il du lundi au vendredi, sans le mercredi ?', 4, 'Lundi, mardi, jeudi, vendredi : 4 jours.']];
  var CE_FIG = [['carré', 'un carré', 4, 'Le carré a 4 côtés de même longueur et 4 angles droits.'], ['rectangle', 'un rectangle', 4, 'Le rectangle a 4 angles droits ; ses côtés opposés ont la même longueur.'], ['triangle rectangle', 'un triangle rectangle', 1, 'Le triangle rectangle a 3 côtés et un seul angle droit.']];
  var CE_TAB = [['Livres empruntés à la bibliothèque de l\'école', 'de livres ont été empruntés'], ['Élèves qui ont mangé à la cantine', 'd\'élèves ont mangé à la cantine'], ['Points marqués par l\'équipe des Lynx', 'de points les Lynx ont-ils marqués'], ['Pommes ramassées dans le verger', 'de pommes ont été ramassées']];
  function CE_regleFrac(d, k, mx) {
    var w = 300 / mx, c = '<line x1="14" y1="40" x2="' + (20 + 300) + '" y2="40" class="t" stroke-width="3"/>';
    for (var i = 0; i <= mx * d; i++) { var x = 20 + i * w / d, gros = i % d === 0; c += '<line x1="' + x.toFixed(1) + '" y1="' + (gros ? 24 : 32) + '" x2="' + x.toFixed(1) + '" y2="' + (gros ? 56 : 48) + '" class="t"/>'; if (gros) c += '<text x="' + x.toFixed(1) + '" y="76" text-anchor="middle">' + i / d + '</text>'; }
    var xa = 20 + k * w / d; c += '<path d="M' + xa.toFixed(1) + ' 30 l-8 -14 h16z" fill="#ef476f"/>';
    return svg(340, 84, c);
  }
  function CE_angle(deg, rot) {
    var ox = 150, oy = 130, r = 120, a1 = -rot * Math.PI / 180, a2 = -(rot + deg) * Math.PI / 180;
    var p = function (a) { return (ox + r * Math.cos(a)).toFixed(1) + '" y2="' + (oy + r * Math.sin(a)).toFixed(1); };
    return svg(300, 175, '<line x1="' + ox + '" y1="' + oy + '" x2="' + p(a1) + '" class="t" stroke-width="4"/><line x1="' + ox + '" y1="' + oy + '" x2="' + p(a2) + '" class="t" stroke-width="4"/><circle cx="' + ox + '" cy="' + oy + '" r="4" fill="#ef476f"/>');
  }
  var A = [
    /* ===================== CP ===================== */
    { id: 'noel', niv: 'CP', emoji: '🎄', titre: 'Calculs de Noël', desc: 'Cadeaux, boules et chaussettes', audio: true, gen: noel('CP') },
    { id: 'compter', niv: 'CP', emoji: '🍎', titre: 'Compter', desc: 'Combien d\'objets ?', audio: true,
      options: [{ id: 'jusqua', titre: 'Jusqu\'à quel nombre ?', court: 'jusqu\'à', un: true, choix: [[10, '10'], [20, '20']], def: 20 }],
      gen: function (R) { var o = R.un(OBJ), n = R.ent(3, R.opt('jusqua', 20)); return { cle: 'c' + n + o[0], vis: grille(o[0], n), q: 'Combien y a-t-il ' + de(o[1]) + ' ?', rep: n, choix: ch(R.qcm(n, R.mel([n - 1, n + 1, n - 2, n + 2, n + 5].filter(function (x) { return x > 0; })), 4)), expl: 'On compte un par un, sans en oublier.' + anCompter(o[0], n) }; } },
    { id: 'entendre', niv: 'CP', emoji: '👂', titre: 'Les nombres jusqu\'à 100', desc: 'J\'entends un nombre, je le trouve', audio: true,
      gen: function (R) { var n = R.ent(11, 99); return { cle: 'e' + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Touche le nombre que tu entends.', dit: R.lettres(n), rep: n, choix: ch(R.qcm(n, [permute(n), n + 10 < 100 ? n + 10 : n - 10, n % 10 ? n - 1 : n + 1, n + 2], 4)) }; } },
    { id: 'dizaines', niv: 'CP', emoji: '🧱', titre: 'Dizaines et unités', desc: 'Les barres de 10 et les cubes', audio: true,
      options: [{ id: 'jusqua', titre: 'Jusqu\'à quel nombre ?', court: 'jusqu\'à', un: true, choix: [[20, '20'], [50, '50'], [100, '100']], def: 50 }],
      gen: function (R) { var N = R.opt('jusqua', 50), n = N === 20 ? R.ent(11, 20) : R.ent(12, N - 1); return { cle: 'd' + n, vis: dizaines(n), q: 'Quel nombre est dessiné ?', dit: 'Une barre, c\'est une dizaine. Un cube, c\'est une unité. Quel nombre est dessiné ?', rep: n, choix: ch(R.qcm(n, [permute(n), n + 10, n - 1, n + 1], 4)), expl: pl(Math.floor(n / 10), 'dizaine') + ' et ' + pl(n % 10, 'unité') + ' font ' + n + '.' + anDizaines(n) }; } },
    { id: 'complements', niv: 'CP', emoji: '🔟', titre: 'Faire 10', desc: 'Combien pour aller à 10 ?', audio: true,
      gen: function (R) { var a = R.ent(1, 9), f = R.ent(0, 2);
        if (f === 1) return { cle: 'k1' + a, vis: grille('🔵', a) + '<div class="petit">? + ' + a + ' = 10</div>', q: '? + ' + a + ' = 10', dit: 'Combien plus ' + a + ' égale dix ?', rep: 10 - a, saisie: 'nombre', expl: (10 - a) + ' + ' + a + ' = 10' + anDix('🔵', a) };
        if (f === 2 && a > 1) { var o = R.un([['🍓', 'fraises'], ['🌰', 'marrons'], ['⭐', 'étoiles'], ['🐚', 'coquillages'], ['🍬', 'bonbons']]); return { cle: 'k2' + a + o[1], vis: grille(o[0], a), q: 'J\'ai ' + a + ' ' + o[1] + '. Combien m\'en manque-t-il pour en avoir 10 ?', rep: 10 - a, saisie: 'nombre', expl: a + ' + ' + (10 - a) + ' = 10 : il en manque ' + (10 - a) + '.' + anDix(o[0], a) }; }
        return { cle: 'k' + a, vis: grille('🔵', a) + '<div class="petit">+ ? = 10</div>', q: a + ' + ? = 10', dit: a + ' plus combien égale dix ?', rep: 10 - a, saisie: 'nombre', expl: a + ' + ' + (10 - a) + ' = 10' + anDix('🔵', a) }; } },
    { id: 'problemes', niv: 'CP', emoji: '🧺', titre: 'Petits problèmes', desc: 'Il en reste combien ? Combien en tout ?', audio: true,
      gen: function (R) {
        var noms = ['Léa', 'Tom', 'Inès', 'Hugo', 'Jade', 'Noé'], o = R.un([['🍬', 'bonbons'], ['🍎', 'pommes'], ['🎈', 'ballons'], ['🐟', 'poissons'], ['⭐', 'étoiles']]), n = R.un(noms), e = o[0], mot = o[1], t = R.ent(0, 3), a, b, q, rep, ex;
        if (t === 0) { a = R.ent(2, 10); b = R.ent(1, 9); q = n + ' a ' + a + ' ' + mot + '. On lui en donne ' + b + '. Combien en a-t-' + (n === 'Léa' || n === 'Inès' || n === 'Jade' ? 'elle' : 'il') + ' maintenant ?'; rep = a + b; ex = a + ' + ' + b + ' = ' + rep; }
        else if (t === 1) { a = R.ent(4, 15); b = R.ent(1, a - 1); q = n + ' a ' + a + ' ' + mot + '. ' + (n === 'Léa' || n === 'Inès' || n === 'Jade' ? 'Elle' : 'Il') + ' en donne ' + b + '. Combien lui en reste-t-il ?'; rep = a - b; ex = a + ' − ' + b + ' = ' + rep; }
        else if (t === 2) { a = R.ent(2, 9); b = R.ent(2, 9); q = 'Il y a ' + a + ' ' + mot + ' dans une boîte et ' + b + ' dans une autre. Combien y en a-t-il en tout ?'; rep = a + b; ex = a + ' + ' + b + ' = ' + rep; }
        else { b = R.ent(2, 9); rep = R.ent(1, 9); a = b + rep; q = n + ' veut ' + a + ' ' + mot + '. ' + (n === 'Léa' || n === 'Inès' || n === 'Jade' ? 'Elle' : 'Il') + ' en a déjà ' + b + '. Combien lui en manque-t-il ?'; ex = b + ' + ' + rep + ' = ' + a; }
        return { cle: 'pb' + t + n + a + '-' + b, vis: t === 2 ? deuxPaquets2(e, a, b) : grille(e, Math.min(t === 3 ? b : a, 20)), q: q, rep: rep, saisie: 'nombre', expl: ex + anProbleme(e, t, a, b, rep) };
      } },
    { id: 'formes', niv: 'CP', emoji: '🔷', titre: 'Les formes', desc: 'Carré, rectangle, triangle, rond', audio: true,
      gen: function (R) {
        var F = { carre: ['un carré', '<rect x="45" y="20" width="110" height="110"/>'], rectangle: ['un rectangle', '<rect x="20" y="40" width="160" height="80"/>'], triangle: ['un triangle', '<polygon points="100,15 180,135 20,135"/>'], rond: ['un rond (un cercle)', '<circle cx="100" cy="75" r="60"/>'] };
        var k = R.un(Object.keys(F)), coul = R.un(['#f5a623', '#4a90d9', '#7ed321', '#e94e77', '#9b59b6']), rot = k === 'rond' ? 0 : R.un([0, 0, 15, -20]);
        var vis = '<svg class="sch" viewBox="0 0 200 150" width="200" height="150" role="img" aria-label="une forme"><g fill="' + coul + '" stroke="#333" stroke-width="3" transform="rotate(' + rot + ' 100 75)">' + F[k][1] + '</g></svg>';
        var ex = { carre: 'Un carré a 4 côtés de la même longueur.', rectangle: 'Un rectangle a 4 côtés : 2 longs et 2 courts.', triangle: 'Un triangle a 3 côtés.', rond: 'Un rond n\'a pas de côté ni de coin.' }[k];
        return { cle: 'fo' + k + coul + rot, vis: vis, q: 'Quelle est cette forme ?', rep: k, choix: R.mel(Object.keys(F)).map(function (x) { return { t: F[x][0].replace(/^un /, '').replace(' (un cercle)', ''), v: x, dit: F[x][0] }; }), cols: 2, expl: ex };
      } },
    { id: 'pluspetit', niv: 'CP', emoji: '⚖️', titre: 'Le plus grand', desc: 'Comparer deux nombres', audio: true,
      options: [{ id: 'jusqua', titre: 'Jusqu\'à quel nombre ?', court: 'jusqu\'à', un: true, choix: [[20, '20'], [50, '50'], [100, '100']], def: 100 }],
      gen: function (R) { var N = R.opt('jusqua', 100), a = R.ent(5, N - 1), b = R.un([permute(a), a + R.ent(1, 9), a - R.ent(1, 9)]); if (b === a || b < 0 || b > N) b = a + 3 > N ? a - 3 : a + 3; var g = R.ent(0, 1); return { cle: 'g' + Math.min(a, b) + '-' + Math.max(a, b) + g, q: g ? 'Touche le nombre le plus <b>grand</b>.' : 'Touche le nombre le plus <b>petit</b>.', rep: g ? Math.max(a, b) : Math.min(a, b), choix: ch(R.mel([a, b])), cols: 2 }; } },
    { id: 'doubles', niv: 'CP', emoji: '👯', titre: 'Doubles et moitiés', desc: '2 fois plus, 2 fois moins', audio: true,
      /* réglage (Matthieu 08/12) : le plus grand nombre du jeu (10 : double de 5, moitié de 10 ; 20 : comme avant) et doubles / moitiés */
      options: [{ id: 'jusqua', titre: 'Jusqu\'à quel nombre ?', court: 'jusqu\'à', un: true, choix: [[10, '10'], [20, '20'], [50, '50'], [100, '100']], def: 20 }, { id: 'quoi', titre: 'Je révise…', choix: [['double', 'les doubles'], ['moitie', 'les moitiés']] }],
      gen: function (R) { var t = R.un(R.opt('quoi', ['double', 'moitie'])), n = R.ent(1, R.opt('jusqua', 20) / 2);
        if (n > 10) { /* grands nombres : pas de dessin, on calcule par dizaines et unités */
          var m = 2 * n, d = n - n % 10, u = n % 10, md = m - m % 10, mu = m % 10, gros = function (x) { return '<div style="font-size:clamp(28px,7vw,40px);font-weight:700">' + x + '</div>'; };
          if (t === 'double') return { cle: 'db' + n, vis: gros(n + ' + ' + n + ' = ?'), q: 'Quel est le double de ' + n + ' ?', rep: m, saisie: 'nombre', expl: 'Le double de ' + n + ', c\'est ' + n + ' + ' + n + '. ' + (u ? 'Le double de ' + d + ' est ' + 2 * d + ', le double de ' + u + ' est ' + 2 * u + ' : ' + 2 * d + ' + ' + 2 * u + ' = ' + m + '.' : 'Le double de ' + n + ' est ' + m + '.') };
          return { cle: 'mo' + n, vis: gros('? + ? = ' + m) + '<div class="petit">deux nombres pareils</div>', q: 'Quelle est la moitié de ' + m + ' ?', rep: n, saisie: 'nombre', expl: (mu && md ? 'La moitié de ' + md + ' est ' + md / 2 + ', la moitié de ' + mu + ' est ' + mu / 2 + ' : ' + md / 2 + ' + ' + mu / 2 + ' = ' + n + '.' : 'La moitié de ' + m + ' est ' + n + '.') + ' On vérifie : ' + n + ' + ' + n + ' = ' + m + '.' };
        }
        if (t === 'moitie' && R.ent(0, 1) === 0) return { cle: 'mp' + n, vis: deuxPaquets('🍬', n, '|'), q: 'On partage ces ' + 2 * n + ' bonbons en deux parts égales. Combien de bonbons y a-t-il dans chaque part ?', rep: n, saisie: 'nombre', expl: 'On distribue un bonbon à chaque part, chacun son tour : ' + n + ' + ' + n + ' = ' + 2 * n + '.' + anMoitie('🍬', n) }; return t === 'double' ? { cle: 'db' + n, vis: deuxPaquets('🟣', n, '+'), q: 'Quel est le double de ' + n + ' ?', rep: 2 * n, saisie: 'nombre', expl: 'Le double, c\'est deux fois le même paquet : ' + n + ' + ' + n + ' = ' + 2 * n + '.' + anDouble('🟣', n) } : { cle: 'mo' + n, vis: deuxPaquets('🟢', n, '|'), q: 'Quelle est la moitié de ' + 2 * n + ' ?', rep: n, saisie: 'nombre', expl: 'On coupe ' + 2 * n + ' en deux paquets pareils : ' + n + ' et ' + n + '. ' + n + ' + ' + n + ' = ' + 2 * n + ', donc la moitié de ' + 2 * n + ' est ' + n + '.' + anMoitie('🟢', n) }; } },
    { id: 'motifs', niv: 'CP', emoji: '🔁', titre: 'Les suites de motifs', desc: 'Qui vient après ? Le 3e, le 5e…', audio: true,
      gen: function (R) { var set = R.mel(R.un(MOTIFS));
        if (R.ent(0, 2) === 0) { var l = R.tirer(MOTIFS[0].concat(MOTIFS[1]), R.ent(5, 6)), k = R.ent(1, l.length);
          return { cle: 'or' + l.join('') + k, vis: '<div style="font-size:34px">👉 ' + l.join(' ') + '</div>', q: 'Touche le ' + (k === 1 ? '1<sup>er</sup>' : k + '<sup>e</sup>') + ' en partant de la gauche.', dit: 'Touche le ' + ORDS[k - 1] + ', en partant de la gauche.', rep: l[k - 1], choix: R.mel(l.slice()).map(function (e) { return { t: '<span style="font-size:32px">' + e + '</span>', v: e, dit: NOM_EMO[e] }; }), cols: 3, expl: 'On compte à partir de la gauche : 1<sup>er</sup>, 2<sup>e</sup>, 3<sup>e</sup>… Le ' + (k === 1 ? '1<sup>er</sup>' : k + '<sup>e</sup>') + ' est ' + l[k - 1] + '.' }; }
        var sch = R.un(['AB', 'ABC', 'AAB', 'ABB', 'ABC']), m = sch.split('').map(function (c) { return set[c.charCodeAt(0) - 65]; }), L = R.ent(5, 8), s = [];
        for (var i = 0; i < L; i++) s.push(m[i % m.length]);
        var rep = m[L % m.length];
        return { cle: 'mo' + s.join(''), vis: '<div style="font-size:32px">' + s.join(' ') + ' ❓</div>', q: 'Qu\'est-ce qui vient après ?', dit: 'Regarde bien la suite. Qu\'est-ce qui vient après ?', rep: rep, choix: R.qcm(rep, set, 3).map(function (e) { return { t: '<span style="font-size:32px">' + e + '</span>', v: e, dit: NOM_EMO[e] }; }), cols: 3, expl: 'Le motif ' + m.join(' ') + ' se répète : après vient ' + rep + '.' }; } },
    { id: 'deplacements', niv: 'CP', emoji: '🤖', titre: 'Coder un déplacement', desc: 'Le robot suit les flèches', audio: true,
      gen: function (R) { var sx, sy, x, y, ch, essais = 0;
        do { sx = R.ent(0, 4); sy = R.ent(0, 4); x = sx; y = sy; ch = []; var n = R.ent(2, 4), dern = null;
          for (var k = 0; k < n; k++) { var ok = DIRS.filter(function (d) { var nx = x + d[0], ny = y + d[1]; return nx >= 0 && nx <= 4 && ny >= 0 && ny <= 4 && !(dern && d[0] === -dern[0] && d[1] === -dern[1]); }), d = R.un(ok); x += d[0]; y += d[1]; ch.push(d); dern = d; }
        } while (x === sx && y === sy && essais++ < 50);
        var obj = R.tirer(OBJ_D, 4), pos = [[x, y, obj[0]]], pris = {}; pris[sx + ',' + sy] = 1; pris[x + ',' + y] = 1;
        /* leurres : d'abord les cases où l'on arrive en se trompant d'une flèche (droite/gauche ou haut/bas inversés) */
        var pieges = [];
        ch.forEach(function (d, i) { var px = sx, py = sy; ch.forEach(function (e, j) { var f = j === i ? [-e[0], -e[1]] : e; px += f[0]; py += f[1]; }); if (px >= 0 && px <= 4 && py >= 0 && py <= 4) pieges.push([px, py]); });
        R.mel(pieges).concat(R.mel([[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [0, 4], [4, 0], [2, 0], [0, 2], [4, 2], [2, 4], [1, 3], [3, 1]])).forEach(function (p) { if (pos.length < 4 && !pris[p[0] + ',' + p[1]]) { pris[p[0] + ',' + p[1]] = 1; pos.push([p[0], p[1], obj[pos.length]]); } });
        var code = ch.map(function (d) { return d[2]; }).join(' ');
        return { cle: 'dp' + sx + sy + code, vis: quadrillage(sx, sy, pos) + '<div style="font-size:34px;font-weight:700;letter-spacing:6px">' + code + '</div>', q: 'Le robot avance d\'une case pour chaque flèche. Où arrive-t-il ?', dit: 'Le robot avance d\'une case pour chaque flèche. Sur quoi arrive-t-il ?', rep: obj[0], choix: R.mel(pos.map(function (p) { return p[2]; })).map(function (e) { return { t: '<span style="font-size:34px">' + e + '</span>', v: e, dit: NOM_EMO[e] }; }), expl: ch.map(function (d, i) { return (i ? 'une' : 'Une') + ' case ' + d[3]; }).join(', puis ') + ' : le robot arrive sur ' + obj[0] + '.' }; } },
    { id: 'longueurs-cp', niv: 'CP', emoji: '🎀', titre: 'Le plus long', desc: 'Comparer des longueurs', audio: true,
      gen: function (R) { var c = R.tirer(RUBANS, 3), L = [], g = R.ent(0, 1), aligne = R.ent(0, 2) === 0;
        while (L.length < 3) { var v = R.ent(70, 290); if (L.every(function (w) { return Math.abs(w - v) >= 28; })) L.push(v); }
        var s = '', x0 = [];
        for (var i = 0; i < 3; i++) { var x = aligne ? 8 : R.ent(8, 318 - L[i]); x0.push(x); s += '<rect x="' + x + '" y="' + (10 + i * 42) + '" width="' + L[i] + '" height="20" rx="6" fill="' + c[i][0] + '"/>'; }
        var k = L.indexOf(g ? Math.max.apply(null, L) : Math.min.apply(null, L));
        return { cle: 'lg' + L.join('-') + g, vis: svg(326, 136, s), q: 'Touche le ruban le plus <b>' + (g ? 'long' : 'court') + '</b>.', dit: 'Touche le ruban le plus ' + (g ? 'long' : 'court') + '.', rep: c[k][1], choix: c.map(function (x) { return { t: '<span style="display:inline-block;width:30px;height:14px;border-radius:4px;background:' + x[0] + '"></span> ' + x[1], v: x[1] }; }), cols: 1, expl: 'Le ruban ' + c[k][1] + ' est le plus ' + (g ? 'long' : 'court') + '. Pour comparer, on regarde où chaque ruban commence ET où il finit.' }; } },

    { id: 'monnaie', niv: 'CP', emoji: '💶', titre: 'La monnaie', desc: 'Pièces et billets en euros', audio: true,
      gen: function (R) { var l = [], t = 0, k = R.ent(2, 4); for (var i = 0; i < k; i++) { var v = R.un([1, 1, 2, 2, 5, 10]); l.push(v); t += v; } l.sort(function (a, b) { return b - a; }); return { cle: 'm' + l.join(','), vis: argent(l), q: 'Combien d\'euros en tout ?', rep: t, saisie: 'nombre', expl: l.join(' + ') + ' = ' + t + ' €' }; } },
    { id: 'heure-cp', niv: 'CP', emoji: '🕒', titre: 'Lire l\'heure', desc: 'Les heures pile', audio: true,
      /* programme du CP : heures entières seulement ; « et demie » se coche pour aller plus loin (22/12) */
      options: [{ id: 'quoi', titre: 'Je révise…', choix: [['pile', 'les heures pile'], ['demie', 'et demie (plus difficile)']], def: ['pile'] }],
      gen: function (R) { var q = R.opt('quoi', ['pile']), h = R.ent(1, 12), m = R.un((q.indexOf('pile') >= 0 ? [0, 0] : []).concat(q.indexOf('demie') >= 0 ? [30] : [])); var t = function (h, m) { return h + ' h' + (m ? ' ' + m : ''); }; return { cle: 'h' + h + ':' + m, vis: horloge(h, m), q: 'Quelle heure est-il ?', dit: 'Quelle heure est-il ? La petite aiguille montre les heures.', rep: t(h, m), choix: R.qcm(t(h, m), [t(h, m ? 0 : 30), t(h % 12 + 1, m), t(m / 5 || 12, h === 12 ? 0 : h * 5 > 55 ? 0 : h * 5)], 4).map(function (x) { return { t: x, v: x, dit: ditH(x) }; }), expl: 'La petite aiguille (rouge) montre ' + h + ', la grande (bleue) montre ' + (m ? 'le 6 : et demie.' : 'le 12 : pile.') }; } },

    /* ===================== CE1 ===================== */
    { id: 'noel-ce1', niv: 'CE1', emoji: '🦌', titre: 'Calculs de Noël', desc: 'Rennes, calendrier de l\'Avent, sablés', audio: true, gen: noel('CE1') },
    { id: 'nombres-1000', niv: 'CE1', emoji: '💯', titre: 'Les nombres jusqu\'à 1 000', desc: 'J\'entends un nombre, je le trouve', audio: true,
      gen: function (R) { var n = R.ent(101, 999); if (R.ent(0, 2) === 0) n = Math.floor(n / 10) * 10 + R.un([0, 1, 7]); var s = String(n), inv = +(s[0] + s[2] + s[1]);
        return { cle: 'n1k' + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Touche le nombre que tu entends.', dit: R.lettres(n), rep: n, choix: ch(R.qcm(n, [inv !== n ? inv : n + 100, n + 100 < 1000 ? n + 100 : n - 100, n + 10 < 1000 ? n + 10 : n - 10, n - 1], 4)), expl: nb(n) + ' : ' + R.lettres(n) + '.' }; } },
    { id: 'centaines', niv: 'CE1', emoji: '🧱', titre: 'Centaines, dizaines, unités', desc: 'Que vaut chaque chiffre ?', audio: true,
      gen: function (R) { var c = R.ent(1, 9), d = R.ent(0, 9), u = R.ent(0, 9), n = c * 100 + d * 10 + u, k = R.ent(0, 2), mot = ['centaines', 'dizaines', 'unités'][k], rep = [c, d, u][k];
        if (R.ent(0, 1)) return { cle: 'cdu' + n + k, vis: '<b style="font-size:44px">' + n + '</b>', q: 'Quel est le chiffre des <b>' + mot + '</b> ?', rep: rep, choix: ch(R.qcm(rep, [c, d, u, (rep + 1) % 10], 4)), cols: 2, expl: n + ' = ' + pl(c, 'centaine') + ', ' + pl(d, 'dizaine') + ' et ' + pl(u, 'unité') + '.' + anCdu(n) };
        return { cle: 'cdu2' + n, q: '<b>' + pl(c, 'centaine') + ', ' + pl(d, 'dizaine') + ' et ' + pl(u, 'unité') + '</b>, c\'est…', rep: n, choix: ch(R.qcm(n, [u * 100 + d * 10 + c, c * 100 + u * 10 + d, c * 10 + d + u * 100, n + 100 < 1000 ? n + 100 : n - 100], 4)), cols: 2, expl: c + ' × 100 + ' + d + ' × 10 + ' + u + ' = ' + n + '.' + anCdu(n) }; } },
    { id: 'suites', niv: 'CE1', emoji: '🪜', titre: 'Les suites de nombres', desc: 'De 2 en 2, de 5 en 5, de 10 en 10…', audio: true,
      options: [{ id: 'pas', titre: 'Je compte…', choix: [[2, 'de 2 en 2'], [3, 'de 3 en 3'], [5, 'de 5 en 5'], [10, 'de 10 en 10'], [100, 'de 100 en 100']] }],
      gen: function (R) { var pas = R.un(R.opt('pas', [2, 5, 10, 100, 3])), a = pas === 100 ? R.ent(1, 5) * 100 + R.un([0, 20, 50]) : R.ent(1, 60), sens = pas === 3 ? 1 : R.un([1, 1, -1]); if (sens < 0) a += 4 * pas;
        var l = [0, 1, 2, 3].map(function (i) { return a + sens * i * pas; }), rep = a + sens * 4 * pas;
        return { cle: 'su' + a + pas + sens, vis: l.join(' · ') + ' · ?', q: 'Quel nombre vient ensuite ?', rep: rep, saisie: 'nombre', expl: 'On ' + (sens > 0 ? 'ajoute ' : 'enlève ') + pas + ' à chaque fois : ' + l[3] + (sens > 0 ? ' + ' : ' − ') + pas + ' = ' + rep + '.' }; } },
    { id: 'partages', niv: 'CE1', emoji: '🍪', titre: 'Partager', desc: 'Des parts égales pour chacun', audio: true,
      gen: function (R) { var k = R.ent(2, 5), p = R.ent(2, 5), n = k * p, o = R.un(OBJ);
        return { cle: 'pa' + n + '/' + k + o[0], vis: grille(o[0], n), q: 'On partage ces ' + n + ' ' + o[1] + ' entre <b>' + k + ' enfants</b>, chacun autant. Combien chacun en reçoit-il ?', rep: p, saisie: 'nombre', expl: 'On distribue un par un : chaque enfant reçoit ' + p + ' ' + o[1] + ', car ' + k + ' fois ' + p + ' font ' + n + '.' + anParts(o[0], n, k) }; } },
    { id: 'monnaie-ce1', niv: 'CE1', emoji: '💶', titre: 'Payer et rendre la monnaie', desc: 'Les euros et les billets', audio: true,
      gen: function (R) { var prix = R.ent(3, 18), b = prix < 10 ? R.un([10, 20]) : 20, o = R.un([['un livre', '📕'], ['un ballon', '⚽'], ['une peluche', '🧸'], ['un jeu', '🎲'], ['une boîte de feutres', '🖍️']]);
        if (R.ent(0, 1)) return { cle: 'mr' + prix + '/' + b + o[1], vis: '<span style="font-size:48px">' + o[1] + '</span><div class="petit">' + prix + ' €</div>', q: 'Tu paies ' + o[0] + ' à ' + prix + ' € avec un billet de ' + b + ' €. Combien te rend-on ?', rep: b - prix, saisie: 'nombre', expl: 'On compte de ' + prix + ' jusqu\'à ' + b + ' : ' + prix + ' + ' + (b - prix) + ' = ' + b + '. On te rend ' + (b - prix) + ' €.' + anRendre(prix, b) };
        var l = [], t = 0; for (var i = R.ent(3, 5); i > 0; i--) { var v = R.un([1, 2, 5, 10, 20]); l.push(v); t += v; } l.sort(function (a, b) { return b - a; });
        return { cle: 'mt' + l.join(','), vis: argent(l), q: 'Combien d\'euros en tout ?', rep: t, saisie: 'nombre', expl: l.join(' + ') + ' = ' + t + ' €' + anArgent(l) }; } },
    { id: 'heure-ce1', niv: 'CE1', emoji: '🕓', titre: 'Lire l\'heure (quarts)', desc: 'Et quart, et demie, moins le quart', audio: true,
      options: [{ id: 'quoi', titre: 'Je révise…', choix: [['pile', 'les heures pile'], ['quarts', 'et quart, et demie, moins le quart'], ['cinq', 'les 5 minutes (plus difficile)']], def: ['pile', 'quarts'] }],
      gen: function (R) { var q = R.opt('quoi', ['pile', 'quarts']), h = R.ent(1, 12), m = R.un([].concat(q.indexOf('pile') >= 0 ? [0] : [], q.indexOf('quarts') >= 0 ? [15, 30, 45] : [], q.indexOf('cinq') >= 0 ? [5, 10, 20, 25, 35, 40, 50, 55] : [])); var t = function (h, m) { return h + ' h ' + (m < 10 ? '0' : '') + m; };
        return { cle: 'h1' + h + ':' + m, vis: horloge(h, m), q: 'Quelle heure est-il ?', dit: 'Quelle heure est-il ?', rep: t(h, m), choix: R.qcm(t(h, m), [t(h % 12 + 1, m), t(h, (m + 30) % 60), t(m / 5 || 12, h * 5 % 60), t(h, (m + 5) % 60)], 4).map(function (x) { return { t: x, v: x, dit: ditH(x) }; }), expl: 'La grande aiguille sur le ' + (m / 5 || 12) + ' : ' + (m ? m + ' minutes (5 minutes par chiffre).' : 'c\'est l\'heure pile.') }; } },
    { id: 'longueurs', niv: 'CE1', emoji: '📏', titre: 'Mesurer des longueurs', desc: 'cm, m ou km ?', audio: true,
      gen: function (R) { var L = [['un crayon', 'cm', '15'], ['la longueur de ta classe', 'm', '8'], ['la distance entre deux villes', 'km', '30'], ['une gomme', 'cm', '4'], ['la hauteur d\'une porte', 'm', '2'], ['un trajet en voiture', 'km', '100'], ['un livre', 'cm', '25'], ['une piscine', 'm', '25'], ['un marathon', 'km', '42'], ['un ongle', 'cm', '1'], ['une feuille de cahier', 'cm', '30'], ['la hauteur d\'un arbre', 'm', '15'], ['le tour de la Terre', 'km', '40 000'], ['une fourchette', 'cm', '20'], ['un terrain de football', 'm', '100'], ['le trajet de Paris à Lyon', 'km', '470'], ['une brosse à dents', 'cm', '18'], ['la longueur d\'un bus', 'm', '12'], ['la hauteur d\'un immeuble', 'm', '30'], ['une petite cuillère', 'cm', '13'], ['la course du Tour de France en une journée', 'km', '180'], ['ta main', 'cm', '12'], ['un timbre', 'cm', '3'], ['la hauteur d\'une maison', 'm', '8'], ['le trajet de Lille à Marseille', 'km', '1 000'], ['une baguette de pain', 'cm', '60'], ['la longueur d\'un train', 'm', '200'], ['un téléphone portable', 'cm', '15'], ['une randonnée d\'une journée', 'km', '20']], x = R.un(L);
        return { cle: 'lo' + x[0], q: 'Pour mesurer <b>' + x[0] + '</b>, quelle unité choisis-tu ?', rep: x[1], choix: R.mel(['cm', 'm', 'km']).map(function (u) { return { t: u, v: u, dit: { cm: 'centimètre', m: 'mètre', km: 'kilomètre' }[u] }; }), cols: 1, expl: 'Environ ' + x[2] + ' ' + x[1] + '. Le cm pour les petits objets, le m pour une pièce ou un bâtiment, le km pour les longues distances.' }; } },
    { id: 'solides', niv: 'CE1', emoji: '🎲', titre: 'Les solides', desc: 'Cube, pavé, boule, cylindre…', audio: true,
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 1) { var ob = R.un(OBJ_SOLIDES), bon = SOLIDES.filter(function (y) { return y[0] === ob[2]; })[0]; return { cle: 'sob' + ob[1], vis: '<span style="font-size:72px;line-height:1">' + ob[0] + '</span>', q: 'Quelle forme a ' + ob[1] + ' ?', rep: bon[0], choix: R.mel([bon].concat(R.tirer(SOLIDES, 3, bon))).map(function (y) { return { t: '<span style="font-size:28px">' + y[1] + '</span> ' + y[0], v: y[0], dit: y[0] }; }), cols: 1, expl: ob[1].charAt(0).toUpperCase() + ob[1].slice(1) + ' a la forme ' + bon[0].replace(/^le /, 'd\'un ').replace(/^la /, 'd\'une ') + '.' }; }
        if (t === 2) { var c = R.un(COMPTE_SOLIDES); return { cle: 'soc' + c[0] + c[1], vis: '<span style="font-size:72px;line-height:1">' + c[3] + '</span>', q: 'Combien ' + c[0] + ' ' + c[1] + ' a-t-' + (/^la /.test(c[1]) ? 'elle' : 'il') + ' ?', rep: c[2], saisie: 'nombre', expl: c[4] }; }
        var x = R.un(SOLIDES), autres = R.tirer(SOLIDES, 3, x);
        return { cle: 'so' + x[0], q: x[2] + ' Qui suis-je ?', rep: x[0], choix: R.mel([x].concat(autres)).map(function (y) { return { t: '<span style="font-size:28px">' + y[1] + '</span> ' + y[0], v: y[0], dit: y[0] }; }), cols: 1, expl: x[1] + ' ' + x[0] + ' : ' + x[2] }; } },

    /* ===================== CE2 ===================== */
    { id: 'noel-ce2', niv: 'CE2', emoji: '🧝', titre: 'Calculs de Noël', desc: 'L\'atelier des lutins', audio: true, gen: noel('CE2') },
    { id: 'nombres-10000', niv: 'CE2', emoji: '🔟', titre: 'Les nombres jusqu\'à 10 000', desc: 'J\'entends, je trouve', audio: true,
      gen: function (R) { var n = R.ent(1001, 9999); if (R.ent(0, 2) === 0) n = Math.floor(n / 100) * 100 + R.un([0, 5, 20]); var s = String(n);
        return { cle: 'n10k' + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Touche le nombre que tu entends.', dit: R.lettres(n), rep: n, choix: ch(R.qcm(n, [+(s[0] + s[2] + s[1] + s[3]), n + 1000 < 10000 ? n + 1000 : n - 1000, n + 100 < 10000 ? n + 100 : n - 100, +(s[0] + '0' + s.slice(2))].filter(function (x) { return x > 999 && x !== n; }).concat([n + 10, n - 10]), 4)), expl: nb(n) + ' : ' + R.lettres(n) + '.' }; } },
    { id: 'encadrer', niv: 'CE2', emoji: '📦', titre: 'Encadrer un nombre', desc: 'Entre quelles centaines ?', audio: true,
      gen: function (R) { var big = R.ent(0, 1), pas = big ? 1000 : 100, n = big ? R.ent(1001, 9998) : R.ent(101, 998); if (n % pas === 0) n++; var a = Math.floor(n / pas) * pas, t = function (x) { return nb(x) + ' et ' + nb(x + pas); };
        return { cle: 'en' + n + pas, vis: '<b style="font-size:40px">' + nb(n) + '</b>', q: 'Ce nombre est entre…', rep: t(a), choix: R.qcm(t(a), [t(a + pas), t(a - pas), t(a + pas / 10)].filter(function (x, i) { return i !== 1 || a - pas >= 0; }), 4).map(function (x) { return { t: x, v: x }; }), cols: 1, expl: 'On regarde le chiffre des ' + (big ? 'milliers' : 'centaines') + ' : ' + nb(a) + ' < ' + nb(n) + ' < ' + nb(a + pas) + '.' }; } },
    { id: 'paquets', niv: 'CE2', emoji: '🥚', titre: 'Faire des paquets', desc: 'Combien de paquets, combien en reste ?', audio: true,
      gen: function (R) { var t = R.ent(2, 6), k = R.ent(2, 6), r = R.ent(0, t - 1), n = t * k + r, o = R.un(OBJ), quoi = r ? R.ent(0, 1) : 0;
        return { cle: 'pq' + n + '/' + t + quoi, vis: grille(o[0], n), q: 'On range ces ' + n + ' ' + o[1] + ' par paquets de <b>' + t + '</b>. ' + (quoi ? 'Combien en <b>reste</b>-t-il ?' : 'Combien de paquets <b>complets</b> ?'), rep: quoi ? r : k, saisie: 'nombre', expl: k + ' paquets de ' + t + ' font ' + t * k + (r ? ', et il en reste ' + r + '.' : ', il n\'en reste aucun.') + anPaquets(o[0], n, t) }; } },
    { id: 'mesures-ce2', niv: 'CE2', emoji: '⚖️', titre: 'Masses et contenances', desc: 'g ou kg ? L ou cL ?', audio: true,
      gen: function (R) { var L = [['une pomme', 'g', '150 g'], ['un sac de pommes de terre', 'kg', '5 kg'], ['une plume', 'g', '1 g'], ['un enfant de 8 ans', 'kg', '25 kg'], ['une gomme', 'g', '20 g'], ['une voiture', 'kg', '1 200 kg (ou 1,2 t)'], ['une bouteille d\'eau', 'L', '1 L'], ['une cuillère de sirop', 'cL', '1 cL'], ['une baignoire', 'L', '150 L'], ['un verre', 'cL', '20 cL'], ['un seau', 'L', '10 L'], ['une canette', 'cL', '33 cL']], x = R.un(L), masse = /g$/.test(x[1]);
        if (R.ent(0, 3) === 0) { var a = R.ent(2, 9), kg = R.ent(0, 1); return { cle: 'cv' + a + kg, vis: a + (kg ? ' kg = ? g' : ' L = ? cL'), q: 'Combien de ' + (kg ? 'grammes' : 'centilitres') + ' ?', rep: a * (kg ? 1000 : 100), saisie: 'nombre', expl: kg ? '1 kg = 1 000 g' : '1 L = 100 cL' }; }
        return { cle: 'ms' + x[0], q: 'Pour <b>' + x[0] + '</b>, quelle unité choisis-tu ?', rep: x[1], choix: (masse ? ['g', 'kg'] : ['cL', 'L']).map(function (u) { return { t: u, v: u, dit: { g: 'gramme', kg: 'kilogramme', cL: 'centilitre', L: 'litre' }[u] }; }), cols: 2, expl: 'Environ ' + x[2] + '.' }; } },
    { id: 'symetrie', niv: 'CE2', emoji: '🦋', titre: 'La symétrie', desc: 'Un axe qui coupe en deux moitiés pareilles', audio: true,
      gen: function (R) { var oui = 'AHIMOTUVWXYilovwx', non = 'BCDEFGJKLNPQRSZbdpq', l = R.ent(0, 1) ? R.un(oui.split('')) : R.un(non.split('')), b = oui.indexOf(l) >= 0 ? 'oui' : 'non';
        return { cle: 'sy' + l, vis: '<b style="font-size:96px;font-family:Arial,sans-serif;line-height:1">' + l + '</b>', q: 'Si on plie cette lettre par le milieu, de haut en bas, les deux moitiés se superposent-elles ?', rep: b, choix: [{ t: 'oui', v: 'oui' }, { t: 'non', v: 'non' }], cols: 2, expl: 'La lettre ' + l + (b === 'oui' ? ' a un axe de symétrie vertical : la moitié gauche est le reflet de la droite.' : ' n\'a pas d\'axe de symétrie vertical.') }; } },
    { id: 'durees-ce2', niv: 'CE2', emoji: '⏰', titre: 'Combien de temps ?', desc: 'Calculer une durée', audio: true,
      gen: function (R) { var h = R.ent(8, 17), m = R.un([0, 0, 30]), d = R.un([30, 60, 90, 120, 15, 45]), f = h * 60 + m + d; var t = function (x) { return Math.floor(x / 60) + ' h' + (x % 60 ? ' ' + x % 60 : ''); }, td = function (x) { return x < 60 ? x + ' min' : Math.floor(x / 60) + ' h' + (x % 60 ? ' ' + x % 60 + ' min' : ''); };
        return { cle: 'dc' + h + m + d, q: 'La promenade commence à <b>' + t(h * 60 + m) + '</b> et finit à <b>' + t(f) + '</b>. Combien de temps dure-t-elle ?', dit: ditH('La promenade commence à ' + t(h * 60 + m) + ' et finit à ' + t(f) + '. Combien de temps dure-t-elle ?'), rep: td(d), choix: R.qcm(td(d), [30, 60, 90, 120, 15, 45, 100].filter(function (x) { return x !== d; }).map(td), 4).map(function (x) { return { t: x, v: x, dit: ditH(x) }; }), cols: 2, expl: 'De ' + t(h * 60 + m) + ' à ' + t(f) + ' : ' + td(d) + '. Rappel : 1 h = 60 min.' }; } },

    /* ===================== CM1 ===================== */
    { id: 'noel-cm1', niv: 'CM1', emoji: '🍬', titre: 'Problèmes de Noël', desc: 'Papillotes, ruban, repas de fête', gen: noel('CM1') },
    { id: 'fractions', niv: 'CM1', emoji: '🍕', titre: 'Les fractions', desc: 'Quelle part est coloriée ?',
      gen: function (R) { var d = R.un([2, 3, 4, 5, 6, 8, 10]), n = R.ent(1, d - 1); var c = [[n, d], [d, n], [n, d + 1], [d - n, d], [n + 1, d]].filter(function (x, i) { return i === 0 || x[0] !== n || x[1] !== d; });
        var vu = {}, l = []; c.forEach(function (x) { var k = x[0] + '/' + x[1]; if (!vu[k] && l.length < 4) { vu[k] = 1; l.push({ t: fr(x[0], x[1]), v: k }); } });
        return { cle: 'f' + n + '/' + d, vis: R.ent(0, 1) ? barre(n, d) : disque(n, d), q: 'Quelle fraction de la figure est coloriée ?', rep: n + '/' + d, choix: R.mel(l), expl: 'La figure est partagée en ' + d + ' parts égales (le dénominateur) et ' + n + ' sont coloriées (le numérateur).' + anFrac(n, d) }; } },
    { id: 'decimaux', niv: 'CM1', emoji: '🔢', titre: 'Écrire un nombre décimal', desc: 'Dixièmes et centièmes',
      gen: function (R) { var u = R.ent(0, 30), d = R.ent(0, 9), c = R.ent(1, 9), dixiemes = R.ent(0, 1) && d;
        if (dixiemes) return { cle: 'dx' + u + '.' + d, q: 'Comment écrit-on <b>' + u + ' unité' + (u > 1 ? 's' : '') + ' et ' + d + ' dixième' + (d > 1 ? 's' : '') + '</b> ?', rep: (u + d / 10).toFixed(1), choix: R.qcm((u + d / 10).toFixed(1), [(u + d / 100).toFixed(2), String(u * 10 + d), (u + d / 1000).toFixed(3), (u + 0.1 * d + 0.01).toFixed(2)], 4).map(function (x) { return { t: nb(x), v: x }; }), expl: 'Le chiffre des dixièmes est juste après la virgule.' };
        var v = (u + d / 10 + c / 100).toFixed(2);
        return { cle: 'dc' + v, q: 'Comment écrit-on <b>' + u + ' unité' + (u > 1 ? 's' : '') + (d ? ', ' + d + ' dixième' + (d > 1 ? 's' : '') : '') + ' et ' + c + ' centième' + (c > 1 ? 's' : '') + '</b> ?', rep: v, choix: R.qcm(v, [(u + c / 10 + d / 100).toFixed(2), (u + d / 100 + c / 1000).toFixed(3), u + '.' + d + '0' + c, (u + c / 100).toFixed(2) === v ? (u + c / 10).toFixed(1) : (u + c / 100).toFixed(2)], 4).map(function (x) { return { t: nb(x), v: x }; }), expl: 'Dixièmes : 1er chiffre après la virgule ; centièmes : 2e chiffre.' }; } },
    { id: 'frac-dec', niv: 'CM1', emoji: '🔁', titre: 'Fractions décimales', desc: '37/100, c\'est 0,37',
      gen: function (R) { var d = R.un([10, 100]), n = d === 10 ? R.ent(1, 39) : R.ent(1, 399); if (n % 10 === 0) n++; var v = n / d, s = dec(v);
        if (R.ent(0, 1)) return { cle: 'fd' + n + '/' + d, vis: fr(n, d) + ' = ?', q: 'Quel nombre décimal est égal à cette fraction ?', rep: s, choix: R.qcm(s, [dec(n / (d === 10 ? 100 : 10)), dec(n / 1000), String(n) + ',' + d], 4).map(function (x) { return { t: x, v: x }; }), expl: fr(n, d) + ' = ' + n + ' ' + (d === 10 ? 'dixième' : 'centième') + (n > 1 ? 's' : '') + ' = ' + s };
        return { cle: 'df' + n + '/' + d, vis: s + ' = ?', q: 'Quelle fraction est égale à ce nombre ?', rep: n + '/' + d, choix: R.mel([[n, d], [n, d === 10 ? 100 : 10], [n, 1000], [d, n]].map(function (x) { return { t: fr(x[0], x[1]), v: x[0] + '/' + x[1] }; })), expl: s + ' = ' + n + ' ' + (d === 10 ? 'dixième' : 'centième') + (n > 1 ? 's' : '') }; } },
    { id: 'comparer-dec', niv: 'CM1', emoji: '⚖️', titre: 'Comparer les décimaux', desc: '2,5 ou 2,45 : lequel est le plus grand ?',
      gen: function (R) { var u = R.ent(0, 20), a = R.ent(1, 9), b = R.ent(10, 99); if (Math.floor(b / 10) === a) b = (b + 13) % 90 + 10; if (b % 10 === 0) b += 1; var x = (u + a / 10).toFixed(1), y = (u + b / 100).toFixed(2), g = R.ent(0, 1); var grand = +x > +y ? x : y, petit = +x > +y ? y : x;
        return { cle: 'cd' + x + y + g, q: 'Touche le nombre le plus <b>' + (g ? 'grand' : 'petit') + '</b>.', rep: g ? grand : petit, choix: R.mel([x, y]).map(function (z) { return { t: nb(z), v: z }; }), expl: 'Écris-les avec autant de chiffres après la virgule : ' + nb(x) + '0 et ' + nb(y) + ', puis compare. Le nombre de chiffres ne compte pas !' }; } },
    { id: 'droite', niv: 'CM1', emoji: '📏', titre: 'La droite graduée', desc: 'Quel nombre montre la flèche ?',
      gen: function (R) { var a = R.ent(0, 9), k = R.ent(1, 9), v = (a + k / 10).toFixed(1); return { cle: 'dg' + v, vis: droite(a, 0.1, k), q: 'Quel nombre montre la flèche ?', rep: v, choix: R.qcm(v, [(a + k / 100).toFixed(2), (a + (k + 1) / 10).toFixed(1), (a + (k - 1) / 10).toFixed(1), a + k + ''], 4).map(function (x) { return { t: nb(x), v: x }; }), expl: 'Entre ' + a + ' et ' + (a + 1) + ', il y a 10 petits intervalles : chacun vaut un dixième (0,1).' }; } },
    { id: 'grands', niv: 'CM1', emoji: '🏔️', titre: 'Les grands nombres', desc: 'Des lettres aux chiffres',
      gen: function (R) { var n = R.un([R.ent(1001, 9999), R.ent(10001, 99999), R.ent(100001, 999999), R.ent(1000001, 9999999)]); if (R.ent(0, 1)) n = Math.floor(n / 100) * 100 + R.un([0, 1, 5, 10]); var s = String(n);
        var l = [n, +(s.slice(0, -3).replace(/0$/, '') + s.slice(-3)) || n + 1, +(s + '0'), +(s.slice(0, 1) + '0' + s.slice(1, -1))].filter(function (x) { return x > 0; });
        return { cle: 'gn' + n, q: 'Écris en chiffres : <b>' + R.lettres(n) + '</b>', dit: R.lettres(n), rep: n, choix: ch(R.qcm(n, l.concat([n + 1000, n - 100]), 4)), cols: 1, expl: 'Range par classes de 3 chiffres : millions, mille, unités. ' + nb(n) }; } },
    { id: 'fois10', niv: 'CM1', emoji: '✖️', titre: '× 10, × 100, ÷ 10', desc: 'Calcul mental avec les décimaux',
      gen: function (R) { var x = R.un([R.ent(2, 99), +(R.ent(11, 999) / 10).toFixed(1), +(R.ent(101, 999) / 100).toFixed(2)]), op = R.un(['×10', '×100', '÷10', '×1000']); var v = op === '×10' ? x * 10 : op === '×100' ? x * 100 : op === '×1000' ? x * 1000 : x / 10; v = +v.toFixed(4);
        return { cle: 'm' + x + op, vis: nb(x) + ' ' + op.replace('×', '× ').replace('÷', '÷ ') + ' = ?', q: 'Calcule.', rep: v, saisie: 'decimal', expl: op[0] === '×' ? 'Multiplier par ' + nb(op.slice(1)) + ' : chaque chiffre prend une valeur ' + nb(op.slice(1)) + ' fois plus grande, les chiffres se décalent ' + (op.length === 3 ? 'd\'un rang' : 'de ' + (op.length - 2) + ' rangs') + ' vers la gauche.' : 'Diviser par 10 : chaque chiffre prend une valeur 10 fois plus petite, les chiffres se décalent d\'un rang vers la droite.' }; } },
    { id: 'division', niv: 'CM1', emoji: '➗', titre: 'Division : quotient et reste', desc: '47 ÷ 5 = 9, reste 2',
      gen: function (R) { var d = R.ent(2, 9), q = R.ent(3, 12), r = R.ent(0, d - 1), n = d * q + r, quoi = R.ent(0, 1);
        return { cle: 'dv' + n + '/' + d + quoi, vis: n + ' ÷ ' + d, q: quoi ? 'Quel est le <b>reste</b> ?' : 'Quel est le <b>quotient</b> ?', rep: quoi ? r : q, saisie: 'nombre', expl: n + ' = ' + d + ' × ' + q + ' + ' + r + ' : quotient ' + q + ', reste ' + r + ' (le reste est toujours plus petit que ' + d + ').' + anSauts(d, q, r) }; } },
    { id: 'mesures', niv: 'CM1', emoji: '📐', titre: 'Les mesures', desc: 'km, m, cm, kg, g, L, cL',
      gen: function (R) { var t = R.un([['km', 'm', 1000], ['m', 'cm', 100], ['m', 'mm', 1000], ['cm', 'mm', 10], ['kg', 'g', 1000], ['L', 'cL', 100], ['L', 'mL', 1000], ['h', 'min', 60]]), a = R.ent(2, 9), v = a * t[2];
        return { cle: 'ms' + a + t[0] + t[1], vis: a + ' ' + t[0] + ' = ? ' + t[1], q: 'Combien de ' + t[1] + ' ?', rep: v, choix: ch(R.qcm(v, [a * 10, a * 100, a * 1000, a * 60, a * 10000].filter(function (x) { return x !== v; }), 4)), expl: '1 ' + t[0] + ' = ' + nb(t[2]) + ' ' + t[1] + ', donc ' + a + ' ' + t[0] + ' = ' + nb(v) + ' ' + t[1] + '.' }; } },
    { id: 'hasard', niv: 'CM1', emoji: '🎲', titre: 'Le hasard', desc: 'Impossible, probable, certain…',
      gen: function (R) { var t = R.ent(0, 5);
        if (t === 0) { var d = R.un(DE); return { cle: 'de' + d[0], vis: '<span style="font-size:60px">' + (/pièce/.test(d[0]) ? '🪙' : '🎲') + '</span>', q: esc(d[0]), rep: d[1], choix: R.qcm(d[1], R.mel(PROBA), 4).map(function (x) { return { t: x, v: x }; }), cols: 1, expl: esc(d[2]) }; }
        var c = R.mel(COUL.slice());
        if (t === 1) { var n = R.mel([1, 2, 3, 4, 5, 6]).slice(0, 3), m = Math.max.apply(null, n), b = [];
          n.forEach(function (k, i) { for (var j = 0; j < k; j++) b.push(c[i][0]); });
          return { cle: 'hm' + n.join('-'), vis: sac(R.mel(b)), q: 'On tire une boule sans regarder. Quelle couleur a le plus de chances de sortir ?', rep: c[n.indexOf(m)][1], choix: c.slice(0, 3).map(function (x) { return { t: x[0] + ' ' + x[1], v: x[1] }; }), cols: 1, expl: 'Il y a ' + m + ' boules ' + c[n.indexOf(m)][1] + 's, plus que de chaque autre couleur.' }; }
        var cas = R.un(PROBA), X = c[0], bag = [], tot, nx;
        if (cas === 'certain') { nx = R.ent(3, 8); tot = nx; }
        else if (cas === 'impossible') { tot = R.ent(4, 9); nx = 0; }
        else if (cas === 'une chance sur deux') { nx = R.ent(2, 5); tot = 2 * nx; }
        else if (cas === 'probable') { tot = R.ent(5, 10); nx = R.ent(Math.ceil(3 * tot / 4), tot - 1); }
        else { tot = R.ent(5, 10); nx = R.ent(1, Math.floor(tot / 4)); }
        for (var i = 0; i < nx; i++) bag.push(X[0]);
        for (var j = nx; j < tot; j++) bag.push(c[1 + (j % 2 && tot - nx > 1 ? 1 : 0)][0]);
        return { cle: 'hs' + cas + nx + '/' + tot, vis: sac(R.mel(bag)), q: 'On tire une boule au hasard dans ce sac. Tirer une boule ' + X[1] + ', c\'est…', rep: cas, choix: R.qcm(cas, R.mel(PROBA), 4).map(function (x) { return { t: x, v: x }; }), cols: 1,
          expl: nx + ' boule' + (nx > 1 ? 's' : '') + ' ' + X[1] + (nx > 1 ? 's' : '') + ' sur ' + tot + ' : ' + { impossible: 'il n\'y en a aucune, cela ne peut pas arriver.', certain: 'toutes les boules sont ' + X[1] + 's, cela arrive à coup sûr.', 'une chance sur deux': 'exactement la moitié des boules.', probable: 'presque toutes les boules, cela a beaucoup de chances d\'arriver.', 'peu probable': 'très peu de boules, cela a peu de chances d\'arriver.' }[cas] }; } },
    { id: 'nombre-cache', niv: 'CM1', emoji: '🕵️', titre: 'Le nombre caché', desc: 'Égalités à trou, programmes de calcul',
      gen: function (R) { var t = R.ent(0, 3), k, n, a;
        if (t === 0) { k = R.un([10, 100, 1000]); n = R.ent(3, 99); return R.ent(0, 1) ? { cle: 'eg' + n + 'x' + k, q: '<b>? × ' + nb(k) + ' = ' + nb(n * k) + '</b><br>Quel est le nombre caché ?', rep: n, saisie: 'nombre', expl: nb(n) + ' × ' + nb(k) + ' = ' + nb(n * k) } : { cle: 'ek' + n + 'x' + k, q: '<b>' + nb(n) + ' × ? = ' + nb(n * k) + '</b><br>Quel est le nombre caché ?', rep: k, saisie: 'nombre', expl: nb(n) + ' × ' + nb(k) + ' = ' + nb(n * k) }; }
        if (t === 1) { n = R.ent(11, 40); a = R.ent(1, 9); return { cle: 'pc' + n + '+' + a, q: 'Programme de calcul :<br>Je choisis <b>' + n + '</b>.<br>Je le multiplie par 5.<br>J\'ajoute ' + a + '.<br>Quel nombre est-ce que j\'obtiens ?', rep: 5 * n + a, saisie: 'nombre', expl: n + ' × 5 = ' + 5 * n + ', puis ' + 5 * n + ' + ' + a + ' = ' + (5 * n + a) + '.' }; }
        if (t === 2) { k = R.un([10, 100]); n = R.ent(3, 60); a = R.ent(1, 9); return { cle: 'pi' + n + 'x' + k + '+' + a, q: 'Je pense à un nombre. Je le multiplie par ' + k + ', puis j\'ajoute ' + a + ' : j\'obtiens <b>' + nb(n * k + a) + '</b>.<br>Quel est mon nombre ?', rep: n, saisie: 'nombre', expl: 'On remonte le programme : ' + nb(n * k + a) + ' − ' + a + ' = ' + nb(n * k) + ', puis ' + nb(n * k) + ' ÷ ' + k + ' = ' + n + '.' }; }
        n = R.ent(3, 19); k = R.un([5, 10]); a = R.ent(1, 9); return { cle: 'le' + n + 'x' + k + '+' + a, q: 'On sait que <b>n = ' + n + '</b>.<br>Combien vaut <b>' + k + ' × n + ' + a + '</b> ?', rep: k * n + a, saisie: 'nombre', expl: k + ' × ' + n + ' = ' + k * n + ', puis + ' + a + ' = ' + (k * n + a) + '. La lettre n remplace un nombre.' }; } },

    { id: 'durees', niv: 'CM1', emoji: '⏱️', titre: 'Heures et durées', desc: 'À quelle heure ça finit ?',
      gen: function (R) { var h = R.ent(8, 18), m = R.un([0, 10, 15, 20, 30, 35, 40, 45, 50]), dh = R.ent(0, 2), dm = R.un([15, 20, 30, 40, 45, 50]); var f = h * 60 + m + dh * 60 + dm; var t = function (x) { var hh = Math.floor(x / 60), mm = x % 60; return hh + ' h ' + (mm < 10 ? '0' : '') + mm; };
        var ac = R.un([['Le film', 'il'], ['Le match', 'il'], ['La balade', 'elle'], ['Le spectacle', 'il'], ['La promenade en bateau', 'elle']]), act = ac[0];
        return { cle: 'du' + h + m + dh + dm, q: act + ' commence à <b>' + t(h * 60 + m) + '</b> et dure <b>' + (dh ? dh + ' h ' : '') + dm + ' min</b>. À quelle heure finit-' + ac[1] + ' ?', rep: t(f), choix: R.qcm(t(f), [t(f - 60), t(h * 60 + m + dh * 100 + dm), t(f + 10), t(f - 40)], 4).map(function (x) { return { t: x, v: x }; }), expl: 'On ajoute d\'abord les heures, puis les minutes ; 60 minutes font une heure.' }; } },
    { id: 'perimetre', niv: 'CM1', emoji: '🟦', titre: 'Périmètre et aire', desc: 'Le tour et la surface',
      gen: function (R) { var L = R.ent(3, 9), l = R.ent(2, Math.min(L, 5)); if (R.ent(0, 1)) return { cle: 'pe' + L + 'x' + l, vis: rectangle(L, l), q: 'Quel est le <b>périmètre</b> de ce rectangle ?', rep: 2 * (L + l), choix: R.qcm(2 * (L + l), [L * l, L + l, 2 * L + l, 2 * (L + l) + 2].filter(function (x) { return x !== 2 * (L + l); }), 4).map(function (x) { return { t: x + ' cm', v: x }; }), expl: 'Périmètre = le tour : ' + L + ' + ' + l + ' + ' + L + ' + ' + l + ' = ' + 2 * (L + l) + ' cm.' + anTour(L, l) };
        return { cle: 'ai' + L + 'x' + l, vis: rectangle(L, l, true), q: 'Combien de carreaux mesure l\'<b>aire</b> de ce rectangle ?', rep: L * l, saisie: 'nombre', expl: l + ' rangées de ' + L + ' carreaux : ' + l + ' × ' + L + ' = ' + L * l + '.' + anRangees(L, l) }; } },

    /* ===================== CM2 ===================== */
    { id: 'noel-cm2', niv: 'CM2', emoji: '🍰', titre: 'Problèmes de Noël', desc: 'Bûche, soldes et traîneau', gen: noel('CM2') },
    { id: 'fraction-de', niv: 'CM2', emoji: '🍫', titre: 'Fraction d\'une quantité', desc: 'Les 3/4 de 20, c\'est combien ?',
      gen: function (R) { var d = R.un([2, 3, 4, 5, 10]), n = R.ent(1, d - 1), k = R.ent(2, 12), q = d * k;
        return { cle: 'fq' + n + '/' + d + 'x' + q, vis: fr(n, d) + ' de ' + q, q: n === 1 ? 'Combien fait ' + n + '/' + d + ' de ' + q + ' ?' : 'Combien font les ' + n + '/' + d + ' de ' + q + ' ?', dit: n === 1 ? 'Combien fait ' + ditFr(n, d) + ' de ' + q + ' ?' : 'Combien font les ' + ditFr(n, d) + ' de ' + q + ' ?', rep: n * k, saisie: 'nombre', expl: 'On partage ' + q + ' en ' + d + ' : ' + q + ' ÷ ' + d + ' = ' + k + ', puis on en prend ' + n + ' : ' + n + ' × ' + k + ' = ' + n * k + '.' + anFracDe(n, d, q) }; } },
    { id: 'proportion', niv: 'CM2', emoji: '🛒', titre: 'La proportionnalité', desc: '3 cahiers pour 6 euros, et 6 cahiers ?',
      gen: function (R) { var o = R.un([['cahiers', 'coûtent', '€'], ['gâteaux', 'demandent', 'œufs'], ['tours de piste', 'durent', 'minutes'], ['bouteilles', 'contiennent', 'litres']]), a = R.ent(2, 5), u = R.ent(2, 9), f = R.un([2, 3, 4, 5, 10]), b = a * f;
        return { cle: 'pr' + o[0] + a + 'x' + u + 'x' + f, q: a + ' ' + o[0] + ' ' + o[1] + ' <b>' + a * u + ' ' + o[2] + '</b>. Combien pour <b>' + b + ' ' + o[0] + '</b> ?', rep: b * u, saisie: 'nombre', expl: b + ' ' + o[0] + ', c\'est ' + f + ' fois plus que ' + a + ', donc ' + f + ' × ' + a * u + ' = ' + b * u + ' ' + o[2] + '.' }; } },
    { id: 'pourcentages', niv: 'CM2', emoji: '💯', titre: 'Les pourcentages', desc: '50 %, 25 %, 10 % d\'un nombre',
      gen: function (R) { var p = R.un([50, 25, 10, 20, 75]), n = R.un([20, 40, 60, 80, 100, 120, 200, 300, 400]), rep = n * p / 100;
        return { cle: 'pc' + p + 'x' + n, vis: p + ' % de ' + n, q: 'Combien font ' + p + ' % de ' + n + ' ?', rep: rep, saisie: 'nombre', expl: { 50: '50 % = la moitié', 25: '25 % = le quart', 10: '10 % = un dixième', 20: '20 % = un cinquième', 75: '75 % = les trois quarts' }[p] + ' : ' + rep + '.' + anFracDe({ 50: 1, 25: 1, 10: 1, 20: 1, 75: 3 }[p], { 50: 2, 25: 4, 10: 10, 20: 5, 75: 4 }[p], n, p + ' % de ' + n + ' = ' + rep) }; } },
    { id: 'arrondir', niv: 'CM2', emoji: '🎯', titre: 'Arrondir un décimal', desc: 'À l\'unité la plus proche',
      gen: function (R) { var u = R.ent(0, 49), d = R.ent(0, 9), c = R.ent(1, 9), x = +(u + d / 10 + c / 100).toFixed(2); if (d === 5 && c === 0) c = 1, x = +(u + 0.51).toFixed(2); var rep = Math.round(x);
        return { cle: 'ar' + x, vis: nb(x.toFixed(2)), q: 'Quel est l\'arrondi de ce nombre <b>à l\'unité</b> ?', rep: rep, choix: ch(R.qcm(rep, [u, u + 1, u + 2, u > 0 ? u - 1 : 3], 4)), cols: 2, expl: 'On regarde le chiffre des dixièmes : ' + d + (d >= 5 ? ' (5 ou plus), on arrondit au-dessus : ' : ' (moins de 5), on garde l\'unité : ') + rep + '.' }; } },
    { id: 'tres-grands', niv: 'CM2', emoji: '🌍', titre: 'Les très grands nombres', desc: 'Les millions et plus',
      gen: function (R) { var n = R.ent(10, 999) * 1000000 + R.un([0, R.ent(1, 999) * 1000, R.ent(1, 999) * 1000 + R.ent(1, 999)]); var s = String(n);
        var l = [n, +(s.slice(0, -6) + '000' + s.slice(-6)), Math.floor(n / 1000), n + 100000, +(s.replace(/^(\d)(\d)/, '$2$1')) || n + 1].filter(function (x) { return x > 0 && x !== n; });
        return { cle: 'tg' + n, q: 'Écris en chiffres : <b>' + R.lettres(n) + '</b>', dit: R.lettres(n), rep: n, choix: ch(R.qcm(n, l, 4)), cols: 1, expl: nb(n) + ' : classe des millions, puis des mille, puis des unités.' }; } },
    { id: 'angles', niv: 'CM2', emoji: '📐', titre: 'Les angles', desc: 'Droit, aigu ou obtus ?',
      gen: function (R) { var deg = R.un([90, 90, R.ent(25, 70), R.ent(110, 160)]), rep = deg === 90 ? 'droit' : deg < 90 ? 'aigu' : 'obtus';
        return { cle: 'an' + deg, vis: angle(deg), q: 'Cet angle est-il droit, aigu ou obtus ?', rep: rep, choix: ['droit', 'aigu', 'obtus'].map(function (x) { return { t: x, v: x }; }), cols: 1, expl: 'Droit : comme le coin d\'une feuille. Aigu : plus petit (plus « pointu »). Obtus : plus grand, plus ouvert. Celui-ci mesure environ ' + deg + '°.' }; } },
    { id: 'aires', niv: 'CM2', emoji: '🟩', titre: 'Aires en cm²', desc: 'Carré, rectangle, triangle rectangle',
      gen: function (R) { var L = R.ent(3, 12), l = R.ent(2, 9), t = R.ent(0, 2);
        if (t === 0) return { cle: 'aR' + L + 'x' + l, vis: rectangle(L, l), q: 'Quelle est l\'aire de ce rectangle ?', rep: L * l, choix: R.qcm(L * l, [2 * (L + l), L + l, L * l + L, L * l - l].filter(function (x) { return x !== L * l; }), 4).map(function (x) { return { t: x + ' cm²', v: x }; }), expl: 'Aire du rectangle = longueur × largeur = ' + L + ' × ' + l + ' = ' + L * l + ' cm².' + anRangees(L, l) };
        if (t === 1) return { cle: 'aC' + l, vis: rectangle(l, l), q: 'Quelle est l\'aire de ce carré ?', rep: l * l, choix: R.qcm(l * l, [4 * l, 2 * l, l * l + l, (l + 1) * (l + 1)].filter(function (x) { return x !== l * l; }), 4).map(function (x) { return { t: x + ' cm²', v: x }; }), expl: 'Aire du carré = côté × côté = ' + l + ' × ' + l + ' = ' + l * l + ' cm².' + anRangees(l, l) };
        L = 2 * R.ent(2, 6); return { cle: 'aT' + L + 'x' + l, q: 'Un triangle rectangle a deux côtés de l\'angle droit de <b>' + L + ' cm</b> et <b>' + l + ' cm</b>. Quelle est son aire ?', rep: L * l / 2, choix: R.qcm(L * l / 2, [L * l, L + l, L * l / 2 + l, L * l / 4].filter(function (x) { return x !== L * l / 2 && x % 1 === 0; }), 4).map(function (x) { return { t: x + ' cm²', v: x }; }), cols: 2, expl: 'C\'est la moitié d\'un rectangle de ' + L + ' sur ' + l + ' : ' + L + ' × ' + l + ' ÷ 2 = ' + L * l / 2 + ' cm².' }; } },
    { id: 'conversions-temps', niv: 'CM2', emoji: '⏳', titre: 'Convertir les durées', desc: 'Heures, minutes, secondes, siècles',
      gen: function (R) { var t = R.ent(0, 3), a, rep, q, ex;
        if (t === 0) { a = R.ent(1, 4); var m = R.un([10, 15, 20, 30, 45]); rep = a * 60 + m; q = 'Combien de minutes dans <b>' + a + ' h ' + m + ' min</b> ?'; ex = a + ' × 60 + ' + m + ' = ' + rep + ' min.'; }
        else if (t === 1) { rep = R.ent(2, 5); var r = R.un([0, 10, 30]); a = rep * 60 + r; q = 'Combien d\'heures <b>entières</b> dans <b>' + a + ' min</b> ?'; ex = a + ' min = ' + rep + ' h' + (r ? ' ' + r + ' min' : '') + ' (60 min par heure).'; }
        else if (t === 2) { a = R.ent(2, 5); rep = a * 60; q = 'Combien de secondes dans <b>' + a + ' min</b> ?'; ex = '1 min = 60 s, donc ' + a + ' min = ' + rep + ' s.'; }
        else { a = R.ent(5, 20) * 100 + R.ent(1, 99); rep = Math.floor(a / 100) + 1; q = 'L\'année <b>' + a + '</b> est dans quel siècle ? (écris le numéro)'; ex = 'Le ' + rep + 'e siècle va de ' + ((rep - 1) * 100 + 1) + ' à ' + rep * 100 + '.'; }
        return { cle: 'ct' + t + a, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    /* ===================== CM1 (06/12, « étoffe les jeux, surtout ceux du CM1 ») : ajoutés en fin de liste ===================== */
    { id: 'cercle', niv: 'CM1', emoji: '⭕', titre: 'Le cercle', desc: 'Centre, rayon, diamètre',
      gen: function (R) { var t = R.ent(0, 3);
        if (t === 0) { var ty = R.un(['rayon', 'diamètre', 'corde']), a = R.ent(0, 35) * 10; return { cle: 'ce' + ty + a, vis: cercle(ty, a), q: 'Le segment rouge est-il un rayon ou un diamètre du cercle de centre O ?', rep: ty === 'corde' ? 'ni l\'un ni l\'autre' : ty, choix: ['rayon', 'diamètre', 'ni l\'un ni l\'autre'].map(function (x) { return { t: x, v: x }; }), cols: 1, expl: { rayon: 'Il va du centre O jusqu\'au cercle : c\'est un rayon.', 'diamètre': 'Il va d\'un bord à l\'autre en passant par le centre O : c\'est un diamètre.', corde: 'Il va d\'un point du cercle à un autre sans passer par le centre : ce n\'est ni un rayon, ni un diamètre (on l\'appelle une corde).' }[ty] }; }
        if (t === 1) { var r = R.ent(2, 15); return { cle: 'cr' + r, vis: cercle('rayon', R.ent(0, 35) * 10), q: 'Le rayon de ce cercle mesure <b>' + r + ' cm</b>. Combien mesure son diamètre (en cm) ?', rep: 2 * r, saisie: 'nombre', expl: 'Le diamètre vaut 2 rayons : ' + r + ' × 2 = ' + 2 * r + ' cm.' }; }
        if (t === 2) { var d = 2 * R.ent(2, 15); return { cle: 'cd' + d, vis: cercle('diamètre', R.ent(0, 17) * 10), q: 'Le diamètre de ce cercle mesure <b>' + d + ' cm</b>. Combien mesure son rayon (en cm) ?', rep: d / 2, saisie: 'nombre', expl: 'Le rayon est la moitié du diamètre : ' + d + ' ÷ 2 = ' + d / 2 + ' cm.' }; }
        var v = R.un([['Tous les points d\'un cercle sont à la même distance…', 'du centre', ['du diamètre', 'du rayon', 'du bord']], ['Pour tracer un cercle, on utilise…', 'un compas', ['une équerre', 'un rapporteur', 'une gomme']], ['Un diamètre passe toujours par…', 'le centre', ['le rayon', 'un sommet', 'un angle droit']], ['Le diamètre est…', 'le double du rayon', ['la moitié du rayon', 'égal au rayon', 'le triple du rayon']], ['Le cercle avec l\'intérieur colorié s\'appelle…', 'un disque', ['un rond', 'un carré', 'un rayon']]]);
        return { cle: 'cv' + v[0], q: v[0], rep: v[1], choix: R.mel([v[1]].concat(v[2])).map(function (x) { return { t: x, v: x }; }), cols: 1, expl: 'Réponse : ' + v[1] + '.' }; } },
    { id: 'figures', niv: 'CM1', emoji: '🔷', titre: 'Triangles et quadrilatères', desc: 'Carré, rectangle, losange, triangles',
      gen: function (R) { var noms = Object.keys(FIGURES);
        if (R.ent(0, 2)) { var n = R.un(noms), rot = n === 'carré' ? R.un([0, 20, 45]) : R.un([0, 0, 15, -15]), tri = /triangle/.test(n), autres = noms.filter(function (x) { return x !== n && /triangle/.test(x) === tri; });
          return { cle: 'fg' + n + rot, vis: figure(n, rot), q: 'Quel est le nom le plus précis de cette figure ? (Petits traits rouges : côtés de même longueur. Petit carré : angle droit.)', dit: 'Quel est le nom le plus précis de cette figure ? Regarde les petits traits rouges et les angles droits.', rep: n, choix: R.mel([n].concat(R.tirer(autres, tri ? 2 : 2))).map(function (x) { return { t: x, v: x, dit: FIGURES[x][0] }; }), cols: 1, expl: 'C\'est ' + FIGURES[n][0] + ' : ' + { 'carré': 'il a 4 côtés de même longueur et 4 angles droits, même s\'il est penché. Un carré est un rectangle et un losange particulier.', 'rectangle': 'il a 4 angles droits et ses côtés opposés ont la même longueur.', 'losange': 'il a 4 côtés de même longueur, sans angle droit.', 'triangle équilatéral': 'il a 3 côtés de même longueur.', 'triangle isocèle': 'il a seulement 2 côtés de même longueur.', 'triangle rectangle': 'il a un angle droit.' }[n] }; }
        var d = R.un(DEFS_FIG); return { cle: 'fd' + d[0], q: esc(d[0]) + ' Qui suis-je ?', rep: d[1], choix: R.mel([d[1]].concat(R.tirer(noms, 3, d[1]))).map(function (x) { return { t: x, v: x, dit: FIGURES[x][0] }; }), cols: 1, expl: 'C\'est ' + FIGURES[d[1]][0] + '.' }; } },
    { id: 'droites', niv: 'CM1', emoji: '✚', titre: 'Parallèles ou perpendiculaires ?', desc: 'Reconnaître deux droites',
      gen: function (R) { if (R.ent(0, 4)) { var ty = R.un(['parallèles', 'perpendiculaires', 'ni l\'un ni l\'autre']), rot = R.ent(0, 17) * 10;
          return { cle: 'dr' + ty + rot, vis: deuxDroites(ty, rot), q: 'Ces deux droites sont-elles parallèles ou perpendiculaires ?', rep: ty, choix: ['parallèles', 'perpendiculaires', 'ni l\'un ni l\'autre'].map(function (x) { return { t: x, v: x }; }), cols: 1, expl: { 'parallèles': 'Elles ne se coupent jamais : l\'écart entre elles reste le même. Elles sont parallèles.', perpendiculaires: 'Elles se coupent en formant un angle droit (vérifie avec ton équerre) : elles sont perpendiculaires.', "ni l'un ni l'autre": 'Elles se coupent, mais pas en formant un angle droit : elles ne sont ni parallèles, ni perpendiculaires.' }[ty] }; }
        var v = R.un([['Deux droites perpendiculaires se coupent en formant…', 'un angle droit', ['un angle aigu', 'un cercle', 'rien du tout']], ['Deux droites parallèles…', 'ne se coupent jamais', ['se coupent en angle droit', 'se coupent une fois', 'forment un triangle']], ['Pour vérifier un angle droit, on utilise…', 'une équerre', ['un compas', 'une gomme', 'un taille-crayon']], ['Dans un rectangle, deux côtés qui se suivent sont…', 'perpendiculaires', ['parallèles', 'de même longueur', 'courbes']], ['Dans un rectangle, deux côtés opposés sont…', 'parallèles', ['perpendiculaires', 'sécants', 'courbes']]]);
        return { cle: 'dv' + v[0], q: v[0], rep: v[1], choix: R.mel([v[1]].concat(v[2])).map(function (x) { return { t: x, v: x }; }), cols: 1, expl: 'Réponse : ' + v[1] + '.' }; } },
    { id: 'symetrie-axe', niv: 'CM1', emoji: '🦋', titre: 'Axes de symétrie', desc: 'Axe de symétrie, figure à compléter',
      gen: function (R) { var t = R.ent(0, 3), n = 8;
        if (t === 3) { var a = R.un(AXES); return { cle: 'sa' + a[0], q: 'Combien d\'axes de symétrie a ' + a[0] + ' ?', rep: String(a[1]), choix: ['1', '2', '3', '4', 'une infinité'].map(function (x) { return { t: x, v: x }; }), cols: 2, expl: a[0].charAt(0).toUpperCase() + a[0].slice(1) + (a[1] === 'une infinité' ? ' a une infinité d\'axes' : ' a ' + a[1] + ' axe' + (a[1] === 1 ? '' : 's')) + ' de symétrie. ' + a[2] }; }
        var vert = R.ent(0, 1), g = demiForme(R, n), sym = g.map(function (p) { return [n - 1 - p[0], p[1]]; }), tout = g.concat(sym);
        var conv = function (l) { return vert ? l : l.map(function (p) { return [p[1], p[0]]; }); };
        if (t === 2) { var k = R.ent(1, Math.min(3, sym.length - 1)), vus = R.tirer(sym, sym.length - k);
          return { cle: 'sc' + vert + JSON.stringify(g) + k, vis: symQuad(conv(g.concat(vus)), vert, n), q: 'Combien de carreaux faut-il encore colorier pour que la figure soit symétrique par rapport à la droite rouge ?', rep: k, saisie: 'nombre', expl: 'Chaque carreau a son « reflet » de l\'autre côté de l\'axe, à la même distance. Il en manque ' + k + '.' }; }
        var ok = R.ent(0, 1);
        if (!ok) { var j = R.ent(0, sym.length - 1), p = sym[j], libres = [[0, 1], [0, -1], [1, 0]].map(function (d) { return [p[0] + d[0], p[1] + d[1]]; }).filter(function (q) { return q[0] >= n / 2 && q[0] < n && q[1] >= 0 && q[1] < n && !tout.some(function (r) { return r[0] === q[0] && r[1] === q[1]; }); });
          if (libres.length) { tout = g.concat(sym.slice(0, j), sym.slice(j + 1), [R.un(libres)]); } else ok = 1; }
        return { cle: 'so' + vert + ok + JSON.stringify(tout), vis: symQuad(conv(tout), vert, n), q: 'Cette figure est-elle symétrique par rapport à la droite rouge ?', rep: ok ? 'oui' : 'non', choix: [{ t: 'oui', v: 'oui' }, { t: 'non', v: 'non' }], cols: 2, expl: ok ? 'Oui : si on plie le long de la droite rouge, les deux moitiés se superposent exactement.' : 'Non : en pliant le long de la droite rouge, un carreau ne tombe pas sur son reflet.' }; } },
    { id: 'patron-cube', niv: 'CM1', emoji: '🧊', titre: 'Le patron du cube', desc: 'Ce dessin se plie-t-il en cube ?',
      gen: function (R) { var cel, ok = R.ent(0, 1), e = 0;
        if (ok && R.ent(0, 1)) { var a = R.ent(0, 3), b = R.ent(0, 3); cel = [[0, 1], [1, 1], [2, 1], [3, 1], [a, 0], [b, 2]]; }
        else do { cel = hexomino(R); } while (estPatron(cel) !== !!ok && e++ < 400);
        ok = estPatron(cel);
        return { cle: 'pc' + JSON.stringify(cel.slice().sort()), vis: patron(cel), q: 'Peut-on plier ce dessin pour fabriquer un cube ?', rep: ok ? 'oui' : 'non', choix: [{ t: 'oui', v: 'oui' }, { t: 'non', v: 'non' }], cols: 2, expl: ok ? 'Oui : c\'est un patron de cube. En pliant, les 6 carrés deviennent les 6 faces sans se chevaucher.' : 'Non : en pliant, deux carrés se retrouveraient l\'un sur l\'autre et une face resterait vide. Astuce : un patron de cube n\'a jamais 4 carrés en « gros carré », ni plus de 4 carrés alignés.' }; } },
    { id: 'multiples', niv: 'CM1', emoji: '🔟', titre: 'Multiples et diviseurs', desc: 'Multiples de 2, 5, 10 ; divise-t-il ?',
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var k = R.un([2, 5, 10]), bon, l = [];
          do { bon = R.ent(11, 999); } while (bon % k);
          var test = function (x) { return x % k !== 0; };
          while (l.length < 3) { var x = R.ent(11, 999); if (test(x) && l.indexOf(x) < 0) l.push(x); }
          return { cle: 'mu' + k + bon, q: 'Quel nombre est un multiple de <b>' + k + '</b> ?', rep: bon, choix: ch(R.mel([bon].concat(l))), cols: 2, expl: { 2: 'Un multiple de 2 se termine par 0, 2, 4, 6 ou 8.', 5: 'Un multiple de 5 se termine par 0 ou 5.', 10: 'Un multiple de 10 se termine par 0.' }[k] + ' ' + nb(bon) + ' = ' + k + ' × ' + nb(bon / k) + '.' }; }
        var k2 = R.ent(3, 9), q = R.ent(3, 12), r = R.un([0, 0, R.ent(1, k2 - 1)]), a = k2 * q + r, oui = r === 0;
        var ex = oui ? a + ' = ' + k2 + ' × ' + q + ' : ' + (t === 1 ? a + ' est un multiple de ' + k2 + '.' : k2 + ' est un diviseur de ' + a + '.') : a + ' = ' + k2 + ' × ' + q + ' + ' + r + ' : il reste ' + r + ', donc ' + (t === 1 ? a + ' n\'est pas un multiple de ' + k2 + '.' : k2 + ' n\'est pas un diviseur de ' + a + '.');
        return { cle: 'md' + t + k2 + '-' + a, q: t === 1 ? a + ' est-il un multiple de ' + k2 + ' ?' : k2 + ' est-il un diviseur de ' + a + ' ?', rep: oui ? 'oui' : 'non', choix: [{ t: 'oui', v: 'oui' }, { t: 'non', v: 'non' }], cols: 2, expl: ex }; } },
    { id: 'fractions-plus', niv: 'CM1', emoji: '🥧', titre: 'Fractions plus grandes que 1', desc: '7/4 = 1 + 3/4, entre 1 et 2',
      gen: function (R) { var d = R.un([2, 3, 4, 5, 10]), e = R.ent(1, 3), r = R.ent(1, d - 1), n = e * d + r, t = R.ent(0, 2), barres = '';
        for (var i = 0; i <= e; i++) barres += '<div style="height:30px;overflow:hidden;margin:3px auto;width:308px">' + barre(i < e ? d : r, d).replace('viewBox="0 0 308 68"', 'viewBox="0 4 308 60" preserveAspectRatio="none" height="30"') + '</div>';
        if (t === 0) { var it = function (a) { return 'entre ' + a + ' et ' + (a + 1); }; return { cle: 'fe' + n + '/' + d, vis: '<div style="font-size:40px">' + fr(n, d) + '</div>', q: 'Entre quels nombres entiers se trouve cette fraction ?', dit: 'Entre quels nombres entiers se trouve ' + ditFr(n, d) + ' ?', rep: it(e), choix: R.qcm(it(e), [it(e + 1), it(e - 1 >= 0 ? e - 1 : e + 2), it(e + 2)], 4).map(function (x) { return { t: x, v: x }; }), cols: 1, expl: fr(n, d) + ' = ' + fr(e * d, d) + ' + ' + fr(r, d) + ' = ' + e + ' + ' + fr(r, d) + ' : c\'est plus que ' + e + ' et moins que ' + (e + 1) + '.' }; }
        if (t === 1) { var l = [[r, d], [n, d], [d - r, d], [r, d + 1]].filter(function (x, i) { return i === 0 || x[0] !== r || x[1] !== d; }), vu = {}, cs = []; l.forEach(function (x) { var k = x[0] + '/' + x[1]; if (!vu[k]) { vu[k] = 1; cs.push({ t: fr(x[0], x[1]), v: k }); } });
          return { cle: 'fs' + n + '/' + d, vis: barres + '<div style="font-size:30px;margin-top:6px">' + fr(n, d) + ' = ' + e + ' + ?</div>', q: 'Complète : quelle fraction manque ?', dit: ditFr(n, d) + ', c\'est ' + e + ' plus combien ?', rep: r + '/' + d, choix: R.mel(cs), cols: 2, expl: e + ' = ' + fr(e * d, d) + ', et ' + fr(n, d) + ' − ' + fr(e * d, d) + ' = ' + fr(r, d) + '.' }; }
        var k = R.ent(2, 5), nom = { 2: 'demis', 3: 'tiers', 4: 'quarts', 5: 'cinquièmes', 10: 'dixièmes' }[d];
        return { cle: 'fc' + k + d, q: 'Combien de <b>' + nom + '</b> dans <b>' + k + '</b> unités ?', rep: k * d, saisie: 'nombre', expl: 'Dans 1 unité, il y a ' + d + ' ' + nom + ', donc dans ' + k + ' unités : ' + k + ' × ' + d + ' = ' + k * d + '. ' + k + ' = ' + fr(k * d, d) + '.' }; } },
    { id: 'diagrammes', niv: 'CM1', emoji: '📊', titre: 'Lire un diagramme', desc: 'Diagramme en barres d\'une enquête',
      gen: function (R) { var s = R.un(SONDAGES), cats = R.tirer(s[2], R.ent(4, 5)), vals = [], t = R.ent(0, 3);
        while (vals.length < cats.length) { var v = R.ent(2, 12); if (vals.indexOf(v) < 0) vals.push(v); }
        var vis = diagramme(cats, vals) + '<div style="font-size:14px;opacity:.8">Nombre d\'élèves de la classe par ' + s[0] + ' préféré</div>', i = R.ent(0, cats.length - 1), j = (i + R.ent(1, cats.length - 1)) % cats.length, C = function (c) { return c[0] + ' ' + c[1]; };
        if (t === 0) return { cle: 'dg0' + cats.map(C) + vals + i, vis: vis, q: 'Combien d\'élèves ' + s[1] + ' ' + cats[i][1] + ' ' + cats[i][0] + ' ?', dit: 'Combien d\'élèves ' + s[1] + ' ' + cats[i][1] + ' ?', rep: vals[i], saisie: 'nombre', expl: 'On suit le haut de la barre ' + cats[i][0] + ' jusqu\'à l\'axe des nombres : ' + vals[i] + '.' };
        if (t === 1) { var g = R.ent(0, 1), m = (g ? Math.max : Math.min).apply(null, vals), k = vals.indexOf(m); return { cle: 'dg1' + cats.map(C) + vals + g, vis: vis, q: 'Quel ' + s[0] + ' a été <b>' + (g ? 'le plus' : 'le moins') + '</b> choisi ?', rep: cats[k][1], choix: cats.map(function (c) { return { t: c[0] + ' ' + c[1], v: c[1], dit: c[1] }; }), cols: 2, expl: 'C\'est la barre la plus ' + (g ? 'haute' : 'basse') + ' : ' + C(cats[k]) + ' (' + m + ').' }; }
        if (t === 2) { var a = Math.max(vals[i], vals[j]), b = Math.min(vals[i], vals[j]), ia = vals.indexOf(a), ib = vals.indexOf(b); return { cle: 'dg2' + cats.map(C) + vals + ia + ib, vis: vis, q: 'Combien d\'élèves de plus ont choisi ' + cats[ia][1] + ' ' + cats[ia][0] + ' plutôt que ' + cats[ib][1] + ' ' + cats[ib][0] + ' ?', dit: 'Combien d\'élèves de plus ont choisi ' + cats[ia][1] + ' plutôt que ' + cats[ib][1] + ' ?', rep: a - b, saisie: 'nombre', expl: a + ' − ' + b + ' = ' + (a - b) + '.' }; }
        var tot = vals.reduce(function (x, y) { return x + y; }, 0); return { cle: 'dg3' + cats.map(C) + vals, vis: vis, q: 'Combien d\'élèves ont répondu à l\'enquête en tout ?', rep: tot, saisie: 'nombre', expl: 'On additionne toutes les barres : ' + vals.join(' + ') + ' = ' + tot + '.' }; } },
    { id: 'masses', niv: 'CM1', emoji: '⚖️', titre: 'Masses et contenances', desc: 'Du mg à la tonne, du mL à l\'hL',
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var m = R.ent(0, 1), x = R.un(m ? MASSES : CONTENANCES), fam = m ? ['mg', 'g', 'kg', 't'] : ['mL', 'cL', 'L', 'hL'], c = fam.filter(function (u) { return u === x[1] || x[3].indexOf(u) < 0; });
          return { cle: 'mu' + x[0], q: (m ? 'Pour peser' : 'Pour mesurer ce que contient') + ' <b>' + x[0] + '</b>, quelle unité choisis-tu ?', rep: x[1], choix: c.map(function (u) { return { t: u, v: u, dit: UNITE_NOM[u] }; }), cols: 2, expl: 'Environ ' + x[2] + ' (' + UNITE_NOM[x[1]] + (x[1] === 'mg' || x[1] === 'mL' ? ', c\'est tout petit' : '') + ').' }; }
        var C = R.un([['t', 'kg', 1000], ['kg', 'g', 1000], ['g', 'mg', 1000], ['hL', 'L', 100], ['L', 'cL', 100], ['L', 'mL', 1000], ['cL', 'mL', 10]]), a = R.ent(2, 9);
        if (t === 1) { var v = a * C[2]; return { cle: 'mc' + a + C[0] + C[1], vis: a + ' ' + C[0] + ' = ? ' + C[1], q: 'Combien de ' + C[1] + ' ?', dit: a + ' ' + UNITE_NOM[C[0]] + (a > 1 ? 's' : '') + ', combien de ' + UNITE_NOM[C[1]] + 's ?', rep: v, choix: ch(R.qcm(v, [a * 10, a * 100, a * 1000, a * 10000].filter(function (y) { return y !== v; }), 4)), cols: 2, expl: '1 ' + C[0] + ' = ' + nb(C[2]) + ' ' + C[1] + ', donc ' + a + ' ' + C[0] + ' = ' + nb(v) + ' ' + C[1] + '.' }; }
        var b = a * C[2] + R.un([-1, 1]) * R.un([1, 2, 5]) * C[2] / 10, lourd = ['t', 'kg', 'g'].indexOf(C[0]) >= 0, g = a * C[2] > b ? 0 : 1, l = [a + ' ' + C[0], nb(b) + ' ' + C[1]];
        return { cle: 'mx' + l.join('|'), q: lourd ? 'Lequel est le plus lourd ?' : 'Laquelle de ces quantités est la plus grande ?', rep: l[g], choix: l.map(function (x) { return { t: x, v: x }; }), cols: 2, expl: a + ' ' + C[0] + ' = ' + nb(a * C[2]) + ' ' + C[1] + ', à comparer avec ' + nb(b) + ' ' + C[1] + ' : ' + (lourd ? 'le plus lourd' : 'la plus grande quantité') + ' est ' + l[g] + '.' }; } },
    /* ===================== CM2 (06/12, « et après du CM2 ») : ajoutés en fin de liste ===================== */
    { id: 'diviseurs', niv: 'CM2', emoji: '🧮', titre: 'Diviseurs et multiples communs', desc: 'Tous les diviseurs de 24',
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var n = R.un([6, 8, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30]), d = diviseurs(n), s = d.join(', '), l = [d.slice(1, -1).join(', '), d.concat([n + 2]).sort(function (a, b) { return a - b; }).join(', '), d.filter(function (x, i) { return i !== Math.floor(d.length / 2); }).join(', ')].filter(function (x) { return x && x !== s; });
          return { cle: 'dv' + n, q: 'Quelle liste donne <b>tous</b> les diviseurs de ' + n + ' ?', rep: s, choix: R.qcm(s, l, 4).map(function (x) { return { t: x, v: x }; }), cols: 1, expl: 'On cherche les produits égaux à ' + n + ' : ' + d.filter(function (x) { return x * x <= n; }).map(function (x) { return x + ' × ' + n / x; }).join(' ; ') + '. Diviseurs : ' + s + '.' }; }
        if (t === 1) { var a = R.ent(2, 9), b = R.ent(2, 9); while (b === a) b = R.ent(2, 9); var p = a * b / (function g(x, y) { return y ? g(y, x % y) : x; })(a, b), k = R.ent(1, 2), bon = p * k, l2 = [a * b + a, bon + a, bon + b, a + b, bon + 1].filter(function (x) { return x % a || x % b; });
          return { cle: 'mc' + Math.min(a, b) + Math.max(a, b) + k, q: 'Quel nombre est un multiple <b>à la fois</b> de ' + a + ' et de ' + b + ' ?', rep: bon, choix: ch(R.qcm(bon, l2, 4)), cols: 2, expl: bon + ' = ' + a + ' × ' + bon / a + ' = ' + b + ' × ' + bon / b + ' : c\'est un multiple commun de ' + a + ' et de ' + b + '.' }; }
        var n2 = R.ent(10, 30), k2 = R.ent(2, 9), ok = n2 % k2 === 0; return { cle: 'dq' + n2 + '-' + k2, q: k2 + ' est-il un diviseur de ' + n2 + ' ?', rep: ok ? 'oui' : 'non', choix: [{ t: 'oui', v: 'oui' }, { t: 'non', v: 'non' }], cols: 2, expl: ok ? n2 + ' = ' + k2 + ' × ' + n2 / k2 + ' : oui.' : n2 + ' = ' + k2 + ' × ' + Math.floor(n2 / k2) + ' + ' + n2 % k2 + ' : il reste ' + n2 % k2 + ', donc non.' }; } },
    { id: 'fractions-calc', niv: 'CM2', emoji: '➕', titre: 'Calculer avec les fractions', desc: '2/5 + 1/5, 3 × 2/7',
      gen: function (R) { var d = R.un([3, 4, 5, 6, 7, 8, 10]), t = R.ent(0, 2), a, b, n, ex, vis;
        if (t === 0) { a = R.ent(1, d - 1); b = R.ent(1, d); n = a + b; vis = fr(a, d) + ' + ' + fr(b, d) + ' = ?'; ex = 'Même dénominateur : on additionne les numérateurs, ' + a + ' + ' + b + ' = ' + n + '. Le dénominateur ne change pas.'; }
        else if (t === 1) { a = R.ent(2, 2 * d); b = R.ent(1, a - 1); n = a - b; vis = fr(a, d) + ' − ' + fr(b, d) + ' = ?'; ex = 'Même dénominateur : on soustrait les numérateurs, ' + a + ' − ' + b + ' = ' + n + '.'; }
        else { a = R.ent(2, 6); b = R.ent(1, d - 1); n = a * b; vis = a + ' × ' + fr(b, d) + ' = ?'; ex = a + ' fois ' + fr(b, d) + ', c\'est ' + a + ' × ' + b + ' = ' + n + ' parts de ' + fr(1, d) + '.'; }
        var bon = n + '/' + d, l = [[n, 2 * d], [t === 0 ? n : a + b, t === 2 ? a * d : d + d], [n + 1, d], [n, d + 1], [Math.max(1, n - 1), d]], vu = {}, cs = [{ t: fr(n, d), v: bon }]; vu[bon] = 1;
        l.forEach(function (x) { var k = x[0] + '/' + x[1]; if (!vu[k] && cs.length < 4) { vu[k] = 1; cs.push({ t: fr(x[0], x[1]), v: k }); } });
        return { cle: 'fk' + t + vis, vis: '<div style="font-size:30px">' + vis + '</div>', q: 'Quel est le résultat ?', rep: bon, choix: R.mel(cs), cols: 2, expl: ex }; } },
    { id: 'milliemes', niv: 'CM2', emoji: '🔬', titre: 'Les millièmes', desc: 'Dixièmes, centièmes, millièmes',
      gen: function (R) { var u = R.ent(0, 30), d = R.ent(0, 9), c = R.ent(0, 9), m = R.ent(1, 9), x = (u + d / 10 + c / 100 + m / 1000).toFixed(3), t = R.ent(0, 2), X = nb(x);
        if (t === 0) { var k = R.ent(0, 2), nom = ['dixièmes', 'centièmes', 'millièmes'][k], rep = [d, c, m][k]; return { cle: 'mi' + x + k, vis: '<div style="font-size:36px">' + X + '</div>', q: 'Quel est le chiffre des <b>' + nom + '</b> ?', rep: rep, choix: ch(R.qcm(rep, R.mel([d, c, m, u % 10, (rep + 1) % 10])), 4), cols: 2, expl: 'Après la virgule : dixièmes (' + d + '), centièmes (' + c + '), millièmes (' + m + ').' }; }
        if (t === 1) { var y = R.un([(+x + .1).toFixed(3), (+x - .01).toFixed(3), (+x + .009).toFixed(3), (Math.floor(+x * 100) / 100).toFixed(2), (+x + .05).toFixed(2)]); if (+y < 0 || y === x) y = (+x + .1).toFixed(3); var g = R.ent(0, 1), A2 = [x, y].map(Number), b2 = g ? Math.max.apply(null, A2) : Math.min.apply(null, A2);
          return { cle: 'mx' + x + y + g, q: 'Touche le nombre le plus <b>' + (g ? 'grand' : 'petit') + '</b>.', rep: nb(String(b2)), choix: R.mel([x, y]).map(function (v) { return { t: nb(String(+v)), v: nb(String(+v)) }; }), cols: 2, expl: 'On compare chiffre par chiffre, à partir de la gauche : unités, puis dixièmes, puis centièmes, puis millièmes. ' + nb(String(+A2[0])) + (A2[0] > A2[1] ? ' > ' : ' < ') + nb(String(+A2[1])) + '.' }; }
        var f = R.un([[m, 1000], [c * 10 + m, 1000], [d * 100 + c * 10 + m, 1000]]), v = f[0] / 1000;
        return { cle: 'mf' + f[0], vis: '<div style="font-size:36px">' + fr(f[0], 1000) + '</div>', q: 'Quel nombre décimal est égal à cette fraction ?', rep: nb(v.toFixed(3)), choix: R.qcm(nb(v.toFixed(3)), [nb((f[0] / 100).toFixed(2)), nb((f[0] / 10).toFixed(1)), nb(String(f[0])), '0,' + f[0] + '0'].filter(function (z) { return z !== nb(v.toFixed(3)); }), 4).map(function (z) { return { t: z, v: z }; }), cols: 2, expl: 'Un millième = 0,001. ' + f[0] + (f[0] > 1 ? ' millièmes = ' : ' millième = ') + nb(v.toFixed(3)) + ' : le dernier chiffre est au rang des millièmes (3 chiffres après la virgule).' }; } },
    { id: 'parentheses', niv: 'CM2', emoji: '🧩', titre: 'Calculs avec parenthèses', desc: 'On commence par les parenthèses',
      gen: function (R) { var a = R.ent(2, 20), b = R.ent(2, 12), c = R.ent(2, 9), t = R.ent(0, 3), e, v, ex;
        if (t === 0) { e = '(' + a + ' + ' + b + ') × ' + c; v = (a + b) * c; ex = 'D\'abord la parenthèse : ' + a + ' + ' + b + ' = ' + (a + b) + ', puis ' + (a + b) + ' × ' + c + ' = ' + v + '.'; }
        else if (t === 1) { e = a + ' + ' + b + ' × ' + c; v = a + b * c; ex = 'Sans parenthèses, la multiplication passe avant l\'addition : ' + b + ' × ' + c + ' = ' + b * c + ', puis ' + a + ' + ' + b * c + ' = ' + v + '.'; }
        else if (t === 2) { a = a + b * 2; e = '(' + a + ' − ' + b + ') × ' + c; v = (a - b) * c; ex = 'D\'abord la parenthèse : ' + a + ' − ' + b + ' = ' + (a - b) + ', puis × ' + c + ' = ' + v + '.'; }
        else { var d = R.ent(2, 9); e = '(' + a + ' + ' + b + ') − (' + c + ' + ' + d + ')'; if (a + b < c + d) { e = '(' + c + ' + ' + d + ') − (' + a + ' + ' + b + ')'; v = c + d - a - b; } else v = a + b - c - d; ex = 'On calcule chaque parenthèse, puis la soustraction : ' + e.replace(/\((\d+) \+ (\d+)\)/g, function (s, x, y) { return +x + +y; }) + ' = ' + v + '.'; }
        return { cle: 'pa' + e, vis: '<div style="font-size:30px">' + e + ' = ?</div>', q: 'Calcule.', rep: v, saisie: 'nombre', expl: ex }; } },
    { id: 'problemes-cm2', niv: 'CM2', emoji: '🧠', titre: 'Problèmes du CM2', desc: 'Fois plus, combinaisons, boîtes',
      gen: function (R) { var t = R.ent(0, 3), p = R.tirer(PRENOMS, 2), a, k, q, rep, ex;
        if (t === 0) { a = R.ent(4, 15); k = R.ent(2, 6); q = p[0] + ' a ' + a + ' billes. ' + p[1] + ' en a ' + k + ' fois plus. Combien de billes a ' + p[1] + ' ?'; rep = a * k; ex = k + ' fois plus : ' + a + ' × ' + k + ' = ' + rep + '.'; }
        else if (t === 1) { k = R.ent(2, 6); a = R.ent(3, 12) * k; q = p[0] + ' a ' + a + ' images, c\'est ' + k + ' fois plus ' + (/^[aeiouyéèh]/i.test(p[1]) ? 'qu\'' : 'que ') + p[1] + '. Combien d\'images a ' + p[1] + ' ?'; rep = a / k; ex = p[1] + ' en a ' + k + ' fois moins : ' + a + ' ÷ ' + k + ' = ' + rep + '.'; }
        else if (t === 2) { a = R.ent(2, 5); k = R.ent(2, 5); var hauts = R.un([['tee-shirts', 'pantalons', 'tenues', 'chacun'], ['sortes de pain', 'garnitures', 'sandwichs différents', 'chacune'], ['entrées', 'desserts', 'menus différents', 'chacune']]); q = 'On peut choisir parmi ' + a + ' ' + hauts[0] + ' et ' + k + ' ' + hauts[1] + '. Combien de ' + hauts[2] + ' peut-on composer ?'; rep = a * k; ex = 'Pour ' + hauts[3] + ' des ' + a + ' ' + hauts[0] + ', il y a ' + k + ' choix : ' + a + ' × ' + k + ' = ' + rep + '.'; }
        else { var b = R.un([6, 8, 10, 12]), n = b * R.ent(3, 9) + R.ent(1, b - 1), r = n % b, f = Math.floor(n / b), o = R.un([['œufs', 'boîtes', 'f', 'ranger'], ['crayons', 'pots', 'm', 'ranger'], ['cartes', 'enveloppes', 'f', 'glisser', 'f'], ['livres', 'cartons', 'm', 'ranger'], ['bonbons', 'sachets', 'm', 'mettre']]), fe = o[2] === 'f'; q = 'Il y a ' + n + ' ' + o[0] + '. On veut les ' + o[3] + ' dans des ' + o[1] + ' de ' + b + '. Combien ' + (/^[aeiouyéèh]/i.test(o[1]) ? 'd\'' : 'de ') + o[1] + ' faut-il au minimum ?'; rep = f + 1; ex = n + ' = ' + b + ' × ' + f + ' + ' + r + ' : ' + f + ' ' + o[1] + ' ' + (fe ? 'pleines' : 'pleins') + ', et il en faut ' + (fe ? 'une' : 'un') + ' de plus pour ' + (r === 1 ? (o[4] ? 'la dernière' : 'le dernier') : 'les ' + r + ' qui restent') + ' : ' + rep + ' ' + o[1] + '.'; }
        return { cle: 'pb' + t + q, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'aires-unites', niv: 'CM2', emoji: '📏', titre: 'Convertir les aires', desc: 'm², dm², cm²',
      gen: function (R) { var C = R.un([['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['m²', 'cm²', 10000], ['cm²', 'mm²', 100], ['km²', 'm²', 1000000]]), a = R.ent(2, 9), v = a * C[2];
        if (R.ent(0, 2) === 0) { var L = R.ent(2, 9), l = R.ent(2, 9), u = R.un(['cm', 'm']); return { cle: 'au' + L + 'x' + l + u, q: 'Un rectangle mesure <b>' + L + ' ' + u + '</b> sur <b>' + l + ' ' + u + '</b>. Quelle est son aire ?', rep: L * l, choix: R.qcm(L * l, [2 * (L + l), L + l, L * l * 10].filter(function (x) { return x !== L * l; }), 4).map(function (x) { return { t: nb(x) + ' ' + u + '²', v: x }; }), cols: 2, expl: 'Aire = longueur × largeur = ' + L + ' × ' + l + ' = ' + L * l + ' ' + u + '². (Le périmètre serait ' + 2 * (L + l) + ' ' + u + '.)' }; }
        return { cle: 'ac' + a + C[0] + C[1], vis: '<div style="font-size:30px">' + a + ' ' + C[0] + ' = ? ' + C[1] + '</div>', q: 'Combien de ' + C[1] + ' ?', rep: v, choix: ch(R.qcm(v, [a * 10, a * 100, a * 1000, a * 10000, a * 1000000].filter(function (x) { return x !== v; }), 4)), cols: 2, expl: '1 ' + C[0] + ' = ' + nb(C[2]) + ' ' + C[1] + (C[2] === 100 ? ' (un carré de 10 sur 10)' : '') + ', donc ' + a + ' ' + C[0] + ' = ' + nb(v) + ' ' + C[1] + '.' }; } },
    { id: 'issues', niv: 'CM2', emoji: '🎰', titre: 'Les issues d\'une expérience', desc: 'Dé, pièce, roue : que peut-il arriver ?',
      gen: function (R) { if (R.ent(0, 2) === 0) { var h = R.un(HASARD2); return { cle: 'ih' + h[0], q: esc(h[0]), rep: h[1], choix: R.mel([h[1]].concat(h[2])).map(function (x) { return { t: x, v: x }; }), cols: 1, expl: esc(h[3]) }; }
        var x = R.un(ISSUES); return { cle: 'is' + x[0], vis: '<span style="font-size:56px">' + (/pièce/.test(x[0]) ? '🪙' : /roue/.test(x[0]) ? '🎡' : /carte/.test(x[0]) ? '🃏' : /boule/.test(x[0]) ? '🔴🟢🔵' : '🎲') + '</span>', q: esc(x[0]), rep: x[1], saisie: 'nombre', expl: esc(x[2]) }; } },
    { id: 'diagramme-circulaire', niv: 'CM2', emoji: '🥧', titre: 'Le diagramme circulaire', desc: 'La moitié, le quart des élèves',
      gen: function (R) { var C = R.un(CAMEMBERTS), cats = R.tirer(SONDAGES[R.ent(0, 2)][2], C.length), parts = C.map(function (p, i) { return [p[0], p[1], cats[i][0]]; }), i = R.ent(0, C.length - 1), f = C[i][0];
        if (R.ent(0, 1)) { var tot = R.un([24, 32, 40, 48]); return { cle: 'dcn' + JSON.stringify(parts.map(function (p) { return p[0] + p[2]; })) + i + tot, vis: camembert(parts), q: tot + ' élèves ont répondu. Combien ont choisi ' + cats[i][1] + ' ' + cats[i][0] + ' ?', dit: tot + ' élèves ont répondu. Combien ont choisi ' + cats[i][1] + ' ?', rep: tot * f, saisie: 'nombre', expl: cats[i][0] + ' occupe ' + PART_NOM[f] + ' du disque : ' + PART_NOM[f] + ' de ' + tot + ', c\'est ' + tot * f + '.' }; }
        var noms = ['la moitié', 'le quart', 'les trois quarts', 'le huitième'];
        return { cle: 'dcp' + JSON.stringify(parts.map(function (p) { return p[0] + p[2]; })) + i, vis: camembert(parts), q: 'Quelle part des élèves a choisi ' + cats[i][1] + ' ' + cats[i][0] + ' ?', dit: 'Quelle part des élèves a choisi ' + cats[i][1] + ' ?', rep: PART_NOM[f], choix: noms.map(function (x) { return { t: x, v: x }; }), cols: 2, expl: 'La part de ' + cats[i][0] + ' occupe ' + PART_NOM[f] + ' du disque.' }; } },
    /* ===================== CP (06/12) : ajoutés en fin de liste ===================== */
    { id: 'voisins', niv: 'CP', emoji: '🏘️', titre: 'Avant, après, entre', desc: 'Les voisins d\'un nombre', audio: true,
      options: [{ id: 'jusqua', titre: 'Jusqu\'à quel nombre ?', court: 'jusqu\'à', un: true, choix: [[20, '20'], [50, '50'], [100, '100']], def: 100 }],
      gen: function (R) { var N = R.opt('jusqua', 100), t = R.ent(0, 2), n = R.ent(2, N - 2), q, dit, rep, ex;
        if (t === 0) { q = 'Quel nombre vient juste <b>après</b> ' + n + ' ?'; dit = 'Quel nombre vient juste après ' + n + ' ?'; rep = n + 1; ex = 'Juste après ' + n + ', on compte ' + (n + 1) + ' (on ajoute 1).'; }
        else if (t === 1) { q = 'Quel nombre vient juste <b>avant</b> ' + n + ' ?'; dit = 'Quel nombre vient juste avant ' + n + ' ?'; rep = n - 1; ex = 'Juste avant ' + n + ', il y a ' + (n - 1) + ' (on enlève 1).'; }
        else { n = R.ent(1, N - 3); q = 'Quel nombre est entre <b>' + n + '</b> et <b>' + (n + 2) + '</b> ?'; dit = 'Quel nombre est entre ' + n + ' et ' + (n + 2) + ' ?'; rep = n + 1; ex = n + ', ' + (n + 1) + ', ' + (n + 2) + ' : le nombre du milieu est ' + (n + 1) + '.'; }
        return { cle: 'vo' + t + n, q: q, dit: dit, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'lire-nombres', niv: 'CP', emoji: '🔤', titre: 'Lire les nombres en lettres', desc: 'Quarante-deux, c\'est 42', audio: true,
      options: [{ id: 'jusqua', titre: 'Jusqu\'à quel nombre ?', court: 'jusqu\'à', un: true, choix: [[20, '20'], [69, '69'], [99, '99']], def: 69 }],
      gen: function (R) { var n = R.ent(11, R.opt('jusqua', 69)), au = [permute(n), n + 10 <= 79 ? n + 10 : n - 10, n % 10 ? n - 1 : n + 1, n - 10 >= 11 ? n - 10 : n + 2].filter(function (x) { return x !== n && x >= 0; });
        return { cle: 'ln' + n, vis: '<div style="font-size:30px;font-weight:600">' + R.lettres(n) + '</div>', q: 'Quel est ce nombre ?', dit: 'Quel est ce nombre : ' + R.lettres(n) + ' ?', rep: n, choix: ch(R.qcm(n, au, 4)), expl: R.lettres(n).charAt(0).toUpperCase() + R.lettres(n).slice(1) + ' s\'écrit ' + n + ' : ' + Math.floor(n / 10) + ' dizaine' + (n >= 20 ? 's' : '') + ' et ' + n % 10 + ' unité' + (n % 10 > 1 ? 's' : '') + '.' }; } },
    { id: 'regle-cp', niv: 'CP', emoji: '📏', titre: 'Mesurer avec la règle', desc: 'Combien de centimètres ?', audio: true,
      gen: function (R) { var n = R.ent(2, 12); if (R.ent(0, 2) === 0) { var c10 = R.un([5, 8, 10]), jr = n < c10 ? 'trop court' : n > c10 ? 'trop long' : 'juste bien'; return { cle: 'rv' + c10 + '-' + n, vis: regleCp(n), q: 'On veut un ruban de ' + c10 + ' cm. Ce ruban rouge est…', rep: jr, choix: ['trop court', 'juste bien', 'trop long'].map(function (v) { return { t: v, v: v }; }), cols: 3, expl: 'Le ruban mesure ' + n + ' cm. ' + (n < c10 ? 'Il lui manque ' + (c10 - n) + ' cm : il est trop court.' : n > c10 ? 'Il dépasse de ' + (n - c10) + ' cm : il est trop long.' : 'C\'est exactement ' + c10 + ' cm.') }; } return { cle: 'rc' + n, vis: regleCp(n), q: 'Combien mesure le ruban rouge ?', dit: 'Combien de centimètres mesure le ruban rouge ?', rep: n, choix: R.qcm(n, [n - 1, n + 1, n + 2, n - 2].filter(function (x) { return x > 0 && x <= 12; }), 4).map(function (v) { return { t: v + ' cm', v: v }; }), cols: 2, expl: 'Le ruban commence au 0 de la règle et s\'arrête au ' + n + ' : il mesure ' + n + ' cm.' }; } },
    { id: 'gauche-droite', niv: 'CP', emoji: '↔️', titre: 'À gauche, à droite', desc: 'Se repérer sur une image', audio: true,
      gen: function (R) { var l = R.tirer(RANGEE, 4), i = R.ent(0, 3), dr = i === 0 ? true : i === 3 ? false : R.ent(0, 1) === 1, j = dr ? i + 1 : i - 1, cote = dr ? 'droite' : 'gauche';
        return { cle: 'gd' + l.map(function (a) { return a[0]; }).join('') + i + cote, vis: '<div style="font-size:48px;letter-spacing:8px">' + l.map(function (a) { return a[0]; }).join('') + '</div>', q: 'Sur l\'image, qui est juste à <b>' + cote + '</b> ' + (/^le /.test(l[i][1]) ? 'du ' + l[i][1].slice(3) : 'de ' + l[i][1]) + ' ' + l[i][0] + ' ?', dit: 'Sur l\'image, qui est juste à ' + cote + ' ' + (/^le /.test(l[i][1]) ? 'du ' + l[i][1].slice(3) : 'de ' + l[i][1]) + ' ?', rep: l[j][0], choix: l.filter(function (a, k) { return k !== i; }).map(function (a) { return { t: a[0], v: a[0], dit: a[1] }; }), cols: 3, expl: 'À ' + cote + ' ' + (/^le /.test(l[i][1]) ? 'du ' + l[i][1].slice(3) : 'de ' + l[i][1]) + ', il y a ' + l[j][1] + ' ' + l[j][0] + '.' }; } },
    { id: 'partage-cp', niv: 'CP', emoji: '🤝', titre: 'Partager et regrouper', desc: 'Autant pour chacun', audio: true,
      gen: function (R) { var o = R.un(PART_CP), a = R.ent(2, 5), b = R.ent(2, 6), n = a * b;
        if (R.ent(0, 1)) { var paq = ''; for (var i = 0; i < a; i++) paq += '<div class="em-grille" style="display:inline-flex;border:2px dashed #bbb;border-radius:10px;margin:3px;padding:2px">' + new Array(b + 1).join('<span>' + o[0] + '</span>') + '</div>'; return { cle: 'pg' + a + 'x' + b + o[0], vis: paq, q: 'Il y a ' + a + ' paquets de ' + b + ' ' + o[1] + '. Combien ' + de(o[1]) + ' en tout ?', rep: n, saisie: 'nombre', expl: a + ' paquets de ' + b + ', c\'est ' + new Array(a + 1).join(b + ' + ').slice(0, -3) + ' = ' + n + '.' }; }
        return { cle: 'pp' + n + '/' + a + o[0], vis: grille(o[0], n), q: a + ' enfants se partagent ' + n + ' ' + o[1] + '. Chacun en a autant. Combien ' + de(o[1]) + ' pour chaque enfant ?', rep: b, saisie: 'nombre', expl: 'On distribue un par un à chaque enfant : chacun reçoit ' + b + ' ' + o[1] + ', car ' + new Array(a + 1).join(b + ' + ').slice(0, -3) + ' = ' + n + '.' }; } },
    { id: 'solides-cp', niv: 'CP', emoji: '📦', titre: 'Cube, pavé ou boule ?', desc: 'Reconnaître les solides', audio: true,
      gen: function (R) { var x = R.un(SOLIDES_CP); return { cle: 'sc' + x[1], vis: '<span style="font-size:72px">' + x[0] + '</span>', q: 'Quelle forme a ' + x[1] + ' ?', rep: x[2], choix: ['le cube', 'le pavé', 'la boule'].map(function (v) { return { t: v, v: v }; }), cols: 3, expl: { 'le cube': 'Le cube a 6 faces carrées, toutes pareilles.', 'le pavé': 'Le pavé a 6 faces rectangulaires, comme une boîte à chaussures.', 'la boule': 'La boule est toute ronde : elle roule dans tous les sens.' }[x[2]] }; } },
    { id: 'balance-cp', niv: 'CP', emoji: '⚖️', titre: 'Plus lourd, plus léger', desc: 'Lire une balance', audio: true,
      gen: function (R) { var p = R.tirer(POIDS_CP, 2), ig = POIDS_CP.indexOf(p[0]), id = POIDS_CP.indexOf(p[1]), lourd = ig > id ? p[0] : p[1], leger = lourd === p[0] ? p[1] : p[0], qlourd = R.ent(0, 1) === 1, bon = qlourd ? lourd : leger;
        return { cle: 'ba' + p[0][0] + p[1][0] + qlourd, vis: balanceCp(p[0][0], p[1][0], ig > id), q: 'Quel est le plus <b>' + (qlourd ? 'lourd' : 'léger') + '</b> ?', dit: 'Regarde la balance. Quel est le plus ' + (qlourd ? 'lourd' : 'léger') + ' ?', rep: bon[0], choix: [p[0], p[1]].map(function (a) { return { t: a[0], v: a[0], dit: a[1] }; }), cols: 2, expl: 'Le plateau qui descend porte l\'objet le plus lourd : ' + lourd[1] + ' ' + lourd[0] + ' est plus lourd' + (/^la /.test(lourd[1]) ? 'e' : '') + ' que ' + leger[1] + ' ' + leger[0] + '.' }; } },
    /* ===================== CE1 et CE2 (06/12 soir) : ajoutés en fin de liste (programme cycle 2, BO n° 41 du 31 octobre 2024) ===================== */
    { id: 'fraction-ce1', niv: 'CE1', emoji: '🍰', titre: 'Moitié, tiers, quart', desc: 'Une part sur combien ?', audio: true,
      gen: function (R) { var D = [2, 3, 4, 5, 6, 8, 10], d = R.un(D);
        if (R.ent(0, 2) === 2) { var p = R.tirer(D, 2), gr = Math.min(p[0], p[1]), pe = Math.max(p[0], p[1]);
          return { cle: 'fc' + p[0] + p[1], q: 'On partage la même tarte en parts égales. Quelle part est la plus <b>grande</b> ?', dit: 'On partage la même tarte en parts égales. Quelle part est la plus grande : ' + CE_FRAC[p[0]] + ' ou ' + CE_FRAC[p[1]] + ' ?', rep: '1/' + gr, choix: p.map(function (x) { return { t: fr(1, x), v: '1/' + x, dit: CE_FRAC[x] }; }), cols: 2, expl: 'Plus on coupe de parts, plus chaque part est petite : ' + CE_FRAC[gr] + ' (' + fr(1, gr) + ') est plus grand qu\'' + CE_FRAC[pe] + ' (' + fr(1, pe) + ').' }; }
        return { cle: 'fu' + d, vis: R.ent(0, 1) ? barre(1, d) : disque(1, d), q: 'Quelle fraction de la figure est coloriée ?', rep: '1/' + d, choix: R.mel([d].concat(R.tirer(D, 3, d))).map(function (x) { return { t: fr(1, x), v: '1/' + x, dit: CE_FRAC[x] }; }), expl: 'La figure est partagée en ' + d + ' parts égales et une seule est coloriée : c\'est ' + CE_FRAC[d] + ', qui s\'écrit ' + fr(1, d) + '.' + anFrac(1, d) }; } },
    { id: 'multiplier-sens', niv: 'CE1', emoji: '✖️', titre: 'Des paquets tous pareils', desc: 'De l\'addition à la multiplication', audio: true,
      gen: function (R) { var a = R.ent(2, 5), b = R.ent(2, 6), o = R.un(PART_CP), n = a * b, paq = '';
        for (var i = 0; i < a; i++) paq += '<div class="em-grille" style="display:inline-flex;border:2px dashed #bbb;border-radius:10px;margin:3px;padding:2px">' + new Array(b + 1).join('<span>' + o[0] + '</span>') + '</div>';
        var add = new Array(a + 1).join(b + ' + ').slice(0, -3);
        if (R.ent(0, 1)) return { cle: 'ms' + a + 'x' + b, vis: paq, q: 'Il y a ' + a + ' paquets de ' + b + ' ' + o[1] + '. Quelle multiplication correspond à ces paquets ?', rep: a + ' × ' + b, choix: R.qcm(a + ' × ' + b, [a + ' + ' + b, (a + 1) + ' × ' + b, a + ' × ' + (b + 1), (a - 1) + ' × ' + b], 4).map(function (x) { return { t: x, v: x, dit: x.replace('×', 'fois').replace('+', 'plus') }; }), cols: 2, expl: a + ' paquets de ' + b + ' : ' + add + ', c\'est ' + a + ' fois ' + b + ', qui s\'écrit ' + a + ' × ' + b + ' = ' + n + '.' };
        return { cle: 'mt' + a + 'x' + b, vis: paq, q: 'Il y a ' + a + ' paquets de ' + b + ' ' + o[1] + '. Combien en tout ?', rep: n, saisie: 'nombre', expl: add + ' = ' + n + '. On peut aussi écrire ' + a + ' × ' + b + ' = ' + n + '.' + anGroupes(o[0], a, b) }; } },
    { id: 'comparer-1000', niv: 'CE1', emoji: '⚖️', titre: 'Comparer jusqu\'à 1 000', desc: 'Plus petit, plus grand ou égal ?', audio: true,
      gen: function (R) { var a = R.ent(100, 999), t = R.ent(0, 5), b;
        if (t === 0) b = a; else if (t === 1) b = +(String(a)[0] + String(a)[2] + String(a)[1]); else if (t === 2) b = a + R.un([-10, 10, -1, 1]); else if (t === 3) b = Math.floor(a / 100) * 100 + R.ent(0, 99); else b = R.ent(100, 999);
        if (b < 100 || b > 999) b = a + 1 > 999 ? a - 1 : a + 1;
        var s = a < b ? '<' : a > b ? '>' : '=', N = { '<': 'est plus petit que', '>': 'est plus grand que', '=': 'est égal à' };
        return { cle: 'c1k' + a + s + b, vis: '<div style="font-size:40px;font-weight:700">' + a + ' <span style="color:#ef476f">?</span> ' + b + '</div>', q: 'Quel signe faut-il mettre ?', dit: 'Compare ' + a + ' et ' + b + '. Quel signe faut-il mettre ?', rep: s, choix: ['<', '=', '>'].map(function (x) { return { t: x, v: x, dit: N[x].replace('est ', '') }; }), cols: 3, expl: s === '=' ? 'Les deux nombres sont les mêmes : ' + a + ' = ' + b + '.' : 'On compare d\'abord les centaines, puis les dizaines, puis les unités : ' + a + ' ' + N[s] + ' ' + b + ', on écrit ' + a + ' ' + s + ' ' + b + '. La pointe montre le plus petit.' }; } },
    { id: 'problemes-ce1', niv: 'CE1', emoji: '🧩', titre: 'Problèmes en deux étapes', desc: 'Lire, réfléchir, calculer', audio: true,
      gen: function (R) { var p = R.un(CE_ENF), il = p[1] === 'f' ? 'elle' : 'il', t = R.ent(0, 4), q, rep, ex;
        if (t === 0) { var x = R.ent(20, 60), y = R.ent(5, 25), z = R.ent(3, 15); q = p[0] + ' a ' + x + ' billes. À la récréation, ' + il + ' en gagne ' + y + ', puis ' + il + ' en perd ' + z + '. Combien de billes a-t-' + il + ' maintenant ?'; rep = x + y - z; ex = x + ' + ' + y + ' = ' + (x + y) + ', puis ' + (x + y) + ' − ' + z + ' = ' + rep + '.'; }
        else if (t === 1) { var e = R.ent(20, 45), d = R.ent(3, 12), m = R.ent(2, 10); q = 'Un car transporte ' + e + ' enfants. À l\'arrêt, ' + d + ' enfants descendent et ' + m + ' enfants montent. Combien d\'enfants y a-t-il maintenant dans le car ?'; rep = e - d + m; ex = e + ' − ' + d + ' = ' + (e - d) + ', puis ' + (e - d) + ' + ' + m + ' = ' + rep + '.'; }
        else if (t === 2) { var l = R.ent(8, 25), s = R.ent(2, 9), bi = l + s < 20 ? 20 : 50; q = p[0] + ' achète un livre à ' + l + ' € et un stylo à ' + s + ' €. ' + (p[1] === 'f' ? 'Elle' : 'Il') + ' paie avec un billet de ' + bi + ' €. Combien d\'euros lui rend-on ?'; rep = bi - l - s; ex = 'Le prix total : ' + l + ' + ' + s + ' = ' + (l + s) + ' €. On rend ' + bi + ' − ' + (l + s) + ' = ' + rep + ' €.'; }
        else if (t === 3) { var bx = R.ent(2, 6), u = R.ent(1, 9); q = 'La maîtresse a ' + bx + ' boîtes de 10 craies et ' + u + ' craie' + (u > 1 ? 's' : '') + ' toute' + (u > 1 ? 's' : '') + ' seule' + (u > 1 ? 's' : '') + '. Combien de craies a-t-elle en tout ?'; rep = bx * 10 + u; ex = bx + ' boîtes de 10, c\'est ' + bx * 10 + ' craies, plus ' + u + ' : ' + rep + '.'; }
        else { var f = R.ent(10, 15), g = R.ent(10, 15), c = R.ent(2, 6); q = 'Dans la classe, il y a ' + f + ' filles et ' + g + ' garçons. Aujourd\'hui, ' + c + ' élèves sont absents. Combien d\'élèves sont présents ?'; rep = f + g - c; ex = f + ' + ' + g + ' = ' + (f + g) + ' élèves, puis ' + (f + g) + ' − ' + c + ' = ' + rep + '.'; }
        return { cle: 'p1' + t + q, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'calendrier', niv: 'CE1', emoji: '📅', titre: 'Jours, semaines, mois', desc: 'Se repérer dans le calendrier', audio: true,
      gen: function (R) { var t = R.ent(0, 3), i = R.ent(0, 6), J = CE_JOURS;
        if (t === 0) { var k = R.ent(1, 6), r = J[(i + k) % 7]; return { cle: 'ca' + i + k, q: 'Aujourd\'hui, nous sommes <b>' + J[i] + '</b>. Quel jour serons-nous dans ' + k + ' jour' + (k > 1 ? 's' : '') + ' ?', rep: r, choix: R.qcm(r, J, 4).map(function (x) { return { t: x, v: x }; }), cols: 2, expl: 'On avance de ' + k + ' jour' + (k > 1 ? 's' : '') + ' dans la semaine : ' + [0, 1, 2, 3, 4, 5, 6].slice(0, k + 1).map(function (j) { return J[(i + j) % 7]; }).join(', ') + '.' }; }
        if (t === 1) { var r2 = J[(i + 6) % 7], h = R.ent(0, 1); if (h) r2 = J[(i + 1) % 7]; return { cle: 'ch' + i + h, q: h ? 'Hier, c\'était <b>' + J[i] + '</b>. Quel jour sommes-nous aujourd\'hui ?' : 'Aujourd\'hui, nous sommes <b>' + J[i] + '</b>. Quel jour était-ce hier ?', rep: r2, choix: R.qcm(r2, J, 4).map(function (x) { return { t: x, v: x }; }), cols: 2, expl: 'Dans l\'ordre : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.' }; }
        if (t === 2) { var m = R.ent(0, 11), rm = CE_MOIS[(m + 1) % 12]; return { cle: 'cm' + m, q: 'Quel mois vient juste après <b>' + CE_MOIS[m] + '</b> ?', rep: rm, choix: R.qcm(rm, CE_MOIS, 4).map(function (x) { return { t: x, v: x }; }), cols: 2, expl: 'Les 12 mois : ' + CE_MOIS.join(', ') + '.' }; }
        var f = R.un(CE_TEMPS); return { cle: 'cf' + f[0], q: f[0], rep: f[1], saisie: 'nombre', expl: f[2] }; } },
    { id: 'figures-ce1', niv: 'CE1', emoji: '🔷', titre: 'Carré, rectangle, triangle', desc: 'Reconnaître une figure', audio: true,
      gen: function (R) { var x = R.un(CE_FIG), rot = R.un([0, 0, 15, -20, 30]);
        if (R.ent(0, 1)) return { cle: 'fn' + x[0] + rot, vis: figure(x[0], rot), q: 'Quelle est cette figure ?', rep: x[1], choix: CE_FIG.map(function (f) { return { t: f[1], v: f[1] }; }), cols: 1, expl: x[3] };
        return { cle: 'fa' + x[0] + rot, vis: figure(x[0], rot), q: 'Combien d\'angles droits a cette figure ?', rep: x[2], choix: ch([1, 2, 3, 4]), cols: 4, expl: x[3] + ' Le petit carré rouge marque un angle droit.' }; } },
    { id: 'tableau-ce1', niv: 'CE1', emoji: '📋', titre: 'Lire un tableau', desc: 'Trouver la bonne case', audio: true,
      gen: function (R) { var s = R.un(CE_TAB), j = R.tirer(CE_JOURS.slice(0, 5), 4), v = j.map(function () { return R.ent(2, 19); });
        var vs = v.slice().sort(function (a, b) { return a - b; }); if (vs[3] === vs[2]) v[v.indexOf(vs[3])] += 1;
        var ord = CE_JOURS.slice(0, 5).filter(function (x) { return j.indexOf(x) >= 0; }), val = ord.map(function (x) { return v[j.indexOf(x)]; });
        var tab = '<table style="margin:auto;border-collapse:collapse;font-size:18px"><tr>' + ord.map(function (x) { return '<th style="border:2px solid #23264a;padding:4px 8px">' + x + '</th>'; }).join('') + '</tr><tr>' + val.map(function (x) { return '<td style="border:2px solid #23264a;padding:4px 8px;text-align:center">' + x + '</td>'; }).join('') + '</tr></table><div style="font-size:14px;opacity:.8;margin-top:4px">' + s[0] + '</div>';
        var t = R.ent(0, 2), k = R.ent(0, 3);
        if (t === 0) return { cle: 'tb' + ord.join() + val.join() + k, vis: tab, q: 'Combien ' + s[1] + ' <b>' + ord[k] + '</b> ?', dit: 'Regarde le tableau. Combien ' + s[1] + ' ' + ord[k] + ' ?', rep: val[k], saisie: 'nombre', expl: 'Dans la colonne « ' + ord[k] + ' », on lit ' + val[k] + '.' };
        if (t === 1) { var mx = Math.max.apply(null, val), jm = ord[val.indexOf(mx)]; return { cle: 'tm' + ord.join() + val.join(), vis: tab, q: 'Quel jour y en a-t-il eu le plus ?', dit: 'Regarde le tableau. Quel jour y en a-t-il eu le plus ?', rep: jm, choix: ord.map(function (x) { return { t: x, v: x }; }), cols: 2, expl: 'Le plus grand nombre du tableau est ' + mx + ', dans la colonne « ' + jm + ' ».' }; }
        var a = R.tirer([0, 1, 2, 3], 2).sort(); return { cle: 'tt' + ord.join() + val.join() + a.join(), vis: tab, q: 'Combien en tout <b>' + ord[a[0]] + '</b> et <b>' + ord[a[1]] + '</b> ?', dit: 'Regarde le tableau. Combien en tout ' + ord[a[0]] + ' et ' + ord[a[1]] + ' ?', rep: val[a[0]] + val[a[1]], saisie: 'nombre', expl: val[a[0]] + ' + ' + val[a[1]] + ' = ' + (val[a[0]] + val[a[1]]) + '.' }; } },
    { id: 'fractions-regle', niv: 'CE2', emoji: '📏', titre: 'Les fractions sur une règle', desc: 'Où montre la flèche ?', audio: true,
      gen: function (R) { var d = R.un([2, 3, 4, 5, 6, 8, 10]), mx = R.ent(0, 2) ? 1 : 2, k = R.ent(1, mx * d - 1); if (k === d) k = d - 1;
        var l = R.qcm(k + '/' + d, [(k + 1) + '/' + d, (k - 1) + '/' + d, k + '/' + (d + 1), d + '/' + k, '1/' + d].filter(function (x) { return !/^0\//.test(x) && x !== k + '/' + d; }), 4);
        return { cle: 'fr' + d + '-' + k + '-' + mx, vis: CE_regleFrac(d, k, mx), q: 'Quelle fraction montre la flèche ?', rep: k + '/' + d, choix: l.map(function (x) { var p = x.split('/'); return { t: fr(p[0], p[1]), v: x, dit: ditFr(p[0], p[1]) }; }), cols: 2, expl: 'L\'unité (de 0 à 1) est partagée en ' + d + ' parts égales. La flèche est à ' + k + ' part' + (k > 1 ? 's' : '') + ' du 0 : c\'est ' + fr(k, d) + '.' + (k > d ? ' C\'est plus grand que 1 !' : '') }; } },
    { id: 'euros-centimes', niv: 'CE2', emoji: '💶', titre: 'Euros et centimes', desc: '3 € et 45 c, c\'est 3,45 €', audio: true,
      gen: function (R) { var e = R.ent(1, 19), c = R.un([R.ent(10, 99), R.ent(1, 9), 50, R.ent(10, 99)]), t = R.ent(0, 2), cc = (c < 10 ? '0' : '') + c, v = e + ',' + cc;
        if (t === 0) return { cle: 'ec' + e + '-' + c, q: 'Comment écrit-on <b>' + e + ' euro' + (e > 1 ? 's' : '') + ' et ' + c + ' centime' + (c > 1 ? 's' : '') + '</b> ?', rep: v, choix: R.qcm(v, [e + ',' + c + '0', String(e) + cc + ',00', (e + 1) + ',' + cc, e + ',' + (c < 10 ? c : '0' + c)].filter(function (x) { return parseFloat(x.replace(',', '.')) !== parseFloat(v.replace(',', '.')); }), 4).map(function (x) { return { t: nb(x) + ' €', v: x }; }), cols: 2, expl: 'Après la virgule, on écrit toujours 2 chiffres pour les centimes : ' + e + ' € et ' + c + ' c = ' + v + ' €.' + (c < 10 ? ' Ici, ' + c + ' centime' + (c > 1 ? 's' : '') + ' s\'écrit 0' + c + '.' : '') };
        if (t === 1) return { cle: 'ex' + e, q: 'Combien de centimes y a-t-il dans <b>' + e + ' euro' + (e > 1 ? 's' : '') + '</b> ?', rep: e * 100, saisie: 'nombre', expl: '1 € = 100 centimes, donc ' + e + ' € = ' + nb(e * 100) + ' centimes.' };
        var tot = e * 100 + c; return { cle: 'et' + tot, q: 'Écris <b>' + nb(tot) + ' centimes</b> en euros.', rep: v, choix: R.qcm(v, [tot + ',00', (e * 10 + Math.floor(c / 10)) + ',' + c % 10 + '0', (e + 1) + ',' + cc, e + ',' + (c < 10 ? c + '0' : String(c).split('').reverse().join(''))].filter(function (x) { return parseFloat(x.replace(',', '.')) !== parseFloat(v.replace(',', '.')); }), 4).map(function (x) { return { t: nb(x) + ' €', v: x }; }), cols: 2, expl: '100 centimes = 1 €. Dans ' + nb(tot) + ' centimes, il y a ' + e + ' € et ' + c + ' c : ' + v + ' €.' }; } },
    { id: 'fois10-ce2', niv: 'CE2', emoji: '🔟', titre: 'Fois 10, fois 100', desc: 'Les chiffres changent de rang', audio: true,
      gen: function (R) { var t = R.ent(0, 2), n = R.ent(2, 99);
        if (t === 0) return { cle: 'x10' + n, q: 'Combien font <b>' + n + ' × 10</b> ?', dit: 'Combien font ' + n + ' fois 10 ?', rep: n * 10, saisie: 'nombre', expl: 'Multiplier par 10 : chaque chiffre devient 10 fois plus grand et se décale d\'un rang vers la gauche. On écrit un 0 à droite : ' + n + ' × 10 = ' + nb(n * 10) + '.' };
        if (t === 1) return { cle: 'x100' + n, q: 'Combien font <b>' + n + ' × 100</b> ?', dit: 'Combien font ' + n + ' fois 100 ?', rep: n * 100, saisie: 'nombre', expl: 'Multiplier par 100 : les unités deviennent des centaines. On écrit deux 0 à droite : ' + n + ' × 100 = ' + nb(n * 100) + '.' };
        var m = R.ent(11, 99) * 10; return { cle: 'nd' + m, q: 'Combien de dizaines y a-t-il en tout dans <b>' + m + '</b> ?', rep: m / 10, saisie: 'nombre', expl: m + ' = ' + m / 10 + ' × 10 : il y a ' + m / 10 + ' dizaines en tout.' }; } },
    { id: 'ranger-10000', niv: 'CE2', emoji: '🏅', titre: 'Ranger les grands nombres', desc: 'Le plus petit, le plus grand', audio: true,
      gen: function (R) { var a = R.ent(1000, 9999), s = String(a), l = [a, +(s[0] + s[2] + s[1] + s[3]), +(s[1] !== '0' ? s[1] + s[0] + s[2] + s[3] : s[0] + s[3] + s[2] + s[1]), a + R.un([100, -100, 1000, -1000]), a + R.un([10, -10, 1, -1])].filter(function (x) { return x >= 1000 && x <= 9999; });
        var u = []; l.forEach(function (x) { if (u.indexOf(x) < 0 && u.length < 4) u.push(x); }); while (u.length < 4) { var z = R.ent(1000, 9999); if (u.indexOf(z) < 0) u.push(z); }
        var g = R.ent(0, 1), r = g ? Math.max.apply(null, u) : Math.min.apply(null, u);
        return { cle: 'rg' + u.slice().sort().join() + g, q: 'Touche le nombre le plus <b>' + (g ? 'grand' : 'petit') + '</b>.', rep: r, choix: ch(R.mel(u)), cols: 2, expl: 'On compare les milliers, puis les centaines, puis les dizaines, puis les unités. Du plus petit au plus grand : ' + u.slice().sort(function (x, y) { return x - y; }).map(nb).join(' < ') + '.' }; } },
    { id: 'perimetre-ce2', niv: 'CE2', emoji: '🧵', titre: 'Le tour d\'une figure', desc: 'Ajouter les longueurs des côtés', audio: true,
      gen: function (R) { if (R.ent(0, 1)) { var L = R.ent(3, 9), l = R.ent(2, L - 1), p = 2 * (L + l); return { cle: 'pr' + L + 'x' + l, vis: rectangle(L, l), q: 'Une fourmi fait le tour de ce rectangle. Quelle distance parcourt-elle ?', rep: p, choix: R.qcm(p, [L + l, L * l, p + 2, 2 * L + l].filter(function (x) { return x !== p; }), 4).map(function (x) { return { t: x + ' cm', v: x }; }), cols: 2, expl: 'Le rectangle a 4 côtés : ' + L + ' + ' + l + ' + ' + L + ' + ' + l + ' = ' + p + ' cm. C\'est la longueur de son tour, son périmètre.' }; }
        var a = R.ent(3, 9), b = R.ent(3, 9), c = R.ent(Math.abs(a - b) + 1, a + b - 1), n = R.un(['un triangle', 'un jardin en forme de triangle']), p3 = a + b + c;
        return { cle: 'pt' + a + b + c, q: 'Les côtés d\'' + n + ' mesurent ' + a + ' m, ' + b + ' m et ' + c + ' m. Quelle est la longueur de son tour ?', rep: p3, saisie: 'nombre', expl: 'On ajoute les 3 côtés : ' + a + ' + ' + b + ' + ' + c + ' = ' + p3 + ' m.' }; } },
    { id: 'problemes-ce2', niv: 'CE2', emoji: '🧠', titre: 'Problèmes : multiplier, partager', desc: 'Choisir la bonne opération', audio: true,
      gen: function (R) { var t = R.ent(0, 4), p = R.un(CE_ENF), q, rep, ex;
        if (t === 0) { var b = R.un([6, 10, 12]), k = R.ent(2, 9); q = 'Dans une boîte, il y a ' + b + ' œufs. Combien d\'œufs y a-t-il dans ' + k + ' boîtes ?'; rep = b * k; ex = k + ' boîtes de ' + b + ' : ' + k + ' × ' + b + ' = ' + rep + ' œufs.'; }
        else if (t === 1) { var e = R.un([3, 4, 5, 6]), n = e * R.ent(4, 8); q = n + ' élèves se mettent par équipes de ' + e + '. Combien d\'équipes peut-on former ?'; rep = n / e; ex = 'On cherche combien de fois ' + e + ' dans ' + n + ' : ' + rep + ' × ' + e + ' = ' + n + ', donc ' + rep + ' équipes.'; }
        else if (t === 2) { var pr = R.ent(3, 9), k2 = R.ent(3, 9); q = p[0] + ' achète ' + k2 + ' tickets de manège à ' + pr + ' € le ticket. Combien paie-t-' + (p[1] === 'f' ? 'elle' : 'il') + ' ?'; rep = pr * k2; ex = k2 + ' tickets à ' + pr + ' € : ' + k2 + ' × ' + pr + ' = ' + rep + ' €.'; }
        else if (t === 3) { var N = R.ent(60, 150), lu = R.ent(20, N - 10); q = p[0] + ' lit un livre de ' + N + ' pages. ' + (p[1] === 'f' ? 'Elle' : 'Il') + ' en a déjà lu ' + lu + '. Combien de pages lui reste-t-il à lire ?'; rep = N - lu; ex = N + ' − ' + lu + ' = ' + rep + ' pages.'; }
        else { var c = R.ent(4, 9) * 10, x = R.un([2, 3, 4, 5]), pa = c * x; q = 'Une corde de ' + pa + ' cm est coupée en ' + x + ' morceaux de même longueur. Combien mesure chaque morceau ?'; rep = c; ex = 'On partage ' + pa + ' en ' + x + ' parts égales : ' + x + ' × ' + c + ' = ' + pa + ', donc chaque morceau mesure ' + c + ' cm.'; }
        return { cle: 'p2' + t + q, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'angle-droit', niv: 'CE2', emoji: '📐', titre: 'L\'angle droit', desc: 'Vérifier avec l\'équerre', audio: true,
      gen: function (R) { var d = R.un([90, 90, 90, 30, 45, 60, 70, 110, 120, 135, 150]), rot = R.un([0, 0, 20, -15, 35]), r = d === 90 ? 'droit' : d < 90 ? 'plus petit' : 'plus grand';
        return { cle: 'ad' + d + rot, vis: CE_angle(d, rot), q: 'Compare cet angle avec le coin de l\'équerre. Il est…', rep: r, choix: [['droit', 'droit (comme l\'équerre)'], ['plus petit', 'plus petit qu\'un angle droit'], ['plus grand', 'plus grand qu\'un angle droit']].map(function (x) { return { t: x[1], v: x[0] }; }), cols: 1, expl: r === 'droit' ? 'Le coin de l\'équerre se pose exactement entre les deux côtés : c\'est un angle droit.' : r === 'plus petit' ? 'Les côtés sont plus serrés que le coin de l\'équerre : l\'angle est plus petit qu\'un angle droit (on dit aigu).' : 'Les côtés sont plus ouverts que le coin de l\'équerre : l\'angle est plus grand qu\'un angle droit (on dit obtus).' }; } },
    /* ---------- Résolution de problèmes (07/12/2026, demande de Matthieu : « axe sur des problèmes mathématiques », « toujours sur le programme scolaire »).
       Cycle 2 (programme de mathématiques, BO 2024) : CP parties-tout, deux étapes jusqu'à 30, multiplicatif et partage jusqu'à 30, énoncés trompeurs ;
       CE1 parties-tout, comparaison, schémas en barres, problèmes mixtes en deux étapes. Cycle 3 (programme 2025) : CM1-CM2 schémas en barres,
       comparaison multiplicative, problèmes à étapes, dénombrement et optimisation, fraction d'une quantité, régulation (« est-ce plausible ? »). ---------- */
    { id: 'pb-calcul-cp', niv: 'CP', emoji: '🧮', titre: 'Le bon calcul', desc: 'On ajoute ou on enlève ?', audio: true,
      gen: function (R) { var p = R.un(CE_ENF), il = PB_il(p), Il = PB_Il(p), o = R.un(PB_OBJ_CP), t = R.ent(0, 5), a, b, q, plus, ex;
        if (t === 0) { a = R.ent(3, 15); b = R.ent(2, 9); q = p[0] + ' a ' + a + ' ' + o[1] + '. On lui en donne ' + b + '. Combien en a-t-' + il + ' maintenant ?'; plus = true; ex = 'On lui en donne : ça augmente. ' + a + ' + ' + b + ' = ' + (a + b) + '.'; }
        else if (t === 1) { a = R.ent(6, 20); b = R.ent(2, a - 2); q = p[0] + ' a ' + a + ' ' + o[1] + '. ' + Il + ' en perd ' + b + '. Combien lui en reste-t-il ?'; plus = false; ex = Il + ' en perd : ça diminue. ' + a + ' − ' + b + ' = ' + (a - b) + '.'; }
        else if (t === 2) { a = R.ent(8, 20); b = R.ent(2, a - 3); q = p[0] + ' gagne ' + b + ' ' + o[1] + '. Maintenant, ' + il + ' en a ' + a + '. Combien en avait-' + il + ' avant ?'; plus = false; ex = 'Attention au piège : on cherche ce qu\'' + il + ' avait avant de gagner, donc on enlève ce qu\'' + il + ' a gagné. ' + a + ' − ' + b + ' = ' + (a - b) + '.'; }
        else if (t === 3) { a = R.ent(8, 20); var c = R.ent(2, a - 3); b = a - c; q = p[0] + ' avait ' + a + ' ' + o[1] + '. Après la récréation, ' + il + ' en a ' + c + '. Combien en a-t-' + il + ' perdu ?'; b = c; plus = false; ex = 'On cherche l\'écart entre ' + a + ' et ' + c + ' : ' + a + ' − ' + c + ' = ' + (a - c) + '.'; }
        else if (t === 4) { a = R.ent(3, 12); b = R.ent(2, 12); var an = R.un([['poules', 'canards'], ['moutons', 'chèvres'], ['chats', 'chiens'], ['lapins', 'cochons']]); q = 'Dans la ferme, il y a ' + a + ' ' + an[0] + ' et ' + b + ' ' + an[1] + '. Combien d\'animaux y a-t-il en tout ?'; plus = true; ex = 'En tout : on réunit les deux groupes. ' + a + ' + ' + b + ' = ' + (a + b) + '.'; }
        else { a = R.ent(8, 20); b = R.ent(2, a - 2); q = 'Il y a ' + a + ' enfants dans le bus : ' + b + ' filles et des garçons. Combien de garçons y a-t-il ?'; plus = false; ex = 'Le tout, c\'est ' + a + '. On enlève les ' + b + ' filles : ' + a + ' − ' + b + ' = ' + (a - b) + ' garçons.'; }
        var bon = plus ? a + '+' + b : a + '-' + b, faux = plus ? a + '-' + b : a + '+' + b, E = function (v) { var m = v.split(/([+-])/); return { t: m[0] + (m[1] === '+' ? ' + ' : ' − ') + m[2], v: v, dit: m[0] + (m[1] === '+' ? ' plus ' : ' moins ') + m[2] }; };
        return { cle: 'pc' + t + q, vis: t < 4 ? grille(o[0], Math.min(a, 20)) : '', q: q + ' Quel calcul faut-il faire ?', rep: bon, choix: R.mel([E(bon), E(faux)]), cols: 2, expl: ex }; } },
    { id: 'pb-bus-cp', niv: 'CP', emoji: '🚌', titre: 'Le bus en deux étapes', desc: 'Ça monte, ça descend', audio: true,
      gen: function (R) { var a = R.ent(4, 15), s1 = R.ent(0, 1), s2 = R.ent(0, 1), b, c, x;
        b = s1 ? R.ent(2, 8) : R.ent(2, a - 2); x = s1 ? a + b : a - b; if (x < 4) s2 = 1;
        c = s2 ? R.ent(2, Math.max(2, Math.min(9, 30 - x))) : R.ent(2, Math.max(2, x - 1));
        if (!s2 && c > x) c = x; var r = s2 ? x + c : x - c;
        var v = function (n, m) { return n + ' passagers ' + (m ? 'montent' : 'descendent'); };
        var q = 'Dans le bus, il y a ' + a + ' passagers. Au premier arrêt, ' + v(b, s1) + '. Au deuxième arrêt, ' + v(c, s2) + '. Combien de passagers y a-t-il dans le bus maintenant ?';
        return { cle: 'bu' + a + s1 + b + s2 + c, vis: '<div style="font-size:46px">🚌</div>' + grille('🧑', a), q: q, rep: r, saisie: 'nombre', expl: 'Première étape : ' + a + (s1 ? ' + ' : ' − ') + b + ' = ' + x + '. Deuxième étape : ' + x + (s2 ? ' + ' : ' − ') + c + ' = ' + r + '.' }; } },
    { id: 'pb-boutique-cp', niv: 'CP', emoji: '🛒', titre: 'La petite épicerie', desc: 'Acheter avec des euros', audio: true,
      gen: function (R) { var p = R.un(CE_ENF), il = PB_il(p), Il = PB_Il(p), t = R.ent(0, 3), A = R.tirer(PB_ART, 2), pa = R.ent(1, 9), pb = R.ent(1, 9), q, rep, ex, vis;
        var eti = function (x, pr) { return '<span style="display:inline-block;margin:4px 10px;text-align:center"><span style="font-size:40px">' + x[0] + '</span><br><b>' + pr + ' €</b></span>'; };
        if (t === 0) { q = p[0] + ' achète ' + A[0][1] + ' à ' + pa + ' € et ' + A[1][1] + ' à ' + pb + ' €. Combien paie-t-' + il + ' ?'; rep = pa + pb; ex = 'On ajoute les deux prix : ' + pa + ' + ' + pb + ' = ' + rep + ' €.'; vis = eti(A[0], pa) + eti(A[1], pb); }
        else if (t === 1) { var m = R.un([10, 20]); pa = R.ent(2, 9); q = p[0] + ' a ' + m + ' €. ' + Il + ' achète ' + A[0][1] + ' à ' + pa + ' €. Combien d\'euros lui reste-t-il ?'; rep = m - pa; ex = 'Il faut enlever le prix : ' + m + ' − ' + pa + ' = ' + rep + ' €.'; vis = eti(A[0], pa); }
        else if (t === 2) { var k = R.ent(2, 5); pa = R.ent(1, 5); q = p[0] + ' achète ' + k + ' ' + A[0][2] + ' à ' + pa + ' € ' + (A[0][3] === 'f' ? 'chacune' : 'chacun') + '. Combien paie-t-' + il + ' ?'; rep = k * pa; ex = k + ' fois ' + pa + ' € : ' + new Array(k + 1).join(pa + ' + ').slice(0, -3) + ' = ' + rep + ' €.'; vis = eti(A[0], pa); }
        else { var k2 = R.ent(2, 5); pa = R.ent(2, 5); var m2 = k2 * pa; q = p[0] + ' a ' + m2 + ' €. Combien ' + de(A[0][2]) + ' à ' + pa + ' € peut-' + il + ' acheter ?'; rep = k2; ex = 'On fait des paquets de ' + pa + ' € : ' + new Array(k2 + 1).join(pa + ' + ').slice(0, -3) + ' = ' + m2 + ' €, donc ' + k2 + ' ' + A[0][2] + '.'; vis = eti(A[0], pa); }
        return { cle: 'bo' + t + q, vis: vis, q: q, dit: PB_eur(q), rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-pattes-cp', niv: 'CP', emoji: '🐔', titre: 'Pattes, roues et oreilles', desc: 'Compter par groupes', audio: true,
      gen: function (R) { var o = R.un(PB_PATTES), k = o[3], n = R.ent(2, Math.min(6, Math.floor(30 / k))), T = n * k, somme = new Array(n + 1).join(k + ' + ').slice(0, -3);
        if (R.ent(0, 2) === 0) return { cle: 'pr' + o[1] + T, vis: '<div style="font-size:44px">' + o[0] + '</div>', q: 'On compte ' + T + ' ' + o[2] + ' ' + de(o[1]) + '. Combien y a-t-il ' + de(o[1]) + ' ?', rep: n, saisie: 'nombre', expl: o[5] + ' a ' + k + ' ' + o[2] + '. ' + somme + ' = ' + T + ' : il y a ' + n + ' ' + o[1] + '.' };
        return { cle: 'pa' + o[1] + n, vis: grille(o[0], n), q: 'Il y a ' + n + ' ' + o[1] + '. Combien ' + de(o[2]) + ' en tout ?', rep: T, saisie: 'nombre', expl: o[5] + ' a ' + k + ' ' + o[2] + ' : ' + somme + ' = ' + T + '.' }; } },
    { id: 'pb-barres-ce1', niv: 'CE1', emoji: '📊', titre: 'Le schéma en barres', desc: 'Le tout et les parties', audio: true,
      gen: function (R) { var p = R.un(CE_ENF), Il = PB_Il(p), a = R.ent(2, 40) * 5, b = R.ent(2, 40) * 5 + R.ent(0, 4), T = a + b, t = R.ent(0, 4), q, rep, cherche;
        if (t === 0) { q = 'Dans la bibliothèque, il y a ' + T + ' livres : ' + a + ' albums et des bandes dessinées. Combien de bandes dessinées y a-t-il ?'; cherche = 'b'; }
        else if (t === 1) { T = R.ent(30, 99); a = R.ent(5, T - 10); b = T - a; q = p[0] + ' a ' + T + ' € dans sa tirelire. ' + Il + ' achète un jeu à ' + a + ' €. Combien d\'euros lui reste-t-il ?'; cherche = 'b'; }
        else if (t === 2) { q = 'Au cinéma, il y a ' + a + ' adultes et ' + b + ' enfants. Combien de spectateurs y a-t-il en tout ?'; cherche = 'T'; }
        else if (t === 3) { q = 'Un fermier a ' + T + ' animaux : des moutons et ' + b + ' chèvres. Combien de moutons a-t-il ?'; cherche = 'a'; }
        else { q = 'Le matin, le boulanger vend ' + a + ' croissants. L\'après-midi, il en vend ' + b + '. Combien de croissants a-t-il vendus dans la journée ?'; cherche = 'T'; }
        rep = cherche === 'T' ? T : cherche === 'a' ? a : b;
        var vis = PB_schema([{ segs: [{ w: a, t: cherche === 'a' ? '?' : a }, { w: b, t: cherche === 'b' ? '?' : b, autre: 1 }] }], { w: T, t: cherche === 'T' ? '?' : T });
        var ex = cherche === 'T' ? 'On cherche le tout : on ajoute les deux parties. ' + a + ' + ' + b + ' = ' + T + '.' : 'On connaît le tout (' + T + ') et une partie : on enlève. ' + T + ' − ' + (cherche === 'a' ? b : a) + ' = ' + rep + '.';
        return { cle: 'ba' + t + q, vis: vis, q: q, dit: PB_eur(q), rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-comparer-ce1', niv: 'CE1', emoji: '⚖️', titre: 'Combien de plus ?', desc: 'Comparer deux quantités', audio: true,
      gen: function (R) { var P = R.tirer(CE_ENF, 2), o = R.un(['billes', 'images', 'timbres', 'cartes']), a = R.ent(30, 400), d = R.ent(2, 30) * 5 + R.ent(0, 4), t = R.ent(0, 3), q, rep, ex, L;
        var n1 = P[0][0], n2 = P[1][0], il2 = PB_il(P[1]);
        if (t === 0) { q = n1 + ' a ' + a + ' ' + o + '. ' + n2 + ' en a ' + d + ' de plus. Combien ' + de(o) + ' a ' + n2 + ' ?'; rep = a + d; ex = n2 + ' en a plus : on ajoute. ' + a + ' + ' + d + ' = ' + rep + '.'; L = [{ nom: n1, segs: [{ w: a, t: a }] }, { nom: n2, segs: [{ w: a, t: '' }, { w: d, t: d, vide: 1 }], fin: '?' }]; }
        else if (t === 1) { a = Math.max(a, d + 10); q = n1 + ' a ' + a + ' ' + o + '. ' + n2 + ' en a ' + d + ' de moins. Combien ' + de(o) + ' a ' + n2 + ' ?'; rep = a - d; ex = n2 + ' en a moins : on enlève. ' + a + ' − ' + d + ' = ' + rep + '.'; L = [{ nom: n1, segs: [{ w: a, t: a }] }, { nom: n2, segs: [{ w: a - d, t: '?' }] }]; }
        else if (t === 2) { var b = a + d; q = n1 + ' a ' + a + ' ' + o + ' et ' + n2 + ' en a ' + b + '. Combien ' + n2 + ' en a-t-' + il2 + ' de plus ' + PB_que(n1) + ' ?'; rep = d; ex = 'On cherche l\'écart : ' + b + ' − ' + a + ' = ' + d + '. (Vérification : ' + a + ' + ' + d + ' = ' + b + '.)'; L = [{ nom: n1, segs: [{ w: a, t: a }] }, { nom: n2, segs: [{ w: a, t: '' }, { w: d, t: '?', vide: 1 }], fin: b }]; }
        else { a = Math.max(a, d + 10); q = n1 + ' a ' + a + ' ' + o + '. C\'est ' + d + ' de plus ' + PB_que(n2) + '. Combien ' + de(o) + ' a ' + n2 + ' ?'; rep = a - d; ex = 'Attention au piège : c\'est ' + n1 + ' qui en a plus, donc ' + n2 + ' en a moins. ' + a + ' − ' + d + ' = ' + rep + '.'; L = [{ nom: n1, segs: [{ w: a - d, t: '' }, { w: d, t: d, vide: 1 }], fin: a }, { nom: n2, segs: [{ w: a - d, t: '?' }] }]; }
        var vis = PB_schema(L);
        return { cle: 'co' + t + q, vis: vis, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-calcul-ce1', niv: 'CE1', emoji: '🤔', titre: 'Quel calcul ?', desc: 'Plus, moins ou fois ?', audio: true,
      gen: function (R) { var P = R.tirer(CE_ENF, 2), p = P[0], il = PB_il(p), Il = PB_Il(p), t = R.ent(0, 5), a, b, q, op, ex;
        if (t === 0) { a = R.ent(3, 9); b = R.un([6, 8, 10, 12]); q = 'Dans une boîte, il y a ' + b + ' feutres. Combien de feutres y a-t-il dans ' + a + ' boîtes ?'; op = '×'; ex = a + ' boîtes toutes pareilles : on multiplie. ' + a + ' × ' + b + ' = ' + a * b + '.'; }
        else if (t === 1) { a = R.ent(20, 80); b = R.ent(5, 19); q = p[0] + ' a ' + a + ' feutres. On lui en offre ' + b + '. Combien de feutres a-t-' + il + ' maintenant ?'; op = '+'; ex = 'On lui en offre : ça augmente. ' + a + ' + ' + b + ' = ' + (a + b) + '.'; }
        else if (t === 2) { a = R.un([24, 36, 48, 50]); b = R.ent(3, 12); q = 'Dans une boîte de ' + a + ' feutres, ' + b + ' feutres ne marchent plus. Combien de feutres marchent encore ?'; op = '−'; ex = 'On enlève ceux qui ne marchent plus : ' + a + ' − ' + b + ' = ' + (a - b) + '.'; }
        else if (t === 3) { a = R.ent(3, 9); b = R.ent(4, 10); q = 'Dans la salle, il y a ' + a + ' rangées de ' + b + ' chaises. Combien de chaises y a-t-il ?'; op = '×'; ex = a + ' rangées de ' + b + ' : ' + a + ' × ' + b + ' = ' + a * b + '.'; }
        else if (t === 4) { a = R.ent(40, 90); b = R.ent(5, 20); q = p[0] + ' a ' + a + ' images. ' + Il + ' en a ' + b + ' de plus ' + PB_que(P[1][0]) + '. Combien d\'images a ' + P[1][0] + ' ?'; op = '−'; ex = 'Attention au piège : « de plus » mais ' + P[1][0] + ' en a moins ' + PB_que(p[0]) + '. ' + a + ' − ' + b + ' = ' + (a - b) + '.'; }
        else { a = R.ent(60, 150); b = R.ent(15, a - 20); q = 'Un livre a ' + a + ' pages. ' + p[0] + ' en a lu ' + b + '. Combien de pages lui reste-t-il à lire ?'; op = '−'; ex = 'On enlève les pages déjà lues : ' + a + ' − ' + b + ' = ' + (a - b) + '.'; }
        var E = function (o) { return { t: a + ' ' + o + ' ' + b, v: o, dit: a + (o === '+' ? ' plus ' : o === '−' ? ' moins ' : ' fois ') + b }; };
        return { cle: 'qc' + t + q, q: q + ' Quel calcul faut-il faire ?', rep: op, choix: R.mel([E('+'), E('−'), E('×')]), cols: 1, expl: ex }; } },
    { id: 'pb-mixtes-ce1', niv: 'CE1', emoji: '🛍️', titre: 'Problèmes mixtes', desc: 'Multiplier, puis ajouter ou enlever', audio: true,
      gen: function (R) { var p = R.un(CE_ENF), il = PB_il(p), Il = PB_Il(p), t = R.ent(0, 2), q, rep, ex;
        if (t === 0) { var o = R.un(PB_ACHATS), k = R.ent(2, 7), pr = R.ent(2, 7), tot = k * pr, bi = tot < 10 ? 10 : tot < 20 ? 20 : 50; q = p[0] + ' achète ' + k + ' ' + o[0] + ' à ' + pr + ' € ' + (o[1] === 'f' ? 'chacune' : 'chacun') + '. ' + Il + ' paie avec un billet de ' + bi + ' €. Combien d\'euros lui rend-on ?'; rep = bi - tot; ex = 'D\'abord le prix : ' + k + ' × ' + pr + ' = ' + tot + ' €. Puis la monnaie : ' + bi + ' − ' + tot + ' = ' + rep + ' €.'; }
        else if (t === 1) { var b = R.ent(4, 8), pg = R.ent(3, 8), n = b * pg + R.ent(5, 30); q = p[0] + ' range ' + n + ' photos dans un album. Sur chaque page, ' + il + ' colle ' + b + ' photos. ' + Il + ' a déjà rempli ' + pg + ' pages. Combien de photos reste-t-il à ranger ?'; rep = n - b * pg; ex = 'Photos déjà rangées : ' + pg + ' × ' + b + ' = ' + b * pg + '. Il en reste ' + n + ' − ' + b * pg + ' = ' + rep + '.'; }
        else { var k2 = R.ent(3, 9), r = R.un([5, 6, 10]), u = R.ent(2, r - 1); q = 'Un fleuriste fait ' + k2 + ' bouquets de ' + r + ' roses. Il lui reste ' + u + ' roses. Combien de roses avait-il ?'; rep = k2 * r + u; ex = 'Dans les bouquets : ' + k2 + ' × ' + r + ' = ' + k2 * r + ' roses. Avec celles qui restent : ' + k2 * r + ' + ' + u + ' = ' + rep + '.'; }
        return { cle: 'mx' + t + q, q: q, dit: PB_eur(q), rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-mystere-ce1', niv: 'CE1', emoji: '🕵️', titre: 'Le nombre mystère', desc: 'Retrouver le nombre de départ', audio: true,
      gen: function (R) { var t = R.ent(0, 3), x = R.ent(12, 300), b = R.ent(5, 60), c, q, r, ch2, ex;
        if (t === 0) { r = x + b; q = 'Je pense à un nombre. J\'ajoute ' + b + ' et je trouve ' + r + '. Quel est ce nombre ?'; ch2 = '? <small>+ ' + b + '</small> → ' + r; ex = 'On fait le chemin à l\'envers : on enlève ' + b + '. ' + r + ' − ' + b + ' = ' + x + '. Vérification : ' + x + ' + ' + b + ' = ' + r + '.'; }
        else if (t === 1) { x = Math.max(x, b + 5); r = x - b; q = 'Je pense à un nombre. J\'enlève ' + b + ' et je trouve ' + r + '. Quel est ce nombre ?'; ch2 = '? <small>− ' + b + '</small> → ' + r; ex = 'On fait le chemin à l\'envers : on ajoute ' + b + '. ' + r + ' + ' + b + ' = ' + x + '.'; }
        else if (t === 2) { x = R.ent(6, 50); r = 2 * x; q = 'Je pense à un nombre. Je le double et je trouve ' + r + '. Quel est ce nombre ?'; ch2 = '? <small>double</small> → ' + r; ex = 'Le contraire du double, c\'est la moitié : la moitié de ' + r + ', c\'est ' + x + '.'; }
        else { c = R.ent(5, 40); x = Math.max(x, c); r = x + b - c; q = 'Je pense à un nombre. J\'ajoute ' + b + ', puis j\'enlève ' + c + ', et je trouve ' + r + '. Quel est ce nombre ?'; ch2 = '? <small>+ ' + b + '</small> → ? <small>− ' + c + '</small> → ' + r; ex = 'À l\'envers : ' + r + ' + ' + c + ' = ' + (r + c) + ', puis ' + (r + c) + ' − ' + b + ' = ' + x + '.'; }
        return { cle: 'ny' + t + q, vis: '<div style="font-size:28px;font-weight:700">' + ch2 + '</div>', q: q, rep: x, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-barres-cm1', niv: 'CM1', emoji: '📊', titre: 'Schémas en barres', desc: 'Fois plus, en tout, de plus',
      gen: function (R) { var P = R.tirer(CE_ENF, 2), n1 = P[0][0], n2 = P[1][0], t = R.ent(0, 3), x = R.ent(4, 40), k = R.ent(2, 5), q, rep = x, ex, L, T, d;
        var parts = function (n, lab) { var s = []; for (var i = 0; i < n; i++) s.push({ w: 1, t: i === 0 ? lab : '' }); return s; };
        if (t === 0) { T = x * (k + 1); q = n1 + ' et ' + n2 + ' ont ' + T + ' billes en tout. ' + n2 + ' en a ' + k + ' fois plus ' + PB_que(n1) + '. Combien de billes a ' + n1 + ' ?'; ex = 'Le schéma montre ' + (k + 1) + ' parts égales : 1 pour ' + n1 + ', ' + k + ' pour ' + n2 + '. ' + T + ' ÷ ' + (k + 1) + ' = ' + x + '. Vérification : ' + x + ' + ' + x * k + ' = ' + T + '.'; L = [{ nom: n1, segs: parts(1, '?') }, { nom: n2, segs: parts(k, '') }]; }
        else if (t === 1) { d = R.ent(2, 30); T = 2 * x + d; q = n1 + ' et ' + n2 + ' ont ' + T + ' € en tout. ' + n2 + ' a ' + d + ' € de plus ' + PB_que(n1) + '. Combien d\'euros a ' + n1 + ' ?'; ex = 'On retire d\'abord les ' + d + ' € de plus : ' + T + ' − ' + d + ' = ' + (T - d) + '. Il reste deux parts égales : ' + (T - d) + ' ÷ 2 = ' + x + ' €.'; L = [{ nom: n1, segs: [{ w: x, t: '?' }] }, { nom: n2, segs: [{ w: x, t: '' }, { w: Math.max(d, x / 4), t: d, vide: 1 }] }]; }
        else if (t === 2) { d = x * (k - 1); q = n2 + ' a ' + k + ' fois plus de cartes ' + PB_que(n1) + ', soit ' + d + ' cartes de plus. Combien de cartes a ' + n1 + ' ?'; ex = 'La différence correspond à ' + (k - 1) + ' part' + (k > 2 ? 's' : '') + ' : ' + d + ' ÷ ' + (k - 1) + ' = ' + x + '. Vérification : ' + n2 + ' en a ' + x * k + ', et ' + x * k + ' − ' + x + ' = ' + d + '.'; L = [{ nom: n1, segs: parts(1, '?') }, { nom: n2, segs: parts(1, '').concat([{ w: k - 1, t: d, vide: 1 }]) }]; }
        else { T = x * (k + 1); q = 'Un ruban de ' + T + ' cm est coupé en deux morceaux. Le grand morceau est ' + k + ' fois plus long que le petit. Combien mesure le petit morceau ?'; ex = 'Le ruban fait ' + (k + 1) + ' parts égales : ' + T + ' ÷ ' + (k + 1) + ' = ' + x + ' cm. Le grand mesure ' + x * k + ' cm.'; L = [{ segs: parts(1, '?').concat([{ w: k, t: '', autre: 1 }]) }]; }
        return { cle: 'b1' + t + q, vis: PB_schema(L, t === 3 ? { w: k + 1, t: T + ' cm' } : null), q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-etapes-cm1', niv: 'CM1', emoji: '🪜', titre: 'Problèmes en plusieurs étapes', desc: 'Monnaie, achats, économies',
      gen: function (R) { var p = R.un(CE_ENF), il = PB_il(p), Il = PB_Il(p), t = R.ent(0, 3), q, rep, ex;
        if (t === 0) { var k = R.ent(2, 4), pc = R.un([150, 180, 220, 250, 290, 320]), s = R.un([90, 120, 135, 150, 175]), tot = k * pc + s, bi = tot < 1000 ? 1000 : 2000; q = p[0] + ' achète ' + k + ' cahiers à ' + PB_e(pc) + ' et un stylo à ' + PB_e(s) + '. ' + Il + ' paie avec un billet de ' + PB_e(bi) + '. Combien lui rend-on ?'; rep = (bi - tot) / 100; ex = 'Les cahiers : ' + k + ' × ' + PB_e(pc) + ' = ' + PB_e(k * pc) + '. Avec le stylo : ' + PB_e(tot) + '. On rend ' + PB_e(bi) + ' − ' + PB_e(tot) + ' = ' + PB_e(bi - tot) + '.'; }
        else if (t === 1) { var n = R.ent(20, 30), C = R.un([180, 240, 300, 350]), e = R.ent(3, 8); q = 'Une classe de ' + n + ' élèves part en sortie. Le car coûte ' + C + ' € et l\'entrée du musée coûte ' + e + ' € par élève. Combien coûte la sortie en tout ?'; rep = C + n * e; ex = 'Les entrées : ' + n + ' × ' + e + ' = ' + n * e + ' €. Avec le car : ' + C + ' + ' + n * e + ' = ' + rep + ' €.'; }
        else if (t === 2) { var m = R.ent(20, 80), g = R.ent(5, 15), w = R.ent(4, 10), v = R.ent(Math.floor((m + g * w) / 2), m + g * w - 5); q = p[0] + ' a ' + m + ' € d\'économies. ' + Il + ' gagne ' + g + ' € par semaine pendant ' + w + ' semaines, puis ' + il + ' achète une trottinette à ' + v + ' €. Combien d\'euros lui reste-t-il ?'; rep = m + g * w - v; ex = 'Ce qu\'' + il + ' gagne : ' + w + ' × ' + g + ' = ' + g * w + ' €. ' + Il + ' a alors ' + m + ' + ' + g * w + ' = ' + (m + g * w) + ' €. Après l\'achat : ' + (m + g * w) + ' − ' + v + ' = ' + rep + ' €.'; }
        else { var f = R.ent(3, 6), b = R.un([24, 30, 36, 40]), vd = R.ent(Math.floor(f * b / 2), f * b - 20), dn = R.ent(5, 12); q = 'Le boulanger fait ' + f + ' fournées de ' + b + ' croissants. Il en vend ' + vd + ', puis il en donne ' + dn + ' à une association. Combien de croissants lui reste-t-il ?'; rep = f * b - vd - dn; ex = 'Il en fait ' + f + ' × ' + b + ' = ' + f * b + '. Il en part ' + vd + ' + ' + dn + ' = ' + (vd + dn) + '. Il en reste ' + f * b + ' − ' + (vd + dn) + ' = ' + rep + '.'; }
        return { cle: 'e1' + t + q, q: q, rep: rep, saisie: t === 0 ? 'decimal' : 'nombre', expl: ex }; } },
    { id: 'pb-denombrer-cm1', niv: 'CM1', emoji: '🔢', titre: 'Combien de façons ?', desc: 'Dénombrer, optimiser',
      gen: function (R) { var t = R.ent(0, 4), q, rep, ex;
        if (t === 0) { var tp = R.un([4, 6, 8]), n = tp * R.ent(3, 9) + R.ent(1, tp - 1); q = n + ' invités doivent s\'asseoir à des tables de ' + tp + ' places. Combien de tables faut-il au minimum ?'; rep = Math.floor(n / tp) + 1; ex = n + ' = ' + tp + ' × ' + Math.floor(n / tp) + ' + ' + n % tp + ' : ' + Math.floor(n / tp) + ' tables pleines, et une table de plus pour ' + (n % tp === 1 ? 'le dernier invité' : 'les ' + n % tp + ' derniers invités') + '. Il faut ' + rep + ' tables.'; }
        else if (t === 1) { var m = R.ent(6, 39), r = m, s = [], V = [10, 5, 2, 1]; V.forEach(function (v) { while (r >= v) { s.push(v); r -= v; } }); q = 'On a des billets de 10 € et de 5 €, et des pièces de 2 € et de 1 €. Combien de billets et de pièces faut-il au minimum pour payer exactement ' + m + ' € ?'; rep = s.length; ex = 'On prend d\'abord les plus grosses valeurs : ' + s.join(' + ') + ' = ' + m + ' €. Il faut ' + s.length + (s.length > 1 ? ' billets ou pièces au minimum.' : ' billet.'); }
        else if (t === 2) { var a = R.ent(2, 6), b = R.ent(2, 5); q = 'On choisit un parfum parmi ' + a + ' et un coulis parmi ' + b + '. Combien de glaces différentes peut-on composer ?'; rep = a * b; ex = 'Pour chaque parfum, il y a ' + b + ' coulis possibles : ' + a + ' × ' + b + ' = ' + rep + ' glaces.'; }
        else if (t === 3) { var n2 = R.ent(3, 6); q = n2 + ' amis se serrent la main. Chacun serre la main de chaque autre une seule fois. Combien de poignées de main y a-t-il en tout ?'; rep = n2 * (n2 - 1) / 2; var l = []; for (var i = n2 - 1; i >= 1; i--) l.push(i); ex = 'Le premier serre ' + (n2 - 1) + ' mains, le deuxième ' + (n2 - 2 === 1 ? '1 nouvelle main' : (n2 - 2) + ' nouvelles mains') + ', et ainsi de suite : ' + l.join(' + ') + ' = ' + rep + '.'; }
        else { var D = R.un([[3, 3, 6, 'Avec 1, 2 et 3 : 123, 132, 213, 231, 312, 321.', 'les chiffres 1, 2 et 3', 'de 3 chiffres'], [3, 2, 6, 'Avec 4, 5 et 7 : 45, 47, 54, 57, 74, 75.', 'les chiffres 4, 5 et 7', 'de 2 chiffres'], [4, 2, 12, '4 choix pour le premier chiffre, puis 3 pour le deuxième : 4 × 3 = 12.', 'les chiffres 1, 3, 5 et 8', 'de 2 chiffres']]); q = 'Avec ' + D[4] + ', chacun utilisé une seule fois, combien de nombres ' + D[5] + ' différents peut-on écrire ?'; rep = D[2]; ex = D[3] + ' Il y en a ' + D[2] + '.'; }
        return { cle: 'dn' + t + q, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-fraction-cm1', niv: 'CM1', emoji: '🍫', titre: 'Fractions dans les problèmes', desc: 'Un tiers de 12 billes',
      gen: function (R) { var p = R.un(CE_ENF), P2 = R.un(CE_ENF.filter(function (x) { return x !== p; })), il = PB_il(p), Il = PB_Il(p), F = R.un([[2, 'la moitié'], [3, 'le tiers'], [4, 'le quart'], [5, 'le cinquième'], [10, 'le dixième']]), d = F[0], t = R.ent(0, 3), q, rep, ex, n;
        if (t === 0) { n = d * R.ent(3, 12); q = p[0] + ' a ' + n + ' billes. ' + Il + ' en donne ' + F[1] + ' à ' + P2[0] + '. Combien de billes donne-t-' + il + ' ?'; rep = n / d; ex = PB_cap(F[1]) + ' de ' + n + ', c\'est ' + n + ' ÷ ' + d + ' = ' + rep + '.'; }
        else if (t === 1) { n = R.un([100, 200, 400, 1000]); if (d === 3) { d = 4; F = [4, 'le quart']; } q = p[0] + ' participe à une course de ' + n + ' m. ' + Il + ' a déjà couru ' + F[1] + ' de la distance. Combien de mètres lui reste-t-il à courir ?'; rep = n - n / d; ex = Il + ' a couru ' + n + ' ÷ ' + d + ' = ' + n / d + ' m. Il reste ' + n + ' − ' + n / d + ' = ' + rep + ' m.'; }
        else if (t === 2) { n = d * R.ent(Math.ceil(16 / d), Math.floor(30 / d)); q = 'Dans une classe de ' + n + ' élèves, ' + F[1] + ' des élèves apporte son goûter. Combien d\'élèves n\'apportent pas leur goûter ?'; rep = n - n / d; ex = PB_cap(F[1]) + ' de ' + n + ' : ' + n + ' ÷ ' + d + ' = ' + n / d + ' élèves. Les autres : ' + n + ' − ' + n / d + ' = ' + rep + '.'; }
        else { var nn = R.un([2, 3]), dd = R.un([4, 5]); n = dd * R.ent(3, 10); q = p[0] + ' ouvre un sac de ' + n + ' bonbons. ' + Il + ' en mange les ' + fr(nn, dd) + '. Combien de bonbons mange-t-' + il + ' ?'; rep = n / dd * nn; ex = 'D\'abord ' + fr(1, dd) + ' : ' + n + ' ÷ ' + dd + ' = ' + n / dd + '. Puis les ' + fr(nn, dd) + ' : ' + nn + ' × ' + n / dd + ' = ' + rep + '.'; }
        return { cle: 'f1' + t + q, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-detective-cm1', niv: 'CM1', emoji: '🔎', titre: 'Le détective des problèmes', desc: 'Donnée inutile, réponse plausible ?',
      gen: function (R) {
        if (R.ent(0, 1)) { var V = R.un(PB_PLAUS); return { cle: 'pl' + V[0], q: '« ' + V[0] + ' » Est-ce plausible ?', rep: V[1] ? 'oui' : 'non', choix: [{ t: 'Oui, c\'est plausible', v: 'oui' }, { t: 'Non, ce n\'est pas possible', v: 'non' }], cols: 1, expl: V[2] }; }
        var p = R.un(CE_ENF), il = PB_il(p), t = R.ent(0, 4), a = R.ent(3, 9), b = R.ent(4, 12), c = R.ent(7, 11), q, inut, utiles, ex;
        if (t === 0) { q = p[0] + ' a ' + c + ' ans. ' + PB_Il(p) + ' achète ' + a + ' livres à ' + b + ' € chacun. Combien paie-t-' + il + ' ?'; inut = c + ' ans'; utiles = [a + ' livres', b + ' € chacun']; ex = 'L\'âge ne sert à rien : on calcule ' + a + ' × ' + b + ' = ' + a * b + ' €.'; }
        else if (t === 1) { var e = R.ent(30, 45), h = R.ent(7, 9); q = 'Le car part à ' + h + ' h avec ' + e + ' élèves. Au premier arrêt, ' + a + ' élèves descendent. Combien d\'élèves reste-t-il dans le car ?'; inut = h + ' h'; utiles = [e + ' élèves', a + ' élèves descendent']; ex = 'L\'heure ne sert à rien : ' + e + ' − ' + a + ' = ' + (e - a) + ' élèves.'; }
        else if (t === 2) { var v = R.ent(6, 15), po = R.ent(20, 40), l = R.ent(15, 25); q = 'Une ferme a ' + v + ' vaches et ' + po + ' poules. Chaque vache donne ' + l + ' litres de lait par jour. Combien de litres de lait les vaches donnent-elles par jour ?'; inut = po + ' poules'; utiles = [v + ' vaches', l + ' litres par vache']; ex = 'Les poules ne donnent pas de lait : ' + v + ' × ' + l + ' = ' + v * l + ' litres.'; }
        else if (t === 3) { var L = R.ent(10, 20), lg = R.ent(5, 9); q = 'Un jardin rectangulaire mesure ' + L + ' m de long et ' + lg + ' m de large. Il y a ' + a + ' arbres dans le jardin. Quel est le périmètre du jardin ?'; inut = a + ' arbres'; utiles = [L + ' m de long', lg + ' m de large']; ex = 'Le nombre d\'arbres ne sert à rien : 2 × (' + L + ' + ' + lg + ') = ' + 2 * (L + lg) + ' m.'; }
        else { var pg = R.ent(8, 15) * 10, j = R.un([10, 20]), ta = R.un(['1,32 m', '1,35 m', '1,40 m', '1,28 m']); q = p[0] + ' mesure ' + ta + '. ' + PB_Il(p) + ' lit un livre de ' + pg + ' pages, ' + j + ' pages par jour. En combien de jours finit-' + il + ' le livre ?'; inut = ta; utiles = [pg + ' pages', j + ' pages par jour']; ex = 'La taille ne sert à rien : ' + pg + ' ÷ ' + j + ' = ' + pg / j + ' jours.'; }
        return { cle: 'di' + t + q, q: q + '<br><br><b>Quelle information ne sert à rien ?</b>', rep: inut, choix: R.mel([inut].concat(utiles)).map(function (x) { return { t: x, v: x }; }), cols: 1, expl: ex }; } },
    { id: 'pb-barres-cm2', niv: 'CM2', emoji: '📊', titre: 'Schémas en barres (CM2)', desc: 'Fractions et parts inégales',
      gen: function (R) { var P = R.tirer(CE_ENF, 3), p = P[0], il = PB_il(p), t = R.ent(0, 2), q, rep, ex, vis;
        if (t === 0) { var F = R.un([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5]]), n = F[0], d = F[1], u = R.ent(3, 15) * (R.ent(0, 1) ? 1 : 2), r = u * (d - n); q = p[0] + ' dépense ' + (n === 1 ? fr(n, d) : 'les ' + fr(n, d)) + ' de son argent. Il lui reste ' + r + ' €. Combien d\'euros avait-' + il + ' au départ ?'; rep = u * d; ex = 'Il reste ' + (d - n) + ' part' + (d - n > 1 ? 's' : '') + ' sur ' + d + ' : une part vaut ' + r + ' ÷ ' + (d - n) + ' = ' + u + ' €. Au départ : ' + d + ' × ' + u + ' = ' + rep + ' €.'; var s = []; for (var i = 0; i < d; i++) s.push(i < n ? { w: 1, t: '', vide: 1 } : { w: 1, t: '', autre: 1 }); vis = PB_schema([{ segs: s }], { w: d, t: '?' }) + '<div class="petit">En pointillés : ce qui est dépensé. En couleur : ce qui reste (' + r + ' €).</div>'; }
        else if (t === 1) { var x = R.ent(5, 30); q = p[0] + ', ' + P[1][0] + ' et ' + P[2][0] + ' se partagent ' + x * 6 + ' €. ' + P[1][0] + ' reçoit 2 fois plus ' + PB_que(p[0]) + ', et ' + P[2][0] + ' 3 fois plus ' + PB_que(p[0]) + '. Combien d\'euros reçoit ' + p[0] + ' ?'; rep = x; ex = '1 + 2 + 3 = 6 parts égales : ' + x * 6 + ' ÷ 6 = ' + x + ' €. ' + P[1][0] + ' reçoit ' + 2 * x + ' € et ' + P[2][0] + ' ' + 3 * x + ' €.'; var pp = function (k, lab) { var s2 = []; for (var j = 0; j < k; j++) s2.push({ w: 1, t: j === 0 ? lab : '' }); return s2; }; vis = PB_schema([{ nom: p[0], segs: pp(1, '?') }, { nom: P[1][0], segs: pp(2, '') }, { nom: P[2][0], segs: pp(3, '') }]); }
        else { var y = R.ent(40, 400), dd = R.ent(10, 150), T = 2 * y + dd; q = 'Un club compte ' + T + ' membres. Il y a ' + dd + ' adultes de plus que d\'enfants. Combien d\'enfants le club compte-t-il ?'; rep = y; ex = 'Sans les ' + dd + ' adultes en plus : ' + T + ' − ' + dd + ' = ' + (T - dd) + ', soit deux parts égales. ' + (T - dd) + ' ÷ 2 = ' + y + ' enfants (et ' + (y + dd) + ' adultes).'; vis = PB_schema([{ nom: 'enfants', segs: [{ w: y, t: '?' }] }, { nom: 'adultes', segs: [{ w: y, t: '' }, { w: Math.max(dd, y / 4), t: dd, vide: 1 }] }]); }
        return { cle: 'b2' + t + q, vis: vis, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-etapes-cm2', niv: 'CM2', emoji: '🪜', titre: 'Problèmes à étapes (CM2)', desc: 'Décimaux, durées, longueurs',
      gen: function (R) { var p = R.un(CE_ENF), il = PB_il(p), t = R.ent(0, 2), q, rep, ex;
        if (t === 0) { var kg = R.ent(2, 5), pk = R.un([180, 220, 240, 260, 320, 350]), k = R.ent(2, 4), b = R.un([95, 110, 120, 130]), tot = kg * pk + k * b; q = p[0] + ' achète ' + kg + ' kg de pommes à ' + PB_e(pk) + ' le kilo et ' + k + ' baguettes à ' + PB_e(b) + ' l\'une. Combien paie-t-' + il + ' en tout ?'; rep = tot / 100; ex = 'Les pommes : ' + kg + ' × ' + PB_e(pk) + ' = ' + PB_e(kg * pk) + '. Les baguettes : ' + k + ' × ' + PB_e(b) + ' = ' + PB_e(k * b) + '. En tout : ' + PB_e(tot) + '.'; return { cle: 'e2' + q, q: q, rep: rep, saisie: 'decimal', expl: ex }; }
        if (t === 1) { var h = R.ent(13, 20), m = R.un([0, 5, 10, 15, 20, 30, 40, 45, 50]), du = R.un([75, 85, 90, 95, 100, 105, 110, 120, 125, 135]), fin = h * 60 + m + du, H = function (x) { var mm = x % 60; return Math.floor(x / 60) + ' h ' + (mm < 10 ? '0' : '') + mm; }; q = 'Un film commence à ' + H(h * 60 + m) + ' et dure ' + du + ' min. À quelle heure finit-il ?'; rep = H(fin); ex = du % 60 ? du + ' min = ' + Math.floor(du / 60) + ' h ' + du % 60 + ' min. ' + H(h * 60 + m) + ' + ' + Math.floor(du / 60) + ' h = ' + H(h * 60 + m + 60 * Math.floor(du / 60)) + ', puis + ' + du % 60 + ' min = ' + H(fin) + '.' : du + ' min = ' + du / 60 + ' h. ' + H(h * 60 + m) + ' + ' + du / 60 + ' h = ' + H(fin) + '.'; return { cle: 'e2' + q, q: q, rep: rep, choix: R.qcm(rep, [H(fin + 10), H(fin - 10), H(h * 60 + m + du % 100 + Math.floor(du / 100) * 60), H(fin + 60), H(fin - 60)].filter(function (z) { return z !== rep; }), 4).map(function (z) { return { t: z, v: z }; }), cols: 2, expl: ex }; }
        var L = R.ent(10, 30), n = R.ent(3, 6), l = R.un([125, 150, 175, 225, 250, 275, 320, 350]), reste = L * 100 - n * l; if (reste <= 0) { L = Math.ceil(n * l / 100) + R.ent(1, 5); reste = L * 100 - n * l; }
        q = 'Un rouleau contient ' + L + ' m de ficelle. On coupe ' + n + ' morceaux de ' + nb(l / 100) + ' m. Combien de mètres de ficelle reste-t-il ?'; rep = reste / 100; ex = 'On a coupé ' + n + ' × ' + nb(l / 100) + ' = ' + nb(n * l / 100) + ' m. Il reste ' + L + ' − ' + nb(n * l / 100) + ' = ' + nb(reste / 100) + ' m.';
        return { cle: 'e2' + q, q: q, rep: rep, saisie: 'decimal', expl: ex }; } },
    { id: 'pb-tarifs-cm2', niv: 'CM2', emoji: '🚕', titre: 'Tarifs et formules', desc: 'Un prix fixe, plus un prix par unité',
      gen: function (R) { var t = R.ent(0, 3), f = R.ent(2, 6), u = R.ent(2, 4), n = R.ent(3, 15), q, rep, ex;
        if (t === 0) { q = 'Un taxi coûte ' + f + ' € au départ, puis ' + u + ' € par kilomètre. Combien coûte un trajet de ' + n + ' km ?'; rep = f + u * n; ex = f + ' + ' + u + ' × ' + n + ' = ' + f + ' + ' + u * n + ' = ' + rep + ' €. On multiplie avant d\'ajouter.'; }
        else if (t === 1) { var T = f + u * n; q = 'Un taxi coûte ' + f + ' € au départ, puis ' + u + ' € par kilomètre. Le trajet a coûté ' + T + ' €. Combien de kilomètres a-t-on parcourus ?'; rep = n; ex = 'On enlève le prix de départ : ' + T + ' − ' + f + ' = ' + (T - f) + ' €. Puis ' + (T - f) + ' ÷ ' + u + ' = ' + n + ' km.'; }
        else if (t === 2) { var ins = R.un([20, 25, 30, 40]), mo = R.un([12, 15, 18, 20]), m = R.ent(3, 10); q = 'Un club de sport demande ' + ins + ' € d\'inscription, puis ' + mo + ' € par mois. Combien paie-t-on pour ' + m + ' mois ?'; rep = ins + mo * m; ex = ins + ' + ' + mo + ' × ' + m + ' = ' + ins + ' + ' + mo * m + ' = ' + rep + ' €.'; }
        else { var pr = R.un([8, 12, 15]), liv = R.un([4, 5, 6]); q = 'On commande des tee-shirts à ' + pr + ' € pièce. La livraison coûte ' + liv + ' €. Quelle formule donne le prix à payer pour N tee-shirts ?'; rep = 'a'; var Fo = [['a', '(N × ' + pr + ') + ' + liv], ['b', '(N + ' + liv + ') × ' + pr], ['c', 'N × (' + pr + ' + ' + liv + ')'], ['d', 'N + ' + pr + ' + ' + liv]]; return { cle: 'tf' + pr + liv, q: q, rep: rep, choix: R.mel(Fo.map(function (x) { return { t: x[1], v: x[0] }; })), cols: 1, expl: 'Chaque tee-shirt coûte ' + pr + ' € : N × ' + pr + '. La livraison se paie une seule fois : + ' + liv + '. Par exemple, pour 3 tee-shirts : 3 × ' + pr + ' + ' + liv + ' = ' + (3 * pr + liv) + ' €.' }; }
        return { cle: 'ta' + t + q, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-optim-cm2', niv: 'CM2', emoji: '🚚', titre: 'Le meilleur choix', desc: 'Le moins cher, le moins de trajets',
      gen: function (R) { var t = R.ent(0, 3), q, rep, ex;
        if (t === 0) { var c = R.un([45, 50, 55, 60]), n = c * R.ent(2, 5) + R.ent(1, c - 1); q = n + ' élèves partent en sortie dans des cars de ' + c + ' places. Combien de cars faut-il au minimum ?'; rep = Math.floor(n / c) + 1; ex = n + ' = ' + c + ' × ' + Math.floor(n / c) + ' + ' + n % c + ' : ' + Math.floor(n / c) + ' cars pleins ne suffisent pas, il en faut un de plus pour ' + (n % c === 1 ? 'le dernier élève' : 'les ' + n % c + ' élèves qui restent') + ' : ' + rep + ' cars.'; }
        else if (t === 1) { var a = R.un([4, 6, 8]), b = R.un([10, 12, 16]), ua = R.ent(25, 60), ub = ua + R.un([-10, -5, 5, 10]), o = R.un([['yaourts', 'yaourt'], ['œufs', 'œuf'], ['compotes', 'compote']]); q = 'Lot A : ' + a + ' ' + o[0] + ' pour ' + PB_e(a * ua) + '. Lot B : ' + b + ' ' + o[0] + ' pour ' + PB_e(b * ub) + '. Quel lot est le moins cher pour un ' + (o[1] === 'compote' ? 'pot de compote' : o[1]) + ' ?'; rep = ua < ub ? 'A' : 'B'; ex = 'On calcule le prix d\'un seul : lot A, ' + PB_e(a * ua) + ' ÷ ' + a + ' = ' + PB_e(ua) + ' ; lot B, ' + PB_e(b * ub) + ' ÷ ' + b + ' = ' + PB_e(ub) + '. Le lot ' + rep + ' est le moins cher à l\'unité.'; return { cle: 'op' + q, q: q, rep: rep, choix: [{ t: 'Le lot A', v: 'A' }, { t: 'Le lot B', v: 'B' }], cols: 2, expl: ex }; }
        else if (t === 2) { var M = R.un([300, 400, 450, 500, 630]), kg = R.un([35, 40, 45, 55, 60, 70]); q = 'Un ascenseur peut porter au plus ' + M + ' kg. Combien de caisses de ' + kg + ' kg peut-on monter en un seul voyage, au maximum ?'; rep = Math.floor(M / kg); ex = kg + ' × ' + rep + ' = ' + kg * rep + ' kg, et ' + kg + ' × ' + (rep + 1) + ' = ' + kg * (rep + 1) + ' kg, c\'est trop. Au maximum : ' + rep + ' caisses.'; }
        else { var m = R.ent(30, 90), pr = R.un([7, 8, 9, 11, 12]); if (m % pr === 0) m++; q = 'Avec ' + m + ' €, combien de places de cinéma à ' + pr + ' € peut-on acheter, au maximum ?'; rep = Math.floor(m / pr); ex = pr + ' × ' + rep + ' = ' + pr * rep + ' €, et il reste ' + (m - pr * rep) + ' €, pas assez pour une place de plus. Au maximum : ' + rep + ' places.'; }
        return { cle: 'op' + t + q, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-ordre-cm2', niv: 'CM2', emoji: '🎯', titre: 'Ordre de grandeur', desc: 'Estimer avant de calculer',
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var c = R.ent(2, 9), a = c * 100 + R.un([-3, -2, -1, 1, 2, 3]), b = R.ent(3, 9), v = c * 100 * b; return { cle: 'og' + a + 'x' + b, q: 'Sans poser l\'opération, quel est le résultat le plus proche de <b>' + nb(a) + ' × ' + b + '</b> ?', rep: v, choix: R.mel([v / 10, v, v * 10, v * 100]).map(function (x) { return { t: nb(x), v: x }; }), cols: 2, expl: nb(a) + ' est proche de ' + nb(c * 100) + ' : ' + nb(c * 100) + ' × ' + b + ' = ' + nb(v) + '. Le résultat exact (' + nb(a * b) + ') est tout près.' }; }
        if (t === 1) { var x = R.ent(11, 49) * 100 + R.ent(1, 98), y = R.ent(11, 49) * 100 + R.ent(1, 98), s = Math.round(x / 1000) * 1000 + Math.round(y / 1000) * 1000; return { cle: 'og' + x + '+' + y, q: 'Quel est l\'ordre de grandeur de <b>' + nb(x) + ' + ' + nb(y) + '</b> ?', rep: s, choix: R.qcm(s, [s / 10, s * 10, s + 3000, Math.max(1000, s - 3000)], 4).map(function (z) { return { t: nb(z), v: z }; }), cols: 2, expl: 'On arrondit au millier : ' + nb(Math.round(x / 1000) * 1000) + ' + ' + nb(Math.round(y / 1000) * 1000) + ' = ' + nb(s) + '. Le résultat exact est ' + nb(x + y) + '.' }; }
        var G = R.un(PB_GRANDEURS); return { cle: 'og' + G[0], q: G[0], rep: G[1], choix: R.mel([G[1]].concat(G[2])).map(function (z) { return { t: z, v: z }; }), cols: 2, expl: G[3] }; } },
    /* ---------- 08/12/2026 : problèmes CE2 (programme cycle 2, annexe 4) ---------- */
    { id: 'pb-barres-ce2', niv: 'CE2', emoji: '📊', titre: 'Schémas en barres (CE2)', desc: 'Le tout, les parties, l\'écart', audio: true,
      gen: function (R) { var P = R.tirer(CE_ENF, 2), p = P[0], t = R.ent(0, 4), a, b, c, T, q, rep, ex, vis;
        if (t === 0) { a = R.ent(10, 40) * 10 + R.ent(0, 9); b = R.ent(10, 30) * 10 + R.ent(0, 9); c = R.ent(5, 30) * 10; T = a + b + c; q = 'Dans la bibliothèque, il y a ' + T + ' livres : ' + a + ' romans, ' + b + ' albums et des bandes dessinées. Combien de bandes dessinées y a-t-il ?'; rep = c; ex = 'On connaît le tout et deux parties : ' + T + ' − ' + a + ' − ' + b + ' = ' + c + '. On peut aussi ajouter les deux parties d\'abord : ' + a + ' + ' + b + ' = ' + (a + b) + ', puis ' + T + ' − ' + (a + b) + ' = ' + c + '.'; vis = PB_schema([{ segs: [{ w: a, t: a }, { w: b, t: b, autre: 1 }, { w: c, t: '?' }] }], { w: T, t: T }); }
        else if (t === 1) { a = R.ent(150, 600); b = R.ent(120, 500); T = a + b; q = 'Un camion transporte ' + a + ' kg de pommes et ' + b + ' kg de poires. Quelle masse de fruits transporte-t-il en tout ?'; rep = T; ex = 'On cherche le tout : ' + a + ' + ' + b + ' = ' + T + ' kg.'; vis = PB_schema([{ segs: [{ w: a, t: a }, { w: b, t: b, autre: 1 }] }], { w: T, t: '?' }); }
        else if (t === 2) { a = R.ent(200, 800); b = R.ent(30, a - 50); q = 'Le stade d\'Arles a ' + a + ' places. Celui de Nîmes en a ' + b + ' de moins. Combien de places a le stade de Nîmes ?'; rep = a - b; ex = 'Nîmes en a moins : on enlève. ' + a + ' − ' + b + ' = ' + rep + '.'; vis = PB_schema([{ nom: 'Arles', segs: [{ w: a - b, t: '' }, { w: b, t: b, vide: 1 }], fin: a }, { nom: 'Nîmes', segs: [{ w: a - b, t: '?' }] }]); }
        else if (t === 3) { a = R.ent(120, 500); b = a + R.ent(25, 300); q = p[0] + ' a lu ' + a + ' pages ce trimestre et ' + P[1][0] + ' en a lu ' + b + '. Combien de pages ' + P[1][0] + ' a-t-' + PB_il(P[1]) + ' lues de plus ' + PB_que(p[0]) + ' ?'; rep = b - a; ex = 'On cherche l\'écart : ' + b + ' − ' + a + ' = ' + rep + '. Vérification : ' + a + ' + ' + rep + ' = ' + b + '.'; vis = PB_schema([{ nom: p[0], segs: [{ w: a, t: a }] }, { nom: P[1][0], segs: [{ w: a, t: '' }, { w: b - a, t: '?', vide: 1 }], fin: b }]); }
        else { a = R.ent(300, 900); b = R.ent(100, a - 100); c = R.ent(20, a - b - 20); q = 'Une salle de spectacle a ' + a + ' places. Le soir de la fête, ' + b + ' places sont occupées par des parents et ' + c + ' par des enfants. Combien de places restent libres ?'; rep = a - b - c; ex = 'Places occupées : ' + b + ' + ' + c + ' = ' + (b + c) + '. Places libres : ' + a + ' − ' + (b + c) + ' = ' + rep + '.'; vis = PB_schema([{ segs: [{ w: b, t: b }, { w: c, t: c, autre: 1 }, { w: rep, t: '?' }] }], { w: a, t: a }); }
        return { cle: 'b3' + t + q, vis: vis, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-fois-ce2', niv: 'CE2', emoji: '✖️', titre: 'Fois plus, fois moins', desc: 'Comparer en multipliant', audio: true,
      gen: function (R) { var P = R.tirer(CE_ENF, 2), n1 = P[0][0], n2 = P[1][0], k = R.ent(2, 5), x = R.ent(3, 25), t = R.ent(0, 3), o = R.un(['billes', 'images', 'timbres', 'cartes', 'perles']), q, rep, ex, L, i, s1 = [], s2 = [];
        var K = ['', '', 'deux', 'trois', 'quatre', 'cinq'][k];
        if (t === 0) { q = n1 + ' a ' + x + ' ' + o + '. ' + n2 + ' en a ' + k + ' fois plus. Combien ' + de(o) + ' a ' + n2 + ' ?'; rep = k * x; ex = k + ' fois plus : on multiplie. ' + x + ' × ' + k + ' = ' + rep + '.'; s1 = [{ w: 1, t: x }]; for (i = 0; i < k; i++) s2.push({ w: 1, t: i === 0 ? x : '' }); L = [{ nom: n1, segs: s1 }, { nom: n2, segs: s2, fin: '?' }]; }
        else if (t === 1) { q = n1 + ' a ' + k * x + ' ' + o + '. ' + n2 + ' en a ' + k + ' fois moins. Combien ' + de(o) + ' a ' + n2 + ' ?'; rep = x; ex = k + ' fois moins : on partage en ' + k + ' parts égales. ' + k * x + ' ÷ ' + k + ' = ' + x + ', car ' + k + ' × ' + x + ' = ' + k * x + '.'; for (i = 0; i < k; i++) s1.push({ w: 1, t: '' }); L = [{ nom: n1, segs: s1, fin: k * x }, { nom: n2, segs: [{ w: 1, t: '?' }] }]; }
        else if (t === 2) { var pr = R.ent(2, 9), lp = R.un([['un stylo', 'le stylo', 'un cahier', 'le cahier'], ['une gomme', 'la gomme', 'une trousse', 'la trousse'], ['une sucette', 'la sucette', 'un livre', 'le livre']]); q = lp[0].charAt(0).toUpperCase() + lp[0].slice(1) + ' coûte ' + pr + ' €. ' + lp[3].charAt(0).toUpperCase() + lp[3].slice(1) + ' coûte ' + k + ' fois plus cher. Combien coûte ' + lp[3] + ' ?'; rep = k * pr; ex = k + ' fois plus cher : ' + pr + ' × ' + k + ' = ' + rep + ' €.'; s1 = [{ w: 1, t: pr }]; for (i = 0; i < k; i++) s2.push({ w: 1, t: '' }); L = [{ nom: lp[1].split(' ')[1], segs: s1 }, { nom: lp[3].split(' ')[1], segs: s2, fin: '?' }]; }
        else { var y = k * x; q = n1 + ' a ' + x + ' ' + o + ' et ' + n2 + ' en a ' + y + '. Combien de fois plus ' + de(o) + ' ' + n2 + ' a-t-' + PB_il(P[1]) + ' ?'; rep = k; ex = 'On cherche combien de fois ' + x + ' il y a dans ' + y + ' : ' + x + ' × ' + k + ' = ' + y + '. ' + n2 + ' en a ' + K + ' fois plus.'; s1 = [{ w: 1, t: x }]; for (i = 0; i < k; i++) s2.push({ w: 1, t: '' }); L = [{ nom: n1, segs: s1 }, { nom: n2, segs: s2, fin: y }]; }
        return { cle: 'fp' + t + q, vis: PB_schema(L), q: q, dit: PB_eur(q), rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-partage-ce2', niv: 'CE2', emoji: '🍪', titre: 'Partager et grouper', desc: 'Vers la division', audio: true,
      gen: function (R) { var p = R.un(CE_ENF), il = PB_il(p), Il = PB_Il(p), t = R.ent(0, 3), q, rep, ex, n, k, r;
        if (t === 0) { k = R.ent(2, 6); n = k * R.ent(3, 12); q = p[0] + ' partage ' + n + ' biscuits entre ' + k + ' amis, de façon égale. Combien de biscuits chaque ami reçoit-il ?'; rep = n / k; ex = 'Partager en ' + k + ' parts égales : ' + n + ' ÷ ' + k + ' = ' + rep + ', car ' + k + ' × ' + rep + ' = ' + n + '.'; }
        else if (t === 1) { k = R.un([4, 5, 6, 8, 10]); n = k * R.ent(3, 10); q = 'On range ' + n + ' œufs dans des boîtes de ' + k + '. Combien de boîtes peut-on remplir ?'; rep = n / k; ex = 'Combien de fois ' + k + ' dans ' + n + ' ? ' + k + ' × ' + rep + ' = ' + n + ' : ' + rep + ' boîtes.'; }
        else if (t === 2) { k = R.un([3, 4, 5, 6]); r = R.ent(1, k - 1); n = k * R.ent(3, 9) + r; q = p[0] + ' a ' + n + ' cartes. ' + Il + ' fait des paquets de ' + k + ' cartes. Combien de cartes reste-t-il quand tous les paquets possibles sont faits ?'; rep = r; ex = k + ' × ' + (n - r) / k + ' = ' + (n - r) + ' : ' + il + ' fait ' + (n - r) / k + ' paquets, et il reste ' + n + ' − ' + (n - r) + ' = ' + r + ' carte' + (r > 1 ? 's' : '') + '.'; }
        else { k = R.un([4, 5, 6, 8]); r = R.ent(1, k - 1); n = k * R.ent(3, 8) + r; q = n + ' enfants partent en sortie. Chaque voiture emmène ' + k + ' enfants. Combien de voitures faut-il au minimum ?'; rep = (n - r) / k + 1; ex = k + ' × ' + (n - r) / k + ' = ' + (n - r) + ' : ' + (n - r) / k + ' voitures ne suffisent pas, il reste ' + r + ' enfant' + (r > 1 ? 's' : '') + '. Il faut une voiture de plus : ' + rep + ' voitures.'; }
        return { cle: 'pg' + t + q, q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-etapes-ce2', niv: 'CE2', emoji: '🪜', titre: 'Problèmes à deux étapes (CE2)', desc: 'Achats, monnaie, durées', audio: true,
      gen: function (R) { var p = R.un(CE_ENF), il = PB_il(p), Il = PB_Il(p), t = R.ent(0, 3), q, rep, ex;
        if (t === 0) { var A = R.un(PB_ACHATS), k = R.ent(2, 6), pr = R.ent(3, 12), tot = k * pr, bi = tot < 20 ? 20 : tot < 50 ? 50 : 100; q = p[0] + ' achète ' + k + ' ' + A[0] + ' à ' + pr + ' € ' + (A[1] === 'f' ? 'chacune' : 'chacun') + '. ' + Il + ' paie avec un billet de ' + bi + ' €. Combien d\'euros lui rend-on ?'; rep = bi - tot; ex = 'D\'abord le prix : ' + k + ' × ' + pr + ' = ' + tot + ' €. Puis la monnaie : ' + bi + ' − ' + tot + ' = ' + rep + ' €.'; }
        else if (t === 1) { var s = R.ent(3, 9), e = R.ent(5, 15), dep = R.ent(10, 60); if (dep > s * e) dep = s * e - R.ent(1, 9); q = 'Chaque semaine, ' + p[0] + ' met ' + e + ' € dans sa tirelire. Au bout de ' + s + ' semaines, ' + il + ' dépense ' + dep + ' €. Combien d\'euros lui reste-t-il ?'; rep = s * e - dep; ex = 'Économies : ' + s + ' × ' + e + ' = ' + s * e + ' €. Après l\'achat : ' + s * e + ' − ' + dep + ' = ' + rep + ' €.'; }
        else if (t === 2) { var h = R.ent(8, 15), d1 = R.un([15, 20, 25, 30]), d2 = R.un([10, 15, 20, 25, 30]), f = d1 + d2; q = p[0] + ' part de chez ' + (p[1] === 'f' ? 'elle' : 'lui') + ' à ' + h + ' h. ' + Il + ' marche ' + d1 + ' minutes jusqu\'à la gare, puis prend un bus qui roule ' + d2 + ' minutes. À quelle heure arrive-t-' + il + ' ?'; var H = function (m) { return h + Math.floor(m / 60) + ' h ' + (m % 60 < 10 ? '0' : '') + m % 60; }; rep = H(f); ex = 'Durée totale : ' + d1 + ' + ' + d2 + ' = ' + f + ' min. ' + h + ' h + ' + f + ' min = ' + rep + '.'; return { cle: 'et' + q, q: q, rep: rep, choix: R.qcm(rep, [H(f + 10), H(Math.max(5, f - 10)), H(d1), H(d2), H(f + 60)].filter(function (z) { return z !== rep; }), 4).map(function (z) { return { t: z, v: z }; }), cols: 2, expl: ex }; }
        else { var r = R.ent(3, 8), c = R.ent(4, 9), ab = R.ent(2, 9); q = 'Dans la classe, il y a ' + r + ' rangées de ' + c + ' tables. Ce matin, ' + ab + ' élèves sont absents et toutes les autres tables sont occupées. Combien d\'élèves sont présents ?'; rep = r * c - ab; ex = 'Nombre de tables : ' + r + ' × ' + c + ' = ' + r * c + '. Élèves présents : ' + r * c + ' − ' + ab + ' = ' + rep + '.'; }
        return { cle: 'et' + t + q, q: q, dit: PB_eur(q), rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'pb-calcul-ce2', niv: 'CE2', emoji: '🤔', titre: 'Quel calcul ? (CE2)', desc: 'Plus, moins, fois ou partage ?', audio: true,
      gen: function (R) { var p = R.un(CE_ENF), il = PB_il(p), t = R.ent(0, 7), a, b, q, op, ex;
        if (t === 0) { b = R.ent(3, 9); a = b * R.ent(3, 9); q = 'On partage ' + a + ' bonbons entre ' + b + ' enfants, de façon égale. Combien de bonbons chaque enfant reçoit-il ?'; op = '÷'; ex = 'Partager en parts égales, c\'est diviser : ' + a + ' ÷ ' + b + ' = ' + a / b + '.'; }
        else if (t === 1) { a = R.ent(3, 9); b = R.un([12, 15, 20, 25]); q = 'Un paquet contient ' + b + ' crayons. Combien de crayons y a-t-il dans ' + a + ' paquets ?'; op = '×'; ex = a + ' paquets identiques : ' + a + ' × ' + b + ' = ' + a * b + '.'; }
        else if (t === 2) { a = R.ent(200, 900); b = R.ent(50, 190); q = 'Dans la ville, il y a ' + a + ' vélos en location. On en ajoute ' + b + '. Combien de vélos y a-t-il maintenant ?'; op = '+'; ex = 'On en ajoute : ' + a + ' + ' + b + ' = ' + (a + b) + '.'; }
        else if (t === 3) { a = R.ent(200, 900); b = R.ent(20, 190); q = 'Un car transporte ' + a + ' kg de bagages. On en décharge ' + b + ' kg. Quelle masse de bagages reste-t-il ?'; op = '−'; ex = 'On en enlève : ' + a + ' − ' + b + ' = ' + (a - b) + ' kg.'; }
        else if (t === 4) { b = R.un([4, 5, 6, 10]); a = b * R.ent(3, 9); q = 'On range ' + a + ' livres par piles de ' + b + '. Combien de piles fait-on ?'; op = '÷'; ex = 'Combien de fois ' + b + ' dans ' + a + ' ? ' + a + ' ÷ ' + b + ' = ' + a / b + ', car ' + b + ' × ' + a / b + ' = ' + a + '.'; }
        else if (t === 5) { a = R.ent(3, 9); b = R.ent(2, 5); q = 'La tour ' + (/^[aeiouyéèh]/i.test(p[0]) ? 'd\'' : 'de ') + p[0] + ' mesure ' + a + ' cubes. Celle de son frère est ' + b + ' fois plus haute. Combien de cubes mesure la tour de son frère ?'; op = '×'; ex = b + ' fois plus : ' + a + ' × ' + b + ' = ' + a * b + '.'; }
        else if (t === 6) { a = R.ent(300, 900); b = a - R.ent(40, 250); q = 'Un livre coûte ' + a + ' centimes et un autre ' + b + ' centimes. Combien de centimes le premier coûte-t-il de plus ?'; op = '−'; ex = 'On cherche l\'écart : ' + a + ' − ' + b + ' = ' + (a - b) + '.'; }
        else { a = R.ent(100, 500); b = R.ent(100, 400); q = p[0] + ' a marché ' + a + ' m le matin et ' + b + ' m l\'après-midi. Quelle distance a-t-' + il + ' parcourue dans la journée ?'; op = '+'; ex = 'On réunit les deux distances : ' + a + ' + ' + b + ' = ' + (a + b) + ' m.'; }
        var E = function (o) { return { t: a + ' ' + o + ' ' + b, v: o, dit: a + (o === '+' ? ' plus ' : o === '−' ? ' moins ' : o === '×' ? ' fois ' : ' divisé par ') + b }; };
        return { cle: 'q2' + t + q, q: q + ' Quel calcul faut-il faire ?', rep: op, choix: R.mel([E('+'), E('−'), E('×'), E('÷')]), cols: 2, expl: ex }; } },
  ];

  /* ---------- aides des jeux de problèmes (07/12/2026) ---------- */
  var PB_il = function (p) { return p[1] === 'f' ? 'elle' : 'il'; };
  var PB_Il = function (p) { return p[1] === 'f' ? 'Elle' : 'Il'; };
  var PB_cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  /* « que » élidé devant une voyelle ou un h muet (qu'Hugo, qu'Inès) */
  var PB_que = function (n) { return /^[aeiouyéèh]/i.test(n) ? 'qu\'' + n : 'que ' + n; };
  /* montant en centimes → « 2,50 € » ou « 10 € » */
  var PB_e = function (c) { return (c % 100 ? (c / 100).toFixed(2).replace('.', ',') : String(c / 100)) + ' €'; };
  /* texte lu : « 3 € » → « 3 euros », « 1 € » → « un euro » */
  var PB_eur = function (s) { return s.replace(/(\d+(?:,\d+)?) €/g, function (_, n) { return n === '1' ? 'un euro' : n + ' euros'; }); };
  /* Schéma en barres : lignes [{ nom, segs: [{ w, t, vide, autre }], fin }], accolade du tout au-dessus { w, t } */
  function PB_schema(lignes, haut) {
    var max = 0, nomL = lignes.some(function (l) { return l.nom; }), x0 = nomL ? 78 : 12, larg = nomL ? 210 : 270, y = haut ? 34 : 6, c = '';
    lignes.forEach(function (l) { var s = 0; l.segs.forEach(function (g) { s += g.w; }); if (s > max) max = s; });
    if (haut && haut.w > max) max = haut.w;
    var k = larg / max;
    if (haut) { var W = haut.w * k; c += '<path d="M' + x0 + ' 30 v-10 h' + W.toFixed(1) + ' v10" fill="none" class="t"/><text x="' + (x0 + W / 2).toFixed(1) + '" y="14" text-anchor="middle">' + haut.t + '</text>'; }
    lignes.forEach(function (l) {
      var x = x0;
      if (l.nom) c += '<text x="' + (x0 - 8) + '" y="' + (y + 24) + '" text-anchor="end">' + l.nom + '</text>';
      l.segs.forEach(function (g) { var w = g.w * k; c += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="36" rx="3" class="f' + (g.vide ? '' : ' on') + '"' + (g.vide ? ' stroke-dasharray="6 4"' : '') + (g.autre ? ' style="fill:#9ad0ff"' : '') + '/>' + (g.t !== '' && g.t != null ? '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 24) + '" text-anchor="middle">' + g.t + '</text>' : ''); x += w; });
      if (l.fin != null) c += '<text x="' + (x + 6).toFixed(1) + '" y="' + (y + 24) + '">' + l.fin + '</text>';
      y += 46;
    });
    return svg(nomL ? 330 : 330, y, c);
  }
  var PB_OBJ_CP = [['🔵', 'billes'], ['🍬', 'bonbons'], ['🖼️', 'images'], ['🌰', 'marrons'], ['🐚', 'coquillages']];
  var PB_ART = [['🍎', 'une pomme', 'pommes', 'f'], ['🥐', 'un croissant', 'croissants', 'm'], ['🍦', 'une glace', 'glaces', 'f'], ['🧃', 'un jus de fruits', 'jus de fruits', 'm'], ['🍫', 'une tablette de chocolat', 'tablettes de chocolat', 'f'], ['🥖', 'une baguette', 'baguettes', 'f'], ['🧸', 'un ourson', 'oursons', 'm'], ['🎈', 'un ballon', 'ballons', 'm']];
  /* [emoji, nom au pluriel, parties, combien par objet, -, « Chaque … »] */
  var PB_PATTES = [['🐔', 'poules', 'pattes', 2, 0, 'Chaque poule'], ['🐱', 'chats', 'pattes', 4, 0, 'Chaque chat'], ['🐞', 'coccinelles', 'pattes', 6, 0, 'Chaque coccinelle'], ['🚲', 'vélos', 'roues', 2, 0, 'Chaque vélo'], ['🚗', 'voitures', 'roues', 4, 0, 'Chaque voiture'], ['🐰', 'lapins', 'oreilles', 2, 0, 'Chaque lapin'], ['✋', 'mains', 'doigts', 5, 0, 'Chaque main'], ['☘️', 'trèfles', 'feuilles', 3, 0, 'Chaque trèfle'], ['🕷️', 'araignées', 'pattes', 8, 0, 'Chaque araignée']];
  var PB_ACHATS = [['cahiers', 'm'], ['bouteilles de jus', 'f'], ['paquets de gâteaux', 'm'], ['places de cinéma', 'f'], ['ballons', 'm'], ['crayons', 'm']];
  var PB_PLAUS = [['Une voiture mesure 4,5 m de long.', true, 'Oui : une voiture mesure entre 4 et 5 m environ.'], ['Il y a 800 km entre Paris et New York.', false, 'Non : il faut traverser l\'océan Atlantique, c\'est environ 5 800 km.'], ['Un élève de CM1 pèse 300 kg.', false, 'Non : un enfant de 9 ou 10 ans pèse environ 30 kg.'], ['Une grande bouteille d\'eau contient 1,5 L.', true, 'Oui, c\'est la contenance habituelle d\'une grande bouteille d\'eau.'], ['La porte de la classe mesure 2 m de haut.', true, 'Oui : une porte mesure environ 2 m de haut.'], ['Une baguette de pain coûte 150 €.', false, 'Non : une baguette coûte environ 1 €.'], ['Un stylo mesure 14 cm.', true, 'Oui : un stylo mesure souvent entre 12 et 15 cm.'], ['Un chat pèse 4 kg.', true, 'Oui : un chat pèse le plus souvent entre 3 et 5 kg.'], ['Une piscine olympique mesure 50 km de long.', false, 'Non : elle mesure 50 m de long, pas 50 km.'], ['Un film au cinéma dure 2 h.', true, 'Oui : un film dure souvent entre 1 h 30 et 2 h 30.'], ['Un éléphant pèse 50 g.', false, 'Non : 50 g, c\'est la masse d\'un œuf ! Un éléphant pèse plusieurs tonnes.'], ['La salle de classe mesure 8 m de long.', true, 'Oui : une salle de classe mesure souvent entre 7 et 10 m de long.'], ['Une fourmi mesure 5 cm.', false, 'Non : une fourmi mesure quelques millimètres.'], ['Un élève met 3 heures pour faire 2 km à pied.', false, 'Non : à pied, on fait 2 km en une demi-heure environ.']];
  var PB_GRANDEURS = [['Quelle est la masse d\'un vélo ?', '15 kg', ['15 g', '150 kg', '1,5 t'], 'Un vélo se soulève à bout de bras : environ 15 kg.'], ['Quelle est la hauteur d\'un immeuble de 5 étages ?', '15 m', ['15 cm', '150 m', '15 km'], 'Un étage mesure environ 3 m : 5 × 3 = 15 m.'], ['Combien de temps dure une nuit de sommeil d\'un enfant ?', '10 h', ['10 min', '10 s', '10 jours'], 'Un enfant dort environ 10 heures par nuit.'], ['Quelle est la contenance d\'une baignoire ?', '150 L', ['15 cL', '1,5 L', '15 000 L'], 'Une baignoire contient environ 150 litres, soit 100 grandes bouteilles d\'eau.'], ['Quelle est la distance entre Paris et Marseille ?', '750 km', ['7,5 km', '75 km', '7 500 km'], 'Paris et Marseille sont à environ 775 km par la route : plus de 7 heures de voiture.'], ['Quelle est la longueur d\'un terrain de football ?', '100 m', ['10 m', '1 km', '10 km'], 'Un terrain de football mesure environ 100 m de long.'], ['Quelle est la masse d\'un éléphant d\'Afrique adulte ?', '6 t', ['60 kg', '600 kg', '60 t'], 'Un éléphant d\'Afrique adulte pèse plusieurs tonnes, souvent autour de 6 t.'], ['Combien de temps faut-il pour marcher 1 km ?', '15 min', ['15 s', '1 h 30', '15 h'], 'On marche à environ 4 ou 5 km par heure : 1 km prend entre 12 et 15 minutes.'], ['Quelle est l\'épaisseur d\'une pièce de 1 € ?', '2 mm', ['2 cm', '2 dm', '2 m'], 'Une pièce de 1 € est très fine : un peu plus de 2 mm.'], ['Quelle est la hauteur de la tour Eiffel ?', '330 m', ['33 m', '3,3 km', '33 km'], 'La tour Eiffel mesure environ 330 m.']];

  /* ---------- Plus de questions (07/12/2026, Matthieu : « plus de questions sur les jeux ») ---------- */
  SOLIDES_CP.push(['🍊', 'cette orange', 'la boule'], ['🎾', 'cette balle de tennis', 'la boule'], ['🧃', 'cette brique de jus', 'le pavé'], ['📱', 'ce téléphone', 'le pavé'], ['🫧', 'cette bulle de savon', 'la boule'], ['🧶', 'cette pelote de laine', 'la boule'], ['🗄️', 'ce meuble à tiroirs', 'le pavé']);
  ISSUES.push(['On lance un dé à 6 faces. Combien d\'issues donnent un nombre plus petit que 3 ?', 2, '1 et 2 : 2 issues.'], ['On fait tourner une roue de 10 cases numérotées de 1 à 10. Combien d\'issues donnent un nombre pair ?', 5, '2, 4, 6, 8 et 10 : 5 issues.'], ['On tire une carte parmi les 4 as d\'un jeu. Combien d\'issues donnent un as rouge ?', 2, 'L\'as de cœur et l\'as de carreau sont rouges : 2 issues.'], ['On lance un dé à 6 faces. Combien d\'issues donnent un multiple de 3 ?', 2, '3 et 6 : 2 issues.'], ['On tire une boule dans un sac qui contient une boule rouge, une bleue, une verte, une jaune et une noire. Combien d\'issues possibles ?', 5, '5 couleurs différentes : 5 issues.'], ['On lance un dé à 4 faces numérotées de 1 à 4. Combien y a-t-il d\'issues possibles ?', 4, '1, 2, 3 ou 4 : 4 issues.'], ['On lance un dé à 6 faces. Combien d\'issues donnent un nombre impair ?', 3, '1, 3 et 5 : 3 issues.']);

  /* ---------- Plus de questions, 2e vague (07/12/2026) : solides au CP (cycle 2), issues d'une expérience aléatoire au CM2 (cycle 3, 2025) ---------- */
  SOLIDES_CP.push(['🎁', 'ce cadeau carré', 'le cube'],
    ['📕', 'ce livre', 'le pavé'],
    ['📦', 'cette boîte de sucres', 'le pavé'],
    ['🍉', 'cette pastèque ronde', 'la boule'],
    ['🔴', 'cette perle', 'la boule'],
    ['⛄', 'cette boule de neige', 'la boule'],
    ['🚪', 'cette porte', 'le pavé'],
    ['🏐', 'ce ballon de volley', 'la boule']);
  ISSUES.push(['On lance un dé à 6 faces. Combien d\'issues donnent le nombre 6 ?', 1, 'Une seule face porte le 6 : 1 issue.'],
    ['On fait tourner une roue de 12 cases numérotées de 1 à 12. Combien y a-t-il d\'issues possibles ?', 12, 'La flèche peut s\'arrêter sur chacune des 12 cases.'],
    ['On fait tourner une roue de 10 cases numérotées de 1 à 10. Combien d\'issues donnent un nombre plus grand que 7 ?', 3, '8, 9 et 10 : 3 issues.'],
    ['On tire une boule dans un sac de 4 boules numérotées de 1 à 4. Combien d\'issues donnent un nombre pair ?', 2, '2 et 4 : 2 issues.'],
    ['On lance un dé à 6 faces. Combien d\'issues donnent un nombre plus grand que 6 ?', 0, 'Aucune face ne dépasse 6 : 0 issue. C\'est un événement impossible.'],
    ['On lance un dé à 6 faces. Combien d\'issues donnent un nombre plus petit que 7 ?', 6, 'Toutes les faces conviennent : 6 issues. C\'est un événement certain.'],
    ['On fait tourner une roue de 8 cases numérotées de 1 à 8. Combien d\'issues donnent un nombre impair ?', 4, '1, 3, 5 et 7 : 4 issues.']);

  /* ---------- 6e (08/12/2026, Matthieu : « commencer à faire des jeux pour la 6e ») ----------
     Programme de mathématiques du cycle 3 (arrêté du 10 octobre 2024, en vigueur en 6e depuis la rentrée 2025) :
     décimaux, produit de deux décimaux, fractions (dénominateurs multiples), somme des angles d'un triangle (nouveau),
     proportionnalité par le retour à l'unité (nouveau), probabilités en équiprobabilité (nouveau), pré-algèbre, volume par dénombrement de cubes (cm³). */
  var S6_eur = function (x) { return nb(x.toFixed(2)) + ' €'; };
  /* prix lu à voix haute : 1,60 € → « un euro 60 », 2,50 € → « 2 euros 50 » */
  var S6_dit = function (x) { var e = Math.floor(x + 1e-9), c = Math.round((x - e) * 100); return (e === 1 ? 'un euro' : e + ' euros') + (c ? ' ' + c : ''); };
  var S6_nbr = function (x) { return Number(x.toFixed(3)); };
  var S6_OBJ = [['croissants', 'Un croissant'], ['stylos', 'Un stylo'], ['cahiers', 'Un cahier'], ['tickets de bus', 'Un ticket'], ['baguettes', 'Une baguette'], ['bouteilles de jus', 'Une bouteille']];
  A.push(
    { id: 'decimaux-6e', niv: '6E', emoji: '🔢', titre: 'Ranger les décimaux', desc: 'Le plus grand : 2,7 ou 2,15 ?',
      gen: function (R) { var u = R.ent(0, 20), l = [], vu = {}, k = 0;
        while (l.length < 4 && k++ < 50) { var t = l.length % 3, x = S6_nbr(u + (t === 0 ? R.ent(1, 9) / 10 : t === 1 ? R.ent(11, 99) / 100 : R.ent(101, 999) / 1000)); if (!vu[x] && x % 1 !== 0) { vu[x] = 1; l.push(x); } }
        var grand = R.ent(0, 1), tri = l.slice().sort(function (a, b) { return a - b; }), rep = grand ? tri[3] : tri[0];
        return { cle: 'd6' + grand + l.join('|'), q: 'Quel est le nombre le plus ' + (grand ? 'grand' : 'petit') + ' ?', rep: rep, choix: ch(R.mel(l)), cols: 2,
          expl: 'On compare d\'abord la partie entière, puis les dixièmes, puis les centièmes. Ajouter des zéros aide : ' + tri.map(function (x) { return nb(x.toFixed(3)); }).join(' < ') + '. Le plus ' + (grand ? 'grand' : 'petit') + ' est ' + nb(rep) + '.' }; } },
    { id: 'produit-decimaux-6e', niv: '6E', emoji: '✖️', titre: 'Multiplier des décimaux', desc: '0,3 × 0,2 = 0,06',
      gen: function (R) { var t = R.ent(0, 2), a, b, na, nbv, ka, kb;
        if (t === 0) { na = R.ent(2, 9); ka = 1; nbv = R.ent(2, 9); kb = 1; }
        else if (t === 1) { na = R.ent(11, 49); ka = 1; nbv = R.ent(2, 9); kb = 0; }
        else { na = R.ent(2, 9); ka = 2; nbv = R.ent(2, 9); kb = 0; }
        a = na / Math.pow(10, ka); b = nbv / Math.pow(10, kb); var p = na * nbv, k = ka + kb, rep = S6_nbr(p / Math.pow(10, k));
        return { cle: 'pd' + a + 'x' + b, vis: '<div style="font-size:34px">' + nb(a) + ' × ' + nb(b) + ' = ?</div>', q: 'Calcule.', rep: rep, saisie: 'decimal',
          expl: 'On calcule sans les virgules : ' + na + ' × ' + nbv + ' = ' + p + '. Puis on met autant de chiffres après la virgule qu\'il y en a dans les deux nombres réunis (' + k + ') : ' + nb(a) + ' × ' + nb(b) + ' = ' + nb(rep) + '.' }; } },
    { id: 'fractions-6e', niv: '6E', emoji: '🍕', titre: 'Fractions : additionner', desc: '1/2 + 1/4, 2/3 − 1/6',
      gen: function (R) { var d = R.un([2, 3, 4, 5]), k = R.un([2, 3, 4]), D = d * k, a = R.ent(1, d - 1), b = R.ent(1, D - 1), plus = R.ent(0, 1);
        if (!plus && a * k <= b) plus = 1;
        var n = plus ? a * k + b : a * k - b, bon = n + '/' + D, cs = [{ t: fr(n, D), v: bon }], vu = {}; vu[n / D] = 1;
        [[plus ? a + b : Math.abs(a - b), d + D], [plus ? a + b : Math.abs(a - b), D], [plus ? a + b : Math.abs(a - b), d], [n + 1, D], [n, D + d]].forEach(function (x) { if (x[0] > 0 && !vu[x[0] / x[1]] && cs.length < 4) { vu[x[0] / x[1]] = 1; cs.push({ t: fr(x[0], x[1]), v: x[0] + '/' + x[1] }); } });
        return { cle: 'f6' + a + '/' + d + (plus ? '+' : '-') + b + '/' + D, vis: '<div style="font-size:30px">' + fr(a, d) + (plus ? ' + ' : ' − ') + fr(b, D) + ' = ?</div>', q: 'Quel est le résultat ?', rep: bon, choix: R.mel(cs), cols: 2,
          expl: 'On écrit d\'abord les deux fractions avec le même dénominateur : ' + fr(a, d) + ' = ' + fr(a * k, D) + ' (on multiplie en haut et en bas par ' + k + '). Puis ' + a * k + (plus ? ' + ' : ' − ') + b + ' = ' + n + ' : le résultat est ' + fr(n, D) + '. On n\'additionne jamais les dénominateurs.' }; } },
    { id: 'angles-triangle-6e', niv: '6E', emoji: '📐', titre: 'Les angles du triangle', desc: 'Leur somme fait toujours 180°',
      gen: function (R) { var t = R.ent(0, 3), a, b, rep, q, ex;
        if (t === 3) { a = R.ent(20, 80); rep = 180 - 2 * a; q = 'Un triangle isocèle a deux angles de ' + a + '° chacun. Combien mesure le troisième angle ?'; ex = 'La somme des angles d\'un triangle fait 180°. ' + a + ' + ' + a + ' = ' + 2 * a + ', et 180 − ' + 2 * a + ' = ' + rep + '°.'; }
        else if (t === 2) { a = R.ent(15, 75); rep = 90 - a; q = 'Un triangle rectangle a un angle de ' + a + '°. Combien mesure son autre angle aigu ?'; ex = 'L\'angle droit fait 90°, et la somme des trois angles fait 180°. Il reste 90° pour les deux autres : 90 − ' + a + ' = ' + rep + '°.'; }
        else { a = R.ent(25, 110); b = R.ent(20, 150 - a); rep = 180 - a - b; q = 'Dans le triangle ABC, l\'angle en A mesure ' + a + '° et l\'angle en B mesure ' + b + '°. Combien mesure l\'angle en C ?'; ex = 'La somme des angles d\'un triangle fait toujours 180°. ' + a + ' + ' + b + ' = ' + (a + b) + ', et 180 − ' + (a + b) + ' = ' + rep + '°.'; }
        return { cle: 'at' + t + a + '-' + b, vis: '<span style="font-size:56px" aria-hidden="true">📐</span>', q: q, rep: rep, saisie: 'nombre', expl: ex }; } },
    { id: 'retour-unite-6e', niv: '6E', emoji: '🥐', titre: 'Le retour à l\'unité', desc: 'Le prix d\'un seul, puis de plusieurs',
      gen: function (R) { var o = R.un(S6_OBJ), u = R.un([0.8, 0.9, 1.2, 1.4, 1.5, 1.6, 2.5, 3.5]), a = R.ent(2, 6), b = R.ent(3, 9), k = 0;
        while ((b === a || b % a === 0) && k++ < 20) b = R.ent(3, 9);
        if (b === a || b % a === 0) b = a + 1;
        var tot = S6_nbr(a * u), rep = S6_nbr(b * u);
        return { cle: 'ru' + o[0] + a + 'x' + u + 'x' + b, vis: '<span style="font-size:56px" aria-hidden="true">🛒</span>', q: a + ' ' + o[0] + ' coûtent <b>' + S6_eur(tot) + '</b>. Combien coûtent <b>' + b + ' ' + o[0] + '</b> ? (en euros)', dit: a + ' ' + o[0] + ' coûtent ' + S6_dit(tot) + '. Combien coûtent ' + b + ' ' + o[0] + ' ?', rep: rep, saisie: 'decimal',
          expl: 'On cherche d\'abord le prix d\'un seul : ' + nb(tot) + ' ÷ ' + a + ' = ' + nb(u) + ' €. ' + o[1] + ' coûte ' + S6_eur(u) + '. Puis ' + b + ' × ' + nb(u) + ' = ' + nb(rep) + ' : ' + S6_eur(rep) + '.' }; } },
    { id: 'probabilites-6e', niv: '6E', emoji: '🎲', titre: 'Calculer une probabilité', desc: '3 boules rouges sur 10 : 3/10',
      gen: function (R) { var r = R.ent(1, 6), b = R.ent(1, 6), v = R.ent(0, 4), n = r + b + v, c = R.un([['rouge', r, '🔴'], ['bleue', b, '🔵']].concat(v ? [['verte', v, '🟢']] : [])), bon = c[1] + '/' + n, cs = [{ t: fr(c[1], n), v: bon }], vu = {}; vu[c[1] / n] = 1;
        [[c[1], n - c[1]], [n - c[1], n], [1, c[1]], [c[1], n + 1], [1, n]].forEach(function (x) { if (x[0] > 0 && x[1] > 0 && !vu[x[0] / x[1]] && cs.length < 4) { vu[x[0] / x[1]] = 1; cs.push({ t: fr(x[0], x[1]), v: x[0] + '/' + x[1] }); } });
        var boules = []; for (var i = 0; i < r; i++) boules.push('🔴'); for (i = 0; i < b; i++) boules.push('🔵'); for (i = 0; i < v; i++) boules.push('🟢');
        return { cle: 'pb6' + r + '-' + b + '-' + v + c[0], vis: sac(R.mel(boules)), q: 'Dans ce sac de ' + n + ' boules, on en tire une au hasard. Quelle est la probabilité qu\'elle soit ' + c[0] + ' ?', rep: bon, choix: R.mel(cs), cols: 2,
          expl: 'Chaque boule a la même chance d\'être tirée. Il y a ' + c[1] + ' boule' + (c[1] > 1 ? 's ' + c[0] + 's' : ' ' + c[0]) + ' sur ' + n + ' boules en tout : la probabilité est ' + fr(c[1], n) + '. Une probabilité est toujours un nombre entre 0 et 1.' }; } },
    { id: 'programme-calcul-6e', niv: '6E', emoji: '🧠', titre: 'Programmes de calcul', desc: 'Je pense à un nombre…',
      gen: function (R) { var x = R.ent(2, 12), m = R.ent(2, 5), p = R.ent(1, 15), res = x * m + p, inv = R.ent(0, 1);
        return inv ? { cle: 'pc1' + x + m + p, vis: '<span style="font-size:56px" aria-hidden="true">🧠</span>', q: 'Je pense à un nombre. Je le multiplie par ' + m + ', puis j\'ajoute ' + p + '. J\'obtiens ' + res + '. À quel nombre ai-je pensé ?', rep: x, saisie: 'nombre',
            expl: 'On remonte le programme à l\'envers : on enlève ' + p + ' (' + res + ' − ' + p + ' = ' + (res - p) + '), puis on divise par ' + m + ' (' + (res - p) + ' ÷ ' + m + ' = ' + x + '). Vérification : ' + x + ' × ' + m + ' + ' + p + ' = ' + res + '.' }
          : { cle: 'pc0' + x + m + p, vis: '<span style="font-size:56px" aria-hidden="true">🧠</span>', q: 'Choisis le nombre ' + x + '. Multiplie-le par ' + m + ', puis ajoute ' + p + '. Quel résultat obtiens-tu ?', rep: res, saisie: 'nombre',
            expl: x + ' × ' + m + ' = ' + x * m + ', puis ' + x * m + ' + ' + p + ' = ' + res + '. On peut l\'écrire ' + x + ' × ' + m + ' + ' + p + ' : la multiplication passe avant l\'addition.' }; } },
    { id: 'volume-6e', niv: '6E', emoji: '🧊', titre: 'Le volume en cm³', desc: 'Compter les cubes d\'un pavé',
      gen: function (R) { var l = R.ent(2, 8), w = R.ent(2, 5), h = R.ent(2, 5), rep = l * w * h;
        return { cle: 'vo' + l + w + h, vis: '<span style="font-size:56px" aria-hidden="true">🧊</span>', q: 'Un pavé mesure ' + l + ' cm de long, ' + w + ' cm de large et ' + h + ' cm de haut. Combien de cubes de 1 cm³ faut-il pour le remplir ?', rep: rep, saisie: 'nombre',
          expl: 'Une couche du fond contient ' + l + ' × ' + w + ' = ' + l * w + ' cubes. Il y a ' + h + ' couches : ' + l * w + ' × ' + h + ' = ' + rep + ' cubes. Le volume est ' + rep + ' cm³.' }; } }
  );
  /* ---------- 11/12/2026 (Matthieu : « étoffer les jeux CP et CM1 ») ----------
     CP : programme de mathématiques du cycle 2 (annexe 4, BO n° 41 du 31 octobre 2024) : suite des nombres de 1 en 1, de 2 en 2, de 10 en 10 et à rebours ;
          ordonner des nombres ; mètre et centimètre, longueurs de référence.
     CM1 : programme du cycle 3 (annexe 2, rentrée 2025) : nommer cube, boule, pavé, cône, pyramide, cylindre, prisme droit et la nature de leurs faces ;
          partie entière et arrondi à l'entier d'un décimal ; comparer des angles et leurs notations ; lire l'heure à la minute sur une horloge à aiguilles. */
  var SUITE_CP = function (R) {
    var t = R.ent(0, 2), pas, debut, sens = 1;
    if (t === 0) { pas = 2; debut = R.ent(0, 40); }
    else if (t === 1) { pas = 10; debut = R.ent(0, 9) + 10 * R.ent(0, 4); }
    else { pas = 1; sens = -1; debut = R.ent(10, 100); }
    var l = [0, 1, 2, 3, 4].map(function (i) { return debut + sens * pas * i; }), k = R.ent(1, 4);
    return { t: t, pas: pas, sens: sens, l: l, k: k };
  };
  var CASE = function (x, vide) { return '<span style="display:inline-block;min-width:48px;margin:3px;padding:8px 6px;border:3px solid ' + (vide ? '#f59e0b' : '#4d96ff') + ';border-radius:12px;font-size:26px;font-weight:700">' + (vide ? '?' : x) + '</span>'; };
  var MESURES_CP = [
    ['la hauteur d\'une porte', 'm', 'environ 2 m'], ['un crayon de couleur', 'cm', 'environ 17 cm'], ['la longueur de la cour de récréation', 'm', 'environ 40 m'],
    ['une gomme', 'cm', 'environ 5 cm'], ['la longueur du couloir de l\'école', 'm', 'environ 30 m'], ['un doigt', 'cm', 'environ 6 cm'],
    ['la longueur d\'un autobus', 'm', 'environ 12 m'], ['une petite cuillère', 'cm', 'environ 13 cm'], ['la hauteur d\'un arbre', 'm', 'environ 10 m'],
    ['un cahier', 'cm', 'environ 30 cm'], ['la largeur d\'une piscine', 'm', 'environ 15 m'], ['une coccinelle', 'cm', 'moins de 1 cm'],
    ['la longueur d\'un lit', 'm', 'environ 2 m'], ['une banane', 'cm', 'environ 20 cm'], ['la hauteur de ta maison', 'm', 'environ 8 m'],
    ['un trombone', 'cm', 'environ 3 cm'], ['la longueur d\'un camion', 'm', 'environ 15 m'], ['ta main', 'cm', 'environ 12 cm'],
    ['un terrain de football', 'm', 'environ 100 m'], ['une feuille d\'arbre', 'cm', 'environ 8 cm'], ['la longueur de la classe', 'm', 'environ 9 m'],
    ['un pinceau', 'cm', 'environ 20 cm'], ['la hauteur d\'une girafe', 'm', 'environ 5 m'], ['un bouton de chemise', 'cm', 'environ 1 cm'],
    ['la longueur d\'un train', 'm', 'environ 200 m'], ['une chaussure d\'enfant', 'cm', 'environ 18 cm'], ['la hauteur d\'un immeuble', 'm', 'environ 30 m'], ['une fourchette', 'cm', 'environ 19 cm']
  ];
  var REF_CP = [
    ['1 mètre, c\'est…', '100 centimètres', ['10 centimètres', '1 000 centimètres', '50 centimètres'], '1 m = 100 cm : une règle de 1 mètre a 100 petits centimètres.'],
    ['Quelle est la hauteur d\'une porte ?', 'environ 2 mètres', ['environ 2 centimètres', 'environ 20 mètres', 'environ 200 mètres'], 'Une grande personne passe sous une porte : un peu plus de 2 mètres.'],
    ['Quelle est la longueur d\'un crayon neuf ?', 'environ 17 centimètres', ['environ 17 mètres', 'environ 1 centimètre', 'environ 2 mètres'], 'Un crayon tient dans la main : on le mesure en centimètres.'],
    ['Quelle est la taille d\'un enfant de CP ?', 'environ 1 mètre 20', ['environ 12 centimètres', 'environ 10 mètres', 'environ 3 mètres'], 'Un enfant de 6 ans mesure à peu près 1 mètre et 20 centimètres.'],
    ['Avec quoi mesure-t-on un trait sur le cahier ?', 'une règle graduée', ['une balance', 'une horloge', 'un thermomètre'], 'La règle graduée mesure les longueurs en centimètres.'],
    ['Sur la règle, on place le début du trait…', 'sur le 0', ['sur le 1', 'au milieu de la règle', 'n\'importe où'], 'On part toujours du 0 de la règle, puis on lit le nombre au bout du trait.'],
    ['Quel objet est le plus long ?', 'une table de 2 mètres', ['un stylo de 15 centimètres', 'une gomme de 5 centimètres', 'une règle de 30 centimètres'], '2 mètres, c\'est 200 centimètres : bien plus que 30 centimètres.'],
    ['Quelle est la longueur d\'une grande enjambée d\'adulte ?', 'environ 1 mètre', ['environ 1 centimètre', 'environ 10 mètres', 'environ 100 mètres'], 'Un grand pas d\'adulte mesure à peu près 1 mètre : pratique pour estimer.'],
    ['Combien de centimètres y a-t-il dans 2 mètres ?', '200 centimètres', ['20 centimètres', '2 centimètres', '102 centimètres'], '1 m = 100 cm, donc 2 m = 200 cm.'],
    ['Que veut dire « cm » ?', 'centimètre', ['mètre', 'kilomètre', 'kilogramme'], 'Le symbole du centimètre est cm ; celui du mètre est m.']
  ];
  var SOLIDES_CM1 = [
    ['Combien de faces a un cube ?', '6', ['4', '8', '12'], 'Un cube a 6 faces : ce sont toutes des carrés identiques.', '🎲'],
    ['Quelle est la nature des faces d\'un cube ?', 'des carrés', ['des rectangles qui ne sont pas des carrés', 'des triangles', 'des disques'], 'Les 6 faces du cube sont des carrés de même taille.', '🎲'],
    ['Combien de faces a un pavé droit ?', '6', ['4', '5', '8'], 'Comme le cube, le pavé droit a 6 faces.', '📦'],
    ['Quelle est la nature des faces d\'un pavé droit ?', 'des rectangles', ['des triangles', 'des disques', 'des cercles'], 'Les faces du pavé droit sont des rectangles (parfois deux d\'entre elles sont des carrés).', '📦'],
    ['Une boîte à chaussures a la forme…', 'd\'un pavé droit', ['d\'un cube', 'd\'un cylindre', 'd\'une pyramide'], 'Ses 6 faces sont des rectangles : c\'est un pavé droit.', '👟'],
    ['Une boîte de conserve a la forme…', 'd\'un cylindre', ['d\'un cône', 'd\'un pavé droit', 'd\'une boule'], 'Deux disques reliés par une surface courbe : c\'est un cylindre.', '🥫'],
    ['Un cornet de glace a la forme…', 'd\'un cône', ['d\'un cylindre', 'd\'une pyramide', 'd\'un prisme droit'], 'Un disque d\'un côté, une pointe de l\'autre : c\'est un cône.', '🍦'],
    ['Un ballon de football a la forme…', 'd\'une boule', ['d\'un cylindre', 'd\'un cône', 'd\'un cube'], 'La boule n\'a aucune face plane : elle roule dans tous les sens.', '⚽'],
    ['Quelle forme a une tente canadienne ?', 'un prisme droit à base triangulaire', ['une pyramide', 'un cube', 'un cylindre'], 'Ses deux bases sont des triangles identiques, reliées par des rectangles.', '⛺'],
    ['Quels solides peuvent rouler ?', 'la boule, le cylindre et le cône', ['le cube et le pavé droit', 'la pyramide et le prisme droit', 'aucun solide'], 'Ils ont une surface courbe : ils peuvent rouler.', '🛞'],
    ['Les faces latérales d\'une pyramide sont…', 'des triangles', ['des rectangles', 'des disques', 'des carrés'], 'Elles se rejoignent toutes en un même point, au sommet de la pyramide.', '🔺'],
    ['Combien de faces a une pyramide à base carrée ?', '5', ['4', '6', '8'], 'Une base carrée et 4 faces triangulaires : 1 + 4 = 5 faces.', '🔺'],
    ['Quelle est la base d\'une pyramide à base carrée ?', 'un carré', ['un triangle', 'un disque', 'un rectangle allongé'], 'Son nom le dit : la base est un carré, les autres faces sont des triangles.', '🔺'],
    ['Les faces latérales d\'un prisme droit sont…', 'des rectangles', ['des triangles', 'des disques', 'des losanges'], 'Un prisme droit a deux bases identiques et parallèles, reliées par des faces rectangulaires.', '⛺'],
    ['Combien de faces a un prisme droit à base triangulaire ?', '5', ['3', '6', '9'], 'Deux bases triangulaires et 3 faces rectangulaires : 2 + 3 = 5 faces.', '⛺'],
    ['Un prisme droit a deux bases…', 'identiques et parallèles', ['de tailles différentes', 'en forme de disque', 'qui se touchent'], 'Les deux bases d\'un prisme droit sont superposables et face à face.', '⛺'],
    ['Quel solide a deux bases en forme de disque ?', 'le cylindre', ['le cône', 'la boule', 'la pyramide'], 'Le cylindre a deux disques ; le cône n\'en a qu\'un.', '🥫'],
    ['Quel solide a une seule base en forme de disque et une pointe ?', 'le cône', ['le cylindre', 'la pyramide', 'la boule'], 'Le cône : un disque et une pointe, son sommet.', '🍦'],
    ['Quel solide n\'a aucune face plane ?', 'la boule', ['le cube', 'le cône', 'le cylindre'], 'La boule est entièrement courbe : elle n\'a pas de face plane.', '⚽'],
    ['Un dé à jouer a la forme…', 'd\'un cube', ['d\'un pavé droit', 'd\'une pyramide', 'd\'une boule'], 'Ses 6 faces sont des carrés identiques : c\'est un cube.', '🎲'],
    ['Un rouleau d\'essuie-tout a la forme…', 'd\'un cylindre', ['d\'un cône', 'd\'un cube', 'd\'une pyramide'], 'Il roule et ses deux bouts sont des disques : c\'est un cylindre.', '🧻'],
    ['Un chapeau pointu de fête a la forme…', 'd\'un cône', ['d\'un cylindre', 'd\'un pavé droit', 'd\'une boule'], 'Un disque en bas, une pointe en haut : c\'est un cône.', '🥳'],
    ['La pyramide du Louvre, à Paris, a une base…', 'carrée', ['ronde', 'triangulaire', 'en forme d\'étoile'], 'C\'est une pyramide à base carrée : 4 faces triangulaires en verre et une base carrée.', '🔺'],
    ['Quel solide a 6 faces qui sont toutes des carrés ?', 'le cube', ['le pavé droit', 'la pyramide', 'le prisme droit'], 'Le cube est un pavé droit particulier : toutes ses faces sont des carrés.', '🎲'],
    ['Une brique de lait a la forme…', 'd\'un pavé droit', ['d\'un cube', 'd\'un cylindre', 'd\'un cône'], 'Ses faces sont des rectangles : c\'est un pavé droit.', '🥛'],
    ['Une bougie de Noël bien droite a souvent la forme…', 'd\'un cylindre', ['d\'un cube', 'd\'un cône', 'd\'une pyramide'], 'Ronde et droite, avec deux disques aux bouts : c\'est un cylindre.', '🕯️'],
    ['Un dé à quatre faces, toutes des triangles, a la forme…', 'd\'une pyramide à base triangulaire', ['d\'un cube', 'd\'un cône', 'd\'un prisme droit'], 'Quatre faces triangulaires : c\'est une pyramide dont la base est aussi un triangle.', '🔺'],
    ['Pour fabriquer un cube, on peut plier…', 'un patron de 6 carrés', ['un patron de 4 triangles', 'un disque', 'un patron de 5 carrés'], 'Le patron d\'un cube est fait de 6 carrés bien placés.', '✂️']
  ];
  var ARRONDI_CM1 = function (R) {
    var u = R.ent(0, 99), d = R.un([1, 2, 3, 4, 6, 7, 8, 9]), deux = R.ent(0, 2) === 0, c = deux ? R.ent(1, 9) : 0, x = +(u + d / 10 + c / 100).toFixed(2);
    return { u: u, d: d, x: x, s: nb(deux ? x.toFixed(2) : x.toFixed(1)) };
  };
  function deuxAngles(d1, r1, d2, r2) {
    var c = '';
    [[d1, r1, 0, 'A'], [d2, r2, 160, 'B']].forEach(function (g) {
      var ox = g[2] + 58, oy = 118, a = -g[0] * Math.PI / 180, x = ox + g[1] * Math.cos(a), y = oy + g[1] * Math.sin(a);
      c += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + g[1]) + '" y2="' + oy + '" class="t" stroke-width="4"/><line x1="' + ox + '" y1="' + oy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" class="t" stroke-width="4"/>';
      c += '<path d="M' + (ox + 20) + ' ' + oy + ' A20 20 0 0 0 ' + (ox + 20 * Math.cos(a)).toFixed(1) + ' ' + (oy + 20 * Math.sin(a)).toFixed(1) + '" fill="none" stroke="#ef476f" stroke-width="3"/>';
      c += '<text x="' + (g[2] + 80) + '" y="146" text-anchor="middle" style="font-size:18px;font-weight:700">angle ' + g[3] + '</text>';
    });
    return svg(320, 152, c);
  }
  var NOTATION_ANG = [
    ['Le point où les deux côtés d\'un angle se rejoignent s\'appelle…', 'le sommet', ['le côté', 'le centre', 'le milieu'], 'Un angle a un sommet et deux côtés.'],
    ['Un angle est formé par…', 'deux demi-droites qui ont la même origine', ['deux points', 'un cercle et son centre', 'trois droites parallèles'], 'Les deux côtés de l\'angle partent du même point : le sommet.'],
    ['Pour comparer deux angles, on regarde…', 'l\'écartement de leurs côtés', ['la longueur de leurs côtés', 'la couleur du dessin', 'la place du sommet sur la feuille'], 'La longueur des côtés ne change rien : seul compte l\'écartement.'],
    ['Si on allonge les côtés d\'un angle, l\'angle…', 'ne change pas', ['devient plus grand', 'devient plus petit', 'devient droit'], 'L\'écartement reste le même : l\'angle ne change pas.'],
    ['Quel outil permet de vérifier qu\'un angle est droit ?', 'l\'équerre', ['la règle', 'le compas', 'la balance'], 'On place le coin de l\'équerre sur le sommet de l\'angle.'],
    ['Un gabarit d\'angle sert à…', 'comparer des angles ou reproduire un angle', ['mesurer une longueur', 'tracer un cercle', 'peser un objet'], 'On découpe l\'angle dans du papier calque, puis on le pose sur l\'autre angle.'],
    ['Dans l\'angle noté ABC, le sommet est le point…', 'B', ['A', 'C', 'O'], 'La lettre du milieu désigne le sommet de l\'angle.'],
    ['Dans l\'angle noté MNP, le sommet est le point…', 'N', ['M', 'P', 'O'], 'La lettre du milieu désigne le sommet de l\'angle.'],
    ['Dans l\'angle noté RST, les côtés sont…', 'les demi-droites [SR) et [ST)', ['les points R et T', 'les segments [RT] et [ST]', 'la droite (RT)'], 'Les deux côtés partent du sommet S.'],
    ['Dans l\'angle noté EFG, le sommet est le point…', 'F', ['E', 'G', 'O'], 'La lettre du milieu désigne le sommet de l\'angle.'],
    ['Un angle plus petit qu\'un angle droit est…', 'plus fermé, plus « pointu »', ['plus ouvert', 'toujours plat', 'toujours égal à un angle droit'], 'On peut le glisser à l\'intérieur du coin de l\'équerre.'],
    ['Quel angle est le plus ouvert ?', 'l\'angle formé par un livre grand ouvert', ['l\'angle d\'un ciseau presque fermé', 'l\'angle d\'une pointe de flèche', 'l\'angle d\'une part de pizza fine'], 'Un livre grand ouvert forme un angle très écarté.']
  ];
  var HEURE_M = function (h, m) { return h + ' h ' + (m < 10 ? '0' : '') + m; };

  A.push(
    { id: 'compter-par-cp', niv: 'CP', emoji: '🦘', titre: 'De 2 en 2, de 10 en 10', desc: 'Et à rebours de 1 en 1', audio: true,
      gen: function (R) { var s = SUITE_CP(R), rep = s.l[s.k], regle = s.t === 0 ? 'On avance de 2 en 2' : s.t === 1 ? 'On avance de 10 en 10' : 'On compte à rebours, de 1 en 1';
        var leurres = [rep + 1, rep - 1, rep + s.pas * s.sens + (s.pas === 1 ? 1 : 0), rep + (s.pas === 10 ? 1 : 10), rep - (s.pas === 10 ? 1 : 10)].filter(function (x) { return x >= 0 && x !== rep; });
        return { cle: 'cpp' + s.l.join(','), vis: '<div>' + s.l.map(function (x, i) { return CASE(x, i === s.k); }).join('') + '</div>', q: regle + '. Quel nombre manque ?', dit: regle + '. Quel nombre manque ?', rep: rep, choix: ch(R.qcm(rep, R.mel(leurres), 4)), cols: 2,
          expl: regle + ' : ' + s.l.join(', ') + '.' + (s.t === 1 ? ' Seul le chiffre des dizaines change.' : s.t === 2 ? ' Chaque nombre est 1 de moins que le précédent.' : ' On ajoute 2 à chaque fois.') }; } },
    { id: 'ranger-cp', niv: 'CP', emoji: '🪜', titre: 'Ranger les nombres', desc: 'Du plus petit au plus grand', audio: true,
      gen: function (R) { var d = R.ent(0, 2) === 0 ? R.ent(1, 8) : -1, l = [];
        while (l.length < 4) { var x = d >= 0 && l.length < 2 ? d * 10 + R.ent(0, 9) : R.ent(0, 99); if (l.indexOf(x) < 0) l.push(x); }
        var cr = R.ent(0, 2) > 0, ok = l.slice().sort(function (a, b) { return cr ? a - b : b - a; }), txt = function (t) { return t.join(', '); }, rep = txt(ok), leur = [];
        var essais = 0; while (leur.length < 3 && essais++ < 50) { var m = txt(R.mel(l.slice())); if (m !== rep && leur.indexOf(m) < 0) leur.push(m); }
        if (leur.length < 3) leur.push(txt(ok.slice().reverse()));
        var qq = 'Quelle liste est rangée du plus ' + (cr ? 'petit au plus grand' : 'grand au plus petit') + ' ?';
        return { cle: 'rg' + rep + cr, q: qq, dit: qq, rep: rep, choix: R.mel([rep].concat(leur.slice(0, 3))).map(function (x) { return { t: x, v: x, dit: x }; }), cols: 1,
          expl: (cr ? 'Du plus petit au plus grand : ' : 'Du plus grand au plus petit : ') + rep + '. On compare d\'abord les dizaines ; si elles sont pareilles, on compare les unités.' }; } },
    { id: 'metre-cp', niv: 'CP', emoji: '📏', titre: 'Mètre ou centimètre ?', desc: 'Estimer une longueur', audio: true,
      gen: function (R) {
        if (R.ent(0, 3) === 0) { var r = R.un(REF_CP); return { cle: 'mr' + r[0], q: esc(r[0]), rep: r[1], choix: R.mel([r[1]].concat(r[2])).map(function (x) { return { t: esc(x), v: x }; }), cols: 1, expl: esc(r[3]) }; }
        var x = R.un(MESURES_CP), qq = 'Pour mesurer ' + x[0] + ', on compte plutôt en…';
        return { cle: 'mc' + x[0], q: 'Pour mesurer <b>' + esc(x[0]) + '</b>, on compte plutôt en…', dit: qq, rep: x[1], choix: [{ t: 'centimètres (cm)', v: 'cm', dit: 'centimètres' }, { t: 'mètres (m)', v: 'm', dit: 'mètres' }], cols: 1,
          expl: (x[0].charAt(0).toUpperCase() + x[0].slice(1)) + ' : ' + x[2] + '. Les petits objets se mesurent en centimètres, les grandes longueurs en mètres (1 m = 100 cm).' }; } },
    { id: 'solides-cm1', niv: 'CM1', emoji: '🔺', titre: 'Prismes, pyramides, cônes', desc: 'Nommer les solides et leurs faces',
      gen: function (R) { var x = R.un(SOLIDES_CM1); return { cle: 'sc' + x[0], vis: '<span style="font-size:64px;line-height:1" aria-hidden="true">' + x[4] + '</span>', q: esc(x[0]), rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(function (y) { return { t: esc(y), v: y }; }), cols: x[1].length > 12 ? 1 : 2, expl: esc(x[3]) }; } },
    { id: 'arrondi-cm1', niv: 'CM1', emoji: '🎯', titre: 'Partie entière et arrondi', desc: '7,6 est entre 7 et 8, plus près de 8',
      gen: function (R) { var a = ARRONDI_CM1(R), t = R.ent(0, 2), u = a.u, ar = a.d >= 5 ? u + 1 : u;
        if (t === 0) return { cle: 'pe' + a.s, vis: a.s, q: 'Quelle est la <b>partie entière</b> de ce nombre ?', dit: 'Quelle est la partie entière de ' + a.s + ' ?', rep: u, choix: ch(R.qcm(u, [u + 1, a.d, u > 0 ? u - 1 : u + 2, u * 10 + a.d], 4)), cols: 2,
          expl: 'La partie entière, c\'est le nombre avant la virgule : ' + u + '.' };
        if (t === 1) return { cle: 'ae' + a.s, vis: a.s, q: 'Quel est l\'<b>arrondi à l\'unité</b> de ce nombre ?', dit: 'Quel est l\'arrondi à l\'unité de ' + a.s + ' ?', rep: ar, choix: ch(R.qcm(ar, [u, u + 1, u + 2, u > 0 ? u - 1 : u + 3], 4)), cols: 2,
          expl: a.s + ' est entre ' + u + ' et ' + (u + 1) + '. Le chiffre des dixièmes est ' + a.d + (a.d >= 5 ? ' : on est plus près de ' + (u + 1) + ', l\'arrondi est ' + ar + '.' : ' : on est plus près de ' + u + ', l\'arrondi est ' + ar + '.') };
        var bon = u + ' < ' + a.s + ' < ' + (u + 1), f = function (p, q) { return p + ' < ' + a.s + ' < ' + q; };
        return { cle: 'en' + a.s, vis: a.s, q: 'Entre quels nombres entiers qui se suivent ce nombre est-il placé ?', dit: 'Entre quels nombres entiers qui se suivent ' + a.s + ' est-il placé ?', rep: bon, choix: R.mel([bon].concat([f(u + 1, u + 2), f(a.d, a.d + 1), f(u * 10 + a.d - 1, u * 10 + a.d), f(u + 2, u + 3), u > 0 ? f(u - 1, u) : f(u + 3, u + 4)].filter(function (x, k, l) { return x !== bon && l.indexOf(x) === k; }).slice(0, 3))).map(function (x) { return { t: x, v: x }; }), cols: 1,
          expl: 'On regarde la partie entière : ' + u + '. Donc ' + a.s + ' est plus grand que ' + u + ' et plus petit que ' + (u + 1) + '.' }; } },
    { id: 'angles-cm1', niv: 'CM1', emoji: '📐', titre: 'Comparer des angles', desc: 'Sommet, côtés, le plus ouvert',
      gen: function (R) {
        if (R.ent(0, 2) === 0) { var x = R.un(NOTATION_ANG); return { cle: 'na' + x[0], q: esc(x[0]), rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(function (y) { return { t: esc(y), v: y }; }), cols: 1, expl: esc(x[3]) }; }
        var egal = R.ent(0, 5) === 0, d1 = R.ent(4, 24) * 5, d2 = egal ? d1 : d1 + R.un([-1, 1]) * R.ent(3, 6) * 5;
        if (d2 < 20 || d2 > 120) d2 = d1 + (d1 > 70 ? -25 : 25);
        var grand = d1 > d2 ? 0 : 1, r1 = 55 + R.ent(0, 40), r2 = 55 + R.ent(0, 40);
        if (!egal) { if (grand === 0) { r1 = 55; r2 = 95; } else { r1 = 95; r2 = 55; } if (R.ent(0, 2) === 0) { var t = r1; r1 = r2; r2 = t; } }
        var rep = egal ? 'égaux' : grand === 0 ? 'A' : 'B';
        return { cle: 'ca' + d1 + '-' + d2 + '-' + r1 + r2, vis: deuxAngles(d1, r1, d2, r2), q: 'Quel angle est le plus grand ?', rep: rep, choix: [{ t: 'l\'angle A', v: 'A' }, { t: 'l\'angle B', v: 'B' }, { t: 'ils sont égaux', v: 'égaux' }], cols: 1,
          expl: egal ? 'Les deux angles ont le même écartement : ils sont égaux, même si leurs côtés n\'ont pas la même longueur.' : 'On compare l\'écartement des côtés, pas leur longueur : l\'angle ' + rep + ' est le plus ouvert. Avec un gabarit en papier calque, on le vérifie.' }; } },
    { id: 'horloge-cm1', niv: 'CM1', emoji: '🕰️', titre: 'Lire l\'heure à la minute', desc: 'Les deux aiguilles, minute par minute',
      gen: function (R) { var h = R.ent(1, 12), m = R.ent(1, 59); if (m % 5 === 0) m += R.un([1, 2, 3, 4]); if (m > 59) m = 58;
        var rep = HEURE_M(h, m), hm = Math.round(m / 5) % 12 || 12, l = [HEURE_M(h % 12 + 1, m), HEURE_M(h, (m + 5) % 60), HEURE_M(hm, h * 5 % 60), HEURE_M(h, (m + 59) % 60), HEURE_M(h > 1 ? h - 1 : 12, m)].filter(function (x) { return x !== rep; });
        return { cle: 'hm' + rep, vis: horloge(h, m), q: 'Quelle heure est-il ?', dit: 'Quelle heure est-il ?', rep: rep, choix: R.qcm(rep, l, 4).map(function (x) { return { t: x, v: x, dit: ditH(x) }; }), cols: 2,
          expl: 'La petite aiguille (rouge) est entre le ' + h + ' et le ' + (h % 12 + 1) + ' : l\'heure est ' + h + ' h. La grande aiguille (bleue) compte 5 minutes par chiffre, puis une minute par petit trait : ' + m + (m > 1 ? ' minutes' : ' minute') + '. Il est ' + rep + '.' }; } }
  );
  /* ===================== 11/12/2026 : CE1 et CM1, 2e et 3e trimestres (programme 2024 cycle 2, BO n° 41 du 31/10/2024 ; programme 2025 cycle 3) ===================== */
  var P2 = function (c) { return (c < 10 ? '0' : '') + c; };
  var PRIX = function (v) { return Math.floor(v / 100) + ',' + P2(v % 100) + ' €'; };
  var EC = function (v) { var e = Math.floor(v / 100), c = v % 100; return e + ' € ' + (c ? c + ' c' : ''); };
  var DITP = function (v) { var e = Math.floor(v / 100), c = v % 100; return e + ' euros' + (c ? ' et ' + c + ' centimes' : ''); };
  var HM_CE1 = function (h, m) { return h + ' h' + (m ? ' ' + P2(m) : ''); };
  var DUR_CE1 = function (m) { var h = Math.floor(m / 60), r = m % 60; return (h ? h + ' h' : '') + (r ? (h ? ' ' : '') + r + ' min' : ''); };
  var MASSES_CE1 = [['une pomme', 'g', '150 g'], ['un sac de pommes de terre', 'kg', '5 kg'], ['un bébé qui vient de naître', 'kg', '3 kg'], ['une gomme', 'g', '20 g'], ['un chat', 'kg', '4 kg'], ['un vélo d\'enfant', 'kg', '10 kg'], ['une lettre', 'g', '20 g'], ['une fraise', 'g', '15 g'], ['un pot de yaourt', 'g', '125 g'], ['une valise pleine', 'kg', '15 kg'], ['un œuf', 'g', '60 g'], ['une banane', 'g', '120 g'], ['une pastèque', 'kg', '5 kg'], ['un enfant de CE1', 'kg', '25 kg'], ['une souris', 'g', '20 g'], ['une pièce de 1 euro', 'g', '7 g'], ['un sac de ciment', 'kg', '25 kg'], ['un crayon', 'g', '5 g'], ['un ballon de football', 'g', '400 g'], ['un téléphone', 'g', '200 g'], ['un pain au chocolat', 'g', '70 g'], ['un gros chien', 'kg', '30 kg'], ['une tablette de chocolat', 'g', '100 g'], ['une citrouille', 'kg', '4 kg']];
  var DUREES_CE1 = [['1 h = … min', '60 min', ['100 min', '10 min', '30 min'], 'Une heure, c\'est 60 minutes : la grande aiguille fait un tour complet.'], ['une demi-heure = … min', '30 min', ['50 min', '20 min', '15 min'], 'La moitié de 60 minutes, c\'est 30 minutes.'], ['un quart d\'heure = … min', '15 min', ['25 min', '4 min', '30 min'], 'Un quart de 60 minutes : 15 minutes. La grande aiguille avance de 3 chiffres.'], ['trois quarts d\'heure = … min', '45 min', ['75 min', '34 min', '30 min'], '3 quarts d\'heure : 15 + 15 + 15 = 45 minutes.'], ['1 h 30 min = … min', '90 min', ['130 min', '80 min', '60 min'], '1 h = 60 min, et 60 + 30 = 90 minutes.'], ['2 h = … min', '120 min', ['200 min', '60 min', '100 min'], '60 + 60 = 120 minutes.'], ['90 min = …', '1 h 30 min', ['9 h', '1 h 50 min', '1 h'], '90 = 60 + 30 : 1 heure et 30 minutes.'], ['75 min = …', '1 h 15 min', ['7 h 5 min', '1 h 75 min', '1 h 25 min'], '75 = 60 + 15 : 1 heure et 15 minutes.'], ['1 h 15 min = … min', '75 min', ['115 min', '65 min', '90 min'], '60 + 15 = 75 minutes.'], ['120 min = …', '2 h', ['1 h 20 min', '12 h', '1 h'], '120 = 60 + 60 : 2 heures.'], ['1 h 45 min = … min', '105 min', ['145 min', '95 min', '115 min'], '60 + 45 = 105 minutes.'], ['60 min = …', '1 h', ['6 h', '1 h 60 min', '10 h'], '60 minutes, c\'est une heure.']];
  var ACT_CE1 = ['le film', 'le match', 'la séance de piscine', 'le spectacle', 'la balade', 'le cours de musique', 'le pique-nique', 'la sieste', 'la visite du musée', 'l\'atelier de peinture'];
  var CUIRE_CE1 = [['Le gâteau entre au four à S. Il doit cuire D. À quelle heure faut-il le sortir ?', 'cuisson'], ['Léo part de chez lui à S. Le trajet dure D. À quelle heure arrive-t-il ?', 'trajet'], ['La séance de cinéma commence à S et dure D. À quelle heure finit-elle ?', 'séance'], ['Le car part à S. Le voyage dure D. À quelle heure arrive-t-il ?', 'voyage']];
  var MATAM_CE1 = [[15, 'l\'après-midi'], [9, 'le matin'], [14, 'l\'après-midi'], [7, 'le matin'], [17, 'l\'après-midi'], [10, 'le matin'], [16, 'l\'après-midi'], [8, 'le matin'], [13, 'l\'après-midi'], [11, 'le matin']];
  var PAIRS_CE1 = ['🧦', '👟', '🧤', '🥢', '👂', '🦶'];
  var MALIN_CM1 = { 4: ['calculer le double, puis encore le double', 'calculer le double, puis la moitié', 'ajouter 4', 'calculer × 10, puis enlever 4'], 5: ['calculer × 10, puis prendre la moitié', 'calculer × 10, puis le double', 'ajouter 5', 'calculer le double du double'], 8: ['calculer le double, trois fois de suite', 'calculer le double, deux fois de suite', 'calculer × 10, puis la moitié', 'ajouter 8'] };
  var AIRE_PERI_CM1 = [['On veut savoir combien de carreaux de carrelage il faut pour couvrir le sol de la cuisine.', 'l\'aire', 'Couvrir une surface, c\'est mesurer son aire.'], ['On veut poser une clôture tout autour du jardin.', 'le périmètre', 'Faire le tour, c\'est mesurer le périmètre.'], ['On veut coller un ruban tout autour d\'une carte.', 'le périmètre', 'Le ruban fait le tour de la carte : périmètre.'], ['On veut peindre tout un mur.', 'l\'aire', 'Recouvrir de peinture une surface : aire.'], ['On veut savoir quelle longueur de frise il faut pour entourer le tableau.', 'le périmètre', 'Entourer : c\'est le tour, le périmètre.'], ['On veut recouvrir un livre avec du papier.', 'l\'aire', 'Recouvrir : aire.'], ['On veut courir une fois autour du stade.', 'le périmètre', 'Faire le tour du stade : périmètre.'], ['On veut semer du gazon sur toute la pelouse.', 'l\'aire', 'Toute la surface de la pelouse : aire.'], ['On veut mettre une bordure autour d\'un tapis.', 'le périmètre', 'La bordure suit le tour du tapis : périmètre.'], ['On veut savoir combien de dalles couvrent la cour.', 'l\'aire', 'Couvrir la cour : aire.'], ['On veut installer une guirlande tout autour de la fenêtre.', 'le périmètre', 'Tout autour : périmètre.'], ['On veut poser de la moquette dans la chambre.', 'l\'aire', 'La moquette couvre le sol : aire.']];
  function grilleCM1(L, l, cases, tri) {
    var u = Math.min(28, 260 / L, 170 / l), c = '';
    for (var i = 0; i <= L; i++) c += '<line x1="' + (8 + i * u) + '" y1="8" x2="' + (8 + i * u) + '" y2="' + (8 + l * u) + '" stroke="#c7cde0" stroke-width="1"/>';
    for (var j = 0; j <= l; j++) c += '<line x1="8" y1="' + (8 + j * u) + '" x2="' + (8 + L * u) + '" y2="' + (8 + j * u) + '" stroke="#c7cde0" stroke-width="1"/>';
    cases.forEach(function (p) { c += '<rect x="' + (8 + p[0] * u) + '" y="' + (8 + p[1] * u) + '" width="' + u + '" height="' + u + '" fill="#ffd166" stroke="#e09f3e" stroke-width="1"/>'; });
    if (tri) c += '<path d="M' + (8 + tri[0] * u) + ' ' + (8 + (tri[1] + tri[3]) * u) + ' h' + tri[2] * u + ' L' + (8 + tri[0] * u) + ' ' + (8 + tri[1] * u) + 'Z" fill="#ffd166" stroke="#e09f3e" stroke-width="2"/>';
    return svg(L * u + 16, l * u + 16, c);
  }
  A.push(
    { id: 'prix-virgule-ce1', niv: 'CE1', emoji: '🏷️', titre: 'Les prix à virgule', desc: '3 euros et 50 centimes, c\'est 3,50 €', audio: true,
      gen: function (R) { var t = R.ent(0, 3), e = R.ent(2, 19), c = R.un([5, 10, 20, 25, 30, 40, 50, 60, 75, 80, 90, 95]), v = e * 100 + c;
        if (t === 0) { var lv = [e * 100 + (c % 10 ? (c < 10 ? c * 10 : c % 10 * 10 + Math.floor(c / 10)) : c / 10), c * 100 + e, (e + 1) * 100 + c, e * 100 + (c < 50 ? c + 50 : c - 40)];
          return { cle: 'pv' + v, q: 'Comment écrit-on <b>' + e + ' euros et ' + c + ' centimes</b> avec une virgule ?', dit: 'Comment écrit-on ' + e + ' euros et ' + c + ' centimes avec une virgule ?', rep: PRIX(v), choix: R.qcm(PRIX(v), lv.filter(function (x) { return x !== v; }).map(PRIX), 4).map(function (x) { return { t: x, v: x, dit: x.replace(' €', ' euros') }; }), cols: 2,
            expl: 'Les euros s\'écrivent avant la virgule, les centimes après, toujours avec deux chiffres' + (c < 10 ? ' (' + c + ' centimes s\'écrit 0' + c + ')' : '') + ' : ' + PRIX(v) + '.' }; }
        if (t === 1) { var lw = [c * 100 + e, e * 100 + (c % 10 ? c * 10 % 100 || 1 : c / 10), (e + 1) * 100 + c, e * 10 * 100 + c].filter(function (x) { return x !== v && x % 100; });
          return { cle: 'pe' + v, vis: '<b style="font-size:40px">' + PRIX(v) + '</b>', q: 'Combien d\'euros et de centimes ?', dit: 'Combien d\'euros et de centimes dans ' + PRIX(v).replace(' €', ' euros') + ' ?', rep: EC(v), choix: R.qcm(EC(v), lw.map(EC), 4).map(function (x) { return { t: esc(x), v: x, dit: x.replace(' € ', ' euros et ').replace(/ et 1 c$/, ' et 1 centime').replace(/ c$/, ' centimes') }; }), cols: 2,
            expl: 'Avant la virgule : ' + e + ' euros. Après la virgule : ' + c + ' centimes. ' + PRIX(v) + ' = ' + DITP(v) + '.' }; }
        if (t === 2) { var e2 = R.ent(0, 1) ? e : R.un([e - 1, e + 1]), c2 = R.un([5, 10, 20, 25, 30, 40, 50, 60, 75, 80, 90, 95].filter(function (x) { return x !== c; })), w = e2 * 100 + c2, gr = Math.max(v, w), o = R.un([['un livre', '📕'], ['un jeu de cartes', '🃏'], ['une peluche', '🧸'], ['une boîte de feutres', '🖍️'], ['un ballon', '⚽'], ['une trousse', '👝']]);
          return { cle: 'pc' + v + '-' + w, vis: '<span style="font-size:44px">' + o[1] + '</span>', q: 'Dans deux magasins, ' + o[0] + ' n\'a pas le même prix. Quel prix est le plus <b>cher</b> ?', dit: 'Quel prix est le plus cher ?', rep: PRIX(gr), choix: [v, w].map(function (x) { return { t: PRIX(x), v: PRIX(x), dit: PRIX(x).replace(' €', ' euros') }; }), cols: 2,
            expl: (e === e2 ? 'Même nombre d\'euros (' + e + ') : on compare les centimes. ' : 'On compare d\'abord les euros, avant la virgule. ') + PRIX(gr) + ' est le plus cher.' }; }
        var lc = [c * 100 + e, e * 1000 + c, (e + 1) * 100 + c, e * 100 + (c % 10 ? c * 10 % 100 || 1 : c / 10)].filter(function (x) { return x !== v; });
        return { cle: 'pn' + v, q: '<b>' + v + ' centimes</b>, c\'est…', dit: v + ' centimes, c\'est combien d\'euros ?', rep: PRIX(v), choix: R.qcm(PRIX(v), lc.map(PRIX), 4).map(function (x) { return { t: x, v: x, dit: x.replace(' €', ' euros') }; }), cols: 2,
          expl: '100 centimes = 1 euro. ' + v + ' centimes = ' + e + ' fois 100 centimes et encore ' + c + ' centimes : ' + PRIX(v) + '.' }; } },
    { id: 'fractions-comparer-ce1', niv: 'CE1', emoji: '🍫', titre: 'Comparer des fractions', desc: 'La plus grande part, ce qui manque pour 1', audio: true,
      gen: function (R) { var t = R.ent(0, 3), D = [2, 3, 4, 5, 6, 8, 10], d = R.un(D.slice(1));
        if (t === 0) { var p = R.tirer([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (x) { return x < d; }), 2), g = Math.max(p[0], p[1]);
          return { cle: 'cn' + p[0] + p[1] + '/' + d, vis: '<div class="petit">A</div>' + barre(p[0], d) + '<div class="petit">B</div>' + barre(p[1], d), q: 'Quelle fraction est la plus <b>grande</b> ?', dit: 'Quelle fraction est la plus grande ?', rep: g + '/' + d, choix: p.map(function (x) { return { t: fr(x, d), v: x + '/' + d }; }), cols: 2,
            expl: 'Les deux bandes sont partagées en ' + d + ' parts égales. ' + g + ' parts, c\'est plus que ' + Math.min(p[0], p[1]) + (Math.min(p[0], p[1]) > 1 ? ' parts : ' : ' part : ') + g + '/' + d + ' est la plus grande.' }; }
        if (t === 1) { var q = R.tirer(D, 2), n = R.ent(1, Math.min(q[0], q[1]) - 1), pe = Math.min(q[0], q[1]);
          return { cle: 'cd' + n + '/' + q[0] + '/' + q[1], vis: '<div class="petit">A</div>' + barre(n, q[0]) + '<div class="petit">B</div>' + barre(n, q[1]), q: 'Quelle fraction est la plus <b>grande</b> ?', dit: 'Quelle fraction est la plus grande ?', rep: n + '/' + pe, choix: q.map(function (x) { return { t: fr(n, x), v: n + '/' + x }; }), cols: 2,
            expl: 'On prend ' + n + ' part' + (n > 1 ? 's' : '') + ' dans les deux cas. Mais plus on coupe en parts nombreuses, plus chaque part est petite : ' + n + '/' + pe + ' est la plus grande.' }; }
        if (t === 2) { var m = R.ent(1, d - 1), r = d - m;
          return { cle: 'cc' + m + '/' + d, vis: barre(m, d), q: 'Il y a ' + fr(m, d) + ' de la bande colorié. Quelle fraction manque-t-il pour colorier toute la bande ?', dit: 'Quelle fraction manque-t-il pour colorier toute la bande ?', rep: r + '/' + d, choix: R.qcm(r + '/' + d, [m + '/' + d, r + '/' + (d + 1), '1/' + d, (r + 1) + '/' + d].filter(function (x) { var a = x.split('/'); return +a[0] <= +a[1]; }), 4).map(function (x) { var a = x.split('/'); return { t: fr(a[0], a[1]), v: x }; }), cols: 2,
            expl: 'La bande entière, c\'est ' + d + '/' + d + '. Il y a ' + m + (m > 1 ? ' parts coloriées' : ' part coloriée') + ' : il en manque ' + d + ' − ' + m + ' = ' + r + '. Il manque ' + r + '/' + d + '.' }; }
        var a = R.ent(1, d - 2), b = R.ent(1, d - a), s = a + b;
        return { cle: 'ca' + a + '+' + b + '/' + d, q: 'Calcule : ' + fr(a, d) + ' + ' + fr(b, d) + ' = ?', dit: 'Combien font ' + a + ' sur ' + d + ' plus ' + b + ' sur ' + d + ' ?', rep: s + '/' + d, choix: R.qcm(s + '/' + d, [s + '/' + (2 * d), (s + 1) + '/' + d, a * b + '/' + d, (s > 1 ? s - 1 : s + 2) + '/' + d], 4).map(function (x) { var z = x.split('/'); return { t: fr(z[0], z[1]), v: x }; }), cols: 2,
          expl: 'Les parts ont toutes la même taille (la bande est coupée en ' + d + ') : ' + a + ' part' + (a > 1 ? 's' : '') + ' + ' + b + ' part' + (b > 1 ? 's' : '') + ' = ' + s + ' parts. On garde le même dénominateur : ' + s + '/' + d + '.' + anFrac(s, d) }; } },
    { id: 'masses-ce1', niv: 'CE1', emoji: '⚖️', titre: 'Grammes ou kilogrammes ?', desc: 'g, kg et 1 kg = 1 000 g', audio: true,
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var x = R.un(MASSES_CE1);
          return { cle: 'mu' + x[0], q: 'Pour peser <b>' + x[0] + '</b>, quelle unité choisis-tu ?', dit: 'Pour peser ' + x[0] + ', quelle unité choisis-tu ?', rep: x[1], choix: [{ t: 'g', v: 'g', dit: 'le gramme' }, { t: 'kg', v: 'kg', dit: 'le kilogramme' }], cols: 2,
            expl: x[0].charAt(0).toUpperCase() + x[0].slice(1) + ' pèse environ ' + x[2] + '. Le gramme (g) pour les objets légers, le kilogramme (kg) pour les objets lourds.' }; }
        if (t === 1) { var k = R.ent(1, 9), inv = R.ent(0, 1);
          if (inv) return { cle: 'mk' + k, q: '<b>' + nb(k * 1000) + ' g</b> = … kg', dit: nb(k * 1000) + ' grammes, c\'est combien de kilogrammes ?', rep: k, choix: R.qcm(k, [k * 10, k * 100, k * 1000, k + 1], 4).map(function (x) { return { t: nb(x) + ' kg', v: x }; }), cols: 2, expl: '1 kg = 1 000 g. Donc ' + nb(k * 1000) + ' g = ' + k + ' kg.' };
          return { cle: 'mg' + k, q: '<b>' + k + ' kg</b> = … g', dit: k + (k > 1 ? ' kilogrammes' : ' kilogramme') + ', c\'est combien de grammes ?', rep: k * 1000, choix: R.qcm(k * 1000, [k * 100, k * 10, k * 10000, k + 1000], 4).map(function (x) { return { t: nb(x) + ' g', v: x }; }), cols: 2, expl: '1 kg = 1 000 g. Donc ' + k + ' kg = ' + nb(k * 1000) + ' g.' }; }
        var a = R.ent(1, 4), g = a * 1000 + R.un([-1, 1]) * R.un([100, 200, 300, 500, 900]); if (g <= 0) g = 900;
        if (R.ent(0, 6) === 0) return { cle: 'mpl', vis: '<span style="font-size:44px">🪶 ⚖️ 🧱</span>', q: 'Qu\'est-ce qui est le plus lourd : 1 kg de plumes ou 1 kg de briques ?', dit: 'Qu\'est-ce qui est le plus lourd : un kilogramme de plumes ou un kilogramme de briques ?', rep: 'pareil', choix: [{ t: '1 kg de plumes', v: 'pl' }, { t: '1 kg de briques', v: 'br' }, { t: 'Ils pèsent autant.', v: 'pareil' }], cols: 1, expl: 'Ils pèsent tous les deux 1 kg ! Les plumes prennent juste beaucoup plus de place.' };
        var gk = g > a * 1000;
        return { cle: 'mc' + a + '-' + g, q: 'Qu\'est-ce qui est le plus <b>lourd</b> ?', dit: 'Qu\'est-ce qui est le plus lourd : ' + a + (a > 1 ? ' kilogrammes' : ' kilogramme') + ' ou ' + g + ' grammes ?', rep: gk ? 'g' : 'kg', choix: R.mel([{ t: a + ' kg', v: 'kg' }, { t: nb(g) + ' g', v: 'g' }]), cols: 2,
          expl: a + ' kg = ' + nb(a * 1000) + ' g. ' + (gk ? nb(g) + ' g, c\'est plus que ' + nb(a * 1000) + ' g.' : nb(g) + ' g, c\'est moins que ' + nb(a * 1000) + ' g : ' + a + ' kg est plus lourd.') }; } },
    { id: 'heures-minutes-ce1', niv: 'CE1', emoji: '⏱️', titre: 'Heures et minutes', desc: '1 h = 60 min ; combien de temps ?', audio: true,
      gen: function (R) { var t = R.ent(0, 3);
        if (t === 0) { var x = R.un(DUREES_CE1); return { cle: 'hm' + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: 'Complète.', dit: ditH(x[0].replace(' = … min', ', c\'est combien de minutes ?').replace(' = …', ', c\'est combien ?')), rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(function (y) { return { t: y, v: y, dit: ditH(y) }; }), cols: 2, expl: esc(x[3]) }; }
        if (t === 3) { var y = R.un(MATAM_CE1); return { cle: 'ma' + y[0], vis: '<b style="font-size:40px">' + y[0] + ' h</b>', q: 'Il est ' + y[0] + ' h. Est-ce le matin ou l\'après-midi ?', dit: 'Il est ' + y[0] + ' heures. Est-ce le matin ou l\'après-midi ?', rep: y[1], choix: [{ t: 'le matin', v: 'le matin' }, { t: 'l\'après-midi', v: 'l\'après-midi' }], cols: 2,
          expl: y[0] > 12 ? y[0] + ' h, c\'est après midi (12 h) : ' + (y[0] - 12) + (y[0] - 12 > 1 ? ' heures' : ' heure') + ' de l\'après-midi.' : y[0] + ' h, c\'est avant midi (12 h) : le matin.' }; }
        var h = R.ent(8, 15), m = R.un([0, 15, 30, 45]), d = R.un([15, 30, 45, 60, 75, 90, 105, 120]), f = h * 60 + m + d, hf = Math.floor(f / 60), mf = f % 60;
        if (t === 1) { var act = R.un(ACT_CE1), l = [d + 15, d - 15, d + 60, d === 60 ? 100 : (d > 60 ? d - 60 : d + 30)].filter(function (z) { return z > 0 && z !== d; });
          return { cle: 'hd' + act + h + m + d, vis: '<div style="display:flex;gap:8px;justify-content:center">' + horloge(h, m) + horloge(hf, mf) + '</div>', q: act.charAt(0).toUpperCase() + act.slice(1) + ' commence à <b>' + HM_CE1(h, m) + '</b> et se termine à <b>' + HM_CE1(hf, mf) + '</b>. Combien de temps dure ' + act + ' ?', dit: act + ' commence à ' + ditH(HM_CE1(h, m)) + ' et se termine à ' + ditH(HM_CE1(hf, mf)) + '. Combien de temps dure ' + act + ' ?', rep: DUR_CE1(d), choix: R.qcm(DUR_CE1(d), l.map(DUR_CE1), 4).map(function (z) { return { t: z, v: z, dit: ditH(z) }; }), cols: 2,
            expl: 'On avance de ' + HM_CE1(h, m) + ' jusqu\'à ' + HM_CE1(hf, mf) + ' : cela fait ' + d + ' minutes, c\'est-à-dire ' + DUR_CE1(d) + '.' }; }
        var c = R.un(CUIRE_CE1), qq = c[0].replace('S', HM_CE1(h, m)).replace('D', d < 60 ? d + ' minutes' : DUR_CE1(d)), bon = HM_CE1(hf, mf), l2 = [HM_CE1(hf + 1, mf), HM_CE1(h, (m + d) % 60), HM_CE1(hf, (mf + 15) % 60), HM_CE1(hf > 9 ? hf - 1 : hf + 2, mf)];
        return { cle: 'hf' + c[1] + h + m + d, vis: horloge(h, m), q: esc(qq), dit: ditH(qq), rep: bon, choix: R.qcm(bon, l2, 4).map(function (z) { return { t: z, v: z, dit: ditH(z) }; }), cols: 2,
          expl: HM_CE1(h, m) + ' + ' + DUR_CE1(d) + ' = ' + bon + '.' }; } },
    { id: 'pair-impair-ce1', niv: 'CE1', emoji: '🧦', titre: 'Pair ou impair ?', desc: 'Par 2, sans reste ? Et la moitié ?', audio: true,
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var n = R.ent(3, 99), u = n % 10, p = n % 2 === 0, e = R.un(PAIRS_CE1), vis = n <= 20 ? '<div style="font-size:24px;line-height:1.5">' + Array(Math.floor(n / 2) + 1).join('<span style="display:inline-block;margin:0 6px">' + e + e + '</span>') + (p ? '' : '<span style="display:inline-block;margin:0 6px">' + e + '</span>') + '</div>' : '<b style="font-size:44px">' + n + '</b>';
          return { cle: 'pi' + n, vis: vis, q: (n <= 20 ? 'Il y a ' + n + ' objets. ' : '') + 'Le nombre ' + n + ' est-il pair ou impair ?', dit: 'Le nombre ' + n + ' est-il pair ou impair ?', rep: p ? 'pair' : 'impair', choix: [{ t: 'pair', v: 'pair' }, { t: 'impair', v: 'impair' }], cols: 2,
            expl: n < 10 ? (p ? 'On fait des paires : il ne reste rien, ' + n + ' est pair.' : 'On fait des paires : il en reste un tout seul, ' + n + ' est impair.') : 'On regarde le chiffre des unités : ' + u + '. ' + (p ? u + ' est pair (0, 2, 4, 6, 8) : ' + n + ' est pair, on peut faire des paires sans reste.' : u + ' est impair (1, 3, 5, 7, 9) : ' + n + ' est impair, il en reste un tout seul.') }; }
        if (t === 1) { var h = R.ent(2, 49), m = 2 * h, dz = Math.floor(m / 10) * 10, a = (dz / 10) % 2 ? dz - 10 : dz, b = m - a;
          return { cle: 'mo' + m, q: 'Quelle est la <b>moitié</b> de ' + m + ' ?', dit: 'Quelle est la moitié de ' + m + ' ?', rep: h, choix: ch(R.qcm(h, [h + 1, h - 1, h + 10, m * 2, m - 2].filter(function (x) { return x > 0; }), 4)), cols: 2,
            expl: (a && b ? m + ' = ' + a + ' + ' + b + '. La moitié de ' + a + ' est ' + a / 2 + ', la moitié de ' + b + ' est ' + b / 2 + '. ' : '') + 'La moitié de ' + m + ' est ' + h + ', car ' + h + ' + ' + h + ' = ' + m + '.' }; }
        var pr = 2 * R.ent(6, 49), im = R.tirer([11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55, 57, 59, 61, 63, 65, 67, 69, 71, 73, 75, 77, 79, 81, 83, 85, 87, 89, 91, 93, 95, 97], 3);
        return { cle: 'pp' + pr + im.join(), q: 'Quel nombre est <b>pair</b> ?', dit: 'Quel nombre est pair ?', rep: pr, choix: ch(R.mel([pr].concat(im))), cols: 2, expl: pr + ' finit par ' + pr % 10 + ', un chiffre pair. Les autres finissent par 1, 3, 5, 7 ou 9 : ils sont impairs.' }; } },
    { id: 'decomposer-fois-ce1', niv: 'CE1', emoji: '🧱', titre: 'Multiplier en décomposant', desc: '14 × 3 = 10 × 3 + 4 × 3', audio: true,
      gen: function (R) { var a = R.ent(11, 19), b = R.ent(2, 5), u = a - 10, p = a * b;
        if (R.ent(0, 1)) return { cle: 'df' + a + 'x' + b, q: 'Calcule <b>' + a + ' × ' + b + '</b>.', dit: 'Combien font ' + a + ' fois ' + b + ' ?', rep: p, choix: ch(R.qcm(p, [p + 10, p - b, 10 * b + u, p + b, a + b], 4)), cols: 2,
          expl: a + ' = 10 + ' + u + '. Donc ' + a + ' × ' + b + ' = 10 × ' + b + ' + ' + u + ' × ' + b + ' = ' + 10 * b + ' + ' + u * b + ' = ' + p + '.' };
        var bon = u + ' × ' + b;
        return { cle: 'dt' + a + 'x' + b, vis: '<span class="ph">' + a + ' × ' + b + ' = 10 × ' + b + ' + …</span>', q: 'Que faut-il ajouter à 10 × ' + b + ' ?', dit: a + ' fois ' + b + ' égale 10 fois ' + b + ' plus quoi ?', rep: bon, choix: R.mel([bon, u + ' + ' + b, a + ' × ' + b, '10 × ' + u]).map(function (x) { return { t: x, v: x, dit: x.replace(/×/g, 'fois') }; }), cols: 2,
          expl: a + ' = 10 + ' + u + '. Multiplier ' + a + ' par ' + b + ', c\'est multiplier 10 par ' + b + ', puis ' + u + ' par ' + b + ', et ajouter : ' + a + ' × ' + b + ' = 10 × ' + b + ' + ' + u + ' × ' + b + ' = ' + 10 * b + ' + ' + u * b + ' = ' + p + '.' }; } },
    { id: 'nombres-6-chiffres-cm1', niv: 'CM1', emoji: '🔢', titre: 'Les nombres jusqu\'à 999 999', desc: 'Classe des mille, classe des unités',
      gen: function (R) { var n = R.ent(10000, 999999), s = String(n), t = R.ent(0, 3), RANGS = ['unités', 'dizaines', 'centaines', 'unités de mille', 'dizaines de mille', 'centaines de mille'];
        if (t === 0) { var k = R.ent(0, s.length - 1), dg = +s[s.length - 1 - k], autres = s.split('').map(Number).filter(function (x) { return x !== dg; });
          return { cle: 'rg' + n + k, vis: '<b style="font-size:40px">' + nb(n) + '</b>', q: 'Quel est le chiffre des <b>' + RANGS[k] + '</b> ?', dit: 'Dans ' + nb(n) + ', quel est le chiffre des ' + RANGS[k] + ' ?', rep: dg, choix: ch(R.qcm(dg, autres.concat([(dg + 1) % 10, (dg + 5) % 10]), 4)), cols: 2,
            expl: 'De droite à gauche : unités, dizaines, centaines, puis unités de mille, dizaines de mille, centaines de mille. Le chiffre des ' + RANGS[k] + ' est ' + dg + '.' }; }
        if (t === 1) { var mi = Math.floor(n / 1000);
          return { cle: 'mi' + n, vis: '<b style="font-size:40px">' + nb(n) + '</b>', q: 'Combien y a-t-il de <b>milliers</b> en tout dans ce nombre ?', dit: 'Combien y a-t-il de milliers en tout dans ' + nb(n) + ' ?', rep: mi, choix: ch(R.qcm(mi, [mi % 10, Math.floor(n / 100), Math.floor(n / 10000), n % 1000].filter(function (x) { return x > 0; }), 4)), cols: 2,
            expl: 'On lit tout ce qui est à gauche du chiffre des unités de mille : ' + nb(n) + ' contient ' + nb(mi) + ' milliers' + (n % 1000 ? ' (et encore ' + nb(n % 1000) + (n % 1000 > 1 ? ' unités' : ' unité') + ')' : '') + '.' }; }
        if (t === 2) { var parts = s.split('').map(function (c, i) { return +c * Math.pow(10, s.length - 1 - i); }).filter(Boolean), m2 = +(s.split('').reverse().join('')), m3 = Math.floor(n / 10) + (n % 10) * 100000;
          return { cle: 'dc' + n, q: 'Quel nombre est égal à : <b>' + parts.map(nb).join(' + ') + '</b> ?', dit: 'Quel nombre est égal à ' + parts.map(nb).join(' plus ') + ' ?', rep: n, choix: ch(R.qcm(n, [m2, m3, n + 1000, n - 10000, n * 10].filter(function (x) { return x > 9999 && x < 10000000; }), 4)), cols: 2,
            expl: 'On place chaque chiffre à son rang : ' + nb(n) + '.' + (s.indexOf('0') >= 0 ? ' Un rang vide s\'écrit avec un 0.' : '') }; }
        var m = n + R.un([1, -1]) * R.un([1, 10, 100, 1000, 10000, 100000]); if (m < 10000 || m > 999999) m = n + (n > 500000 ? -1000 : 1000);
        var g = Math.max(n, m);
        return { cle: 'cp' + n + '-' + m, q: 'Quel nombre est le plus <b>grand</b> ?', dit: 'Quel nombre est le plus grand ?', rep: g, choix: ch([n, m]), cols: 2,
          expl: 'On compare chiffre par chiffre en partant de la gauche (d\'abord la classe des mille). ' + nb(g) + ' > ' + nb(Math.min(n, m)) + '.' }; } },
    { id: 'multiplier-decimal-cm1', niv: 'CM1', emoji: '✖️', titre: 'Multiplier un décimal', desc: '2,5 × 3 : 25 dixièmes × 3',
      gen: function (R) { var p = R.un([1, 1, 2]), A = p === 1 ? R.ent(11, 99) : R.ent(101, 999), k = R.ent(2, 9); if (A % 10 === 0) A += 1; var P = A * k, f = function (x, q) { return dec(x / Math.pow(10, q), 3); };
        var a = f(A, p), r = f(P, p), ent = Math.floor(A / Math.pow(10, p)), dp = A % Math.pow(10, p), faux = (ent * k + ',' + dp * k).replace(/0+$/, '').replace(/,$/, '');
        var l = [f(P, p + 1), f(P, p - 1), faux, f(P + Math.pow(10, p), p)].filter(function (x) { return x !== r; });
        var prix = p === 2 && R.ent(0, 1), o = R.un([['un cahier', 'cahiers'], ['un stylo', 'stylos'], ['une boîte de crayons', 'boîtes'], ['un paquet de gâteaux', 'paquets']]);
        var qq = prix ? o[0].charAt(0).toUpperCase() + o[0].slice(1) + ' coûte <b>' + a + ' €</b>. Combien coûtent ' + k + ' ' + o[1] + ' ?' : 'Calcule <b>' + a + ' × ' + k + '</b>.';
        return { cle: 'md' + A + 'x' + k + (prix ? 'e' : ''), q: qq, dit: prix ? o[0] + ' coûte ' + a + ' euros. Combien coûtent ' + k + ' ' + o[1] + ' ?' : 'Combien font ' + a + ' fois ' + k + ' ?', rep: r, choix: R.qcm(r, l, 4).map(function (x) { return { t: prix ? Number(x.replace(/ /g, '').replace(',', '.')).toFixed(2).replace('.', ',') + ' €' : x, v: x }; }), cols: 2,
          expl: a + ' = ' + A + (p === 1 ? ' dixièmes' : ' centièmes') + '. ' + A + ' × ' + k + ' = ' + P + (p === 1 ? ' dixièmes' : ' centièmes') + ', c\'est-à-dire ' + r + '. Vérifie l\'ordre de grandeur : ' + a + ' × ' + k + ' est entre ' + ent * k + ' et ' + (ent + 1) * k + ', car ' + a + ' est entre ' + ent + ' et ' + (ent + 1) + '.' }; } },
    { id: 'calcul-malin-cm1', niv: 'CM1', emoji: '🧠', titre: 'Calculer malin : × 4, × 5, × 8', desc: '× 4, c\'est le double du double',
      gen: function (R) { var k = R.un([4, 5, 8]), n = k === 8 ? R.ent(11, 49) : R.ent(12, 99), p = n * k;
        var ex = k === 4 ? 'Le double de ' + n + ' est ' + 2 * n + ', et le double de ' + 2 * n + ' est ' + p + '.' : k === 5 ? n + ' × 10 = ' + 10 * n + ', et la moitié de ' + 10 * n + ' est ' + p + '.' : 'Le double de ' + n + ' est ' + 2 * n + ', le double de ' + 2 * n + ' est ' + 4 * n + ', le double de ' + 4 * n + ' est ' + p + '.';
        if (R.ent(0, 2) === 0) { var M = MALIN_CM1[k];
          return { cle: 'ms' + k + '-' + n, q: 'Pour calculer <b>' + n + ' × ' + k + '</b> de tête, on peut…', dit: 'Pour calculer ' + n + ' fois ' + k + ' de tête, on peut…', rep: M[0], choix: R.mel(M.slice()).map(function (x) { return { t: esc(x), v: x }; }), cols: 1, expl: esc(ex) }; }
        return { cle: 'mc' + k + '-' + n, q: 'Calcule de tête : <b>' + n + ' × ' + k + '</b>', dit: 'Calcule de tête : ' + n + ' fois ' + k, rep: p, choix: ch(R.qcm(p, [p + k, p - k, n * (k === 5 ? 10 : k / 2), p + 10, 2 * p].filter(function (x) { return x !== p && x > 0; }), 4)), cols: 2, expl: esc(ex) }; } },
    { id: 'aire-carreaux-cm1', niv: 'CM1', emoji: '🟨', titre: 'Mesurer une aire en cm²', desc: 'Compter les carreaux, les demi-carreaux',
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var L = R.ent(4, 8), l = R.ent(3, 5), a = R.ent(1, L - 2), b = R.ent(1, l - 1), coin = R.ent(0, 3), cases = [];
          for (var i = 0; i < L; i++) for (var j = 0; j < l; j++) { var ci = coin % 2 ? i >= L - a : i < a, cj = coin > 1 ? j >= l - b : j < b; if (!(ci && cj)) cases.push([i, j]); }
          var ai = cases.length;
          return { cle: 'al' + L + 'x' + l + '-' + a + 'x' + b + coin, vis: grilleCM1(L, l, cases), q: 'Chaque carreau mesure 1 cm². Quelle est l\'aire de la figure jaune ?', rep: ai, choix: R.qcm(ai, [L * l, ai + 1, ai - 1, 2 * (L + l), ai + a * b + 1].filter(function (x) { return x > 0 && x !== ai; }), 4).map(function (x) { return { t: x + ' cm²', v: x, dit: x + (x > 1 ? ' centimètres carrés' : ' centimètre carré') }; }), cols: 2,
            expl: 'Le grand rectangle ferait ' + L + ' × ' + l + ' = ' + L * l + ' cm². Il manque un coin de ' + a + ' × ' + b + ' = ' + a * b + ' cm². Aire : ' + L * l + ' − ' + a * b + ' = ' + ai + ' cm².' }; }
        if (t === 1) { var x = R.un([2, 4, 6]), y = R.un([2, 3, 4, 5]), at = x * y / 2, G = [Math.max(x, 6) + 1, y + 1];
          return { cle: 'at' + x + 'x' + y, vis: grilleCM1(G[0], G[1], [], [0, 0, x, y]), q: 'Chaque carreau mesure 1 cm². Quelle est l\'aire du triangle ?', rep: at, choix: R.qcm(at, [x * y, at + 1, x + y, at - 1].filter(function (z) { return z > 0 && z !== at; }), 4).map(function (z) { return { t: z + ' cm²', v: z, dit: z + (z > 1 ? ' centimètres carrés' : ' centimètre carré') }; }), cols: 2,
            expl: 'Le triangle est la moitié d\'un rectangle de ' + x + ' × ' + y + ' = ' + x * y + ' carreaux. Son aire est la moitié : ' + at + ' cm².' }; }
        var z = R.un(AIRE_PERI_CM1);
        return { cle: 'ap' + z[0], q: esc(z[0]) + ' Que faut-il mesurer ?', rep: z[1], choix: [{ t: 'l\'aire', v: 'l\'aire' }, { t: 'le périmètre', v: 'le périmètre' }], cols: 2, expl: esc(z[2]) }; } },
    { id: 'fractions-ajouter-cm1', niv: 'CM1', emoji: '➕', titre: 'Ajouter et soustraire des fractions', desc: '2/5 + 1/5 = 3/5 ; 1 − 3/8',
      gen: function (R) { var t = R.ent(0, 3), d = R.un([3, 4, 5, 6, 7, 8, 9, 10, 12]), F = function (x) { var z = x.split('/'); return { t: fr(z[0], z[1]), v: x }; };
        if (t === 0) { var a = R.ent(1, d), b = R.ent(1, d), s = a + b;
          return { cle: 'fa' + a + '+' + b + '/' + d, q: 'Calcule : ' + fr(a, d) + ' + ' + fr(b, d) + ' = ?', dit: 'Combien font ' + a + ' sur ' + d + ' plus ' + b + ' sur ' + d + ' ?', rep: s + '/' + d, choix: R.qcm(s + '/' + d, [s + '/' + 2 * d, a * b + '/' + d, (s + 1) + '/' + d, s + '/' + (d + 1)], 4).map(F), cols: 2,
            expl: 'Même dénominateur : on ajoute les numérateurs et on garde le dénominateur. ' + a + ' + ' + b + ' = ' + s + ' : ' + s + '/' + d + (s > d ? ' (plus grand que 1).' : s === d ? ' = 1.' : '.') }; }
        if (t === 1) { var a2 = R.ent(2, 2 * d), b2 = R.ent(1, a2 - 1), r = a2 - b2;
          return { cle: 'fs' + a2 + '-' + b2 + '/' + d, q: 'Calcule : ' + fr(a2, d) + ' − ' + fr(b2, d) + ' = ?', dit: 'Combien font ' + a2 + ' sur ' + d + ' moins ' + b2 + ' sur ' + d + ' ?', rep: r + '/' + d, choix: R.qcm(r + '/' + d, [r + '/0', (a2 + b2) + '/' + d, (r + 1) + '/' + d, r + '/' + (d + 1)].filter(function (x) { return x.slice(-2) !== '/0'; }), 4).map(F), cols: 2,
            expl: 'Même dénominateur : on soustrait les numérateurs. ' + a2 + ' − ' + b2 + ' = ' + r + ' : ' + r + '/' + d + '.' }; }
        if (t === 2) { var n = R.ent(1, d - 1), c = d - n;
          return { cle: 'fu' + n + '/' + d, q: 'Calcule : 1 − ' + fr(n, d) + ' = ?', dit: 'Combien font un moins ' + n + ' sur ' + d + ' ?', rep: c + '/' + d, choix: R.qcm(c + '/' + d, [n + '/' + d, (c + 1) + '/' + d, '1/' + d, c + '/' + (d - 1)].filter(function (x) { var z = x.split('/'); return +z[0] > 0 && +z[1] > 1; }), 4).map(F), cols: 2,
            expl: '1 = ' + d + '/' + d + '. ' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + c + '/' + d + '.' + anFrac(c, d) }; }
        var q = R.ent(1, 3), m = R.ent(1, d - 1), num = q * d + m;
        return { cle: 'fe' + num + '/' + d, q: 'Écris ' + fr(num, d) + ' comme un nombre entier plus une fraction plus petite que 1.', dit: 'Écris ' + num + ' sur ' + d + ' comme un nombre entier plus une fraction plus petite que 1.', rep: q + '+' + m + '/' + d, choix: R.qcm(q + '+' + m + '/' + d, [(q + 1) + '+' + m + '/' + d, q + '+' + (m + 1) + '/' + d, m + '+' + q + '/' + d, (q > 1 ? q - 1 : q + 2) + '+' + m + '/' + d].filter(function (x) { var z = x.split(/[+/]/); return +z[1] < +z[2]; }), 4).map(function (x) { var z = x.split(/[+/]/); return { t: z[0] + ' + ' + fr(z[1], z[2]), v: x, dit: z[0] + ' plus ' + z[1] + ' sur ' + z[2] }; }), cols: 2,
          expl: d + '/' + d + ' = 1. Dans ' + num + '/' + d + ', il y a ' + q + ' fois ' + d + '/' + d + ' (' + q * d + '/' + d + ') et encore ' + m + '/' + d + ' : ' + num + '/' + d + ' = ' + q + ' + ' + m + '/' + d + '.' }; } }
  );
  /* ---------- Résoudre pas à pas (15/12/2026) : démarche proposée par une enseignante de GS-CP (typologie de Vergnaud),
     Matthieu : « applique ce qu'elle a proposé à partir du CP ». L'élève TRIE les nombres utiles de l'énoncé (il y a toujours une donnée inutile),
     dit CE QU'ON CHERCHE, choisit le SCHÉMA, puis CALCULE ; l'énoncé est lu à voix haute ; le bilan de fin montre l'étape qui bloque (moteur.js).
     Programme (cycle 2, BO 2024, annexe 4) : CP parties-tout et partage équitable (pas de comparaison avant le CE1, schémas en barres à partir du CE1) ;
     CE1-CE2 comparaison en une étape ; partage inégal = deux étapes (CE1 et plus). Cycle 3 : mêmes structures avec de grands nombres. ---------- */
  var PAP_TYPES = [['tout', 'Chercher le tout'], ['partie', 'Chercher une partie'], ['partage', 'Partage équitable'], ['inegal', 'Partage inégal'], ['comparaison', 'Comparaison']];
  var PAP_O1 = [['🔵', 'billes', 'f'], ['🍬', 'bonbons', 'm'], ['🖼️', 'images', 'f'], ['🌰', 'marrons', 'm'], ['🐚', 'coquillages', 'm']],
    PAP_O2 = [['🃏', 'cartes', 'f'], ['📿', 'perles', 'f'], ['⭐', 'autocollants', 'm'], ['🔵', 'billes', 'f'], ['🐚', 'coquillages', 'm']],
    PAP_O3 = [['✉️', 'timbres', 'm'], ['🃏', 'cartes', 'f'], ['🎮', 'points', 'm'], ['📿', 'perles', 'f']];
  /* lieux : [phrase du lieu, groupe 1, groupe 2, tous, « Tous les … » (ce qu'on cherche), fin de question] */
  var PAP_LIEUX = { p: [['Dans le car', 'filles', 'garçons', 'enfants', 'Tous les enfants du car', 'dans le car']],
    m: [['À la fête de l\'école', 'adultes', 'enfants', 'personnes', 'Toutes les personnes de la fête', 'à la fête']],
    g: [['Au stade', 'adultes', 'enfants', 'spectateurs', 'Tous les spectateurs du stade', 'au stade'], ['Au festival', 'adultes', 'enfants', 'visiteurs', 'Tous les visiteurs du festival', 'au festival']] };
  var PAP_NIV = {
    CP: { nt: 3, o: PAP_O1, l: 'p', tout: [2, 14], tot: [9, 30], part: [2, 6], k: [2, 5], age: [6, 7] },
    CE1: { nt: 5, o: PAP_O2, l: 'm', tout: [10, 60], tot: [30, 99], part: [3, 10], k: [2, 5], comp: [10, 60], d: [3, 25], s: [5, 35], age: [7, 8] },
    CE2: { nt: 5, o: PAP_O2, l: 'm', tout: [100, 600], tot: [200, 999], part: [4, 12], k: [2, 9], comp: [100, 500], d: [20, 200], s: [20, 300], age: [8, 9] },
    CM1: { nt: 5, o: PAP_O3, l: 'g', tout: [1000, 6000], tot: [2000, 9999], part: [12, 120], k: [3, 9], comp: [500, 5000], d: [100, 2000], s: [100, 3000], age: [9, 10] },
    CM2: { nt: 5, o: PAP_O3, l: 'g', tout: [2000, 40000], tot: [10000, 99999], part: [25, 500], k: [3, 9], comp: [2000, 30000], d: [300, 9000], s: [1000, 30000], age: [10, 11] }
  };
  /* schéma « le tout et ses deux parties » : étiquettes des deux parties et du tout (wa, wb : longueurs) */
  function PAP_pt(wa, wb, ea, eb, et) { return PB_schema([{ segs: [{ w: wa, t: ea }, { w: wb, t: eb, autre: 1 }] }], { w: wa + wb, t: et }); }
  /* schéma de comparaison : le petit (n1, longueur s, étiquette e1), le grand (n2) = s + l'écart (longueur d, étiquette ed), fin du grand (ef) */
  function PAP_cmp(n1, n2, s, d, e1, ed, ef) { return PB_schema([{ nom: n1, segs: [{ w: s, t: e1 }] }, { nom: n2, segs: [{ w: s, t: '' }, { w: Math.max(d, s / 4), t: ed, vide: 1 }], fin: ef }]); }
  function PAP(niv) {
    var C = PAP_NIV[niv];
    return function (R) {
      var types = R.opt('types', PAP_TYPES.slice(0, C.nt).map(function (x) { return x[0]; }));
      if (!Array.isArray(types)) types = [types];
      var type = R.un(types), o = R.un(C.o), on = o[1], P = R.tirer(CE_ENF, 2), p = P[0][0], q2 = P[1][0], N = R.nb, tok = [], ph, qu, ch, sc, rep, ex, exs, inut;
      var T = function (x, u, inutile) { tok.push({ t: N(x) + ' ' + u, v: 'n' + tok.length, inutile: inutile }); return N(x); };
      var Les = 'Les ' + on + ' ';
      var lieu = R.un(PAP_LIEUX[C.l]);
      if (type === 'tout') {
        var t = R.ent(0, 2), a = R.ent(C.tout[0], C.tout[1]), b = R.ent(C.tout[0], C.tout[1]);
        if (niv === 'CP') { while (a + b > 30 || a === b) { a = R.ent(2, 14); b = R.ent(2, 14); } }
        else if (a === b) b++;
        rep = a + b;
        if (t === 0) { ph = [p + ' a ' + T(a, on) + ' ' + on + '.', q2 + ' a ' + T(b, on) + ' ' + on + '.']; qu = 'Combien ' + de(on) + ' ont ' + p + ' et ' + q2 + ' ensemble ?'; ch = [Les + de(p) + ' et ' + de(q2) + ' ensemble', Les + de(p), Les + de(q2)]; }
        else if (t === 1) { ph = [lieu[0] + ', il y a ' + T(a, lieu[1]) + ' ' + lieu[1] + ' et ' + T(b, lieu[2]) + ' ' + lieu[2] + '.']; qu = 'Combien ' + de(lieu[3]) + ' y a-t-il ' + lieu[5] + ' ?'; ch = [lieu[4], 'Les ' + lieu[1], 'Les ' + lieu[2]]; }
        else { ph = [p + ' a ' + T(a, on) + ' ' + on + '.', 'Pour son anniversaire, on lui en donne ' + T(b, on) + '.']; qu = 'Combien ' + de(on) + ' ' + p + ' a-t-' + PB_il(P[0]) + ' maintenant ?'; ch = [Les + de(p) + ' maintenant', Les + de(p) + ' au début', Les + 'qu\'on lui donne']; }
        sc = [PAP_pt(a, b, N(a), N(b), '?'), PAP_pt(a, b, N(a), '?', N(b)), PAP_pt(a, b, '?', N(a), N(b))];
        exs = 'On connaît les deux parties : on cherche le tout, le point d\'interrogation va au-dessus, sur toute la barre.';
        ex = 'On cherche le tout : on ajoute les deux parties. ' + N(a) + ' + ' + N(b) + ' = ' + N(rep) + '.';
      } else if (type === 'partie') {
        var t2 = R.ent(0, 2), tot = R.ent(C.tot[0], C.tot[1]), a2 = R.ent(Math.max(2, Math.round(tot * 0.2)), Math.round(tot * 0.8));
        if (a2 * 2 === tot) a2++;
        rep = tot - a2;
        if (t2 === 0) { ph = [p + ' et ' + q2 + ' ont ' + T(tot, on) + ' ' + on + ' en tout.', p + ' en a ' + T(a2, on) + '.']; qu = 'Combien ' + de(on) + ' a ' + q2 + ' ?'; ch = [Les + de(q2), Les + de(p), Les + de(p) + ' et ' + de(q2) + ' ensemble']; }
        else if (t2 === 1) { ph = [lieu[0] + ', il y a ' + T(tot, lieu[3]) + ' ' + lieu[3] + ' : ' + T(a2, lieu[1]) + ' ' + lieu[1] + ' et des ' + lieu[2] + '.']; qu = 'Combien ' + de(lieu[2]) + ' y a-t-il ' + lieu[5] + ' ?'; ch = ['Les ' + lieu[2], 'Les ' + lieu[1], lieu[4]]; }
        else { ph = [p + ' a ' + T(tot, on) + ' ' + on + '.', PB_Il(P[0]) + ' en donne ' + T(a2, on) + ' à ' + q2 + '.']; qu = 'Combien ' + de(on) + ' lui reste-t-il ?'; ch = [Les + 'qui restent à ' + p, Les + de(p) + ' au début', Les + (o[2] === 'f' ? 'données' : 'donnés') + ' à ' + q2]; }
        sc = [PAP_pt(a2, rep, N(a2), '?', N(tot)), PAP_pt(a2, rep, N(a2), N(tot), '?'), PAP_pt(a2, rep, N(tot), '?', N(a2))];
        exs = 'On connaît le tout (' + N(tot) + ') et une partie (' + N(a2) + ') : le point d\'interrogation va sur l\'autre partie.';
        ex = 'On connaît le tout et une partie : on enlève. ' + N(tot) + ' − ' + N(a2) + ' = ' + N(rep) + '.';
      } else if (type === 'partage') {
        var k = R.ent(C.k[0], C.k[1]), m = R.ent(C.part[0], C.part[1]);
        if (niv === 'CP') while (k * m > 30) m--;
        var n = k * m, segs = function (l) { var s = []; for (var i = 0; i < k; i++) s.push({ w: 1, t: i && l !== '?' ? '' : l, autre: i % 2 }); return s; };
        rep = m;
        if (R.ent(0, 1)) { ph = [p + ' partage ' + T(n, on) + ' ' + on + ' entre ' + T(k, 'amis') + ' amis.', 'Chaque ami en reçoit le même nombre.']; qu = 'Combien ' + de(on) + ' reçoit chaque ami ?'; ch = [Les + 'de chaque ami', 'Le nombre d\'amis', Les + 'à partager']; }
        else { ph = ['On range ' + T(n, on) + ' ' + on + ' dans ' + T(k, 'boîtes') + ' boîtes.', 'Il y en a autant dans chaque boîte.']; qu = 'Combien ' + de(on) + ' y a-t-il dans chaque boîte ?'; ch = [Les + 'd\'une boîte', 'Le nombre de boîtes', Les + 'à ranger']; }
        sc = [PB_schema([{ segs: segs('?') }], { w: k, t: N(n) }), PB_schema([{ segs: segs(N(n)) }], { w: k, t: '?' }), PAP_pt(n, Math.max(k, n / 4), N(n), N(k), '?')];
        exs = 'On partage ' + N(n) + ' en ' + k + ' parts égales : la barre du tout (' + N(n) + ') est coupée en ' + k + ' parts, et on cherche une part.';
        ex = 'On partage ' + N(n) + ' en ' + k + ' parts égales : ' + (niv === 'CP' ? new Array(k + 1).join(m + ' + ').slice(0, -3) : k + ' × ' + N(m)) + ' = ' + N(n) + ', donc chaque part vaut ' + N(m) + '.';
      } else if (type === 'inegal') {
        var s = R.ent(C.s[0], C.s[1]), d = R.ent(C.d[0], Math.min(C.d[1], Math.max(C.d[0], s))), tt = 2 * s + d, gr = R.ent(0, 1), X = gr ? P[1] : P[0];
        rep = gr ? s + d : s;
        var tot2 = function (e) { return '<div class="petit">En tout : ' + e + '</div>'; };
        ph = [p + ' et ' + q2 + ' se partagent ' + T(tt, on) + ' ' + on + '.', q2 + ' en a ' + T(d, on) + ' de plus ' + PB_que(p) + '.']; qu = 'Combien ' + de(on) + ' a ' + X[0] + ' ?';
        ch = [Les + de(X[0]), Les + de(gr ? p : q2), Les + PB_que(q2) + ' a de plus'];
        sc = gr ? [PAP_cmp(p, q2, s, d, '', N(d), '?') + tot2(N(tt)), PAP_cmp(p, q2, s, d, '', N(tt), '?') + tot2(N(d)), PAP_pt(tt, Math.max(d, tt / 6), N(tt), N(d), '?')]
          : [PAP_cmp(p, q2, s, d, '?', N(d), '') + tot2(N(tt)), PAP_cmp(p, q2, s, d, '?', N(tt), '') + tot2(N(d)), PAP_pt(tt, Math.max(d, tt / 6), N(tt), N(d), '?')];
        exs = q2 + ' a la même part ' + PB_que(p) + ', plus ' + N(d) + ' (en pointillés). Les deux barres ensemble font ' + N(tt) + '.';
        ex = 'On enlève d\'abord les ' + N(d) + ' de plus : ' + N(tt) + ' − ' + N(d) + ' = ' + N(tt - d) + '. Il reste deux parts égales : la moitié de ' + N(tt - d) + ', c\'est ' + N(s) + '.' + (gr ? ' ' + q2 + ' en a ' + N(d) + ' de plus : ' + N(s) + ' + ' + N(d) + ' = ' + N(rep) + '.' : '');
      } else {
        var t3 = R.ent(0, 2), a3 = R.ent(C.comp[0], C.comp[1]), d3 = R.ent(C.d[0], Math.min(C.d[1], Math.round(a3 * 0.7)));
        if (d3 === a3) d3--;
        if (t3 === 0) { rep = a3 + d3; ph = [p + ' a ' + T(a3, on) + ' ' + on + '.', q2 + ' en a ' + T(d3, on) + ' de plus.']; qu = 'Combien ' + de(on) + ' a ' + q2 + ' ?'; ch = [Les + de(q2), Les + de(p), Les + de(p) + ' et ' + de(q2) + ' ensemble'];
          sc = [PAP_cmp(p, q2, a3, d3, N(a3), N(d3), '?'), PAP_cmp(q2, p, a3, d3, '?', N(d3), N(a3)), PAP_cmp(p, q2, a3, d3, N(a3), '?', N(d3))];
          ex = q2 + ' en a ' + N(d3) + ' de plus : on ajoute. ' + N(a3) + ' + ' + N(d3) + ' = ' + N(rep) + '.'; }
        else if (t3 === 1) { rep = a3 - d3; ph = [p + ' a ' + T(a3, on) + ' ' + on + '.', q2 + ' en a ' + T(d3, on) + ' de moins.']; qu = 'Combien ' + de(on) + ' a ' + q2 + ' ?'; ch = [Les + de(q2), Les + de(p), Les + de(p) + ' et ' + de(q2) + ' ensemble'];
          sc = [PAP_cmp(q2, p, rep, d3, '?', N(d3), N(a3)), PAP_cmp(p, q2, rep, d3, N(a3), N(d3), '?'), PAP_cmp(q2, p, rep, d3, '?', N(a3), N(d3))];
          ex = q2 + ' en a ' + N(d3) + ' de moins : on enlève. ' + N(a3) + ' − ' + N(d3) + ' = ' + N(rep) + '.'; }
        else { var b3 = a3 + d3; rep = d3; ph = [p + ' a ' + T(a3, on) + ' ' + on + '.', q2 + ' en a ' + T(b3, on) + '.']; qu = 'Combien ' + de(on) + ' ' + q2 + ' a-t-' + PB_il(P[1]) + ' de plus ' + PB_que(p) + ' ?'; ch = [Les + PB_que(q2) + ' a de plus', Les + de(q2), Les + de(p) + ' et ' + de(q2) + ' ensemble'];
          sc = [PAP_cmp(p, q2, a3, d3, N(a3), '?', N(b3)), PAP_pt(a3, b3, N(a3), N(b3), '?'), PAP_cmp(p, q2, a3, d3, N(a3), N(b3), '?')];
          ex = 'On cherche l\'écart : ' + N(b3) + ' − ' + N(a3) + ' = ' + N(rep) + '. Vérification : ' + N(a3) + ' + ' + N(rep) + ' = ' + N(b3) + '.'; }
        exs = 'Dans une comparaison, on dessine une barre par personne : la plus longue est celle qui en a le plus, et les pointillés montrent l\'écart.';
      }
      /* donnée inutile, juste avant la question (après les phrases : un « en » renvoie toujours au bon nom) */
      var u = R.ent(0, 2), aged = R.ent(C.age[0], C.age[1]);
      inut = u === 0 && ph.join(' ').indexOf(p) >= 0 ? p + ' a ' + T(aged, 'ans', 1) + ' ans.' : u === 1 ? 'La récréation dure ' + T(R.un([10, 15, 20]), 'minutes', 1) + ' minutes.' : 'Il est ' + T(R.ent(8, 11), 'heures', 1) + ' heures.';
      ph.push(inut);
      var enonce = ph.join(' ') + ' ' + qu;
      var cap = function (x) { return x.charAt(0).toUpperCase() + x.slice(1); }, chx = R.mel(ch.map(function (x, i) { return { t: esc(cap(x)), v: i ? 'l' + i : 'ok', dit: cap(x) }; }));
      var dch = chx.map(function (c) { return c.dit.charAt(0).toLowerCase() + c.dit.slice(1); });
      return { cle: 'pap' + type + enonce, type: type, enonce: esc(enonce), enonceDit: enonce,
        etapes: [
          { e: 'tri', nom: 'Trier', q: 'Touche les nombres qui servent à répondre.', multi: true, cols: tok.length > 3 ? 2 : tok.length,
            choix: R.mel(tok.map(function (x) { return { t: esc(x.t), v: x.v, expl: x.inutile ? '« ' + esc(x.t) + ' » ne sert pas à répondre à la question.' : undefined }; })),
            rep: tok.filter(function (x) { return !x.inutile; }).map(function (x) { return x.v; }) },
          { e: 'cherche', nom: 'Chercher', q: 'Qu\'est-ce qu\'on cherche\u00a0?', dit: 'Qu\'est-ce qu\'on cherche ? ' + dch.slice(0, -1).join(', ') + ', ou ' + dch[dch.length - 1] + ' ?', choix: chx, rep: 'ok', cols: 1, expl: 'Relis la question : « ' + esc(qu) + ' »' },
          { e: 'schema', nom: 'Schéma', q: 'Quel schéma correspond à l\'histoire\u00a0?', choix: R.mel(sc.map(function (x, i) { return { t: x, v: i ? 's' + i : 'ok', dit: i ? 'un autre schéma' : 'ce schéma' }; })), rep: 'ok', cols: 1, expl: exs }
        ],
        nomCalcul: 'Calcul', vis: sc[0], q: esc(qu).replace(/ \?$/, '\u00a0?'), dit: qu, rep: rep, saisie: 'nombre', expl: ex };
    };
  }
  A.push(
    { id: 'pb-pasapas-cp', niv: 'CP', emoji: '🧩', titre: 'Résoudre pas à pas', desc: 'Trier, chercher, schématiser, calculer', audio: true, n: 6, options: [{ id: 'types', titre: 'Quels problèmes ?', choix: PAP_TYPES.slice(0, 3) }], gen: PAP('CP') },
    { id: 'pb-pasapas-ce1', niv: 'CE1', emoji: '🧩', titre: 'Résoudre pas à pas', desc: 'Trier, chercher, schématiser, calculer', audio: true, n: 6, options: [{ id: 'types', titre: 'Quels problèmes ?', choix: PAP_TYPES }], gen: PAP('CE1') },
    { id: 'pb-pasapas-ce2', niv: 'CE2', emoji: '🧩', titre: 'Résoudre pas à pas', desc: 'Trier, chercher, schématiser, calculer', audio: true, n: 6, options: [{ id: 'types', titre: 'Quels problèmes ?', choix: PAP_TYPES }], gen: PAP('CE2') },
    { id: 'pb-pasapas-cm1', niv: 'CM1', emoji: '🧩', titre: 'Résoudre pas à pas', desc: 'Trier, chercher, schématiser, calculer', audio: true, n: 6, options: [{ id: 'types', titre: 'Quels problèmes ?', choix: PAP_TYPES }], gen: PAP('CM1') },
    { id: 'pb-pasapas-cm2', niv: 'CM2', emoji: '🧩', titre: 'Résoudre pas à pas', desc: 'Trier, chercher, schématiser, calculer', audio: true, n: 6, options: [{ id: 'types', titre: 'Quels problèmes ?', choix: PAP_TYPES }], gen: PAP('CM2') }
  );
  /* 22/12 : programme du CE2 (additionner des fractions, calcul mental). */
  A.push(
    { id: 'fractions-ajouter-ce2', niv: 'CE2', emoji: '➕', titre: 'Ajouter des fractions', desc: '1/4 + 2/4 = 3/4', audio: true,
      gen: function (R) { var d, a, b, da, op = R.ent(0, 1) ? '+' : '−';
        if (R.ent(0, 2)) { d = R.un([3, 4, 5, 6, 8, 10]); da = d; a = R.ent(1, d - 1); b = R.ent(1, d - 1); }
        else { var c = R.un([[2, 4], [2, 6], [2, 8], [2, 10], [3, 6], [4, 8], [5, 10], [3, 12], [4, 12]]); da = c[0]; d = c[1]; a = R.ent(1, da - 1); b = R.ent(1, d - 1); }
        var na = a * d / da; if (op === '+') { if (na + b > d) b = d - na; } else if (na - b < 1) { b = R.ent(1, na - 1 || 1); if (na - b < 1) op = '+'; }
        var n = op === '+' ? na + b : na - b, bon = n + '/' + d;
        var faux = [(n + 1) + '/' + d, (n - 1) + '/' + d, (op === '+' ? a + b : Math.abs(a - b)) + '/' + (da + d), n + '/' + (2 * d), (n + 2) + '/' + d].filter(function (x) { var p = x.split('/'); return +p[0] > 0 && p[0] * d !== n * p[1]; });
        var l = R.qcm(bon, faux, 4);
        return { cle: 'fa' + da + '-' + d + '-' + a + op + b, vis: '<span class="ph">' + fr(a, da) + ' ' + op + ' ' + fr(b, d) + ' = ?</span>', q: 'Calcule.', dit: 'Calcule : ' + ditFr(a, da) + (op === '+' ? ' plus ' : ' moins ') + ditFr(b, d) + '.', rep: bon,
          choix: l.map(function (x) { var p = x.split('/'); return { t: fr(p[0], p[1]), v: x, dit: ditFr(p[0], p[1]) }; }), cols: 2,
          expl: (da !== d ? fr(a, da) + ' = ' + fr(na, d) + '. ' : '') + 'Quand le nombre du bas est le même, on calcule seulement les nombres du haut : ' + fr(na, d) + ' ' + op + ' ' + fr(b, d) + ' = ' + fr(n, d) + '.' }; } },
    { id: 'calcul-malin-ce2', niv: 'CE2', emoji: '🧠', titre: 'Calcul malin', desc: '+ 38, c\'est + 40 puis − 2',
      gen: function (R) { var k = R.ent(0, 2), a, b, r, q, e;
        if (k === 0) { a = R.ent(12, 89) * R.un([1, 1, 10]); b = R.un([19, 29, 38, 39, 48, 49]); var h = Math.ceil(b / 10) * 10, plus = R.ent(0, 1) || a <= h; r = plus ? a + b : a - b; q = a + (plus ? ' + ' : ' − ') + b; e = (plus ? 'On ajoute ' : 'On enlève ') + h + ', puis on ' + (plus ? 'enlève ' : 'rajoute ') + (h - b) + ' : ' + q + ' = ' + r + '.'; }
        else if (k === 1) { a = R.ent(12, 45); b = R.un([4, 8]); r = a * b; q = a + ' × ' + b; e = b === 4 ? 'Fois 4, c\'est le double du double : ' + a + ' → ' + 2 * a + ' → ' + r + '.' : 'Fois 8, c\'est doubler trois fois : ' + a + ' → ' + 2 * a + ' → ' + 4 * a + ' → ' + r + '.'; }
        else { a = R.ent(3, 9); b = R.un([20, 30, 40, 50, 60]); r = a * b; q = a + ' × ' + b; e = a + ' × ' + b / 10 + ' = ' + a * b / 10 + ', puis fois 10 : ' + r + '.'; }
        var l = R.qcm(String(r), [r + 10, r - 10, r + 2, r - 2, r + 4].filter(function (x) { return x > 0; }).map(String), 4);
        return { cle: 'cm' + q, vis: '<span class="ph">' + q + ' = ?</span>', q: 'Calcule de tête.', rep: String(r), choix: l.map(function (x) { return { t: x, v: x }; }), cols: 2, expl: e }; } }
  );
  /* 22/12 : programme du CM2 (diviser un décimal par un entier à un chiffre, suites et motifs). */
  A.push(
    { id: 'diviser-decimal-cm2', niv: 'CM2', emoji: '➗', titre: 'Diviser un décimal', desc: '7,5 ÷ 3 = 2,5',
      gen: function (R) { var d = R.ent(2, 9), q = R.ent(11, 99); if (q % 10 === 0) q++; var v = function (n) { return (n / 10).toFixed(1).replace('.', ',').replace(/,0$/, ''); };
        var D = v(q * d), bon = v(q), l = R.qcm(bon, [v(q + 1), v(q - 1), v(q + 10), v(q * 10), v(q + 2)], 4);
        return { cle: 'dv' + q + '-' + d, vis: '<span class="ph">' + D + ' ÷ ' + d + ' = ?</span>', q: 'Calcule.', rep: bon, choix: l.map(function (x) { return { t: x, v: x }; }), cols: 2, expl: 'On vérifie en multipliant : ' + bon + ' × ' + d + ' = ' + D + '.' }; } },
    { id: 'suites-cm2', niv: 'CM2', emoji: '🔁', titre: 'Continuer la suite', desc: 'Trouver la règle',
      gen: function (R) { var k = R.ent(0, 2), s = [], a = R.ent(2, 20), p = R.ent(3, 12), i, regle;
        if (k === 0) { for (i = 0; i < 5; i++) s.push(a + i * p); regle = 'on ajoute ' + p + ' à chaque fois'; }
        else if (k === 1) { a = R.ent(2, 9); p = R.un([2, 3]); for (i = 0; i < 5; i++) s.push(a * Math.pow(p, i)); regle = 'on multiplie par ' + p + ' à chaque fois'; }
        else { p = R.ent(1, 4); s = [a]; for (i = 1; i < 5; i++) s.push(s[i - 1] + p * i); regle = 'on ajoute ' + [1, 2, 3, 4].map(function (n) { return p * n; }).join(', puis ') + ' : l\'écart grandit de ' + p; }
        var bon = s[4], ec = s[3] - s[2], l = R.qcm(String(bon), [bon + 1, bon - 1, s[3] + ec, bon + p, bon + 10, bon - 2].filter(function (x) { return x !== bon && x > 0; }).map(String), 4);
        return { cle: 'su' + k + '-' + a + '-' + p, vis: '<span class="ph">' + s.slice(0, 4).join(' · ') + ' · ?</span>', q: 'Quel nombre vient ensuite ?', rep: String(bon), choix: l.map(function (x) { return { t: x, v: x }; }), cols: 2, expl: 'La règle : ' + regle + '. Après ' + s[3] + ' vient ' + bon + '.' }; } }
  );
  /* question d'exemple de l'accueil, à la première visite (moteur.js) : une par classe, avec l'explication qui aide à comprendre */
  var EXEMPLES = {
    CP: { q: 'Léo a 8 billes. Il en perd 3. Combien de billes lui reste-t-il ?', choix: ['11', '5', '4', '6'], rep: '5', expl: 'Il en perd : il en a donc moins qu\'avant. On enlève : 8 − 3 = 5.' },
    CE1: { q: 'Mia a 12 images. Tom en a 5 de plus que Mia. Combien d\'images a Tom ?', choix: ['7', '15', '17', '5'], rep: '17', expl: 'Tom en a plus que Mia. On ajoute : 12 + 5 = 17.' },
    CE2: { q: '24 élèves forment des équipes de 6. Combien d\'équipes en tout ?', choix: ['18', '4', '30', '6'], rep: '4', expl: 'On cherche combien de fois il y a 6 dans 24. 4 × 6 = 24, donc 4 équipes.' },
    CM1: { q: 'Quel est le plus grand de ces nombres ?', choix: ['3,45', '3,09', '3,7', '3,5'], rep: '3,7', dit: 'Quel est le plus grand de ces nombres ? 3,45 ; 3,09 ; 3,7 ; ou 3,5 ?', expl: 'On compare d\'abord les dixièmes : 7 est le plus grand. Avoir plus de chiffres après la virgule ne rend pas un nombre plus grand.' },
    CM2: { q: 'Un jeu coûte 40 €. Son prix baisse de 25 %. Combien coûte-t-il maintenant ?', choix: ['15 €', '10 €', '30 €', '35 €'], rep: '30 €', expl: '25 %, c\'est un quart : 40 ÷ 4 = 10. Le prix baisse de 10 €, le jeu coûte donc 30 €.' },
    '6E': { q: '3 cahiers coûtent 4,50 €. Combien coûtent 5 cahiers ?', choix: ['6,50 €', '7,50 €', '9 €', '22,50 €'], rep: '7,50 €', expl: 'Un cahier coûte 4,50 ÷ 3 = 1,50 €. Cinq cahiers coûtent 5 × 1,50 = 7,50 €.' }
  };
  window.MATIERE = { id: 'maths', niveaux: ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6E'], ateliers: A, exemples: EXEMPLES };
})();
