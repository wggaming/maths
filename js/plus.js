/* « Aller plus loin » : la règle ou l'astuce derrière chaque jeu, repliée sous le jeu (ouverte seulement si on la touche). */
window.PLUS = {
  /* ---------- Calculs de Noël (en tête de chaque classe en décembre) ---------- */
  'noel': `<p>Dans un problème, on se demande d'abord : <b>est-ce que ça augmente</b> (on ajoute : +) <b>ou est-ce que ça diminue</b> (on enlève : −) ? Pour aller à 10, on cherche le <b>complément</b> : 7 + 3 = 10. Deux bonbons dans chaque chaussette, c'est le <b>double</b>.</p>`,
  'noel-ce1': `<p>Pour additionner deux nombres à deux chiffres, on ajoute les <b>dizaines</b> puis les <b>unités</b> : 34 + 25 = 50 + 9 = 59. Quand on répète la même quantité (4 pattes pour chaque renne), on <b>multiplie</b> : 6 × 4 = 24.</p>`,
  'noel-ce2': `<p>« Par heure », « chacun », « à parts égales » : ce sont des mots de la <b>multiplication</b> et de la <b>division</b>. 6 cadeaux par heure pendant 7 heures : 6 × 7 = 42. 24 chocolats pour 4 enfants : 24 ÷ 4 = 6, car 4 × 6 = 24.</p>`,
  'noel-cm1': `<p>Pour faire des <b>paquets</b>, on divise : 50 papillotes par sachets de 6, c'est 8 sachets (6 × 8 = 48) et il en <b>reste</b> 2. Pour les durées, on ajoute les heures puis les minutes. Rappel : 1 m = 100 cm.</p>`,
  'noel-cm2': `<p><b>Proportionnalité</b> : si on fait 2 fois plus de parts, il faut 2 fois plus d'ingrédients. On peut passer par l'unité (pour 1 personne) puis multiplier. <b>Pourcentage</b> : −25 %, c'est enlever le quart du prix ; −10 %, enlever le dixième.</p>`,
  /* ---------- CP ---------- */
  'compter': `<p>Pour bien compter, on touche chaque objet <b>une seule fois</b> et on dit un nombre à chaque fois. Le dernier nombre dit, c'est combien il y en a.</p>
<p>Astuce : regroupe par 2 ou par 5 (comme les doigts de la main), c'est plus rapide et on se trompe moins.</p>`,
  'entendre': `<p>Les nombres de 11 à 16 ont un nom à apprendre par cœur : onze, douze, treize, quatorze, quinze, seize.</p>
<ul><li>Après, on dit les dizaines puis les unités : <b>dix-sept</b> = 10 + 7, <b>vingt-trois</b> = 20 + 3.</li>
<li>Attention aux nombres « bizarres » : <b>soixante-dix</b> = 60 + 10 (70), <b>quatre-vingts</b> = 4 × 20 (80), <b>quatre-vingt-dix</b> = 80 + 10 (90).</li></ul>`,
  'dizaines': `<p>Une <b>dizaine</b>, c'est un paquet de 10. Dans 34, le <b>3</b> compte les dizaines (3 paquets de 10 = 30) et le <b>4</b> les unités (4 cubes tout seuls).</p>
<p>Le chiffre de gauche vaut toujours plus : 43 n'est pas 34 !</p>`,
  'complements': `<p>Les « amis de 10 » sont à connaître par cœur : <b>1+9, 2+8, 3+7, 4+6, 5+5</b>.</p>
<p>Ils servent tout le temps : pour calculer 8 + 5, on fait 8 + 2 = 10, puis 10 + 3 = 13.</p>`,
  'problemes': `<p>Pour résoudre un problème, on se demande : <b>est-ce que ça augmente ou est-ce que ça diminue ?</b></p>
<ul><li>On ajoute, on gagne, on reçoit, « en tout » : c'est une <b>addition</b>.</li>
<li>On perd, on mange, on donne, « il reste » : c'est une <b>soustraction</b>.</li></ul>
<p>Un petit dessin aide beaucoup : des ronds pour les objets, on barre ceux qui partent.</p>`,
  'formes': `<ul><li>Le <b>carré</b> a 4 côtés de la même longueur et 4 coins droits.</li>
<li>Le <b>rectangle</b> a 4 coins droits, avec 2 grands côtés et 2 petits.</li>
<li>Le <b>triangle</b> a 3 côtés et 3 coins.</li>
<li>Le <b>rond</b> (le cercle) n'a ni côté ni coin.</li></ul>
<p>Une forme tournée reste la même forme : un carré penché est toujours un carré.</p>`,
  'pluspetit': `<p>Pour comparer deux nombres, on regarde d'abord les <b>dizaines</b> : 52 est plus grand que 48, car 5 dizaines, c'est plus que 4 dizaines.</p>
<p>Si les dizaines sont pareilles, on regarde les unités : 36 est plus grand que 34.</p>
<p>Les signes : <b>&lt;</b> veut dire « plus petit que », <b>&gt;</b> « plus grand que ». La pointe montre toujours le plus petit.</p>`,
  'doubles': `<p>Le <b>double</b>, c'est le nombre ajouté à lui-même : le double de 6, c'est 6 + 6 = 12.</p>
<p>La <b>moitié</b>, c'est partager en 2 parts égales : la moitié de 12, c'est 6. Le double et la moitié se défont l'un l'autre.</p>
<p>À savoir par cœur : 1+1, 2+2, 3+3… jusqu'à 10+10 = 20.</p>`,
  'monnaie': `<p>En euros, il y a des <b>pièces</b> (1 €, 2 €, et les centimes) et des <b>billets</b> (5 €, 10 €, 20 €, 50 €…).</p>
<p>Pour payer une somme, on commence par la plus grosse pièce ou le plus gros billet possible : 17 € = 10 € + 5 € + 2 €.</p>`,
  'heure-cp': `<p>Sur une horloge, la <b>petite aiguille</b> montre les heures et la <b>grande aiguille</b> les minutes.</p>
<ul><li>Grande aiguille sur le 12 : heure pile (3 heures).</li>
<li>Grande aiguille sur le 6 : et demie (3 heures et demie, 3 h 30). La petite aiguille est alors entre deux nombres.</li></ul>`,
  /* ---------- CM1 ---------- */
  'fractions': `<p>Dans une fraction, le nombre du bas (le <b>dénominateur</b>) dit en combien de parts égales on a coupé. Le nombre du haut (le <b>numérateur</b>) dit combien de parts on prend.</p>
<p>3/4 d'une pizza : on la coupe en 4 parts égales et on en prend 3. Si le haut et le bas sont égaux (4/4), c'est l'unité entière.</p>`,
  'decimaux': `<p>Dans un nombre décimal, la <b>virgule</b> sépare la partie entière de la partie décimale.</p>
<ul><li>1er chiffre après la virgule : les <b>dixièmes</b> (0,1 = 1/10).</li>
<li>2e chiffre : les <b>centièmes</b> (0,01 = 1/100).</li></ul>
<p>3,45 = 3 unités, 4 dixièmes et 5 centièmes.</p>`,
  'frac-dec': `<p>Une fraction décimale a 10, 100 ou 1 000 en bas. On l'écrit facilement avec une virgule :</p>
<ul><li>7/10 = 0,7 (un chiffre après la virgule, comme un zéro dans 10)</li>
<li>37/100 = 0,37 (deux chiffres, comme deux zéros dans 100)</li>
<li>5/100 = 0,05 (on n'oublie pas le zéro des dixièmes)</li></ul>`,
  'comparer-dec': `<p>Pour comparer deux décimaux, on compare d'abord la partie entière, puis les dixièmes, puis les centièmes, chiffre par chiffre.</p>
<p>Piège : 2,5 est plus grand que 2,45, car 5 dixièmes, c'est plus que 4 dixièmes. Astuce : ajoute un zéro pour avoir autant de chiffres, 2,50 et 2,45.</p>`,
  'droite': `<p>Sur une droite graduée, cherche d'abord <b>combien vaut un petit trait</b> : regarde deux nombres écrits et compte les intervalles entre eux.</p>
<p>Exemple : de 0 à 1 il y a 10 intervalles, donc chaque trait vaut 0,1. La flèche 3 traits après 2 montre 2,3.</p>`,
  'grands': `<p>Pour lire un grand nombre, on fait des <b>classes de 3 chiffres</b> en partant de la droite : unités, milliers, millions.</p>
<p>2 405 300 se lit « deux millions quatre cent cinq mille trois cents ». Les zéros gardent la place d'un chiffre absent.</p>
<p>« Mille » ne prend jamais de s. « Cent » et « vingt » prennent un s seulement quand ils sont multipliés et à la fin du nombre : deux cents, mais deux cent trois.</p>`,
  'fois10': `<p>Multiplier par 10, c'est rendre chaque chiffre <b>10 fois plus grand</b> : chaque chiffre avance d'un rang vers la gauche. 3,7 × 10 = 37.</p>
<ul><li>× 100 : deux rangs. 0,25 × 100 = 25.</li>
<li>÷ 10 : un rang vers la droite. 48 ÷ 10 = 4,8.</li></ul>
<p>« Ajouter un zéro » ne marche que pour les nombres entiers : 3,7 × 10 ne fait pas 3,70 !</p>`,
  'division': `<p>Diviser 47 par 5, c'est chercher combien de fois 5 entre dans 47. On cherche dans la table de 5 le plus grand résultat qui ne dépasse pas 47 : 5 × 9 = 45.</p>
<p>Le <b>quotient</b> est 9 et le <b>reste</b> est 47 − 45 = 2. Le reste est toujours plus petit que le diviseur.</p>
<p>Vérification : 5 × 9 + 2 = 47.</p>`,
  'mesures': `<p>Les mesures suivent le même tableau de 10 en 10 :</p>
<ul><li>Longueur : 1 km = 1 000 m, 1 m = 100 cm, 1 cm = 10 mm.</li>
<li>Masse : 1 kg = 1 000 g.</li>
<li>Contenance : 1 L = 100 cL = 1 000 mL.</li></ul>
<p>« Kilo » veut toujours dire mille, « centi » un centième, « milli » un millième.</p>`,
  'durees': `<p>Une heure fait <b>60 minutes</b>, pas 100 ! Pour ajouter une durée, on ajoute les minutes, et dès qu'on arrive à 60, on passe à l'heure suivante.</p>
<p>Exemple : 9 h 45 + 30 min = 9 h 75 min = 10 h 15. Astuce : passe par l'heure ronde (9 h 45 + 15 min = 10 h, + 15 min = 10 h 15).</p>`,
  'perimetre': `<p>Le <b>périmètre</b>, c'est la longueur du tour de la figure : on additionne tous les côtés. Rectangle : (longueur + largeur) × 2.</p>
<p>L'<b>aire</b>, c'est la surface à l'intérieur : on compte les carreaux. Rectangle : longueur × largeur.</p>
<p>Un périmètre se mesure en cm ou en m, une aire en carreaux ou en cm².</p>`,

  /* ---------- CM1 : nouveaux jeux (06/12) ---------- */
  'cercle': `<p>Le <b>centre</b> O est le point du milieu. Le <b>rayon</b> va du centre jusqu'au cercle. Le <b>diamètre</b> traverse le cercle d'un bord à l'autre en passant par le centre.</p>
<p>Diamètre = 2 × rayon. Tous les points du cercle sont à la même distance du centre : c'est pour cela qu'on le trace au compas.</p>`,
  'figures': `<ul><li><b>Carré</b> : 4 côtés de même longueur et 4 angles droits.</li><li><b>Rectangle</b> : 4 angles droits, côtés opposés de même longueur.</li><li><b>Losange</b> : 4 côtés de même longueur.</li><li>Triangle <b>équilatéral</b> : 3 côtés égaux ; <b>isocèle</b> : 2 côtés égaux ; <b>rectangle</b> : un angle droit.</li></ul>
<p>Le codage aide : des petits traits pareils = des côtés de même longueur ; un petit carré = un angle droit.</p>`,
  'droites': `<p>Deux droites <b>parallèles</b> ne se coupent jamais, même si on les prolonge. Deux droites <b>perpendiculaires</b> se coupent en formant un angle droit.</p>
<p>Pour vérifier, on pose l'équerre : son angle droit doit coller exactement aux deux droites.</p>`,
  'symetrie-axe': `<p>Une figure est symétrique par rapport à une droite si, en pliant le long de cette droite, les deux moitiés se superposent exactement.</p>
<p>Sur un quadrillage, on compte les carreaux : chaque carreau et son reflet sont à la même distance de l'axe, de part et d'autre.</p>`,
  'patron-cube': `<p>Un <b>patron</b> est le dessin à plat d'un solide : on le découpe et on le plie. Le cube a 6 faces carrées, donc son patron a 6 carrés.</p>
<p>Il existe 11 patrons de cube différents. Un patron de cube n'a jamais 4 carrés en « gros carré », ni 5 carrés alignés.</p>`,
  'multiples': `<p>Les multiples de <b>2</b> se terminent par 0, 2, 4, 6 ou 8 ; ceux de <b>5</b> par 0 ou 5 ; ceux de <b>10</b> par 0.</p>
<p>Dire que 24 est un multiple de 6, c'est dire que 6 est un diviseur de 24 : 24 = 6 × 4, il ne reste rien.</p>`,
  'fractions-plus': `<p>Quand le numérateur est plus grand que le dénominateur, la fraction est plus grande que 1. Exemple : 7/4 = 4/4 + 3/4 = 1 + 3/4.</p>
<p>Donc 7/4 est entre 1 et 2. Astuce : combien de fois le dénominateur « entre » dans le numérateur ? 4 entre 1 fois dans 7.</p>`,
  'diagrammes': `<p>Pour lire un diagramme en barres, on suit le haut de la barre jusqu'à l'axe des nombres. La barre la plus haute est la réponse la plus choisie.</p>
<p>Pour savoir combien il y en a de plus, on soustrait les deux nombres ; pour le total, on les additionne tous.</p>`,
  'masses': `<p>Masses : 1 t = 1 000 kg ; 1 kg = 1 000 g ; 1 g = 1 000 mg. Contenances : 1 hL = 100 L ; 1 L = 100 cL = 1 000 mL ; 1 cL = 10 mL.</p>
<p>On choisit l'unité qui donne un nombre facile : on dit qu'une pomme pèse 150 g, pas 0,15 kg.</p>`,
};
Object.assign(window.PLUS, {
  /* ---------- CE1 ---------- */
  'nombres-1000': `<p>Au-delà de 100, on dit d'abord les <b>centaines</b> : 347 = « trois cent quarante-sept ».</p>
<p>« Cent » prend un s quand il est multiplié et termine le nombre : deux cent<b>s</b>, mais deux cent trois. Et on dit « cent », jamais « un cent ».</p>`,
  'centaines': `<p>Dans un nombre à 3 chiffres, chaque chiffre a une valeur selon sa place : <b>centaines</b>, <b>dizaines</b>, <b>unités</b>.</p>
<p>458 = 4 centaines (400) + 5 dizaines (50) + 8 unités. Une centaine, c'est 10 dizaines, ou 100 unités.</p>`,
  'suites': `<p>Pour trouver la règle d'une suite, calcule l'<b>écart</b> entre deux nombres qui se suivent. Si l'écart est toujours le même, tu as trouvé le « pas ».</p>
<p>De 5 en 5, les nombres finissent par 0 ou 5. De 10 en 10, seul le chiffre des dizaines change.</p>`,
  'partages': `<p>Partager en parts égales, c'est distribuer un par un, à tour de rôle, jusqu'à ce qu'il n'en reste plus.</p>
<p>On peut vérifier avec une addition : si 3 enfants ont chacun 4 bonbons, 4 + 4 + 4 = 12. Au CE2, on écrira ce partage avec une division : 12 ÷ 3 = 4.</p>`,
  'monnaie-ce1': `<p>Pour rendre la monnaie, on part du prix et on <b>avance</b> jusqu'à la somme donnée : prix 13 €, billet de 20 € → 13 + 7 = 20, on rend 7 €.</p>
<p>Les billets : 5, 10, 20, 50, 100 €. Les pièces : 1 et 2 €, et 1, 2, 5, 10, 20, 50 centimes. 100 centimes = 1 euro.</p>`,
  'heure-ce1': `<p>La grande aiguille fait le tour en 60 minutes. Entre deux chiffres, il y a <b>5 minutes</b> : sur le 3, c'est 15 min, sur le 9, 45 min.</p>
<ul><li>15 min : « et quart » · 30 min : « et demie » · 45 min : « moins le quart » de l'heure suivante.</li>
<li>8 h 45, c'est donc aussi 9 h moins le quart.</li></ul>`,
  'longueurs': `<p>1 m = 100 cm et 1 km = 1 000 m.</p>
<p>Pour te faire une idée : 1 cm, c'est la largeur d'un ongle ; 1 m, un grand pas d'adulte ; 1 km, environ 15 minutes de marche.</p>`,
  'solides': `<p>Un <b>solide</b> est un objet en 3 dimensions. On le décrit par ses <b>faces</b> (les surfaces plates), ses <b>arêtes</b> (les bords) et ses <b>sommets</b> (les coins).</p>
<p>Le cube et le pavé ont 6 faces, 12 arêtes et 8 sommets. La boule, le cylindre et le cône ont des surfaces courbes : ils peuvent rouler.</p>`,
  /* ---------- CM2 ---------- */
  'fraction-de': `<p>Pour calculer une fraction d'une quantité, on <b>divise par le dénominateur</b>, puis on <b>multiplie par le numérateur</b>.</p>
<p>3/4 de 20 : 20 ÷ 4 = 5 (un quart), puis 5 × 3 = 15.</p>`,
  'proportion': `<p>Deux grandeurs sont <b>proportionnelles</b> quand on passe de l'une à l'autre en multipliant toujours par le même nombre.</p>
<p>Si 3 cahiers coûtent 6 €, 6 cahiers (2 fois plus) coûtent 2 fois plus : 12 €. On peut aussi passer par l'unité : 1 cahier coûte 2 €.</p>`,
  'pourcentages': `<p>« Pour cent » veut dire « sur 100 ». 30 % d'une classe, c'est 30 élèves sur 100.</p>
<ul><li>50 % = la moitié · 25 % = le quart · 75 % = les trois quarts</li>
<li>10 % = diviser par 10 · 20 % = 2 fois 10 %</li></ul>
<p>Pendant les soldes, « − 20 % » sur 50 €, c'est 10 € de moins.</p>`,
  'arrondir': `<p>Arrondir à l'unité, c'est chercher le nombre entier le plus <b>proche</b>. On regarde seulement le chiffre des dixièmes :</p>
<ul><li>0, 1, 2, 3 ou 4 : on garde l'unité (7,38 → 7).</li>
<li>5, 6, 7, 8 ou 9 : on passe à l'unité suivante (7,62 → 8).</li></ul>`,
  'tres-grands': `<p>Les classes, de droite à gauche : unités, <b>mille</b>, <b>millions</b>, <b>milliards</b>. Chaque classe a 3 chiffres : centaines, dizaines, unités.</p>
<p>« Million » et « milliard » sont des noms : ils prennent un s (trois millions), contrairement à « mille » qui ne change jamais.</p>`,
  'angles': `<p>Un angle droit se vérifie avec l'<b>équerre</b> : il mesure 90°. Un angle <b>aigu</b> est plus petit qu'un droit, un angle <b>obtus</b> est plus grand (mais moins qu'un demi-tour, 180°).</p>
<p>Astuce : le coin d'une feuille de papier est un angle droit. Pose-le sur l'angle pour comparer.</p>`,
  'aires': `<ul><li>Rectangle : <b>longueur × largeur</b>.</li><li>Carré : <b>côté × côté</b>.</li><li>Triangle rectangle : la moitié du rectangle, donc <b>(côté × côté) ÷ 2</b>.</li></ul>
<p>L'aire se mesure en cm² : le nombre de carrés de 1 cm de côté qu'on peut poser dedans. Ne la confonds pas avec le périmètre, qui mesure le tour en cm.</p>`,
  'conversions-temps': `<p>Le temps ne se compte pas de 10 en 10 : 1 min = <b>60 s</b>, 1 h = <b>60 min</b>, 1 jour = 24 h.</p>
<p>Un <b>siècle</b> dure 100 ans. Le XXIe siècle (21e) va de 2001 à 2100. Pour trouver le siècle d'une année, on prend ses centaines et on ajoute 1 : 1789 → 17 + 1 = XVIIIe siècle (sauf pour les années rondes : 1900 est encore au XIXe).</p>`
});
Object.assign(window.PLUS, {
  /* ---------- CE2 ---------- */
  'nombres-10000': `<p>Au-delà de 1 000, on lit d'abord les <b>milliers</b> : 4 352 = « quatre mille trois cent cinquante-deux ».</p>
<p>« Mille » ne prend jamais de s : trois mille. On laisse un petit espace entre les milliers et les centaines pour bien lire : 4 352.</p>`,
  'encadrer': `<p>Encadrer un nombre entre deux centaines, c'est trouver la centaine juste avant et juste après : 437 est entre <b>400</b> et <b>500</b>.</p>
<p>Il suffit de garder le chiffre des centaines et de mettre des zéros après, puis d'ajouter 100. Pareil avec les milliers : 6 280 est entre 6 000 et 7 000.</p>`,
  'paquets': `<p>Faire des paquets égaux, c'est le début de la <b>division</b>. 23 œufs par boîtes de 6 : 3 boîtes complètes (18 œufs), et il en reste 5.</p>
<p>On écrit : 23 = (6 × 3) + 5. Le reste est toujours plus petit que la taille d'un paquet, sinon on pourrait faire un paquet de plus.</p>`,
  'mesures-ce2': `<ul><li>Masse : le <b>gramme</b> (g) pour les objets légers, le <b>kilogramme</b> (kg) pour les lourds. 1 kg = 1 000 g.</li>
<li>Contenance : le <b>litre</b> (L) et le <b>centilitre</b> (cL). 1 L = 100 cL.</li></ul>
<p>Repères : un litre, c'est une grande bouteille d'eau ; une plaquette de beurre pèse 250 g.</p>`,
  'symetrie': `<p>Une figure a un <b>axe de symétrie</b> quand on peut la plier en deux et que les deux moitiés se superposent exactement, comme les ailes d'un papillon.</p>
<p>Certaines lettres ont un axe vertical (A, M, T), d'autres un axe horizontal (B, C, E, D), certaines les deux (H, O, X), d'autres aucun (F, G, R).</p>`,
  'durees-ce2': `<p>Pour calculer une durée, on compte de l'heure de début jusqu'à l'heure de fin, en passant par les heures rondes : de 14 h 30 à 16 h, c'est 30 min + 1 h = 1 h 30.</p>
<p>N'oublie pas : 1 h = <b>60</b> minutes, une demi-heure = 30 min, un quart d'heure = 15 min.</p>`
});

Object.assign(window.PLUS, {
  /* ---------- nouveaux jeux CP et CM1 ---------- */
  'motifs': `<p>Dans une <b>suite organisée</b>, un motif se répète toujours dans le même ordre (rouge, bleu, rouge, bleu…). Pour trouver le suivant, on cherche le motif, puis on le continue.</p>
<p>Les <b>nombres ordinaux</b> disent la place : 1<sup>er</sup> (premier), 2<sup>e</sup> (deuxième), 3<sup>e</sup> (troisième)… On compte toujours depuis le point de départ.</p>`,
  'deplacements': `<p>Un déplacement se <b>code</b> avec des flèches : chaque flèche fait avancer d'une case (→ à droite, ← à gauche, ↑ vers le haut, ↓ vers le bas).</p>
<p>Astuce : suis le chemin avec le doigt, une flèche après l'autre. C'est aussi la base de la programmation des robots.</p>`,
  'longueurs-cp': `<p>Pour comparer deux longueurs, il faut regarder où chaque objet <b>commence</b> et où il <b>finit</b>. Le plus simple : les aligner sur un même point de départ, comme avec une règle.</p>`,
  'hasard': `<p>Une expérience est <b>aléatoire</b> quand on ne peut pas savoir à l'avance ce qui va sortir (dé, pièce, boule tirée d'un sac).</p>
<ul><li><b>Impossible</b> : cela ne peut pas arriver (obtenir 7 avec un dé à 6 faces).</li>
<li><b>Certain</b> : cela arrive à coup sûr.</li>
<li><b>Une chance sur deux</b> : autant de chances que cela arrive ou non (pile ou face).</li>
<li><b>Probable</b> ou <b>peu probable</b> : beaucoup ou peu de chances.</li></ul>
<p>Plus il y a de boules d'une couleur dans le sac, plus elle a de chances de sortir.</p>`,
  'nombre-cache': `<p>En algèbre, on cherche un <b>nombre inconnu</b>, représenté par un « ? » ou une lettre (n).</p>
<ul><li>Égalité à trou : ? × 100 = 4 700, donc ? = 47.</li>
<li>Programme de calcul : on fait les étapes dans l'ordre (× 5, puis + 3).</li>
<li>Pour retrouver le nombre de départ, on remonte le programme en faisant l'inverse : on enlève ce qu'on a ajouté, puis on divise.</li></ul>`,
  'diviseurs': `<p>Un <b>diviseur</b> de 24 est un nombre qui « tombe juste » dans 24 : 24 = 4 × 6, donc 4 et 6 sont des diviseurs de 24.</p>
<ul><li>Pour trouver tous les diviseurs, on cherche les produits : 1 × 24, 2 × 12, 3 × 8, 4 × 6.</li>
<li>Un <b>multiple commun</b> de 4 et de 6 est dans les deux tables : 12, 24, 36…</li></ul>`,
  'fractions-calc': `<p>Pour additionner deux fractions de <b>même dénominateur</b>, on additionne les numérateurs et on garde le dénominateur : 2/7 + 3/7 = 5/7.</p>
<p>Pour multiplier une fraction par un nombre entier, on multiplie le numérateur : 3 × 2/5 = 6/5 (6 parts de 1/5).</p>`,
  'milliemes': `<p>Après la virgule, on trouve les <b>dixièmes</b>, puis les <b>centièmes</b>, puis les <b>millièmes</b> : dans 4,382, le 3 vaut 3 dixièmes, le 8 vaut 8 centièmes et le 2 vaut 2 millièmes.</p>
<p>1 millième = 1/1 000 = 0,001. Pour comparer, on regarde chiffre par chiffre à partir de la gauche : 2,5 > 2,491.</p>`,
  'parentheses': `<p>Dans un calcul sans parenthèses, la <b>multiplication passe avant</b> l'addition et la soustraction : 2 + 3 × 4 = 2 + 12 = 14.</p>
<p>Les <b>parenthèses</b> passent avant tout : (2 + 3) × 4 = 5 × 4 = 20.</p>`,
  'problemes-cm2': `<ul><li><b>Fois plus</b> : on multiplie ; <b>fois moins</b> : on divise.</li>
<li><b>Combinaisons</b> : 3 hauts et 4 bas donnent 3 × 4 = 12 tenues.</li>
<li><b>Boîtes</b> : s'il reste des objets après la division, il faut une boîte de plus.</li></ul>`,
  'aires-unites': `<p>1 m² est un carré de 1 m de côté, soit 10 dm sur 10 dm : <b>1 m² = 100 dm²</b>. De même, 1 dm² = 100 cm² et 1 cm² = 100 mm².</p>
<p>Pour les aires, on multiplie donc par <b>100</b> à chaque unité (et non par 10 comme pour les longueurs). 1 km² = 1 000 000 m².</p>`,
  'issues': `<p>Les <b>issues</b> d'une expérience sont tous les résultats possibles. Un dé à 6 faces a 6 issues : 1, 2, 3, 4, 5, 6.</p>
<p>Le hasard n'a pas de mémoire : après 5 « pile », « face » a toujours une chance sur deux de sortir.</p>`,
  'diagramme-circulaire': `<p>Dans un <b>diagramme circulaire</b>, le disque entier représente tout le monde. Une part grande comme la moitié du disque représente la moitié des personnes.</p>
<p>Pour trouver le nombre : le quart de 40, c'est 40 ÷ 4 = 10.</p>`,
  'voisins': `<p>Le nombre qui vient juste <b>après</b>, c'est le nombre + 1 : après 39, il y a 40. Juste <b>avant</b>, c'est le nombre − 1 : avant 40, il y a 39.</p>
<p>Entre 48 et 50, il y a 49 : on récite la comptine des nombres.</p>`,
  'lire-nombres': `<p>Pour écrire un nombre entendu ou lu en lettres, on cherche d'abord les <b>dizaines</b> (vingt = 2 dizaines, trente = 3, quarante = 4, cinquante = 5, soixante = 6), puis les <b>unités</b>.</p>
<p>Quarante-deux = 4 dizaines et 2 unités = 42. Attention aux nombres de 11 à 16 : onze, douze, treize, quatorze, quinze, seize.</p>`,
  'regle-cp': `<p>Pour mesurer avec une règle, on place le <b>0</b> au début de l'objet, puis on lit le nombre au bout. Chaque grand trait marque 1 centimètre (cm).</p>`,
  'gauche-droite': `<p>Sur une image, la gauche et la droite se lisent comme quand on lit une ligne : on commence à gauche et on va vers la droite.</p>`,
  'partage-cp': `<p><b>Partager</b> équitablement, c'est donner la même quantité à chacun : on distribue un par un, chacun son tour, jusqu'à ce qu'il n'en reste plus.</p>
<p><b>Faire des paquets</b> : 3 paquets de 4, c'est 4 + 4 + 4 = 12.</p>`,
  'solides-cp': `<ul><li>Le <b>cube</b> : 6 faces carrées, toutes pareilles (un dé).</li><li>Le <b>pavé</b> : 6 faces rectangulaires (une brique, un carton).</li><li>La <b>boule</b> : toute ronde, elle roule (un ballon).</li></ul>`,
  'balance-cp': `<p>Sur une balance à deux plateaux, le plateau qui <b>descend</b> porte l'objet le plus <b>lourd</b> ; celui qui <b>monte</b> porte le plus <b>léger</b>. Si les plateaux sont à la même hauteur, les deux objets ont la même masse.</p>`,
  /* ---------- CE1 et CE2 (06/12 soir) ---------- */
  'fraction-ce1': `<p>Pour parler d'une <b>fraction</b>, on partage une unité (une tarte, une bande) en <b>parts égales</b>.</p>
<ul><li>En 2 parts égales : chaque part est <b>un demi</b> (½), la moitié.</li><li>En 3 parts : <b>un tiers</b> (⅓). En 4 parts : <b>un quart</b> (¼).</li></ul>
<p>Attention : plus on fait de parts, plus chaque part est <b>petite</b>. Un quart est plus petit qu'un demi !</p>`,
  'multiplier-sens': `<p>Quand on a plusieurs paquets <b>tous pareils</b>, on peut ajouter : 4 + 4 + 4 = 12.</p>
<p>On peut aussi dire « 3 fois 4 » et écrire <b>3 × 4 = 12</b> : 3 paquets de 4. C'est la <b>multiplication</b>, une addition répétée plus rapide.</p>`,
  'comparer-1000': `<p>Pour comparer deux nombres à 3 chiffres, on regarde d'abord les <b>centaines</b> : 512 &gt; 498, car 5 centaines, c'est plus que 4.</p>
<p>Si les centaines sont pareilles, on regarde les <b>dizaines</b>, puis les <b>unités</b>.</p>
<p>Le signe <b>&lt;</b> veut dire « est plus petit que », <b>&gt;</b> « est plus grand que », <b>=</b> « est égal à ». La pointe montre toujours le plus petit.</p>`,
  'problemes-ce1': `<p>Un problème en deux étapes se résout <b>une étape à la fois</b> :</p>
<ul><li>Je lis l'histoire en entier et je cherche la question.</li><li>Je fais le premier calcul (par exemple ce qu'on gagne), puis le deuxième (ce qu'on perd).</li><li>Je vérifie que ma réponse a du sens.</li></ul>
<p>Un petit schéma aide : une barre pour le départ, des flèches pour ce qui arrive ou part.</p>`,
  'calendrier': `<p>Une <b>semaine</b> a 7 jours : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche. Après dimanche, on recommence à lundi.</p>
<p>Une <b>année</b> a 12 mois : janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.</p>
<p>Astuce des poings : sur tes poings fermés, chaque bosse est un mois de 31 jours, chaque creux un mois plus court.</p>`,
  'figures-ce1': `<ul><li>Le <b>carré</b> : 4 côtés de même longueur et 4 angles droits.</li><li>Le <b>rectangle</b> : 4 angles droits, les côtés opposés ont la même longueur.</li><li>Le <b>triangle rectangle</b> : 3 côtés et 1 angle droit.</li></ul>
<p>On vérifie un angle droit avec le coin de l'<b>équerre</b>. Le carré est un rectangle particulier, avec ses 4 côtés égaux.</p>`,
  'tableau-ce1': `<p>Pour lire un <b>tableau</b>, on cherche d'abord la bonne <b>colonne</b> (ou la bonne ligne), puis on lit le nombre dans la case.</p>
<p>Le titre sous le tableau dit de quoi on parle : livres, élèves, points…</p>`,
  'fractions-ajouter-ce2': `<p>Pour ajouter des fractions qui ont le même nombre du bas, on ajoute seulement les nombres du haut : 1/4 + 2/4 = 3/4.</p>`,
  'calcul-malin-ce2': `<p>Pour calculer de tête, on passe par un nombre rond : ajouter 38, c'est ajouter 40 puis enlever 2. Multiplier par 4, c'est doubler deux fois.</p>`,
  'diviser-decimal-cm2': `<p>Pour diviser un décimal par un nombre entier, on peut compter en dixièmes : 7,5 ÷ 3, c'est 75 dixièmes ÷ 3 = 25 dixièmes, soit 2,5.</p>`,
  'suites-cm2': `<p>Pour continuer une suite, on cherche comment on passe d'un nombre au suivant : on ajoute, on multiplie, ou l'écart grandit.</p>`,
  'fractions-regle': `<p>Sur une règle, l'<b>unité</b> va de 0 à 1. Si on la partage en 4 parts égales, chaque petit trait avance d'<b>un quart</b>.</p>
<p>La flèche à 3 traits du 0 montre <b>3/4</b> (trois quarts). Au trait 4, on arrive à 4/4 = 1. Après 1, on continue : 5/4, 6/4…</p>
<p>Le nombre du bas (dénominateur) dit en combien de parts on coupe l'unité ; celui du haut (numérateur) combien on en prend.</p>`,
  'euros-centimes': `<p><b>1 euro = 100 centimes.</b></p>
<p>On écrit les euros, une virgule, puis <b>toujours 2 chiffres</b> pour les centimes : 3 € et 45 c = 3,45 € ; 3 € et 5 c = <b>3,05 €</b> (pas 3,5 €, qui veut dire 3 € et 50 c).</p>`,
  'fois10-ce2': `<p>Multiplier par <b>10</b> : les unités deviennent des dizaines, les dizaines des centaines… On écrit un 0 à droite : 37 × 10 = 370.</p>
<p>Multiplier par <b>100</b> : on écrit deux 0 à droite : 37 × 100 = 3 700.</p>
<p>Dans 370, il y a 37 dizaines en tout.</p>`,
  'ranger-10000': `<p>Pour comparer des nombres à 4 chiffres, on regarde d'abord les <b>milliers</b>, puis les centaines, les dizaines et les unités.</p>
<p>4 527 et 4 572 ont les mêmes milliers et les mêmes centaines : on compare les dizaines (2 &lt; 7), donc 4 527 &lt; 4 572.</p>`,
  'perimetre-ce2': `<p>Le <b>périmètre</b>, c'est la longueur du <b>tour</b> d'une figure : on ajoute les longueurs de tous ses côtés.</p>
<p>Rectangle de 6 cm sur 4 cm : 6 + 4 + 6 + 4 = 20 cm. Le périmètre se mesure en cm ou en m, comme une longueur.</p>`,
  'problemes-ce2': `<p>Quelle opération choisir ?</p>
<ul><li>Plusieurs fois la même quantité : <b>multiplication</b> (5 boîtes de 6 œufs : 5 × 6).</li><li>Partager en parts égales ou faire des groupes : on cherche combien de fois (<b>division</b>, 24 ÷ 4 = 6).</li><li>Ce qui reste : <b>soustraction</b>.</li></ul>`,
  'angle-droit': `<p>Un <b>angle droit</b> a la forme exacte du coin de l'équerre (ou d'une feuille).</p>
<ul><li>Plus fermé que l'équerre : angle <b>aigu</b> (plus petit qu'un angle droit).</li><li>Plus ouvert : angle <b>obtus</b> (plus grand qu'un angle droit).</li></ul>
<p>Sur une figure, un petit carré marque l'angle droit.</p>`,
});
/* ---------- Résolution de problèmes (07/12/2026) ---------- */
Object.assign(window.PLUS, {
  'pb-calcul-cp': `<p>Avant de calculer, on se demande : <b>qu'est-ce qu'on cherche ?</b></p>
<ul><li>On réunit, on reçoit, « en tout » : on <b>ajoute</b> (+).</li><li>On perd, on mange, ou on cherche ce qu'il y avait <b>avant</b> : on <b>enlève</b> (−).</li></ul>
<p>Attention aux pièges : « il gagne 3 billes, maintenant il en a 10 ; combien en avait-il avant ? », c'est 10 − 3, même s'il gagne !</p>`,
  'pb-bus-cp': `<p>Un problème en <b>deux étapes</b> : on fait un calcul, puis un autre avec le résultat.</p>
<p>Ceux qui <b>montent</b> s'ajoutent (+), ceux qui <b>descendent</b> s'enlèvent (−). On peut dessiner le bus et des ronds pour les passagers.</p>`,
  'pb-boutique-cp': `<p>Pour payer deux objets, on <b>ajoute</b> les prix. Pour savoir ce qui reste dans le porte-monnaie, on <b>enlève</b> le prix.</p>
<p>Plusieurs objets au même prix : on ajoute plusieurs fois le même nombre, 3 + 3 + 3 = 9.</p>`,
  'pb-pattes-cp': `<p>Quand chaque objet a <b>le même nombre</b> de pattes, de roues ou d'oreilles, on compte par groupes : 4, 8, 12, 16…</p>
<p>Et dans l'autre sens, on fait des paquets : 12 pattes de poules, c'est 6 poules, car 2 + 2 + 2 + 2 + 2 + 2 = 12.</p>`,
  'pb-barres-ce1': `<p>Le <b>schéma en barres</b> aide à choisir le calcul : la grande barre est <b>le tout</b>, les petites barres sont <b>les parties</b>.</p>
<ul><li>On cherche le tout : on <b>ajoute</b> les parties.</li><li>On cherche une partie : on <b>enlève</b> l'autre partie au tout.</li></ul>`,
  'pb-comparer-ce1': `<p>« De plus » et « de moins » comparent deux quantités. On dessine deux barres : la différence, c'est le bout qui dépasse.</p>
<ul><li>Il en a 20 <b>de plus</b> : on ajoute 20.</li><li>Il en a 20 <b>de moins</b> : on enlève 20.</li><li><b>Combien de plus ?</b> On cherche l'écart : le grand moins le petit.</li></ul>
<p>Piège : « Léo a 50 billes, c'est 20 de plus que Lucie » : c'est Lucie qui en a moins, 50 − 20 = 30.</p>`,
  'pb-calcul-ce1': `<p>Trois questions pour choisir l'opération :</p>
<ul><li>Ça augmente ou on réunit : <b>addition</b>.</li><li>Ça diminue, on cherche ce qui reste ou l'écart : <b>soustraction</b>.</li><li>On répète des paquets tous pareils (boîtes, rangées) : <b>multiplication</b>.</li></ul>`,
  'pb-mixtes-ce1': `<p>Un problème <b>mixte</b> mélange une multiplication et une addition ou une soustraction. On écrit d'abord ce qu'on cherche à chaque étape.</p>
<p>Exemple : 4 cahiers à 3 €, payés avec 20 € : d'abord le prix (4 × 3 = 12 €), puis la monnaie (20 − 12 = 8 €).</p>`,
  'pb-mystere-ce1': `<p>Pour retrouver le nombre de départ, on fait <b>le chemin à l'envers</b> avec l'opération contraire :</p>
<ul><li>+ 25 devient − 25, et − 25 devient + 25.</li><li>Le double devient la moitié.</li></ul>
<p>On vérifie toujours en refaisant le chemin dans le bon sens.</p>`,
  'pb-barres-cm1': `<p>Le <b>schéma en barres</b> transforme le problème en parts égales.</p>
<ul><li>« 3 fois plus » : 1 part pour l'un, 3 parts pour l'autre, donc 4 parts en tout.</li><li>« 10 de plus » : on retire d'abord les 10, puis on partage le reste en 2 parts égales.</li></ul>
<p>Une fois la valeur d'une part trouvée, tout le reste se calcule.</p>`,
  'pb-etapes-cm1': `<p>Pour un problème à plusieurs étapes, on se pose des <b>questions intermédiaires</b> : combien coûtent les cahiers ? Combien en tout ? Combien rend-on ?</p>
<p>Avec les euros et les centimes, on aligne les virgules : 10,00 − 7,95 = 2,05.</p>`,
  'pb-denombrer-cm1': `<p><b>Dénombrer</b>, c'est compter toutes les possibilités sans en oublier ni en compter deux fois : on les écrit dans l'ordre, ou on fait un arbre.</p>
<p><b>Optimiser</b>, c'est trouver le minimum ou le maximum : s'il reste des invités, il faut une table de plus, même si elle n'est pas pleine.</p>`,
  'pb-fraction-cm1': `<p>Pour prendre une fraction d'une quantité, on <b>partage</b> puis on <b>prend</b> :</p>
<ul><li>Le quart de 20 : 20 ÷ 4 = 5.</li><li>Les 3/4 de 20 : 3 fois le quart, 3 × 5 = 15.</li></ul>
<p>Ce qui reste : on enlève la part prise au tout.</p>`,
  'pb-detective-cm1': `<p>Un bon détective <b>trie les informations</b> : certaines servent à répondre, d'autres non (l'âge, l'heure, la taille…).</p>
<p>Et il vérifie que la réponse est <b>plausible</b> : un enfant de 30 kg, oui ; de 300 kg, non ! Connaître quelques mesures repères aide beaucoup.</p>`,
  'pb-barres-cm2': `<p>Avec les fractions, la barre est coupée en parts égales : si on dépense les 2/5, il reste 3 parts sur 5.</p>
<p>On trouve la valeur d'<b>une part</b> (ce qui reste ÷ nombre de parts qui restent), puis le tout.</p>`,
  'pb-etapes-cm2': `<p>On note les résultats intermédiaires avec leur unité (€, m, min). Pour les durées : 60 min = 1 h, alors 85 min = 1 h 25 min (et pas 1 h 85 !).</p>
<p>Avec les décimaux, multiplier par un entier revient à ajouter plusieurs fois : 3 × 1,25 = 3,75.</p>`,
  'pb-tarifs-cm2': `<p>Un tarif « prix fixe + prix par unité » s'écrit avec une formule : prix = 3 + 2 × N. On calcule d'abord la multiplication.</p>
<p>Pour revenir en arrière (combien de kilomètres ?), on enlève le prix fixe puis on divise.</p>`,
  'pb-optim-cm2': `<p>Pour comparer deux lots, on calcule le <b>prix d'une seule unité</b> (prix ÷ quantité).</p>
<p>Au minimum (cars, boîtes) : s'il reste quelqu'un, il faut un car de plus. Au maximum (places, caisses) : on garde seulement les paquets complets.</p>`,
  'pb-ordre-cm2': `<p>Avant de calculer, on <b>estime</b> : 398 × 5, c'est à peu près 400 × 5 = 2 000. Si on trouve 20 000, il y a une erreur.</p>
<p>Mesures repères : une porte mesure 2 m, un étage 3 m, une bouteille d'eau 1,5 L, un enfant de 10 ans environ 30 kg.</p>`,
  'pb-barres-ce2': `<p>On dessine le <b>tout</b> (la grande barre) et ses <b>parties</b>. Si on cherche le tout, on ajoute les parties. Si on cherche une partie, on enlève les autres au tout.</p>
<p>Pour comparer, on dessine deux barres l'une sous l'autre : l'<b>écart</b> se trouve par une soustraction.</p>`,
  'pb-fois-ce2': `<p>« 3 fois plus » : on <b>multiplie</b> par 3. « 3 fois moins » : on <b>partage</b> en 3 parts égales.</p>
<p>Sur le schéma, la grande barre est faite de plusieurs petites barres identiques : 4 × 6 = 24, donc 24, c'est 4 fois plus que 6.</p>`,
  'pb-partage-ce2': `<p><b>Partager</b> (combien chacun ?) et <b>grouper</b> (combien de paquets ?), c'est chercher combien de fois un nombre est dans un autre : 24 = 6 × 4.</p>
<p>S'il reste des objets, c'est le <b>reste</b>. Pour transporter tout le monde, il faut parfois une voiture de plus pour ceux qui restent.</p>`,
  'pb-etapes-ce2': `<p>Un problème à deux étapes cache une <b>question intermédiaire</b> : « Combien coûtent les cahiers ? » avant « Combien me rend-on ? ».</p>
<p>On écrit chaque calcul avec son unité (€, min) et on vérifie que la réponse est vraisemblable.</p>`,
  'pb-calcul-ce2': `<p>On ajoute quand on <b>réunit</b> ou qu'on <b>en ajoute</b>, on soustrait quand on <b>enlève</b> ou qu'on cherche un <b>écart</b>.</p>
<p>On multiplie pour des <b>groupes identiques</b> (5 paquets de 12) et on divise pour <b>partager</b> ou <b>faire des paquets</b>.</p>`,
  /* ---------- 6e (08/12/2026) ---------- */
  'decimaux-6e': `<p>Pour comparer deux décimaux, on compare d'abord la <b>partie entière</b>, puis les <b>dixièmes</b>, puis les <b>centièmes</b>… Le nombre de chiffres après la virgule ne compte pas : <b>2,7 &gt; 2,15</b>, car 7 dixièmes &gt; 1 dixième.</p>
<p>Astuce : on complète avec des zéros pour avoir autant de chiffres : 2,700 et 2,150.</p>`,
  'produit-decimaux-6e': `<p>On multiplie <b>sans les virgules</b>, puis on place la virgule : le résultat a <b>autant de chiffres après la virgule</b> que les deux nombres réunis.</p>
<p>0,3 × 0,2 : 3 × 2 = 6, et 1 + 1 = 2 chiffres après la virgule → <b>0,06</b>. Multiplier par un nombre plus petit que 1 donne un résultat plus petit.</p>`,
  'fractions-6e': `<p>Pour additionner ou soustraire des fractions, il faut le <b>même dénominateur</b>. On transforme l'une d'elles : 1/2 = 2/4 (on multiplie en haut et en bas par 2).</p>
<p>Ensuite, on additionne les <b>numérateurs</b> et on garde le dénominateur : 2/4 + 1/4 = 3/4.</p>`,
  'angles-triangle-6e': `<p>Dans <b>tout triangle</b>, la somme des trois angles fait <b>180°</b>.</p>
<p>Triangle rectangle : 90° + les deux autres = 180°, donc les deux angles aigus font 90° ensemble. Triangle équilatéral : 3 angles de 60°. Triangle isocèle : deux angles égaux.</p>`,
  'retour-unite-6e': `<p>Le <b>retour à l'unité</b> : on cherche d'abord la valeur pour <b>un seul</b> (division), puis on multiplie pour le nombre voulu.</p>
<p>5 croissants coûtent 6 € : 1 croissant coûte 6 ÷ 5 = 1,20 €, donc 7 croissants coûtent 7 × 1,20 = 8,40 €.</p>`,
  'probabilites-6e': `<p>Quand toutes les issues ont la même chance, la <b>probabilité</b> d'un événement = <b>nombre de cas favorables ÷ nombre de cas possibles</b>.</p>
<p>3 boules rouges sur 10 boules : probabilité 3/10. Une probabilité est toujours entre <b>0</b> (impossible) et <b>1</b> (certain).</p>`,
  'programme-calcul-6e': `<p>Un <b>programme de calcul</b> enchaîne des opérations. Pour retrouver le nombre de départ, on le remonte <b>à l'envers</b> avec les opérations contraires : − à la place de +, ÷ à la place de ×.</p>
<p>On peut l'écrire avec une lettre : n × 3 + 5. C'est le début de l'algèbre.</p>`,
  'volume-6e': `<p>Le <b>volume</b> mesure la place occupée. Un cube de 1 cm de côté a un volume de <b>1 cm³</b>.</p>
<p>Pour un pavé, on compte les cubes d'une couche (longueur × largeur), puis on multiplie par le nombre de couches (hauteur).</p>`,
});

/* 11/12/2026 : nouveaux jeux CP et CM1 */
Object.assign(window.PLUS, {
  'compter-par-cp': `<p>De <b>2 en 2</b> : 0, 2, 4, 6, 8, 10… on saute un nombre à chaque fois. De <b>10 en 10</b> : 3, 13, 23, 33… seul le chiffre des <b>dizaines</b> change. À <b>rebours</b> : 20, 19, 18… on enlève 1 à chaque fois.</p>`,
  'ranger-cp': `<p>Pour ranger des nombres, on regarde d'abord le chiffre des <b>dizaines</b> : 52 est plus grand que 39, car 5 dizaines, c'est plus que 3 dizaines. Si les dizaines sont pareilles, on regarde les <b>unités</b> : 45 est plus grand que 42.</p>`,
  'metre-cp': `<p><b>1 mètre = 100 centimètres.</b> On mesure les petits objets (crayon, gomme, main) en <b>centimètres</b> avec une règle, et les grandes longueurs (porte, classe, cour) en <b>mètres</b>. Repère : une porte mesure environ 2 m, un grand pas d'adulte environ 1 m.</p>`,
  'solides-cm1': `<p>Le <b>cube</b> : 6 faces carrées. Le <b>pavé droit</b> : 6 faces rectangulaires. La <b>pyramide</b> : une base et des faces triangulaires qui se rejoignent au sommet. Le <b>prisme droit</b> : deux bases identiques et parallèles, reliées par des rectangles.</p>
<p>Le <b>cylindre</b> (deux disques), le <b>cône</b> (un disque et une pointe) et la <b>boule</b> ont une surface courbe : ils roulent.</p>`,
  'arrondi-cm1': `<p>La <b>partie entière</b> de 7,6 est 7 : c'est le nombre avant la virgule. 7,6 est entre 7 et 8 : 7 &lt; 7,6 &lt; 8.</p>
<p>Pour l'<b>arrondi à l'unité</b>, on regarde le chiffre des dixièmes : 5 ou plus, on prend l'entier du dessus (7,6 → 8) ; moins de 5, on garde la partie entière (7,3 → 7).</p>`,
  'angles-cm1': `<p>Un angle a un <b>sommet</b> et deux <b>côtés</b>. Dans l'angle noté ABC, le sommet est la lettre du milieu : B.</p>
<p>Pour comparer deux angles, on regarde l'<b>écartement</b> des côtés, jamais leur longueur. On peut vérifier avec un <b>gabarit</b> en papier calque, ou avec l'équerre pour l'angle droit.</p>`,
  'horloge-cm1': `<p>La <b>petite aiguille</b> montre les heures : quand elle est entre 3 et 4, il est 3 h passées. La <b>grande aiguille</b> montre les minutes : 5 minutes par chiffre (sur le 4 : 20 minutes), puis 1 minute par petit trait.</p>`
});
/* 11/12/2026 : CE1 et CM1, 2e et 3e trimestres */
Object.assign(window.PLUS, {
  'prix-virgule-ce1': `<p>Un prix s'écrit avec une <b>virgule</b> : les <b>euros</b> avant, les <b>centimes</b> après, toujours avec deux chiffres. 3 euros et 50 centimes = 3,50 € ; 3 euros et 5 centimes = 3,05 €.</p>
<p>100 centimes = 1 euro. Pour comparer deux prix, on regarde d'abord les euros, puis les centimes.</p>`,
  'fractions-comparer-ce1': `<p>Avec le <b>même dénominateur</b> (des parts de même taille), la plus grande fraction est celle qui a le plus de parts : 3/5 > 2/5.</p>
<p>Avec le <b>même numérateur</b>, plus on coupe en parts nombreuses, plus elles sont petites : 1/3 > 1/4. Une unité entière, c'est 4/4, 5/5… Pour ajouter des fractions de même dénominateur, on ajoute les parts : 1/5 + 2/5 = 3/5.</p>`,
  'masses-ce1': `<p>On pèse les objets légers en <b>grammes (g)</b> et les objets lourds en <b>kilogrammes (kg)</b>.</p>
<p><b>1 kg = 1 000 g.</b> Une pomme pèse environ 150 g ; un enfant de CE1, environ 25 kg.</p>`,
  'heures-minutes-ce1': `<p><b>1 h = 60 min.</b> Une demi-heure = 30 min ; un quart d'heure = 15 min.</p>
<p>Pour trouver une durée, on avance sur l'horloge de l'heure du début jusqu'à l'heure de la fin. Après 12 h (midi), c'est l'après-midi : 15 h = 3 heures de l'après-midi.</p>`,
  'pair-impair-ce1': `<p>Un nombre est <b>pair</b> si on peut le partager en paires sans reste : il finit par 0, 2, 4, 6 ou 8. Sinon il est <b>impair</b> : il finit par 1, 3, 5, 7 ou 9.</p>
<p>Pour trouver la <b>moitié</b> d'un nombre pair, on peut le décomposer : 46 = 40 + 6, la moitié de 40 est 20, la moitié de 6 est 3, donc la moitié de 46 est 23.</p>`,
  'decomposer-fois-ce1': `<p>Pour calculer 14 × 3, on <b>décompose</b> 14 en 10 + 4 : 10 × 3 = 30 et 4 × 3 = 12, puis on ajoute : 30 + 12 = 42.</p>`,
  'nombres-6-chiffres-cm1': `<p>On lit les grands nombres par <b>classes de trois chiffres</b> : la classe des mille, puis la classe des unités. 452 718 se lit « quatre cent cinquante-deux mille sept cent dix-huit ».</p>
<p>Dans 452 718, il y a <b>452 milliers</b> en tout ; le chiffre des dizaines de mille est 5.</p>`,
  'multiplier-decimal-cm1': `<p>Pour multiplier un nombre décimal par un entier, on peut compter en <b>dixièmes</b> ou en <b>centièmes</b> : 2,5 = 25 dixièmes ; 25 × 3 = 75 dixièmes = 7,5.</p>
<p>On vérifie toujours l'<b>ordre de grandeur</b> : 2,5 × 3, c'est entre 2 × 3 = 6 et 3 × 3 = 9.</p>`,
  'calcul-malin-cm1': `<p><b>× 4</b> : le double du double. <b>× 8</b> : le double, trois fois de suite. <b>× 5</b> : multiplier par 10, puis prendre la moitié (36 × 5 = 360 ÷ 2 = 180).</p>`,
  'aire-carreaux-cm1': `<p>L'<b>aire</b> mesure la surface ; le <b>périmètre</b> mesure le tour. Sur un quadrillage de 1 cm, chaque carreau a une aire de <b>1 cm²</b>.</p>
<p>Un triangle rectangle tracé sur le quadrillage est la moitié d'un rectangle : on compte le rectangle, puis on prend la moitié.</p>`,
  'fractions-ajouter-cm1': `<p>Avec le même dénominateur, on ajoute ou on soustrait les <b>numérateurs</b> et on garde le dénominateur : 2/5 + 1/5 = 3/5.</p>
<p>1 = 8/8, donc 1 − 3/8 = 5/8. Et 7/4 = 4/4 + 3/4 = 1 + 3/4.</p>`
});
/* Résoudre pas à pas (15/12/2026) : la démarche d'une enseignante de GS-CP, en quatre étapes */
(function () {
  var base = `<p>Pour résoudre un problème, on avance <b>pas à pas</b> :</p>
<p>1. <b>Trier</b> : on garde seulement les nombres utiles. Un problème peut contenir un nombre qui ne sert à rien (l'âge, l'heure…).<br>
2. <b>Chercher</b> : on relit la question, c'est elle qui dit ce qu'on cherche.<br>
3. <b>Schéma</b> : on dessine l'histoire, et on met un point d'interrogation à la place de ce qu'on cherche.<br>
4. <b>Calcul</b> : le schéma aide à choisir le calcul.</p>`;
  var cp = `<p>Le <b>tout</b>, c'est l'ensemble ; les <b>parties</b>, ce sont les morceaux. On cherche le tout : on ajoute les parties. On cherche une partie : on enlève l'autre partie au tout. Dans un <b>partage équitable</b>, chacun reçoit le même nombre.</p>`;
  var ce = `<p>Le <b>tout</b> et ses <b>parties</b> : on ajoute pour trouver le tout, on soustrait pour trouver une partie. <b>Partage équitable</b> : des parts égales. <b>Partage inégal</b> : on enlève d'abord ce que l'un a de plus, puis on partage en deux. <b>Comparaison</b> : une barre par personne, les pointillés montrent l'écart.</p>`;
  var fin = `<p class="petit">Le point n'est gagné que si toutes les étapes sont réussies du premier coup. À la fin, « Mes étapes » montre l'étape qui coince, et l'adulte voit la réussite par type de problème.</p>`;
  window.PLUS['pb-pasapas-cp'] = base + cp + fin;
  ['ce1', 'ce2', 'cm1', 'cm2'].forEach(function (n) { window.PLUS['pb-pasapas-' + n] = base + ce + fin; });
})();
