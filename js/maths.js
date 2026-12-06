/* Maths en jeu : les ateliers du CP au CM2 (programme de l'école primaire).
   Chaque atelier fabrique ses questions au hasard (gen). 3 parties gratuites par appareil (moteur.js).
   Les dessins (dizaines, fractions, horloge, pièces, droite graduée) sont en SVG, faits ici. */
(function () {
  'use strict';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var nb = function (x) { return String(x).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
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
  var OBJ_SOLIDES = [['🎲', 'un dé', 'le cube'], ['🧊', 'un glaçon', 'le cube'], ['📦', 'un carton', 'le pavé'], ['🧱', 'une brique', 'le pavé'], ['⚽', 'un ballon', 'la boule'], ['🌍', 'la Terre', 'la boule'], ['🥫', 'une boîte de conserve', 'le cylindre'], ['🕯️', 'une bougie', 'le cylindre'], ['🍦', 'un cornet de glace', 'le cône'], ['🚧', 'un plot de chantier', 'le cône'], ['🔺', 'une pyramide d\'Égypte', 'la pyramide'], ['⛺', 'une tente', 'la pyramide']];
  /* [combien de…, quel solide, réponse, image, explication] (cube, pavé : faces, arêtes, sommets au programme du CE1) */
  var COMPTE_SOLIDES = [['de faces', 'le cube', 6, '🎲', 'Le cube a 6 faces carrées.'], ['d\'arêtes', 'le cube', 12, '🎲', 'Le cube a 12 arêtes : 4 en haut, 4 en bas, 4 debout.'], ['de sommets', 'le cube', 8, '🎲', 'Le cube a 8 sommets : 4 en haut, 4 en bas.'], ['de faces', 'le pavé', 6, '📦', 'Le pavé a 6 faces rectangulaires.'], ['d\'arêtes', 'le pavé', 12, '📦', 'Le pavé a 12 arêtes, comme le cube.'], ['de sommets', 'le pavé', 8, '📦', 'Le pavé a 8 sommets, comme le cube.'], ['de faces plates', 'le cylindre', 2, '🥫', 'Le cylindre a 2 faces plates en forme de disque.'], ['de faces plates', 'la boule', 0, '⚽', 'La boule n\'a aucune face plate.']];
  var SOLIDES = [['le cube', '🎲', 'J\'ai 6 faces carrées, toutes pareilles.'], ['le pavé', '📦', 'J\'ai 6 faces rectangulaires, comme une boîte à chaussures.'], ['la boule', '⚽', 'Je suis toute ronde : je n\'ai ni face plate, ni arête.'], ['le cylindre', '🥫', 'J\'ai 2 faces plates en forme de disque et je peux rouler.'], ['le cône', '🍦', 'J\'ai une face plate en disque et une pointe.'], ['la pyramide', '🔺', 'Ma base est un polygone et mes autres faces sont des triangles qui se rejoignent en un sommet.']];
  var OBJ = [['🍎', 'pommes'], ['⭐', 'étoiles'], ['🐟', 'poissons'], ['🚗', 'voitures'], ['🎈', 'ballons'], ['🐞', 'coccinelles'], ['🍓', 'fraises'], ['🦆', 'canards']];
  function grille(e, n) { var s = ''; for (var i = 0; i < n; i++) s += (i && i % 5 === 0 ? '<span style="width:100%"></span>' : '') + '<span>' + e + '</span>'; return '<div class="em-grille">' + s + '</div>'; }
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

  var A = [
    /* ===================== CP ===================== */
    { id: 'noel', niv: 'CP', emoji: '🎄', titre: 'Calculs de Noël', desc: 'Cadeaux, boules et chaussettes', audio: true, gen: noel('CP') },
    { id: 'compter', niv: 'CP', emoji: '🍎', titre: 'Compter', desc: 'Combien d\'objets ?', audio: true,
      gen: function (R) { var o = R.un(OBJ), n = R.ent(3, 20); return { cle: 'c' + n + o[0], vis: grille(o[0], n), q: 'Combien y a-t-il ' + de(o[1]) + ' ?', rep: n, choix: ch(R.qcm(n, R.mel([n - 1, n + 1, n - 2, n + 2, n + 5].filter(function (x) { return x > 0; })), 4)) }; } },
    { id: 'entendre', niv: 'CP', emoji: '👂', titre: 'Les nombres jusqu\'à 100', desc: 'J\'entends un nombre, je le trouve', audio: true,
      gen: function (R) { var n = R.ent(11, 99); return { cle: 'e' + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Touche le nombre que tu entends.', dit: R.lettres(n), rep: n, choix: ch(R.qcm(n, [permute(n), n + 10 < 100 ? n + 10 : n - 10, n % 10 ? n - 1 : n + 1, n + 2], 4)) }; } },
    { id: 'dizaines', niv: 'CP', emoji: '🧱', titre: 'Dizaines et unités', desc: 'Les barres de 10 et les cubes', audio: true,
      gen: function (R) { var n = R.ent(12, 69); return { cle: 'd' + n, vis: dizaines(n), q: 'Quel nombre est dessiné ?', dit: 'Une barre, c\'est une dizaine. Un cube, c\'est une unité. Quel nombre est dessiné ?', rep: n, choix: ch(R.qcm(n, [permute(n), n + 10, n - 1, n + 1], 4)), expl: pl(Math.floor(n / 10), 'dizaine') + ' et ' + pl(n % 10, 'unité') + ' font ' + n + '.' }; } },
    { id: 'complements', niv: 'CP', emoji: '🔟', titre: 'Faire 10', desc: 'Combien pour aller à 10 ?', audio: true,
      gen: function (R) { var a = R.ent(1, 9), f = R.ent(0, 2);
        if (f === 1) return { cle: 'k1' + a, vis: grille('🔵', a) + '<div class="petit">? + ' + a + ' = 10</div>', q: '? + ' + a + ' = 10', dit: 'Combien plus ' + a + ' égale dix ?', rep: 10 - a, saisie: 'nombre', expl: (10 - a) + ' + ' + a + ' = 10' };
        if (f === 2 && a > 1) { var o = R.un([['🍓', 'fraises'], ['🌰', 'marrons'], ['⭐', 'étoiles'], ['🐚', 'coquillages'], ['🍬', 'bonbons']]); return { cle: 'k2' + a + o[1], vis: grille(o[0], a), q: 'J\'ai ' + a + ' ' + o[1] + '. Combien m\'en manque-t-il pour en avoir 10 ?', rep: 10 - a, saisie: 'nombre', expl: a + ' + ' + (10 - a) + ' = 10 : il en manque ' + (10 - a) + '.' }; }
        return { cle: 'k' + a, vis: grille('🔵', a) + '<div class="petit">+ ? = 10</div>', q: a + ' + ? = 10', dit: a + ' plus combien égale dix ?', rep: 10 - a, saisie: 'nombre', expl: a + ' + ' + (10 - a) + ' = 10' }; } },
    { id: 'problemes', niv: 'CP', emoji: '🧺', titre: 'Petits problèmes', desc: 'Il en reste combien ? Combien en tout ?', audio: true,
      gen: function (R) {
        var noms = ['Léa', 'Tom', 'Inès', 'Hugo', 'Jade', 'Noé'], o = R.un([['🍬', 'bonbons'], ['🍎', 'pommes'], ['🎈', 'ballons'], ['🐟', 'poissons'], ['⭐', 'étoiles']]), n = R.un(noms), e = o[0], mot = o[1], t = R.ent(0, 3), a, b, q, rep, ex;
        if (t === 0) { a = R.ent(2, 10); b = R.ent(1, 9); q = n + ' a ' + a + ' ' + mot + '. On lui en donne ' + b + '. Combien en a-t-' + (n === 'Léa' || n === 'Inès' || n === 'Jade' ? 'elle' : 'il') + ' maintenant ?'; rep = a + b; ex = a + ' + ' + b + ' = ' + rep; }
        else if (t === 1) { a = R.ent(4, 15); b = R.ent(1, a - 1); q = n + ' a ' + a + ' ' + mot + '. ' + (n === 'Léa' || n === 'Inès' || n === 'Jade' ? 'Elle' : 'Il') + ' en donne ' + b + '. Combien lui en reste-t-il ?'; rep = a - b; ex = a + ' − ' + b + ' = ' + rep; }
        else if (t === 2) { a = R.ent(2, 9); b = R.ent(2, 9); q = 'Il y a ' + a + ' ' + mot + ' dans une boîte et ' + b + ' dans une autre. Combien y en a-t-il en tout ?'; rep = a + b; ex = a + ' + ' + b + ' = ' + rep; }
        else { b = R.ent(2, 9); rep = R.ent(1, 9); a = b + rep; q = n + ' veut ' + a + ' ' + mot + '. ' + (n === 'Léa' || n === 'Inès' || n === 'Jade' ? 'Elle' : 'Il') + ' en a déjà ' + b + '. Combien lui en manque-t-il ?'; ex = b + ' + ' + rep + ' = ' + a; }
        return { cle: 'pb' + t + n + a + '-' + b, vis: grille(e, Math.min(a, 20)), q: q, rep: rep, saisie: 'nombre', expl: ex };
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
      gen: function (R) { var a = R.ent(5, 99), b = R.un([permute(a), a + R.ent(1, 9), a - R.ent(1, 9)]); if (b === a || b < 0 || b > 100) b = a + 3; var g = R.ent(0, 1); return { cle: 'g' + Math.min(a, b) + '-' + Math.max(a, b) + g, q: g ? 'Touche le nombre le plus <b>grand</b>.' : 'Touche le nombre le plus <b>petit</b>.', rep: g ? Math.max(a, b) : Math.min(a, b), choix: ch(R.mel([a, b])), cols: 2 }; } },
    { id: 'doubles', niv: 'CP', emoji: '👯', titre: 'Doubles et moitiés', desc: '2 fois plus, 2 fois moins', audio: true,
      gen: function (R) { var n = R.ent(1, 10); return R.ent(0, 1) ? { cle: 'db' + n, vis: grille('🟣', n) + grille('🟣', n), q: 'Quel est le double de ' + n + ' ?', rep: 2 * n, saisie: 'nombre', expl: n + ' + ' + n + ' = ' + 2 * n } : { cle: 'mo' + n, vis: grille('🟢', 2 * n), q: 'Quelle est la moitié de ' + 2 * n + ' ?', rep: n, saisie: 'nombre', expl: n + ' + ' + n + ' = ' + 2 * n + ', donc la moitié de ' + 2 * n + ' est ' + n + '.' }; } },
    { id: 'motifs', niv: 'CP', emoji: '🔁', titre: 'Les suites de motifs', desc: 'Qui vient après ? Le 3e, le 5e…', audio: true,
      gen: function (R) { var set = R.mel(R.un(MOTIFS));
        if (R.ent(0, 2) === 0) { var l = R.tirer(MOTIFS[0].concat(MOTIFS[1]), R.ent(5, 6)), k = R.ent(1, l.length);
          return { cle: 'or' + l.join('') + k, vis: '<div style="font-size:34px">👉 ' + l.join(' ') + '</div>', q: 'Touche le ' + (k === 1 ? '1<sup>er</sup>' : k + '<sup>e</sup>') + ' en partant de la gauche.', dit: 'Touche le ' + ORDS[k - 1] + ', en partant de la gauche.', rep: l[k - 1], choix: R.mel(l.slice()).map(function (e) { return { t: '<span style="font-size:32px">' + e + '</span>', v: e }; }), cols: 3, expl: 'On compte à partir de la gauche : 1<sup>er</sup>, 2<sup>e</sup>, 3<sup>e</sup>… Le ' + (k === 1 ? '1<sup>er</sup>' : k + '<sup>e</sup>') + ' est ' + l[k - 1] + '.' }; }
        var sch = R.un(['AB', 'ABC', 'AAB', 'ABB', 'ABC']), m = sch.split('').map(function (c) { return set[c.charCodeAt(0) - 65]; }), L = R.ent(5, 8), s = [];
        for (var i = 0; i < L; i++) s.push(m[i % m.length]);
        var rep = m[L % m.length];
        return { cle: 'mo' + s.join(''), vis: '<div style="font-size:32px">' + s.join(' ') + ' ❓</div>', q: 'Qu\'est-ce qui vient après ?', dit: 'Regarde bien la suite. Qu\'est-ce qui vient après ?', rep: rep, choix: R.qcm(rep, set, 3).map(function (e) { return { t: '<span style="font-size:32px">' + e + '</span>', v: e }; }), cols: 3, expl: 'Le motif ' + m.join(' ') + ' se répète : après vient ' + rep + '.' }; } },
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
        return { cle: 'dp' + sx + sy + code, vis: quadrillage(sx, sy, pos) + '<div style="font-size:34px;font-weight:700;letter-spacing:6px">' + code + '</div>', q: 'Le robot avance d\'une case pour chaque flèche. Où arrive-t-il ?', dit: 'Le robot avance d\'une case pour chaque flèche. Sur quoi arrive-t-il ?', rep: obj[0], choix: R.mel(pos.map(function (p) { return p[2]; })).map(function (e) { return { t: '<span style="font-size:34px">' + e + '</span>', v: e }; }), expl: ch.map(function (d) { return 'une case ' + d[3]; }).join(', puis ') + ' : le robot arrive sur ' + obj[0] + '.' }; } },
    { id: 'longueurs-cp', niv: 'CP', emoji: '🎀', titre: 'Le plus long', desc: 'Comparer des longueurs', audio: true,
      gen: function (R) { var c = R.tirer(RUBANS, 3), L = [], g = R.ent(0, 1), aligne = R.ent(0, 2) === 0;
        while (L.length < 3) { var v = R.ent(70, 290); if (L.every(function (w) { return Math.abs(w - v) >= 28; })) L.push(v); }
        var s = '', x0 = [];
        for (var i = 0; i < 3; i++) { var x = aligne ? 8 : R.ent(8, 318 - L[i]); x0.push(x); s += '<rect x="' + x + '" y="' + (10 + i * 42) + '" width="' + L[i] + '" height="20" rx="6" fill="' + c[i][0] + '"/>'; }
        var k = L.indexOf(g ? Math.max.apply(null, L) : Math.min.apply(null, L));
        return { cle: 'lg' + L.join('-') + g, vis: svg(326, 136, s), q: 'Touche le ruban le plus <b>' + (g ? 'long' : 'court') + '</b>.', dit: 'Touche le ruban le plus ' + (g ? 'long' : 'court') + '.', rep: c[k][1], choix: c.map(function (x) { return { t: '<span style="display:inline-block;width:30px;height:14px;border-radius:4px;background:' + x[0] + '"></span> ' + x[1], v: x[1] }; }), cols: 1, expl: 'Le ruban ' + c[k][1] + ' est le plus ' + (g ? 'long' : 'court') + '. Pour comparer, on regarde où chaque ruban commence ET où il finit.' }; } },

    { id: 'monnaie', niv: 'CP', emoji: '💶', titre: 'La monnaie', desc: 'Pièces et billets en euros', audio: true,
      gen: function (R) { var l = [], t = 0, k = R.ent(2, 4); for (var i = 0; i < k; i++) { var v = R.un([1, 1, 2, 2, 5, 10]); l.push(v); t += v; } l.sort(function (a, b) { return b - a; }); return { cle: 'm' + l.join(','), vis: argent(l), q: 'Combien d\'euros en tout ?', rep: t, saisie: 'nombre', expl: l.join(' + ') + ' = ' + t + ' €' }; } },
    { id: 'heure-cp', niv: 'CP', emoji: '🕒', titre: 'Lire l\'heure', desc: 'Les heures pile et la demie', audio: true,
      gen: function (R) { var h = R.ent(1, 12), m = R.un([0, 0, 30]); var t = function (h, m) { return h + ' h' + (m ? ' ' + m : ''); }; return { cle: 'h' + h + ':' + m, vis: horloge(h, m), q: 'Quelle heure est-il ?', dit: 'Quelle heure est-il ? La petite aiguille montre les heures.', rep: t(h, m), choix: R.qcm(t(h, m), [t(h, m ? 0 : 30), t(h % 12 + 1, m), t(m / 5 || 12, h === 12 ? 0 : h * 5 > 55 ? 0 : h * 5)], 4).map(function (x) { return { t: x, v: x, dit: x.replace(' h', ' heures') }; }), expl: 'La petite aiguille (rouge) montre ' + h + ', la grande (bleue) montre ' + (m ? 'le 6 : et demie.' : 'le 12 : pile.') }; } },

    /* ===================== CE1 ===================== */
    { id: 'noel-ce1', niv: 'CE1', emoji: '🦌', titre: 'Calculs de Noël', desc: 'Rennes, calendrier de l\'Avent, sablés', audio: true, gen: noel('CE1') },
    { id: 'nombres-1000', niv: 'CE1', emoji: '💯', titre: 'Les nombres jusqu\'à 1 000', desc: 'J\'entends un nombre, je le trouve', audio: true,
      gen: function (R) { var n = R.ent(101, 999); if (R.ent(0, 2) === 0) n = Math.floor(n / 10) * 10 + R.un([0, 1, 7]); var s = String(n), inv = +(s[0] + s[2] + s[1]);
        return { cle: 'n1k' + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Touche le nombre que tu entends.', dit: R.lettres(n), rep: n, choix: ch(R.qcm(n, [inv !== n ? inv : n + 100, n + 100 < 1000 ? n + 100 : n - 100, n + 10 < 1000 ? n + 10 : n - 10, n - 1], 4)), expl: nb(n) + ' : ' + R.lettres(n) + '.' }; } },
    { id: 'centaines', niv: 'CE1', emoji: '🧱', titre: 'Centaines, dizaines, unités', desc: 'Que vaut chaque chiffre ?', audio: true,
      gen: function (R) { var c = R.ent(1, 9), d = R.ent(0, 9), u = R.ent(0, 9), n = c * 100 + d * 10 + u, k = R.ent(0, 2), mot = ['centaines', 'dizaines', 'unités'][k], rep = [c, d, u][k];
        if (R.ent(0, 1)) return { cle: 'cdu' + n + k, vis: '<b style="font-size:44px">' + n + '</b>', q: 'Quel est le chiffre des <b>' + mot + '</b> ?', rep: rep, choix: ch(R.qcm(rep, [c, d, u, (rep + 1) % 10], 4)), cols: 2, expl: n + ' = ' + pl(c, 'centaine') + ', ' + pl(d, 'dizaine') + ' et ' + pl(u, 'unité') + '.' };
        return { cle: 'cdu2' + n, q: '<b>' + pl(c, 'centaine') + ', ' + pl(d, 'dizaine') + ' et ' + pl(u, 'unité') + '</b>, c\'est…', rep: n, choix: ch(R.qcm(n, [u * 100 + d * 10 + c, c * 100 + u * 10 + d, c * 10 + d + u * 100, n + 100 < 1000 ? n + 100 : n - 100], 4)), cols: 2, expl: c + ' × 100 + ' + d + ' × 10 + ' + u + ' = ' + n + '.' }; } },
    { id: 'suites', niv: 'CE1', emoji: '🪜', titre: 'Les suites de nombres', desc: 'De 2 en 2, de 5 en 5, de 10 en 10…', audio: true,
      gen: function (R) { var pas = R.un([2, 5, 10, 100, 3]), a = pas === 100 ? R.ent(1, 5) * 100 + R.un([0, 20, 50]) : R.ent(1, 60), sens = pas === 3 ? 1 : R.un([1, 1, -1]); if (sens < 0) a += 4 * pas;
        var l = [0, 1, 2, 3].map(function (i) { return a + sens * i * pas; }), rep = a + sens * 4 * pas;
        return { cle: 'su' + a + pas + sens, vis: l.join(' · ') + ' · ?', q: 'Quel nombre vient ensuite ?', rep: rep, saisie: 'nombre', expl: 'On ' + (sens > 0 ? 'ajoute ' : 'enlève ') + pas + ' à chaque fois : ' + l[3] + (sens > 0 ? ' + ' : ' − ') + pas + ' = ' + rep + '.' }; } },
    { id: 'partages', niv: 'CE1', emoji: '🍪', titre: 'Partager', desc: 'Des parts égales pour chacun', audio: true,
      gen: function (R) { var k = R.ent(2, 5), p = R.ent(2, 5), n = k * p, o = R.un(OBJ);
        return { cle: 'pa' + n + '/' + k + o[0], vis: grille(o[0], n), q: 'On partage ces ' + n + ' ' + o[1] + ' entre <b>' + k + ' enfants</b>, chacun autant. Combien chacun en reçoit-il ?', rep: p, saisie: 'nombre', expl: 'On distribue un par un : chaque enfant reçoit ' + p + ' ' + o[1] + ', car ' + k + ' fois ' + p + ' font ' + n + '.' }; } },
    { id: 'monnaie-ce1', niv: 'CE1', emoji: '💶', titre: 'Payer et rendre la monnaie', desc: 'Les euros et les billets', audio: true,
      gen: function (R) { var prix = R.ent(3, 18), b = prix < 10 ? R.un([10, 20]) : 20, o = R.un([['un livre', '📕'], ['un ballon', '⚽'], ['une peluche', '🧸'], ['un jeu', '🎲'], ['une boîte de feutres', '🖍️']]);
        if (R.ent(0, 1)) return { cle: 'mr' + prix + '/' + b + o[1], vis: '<span style="font-size:48px">' + o[1] + '</span><div class="petit">' + prix + ' €</div>', q: 'Tu paies ' + o[0] + ' à ' + prix + ' € avec un billet de ' + b + ' €. Combien te rend-on ?', rep: b - prix, saisie: 'nombre', expl: 'On compte de ' + prix + ' jusqu\'à ' + b + ' : ' + prix + ' + ' + (b - prix) + ' = ' + b + '. On te rend ' + (b - prix) + ' €.' };
        var l = [], t = 0; for (var i = R.ent(3, 5); i > 0; i--) { var v = R.un([1, 2, 5, 10, 20]); l.push(v); t += v; } l.sort(function (a, b) { return b - a; });
        return { cle: 'mt' + l.join(','), vis: argent(l), q: 'Combien d\'euros en tout ?', rep: t, saisie: 'nombre', expl: l.join(' + ') + ' = ' + t + ' €' }; } },
    { id: 'heure-ce1', niv: 'CE1', emoji: '🕓', titre: 'Lire l\'heure (quarts)', desc: 'Et quart, et demie, moins le quart', audio: true,
      gen: function (R) { var h = R.ent(1, 12), m = R.un([0, 15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55]); var t = function (h, m) { return h + ' h ' + (m < 10 ? '0' : '') + m; };
        return { cle: 'h1' + h + ':' + m, vis: horloge(h, m), q: 'Quelle heure est-il ?', dit: 'Quelle heure est-il ?', rep: t(h, m), choix: R.qcm(t(h, m), [t(h % 12 + 1, m), t(h, (m + 30) % 60), t(m / 5 || 12, h * 5 % 60), t(h, (m + 5) % 60)], 4).map(function (x) { return { t: x, v: x, dit: x.replace(' h ', ' heures ') }; }), expl: 'La grande aiguille sur le ' + (m / 5 || 12) + ' : ' + (m ? m + ' minutes (5 minutes par chiffre).' : 'c\'est l\'heure pile.') }; } },
    { id: 'longueurs', niv: 'CE1', emoji: '📏', titre: 'Mesurer des longueurs', desc: 'cm, m ou km ?', audio: true,
      gen: function (R) { var L = [['un crayon', 'cm', '15'], ['la longueur de ta classe', 'm', '8'], ['la distance entre deux villes', 'km', '30'], ['une gomme', 'cm', '4'], ['la hauteur d\'une porte', 'm', '2'], ['un trajet en voiture', 'km', '100'], ['un livre', 'cm', '25'], ['une piscine', 'm', '25'], ['un marathon', 'km', '42'], ['un ongle', 'cm', '1'], ['une feuille de cahier', 'cm', '30'], ['la hauteur d\'un arbre', 'm', '15'], ['le tour de la Terre', 'km', '40 000'], ['une fourchette', 'cm', '20'], ['un terrain de football', 'm', '100'], ['le trajet de Paris à Lyon', 'km', '470'], ['une brosse à dents', 'cm', '18'], ['la longueur d\'un bus', 'm', '12'], ['la hauteur d\'une montagne', 'm', '3 000'], ['une petite cuillère', 'cm', '13'], ['la course du Tour de France en une journée', 'km', '180'], ['ta main', 'cm', '12']], x = R.un(L);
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
        return { cle: 'pq' + n + '/' + t + quoi, vis: grille(o[0], n), q: 'On range ces ' + n + ' ' + o[1] + ' par paquets de <b>' + t + '</b>. ' + (quoi ? 'Combien en <b>reste</b>-t-il ?' : 'Combien de paquets <b>complets</b> ?'), rep: quoi ? r : k, saisie: 'nombre', expl: k + ' paquets de ' + t + ' font ' + t * k + (r ? ', et il en reste ' + r + '.' : ', il n\'en reste aucun.') }; } },
    { id: 'mesures-ce2', niv: 'CE2', emoji: '⚖️', titre: 'Masses et contenances', desc: 'g ou kg ? L ou cL ?', audio: true,
      gen: function (R) { var L = [['une pomme', 'g', '150 g'], ['un sac de pommes de terre', 'kg', '5 kg'], ['une plume', 'g', '1 g'], ['un enfant de 8 ans', 'kg', '25 kg'], ['une gomme', 'g', '20 g'], ['une voiture', 'kg', '1 200 kg (ou 1,2 t)'], ['une bouteille d\'eau', 'L', '1 L'], ['une cuillère de sirop', 'cL', '1 cL'], ['une baignoire', 'L', '150 L'], ['un verre', 'cL', '20 cL'], ['un seau', 'L', '10 L'], ['une canette', 'cL', '33 cL']], x = R.un(L), masse = /g$/.test(x[1]);
        if (R.ent(0, 3) === 0) { var a = R.ent(2, 9), kg = R.ent(0, 1); return { cle: 'cv' + a + kg, vis: a + (kg ? ' kg = ? g' : ' L = ? cL'), q: 'Combien de ' + (kg ? 'grammes' : 'centilitres') + ' ?', rep: a * (kg ? 1000 : 100), saisie: 'nombre', expl: kg ? '1 kg = 1 000 g' : '1 L = 100 cL' }; }
        return { cle: 'ms' + x[0], q: 'Pour <b>' + x[0] + '</b>, quelle unité choisis-tu ?', rep: x[1], choix: (masse ? ['g', 'kg'] : ['cL', 'L']).map(function (u) { return { t: u, v: u, dit: { g: 'gramme', kg: 'kilogramme', cL: 'centilitre', L: 'litre' }[u] }; }), cols: 2, expl: 'Environ ' + x[2] + '.' }; } },
    { id: 'symetrie', niv: 'CE2', emoji: '🦋', titre: 'La symétrie', desc: 'Un axe qui coupe en deux moitiés pareilles', audio: true,
      gen: function (R) { var oui = 'AHIMOTUVWXY', non = 'FGJLNPRSZ', l = R.ent(0, 1) ? R.un(oui.split('')) : R.un(non.split('')), b = oui.indexOf(l) >= 0 ? 'oui' : 'non';
        return { cle: 'sy' + l, vis: '<b style="font-size:96px;font-family:Arial,sans-serif;line-height:1">' + l + '</b>', q: 'Si on plie cette lettre par le milieu, de haut en bas, les deux moitiés se superposent-elles ?', rep: b, choix: [{ t: 'oui', v: 'oui' }, { t: 'non', v: 'non' }], cols: 2, expl: 'La lettre ' + l + (b === 'oui' ? ' a un axe de symétrie vertical : la moitié gauche est le reflet de la droite.' : ' n\'a pas d\'axe de symétrie vertical.') }; } },
    { id: 'durees-ce2', niv: 'CE2', emoji: '⏰', titre: 'Combien de temps ?', desc: 'Calculer une durée', audio: true,
      gen: function (R) { var h = R.ent(8, 17), m = R.un([0, 0, 30]), d = R.un([30, 60, 90, 120, 15, 45]), f = h * 60 + m + d; var t = function (x) { return Math.floor(x / 60) + ' h' + (x % 60 ? ' ' + x % 60 : ''); }, td = function (x) { return x < 60 ? x + ' min' : Math.floor(x / 60) + ' h' + (x % 60 ? ' ' + x % 60 + ' min' : ''); };
        return { cle: 'dc' + h + m + d, q: 'Le goûter commence à <b>' + t(h * 60 + m) + '</b> et finit à <b>' + t(f) + '</b>. Combien de temps dure-t-il ?', rep: td(d), choix: R.qcm(td(d), [30, 60, 90, 120, 15, 45, 100].filter(function (x) { return x !== d; }).map(td), 4).map(function (x) { return { t: x, v: x }; }), cols: 2, expl: 'De ' + t(h * 60 + m) + ' à ' + t(f) + ' : ' + td(d) + '. Rappel : 1 h = 60 min.' }; } },

    /* ===================== CM1 ===================== */
    { id: 'noel-cm1', niv: 'CM1', emoji: '🍬', titre: 'Problèmes de Noël', desc: 'Papillotes, ruban, repas de fête', gen: noel('CM1') },
    { id: 'fractions', niv: 'CM1', emoji: '🍕', titre: 'Les fractions', desc: 'Quelle part est coloriée ?',
      gen: function (R) { var d = R.un([2, 3, 4, 5, 6, 8, 10]), n = R.ent(1, d - 1); var c = [[n, d], [d, n], [n, d + 1], [d - n, d], [n + 1, d]].filter(function (x, i) { return i === 0 || x[0] !== n || x[1] !== d; });
        var vu = {}, l = []; c.forEach(function (x) { var k = x[0] + '/' + x[1]; if (!vu[k] && l.length < 4) { vu[k] = 1; l.push({ t: fr(x[0], x[1]), v: k }); } });
        return { cle: 'f' + n + '/' + d, vis: R.ent(0, 1) ? barre(n, d) : disque(n, d), q: 'Quelle fraction de la figure est coloriée ?', rep: n + '/' + d, choix: R.mel(l), expl: 'La figure est partagée en ' + d + ' parts égales (le dénominateur) et ' + n + ' sont coloriées (le numérateur).' }; } },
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
      gen: function (R) { var u = R.ent(0, 20), a = R.ent(1, 9), b = R.ent(10, 99); if (Math.floor(b / 10) === a) b = (b + 13) % 90 + 10; var x = (u + a / 10).toFixed(1), y = (u + b / 100).toFixed(2), g = R.ent(0, 1); var grand = +x > +y ? x : y, petit = +x > +y ? y : x;
        return { cle: 'cd' + x + y + g, q: 'Touche le nombre le plus <b>' + (g ? 'grand' : 'petit') + '</b>.', rep: g ? grand : petit, choix: R.mel([x, y]).map(function (z) { return { t: nb(z), v: z }; }), expl: 'Écris-les avec autant de chiffres après la virgule : ' + nb(x) + '0 et ' + nb(y) + ', puis compare. Le nombre de chiffres ne compte pas !' }; } },
    { id: 'droite', niv: 'CM1', emoji: '📏', titre: 'La droite graduée', desc: 'Quel nombre montre la flèche ?',
      gen: function (R) { var a = R.ent(0, 9), k = R.ent(1, 9), v = (a + k / 10).toFixed(1); return { cle: 'dg' + v, vis: droite(a, 0.1, k), q: 'Quel nombre montre la flèche ?', rep: v, choix: R.qcm(v, [(a + k / 100).toFixed(2), (a + (k + 1) / 10).toFixed(1), (a + (k - 1) / 10).toFixed(1), a + k + ''], 4).map(function (x) { return { t: nb(x), v: x }; }), expl: 'Entre ' + a + ' et ' + (a + 1) + ', il y a 10 petits intervalles : chacun vaut un dixième (0,1).' }; } },
    { id: 'grands', niv: 'CM1', emoji: '🏔️', titre: 'Les grands nombres', desc: 'Des lettres aux chiffres',
      gen: function (R) { var n = R.un([R.ent(1001, 9999), R.ent(10001, 99999), R.ent(100001, 999999), R.ent(1000001, 9999999)]); if (R.ent(0, 1)) n = Math.floor(n / 100) * 100 + R.un([0, 1, 5, 10]); var s = String(n);
        var l = [n, +(s.slice(0, -3).replace(/0$/, '') + s.slice(-3)) || n + 1, +(s + '0'), +(s.slice(0, 1) + '0' + s.slice(1, -1))].filter(function (x) { return x > 0; });
        return { cle: 'gn' + n, q: 'Écris en chiffres : <b>' + R.lettres(n) + '</b>', dit: R.lettres(n), rep: n, choix: ch(R.qcm(n, l.concat([n + 1000, n - 100]), 4)), cols: 1, expl: 'Range par classes de 3 chiffres : millions, mille, unités. ' + nb(n) }; } },
    { id: 'fois10', niv: 'CM1', emoji: '✖️', titre: '× 10, × 100, ÷ 10', desc: 'Calcul mental avec les décimaux',
      gen: function (R) { var x = R.un([R.ent(2, 99), +(R.ent(11, 999) / 10).toFixed(1), +(R.ent(101, 999) / 100).toFixed(2)]), op = R.un(['×10', '×100', '÷10', '×1000']); var v = op === '×10' ? x * 10 : op === '×100' ? x * 100 : op === '×1000' ? x * 1000 : x / 10; v = +v.toFixed(4);
        return { cle: 'm' + x + op, vis: nb(x) + ' ' + op.replace('×', '× ').replace('÷', '÷ ') + ' = ?', q: 'Calcule.', rep: v, saisie: 'decimal', expl: op[0] === '×' ? 'Chaque chiffre prend une valeur ' + op.slice(1) + ' fois plus grande : la virgule « recule » vers la droite.' : 'Chaque chiffre prend une valeur 10 fois plus petite.' }; } },
    { id: 'division', niv: 'CM1', emoji: '➗', titre: 'Division : quotient et reste', desc: '47 ÷ 5 = 9, reste 2',
      gen: function (R) { var d = R.ent(2, 9), q = R.ent(3, 12), r = R.ent(0, d - 1), n = d * q + r, quoi = R.ent(0, 1);
        return { cle: 'dv' + n + '/' + d + quoi, vis: n + ' ÷ ' + d, q: quoi ? 'Quel est le <b>reste</b> ?' : 'Quel est le <b>quotient</b> ?', rep: quoi ? r : q, saisie: 'nombre', expl: n + ' = ' + d + ' × ' + q + ' + ' + r + ' : quotient ' + q + ', reste ' + r + ' (le reste est toujours plus petit que ' + d + ').' }; } },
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
        if (t === 1) { n = R.ent(11, 40); a = R.ent(1, 9); return { cle: 'pc' + n + '+' + a, q: 'Programme de calcul :<br>Je choisis <b>' + n + '</b>.<br>Je le multiplie par 5.<br>J\'ajoute ' + a + '.<br>Quel nombre j\'obtiens ?', rep: 5 * n + a, saisie: 'nombre', expl: n + ' × 5 = ' + 5 * n + ', puis ' + 5 * n + ' + ' + a + ' = ' + (5 * n + a) + '.' }; }
        if (t === 2) { k = R.un([10, 100]); n = R.ent(3, 60); a = R.ent(1, 9); return { cle: 'pi' + n + 'x' + k + '+' + a, q: 'Je pense à un nombre. Je le multiplie par ' + k + ', puis j\'ajoute ' + a + ' : j\'obtiens <b>' + nb(n * k + a) + '</b>.<br>Quel est mon nombre ?', rep: n, saisie: 'nombre', expl: 'On remonte le programme : ' + nb(n * k + a) + ' − ' + a + ' = ' + nb(n * k) + ', puis ' + nb(n * k) + ' ÷ ' + k + ' = ' + n + '.' }; }
        n = R.ent(3, 19); k = R.un([5, 10]); a = R.ent(1, 9); return { cle: 'le' + n + 'x' + k + '+' + a, q: 'On sait que <b>n = ' + n + '</b>.<br>Combien vaut <b>' + k + ' × n + ' + a + '</b> ?', rep: k * n + a, saisie: 'nombre', expl: k + ' × ' + n + ' = ' + k * n + ', puis + ' + a + ' = ' + (k * n + a) + '. La lettre n remplace un nombre.' }; } },

    { id: 'durees', niv: 'CM1', emoji: '⏱️', titre: 'Heures et durées', desc: 'À quelle heure ça finit ?',
      gen: function (R) { var h = R.ent(8, 18), m = R.un([0, 10, 15, 20, 30, 35, 40, 45, 50]), dh = R.ent(0, 2), dm = R.un([15, 20, 30, 40, 45, 50]); var f = h * 60 + m + dh * 60 + dm; var t = function (x) { var hh = Math.floor(x / 60), mm = x % 60; return hh + ' h ' + (mm < 10 ? '0' : '') + mm; };
        var ac = R.un([['Le film', 'il'], ['Le match', 'il'], ['La balade', 'elle'], ['Le spectacle', 'il'], ['La promenade en bateau', 'elle']]), act = ac[0];
        return { cle: 'du' + h + m + dh + dm, q: act + ' commence à <b>' + t(h * 60 + m) + '</b> et dure <b>' + (dh ? dh + ' h ' : '') + dm + ' min</b>. À quelle heure finit-' + ac[1] + ' ?', rep: t(f), choix: R.qcm(t(f), [t(f - 60), t(h * 60 + m + dh * 100 + dm), t(f + 10), t(f - 40)], 4).map(function (x) { return { t: x, v: x }; }), expl: 'On ajoute d\'abord les heures, puis les minutes ; 60 minutes font une heure.' }; } },
    { id: 'perimetre', niv: 'CM1', emoji: '🟦', titre: 'Périmètre et aire', desc: 'Le tour et la surface',
      gen: function (R) { var L = R.ent(3, 9), l = R.ent(2, Math.min(L, 5)); if (R.ent(0, 1)) return { cle: 'pe' + L + 'x' + l, vis: rectangle(L, l), q: 'Quel est le <b>périmètre</b> de ce rectangle ?', rep: 2 * (L + l), choix: R.qcm(2 * (L + l), [L * l, L + l, 2 * L + l, 2 * (L + l) + 2].filter(function (x) { return x !== 2 * (L + l); }), 4).map(function (x) { return { t: x + ' cm', v: x }; }), expl: 'Périmètre = le tour : ' + L + ' + ' + l + ' + ' + L + ' + ' + l + ' = ' + 2 * (L + l) + ' cm.' };
        return { cle: 'ai' + L + 'x' + l, vis: rectangle(L, l, true), q: 'Combien de carreaux mesure l\'<b>aire</b> de ce rectangle ?', rep: L * l, saisie: 'nombre', expl: l + ' rangées de ' + L + ' carreaux : ' + l + ' × ' + L + ' = ' + L * l + '.' }; } },

    /* ===================== CM2 ===================== */
    { id: 'noel-cm2', niv: 'CM2', emoji: '🍰', titre: 'Problèmes de Noël', desc: 'Bûche, soldes et traîneau', gen: noel('CM2') },
    { id: 'fraction-de', niv: 'CM2', emoji: '🍫', titre: 'Fraction d\'une quantité', desc: 'Les 3/4 de 20, c\'est combien ?',
      gen: function (R) { var d = R.un([2, 3, 4, 5, 10]), n = R.ent(1, d - 1), k = R.ent(2, 12), q = d * k;
        return { cle: 'fq' + n + '/' + d + 'x' + q, vis: fr(n, d) + ' de ' + q, q: 'Combien font les ' + n + '/' + d + ' de ' + q + ' ?', rep: n * k, saisie: 'nombre', expl: 'On partage ' + q + ' en ' + d + ' : ' + q + ' ÷ ' + d + ' = ' + k + ', puis on en prend ' + n + ' : ' + n + ' × ' + k + ' = ' + n * k + '.' }; } },
    { id: 'proportion', niv: 'CM2', emoji: '🛒', titre: 'La proportionnalité', desc: '3 cahiers pour 6 euros, et 6 cahiers ?',
      gen: function (R) { var o = R.un([['cahiers', 'coûtent', '€'], ['gâteaux', 'demandent', 'œufs'], ['tours de piste', 'font', 'minutes'], ['bouteilles', 'contiennent', 'litres']]), a = R.ent(2, 5), u = R.ent(2, 9), f = R.un([2, 3, 4, 5, 10]), b = a * f;
        return { cle: 'pr' + o[0] + a + 'x' + u + 'x' + f, q: a + ' ' + o[0] + ' ' + o[1] + ' <b>' + a * u + ' ' + o[2] + '</b>. Combien pour <b>' + b + ' ' + o[0] + '</b> ?', rep: b * u, saisie: 'nombre', expl: b + ' ' + o[0] + ', c\'est ' + f + ' fois plus que ' + a + ', donc ' + f + ' × ' + a * u + ' = ' + b * u + ' ' + o[2] + '.' }; } },
    { id: 'pourcentages', niv: 'CM2', emoji: '💯', titre: 'Les pourcentages', desc: '50 %, 25 %, 10 % d\'un nombre',
      gen: function (R) { var p = R.un([50, 25, 10, 20, 75]), n = R.un([20, 40, 60, 80, 100, 120, 200, 300, 400]), rep = n * p / 100;
        return { cle: 'pc' + p + 'x' + n, vis: p + ' % de ' + n, q: 'Combien font ' + p + ' % de ' + n + ' ?', rep: rep, saisie: 'nombre', expl: { 50: '50 % = la moitié', 25: '25 % = le quart', 10: '10 % = un dixième', 20: '20 % = un cinquième', 75: '75 % = les trois quarts' }[p] + ' : ' + rep + '.' }; } },
    { id: 'arrondir', niv: 'CM2', emoji: '🎯', titre: 'Arrondir un décimal', desc: 'À l\'unité la plus proche',
      gen: function (R) { var u = R.ent(0, 49), d = R.ent(0, 9), c = R.ent(0, 9), x = +(u + d / 10 + c / 100).toFixed(2); if (d === 5 && c === 0) c = 1, x = +(u + 0.51).toFixed(2); var rep = Math.round(x);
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
        if (t === 0) return { cle: 'aR' + L + 'x' + l, vis: rectangle(L, l), q: 'Quelle est l\'aire de ce rectangle ?', rep: L * l, choix: R.qcm(L * l, [2 * (L + l), L + l, L * l + L, L * l - l].filter(function (x) { return x !== L * l; }), 4).map(function (x) { return { t: x + ' cm²', v: x }; }), expl: 'Aire du rectangle = longueur × largeur = ' + L + ' × ' + l + ' = ' + L * l + ' cm².' };
        if (t === 1) return { cle: 'aC' + l, vis: rectangle(l, l), q: 'Quelle est l\'aire de ce carré ?', rep: l * l, choix: R.qcm(l * l, [4 * l, 2 * l, l * l + l, (l + 1) * (l + 1)].filter(function (x) { return x !== l * l; }), 4).map(function (x) { return { t: x + ' cm²', v: x }; }), expl: 'Aire du carré = côté × côté = ' + l + ' × ' + l + ' = ' + l * l + ' cm².' };
        L = 2 * R.ent(2, 6); return { cle: 'aT' + L + 'x' + l, q: 'Un triangle rectangle a deux côtés de l\'angle droit de <b>' + L + ' cm</b> et <b>' + l + ' cm</b>. Quelle est son aire ?', rep: L * l / 2, choix: R.qcm(L * l / 2, [L * l, L + l, L * l / 2 + l, L * l / 4].filter(function (x) { return x !== L * l / 2 && x % 1 === 0; }), 4).map(function (x) { return { t: x + ' cm²', v: x }; }), cols: 2, expl: 'C\'est la moitié d\'un rectangle de ' + L + ' sur ' + l + ' : ' + L + ' × ' + l + ' ÷ 2 = ' + L * l / 2 + ' cm².' }; } },
    { id: 'conversions-temps', niv: 'CM2', emoji: '⏳', titre: 'Convertir les durées', desc: 'Heures, minutes, secondes, siècles',
      gen: function (R) { var t = R.ent(0, 3), a, rep, q, ex;
        if (t === 0) { a = R.ent(1, 4); var m = R.un([10, 15, 20, 30, 45]); rep = a * 60 + m; q = 'Combien de minutes dans <b>' + a + ' h ' + m + ' min</b> ?'; ex = a + ' × 60 + ' + m + ' = ' + rep + ' min.'; }
        else if (t === 1) { rep = R.ent(2, 5); var r = R.un([0, 10, 30]); a = rep * 60 + r; q = 'Combien d\'heures <b>entières</b> dans <b>' + a + ' min</b> ?'; ex = a + ' min = ' + rep + ' h ' + r + ' min (60 min par heure).'; }
        else if (t === 2) { a = R.ent(2, 5); rep = a * 60; q = 'Combien de secondes dans <b>' + a + ' min</b> ?'; ex = '1 min = 60 s, donc ' + a + ' min = ' + rep + ' s.'; }
        else { a = R.ent(5, 20) * 100 + R.ent(1, 99); rep = Math.floor(a / 100) + 1; q = 'L\'année <b>' + a + '</b> est dans quel siècle ? (écris le numéro)'; ex = 'Le ' + rep + 'e siècle va de ' + ((rep - 1) * 100 + 1) + ' à ' + rep * 100 + '.'; }
        return { cle: 'ct' + t + a, q: q, rep: rep, saisie: 'nombre', expl: ex }; } }
  ];

  window.MATIERE = { id: 'maths', niveaux: ['CP', 'CE1', 'CE2', 'CM1', 'CM2'], ateliers: A };
})();
