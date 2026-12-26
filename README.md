# Maths en jeu, du CP au CM2 (maths.wagramconseil.fr)

**Site en ligne : [maths.wagramconseil.fr](https://maths.wagramconseil.fr/)** · tous les jeux et simulateurs : [jeux.wagramconseil.fr/nos-jeux.html](https://jeux.wagramconseil.fr/nos-jeux.html) · [vote.wagramconseil.fr](https://vote.wagramconseil.fr/) · [frais.wagramconseil.fr](https://frais.wagramconseil.fr/) · [freelance.wagramconseil.fr](https://freelance.wagramconseil.fr/)

Site statique (GitHub Pages, branche `main` = production). Jeux du CP au CM2 (CP, CE1, CE2, CM1, CM2) par ateliers : parties de 10 questions, étoiles, contrôle noté sur 20, révision des erreurs, profils (jusqu'à 4 enfants). Gratuit : 3 parties par appareil (compteur `wg-parties-<site>` dans localStorage, moteur.js). Pass classe 9,99 € (codes CP, C1, C2, M1, M2) ; Pass famille 19,99 € (code PA-) ; anciens codes de matière (4,99 €) toujours valables.

| Je veux changer… | Fichier |
| --- | --- |
| Les questions, les ateliers, ce qui est gratuit | `js/maths.js` |
| « Aller plus loin » : la règle expliquée sous chaque jeu | `js/plus.js` |
| Le déroulé des parties (accueil, contrôle, erreurs, écran de fin) | `js/moteur.js` (identique dans maths, francais, anglais, sciences) |
| Le prix affiché, l'offre, le code d'accès, les profils, la voix | `js/commun.js` (identique dans les 4 dépôts) |
| Le texte de la page, la liste de l'offre | `index.html` (`window.WG_SITE`) |
| Les couleurs | `jeux.css` (identique dans les 4 dépôts) |
| Mentions légales, CGV | `legal.html` |

Les 4 sites sont fabriqués par le même script (`build.py`, dossier de travail de Romulus) : modifier le fichier commun puis le recopier dans les 4 dépôts.
Prix discrets (consigne de Matthieu) : aucun prix sur la page ; il n'apparaît qu'à la fin d'une partie gratuite et dans la fenêtre d'offre.
Clic sur un jeu verrouillé (`verrou()` dans moteur.js) : tant qu'il reste des parties gratuites, message doux et un jeu gratuit proposé, sans prix ; ensuite, l'offre avec un mot pour le parent. Mesure : `verrou-doux-<id>`, `verrou-doux-jeu`, `verrou-<id>`, `offre-vue-<source>`, `clic-achat-<source>` (source : verrou, doux, fin, bouton, lien).
Paiement et codes : Worker Cloudflare `dictee-ia` (dépôt wggaming/dictee, actions `acheter_jeu` avec `produit: 'maths'`, `retour`, `verifier`). Le code est enregistré dans le navigateur, par site.
Statistiques : GoatCounter, chemins et événements préfixés `maths`.
Tests : `python3 -m http.server 8080` puis `node test/test.mjs maths` (390 px, paiement simulé).
Fautes de français : `node test/accords.mjs` (génère 400 questions par atelier ; échoue sur « de le », « de étoiles », « 1 dizaines », « la boîte… laisse-t-il », espace avant un point). Lancé sur chaque PR (`.github/workflows/fautes.yml`). Règle : zéro faute dans un jeu d'apprentissage ; un gabarit à nom variable porte le genre et le nombre du nom (`'f'`, `'mp'`…) pour accorder pronoms et adjectifs, ou se tourne sans pronom.

## Pages par classe (référencement)

`maths-cp.html` … `maths-cm2.html` : la liste des jeux, les exemples corrigés, les règles, les questions des parents et la description sont écrits par `outils/pages-classe.mjs` du dépôt tables-express (26/12/2026). Après l'ajout d'un jeu, le relancer (dépôts rangés côte à côte). Ne plus lancer l'ancien `pages-classes.py` ni `build.py` : ils remettraient les anciens textes.

## Pages « notion » (nouveaux programmes CP et CM1)

Une page par nouveau jeu (ex. `probabilites-cm1.html`, `conducteurs-isolants-cm1.html`) : règle, exemples tirés du vrai jeu, FAQ, bouton « Jouer » vers `./?jeu=<id>#<classe>` (moteur.js ouvre la bonne classe et met le jeu en avant, mesure `lien-jeu-<id>`). Générées par `romulus/seo/pages-notions.py` (fichiers du projet), qui ajoute aussi le bloc « une fiche par notion » dans les pages de classe et les URL du sitemap. À relancer APRÈS `pages-classes.py`.

## Résoudre pas à pas (15/12/2026)

Démarche proposée par une enseignante de GS-CP (typologie de Vergnaud) : jeux `pb-pasapas-cp` … `pb-pasapas-cm2` (fin de `js/maths.js`, fonction `PAP`). L'élève trie les nombres utiles (une donnée inutile à chaque fois), dit ce qu'on cherche, choisit le schéma, puis calcule ; l'énoncé est lu à voix haute. Types réglables : chercher le tout, une partie, partage équitable (CP) ; partage inégal et comparaison en plus dès le CE1 (programme : pas de comparaison au CP).
Le moteur gère les questions à étapes (`etapes` dans `js/moteur.js`, commun aux 4 dépôts) et la mesure par enfant (`etapes` dans les données du profil) : écran de fin « Mes étapes », tableau par type pour l'adulte, bouton « Retravailler » sur le type le moins réussi.
