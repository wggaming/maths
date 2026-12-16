// Zéro faute de français dans un jeu d'apprentissage (règle de Matthieu, 05/12/2026).
// Génère des centaines de questions par atelier et bloque les fautes que font les gabarits à nom variable :
//   « de le / à les » (contractions), « de étoiles » (élision), « 1 dizaines / 0 unités » (pluriel),
//   « la boîte… laisse-t-il » (pronom qui ne suit pas le genre du nom), « laisse-t-ils », espace avant . ou ,
//   et (07/12/2026) « d'haut », « que un », « les 1/2 de », « Quel nombre j'obtiens ? », « elle est allé »,
//   explication qui commence par une minuscule, voix qui lit un emoji ou un symbole, leurre qui se prononce
//   comme le mot dicté, « des jolies … ». Le texte lu (dit des choix, « La bonne réponse : … ») est vérifié aussi.
// Usage : node test/accords.mjs   (depuis la racine du dépôt ; sert le site lui-même, aucun serveur à lancer)
// Code de sortie 1 s'il reste une faute : à lancer avant toute fusion (et lancé sur chaque PR par GitHub).
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/')('playwright'); }
const RACINE = process.cwd(), TOURS = +process.env.TOURS || 400;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  let f = path.join(RACINE, decodeURIComponent(q.url.split('?')[0]));
  if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); } });
}).listen(0);
const port = srv.address().port;
const b = await pw.chromium.launch(), p = await (await b.newContext()).newPage();
await p.route(/gc\.zgo\.at|goatcounter|fonts\.g|workers\.dev/, r => r.abort());
await p.addInitScript(() => { try { localStorage.setItem('wg-c-wg_maitre', JSON.stringify('maitresse')); } catch (e) {} });
await p.goto('http://localhost:' + port + '/'); await p.waitForFunction(() => window.__moteur && window.__moteur.M, null, { timeout: 15000 });
const textes = await p.evaluate(TOURS => {
  const T = h => String(h).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  const out = [], vus = new Set();
  for (const a of window.__moteur.M.ateliers) {
    const en = a.lang && /^en/.test(a.lang);
    const add = (champ, x, lang) => { if (x == null || x === '' || typeof x === 'number') return; const t = T(x); const k = a.id + champ + t; if (!vus.has(k)) { vus.add(k); out.push({ id: a.id, champ, t, en: lang || en }); } };
    add('titre', a.titre, false); add('desc', a.desc, false);
    for (let i = 0; i < TOURS; i++) {
      /* jeux à réglages (« Qu'est-ce que tu révises ? ») : un tour sur deux avec un réglage tiré au hasard */
      if (window.__moteur.optHasard) window.__moteur.R.o = a.options && i % 2 ? window.__moteur.optHasard(a) : window.__moteur.optDefaut(a);
      let g; try { g = a.gen(window.__moteur.R); } catch (e) { out.push({ id: a.id, champ: 'erreur', t: String(e) }); break; }
      add('q', g.q); add('expl', g.expl); add('dit', g.dit, g.lang ? /^en/.test(g.lang) : undefined); add('vis', g.vis);
      /* problème pas à pas (15/12/2026) : l'énoncé, puis chaque étape (consigne, choix, explications), affichés ET lus */
      add('enonce', g.enonce); if (!en && g.enonceDit) add('parole', g.enonceDit, false);
      (g.etapes || []).forEach(et => { add('q', et.q); add('expl', et.expl); add('dit', et.dit); if (!en) add('parole', et.dit !== undefined ? et.dit : et.q, false);
        (et.choix || []).forEach(c => { add('choix', typeof c === 'object' ? c.t : c); if (c && c.expl) add('expl', c.expl); if (c && c.dit) add('dit-choix', c.dit); }); });
      let bonne = null;
      (g.choix || []).forEach(c => { const v = typeof c === 'object' ? c.v : c, ok = String(v) === String(g.rep); if (ok) bonne = c; add(ok ? 'choix' : 'leurre', typeof c === 'object' ? c.t : c); if (typeof c === 'object' && c.dit) add(ok ? 'dit-choix' : 'dit-leurre', c.dit); });
      // Ce que la voix dit vraiment (moteur.js) : la consigne, puis « La bonne réponse : … » après une erreur.
      if (!en && (a.audio || g.dit !== undefined)) add('parole', g.dit !== undefined ? g.dit : g.q, false);
      if (!en && a.audio) add('parole', 'La bonne réponse : ' + (bonne && typeof bonne === 'object' ? (bonne.dit || T(bonne.t)) : bonne != null ? T(bonne) : window.__moteur.R.nb(g.rep)), false);
      // Mot dicté (la voix dit la réponse) : aucun leurre ne doit se prononcer pareil.
      if (typeof g.dit === 'string' && g.dit === String(g.rep) && g.choix) { const k = a.id + 'homo' + g.rep; if (!vus.has(k)) { vus.add(k); out.push({ id: a.id, champ: 'homophone', t: String(g.rep), leurres: g.choix.map(c => String(typeof c === 'object' ? c.v : c)).filter(v => v !== String(g.rep)) }); } }
    }
  }
  /* ce que la voix française prononce vraiment (commun.js, pourVoix) */
  out.forEach(x => { if (!x.en && typeof x.t === 'string') x.v = window.WG.pourVoix(x.t); });
  return out;
}, TOURS);
await b.close(); srv.close();

// Mots en s au singulier (« 1 fois », « 1 mois ») : pas des pluriels fautifs.
const S_SING = new Set('fois mois pas bras souris corps poids temps dos cours repas jus ours tapis pays prix avis choix noix voix croix gaz riz nez os fils héros puis plus sous sens bus maïs anis ananas lilas radis cactus virus fois'.split(' '));
const sansCitations = t => t.replace(/«[^»]*»/g, ' ').replace(/"[^"]*"/g, ' ').replace(/“[^”]*”/g, ' ');
const H_ASPIRE = 'aie|ache|aine|all|amac|ambur|amster|anche|and|angar|anneton|aricot|areng|arpe|asard|aut|ausse|éron|érisson|être|éros|ibou|ockey|omard|onte|ors|otte|oux|ublot|uit|urler|utte|yène';
const PRONONCE_PAREIL = [['pomme', 'paume'], ['pain', 'pin', 'peint'], ['dent', 'dans'], ['vert', 'verre', 'ver', 'vers'], ['mer', 'mère', 'maire'], ['sel', 'selle'], ['cou', 'coup', 'coût'], ['pot', 'peau'], ['sang', 'cent', 'sans'], ['vin', 'vingt'], ['fin', 'faim'], ['saut', 'seau', 'sot'], ['vent', 'van'], ['mai', 'mais', 'mes'], ['pli', 'plie'], ['plage'], ['conte', 'compte'], ['cour', 'court', 'cours']];
// Prononciation approchée : les lettres finales muettes (s, t, x, d, p, e après voyelle) ne s'entendent pas (mots de 4 lettres et plus : le / les diffèrent).
const oral = w => { w = w.toLowerCase().normalize('NFC'); for (const g of PRONONCE_PAREIL) if (g.includes(w)) return '#' + g[0]; return w.length < 4 ? w : w.replace(/(ent|[stxdzp]+)$/, '').replace(/([aeiouéèêy])e$/, '$1'); };
const AVANT = 'petit|grand|joli|beau|gros|vieux|nouveau|bon|mauvais|long|gentil|haut|jeune';
const REGLES = [
  ['contraction (du, des, au, aux)', t => t.match(/\b(de|à) (le|les) (?!plus\b|moins\b)[a-zàâçéèêëîïôûù]/i)],
  ['élision manquante', (t, en) => !en && sansCitations(t).match(/(^|[\s(«])(de|que|le|ne|je|me|te|se|jusque|lorsque|puisque) (?!onze\b|un\b|une\b|oui\b|ouate|yaourt|yoga|h(?:aie|ache|aine|all|amac|ambur|amster|anche|and|angar|anneton|aricot|areng|arpe|asard|aut|ausse|éron|être|ér(?:is|os)|ibou|ockey|omard|onte|ors|otte|oux|ublot|uit|urler|utte|yène))[aeiouyéèêàâîôûh]\p{L}/iu)],
  ['pluriel après 0 ou 1', t => { const m = t.match(/(^|[^\d,])[01] ([a-zàâçéèêëîïôûù]+s)\b/i); return m && !S_SING.has(m[2].toLowerCase()) && m; }],
  ['t euphonique au pluriel (laissent-ils, pas laisse-t-ils)', t => t.match(/-t-(ils|elles)\b/)],
  ['pronom masculin pour un nom féminin', t => t.match(/^(La|Une|Cette|Ma|Ta|Sa) [^:?!.]*?\s?[:,]?\s?[^?]*?-t-il\b/)],
  ['pronom féminin pour un nom masculin', t => t.match(/^(Le|Un|Mon|Ton|Son) [^:?!.]*?\s?[:,]?\s?[^?]*?-t-elle\b/)],
  ['pronom singulier pour un nom pluriel', t => t.match(/^(Les|Des|Ces|Mes|Tes|Ses) [^?]*?-t-(il|elle)\b/)],
  ['espace avant un point ou une virgule', t => t.match(/\p{L} [.,](?!\.)(\s|$)/u)],
  ['double espace ou mot répété', t => t.match(/\b(\p{L}{2,}) \1\b/iu)],
  ['élision devant un h aspiré (le haut, de haut)', t => t.match(new RegExp("(^|[\\s(«])(d|l|j|qu|n|s|m|t)['’]h(" + H_ASPIRE + ")", 'i'))],
  ['élision manquante (qu\'un, qu\'il)', (t, en) => !en && sansCitations(t).match(/\bque (un|une|il|ils|elle|elles|on)\b/i)],
  ['« les 1/2 de » (au singulier : 1/2 de)', t => t.match(/\bles 1\/\d/)],
  ['question sans inversion (Quel nombre j\'obtiens ?)', t => t.match(/\b(Quel|Quelle|Quels|Quelles|Combien|Où|Comment|Pourquoi|Quand)\b(?:(?!est-ce que)[^?.!])*\bj(?:e |')\p{L}+ \?/u)],
  ['participe avec être non accordé au féminin (elle est allé)', t => t.match(/\bils? \/ elles?(?: \/ on)? (?:est|sont|était|étaient|sera|seront) \p{L}+(?:é|i|u|és|is|us)\b/u)],
  ['« des » devant un adjectif (les jolies fleurs, de jolies fleurs)', t => t.match(new RegExp('\\bdes … \\p{L}+ \\((' + AVANT + ')\\)|\\bdes (' + AVANT + ')(e|s|es|x|le|les|lles)? (?!-)\\p{L}', 'u'))],
];
// Règles qui ne s'appliquent qu'à certains champs.
const REGLES_CHAMP = [
  ['explication qui commence par une minuscule', ['expl'], t => !/^(?:(?:je|tu|il|elle|on|nous|vous|ils|elles)\b|j')/.test(t) && t.match(/^[a-zàâçéèêëîïôûù][^ ]*/)],
  ['la voix lit un emoji ou un symbole', ['parole', 'dit', 'dit-choix'], t => t.match(/[×÷→←↑↓=]|\p{Extended_Pictographic}|^[^\p{L}\d]*$/u) || t.match(/^La bonne réponse : [^\p{L}\d]*$/u)],
];
const PERMIS = [/\bnous nous\b|\bvous vous\b/i, /\b(bye|very|no|so|hip) \1\b/i, /\b(tic|tac|toc|cot|ding|dong|ha|hi|ho)\b/i];
// Ateliers où les mauvaises réponses sont des phrases fautives exprès (« trouve la phrase bien écrite »).
const LEURRES_FAUTIFS = new Set(['interrogative', 'interrogative-cp', 'formes-phrases', 'types-phrases', 'homophones', 'homophones-ce2', 'homophones-cm2', 'participe', 'accord-verbe', 'singulier', 'genre', 'accords', 'pluriel', 'feminin', 'ponctuation', 'majuscule']);
const fautes = [];
for (const x of textes) {
  if (x.champ === 'leurre' && LEURRES_FAUTIFS.has(x.id)) continue;
  if (x.champ === 'erreur') { fautes.push(`${x.id} : le générateur plante (${x.t})`); continue; }
  if (x.champ === 'homophone') { const o = oral(x.t), h = x.leurres.filter(l => oral(l) === o); if (h.length) fautes.push(`${x.id} [homophone] la voix dit « ${x.t} » mais le leurre « ${h.join(' », « ')} » se prononce pareil`); continue; }
  if ((x.champ === 'dit-leurre') && LEURRES_FAUTIFS.has(x.id)) continue;
  for (const [nom, champs, f] of REGLES_CHAMP) {
    if (!champs.includes(x.champ)) continue;
    const m = f(x.t);
    if (m) fautes.push(`${x.id} [${x.champ}] ${nom} : « ${m[0].trim()} » dans « ${x.t.slice(0, 160)} »`);
  }
  // Liaisons (13/12/2026, Matthieu : « fabrique t on » au lieu de « fabrique-ton », « est-ce » dit « è-se ») : aucune inversion à trait d'union ne doit arriver telle quelle à la voix.
  if (x.v) { const m = x.v.match(/[\p{L}]-t-\p{L}+|\p{L}[tdTD]-(?:il|elle|on|ils|elles)(?![\p{L}-])|(?:^|[^\p{L}])(?:[Ee]st-ce|[Aa]s-tu)(?![\p{L}])/u); if (m) fautes.push(`${x.id} [${x.champ}] liaison mal lue par la voix : « ${m[0].trim()} » dans « ${x.v.slice(0, 160)} »`); }
  /* 16/12/2026 : « ranger » était lu « rangeur » ; tout mot en -anger(s) doit arriver à la voix en « -angé » */
  if (x.v) { const m = x.v.match(/\p{L}*anger(?=s?(?!\p{L}))/u); if (m) fautes.push(`${x.id} [${x.champ}] mot en -anger lu « -angeur » par la voix : « ${m[0]} » dans « ${x.v.slice(0, 160)} »`); }
  for (const [nom, f] of REGLES) {
    const m = f(x.t, x.en);
    if (m && !PERMIS.some(r => r.test(m[0]))) fautes.push(`${x.id} [${x.champ}] ${nom} : « ${m[0].trim()} » dans « ${x.t.slice(0, 160)} »`);
  }
}
console.log(`${textes.length} textes vérifiés (${TOURS} tirages par atelier).`);
if (fautes.length) { console.log(`\n${fautes.length} faute(s) :\n` + fautes.join('\n')); process.exit(1); }
console.log('Aucune faute repérée par les règles d\'accord.');
