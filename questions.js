// Une question par ligne : thème|question|bonne réponse|mauvaises réponses…|le savais-tu (facultatif, après un double ||)
// Thèmes : a animaux, s sciences, e nature et espace, n corps humain, k calcul et logique, g tour du monde, h histoire, c livres et légendes, r peinture et arts, m musique, p films et séries, d dessins animés et BD, j jeux, v sport, u cuisine
window.QUESTIONS = {
petits: `
a|Quel animal fait « meuh » ?|🐄 La vache|🐑 Le mouton|🐷 Le cochon
a|Quel animal a une très longue trompe ?|🐘 L'éléphant|🦁 Le lion|🐻 L'ours
a|Quel animal fabrique le miel ?|🐝 L'abeille|🦋 Le papillon|🐜 La fourmi
a|Quel animal a un très long cou ?|🦒 La girafe|🐢 La tortue|🐰 Le lapin
a|Quel animal vit dans l'eau ?|🐟 Le poisson|🐔 La poule|🐴 Le cheval
a|Quel animal pond des œufs ?|🐔 La poule|🐶 Le chien|🐱 Le chat
a|Quel animal porte sa coquille sur le dos ?|🐌 L'escargot|🐭 La souris|🐸 La grenouille
a|Qui est le bébé de la poule ?|🐥 Le poussin|🐑 L'agneau|🐶 Le chiot
a|Quel animal a des rayures noires et blanches ?|🦓 Le zèbre|🐘 L'éléphant|🐒 Le singe
a|Combien de pattes a un chien ?|4|2|8
a|Quel animal fait « miaou » ?|🐱 Le chat|🐶 Le chien|🦆 Le canard
a|Quel animal saute et fait « coâ » ?|🐸 La grenouille|🐄 La vache|🦁 Le lion
a|Quel animal donne la laine ?|🐑 Le mouton|🐷 Le cochon|🐔 La poule
a|Quel animal grimpe aux arbres et saute de branche en branche ?|🐒 Le singe|🐟 Le poisson|🐄 La vache
a|Que devient la chenille ?|🦋 Un papillon|🐸 Une grenouille|🐭 Une souris
a|Quel animal a huit bras et vit dans la mer ?|🐙 La pieuvre|🐬 Le dauphin|🦀 Le crabe
a|Où dorment les oisillons ?|🪺 Dans un nid|🛏️ Dans un lit|📦 Dans un carton
a|Quel animal fait « ouaf » ?|🐶 Le chien|🐱 Le chat|🐮 La vache
a|Quel animal fait « cocorico » ?|🐓 Le coq|🦆 Le canard|🐷 Le cochon
a|Quel animal fait « hi-han » ?|🐴 L'âne|🐑 Le mouton|🐐 La chèvre
a|Quel animal est le roi de la savane dans les histoires ?|🦁 Le lion|🐭 La souris|🐰 Le lapin
a|Quel animal a de grandes oreilles et adore les carottes dans les histoires ?|🐰 Le lapin|🐍 Le serpent|🐟 Le poisson
a|Quel animal avance sans pattes, en ondulant ?|🐍 Le serpent|🐴 Le cheval|🐶 Le chien
a|Quel animal roux a une belle queue touffue et aime les noisettes ?|🐿️ L'écureuil|🐊 Le crocodile|🐧 Le manchot
a|Quel animal a des piquants sur le dos ?|🦔 Le hérisson|🐱 Le chat|🐸 La grenouille
s|Qu'est-ce qui est très froid ?|🧊 Un glaçon|🔥 Le feu|☀️ Le soleil
s|Qu'est-ce qui est le plus lourd ?|🐘 Un éléphant|🐜 Une fourmi|🪶 Une plume
s|Qu'est-ce qui attire les trombones en métal ?|🧲 Un aimant|🧽 Une éponge|🪵 Un bout de bois
s|Que devient l'eau quand il fait très froid ?|🧊 De la glace|🔥 Du feu|☁️ De la fumée
s|Avec quoi voit-on les petites choses en plus gros ?|🔎 Une loupe|✂️ Des ciseaux|🥄 Une cuillère
e|Que voit-on dans le ciel la nuit ?|🌙 La lune|🌈 L'arc-en-ciel|☀️ Le soleil
e|De quelle couleur est l'herbe ?|🟢 Verte|🔴 Rouge|🔵 Bleue
e|Qu'est-ce qui tombe du ciel quand il pleut ?|💧 De l'eau|🍃 Des feuilles|⭐ Des étoiles
e|En quelle saison fait-on un bonhomme de neige ?|⛄ En hiver|☀️ En été|🌷 Au printemps
e|Qu'est-ce qui pousse sur un pommier ?|🍎 Des pommes|🍌 Des bananes|🍓 Des fraises
e|Qu'est-ce qui nous éclaire pendant la journée ?|☀️ Le soleil|🌙 La lune|🕯️ Une bougie
e|Que voit-on dans le ciel quand il y a de la pluie et du soleil ?|🌈 Un arc-en-ciel|❄️ De la neige|🌙 La lune
e|Que faut-il à une plante pour pousser ?|💧 De l'eau|🍬 Des bonbons|🧦 Des chaussettes
e|Quand voit-on le mieux les étoiles ?|🌙 La nuit|☀️ À midi|🥐 Au petit déjeuner
n|Avec quoi sent-on les odeurs ?|👃 Le nez|👂 Les oreilles|✋ Les mains
n|Combien as-tu de doigts sur une main ?|5|3|10
n|Avec quoi entend-on les sons ?|👂 Les oreilles|👃 Le nez|👀 Les yeux
n|Avec quoi se brosse-t-on les dents ?|🪥 Une brosse à dents|🧹 Un balai|🖌️ Un pinceau
n|Avec quoi goûte-t-on les aliments ?|👅 La langue|👂 Les oreilles|🦶 Les pieds
n|Combien as-tu d'yeux ?|2|1|4
k|Combien font 2 + 1 ?|3|2|5
k|Combien font 2 + 2 ?|4|3|5
k|Quelle forme a un ballon de football ?|⚪ Rond|🔺 Triangle|🟥 Carré
k|Combien de côtés a un triangle ?|3|4|2
k|Qu'est-ce qui vient juste après 5 ?|6|4|8
k|Combien font 3 + 1 ?|4|2|6
g|Qu'est-ce qui roule sur des rails ?|🚂 Le train|⛵ Le bateau|🚗 La voiture
g|Qu'est-ce qui vole dans le ciel ?|✈️ L'avion|🚲 Le vélo|🚜 Le tracteur
g|Qu'est-ce qui flotte sur la mer ?|⛵ Le bateau|🚌 Le bus|🚂 Le train
g|Où trouve-t-on beaucoup de sable ?|🏖️ À la plage|🏫 En classe|🛁 Dans la baignoire
g|Qui éteint les incendies ?|🚒 Les pompiers|👩‍🍳 Les cuisiniers|👩‍🏫 Les maîtresses
g|À quel feu les voitures doivent-elles s'arrêter ?|🔴 Au feu rouge|🟢 Au feu vert|🔵 Au feu bleu
g|Où vit le manchot empereur ?|🧊 Sur la banquise|🌳 Dans la forêt|🌵 Dans un désert de sable
g|Où va-t-on quand on est malade ?|👩‍⚕️ Chez le docteur|💇 Chez le coiffeur|🎪 Au cirque
g|Qui vend le pain ?|🥖 Le boulanger|🚒 Le pompier|👮 Le policier
g|Quel véhicule va dans l'espace ?|🚀 La fusée|🚜 Le tracteur|🚌 Le bus
g|Quel véhicule utilise-t-on à la ferme ?|🚜 Le tracteur|🚀 La fusée|🚢 Le paquebot
g|Que met-on quand il pleut ?|🧥 Un imperméable|👙 Un maillot de bain|🩴 Des tongs
g|Où trouve-t-on des cactus ?|🌵 Dans le désert|🌊 Dans la mer|❄️ Sur la banquise
g|Combien de roues a une voiture ?|4|2|3
g|Sur quoi roule une voiture ?|🛣️ La route|🌊 La mer|☁️ Les nuages
g|Qui soigne les animaux ?|🩺 Le vétérinaire|🥖 Le boulanger|🚒 Le pompier
g|Qui apporte le courrier ?|📬 Le facteur|👨‍🍳 Le cuisinier|🧑‍🌾 Le fermier
g|Où va-t-on emprunter des livres ?|📚 À la bibliothèque|🏊 À la piscine|⛽ À la station-service
g|Où prend-on le train ?|🚉 À la gare|🏥 À l'hôpital|🏰 Au château
g|Quel véhicule transporte les malades à l'hôpital ?|🚑 L'ambulance|🚜 Le tracteur|🚂 Le train
g|Où fait-on du ski ?|🏔️ À la montagne|🏖️ À la plage|🌵 Dans le désert
g|Que met-on aux mains quand il fait froid ?|🧤 Des gants|👟 Des baskets|🕶️ Des lunettes
c|Que perd Cendrillon en quittant le bal ?|👠 Sa chaussure|🎩 Son chapeau|☂️ Son parapluie
c|Qui veut manger le Petit Chaperon rouge ?|🐺 Le loup|🐰 Le lapin|🐻 L'ours
c|Combien y a-t-il de petits cochons dans l'histoire ?|3|2|7
c|Qui apporte des cadeaux à Noël ?|🎅 Le Père Noël|🧜 La sirène|🤖 Le robot
c|Qu'est-ce qui pousse chez Pinocchio quand il ment ?|👃 Son nez|🦶 Ses pieds|👂 Ses oreilles
c|Quel objet la sorcière utilise-t-elle pour voler ?|🧹 Un balai|🛴 Une trottinette|🚲 Un vélo
c|Chez les trois petits cochons, quelle maison résiste au loup ?|🧱 En briques|🌾 En paille|🪵 En bois
c|Que mange Blanche-Neige avant de s'endormir ?|🍎 Une pomme|🍌 Une banane|🍰 Un gâteau
c|En quoi se change le carrosse de Cendrillon à minuit ?|🎃 En citrouille|🍎 En pomme|🚲 En vélo
c|Qui habite dans un château avec une couronne ?|👑 Le roi|👨‍🌾 Le fermier|👨‍🚀 L'astronaute
c|Dans l'histoire, qui souffle sur la maison de paille ?|🐺 Le loup|🐻 L'ours|🐰 Le lapin
c|De quelle couleur est le chaperon de la petite fille qui rencontre le loup ?|🔴 Rouge|🟢 Vert|🔵 Bleu
c|Quel animal fabuleux crache du feu dans les contes ?|🐉 Le dragon|🐑 Le mouton|🐧 Le manchot
r|Si on mélange du bleu et du jaune, on obtient du…|🟢 Vert|🔴 Rouge|⚫ Noir
r|Avec quoi dessine-t-on ?|✏️ Un crayon|🥄 Une cuillère|🔑 Une clé
r|Avec quoi peint-on un tableau ?|🖌️ Un pinceau|🥄 Une cuillère|🔨 Un marteau
r|Avec quoi découpe-t-on du papier ?|✂️ Des ciseaux|🖍️ Des crayons|🧽 Une éponge
m|Lequel est un instrument de musique ?|🎸 La guitare|🛏️ Le lit|👟 La chaussure
m|Dans la chanson, où danse-t-on tous en rond ?|🌉 Sur le pont d'Avignon|🗼 Sur la tour Eiffel|🏰 Dans le château
m|Quel instrument a des touches noires et blanches ?|🎹 Le piano|🥁 Le tambour|🎺 La trompette
m|Dans quel instrument souffle-t-on ?|🎺 La trompette|🥁 Le tambour|🎹 Le piano
m|Dans la comptine, à qui dit-on « Ouvre-moi ta porte, pour l'amour de Dieu » ?|🌙 Pierrot|🐺 Le loup|👑 Le roi
m|Dans la chanson, qui dort pendant que son moulin va trop vite ?|😴 Le meunier|🚒 Le pompier|🧙 La sorcière
p|Que fait-on dans une salle de cinéma ?|🎬 On regarde un film|🏊 On nage|🛏️ On dort dans un lit
p|Quel petit poisson orange son papa cherche-t-il dans tout l'océan ?|🐠 Nemo|🐋 Willy|🦈 Bruce
p|Dans « La Reine des neiges », que fabrique Elsa avec ses mains ?|❄️ De la glace|🔥 Du feu|🍫 Du chocolat
p|Qui est la petite sœur d'Elsa ?|👧 Anna|🧜 Ariel|👸 Cendrillon
p|De quelle couleur sont les Minions ?|🟡 Jaunes|🔴 Rouges|🟢 Verts
d|De quelle couleur est Peppa Pig ?|🌸 Rose|🟢 Verte|🔵 Bleue
d|Quel animal est Peppa Pig ?|🐷 Un cochon|🐱 Un chat|🐰 Un lapin
d|Quels animaux sont les héros de « La Pat' Patrouille » ?|🐶 Des chiens|🐱 Des chats|🐟 Des poissons
d|Quel animal est Mickey ?|🐭 Une souris|🐶 Un chien|🐻 Un ours
d|De quelle couleur sont les Schtroumpfs ?|🔵 Bleus|🔴 Rouges|🟡 Jaunes
d|Quel animal est Winnie, l'ami de Porcinet ?|🐻 Un ours|🐯 Un tigre|🐴 Un âne
d|Que porte Spider-Man sur le visage ?|🕷️ Un masque|🕶️ Des lunettes|🎩 Un chapeau
d|Quel petit héros de livres a une maman ourse et un papa ours ?|🐻 Petit Ours Brun|🐷 Peppa Pig|🐘 Babar
j|À cache-cache, que fait celui qui cherche avant de partir ?|🔢 Il compte|😴 Il dort|🍰 Il mange
j|Combien de faces a un dé ordinaire ?|6|2|10
j|Avec quelles briques de couleur construit-on des maisons et des châteaux ?|🧱 Les Lego|🧩 Les puzzles|🎲 Les dés
j|Quel jouet est une poupée célèbre ?|👱‍♀️ Barbie|🤖 Buzz l'Éclair|🚗 Flash McQueen
j|Avec quoi joue-t-on à la bataille ?|🃏 Des cartes|🎲 Des dés|⚽ Un ballon
v|Avec quoi joue-t-on au football ?|⚽ Un ballon|🏸 Une raquette|🎲 Un dé
v|Que met-on aux pieds pour patiner sur la glace ?|⛸️ Des patins|🩴 Des tongs|🧤 Des gants
v|Combien de roues a un vélo ?|2|4|6
v|Où nage-t-on ?|🏊 À la piscine|📚 À la bibliothèque|🎬 Au cinéma
v|Que met-on sur la tête pour faire du vélo ?|⛑️ Un casque|👑 Une couronne|🧦 Une chaussette
v|Que porte-t-on pour nager ?|🩱 Un maillot de bain|🧥 Un manteau|🥾 Des bottes
u|Lequel est un fruit ?|🍓 La fraise|🥕 La carotte|🧀 Le fromage
u|De quelle couleur est une banane mûre ?|🟡 Jaune|🔵 Bleue|🟣 Violette
u|Avec quoi mange-t-on la soupe ?|🥄 Une cuillère|🔪 Un couteau|✏️ Un crayon
u|De quelle couleur est une fraise mûre ?|🔴 Rouge|🔵 Bleue|⚫ Noire
u|Que cherche-t-on dans le jardin à Pâques ?|🥚 Des œufs en chocolat|🎄 Des sapins|🎃 Des citrouilles
u|Lequel est un légume orange ?|🥕 La carotte|🥒 Le concombre|🧅 L'oignon
u|Que souffle-t-on sur un gâteau d'anniversaire ?|🕯️ Les bougies|🎈 Les ballons|🍓 Les fraises
u|Avec quoi fait-on des frites ?|🥔 Des pommes de terre|🍎 Des pommes|🍅 Des tomates
u|Qu'est-ce qui est froid et se mange dans un cornet ?|🍦 La glace|🍕 La pizza|🍞 Le pain
u|Quel aliment est salé et jaune, avec des trous ?|🧀 Le fromage|🍩 Le beignet|🍉 La pastèque
u|Quand prend-on le petit déjeuner ?|🌅 Le matin|🌙 La nuit|🌇 Le soir
u|De quelle couleur est un citron mûr ?|🟡 Jaune|🔵 Bleu|🟣 Violet
u|De quelle couleur est une tomate mûre ?|🔴 Rouge|🔵 Bleue|⚫ Noire
u|Avec quoi coupe-t-on sa viande ?|🔪 Un couteau|🥄 Une cuillère|🥛 Un verre
u|Que cache-t-on dans la galette des rois ?|👑 Une fève|🧦 Une chaussette|🔑 Une clé
u|Quel fruit est long, jaune, et se pèle ?|🍌 La banane|🍒 La cerise|🍇 Le raisin`,
enfants: `
a|Combien de pattes a une araignée ?|8|6|10|4||C'est pour ça que l'araignée n'est pas un insecte : les insectes en ont 6.
a|Quel est l'animal terrestre le plus rapide ?|Le guépard|Le lion|Le cheval|L'autruche||Il peut dépasser 100 km/h, mais seulement sur de courtes distances.
a|Comment s'appelle le petit de la jument ?|Le poulain|Le veau|Le faon|Le chevreau
a|Comment s'appelle le petit de la grenouille ?|Le têtard|L'alevin|La chenille|Le caneton
a|Lequel de ces animaux est un mammifère ?|Le dauphin|Le requin|Le thon|La sardine||Le dauphin respire de l'air et allaite ses petits.
a|Quel est le plus grand animal du monde ?|La baleine bleue|L'éléphant|La girafe|Le requin blanc
a|Que mange principalement le panda géant ?|Du bambou|Du poisson|Du miel|Des insectes
a|Quel oiseau ne sait pas voler ?|L'autruche|Le pigeon|Le cygne|La mouette
a|Comment s'appelle la femelle du cerf ?|La biche|La chèvre|La laie|La brebis
a|Où vit la taupe ?|Sous la terre|Dans les arbres|Dans l'eau|Dans les ruches
a|Que fait la marmotte en hiver ?|Elle hiberne|Elle migre|Elle creuse des lacs|Elle pond des œufs
a|Comment s'appelle la maison des abeilles d'un apiculteur ?|La ruche|Le terrier|Le clapier|La tanière
a|Combien de pattes a un insecte ?|6|8|4|10
a|Lequel de ces animaux est un reptile ?|Le lézard|La grenouille|La salamandre|L'anguille||Les grenouilles et les salamandres sont des amphibiens.
a|De quoi se nourrit surtout le koala ?|De feuilles d'eucalyptus|De bananes|De poissons|De fourmis
a|Quel animal est réputé dormir debout ?|Le cheval|Le chat|Le lapin|Le hérisson
a|Comment s'appelle le petit de la vache ?|Le veau|Le poulain|L'agneau|Le chevreau
a|Comment s'appelle le petit de la chèvre ?|Le chevreau|L'agneau|Le veau|Le faon
a|Comment s'appelle la femelle du cheval ?|La jument|La vache|La brebis|L'ânesse
a|Quel animal change de couleur et projette sa langue pour attraper des insectes ?|Le caméléon|Le crocodile|La tortue|Le lézard vert
a|Combien de bosses a un chameau de Bactriane ?|2|1|3|0||Le dromadaire, lui, n'en a qu'une.
a|Quel animal tisse une toile pour attraper ses proies ?|L'araignée|La fourmi|Le scarabée|La coccinelle
s|À quelle température l'eau gèle-t-elle ?|0 °C|10 °C|100 °C|50 °C
s|Quel gaz avons-nous besoin de respirer pour vivre ?|L'oxygène|L'hélium|Le néon|L'hydrogène
s|Comment s'appelle l'eau à l'état solide ?|La glace|La vapeur|La brume|La rosée
s|Avec quel organe respire-t-on ?|Les poumons|Les reins|L'estomac|Le foie
s|Combien de grammes y a-t-il dans un kilogramme ?|1 000|100|10|10 000
s|Que mesure un thermomètre ?|La température|Le poids|La distance|Le temps qui passe
s|Quel objet attire le fer ?|Un aimant|Une éponge|Un miroir|Une bougie
e|Quelle planète est surnommée la planète rouge ?|Mars|Jupiter|Vénus|Saturne||Sa couleur vient de la rouille présente dans son sol.
e|Autour de quoi tourne la Terre ?|Le Soleil|La Lune|Mars|L'étoile Polaire
e|Quelle planète est célèbre pour ses grands anneaux ?|Saturne|Mars|Vénus|Mercure
e|Combien de planètes compte le système solaire ?|8|7|9|10||Pluton est classée planète naine depuis 2006.
e|Quel arbre produit des glands ?|Le chêne|Le sapin|Le bouleau|Le pommier
n|Quel organe pompe le sang dans ton corps ?|Le cœur|Le cerveau|L'estomac|Le foie
n|Quel sens utilise-t-on avec la peau ?|Le toucher|L'odorat|Le goût|L'ouïe
n|Quel organe te permet de réfléchir ?|Le cerveau|Le foie|L'estomac|Le cœur
n|Quels organes se remplissent d'air quand on respire ?|Les poumons|Les reins|Les oreilles|Les intestins
n|Comment s'appelle l'ensemble des os du corps ?|Le squelette|Le système nerveux|La colonne vertébrale|La cage thoracique
k|Combien font 7 × 8 ?|56|54|63|48
k|Combien de côtés a un hexagone ?|6|5|7|8
k|Combien de minutes y a-t-il dans deux heures ?|120|60|90|200
k|Combien font 9 × 6 ?|54|56|45|63
k|Quelle est la moitié de 90 ?|45|40|50|35
k|Combien de mois comptent 31 jours ?|7|6|5|8
k|Combien font 6 × 7 ?|42|36|48|49
k|Combien de jours compte une année bissextile ?|366|365|364|360
k|Combien de côtés a un pentagone ?|5|4|6|8
k|Quel est le double de 35 ?|70|65|75|60
g|Quelle est la capitale de la France ?|Paris|Lyon|Marseille|Bordeaux
g|Dans quel pays se trouvent les pyramides de Gizeh ?|L'Égypte|Le Mexique|La Grèce|L'Inde
g|Quel est le plus grand océan ?|Le Pacifique|L'Atlantique|L'Indien|L'Arctique
g|Quel pays a la forme d'une botte ?|L'Italie|L'Espagne|Le Portugal|La Suède
g|Quelle est la plus haute montagne du monde ?|L'Everest|Le mont Blanc|Le Kilimandjaro|Le Vésuve||Il culmine à environ 8 849 mètres.
g|Quelle langue parle-t-on au Brésil ?|Le portugais|L'espagnol|Le brésilien|L'anglais
g|Sur quel continent vivent les kangourous à l'état sauvage ?|L'Océanie|L'Afrique|L'Europe|L'Amérique
g|Quelle est la capitale de l'Espagne ?|Madrid|Barcelone|Séville|Lisbonne
g|Quelle est la capitale de l'Allemagne ?|Berlin|Munich|Hambourg|Vienne
g|Quel fleuve traverse Paris ?|La Seine|La Loire|Le Rhône|La Garonne
g|Sur quel continent se trouve l'Égypte ?|L'Afrique|L'Amérique|L'Europe|L'Océanie
g|Dans quel pays se trouve la Grande Muraille ?|La Chine|Le Japon|L'Inde|La Thaïlande
g|Dans quelle ville se trouve la statue de la Liberté ?|New York|Los Angeles|Londres|Chicago||La France l'a offerte aux États-Unis.
g|Quelles sont les couleurs du drapeau italien ?|Vert, blanc, rouge|Bleu, blanc, rouge|Noir, jaune, rouge|Vert, jaune, bleu
g|Quel désert est le plus grand désert chaud du monde ?|Le Sahara|Le Gobi|Le Kalahari|L'Atacama
g|Dans quelle ville se trouve Big Ben ?|Londres|Paris|Berlin|Madrid
g|Quelle est la capitale du Royaume-Uni ?|Londres|Dublin|Édimbourg|Manchester
g|Quelle est la capitale de la Belgique ?|Bruxelles|Bruges|Liège|Anvers
g|Quelle chaîne de montagnes sépare la France de l'Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges
g|Quelle mer borde Marseille et Nice ?|La Méditerranée|La Manche|La mer du Nord|La mer Noire
g|Quel pays a une feuille d'érable sur son drapeau ?|Le Canada|Le Japon|La Suisse|Le Brésil
g|De quelles couleurs est le drapeau du Japon ?|Blanc et rouge|Bleu et jaune|Vert et blanc|Noir et rouge
h|Où vivaient les seigneurs du Moyen Âge ?|Dans des châteaux forts|Dans des igloos|Dans des pyramides|Dans des gratte-ciel
h|Comment s'appelait le roi surnommé le Roi-Soleil ?|Louis XIV|Henri IV|François Ier|Louis XVI
h|Qui a dessiné dans la grotte de Lascaux ?|Des humains de la préhistoire|Des chevaliers|Des Romains|Des pirates
h|Quel peuple organisait des combats de gladiateurs dans des arènes ?|Les Romains|Les Vikings|Les Incas|Les Mayas
h|Comment s'appelaient les rois de l'Égypte antique ?|Les pharaons|Les empereurs|Les tsars|Les sultans
h|Quelle tour célèbre a été inaugurée à Paris en 1889 ?|La tour Eiffel|La tour Montparnasse|La tour de Pise|Big Ben
h|Quel animal préhistorique ressemblait à un éléphant très poilu ?|Le mammouth|Le tricératops|Le bison|Le vélociraptor
h|Comment s'appelle le chef gaulois battu à Alésia ?|Vercingétorix|Clovis|Astérix|Charlemagne
h|Quelle écriture utilisaient les Égyptiens de l'Antiquité ?|Les hiéroglyphes|L'alphabet latin|Les runes|Le braille
h|Quelle héroïne a aidé à libérer Orléans en 1429 ?|Jeanne d'Arc|Marie Curie|Aliénor d'Aquitaine|Marie-Antoinette
h|Que célèbre-t-on en France le 14 juillet ?|La fête nationale|L'armistice de 1918|La fête du Travail|L'Épiphanie
h|Comment appelle-t-on couramment les bateaux des Vikings ?|Des drakkars|Des sous-marins|Des paquebots|Des pédalos||Les Vikings, eux, parlaient plutôt de « langskip », le long bateau.
h|Comment s'appelle l'arme d'un chevalier à cheval dans un tournoi ?|La lance|Le canon|Le fusil|Le boomerang
h|Dans quoi les pharaons étaient-ils placés après leur momification ?|Un sarcophage|Un drakkar|Une amphore|Un coffre-fort
h|Quel pont mobile protégeait l'entrée d'un château fort ?|Le pont-levis|Le pont suspendu|Le viaduc|La passerelle
h|Quel peuple venu du Nord attaquait en bateau au Moyen Âge ?|Les Vikings|Les Aztèques|Les Égyptiens|Les Incas
h|Avec quoi écrivait-on souvent avant l'invention du stylo ?|Une plume d'oie|Un pinceau à colle|Un feutre|Une machine à coudre
h|Quelle langue parlaient les Romains ?|Le latin|Le français|L'anglais|Le russe
h|Dans quoi un mouton, un coq et un canard se sont-ils envolés en 1783 ?|Une montgolfière|Un avion|Une fusée|Un dirigeable||C'était à Versailles, devant Louis XVI.
h|Sous quel monument parisien se trouve la tombe du Soldat inconnu ?|L'Arc de triomphe|La tour Eiffel|Notre-Dame|Le Louvre
c|Dans quelle école Harry Potter apprend-il la magie ?|Poudlard|Durmstrang|Beauxbâtons|Narnia
c|Qui a écrit la fable « Le Corbeau et le Renard » ?|Jean de La Fontaine|Victor Hugo|Charles Perrault|Jules Verne||Il s'est inspiré des fables d'Ésope, un auteur grec.
c|Qui a écrit « Le Petit Prince » ?|Antoine de Saint-Exupéry|Jules Verne|Roald Dahl|Hergé
c|Quel garçon refuse de grandir et vit au Pays imaginaire ?|Peter Pan|Pinocchio|Mowgli|Aladin
c|Où vit le génie d'Aladin ?|Dans une lampe|Dans un coffre|Dans un miroir|Dans un tapis
c|Combien de nains vivent avec Blanche-Neige ?|7|6|8|5
c|Dans « Le Livre de la jungle », comment s'appelle l'ours ?|Baloo|Bagheera|Kaa|Akela
c|Dans le conte, qui échappe à la sorcière dans une maison en pain d'épices ?|Hansel et Gretel|Le Petit Poucet|Cendrillon|Raiponce
c|Quelle princesse a de très longs cheveux et vit dans une tour ?|Raiponce|Cendrillon|Blanche-Neige|Belle
r|Quelle couleur obtient-on en mélangeant du rouge et du jaune ?|Orange|Violet|Vert|Marron
r|Quelles sont les trois couleurs primaires en peinture, à l'école ?|Bleu, rouge, jaune|Vert, orange, violet|Noir, blanc, gris|Rose, vert, marron
r|Comment appelle-t-on un tableau qui montre le visage d'une personne ?|Un portrait|Un paysage|Une nature morte|Une fresque
r|Comment s'appelle l'art japonais du papier plié ?|L'origami|Le kimono|Le karaoké|Le judo
r|Sur quel objet le peintre mélange-t-il ses couleurs ?|La palette|Le chevalet|Le cadre|Le burin
r|Qui fabrique des statues ?|Le sculpteur|Le luthier|Le danseur|Le chanteur
m|Combien de cordes a un violon ?|4|6|5|8
m|Combien de cordes a une guitare classique ?|6|4|5|8
m|Qui dirige les musiciens avec une baguette ?|Le chef d'orchestre|Le pianiste|Le chanteur|Le compositeur
m|Quel instrument réunit des tambours et des cymbales ?|La batterie|Le violon|L'accordéon|La harpe
m|Comment appelle-t-on un groupe de personnes qui chantent ensemble ?|Une chorale|Une fanfare|Une troupe de cirque|Un ballet
p|Dans « Le Roi lion », comment s'appelle le père de Simba ?|Mufasa|Scar|Timon|Rafiki
p|Comment s'appelle le bonhomme de neige de « La Reine des neiges » ?|Olaf|Sven|Kristoff|Hans
p|Quel animal est Rémy dans le film « Ratatouille » ?|Un rat|Un chat|Un chien|Un hamster
p|Dans « Toy Story », comment s'appelle le cow-boy ?|Woody|Buzz|Rex|Zigzag
p|Comment s'appelle la petite voiture rouge du film « Cars » ?|Flash McQueen|Martin|Sally|Doc Hudson
p|Dans « La Reine des neiges », quel animal est Sven ?|Un renne|Un cheval|Un loup|Un chien
p|De quelle couleur est l'ogre Shrek ?|Vert|Bleu|Rouge|Violet
p|Dans « Vice-versa », de quelle couleur est Colère ?|Rouge|Bleu|Jaune|Vert
d|Quel est le meilleur ami d'Astérix ?|Obélix|Panoramix|Assurancetourix|Abraracourcix
d|Comment s'appelle le chien de Tintin ?|Milou|Idéfix|Rantanplan|Médor
d|Quel Gaulois porte des menhirs ?|Obélix|Astérix|Panoramix|Assurancetourix
d|Qui est la fiancée de Mickey ?|Minnie|Daisy|Clarabelle|Marguerite
d|Quel animal est Donald ?|Un canard|Une oie|Un cygne|Un poulet
d|Quel super-héros grimpe aux murs et lance des toiles ?|Spider-Man|Batman|Superman|Hulk
d|De quelle couleur est la peau de Hulk ?|Verte|Bleue|Rouge|Jaune
d|Dans « Miraculous », quel est le nom de l'héroïne au costume de coccinelle ?|Ladybug|Chat Noir|Rena Rouge|Queen Bee
d|Dans quelle ville se passe la série « Miraculous » ?|Paris|New York|Londres|Tokyo
d|Dans quel fruit géant vit Bob l'éponge ?|Un ananas|Une pastèque|Une noix de coco|Une banane
j|Combien de cases a un échiquier ?|64|100|32|81
j|Quel jeu de société consiste à acheter des rues et des hôtels ?|Le Monopoly|Le Cluedo|Les petits chevaux|Le Scrabble
j|Quel Pokémon jaune accompagne Sacha ?|Pikachu|Bulbizarre|Salamèche|Carapuce
j|De quelle couleur est la casquette de Mario ?|Rouge|Verte|Bleue|Jaune
j|Quel jeu vidéo permet de construire un monde avec des blocs cubiques ?|Minecraft|Mario Kart|FIFA|Tetris
j|Comment s'appelle la princesse que Mario sauve souvent ?|Peach|Daisy|Zelda|Harmonie
v|Combien de joueurs une équipe de football a-t-elle sur le terrain ?|11|10|9|15
v|De quelle couleur est le maillot du premier au Tour de France ?|Jaune|Vert|Rouge|Bleu
v|Dans quel sport marque-t-on des paniers ?|Le basket-ball|Le handball|Le volley-ball|Le tennis
v|Combien d'anneaux y a-t-il sur le drapeau olympique ?|5|4|6|7
v|Combien de temps dure une mi-temps de football chez les adultes ?|45 minutes|30 minutes|60 minutes|20 minutes
v|Dans quel sport utilise-t-on un volant ?|Le badminton|Le tennis|Le ping-pong|Le handball
v|Dans quel sport fait-on un smash et un service au-dessus d'un filet, sans raquette ?|Le volley-ball|Le rugby|Le hockey|Le judo
v|Combien de joueurs a une équipe de handball sur le terrain ?|7|5|9|11
v|Quelle couleur de carton exclut un joueur au football ?|Rouge|Jaune|Vert|Bleu
u|Avec quoi fait-on principalement le pain ?|De la farine|Du riz|Du chocolat|Des pommes de terre
u|À partir de quoi fabrique-t-on le chocolat ?|Des fèves de cacao|Des grains de café|Des noisettes|Des châtaignes
u|Avec quel ingrédient fait-on une omelette ?|Des œufs|De la farine|Du riz|Du sucre
u|Avec quel lait fabrique-t-on le roquefort ?|Du lait de brebis|Du lait de vache|Du lait de chèvre|Du lait d'amande
u|Avec quel fruit fait-on le cidre ?|La pomme|Le raisin|La cerise|L'orange
u|De quel pays vient la pizza ?|L'Italie|L'Espagne|La France|La Grèce
u|Avec quoi fait-on la purée ?|Des pommes de terre|Du riz|Des lentilles|Du blé
u|Quel légume fait pleurer quand on l'épluche ?|L'oignon|La carotte|Le concombre|La courgette`,
ados: `
a|Combien de cœurs a une pieuvre ?|3|1|2|8||Deux alimentent les branchies, le troisième le reste du corps.
a|Quel mammifère est capable de vol battu ?|La chauve-souris|L'écureuil volant|Le lémurien|Le phalanger||L'écureuil « volant », lui, ne fait que planer.
a|Quel mammifère pond des œufs ?|L'ornithorynque|Le tatou|Le castor|Le koala||Les échidnés sont les seuls autres mammifères à le faire.
a|Comment appelle-t-on un animal qui mange de tout ?|Un omnivore|Un herbivore|Un carnivore|Un insectivore
a|En combien de compartiments l'estomac de la vache est-il divisé ?|4|2|3|6||La panse, le bonnet, le feuillet et la caillette. On dit souvent, à tort, qu'elle a quatre estomacs.
a|De quelle couleur est la peau de l'ours polaire sous sa fourrure ?|Noire|Blanche|Rose|Marron
a|Quel est le plus grand félin du monde ?|Le tigre|Le lion|Le jaguar|Le puma
a|Comment appelle-t-on un groupe de loups ?|Une meute|Un essaim|Un banc|Une nuée
a|Quel animal a des empreintes digitales très proches des nôtres ?|Le koala|Le chat|Le kangourou|Le raton laveur
a|À quelle classe d'animaux appartient la chauve-souris ?|Les mammifères|Les oiseaux|Les reptiles|Les insectes
a|Quel oiseau peut voler à reculons ?|Le colibri|L'aigle|Le moineau|La chouette
a|Combien de temps environ dure la gestation d'une éléphante ?|22 mois|9 mois|12 mois|36 mois
a|Quel animal est le plus proche cousin vivant de l'être humain, avec le bonobo ?|Le chimpanzé|Le gorille|L'orang-outan|Le babouin
a|Comment appelle-t-on un animal sans colonne vertébrale ?|Un invertébré|Un mammifère|Un amphibien|Un rongeur
a|Quel est l'animal emblème de l'Australie, avec l'émeu, sur ses armoiries ?|Le kangourou|Le koala|Le wombat|Le dingo
a|Combien de paires de pattes a une araignée ?|4|3|5|6
a|Quel est l'oiseau capable du piqué le plus rapide ?|Le faucon pèlerin|L'aigle royal|Le martinet|L'albatros
a|Comment appelle-t-on le passage du têtard à la grenouille ?|La métamorphose|L'hibernation|La migration|La mue
a|Quel animal marin peut régénérer un bras perdu ?|L'étoile de mer|Le dauphin|Le thon|La sardine
s|Quel est le symbole chimique de l'or ?|Au|Or|Ag|Go||Il vient du latin « aurum ». Ag désigne l'argent.
s|Quelle est la vitesse approximative de la lumière dans le vide ?|300 000 km/s|30 000 km/s|3 000 km/s|340 m/s||340 m/s, c'est la vitesse du son dans l'air.
s|Quel gaz est le plus abondant dans l'air ?|L'azote|L'oxygène|Le dioxyde de carbone|L'argon||L'air en contient environ 78 %.
s|En informatique, combien de bits y a-t-il dans un octet ?|8|2|10|16
s|Quelle est la formule chimique de l'eau ?|H₂O|CO₂|O₂|NaCl
s|Quelle particule porte une charge négative ?|L'électron|Le proton|Le neutron|Le noyau
s|Quel scientifique a publié la théorie de la relativité générale ?|Albert Einstein|Isaac Newton|Marie Curie|Niels Bohr
s|Quel est le symbole chimique de l'argent ?|Ag|Ar|Au|At
s|Quelle est l'unité de la tension électrique ?|Le volt|Le watt|L'ampère|Le joule
s|Quel appareil sert à observer les cellules ?|Le microscope|Le télescope|Le baromètre|Le stéthoscope
s|Quel mot désigne une image drôle détournée et partagée sur Internet ?|Un mème|Un spam|Un cookie|Un pixel
e|Quelle est la plus grande planète du système solaire ?|Jupiter|Saturne|Neptune|Uranus
e|Comment les plantes produisent-elles leur matière grâce à la lumière ?|Par photosynthèse|Par combustion|Par fermentation|Par évaporation
e|Que mesure l'échelle de Richter ?|La magnitude d'un séisme|La force du vent|La température|Le bruit
e|Quelle est la troisième planète en partant du Soleil ?|La Terre|Mars|Vénus|Mercure
n|Quel est l'os le plus long du corps humain ?|Le fémur|Le tibia|L'humérus|Le radius
n|Quelle molécule porte notre information génétique ?|L'ADN|L'hémoglobine|Le glucose|L'insuline
n|Combien y a-t-il de chromosomes dans une cellule humaine ordinaire ?|46|23|48|44
n|Quelle partie de l'œil laisse entrer la lumière ?|La pupille|La paupière|Le nerf optique|Le sourcil
k|Quelle est la racine carrée de 144 ?|12|14|11|16
k|Combien vaut un angle droit ?|90°|180°|45°|60°
k|Quel est le plus petit nombre premier ?|2|1|3|0||1 n'est pas premier : il n'a qu'un seul diviseur.
k|Combien vaut 2 puissance 5 ?|32|10|25|64
k|Combien vaut 3 au cube ?|27|9|81|18
k|Combien font trois quarts, en pourcentage ?|75 %|34 %|50 %|66 %
g|Quelle est la capitale de l'Australie ?|Canberra|Sydney|Melbourne|Perth
g|Quel est le plus petit pays du monde ?|Le Vatican|Monaco|Malte|Saint-Marin
g|Quel fleuve traverse Londres ?|La Tamise|La Seine|Le Danube|Le Rhin
g|Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver
g|Dans quel pays se trouve le Machu Picchu ?|Le Pérou|Le Chili|Le Mexique|La Bolivie
g|Quel est le plus grand pays du monde par sa superficie ?|La Russie|Le Canada|La Chine|Les États-Unis
g|Quelle est la monnaie du Japon ?|Le yen|Le yuan|Le won|Le dollar
g|Quelle est la capitale du Brésil ?|Brasilia|Rio de Janeiro|São Paulo|Salvador
g|Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya
g|Combien d'États comptent les États-Unis ?|50|48|52|51
g|Dans quelle ville se trouve le Colisée ?|Rome|Athènes|Naples|Milan
g|Quel océan sépare l'Europe de l'Amérique ?|L'Atlantique|Le Pacifique|L'Indien|L'Arctique
g|Quelle est la plus grande île du monde ?|Le Groenland|Madagascar|Bornéo|L'Islande||L'Australie est considérée comme un continent.
g|Dans quel pays se trouve le Taj Mahal ?|L'Inde|Le Pakistan|L'Iran|La Turquie
g|Quelle est la capitale de l'Égypte ?|Le Caire|Alexandrie|Louxor|Gizeh
g|Quelle est la capitale de la Grèce ?|Athènes|Thessalonique|Sparte|Corinthe
g|Quelle est la capitale de la Suède ?|Stockholm|Oslo|Copenhague|Helsinki
g|Quel est le plus long fleuve d'Amérique du Sud ?|L'Amazone|Le Paraná|L'Orénoque|Le Mississippi
g|Dans quel État américain se trouve Hollywood ?|La Californie|La Floride|Le Texas|Le Nevada
g|Quelle est la capitale de la Chine ?|Pékin|Shanghai|Hong Kong|Canton
g|Quelle est la monnaie du Royaume-Uni ?|La livre sterling|L'euro|Le dollar|La couronne
h|En quelle année la prise de la Bastille a-t-elle eu lieu ?|1789|1799|1715|1804
h|Qui fut le premier homme à marcher sur la Lune ?|Neil Armstrong|Buzz Aldrin|Youri Gagarine|Michael Collins
h|En quelle année le mur de Berlin est-il tombé ?|1989|1991|1979|1968
h|Quel navigateur a atteint l'Amérique en 1492 ?|Christophe Colomb|Vasco de Gama|Jacques Cartier|Magellan
h|Quelle guerre s'est déroulée de 1914 à 1918 ?|La Première Guerre mondiale|La Seconde Guerre mondiale|La guerre de Cent Ans|La guerre de Corée
h|Quelle ville romaine fut ensevelie par le Vésuve en 79 ?|Pompéi|Rome|Carthage|Athènes
h|Qui a été sacré empereur des Français en 1804 ?|Napoléon Ier|Louis XVIII|Charlemagne|Napoléon III
h|Qui a inventé l'imprimerie à caractères mobiles en Europe vers 1450 ?|Gutenberg|Galilée|Léonard de Vinci|Copernic
h|Quel paquebot a coulé après avoir heurté un iceberg en 1912 ?|Le Titanic|Le Normandie|Le Lusitania|Le France
h|Quel jour de 1944 a eu lieu le débarquement de Normandie ?|Le 6 juin|Le 8 mai|Le 25 août|Le 11 novembre
h|Quelle reine d'Égypte a eu une liaison avec Jules César ?|Cléopâtre|Néfertiti|Hatchepsout|Isis
h|Qui fut la première personne à voyager dans l'espace ?|Youri Gagarine|Neil Armstrong|Valentina Terechkova|Alan Shepard
h|Quelle guerre a opposé la France et l'Angleterre de 1337 à 1453 ?|La guerre de Cent Ans|La guerre de Trente Ans|La guerre de Sept Ans|La guerre de Crimée
h|En quelle année Charlemagne a-t-il été couronné empereur ?|800|496|987|1066
h|Quelle période commence en France en 1789 ?|La Révolution|La Renaissance|Le Moyen Âge|La Belle Époque
h|De quelle période datent les peintures de la grotte de Lascaux ?|Le Paléolithique|L'Antiquité|Le Moyen Âge|La Renaissance
h|Quelle reine de France, épouse de Louis XVI, a été guillotinée en 1793 ?|Marie-Antoinette|Catherine de Médicis|Anne d'Autriche|Marie de Médicis
h|Quel pays a offert la statue de la Liberté aux États-Unis ?|La France|Le Royaume-Uni|L'Espagne|L'Italie
h|En quelle année s'est terminée la Seconde Guerre mondiale ?|1945|1944|1918|1950
h|Quelle jeune fille a écrit un journal, cachée à Amsterdam pendant la guerre ?|Anne Frank|Simone Veil|Sophie Scholl|Rosa Parks
h|Qui a mené l'indépendance de l'Inde par la non-violence ?|Gandhi|Nelson Mandela|Mao Zedong|Martin Luther King
h|Quel fut le premier président noir d'Afrique du Sud ?|Nelson Mandela|Desmond Tutu|Barack Obama|Kofi Annan
c|Qui a écrit « Les Misérables » ?|Victor Hugo|Émile Zola|Molière|Balzac
c|Qui a écrit « Vingt Mille Lieues sous les mers » ?|Jules Verne|Alexandre Dumas|Guy de Maupassant|Hergé
c|Dans la mythologie grecque, qui est le dieu de la mer ?|Poséidon|Zeus|Hadès|Arès
c|Qui a écrit « Le Malade imaginaire » ?|Molière|Racine|Corneille|Marivaux
c|Qui a écrit « Roméo et Juliette » ?|William Shakespeare|Charles Dickens|Oscar Wilde|Molière
c|Qui est l'auteur de la saga « Le Seigneur des anneaux » ?|J. R. R. Tolkien|C. S. Lewis|George R. R. Martin|J. K. Rowling
c|Quel dieu grec lance la foudre ?|Zeus|Apollon|Hermès|Héphaïstos
c|Qui a écrit « Les Trois Mousquetaires » ?|Alexandre Dumas|Victor Hugo|Jules Verne|Émile Zola
c|Qui a écrit la saga « Harry Potter » ?|J. K. Rowling|Suzanne Collins|J. R. R. Tolkien|Roald Dahl
c|Dans la mythologie grecque, qui a des serpents à la place des cheveux ?|Méduse|Athéna|Pandore|Hélène
c|Dans « Les Misérables », comment s'appelle la petite fille recueillie par Jean Valjean ?|Cosette|Éponine|Fantine|Azelma
c|Quel sorcier est le meilleur ami de Harry Potter ?|Ron Weasley|Drago Malefoy|Neville Londubat|Cedric Diggory
r|Qui a peint « La Joconde » ?|Léonard de Vinci|Michel-Ange|Raphaël|Picasso
r|Quel peintre a réalisé « La Nuit étoilée » en 1889 ?|Vincent van Gogh|Claude Monet|Paul Cézanne|Salvador Dalí
r|Quel peintre a réalisé la série des « Nymphéas » ?|Claude Monet|Auguste Renoir|Edgar Degas|Édouard Manet
r|Quel artiste espagnol est un maître du cubisme ?|Pablo Picasso|Salvador Dalí|Claude Monet|Andy Warhol
m|Quel groupe a chanté « Bohemian Rhapsody » ?|Queen|Les Beatles|ABBA|U2
m|Quel compositeur est devenu sourd et a pourtant écrit la « Neuvième Symphonie » ?|Beethoven|Mozart|Bach|Chopin
m|Quel groupe britannique a chanté « Yellow Submarine » ?|Les Beatles|Les Rolling Stones|Queen|ABBA
m|Quelle chanteuse américaine a fait la tournée « The Eras Tour » ?|Taylor Swift|Beyoncé|Billie Eilish|Ariana Grande
m|Combien de musiciens compte un quatuor ?|4|3|5|8
m|Quel chanteur jamaïcain a fait connaître le reggae dans le monde entier ?|Bob Marley|Stevie Wonder|James Brown|Ray Charles
p|Dans « Star Wars », qui est le père de Luke Skywalker ?|Dark Vador|Obi-Wan Kenobi|Yoda|Han Solo
p|Dans « Stranger Things », comment s'appelle la fille aux pouvoirs télékinésiques ?|Onze|Max|Nancy|Robin
p|Dans les films Marvel, quel métal compose le bouclier de Captain America ?|Le vibranium|L'adamantium|Le titane|Le mithril
p|Quel héros Marvel est Tony Stark ?|Iron Man|Thor|Ant-Man|Captain America
p|Quelle héroïne de « Hunger Games » manie l'arc ?|Katniss|Primrose|Rue|Johanna
p|Dans le film « Avatar », comment s'appelle le monde des Na'vi ?|Pandora|Tatooine|Arrakis|Krypton
p|Quel petit personnage vert est un maître Jedi à la syntaxe étrange ?|Yoda|Chewbacca|R2-D2|Jabba
d|Quel super-héros est Bruce Wayne ?|Batman|Superman|Iron Man|Spider-Man
d|Dans quel manga suit-on Luffy et son équipage de pirates ?|One Piece|Naruto|Bleach|Dragon Ball
d|Dans « Naruto », quel est le rêve du héros ?|Devenir Hokage|Devenir pirate|Devenir cuisinier|Trouver sept boules de cristal
d|Quel super-héros vient de la planète Krypton ?|Superman|Batman|Flash|Aquaman
d|Comment s'appelle le père de Bart Simpson ?|Homer|Ned|Moe|Milhouse
d|Dans « Dragon Ball », combien de boules de cristal faut-il réunir ?|7|5|9|12
j|Aux échecs, quelle pièce se déplace en L ?|Le cavalier|Le fou|La tour|La dame
j|Qui est le frère de Mario dans les jeux vidéo ?|Luigi|Wario|Yoshi|Toad
j|Combien de couleurs différentes a un Rubik's Cube classique ?|6|4|8|9
j|Quel personnage de jeu vidéo est un hérisson bleu très rapide ?|Sonic|Tails|Crash|Rayman
j|Dans « The Legend of Zelda », comment s'appelle le héros à l'épée qui vient en aide à la princesse ?|Link|Zelda|Ganon|Epona
j|Dans quel jeu de bataille royale saute-t-on d'un bus volant ?|Fortnite|Minecraft|Roblox|Rocket League
v|Combien de temps dure un match de football, sans les arrêts de jeu ?|90 minutes|80 minutes|60 minutes|100 minutes
v|Tous les combien d'années ont lieu les Jeux olympiques d'été ?|4 ans|2 ans|3 ans|5 ans
v|Combien de points vaut un essai au rugby à XV ?|5|3|7|4||La transformation en ajoute 2.
v|Combien de joueurs une équipe de volley-ball a-t-elle sur le terrain ?|6|5|7|8
v|Quelle est la distance officielle d'un marathon ?|42,195 km|40 km|45,5 km|38,195 km
v|Dans quel sport s'est illustré Teddy Riner ?|Le judo|La boxe|L'escrime|La natation
v|Au basket, combien de points vaut un tir réussi derrière la ligne lointaine ?|3|2|1|4
v|Quel pays a remporté la Coupe du monde masculine de football en 2018 ?|La France|La Croatie|Le Brésil|L'Allemagne
v|Quelle est la surface des courts de Roland-Garros ?|La terre battue|Le gazon|Le béton|La moquette
v|Combien de joueurs compte une équipe de rugby à XV sur le terrain ?|15|13|11|7
v|Dans quel sport peut-on faire un strike ?|Le bowling|Le golf|Le tennis|Le judo
u|Quel est l'ingrédient principal du guacamole ?|L'avocat|Le concombre|Le petit pois|Le poivron vert
u|Dans quel pays est né le sushi moderne, au XIXe siècle ?|Au Japon|En Chine|En Corée|En Inde||Son ancêtre, du poisson conservé dans du riz fermenté, viendrait d'Asie du Sud-Est.
u|De quel pays vient la paella ?|L'Espagne|L'Italie|Le Portugal|Le Mexique
u|Quel ingrédient fait lever la pâte à pain ?|La levure|Le sel|Le sucre glace|L'huile
u|De quel pays viennent les tacos ?|Le Mexique|L'Argentine|L'Italie|Le Portugal
u|Quel est l'ingrédient principal de la sauce pesto alla genovese ?|Le basilic|Le persil|La menthe|L'épinard`,
adultes: `
a|Comment appelle-t-on le petit du sanglier ?|Le marcassin|Le faon|Le levraut|Le goret
a|Quel est le cri du hibou ?|Il hulule|Il glapit|Il cacarde|Il brame||Le renard glapit, l'oie cacarde et le cerf brame.
a|À quelle famille le lynx appartient-il ?|Les félidés|Les canidés|Les mustélidés|Les ursidés
a|Quel animal est à l'origine du mot « lupin » ?|Le loup|Le lapin|Le renard|L'ours
a|Comment s'appelle la science des oiseaux ?|L'ornithologie|L'entomologie|L'ichtyologie|L'herpétologie
a|Quel cétacé possède une longue défense torsadée ?|Le narval|Le béluga|Le cachalot|Le marsouin||Cette « corne » est en fait une dent.
a|Comment s'appelle la femelle du sanglier ?|La laie|La hase|La daine|La chevrette
a|Qu'est-ce qu'une hase ?|La femelle du lièvre|La femelle du blaireau|Un petit rapace|Une race de vache
a|Quel est l'animal le plus meurtrier pour l'être humain ?|Le moustique|Le serpent|Le requin|L'hippopotame||À cause des maladies qu'il transmet, dont le paludisme.
a|Où vit l'oryctérope ?|En Afrique subsaharienne|En Amazonie|En Sibérie|En Tasmanie
a|Quel insecte transmet la maladie du sommeil ?|La mouche tsé-tsé|Le moustique tigre|La puce|Le taon
a|Comment appelle-t-on un animal actif la nuit ?|Nocturne|Diurne|Grégaire|Sédentaire
a|Comment appelle-t-on la femelle du loup ?|La louve|La laie|La hase|La renarde
a|Quel est le cri du corbeau ?|Il croasse|Il coasse|Il jacasse|Il glousse
a|Quel est le petit du cygne ?|Le cygneau|L'oison|Le caneton|Le fauconneau
a|Quel est le plus gros rongeur du monde ?|Le capybara|Le castor|Le porc-épic|Le ragondin
a|Où nichent les abeilles maçonnes ?|Dans des cavités|Dans des ruches en paille|Sous l'eau|Au sommet des grands arbres
a|Quel animal est un « palmipède » ?|Le canard|Le faucon|Le pigeon|La poule
a|Quel est le petit de l'aigle ?|L'aiglon|Le fauconneau|Le milan|Le busard
s|Quel est le numéro atomique du carbone ?|6|8|12|14
s|Qui a découvert la pénicilline en 1928 ?|Alexander Fleming|Louis Pasteur|Robert Koch|Edward Jenner
s|Quelle est l'unité de la résistance électrique ?|L'ohm|Le watt|Le farad|Le coulomb
s|Quel savant a formulé la loi de la gravitation universelle ?|Isaac Newton|Galilée|Johannes Kepler|Albert Einstein
s|Quel métal est liquide à température ambiante ?|Le mercure|Le plomb|L'étain|Le zinc
s|Quel est le symbole chimique du potassium ?|K|P|Po|Pt
s|Quel physicien a donné son nom à l'unité de fréquence ?|Hertz|Watt|Volta|Pascal
s|Quelle scientifique a reçu deux prix Nobel, en physique et en chimie ?|Marie Curie|Irène Joliot-Curie|Rosalind Franklin|Ada Lovelace
s|Quel est le principal constituant du verre ordinaire ?|La silice|Le calcaire|L'argile|Le soufre
s|Quelle est l'unité de la puissance ?|Le watt|Le joule|Le volt|Le pascal
s|Quel gaz fait gonfler les ballons qui s'envolent dans les fêtes ?|L'hélium|Le néon|Le dioxyde de carbone|L'argon
s|Qui a proposé la théorie de l'évolution par sélection naturelle dans « L'Origine des espèces » ?|Charles Darwin|Gregor Mendel|Louis Pasteur|Isaac Newton
s|Quel instrument mesure la pression atmosphérique ?|Le baromètre|L'anémomètre|Le thermomètre|L'hygromètre
e|Quelle est la planète la plus chaude du système solaire ?|Vénus|Mercure|Mars|Jupiter||Son épaisse atmosphère piège la chaleur : environ 460 °C en surface.
e|Quelle couche de l'atmosphère est la plus proche du sol ?|La troposphère|La stratosphère|La mésosphère|La thermosphère
e|Quelle est la planète la plus éloignée du Soleil ?|Neptune|Uranus|Saturne|Jupiter
e|Quel conifère perd toutes ses aiguilles avant l'hiver ?|Le mélèze|Le sapin|Le pin sylvestre|L'épicéa
e|Quelle phase de la Lune suit le premier quartier ?|La lune gibbeuse croissante|La nouvelle lune|Le dernier quartier|Le premier croissant
e|Quel phénomène explique les marées ?|L'attraction de la Lune et du Soleil|Le vent du large|La rotation des courants|La fonte des glaces
n|Quel organe produit l'insuline ?|Le pancréas|Le foie|La rate|La thyroïde
n|Combien l'être humain adulte a-t-il d'os, en général ?|206|186|226|256
n|Quelle vitamine la peau fabrique-t-elle grâce au soleil ?|La vitamine D|La vitamine C|La vitamine A|La vitamine K
n|Quel est le groupe sanguin dit « donneur universel » pour les globules rouges ?|O négatif|AB positif|A positif|B négatif
n|Dans quelle partie du corps se trouve l'os appelé étrier ?|L'oreille|Le genou|Le pied|Le poignet||C'est le plus petit os du corps humain.
n|Quel est le plus grand organe du corps humain ?|La peau|Le foie|Le cerveau|Les poumons
n|Combien de valves principales a le cœur humain ?|4|2|3|6
k|Quelle est la valeur de pi au centième ?|3,14|3,16|3,41|3,12
k|Combien y a-t-il de degrés dans un cercle complet ?|360|180|400|300
k|Combien font 12 % de 50 ?|6|5|8|12
k|Combien font 25 × 16 ?|400|350|420|450
k|Quelle est la racine carrée de 196 ?|14|13|16|18
k|Quel nombre suit logiquement 1, 1, 2, 3, 5, 8 ?|13|11|12|16
k|Combien font trois huitièmes de 80 ?|30|24|32|40
g|Quelle est la capitale de la Nouvelle-Zélande ?|Wellington|Auckland|Christchurch|Hamilton
g|Quel détroit sépare l'Espagne du Maroc ?|Gibraltar|Le Bosphore|Messine|Ormuz
g|Quel est le plus long fleuve de France ?|La Loire|La Seine|Le Rhône|La Garonne||Elle parcourt un peu plus de 1 000 kilomètres.
g|Quelle est la capitale du Kazakhstan ?|Astana|Almaty|Tachkent|Bichkek
g|Dans quel pays se trouve la ville de Tombouctou ?|Le Mali|Le Niger|Le Sénégal|Le Tchad
g|Quelle est la préfecture de la Creuse ?|Guéret|Aubusson|Tulle|Limoges
g|Quel pays a pour capitale Reykjavik ?|L'Islande|La Norvège|La Finlande|L'Estonie
g|Quelle est la capitale du Maroc ?|Rabat|Casablanca|Marrakech|Fès
g|Quelle ville suisse est le siège des autorités fédérales ?|Berne|Zurich|Genève|Bâle||Officiellement, c'est la « ville fédérale » : la Suisse n'a pas de capitale désignée.
g|Dans quel océan se trouve l'archipel des Açores ?|L'Atlantique|L'Indien|Le Pacifique|L'Arctique
g|Quel est le point culminant de l'Afrique ?|Le Kilimandjaro|Le mont Kenya|Le Toubkal|Le mont Cameroun
g|Quelle est la préfecture du Finistère ?|Quimper|Brest|Vannes|Morlaix
g|Quel canal relie la mer Rouge à la Méditerranée ?|Le canal de Suez|Le canal de Panama|Le canal de Corinthe|Le canal de Kiel
g|Quel pays n'a pas de frontière avec la France métropolitaine ?|L'Autriche|Le Luxembourg|Andorre|Monaco
g|Quelle est la capitale du Danemark ?|Copenhague|Oslo|Stockholm|Aarhus
g|Quelle est la capitale de la Hongrie ?|Budapest|Bucarest|Prague|Vienne
g|Quelle est la préfecture de la Dordogne ?|Périgueux|Bergerac|Sarlat|Agen
g|Quelle est la préfecture de la Moselle ?|Metz|Nancy|Strasbourg|Thionville
g|Dans quel pays se trouve la ville de Marrakech ?|Le Maroc|L'Algérie|La Tunisie|L'Égypte
g|Quel fleuve traverse Budapest et Vienne ?|Le Danube|Le Rhin|L'Elbe|La Vistule
g|Quelle est la capitale du Vietnam ?|Hanoï|Hô Chi Minh-Ville|Bangkok|Phnom Penh
h|En quelle année a été signé l'édit de Nantes ?|1598|1515|1685|1610||Signé par Henri IV, il fut révoqué par Louis XIV en 1685.
h|Qui était président de la République française avant François Mitterrand ?|Valéry Giscard d'Estaing|Georges Pompidou|Charles de Gaulle|Jacques Chirac
h|En quelle année les Françaises ont-elles obtenu le droit de vote ?|1944|1936|1918|1958||Elles ont voté pour la première fois en 1945.
h|Quelle bataille a mis fin au règne de Napoléon Ier en 1815 ?|Waterloo|Austerlitz|Iéna|Wagram
h|Qui a prononcé le discours « I have a dream » en 1963 ?|Martin Luther King|Malcolm X|John F. Kennedy|Nelson Mandela
h|Quel traité a officiellement mis fin à la guerre entre l'Allemagne et les Alliés en 1919 ?|Le traité de Versailles|Le traité de Rome|Le traité de Maastricht|Le traité de Verdun
h|Quel roi a été vainqueur à Marignan en 1515 ?|François Ier|Henri II|Louis XII|Charles VIII
h|Quel roi a été assassiné par Ravaillac en 1610 ?|Henri IV|Henri III|Louis XIII|Charles IX
h|Quel garde des Sceaux a porté l'abolition de la peine de mort en France en 1981 ?|Robert Badinter|Simone Veil|Jacques Toubon|Gaston Defferre
h|Quelle loi de 1905 organise la laïcité en France ?|La séparation des Églises et de l'État|La liberté de la presse|L'école obligatoire|Les congés payés
h|En quelle année Constantinople est-elle tombée aux mains des Ottomans ?|1453|1492|1204|1571
h|Quelle ministre a porté la loi dépénalisant l'avortement en 1975 ?|Simone Veil|Françoise Giroud|Édith Cresson|Gisèle Halimi
h|Dans quelle ville Jeanne d'Arc a-t-elle été brûlée ?|Rouen|Orléans|Reims|Chinon
h|Quel empereur romain a fait construire un mur au nord de l'Angleterre ?|Hadrien|Néron|Auguste|Constantin
h|Quel président français a succédé à Charles de Gaulle en 1969 ?|Georges Pompidou|Valéry Giscard d'Estaing|François Mitterrand|René Coty
h|En quelle année a eu lieu la chute de l'Empire romain d'Occident ?|476|410|800|1453
h|Qui fut surnommé « le Tigre » et « le Père la Victoire » ?|Georges Clemenceau|Philippe Pétain|Ferdinand Foch|Aristide Briand
h|Quel roi de France a fait construire Chambord ?|François Ier|Louis XIV|Henri IV|Louis XI
h|Quel général romain a conquis la Gaule ?|Jules César|Pompée|Marc Antoine|Auguste
h|En quelle année l'euro est-il arrivé en pièces et billets ?|2002|1999|2000|2005
h|Quel baron a transformé Paris sous le Second Empire ?|Haussmann|Coubertin|Eiffel|Rothschild
h|Quelle ligne fortifiée la France a-t-elle construite face à l'Allemagne dans les années 1930 ?|La ligne Maginot|La ligne Siegfried|Le mur de l'Atlantique|La ligne Gothique
c|Qui a écrit « Madame Bovary » ?|Gustave Flaubert|Stendhal|Honoré de Balzac|Émile Zola
c|Qui a écrit « L'Étranger » ?|Albert Camus|Jean-Paul Sartre|André Malraux|Boris Vian
c|Qui a écrit « À la recherche du temps perdu » ?|Marcel Proust|André Gide|Paul Valéry|Colette
c|Quel recueil Charles Baudelaire a-t-il publié en 1857 ?|Les Fleurs du mal|Les Contemplations|Alcools|Romances sans paroles
c|Qui a créé le personnage d'Hercule Poirot ?|Agatha Christie|Arthur Conan Doyle|Georges Simenon|Gaston Leroux
c|Qui a écrit « Le Deuxième Sexe » ?|Simone de Beauvoir|Marguerite Duras|Colette|Françoise Sagan
c|Qui a écrit « Candide » ?|Voltaire|Jean-Jacques Rousseau|Denis Diderot|Montesquieu
c|Qui a écrit « Bonjour tristesse » ?|Françoise Sagan|Marguerite Yourcenar|Colette|Nathalie Sarraute
r|Qui a sculpté « Le Penseur » ?|Auguste Rodin|Camille Claudel|Antoine Bourdelle|Aristide Maillol
r|Quel musée abrite « Guernica » de Picasso ?|Le musée Reina Sofía|Le Prado|Le Louvre|Le MoMA||Le tableau n'est arrivé en Espagne qu'en 1981, après des décennies à New York.
r|Qui a peint « La Liberté guidant le peuple » ?|Eugène Delacroix|Théodore Géricault|Jacques-Louis David|Gustave Courbet
r|Quel peintre s'est coupé l'oreille ?|Vincent van Gogh|Paul Gauguin|Paul Cézanne|Claude Monet
m|Qui a composé le « Boléro » ?|Maurice Ravel|Claude Debussy|Georges Bizet|Erik Satie
m|Qui chantait « Ne me quitte pas » en 1959 ?|Jacques Brel|Georges Brassens|Léo Ferré|Charles Aznavour
m|Qui a composé « Les Quatre Saisons » ?|Antonio Vivaldi|Johann Sebastian Bach|Georg Friedrich Haendel|Joseph Haydn
m|Dans quel opéra entend-on « L'amour est un oiseau rebelle » ?|Carmen|La Traviata|Faust|Tosca
m|Qui chantait « La Vie en rose » ?|Édith Piaf|Barbara|Dalida|Juliette Gréco
m|Qui a composé « Carmen » ?|Georges Bizet|Giuseppe Verdi|Jules Massenet|Charles Gounod
m|Quel groupe suédois a chanté « Dancing Queen » ?|ABBA|Roxette|Ace of Base|Europe
m|Qui chantait « Thriller » ?|Michael Jackson|Prince|Stevie Wonder|Lionel Richie
m|Qui a chanté « Allumer le feu » ?|Johnny Hallyday|Eddy Mitchell|Jean-Jacques Goldman|Renaud
m|Quel duo français casqué a créé le tube « One More Time » ?|Daft Punk|Justice|Air|Cassius
m|Qui chantait « Like a Virgin » ?|Madonna|Cyndi Lauper|Kylie Minogue|Blondie
p|Qui a réalisé « Les Quatre Cents Coups » ?|François Truffaut|Jean-Luc Godard|Claude Chabrol|Louis Malle
p|Qui a réalisé « Psychose » ?|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Billy Wilder
p|Qui a réalisé « Les Dents de la mer » ?|Steven Spielberg|George Lucas|Martin Scorsese|James Cameron
p|Qui joue Jack Dawson dans le film « Titanic » ?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Johnny Depp
p|Dans quelle série trouve-t-on Ross, Rachel et Chandler ?|Friends|Seinfeld|How I Met Your Mother|Beverly Hills
p|Quel agent secret porte le matricule 007 ?|James Bond|Jason Bourne|Ethan Hunt|Jack Bauer
p|Dans quel film Marty McFly voyage-t-il en DeLorean ?|Retour vers le futur|Terminator|Blade Runner|Total Recall
p|Dans « Le Père Noël est une ordure », quelle troupe joue ?|Le Splendid|Les Inconnus|Les Nuls|Les Robins des Bois
p|Dans « Kaamelott », qui joue le roi Arthur ?|Alexandre Astier|Lionnel Astier|Franck Pitiot|Jean-Christophe Hembert
p|Dans « Game of Thrones », quel animal est l'emblème de la famille Stark ?|Le loup|Le lion|Le cerf|Le dragon
p|Quel film français de 2011 réunit Omar Sy et François Cluzet ?|Intouchables|The Artist|Polisse|La Haine
p|Dans quelle ville se passe le film « La Cité de la peur » ?|Cannes|Nice|Monaco|Saint-Tropez
d|Qui a créé Tintin ?|Hergé|André Franquin|Albert Uderzo|Morris
d|Qui a dessiné les premières aventures d'Astérix ?|Albert Uderzo|Hergé|Peyo|Morris
d|Quel gaffeur travaille à la rédaction du journal « Spirou » ?|Gaston Lagaffe|Achille Talon|Cubitus|Iznogoud
d|Qui a créé les Schtroumpfs ?|Peyo|Hergé|Marcel Gotlib|Jean Roba
j|Au Scrabble francophone, combien de points vaut la lettre K ?|10|8|5|4||Comme W, X, Y et Z.
j|Combien de lettres pioche chaque joueur au début d'une partie de Scrabble ?|7|6|8|9
j|À la belote, combien de cartes contient le jeu ?|32|52|54|78
j|Quel jeu vidéo né en Union soviétique consiste à emboîter des pièces qui tombent ?|Tetris|Pac-Man|Pong|Space Invaders
j|Aux dames à 100 cases, combien de pions chaque joueur a-t-il au départ ?|20|12|16|24
j|Dans quel jeu de société cherche-t-on le coupable, l'arme et la pièce du crime ?|Le Cluedo|Le Risk|Le Monopoly|Le Scrabble
v|Dans quelle ville se joue le tournoi de Roland-Garros ?|Paris|Nice|Lyon|Monte-Carlo
v|Combien d'épreuves comporte un décathlon ?|10|7|12|5
v|En quelle année la France a-t-elle remporté sa première Coupe du monde masculine de football ?|1998|1984|2000|2018
v|Combien de temps dure une mi-temps de rugby à XV ?|40 minutes|45 minutes|35 minutes|30 minutes
v|Quel sportif français a remporté trois médailles d'or aux Jeux olympiques de Grenoble en 1968 ?|Jean-Claude Killy|Luc Alphand|Alain Prost|Michel Platini
v|Dans quelle ville se court une célèbre épreuve automobile de 24 heures en France ?|Le Mans|Magny-Cours|Dijon|Reims
u|Quel fromage est l'ingrédient traditionnel de l'aligot ?|La tome fraîche|Le comté|Le roquefort|Le reblochon||Le reblochon, c'est pour la tartiflette.
u|Quelle épice, tirée d'une fleur de crocus, est la plus chère du monde ?|Le safran|La vanille|La cardamome|Le curcuma
u|Quelle sauce accompagne traditionnellement les œufs Bénédicte ?|La hollandaise|La béchamel|La béarnaise|L'aïoli
u|Dans quelle région viticole se trouve Pomerol ?|Le Bordelais|La Bourgogne|L'Alsace|La vallée du Rhône
u|Quel est l'ingrédient de base du houmous ?|Le pois chiche|La lentille|La fève|Le haricot blanc
u|Quel fromage met-on traditionnellement dans une tartiflette ?|Le reblochon|Le comté|Le cantal|Le munster
u|De quelle région vient le kouign-amann ?|La Bretagne|L'Alsace|La Provence|La Normandie
u|Quel alcool utilise-t-on dans le mojito ?|Le rhum|La vodka|Le gin|La tequila
u|Avec quelle viande prépare-t-on l'osso buco ?|Du veau|Du bœuf|De l'agneau|Du porc
u|Quel légume donne sa couleur au bortsch ?|La betterave|La tomate|Le chou rouge|Le poivron`
};

// Questions difficiles : même format, même découpage par âge
window.DIFFICILES = {
petits: `
a|Quel animal dort la tête en bas ?|🦇 La chauve-souris|🐿️ L'écureuil|🦉 Le hibou
a|Qui est le bébé de la brebis ?|🐑 L'agneau|🐮 Le veau|🐥 Le poussin
a|Quel animal garde son petit dans une poche ?|🦘 Le kangourou|🦒 La girafe|🐘 L'éléphant
a|Quel animal construit des barrages dans la rivière ?|🦫 Le castor|🦆 Le canard|🐸 La grenouille
a|Combien de pattes a une fourmi ?|6|4|8
a|Qui est le bébé de la vache ?|🐮 Le veau|🐴 Le poulain|🐑 L'agneau
a|Quel animal fabrique une toile ?|🕷️ L'araignée|🐜 La fourmi|🐝 L'abeille
a|Quel animal vit très longtemps et marche très lentement ?|🐢 La tortue|🐇 Le lièvre|🐎 Le cheval
a|Combien de pattes a un oiseau ?|2|4|6
a|Comment s'appelle la maison du chien ?|🏠 La niche|🐝 La ruche|🪺 Le nid
a|Quel oiseau peut répéter des mots ?|🦜 Le perroquet|🦆 Le canard|🐔 La poule
a|Quel est le plus grand animal ?|🐋 La baleine|🐘 L'éléphant|🦒 La girafe
s|Que devient un glaçon au soleil ?|💧 De l'eau|🪨 Un caillou|❄️ De la neige
s|De quoi a-t-on besoin pour voir dans le noir ?|🔦 Une lampe|🥄 Une cuillère|🧦 Des chaussettes
s|Lequel de ces objets flotte sur l'eau ?|🪵 Un morceau de bois|🪨 Un caillou|🔑 Une clé
s|Qu'est-ce qui coule très vite au fond de l'eau ?|🪨 Un caillou|🪶 Une plume|🍃 Une feuille
e|En quelle saison beaucoup d'arbres perdent-ils leurs feuilles ?|🍂 En automne|☀️ En été|🌷 Au printemps
e|De quelle couleur est le ciel quand il fait beau ?|🔵 Bleu|🟢 Vert|🔴 Rouge
e|Combien de saisons y a-t-il dans l'année ?|4|2|7
n|Avec quoi mâche-t-on les aliments ?|🦷 Les dents|👂 Les oreilles|👀 Les yeux
n|Qu'est-ce qui bat dans ta poitrine ?|❤️ Le cœur|🧠 Le cerveau|👅 La langue
n|Où se trouve le genou ?|🦵 Sur la jambe|💪 Sur le bras|👃 Sur le visage
n|Combien as-tu de doigts avec tes deux mains ?|10|5|8
k|Combien font 5 + 3 ?|8|7|9
k|Quel jour vient juste après mardi ?|Mercredi|Lundi|Jeudi
k|Combien de côtés a un carré ?|4|3|5
k|Combien font 5 + 5 ?|10|8|12
k|Combien font 5 moins 2 ?|3|2|4
k|Combien y a-t-il de jours dans une semaine ?|7|5|10
k|Quel jour vient juste après dimanche ?|Lundi|Samedi|Jeudi
g|Dans quelle ville se trouve la tour Eiffel ?|🗼 À Paris|🏖️ À Nice|⛰️ À Grenoble
g|Comment s'appelle la planète où nous vivons ?|🌍 La Terre|🪐 Saturne|🔴 Mars
g|Comment s'appelle une maison faite en blocs de neige ?|🧊 Un igloo|⛺ Une tente|🏰 Un château
g|Que crache un volcan ?|🌋 De la lave|🏖️ Du sable|❄️ De la neige
g|De quelles couleurs est le drapeau français ?|Bleu, blanc, rouge|Vert, jaune, bleu|Noir, rouge, jaune
g|Où se trouve Paris ?|En France|Au Japon|Au Brésil
g|Qu'est-ce qui guide les bateaux la nuit au bord de la mer ?|💡 Le phare|🗼 La tour Eiffel|⛪ L'église
g|Où mange-t-on beaucoup de spaghettis ?|🍝 En Italie|🐧 Au pôle Sud|🌙 Sur la Lune
g|Comment est l'eau de la mer ?|🧂 Salée|🍬 Sucrée|🌶️ Piquante
g|Qui conduit un avion ?|🧑‍✈️ Le pilote|🧑‍🌾 Le fermier|🧑‍🍳 Le cuisinier
g|Où vivent les ours polaires ?|❄️ Dans le Grand Nord|🌵 Dans le désert|🌴 Dans la jungle
g|Comment s'appelle la maison d'un chevalier ?|🏰 Le château|⛺ La tente|🏢 L'immeuble
c|Chez quels animaux Boucle d'or entre-t-elle ?|🐻 Chez les ours|🐺 Chez les loups|🦊 Chez les renards
c|Que sème le Petit Poucet pour retrouver son chemin ?|🪨 Des cailloux|🌸 Des fleurs|🍬 Des bonbons
c|Quel animal porte des bottes dans un conte célèbre ?|🐱 Le chat|🐶 Le chien|🐴 Le cheval
c|Qui dort pendant cent ans dans un conte ?|La Belle au bois dormant|Cendrillon|Le Petit Chaperon rouge
c|Qui vit dans une lampe magique ?|🧞 Le génie|🧜 La sirène|🐺 Le loup
c|Quel animal gagne la course contre le lièvre dans la fable ?|🐢 La tortue|🐌 L'escargot|🐸 La grenouille
c|Comment s'appelle le petit garçon en bois qui devient vivant ?|Pinocchio|Aladin|Peter Pan
c|Quelle créature est moitié femme, moitié poisson ?|🧜 La sirène|🧚 La fée|🧙 La sorcière
c|Avec quoi la fée fait-elle de la magie ?|🪄 Une baguette|🥄 Une cuillère|🔨 Un marteau
r|Quelle couleur obtient-on en mélangeant du rouge et du blanc ?|🌸 Rose|🟢 Vert|🟣 Violet
r|Quelle couleur fait-on avec du rouge et du jaune ?|🟠 Orange|🟢 Vert|🟣 Violet
r|Quelle couleur fait-on avec du bleu et du rouge ?|🟣 Violet|🟢 Vert|🟠 Orange
r|Qui se sert de pinceaux et de couleurs pour faire des tableaux ?|🎨 Le peintre|🚒 Le pompier|🥖 Le boulanger
m|Sur quel instrument tape-t-on avec des baguettes ?|🥁 Le tambour|🎺 La trompette|🎸 La guitare
m|Que chante-t-on quand on souffle ses bougies ?|🎂 Joyeux anniversaire|🌙 Au clair de la lune|⛪ Frère Jacques
m|Dans la chanson, qui dort alors qu'on lui demande de sonner les matines ?|🔔 Frère Jacques|🌙 Pierrot|👑 Le roi Dagobert
m|Dans la chanson, qui a mis sa culotte à l'envers ?|👑 Le roi Dagobert|🌙 Pierrot|🐺 Le loup
p|Quel dessin animé raconte l'histoire d'un petit éléphant qui vole ?|🐘 Dumbo|🦌 Bambi|🦁 Simba
p|Quel animal est Bambi ?|🦌 Un faon|🐰 Un lapin|🐻 Un ourson
p|Dans « Vaiana », où part l'héroïne ?|🌊 Sur l'océan|🏔️ Dans la neige|🚀 Dans l'espace
p|Dans « Cars », que sont les personnages ?|🚗 Des voitures|✈️ Des avions|🐶 Des chiens
d|Comment s'appelle le frère de Peppa Pig ?|George|Pedro|Sacha
d|Comment s'appelle le petit garçon chef de « La Pat' Patrouille » ?|Ryder|Marcus|Chase
d|Dans « La Pat' Patrouille », quel métier fait Marcus, le dalmatien ?|🚒 Pompier|🍞 Boulanger|📬 Facteur
d|Comment s'appelle le chien de Mickey ?|🐶 Pluto|🦆 Donald|🐿️ Tic
d|Comment s'appelle l'ami tigre de Winnie l'ourson ?|🐯 Tigrou|🐷 Porcinet|🐴 Bourriquet
d|Que mange Winnie l'ourson ?|🍯 Du miel|🧀 Du fromage|🍕 De la pizza
d|Comment s'appelle l'éléphant en costume vert des livres ?|🐘 Babar|🦒 Sophie|🐭 Mimi
d|Qui est le méchant sorcier qui poursuit les Schtroumpfs ?|🧙 Gargamel|🐱 Azraël|🧔 Le Grand Schtroumpf
j|Combien de joueurs faut-il pour jouer aux dames ?|2|3|4
j|À pierre, feuille, ciseaux, que bat la pierre ?|✂️ Les ciseaux|📄 La feuille|Rien du tout
j|Dans quel jeu saute-t-on à cloche-pied jusqu'au ciel ?|La marelle|Les billes|Les dominos
j|Au jeu de l'oie, que lance-t-on pour avancer ?|🎲 Des dés|🃏 Des cartes|⚽ Un ballon
v|Dans quel sport utilise-t-on une raquette ?|🎾 Le tennis|🏊 La natation|🏉 Le rugby
v|Quel sport se joue avec un ballon et un panier ?|🏀 Le basket|🎾 Le tennis|🏊 La natation
v|Que donne-t-on au champion ?|🥇 Une médaille d'or|🥔 Une pomme de terre|🧦 Une chaussette
v|Combien de quilles y a-t-il au bowling ?|10|3|20
u|Avec quoi fabrique-t-on le beurre ?|🥛 De la crème|🥚 Des œufs|🌾 De la farine
u|Quel fruit devient un pruneau quand il sèche ?|La prune|Le raisin|L'abricot
u|Avec quoi fait-on du jus d'orange ?|🍊 Des oranges|🍎 Des pommes|🥕 Des carottes
u|Quel fruit pousse en grappes sur la vigne ?|🍇 Le raisin|🍌 La banane|🍓 La fraise
u|Avec quoi fait-on les crêpes ?|🥚 De la farine, des œufs et du lait|🥬 De la salade|🐟 Du poisson`,
enfants: `
a|Comment s'appelle le petit du lièvre ?|Le levraut|Le lapereau|Le marcassin|Le faon||Le lapereau est le petit du lapin.
a|Quel est l'oiseau le plus haut et le plus lourd du monde ?|L'autruche|L'aigle royal|Le cygne|L'albatros||L'albatros hurleur, lui, a la plus grande envergure.
a|Comment appelle-t-on un animal qui ne mange que des plantes ?|Un herbivore|Un carnivore|Un omnivore|Un insectivore
a|Comment les poissons respirent-ils sous l'eau ?|Avec des branchies|Avec des poumons|Avec leurs nageoires|Avec leurs écailles
a|Quel est le plus grand poisson du monde ?|Le requin-baleine|Le requin blanc|L'espadon|Le thon||La baleine bleue est plus grande, mais c'est un mammifère.
a|Comment s'appelle le cri de l'éléphant ?|Le barrissement|Le rugissement|Le hennissement|Le bêlement
a|Comment s'appelle le petit du cerf ?|Le faon|Le chevreau|Le marcassin|Le levraut
a|Comment s'appelle le mâle de la brebis ?|Le bélier|Le bouc|Le taureau|Le jars
a|Comment appelle-t-on un animal qui mange surtout de la viande ?|Un carnivore|Un herbivore|Un rongeur|Un ruminant
a|Quel est le plus petit oiseau du monde ?|Un colibri|Un moineau|Une mésange|Un rouge-gorge
a|Combien de temps environ vit une abeille ouvrière en été ?|Quelques semaines|Une journée|5 ans|20 ans
a|Quel animal est un crustacé ?|Le crabe|La moule|La sardine|La méduse
a|Quel animal est le petit de la cane ?|Le caneton|Le poussin|L'oison|Le coucou
a|Quel cri pousse la chouette ?|Elle hulule|Elle roucoule|Elle caquette|Elle croasse
s|À quelle température l'eau bout-elle au niveau de la mer ?|100 °C|50 °C|80 °C|200 °C
s|Comment s'appelle le passage de l'eau liquide à la vapeur ?|L'évaporation|La condensation|La fusion|La solidification
s|Quel instrument sert à observer les étoiles ?|Le télescope|Le microscope|Le périscope|Le stéthoscope
s|Quelle énergie fait tourner une éolienne ?|Le vent|Le pétrole|Le charbon|La marée
s|Quel instrument sert à peser ?|La balance|Le thermomètre|La boussole|Le chronomètre
e|Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|Neptune
e|Combien de temps la Terre met-elle pour faire le tour du Soleil ?|Un an|Un mois|Un jour|Un siècle
e|Quelle planète est la plus grosse du système solaire ?|Jupiter|Saturne|La Terre|Neptune
e|Combien de temps la Terre met-elle pour faire un tour sur elle-même ?|Environ 24 heures|Environ une heure|Environ un mois|Environ un an
e|Quel astre tourne autour de la Terre ?|La Lune|Le Soleil|Mars|Vénus
n|Combien de dents a en général un adulte, avec les dents de sagesse ?|32|28|24|20
n|Comment appelle-t-on les premières dents, qui commencent à tomber vers six ans ?|Les dents de lait|Les dents de sagesse|Les dents définitives|Les défenses
n|Dans quel organe arrivent les aliments après l'œsophage ?|L'estomac|Le poumon|Le foie|Le rein
n|Quelle articulation relie le bras à l'avant-bras ?|Le coude|Le genou|Le poignet|La cheville
n|Quels vaisseaux ramènent le sang vers le cœur ?|Les veines|Les artères|Les nerfs|Les bronches
k|Combien font 12 × 12 ?|144|124|142|122
k|Quel est le quart de 100 ?|25|20|40|50
k|Combien de secondes y a-t-il dans une heure ?|3 600|60|600|6 000
k|Combien font 15 × 4 ?|60|45|50|75
k|Combien y a-t-il de centimètres dans deux mètres et demi ?|250|25|205|2 500
k|Comment appelle-t-on un angle de 90 degrés ?|Un angle droit|Un angle plat|Un angle aigu|Un angle obtus
k|Combien font 100 moins 37 ?|63|73|67|53
g|Quelle est la capitale de l'Italie ?|Rome|Venise|Milan|Naples
g|Quelle est la capitale du Portugal ?|Lisbonne|Porto|Séville|Madrid
g|Combien y a-t-il d'étoiles sur le drapeau européen ?|12|10|15|27
g|Quel est le plus haut sommet des Alpes ?|Le mont Blanc|Le Cervin|L'Everest|Le puy de Dôme
g|Dans lequel de ces pays l'allemand est-il la langue principale ?|L'Autriche|La Belgique|Les Pays-Bas|Le Danemark
g|Quel océan borde la côte ouest de la France métropolitaine ?|L'Atlantique|Le Pacifique|L'Indien|L'Arctique
g|Quel grand fleuve traverse l'Égypte ?|Le Nil|L'Amazone|Le Danube|Le Congo
g|Quelle ville est considérée comme la capitale de la Suisse ?|Berne|Genève|Zurich|Bâle
g|Quelle est la capitale du Japon ?|Tokyo|Kyoto|Osaka|Pékin
g|Quel est le plus grand continent ?|L'Asie|L'Afrique|L'Europe|L'Océanie
g|Quel océan se trouve entre l'Afrique et l'Australie ?|L'océan Indien|L'Atlantique|L'océan Arctique|La Méditerranée
g|Dans quel pays se trouve la ville de Venise ?|L'Italie|La Grèce|L'Espagne|La Croatie
g|Quelle ville française est célèbre pour ses anciens papes et son pont ?|Avignon|Lyon|Lille|Brest
g|Quel fleuve passe à Lyon et à Avignon ?|Le Rhône|La Seine|La Garonne|La Loire
h|Sur quelle île Napoléon Bonaparte est-il né ?|La Corse|La Sicile|L'île d'Elbe|Sainte-Hélène||Il a été exilé sur l'île d'Elbe, puis à Sainte-Hélène.
h|Quel roi de France a été guillotiné pendant la Révolution ?|Louis XVI|Louis XIV|Henri IV|François Ier
h|Quel savant a mis au point un vaccin contre la rage en 1885 ?|Louis Pasteur|Pierre Curie|Gustave Eiffel|Thomas Edison
h|Selon une chanson, quel empereur a eu l'idée d'inventer l'école ?|Charlemagne|Napoléon|Jules César|Néron||En réalité, l'école existait bien avant lui, mais il l'a encouragée.
h|Au temps de Vercingétorix, quel nom les Romains donnaient-ils à notre pays ?|La Gaule|La Germanie|L'Hispanie|L'Helvétie
h|Avec quelle pierre taillait-on des outils à la préhistoire ?|Le silex|La craie|L'ardoise|Le charbon
h|Dans quel château Louis XIV a-t-il installé sa cour ?|Versailles|Chambord|Chenonceau|Amboise
h|Combien de temps Louis XIV a-t-il été roi ?|72 ans|20 ans|45 ans|10 ans
h|Quel ancien peuple d'Amérique a construit le Machu Picchu ?|Les Incas|Les Vikings|Les Gaulois|Les Romains
h|Comment s'appelle l'époque où les humains ont commencé à cultiver et à élever des animaux ?|Le Néolithique|Le Paléolithique|La Renaissance|L'Antiquité
h|Quel roi est associé à la « poule au pot » ?|Henri IV|Louis XIV|Clovis|Charlemagne
h|Quel explorateur a lancé le premier tour du monde en bateau ?|Magellan|Christophe Colomb|Jacques Cartier|Marco Polo||Il est mort en route : c'est Elcano qui a ramené le navire.
h|Quelle prison parisienne a été prise le 14 juillet 1789 ?|La Bastille|La Conciergerie|Le Louvre|La Santé
h|Quel général corse est devenu empereur des Français ?|Napoléon Bonaparte|Charles de Gaulle|La Fayette|Joffre
h|Quels frères ont fait voler le premier avion à moteur en 1903 ?|Les frères Wright|Les frères Montgolfier|Les frères Lumière|Les frères Grimm
c|Qui a écrit « Alice au pays des merveilles » ?|Lewis Carroll|Roald Dahl|J. K. Rowling|Charles Perrault
c|Qui a écrit « Charlie et la Chocolaterie » ?|Roald Dahl|Lewis Carroll|Jules Verne|La comtesse de Ségur
c|Qui a écrit le conte « La Petite Sirène » ?|Hans Christian Andersen|Charles Perrault|Jean de La Fontaine|Lewis Carroll
c|Quel héros de la forêt de Sherwood vole les riches pour aider les pauvres ?|Robin des Bois|Peter Pan|Lancelot|Zorro
c|À Poudlard, dans quelle maison Harry Potter est-il envoyé ?|Gryffondor|Serpentard|Serdaigle|Poufsouffle
c|Qui a écrit les contes « La Belle au bois dormant » et « Le Petit Poucet » en 1697 ?|Charles Perrault|Jean de La Fontaine|Victor Hugo|Jules Verne
c|Dans « Peter Pan », quel animal poursuit le capitaine Crochet ?|Le crocodile|Le requin|Le perroquet|Le lion
c|Dans la fable, qui n'a pas fait de réserves pour l'hiver ?|La cigale|La fourmi|Le renard|La tortue
c|Comment s'appelle l'elfe de maison libéré grâce à une chaussette dans « Harry Potter » ?|Dobby|Kreattur|Winky|Hedwige
c|Comment s'appelle la chouette de Harry Potter ?|Hedwige|Errol|Coquecigrue|Croûtard
r|Dans quel musée se trouve « La Joconde » ?|Le Louvre|Le musée d'Orsay|Le Prado|Le British Museum
r|Quelle couleur obtient-on en mélangeant du bleu et du rouge ?|Violet|Vert|Orange|Jaune
r|Quel support tient la toile pendant que l'artiste peint ?|Le chevalet|La palette|Le pupitre|Le pinceau
r|Quel peintre néerlandais a peint des tournesols dans un vase ?|Vincent van Gogh|Rembrandt|Claude Monet|Pablo Picasso
m|Combien de lignes a une portée de musique ?|5|4|6|7
m|À quelle famille d'instruments la trompette appartient-elle ?|Les cuivres|Les cordes|Les percussions|Les claviers
m|Quel musicien a composé « La Petite Musique de nuit » ?|Mozart|Beethoven|Vivaldi|Bach
m|À quelle famille d'instruments le violon appartient-il ?|Les cordes|Les cuivres|Les bois|Les percussions
p|Dans « Dragons », comment s'appelle le dragon noir d'Harold ?|Krokmou|Tempête|Grump|Smaug
p|Dans « Zootopie », quel animal est Judy Hopps ?|Une lapine|Une renarde|Une loutre|Une souris
p|Qui est le grand méchant de « Star Wars » au casque noir ?|Dark Vador|Yoda|Han Solo|Luke Skywalker
p|Dans « Encanto », quel est le nom de famille de Mirabel ?|Madrigal|Rivera|Montoya|Ramirez
p|Dans « Coco », pendant quelle fête mexicaine se passe l'histoire ?|Le Jour des morts|Noël|Le carnaval|Pâques
d|Dans quelle région se trouve le village d'Astérix ?|L'Armorique|La Provence|L'Alsace|La Corse
d|Comment s'appelle la meilleure amie écureuil de Bob l'éponge ?|Sandy|Perle|Karen|Madame Puff
d|Quel chien suit Lucky Luke dans ses aventures ?|Rantanplan|Milou|Idéfix|Snoopy
d|Comment s'appelle le chien de Charlie Brown ?|Snoopy|Scooby-Doo|Pluto|Milou
d|Quel est le prénom de Parker, le garçon qui devient Spider-Man ?|Peter|Bruce|Clark|Tony
j|Aux échecs, quelle pièce faut-il absolument protéger ?|Le roi|La dame|La tour|Le fou
j|Combien y a-t-il de cartes dans un grand jeu classique, sans les jokers ?|52|32|48|60
j|Combien de pions chaque joueur a-t-il au début d'une partie d'échecs ?|8|10|12|16
j|En quel Pokémon Pikachu évolue-t-il avec une pierre foudre ?|Raichu|Pichu|Voltali|Dracaufeu
j|Comment s'appelle le petit dinosaure vert, ami de Mario ?|Yoshi|Bowser|Toad|Wario
v|Combien de joueurs une équipe de basket-ball a-t-elle sur le terrain ?|5|6|7|11
v|De quelle couleur est la ceinture d'un débutant au judo ?|Blanche|Jaune|Noire|Verte
v|Combien de temps dure un match de rugby à XV, sans les arrêts ?|80 minutes|90 minutes|60 minutes|100 minutes
v|Dans quel sport utilise-t-on un fleuret ?|L'escrime|Le tir à l'arc|Le golf|L'équitation
v|Quel maillot porte le meilleur grimpeur du Tour de France ?|Le maillot à pois|Le maillot vert|Le maillot jaune|Le maillot blanc
v|Combien de trous a un ballon de bowling classique pour les doigts ?|3|1|2|5
v|Quel sport se pratique sur un tatami ?|Le judo|Le tennis|L'aviron|Le ski
u|Avec quelle céréale fabrique-t-on le plus souvent la semoule du couscous ?|Du blé dur|Du seigle|De l'avoine|Du sarrasin
u|Quel légume est la base de la choucroute ?|Le chou|Le navet|Le poireau|L'endive
u|Quel fromage italien met-on sur une pizza margherita ?|La mozzarella|Le roquefort|Le camembert|Le comté
u|Avec quoi fabrique-t-on le tofu ?|Du soja|Du blé|Du riz|Du lait de vache
u|De quelle plante vient la vanille ?|D'une orchidée|D'un cactus|D'un sapin|D'une rose`,
ados: `
a|Quel est le plus grand primate du monde ?|Le gorille|L'orang-outan|Le chimpanzé|Le babouin
a|Quel vertébré détient le record de longévité ?|Le requin du Groenland|La tortue géante|La baleine boréale|L'éléphant d'Asie||Il pourrait vivre plus de 250 ans.
a|À quel groupe l'araignée appartient-elle ?|Les arachnides|Les insectes|Les crustacés|Les mollusques
a|Comment appelle-t-on le moment où un serpent change de peau ?|La mue|La métamorphose|L'hibernation|La migration
a|Quel félin vit habituellement en groupe ?|Le lion|Le tigre|Le léopard|Le lynx
a|De quelle couleur est le sang d'une pieuvre ?|Bleu|Rouge|Vert|Jaune||Il transporte l'oxygène grâce au cuivre, et non au fer.
a|Qu'étudie l'entomologie ?|Les insectes|Les oiseaux|Les poissons|Les champignons
a|Combien de paires d'ailes a une mouche ?|1|2|3|4
a|Quel est le reptile vivant le plus lourd ?|Le crocodile marin|Le varan de Komodo|L'anaconda vert|La tortue luth||En longueur, le python réticulé peut le dépasser.
a|Comment s'appelle le mâle de l'abeille ?|Le faux bourdon|Le bourdon|Le frelon|Le taon
a|Lequel de ces mammifères a la gestation la plus courte ?|L'opossum|La souris|Le lapin|Le chat||Celle de l'opossum de Virginie dure environ 12 à 13 jours.
a|À quel groupe les coraux appartiennent-ils ?|Les animaux|Les plantes|Les algues|Les champignons
a|Quelle science étudie les poissons ?|L'ichtyologie|L'ornithologie|L'herpétologie|L'entomologie
a|Quel est le plus rapide des animaux marins de cette liste ?|L'espadon voilier|Le poisson-lune|L'hippocampe|La méduse
s|Quel est le symbole chimique du fer ?|Fe|F|Fr|Fm
s|Quel est le symbole chimique du sodium ?|Na|So|S|Sn||Il vient du latin « natrium ».
s|Quelle est l'unité de mesure d'une force ?|Le newton|Le joule|Le watt|Le pascal
s|Quel est le symbole chimique du cuivre ?|Cu|Co|Cr|Ca
s|Quelle est l'unité de l'intensité du courant électrique ?|L'ampère|Le volt|L'ohm|Le watt
e|Dans quelle galaxie se trouve le système solaire ?|La Voie lactée|Andromède|Le Triangle|Le Sombrero
e|Quel gaz les plantes captent-elles dans l'air pour fabriquer leurs sucres ?|Le dioxyde de carbone|L'oxygène|L'azote|L'hydrogène
e|Quelle est la plus grande lune de Jupiter ?|Ganymède|Europe|Io|Callisto
e|Quelle planète a l'axe de rotation presque couché ?|Uranus|Mars|Saturne|Mercure
n|Quels organes filtrent le sang et produisent l'urine ?|Les reins|Les poumons|Les intestins|Les amygdales
n|Quel est le plus petit os du corps humain ?|L'étrier|Le coccyx|La rotule|Le radius
n|Quelle partie de la cellule contient l'essentiel de l'ADN chez l'être humain ?|Le noyau|La membrane|Le cytoplasme|Le ribosome
n|Quel organe produit la bile ?|Le foie|Le pancréas|L'estomac|La rate
k|Combien vaut la somme des angles d'un triangle ?|180°|90°|360°|270°
k|Quelle est la racine carrée de 225 ?|15|25|13|14
k|Combien font 15 % de 200 ?|30|15|20|45
k|Comment écrit-on le nombre 5 en binaire ?|101|110|111|100
k|Comment s'appelle le côté le plus long d'un triangle rectangle ?|L'hypoténuse|La médiane|La bissectrice|La diagonale
k|Combien vaut la factorielle de 4 ?|24|16|10|12
g|Quelle est la capitale de la Norvège ?|Oslo|Stockholm|Helsinki|Copenhague
g|Quelle est la capitale de l'Argentine ?|Buenos Aires|Santiago|Montevideo|Lima
g|Quelle est la capitale de l'Inde ?|New Delhi|Bombay|Calcutta|Bangalore
g|Quelle chaîne de montagnes sépare traditionnellement l'Europe de l'Asie ?|L'Oural|Les Carpates|L'Himalaya|Les Alpes
g|Quel est le plus grand lac d'Afrique ?|Le lac Victoria|Le lac Tchad|Le lac Tanganyika|Le lac Malawi
g|Dans quelle étendue d'eau très salée flotte-t-on sans effort, à la frontière de la Jordanie ?|La mer Morte|La mer Noire|La mer Caspienne|La mer Baltique
g|Dans quel pays se trouve la cité antique de Pétra ?|La Jordanie|L'Égypte|Le Liban|La Syrie
g|Lequel de ces pays est traversé par l'équateur ?|Le Kenya|L'Égypte|Le Mexique|L'Inde
g|Quelle est la capitale de la Pologne ?|Varsovie|Cracovie|Prague|Budapest
g|Quelle est la capitale de l'Ukraine ?|Kiev|Odessa|Minsk|Varsovie
g|Quelle est la capitale de l'Irlande ?|Dublin|Belfast|Cork|Galway
g|Quelle est la capitale de la Corée du Sud ?|Séoul|Pyongyang|Busan|Tokyo
g|Dans quel pays se trouve la centrale de Tchernobyl ?|L'Ukraine|La Russie|La Biélorussie|La Pologne
g|Dans quel pays se trouve le temple d'Angkor Vat ?|Le Cambodge|La Thaïlande|Le Vietnam|L'Inde
g|Quel détroit sépare la France de l'Angleterre ?|Le pas de Calais|Gibraltar|Le Bosphore|Le détroit de Béring
g|Quelle est la capitale du Sénégal ?|Dakar|Bamako|Abidjan|Conakry
g|Quel pays a la plus grande population d'Amérique du Sud ?|Le Brésil|L'Argentine|La Colombie|Le Pérou
h|En quelle année la Seconde Guerre mondiale a-t-elle commencé en Europe ?|1939|1936|1940|1941
h|Qui a lancé l'appel du 18 juin 1940 ?|Charles de Gaulle|Jean Moulin|Philippe Pétain|Winston Churchill
h|En quelle année l'esclavage a-t-il été définitivement aboli dans les colonies françaises ?|1848|1789|1794|1905||Aboli une première fois en 1794, il avait été rétabli par Napoléon Bonaparte en 1802.
h|Quel roi des Francs a été baptisé par l'évêque Remi ?|Clovis|Charlemagne|Dagobert|Pépin le Bref
h|Quel président américain a dirigé l'Union pendant la guerre de Sécession ?|Abraham Lincoln|George Washington|Thomas Jefferson|Theodore Roosevelt
h|Comment s'appelait le régime de ségrégation raciale en Afrique du Sud ?|L'apartheid|Le servage|Le protectorat|La prohibition
h|Quelle cité grecque était célèbre pour l'éducation militaire de ses garçons ?|Sparte|Athènes|Corinthe|Delphes
h|Dans quelle ville l'archiduc François-Ferdinand a-t-il été assassiné en 1914 ?|Sarajevo|Vienne|Belgrade|Budapest
h|Quelle ville japonaise a été détruite par une bombe atomique le 6 août 1945 ?|Hiroshima|Nagasaki|Tokyo|Kyoto||Nagasaki a été frappée trois jours plus tard.
h|Quelle bataille de 1916 opposa Français et Allemands pendant près de dix mois dans la Meuse ?|Verdun|La Marne|Austerlitz|Dunkerque
h|En quelle année le roi Louis XVI a-t-il été exécuté ?|1793|1789|1799|1804
h|Quel réseau aidait les esclaves américains à fuir vers le nord ?|Le chemin de fer clandestin|La route de la soie|Le Pony Express|La ligne de démarcation
h|Quelle route commerciale reliait la Chine à la Méditerranée ?|La route de la soie|La route du rhum|La voie Appienne|La route de l'ambre
h|Quel chef mongol a fondé un immense empire au XIIIe siècle ?|Gengis Khan|Attila|Kubilai Khan|Tamerlan
h|Quelle ville a été coupée en deux par un mur de 1961 à 1989 ?|Berlin|Vienne|Prague|Varsovie
h|Quel savant a été condamné par l'Église en 1633 pour avoir soutenu que la Terre tourne autour du Soleil ?|Galilée|Copernic|Newton|Kepler
h|Qui fut le premier président du Conseil national de la Résistance, en 1943 ?|Jean Moulin|Pierre Brossolette|Guy Môquet|Lucie Aubrac
c|Qui a écrit « Germinal » ?|Émile Zola|Victor Hugo|Gustave Flaubert|Guy de Maupassant
c|Qui a écrit « Le Cid » ?|Pierre Corneille|Jean Racine|Molière|Voltaire
c|De quelle île Ulysse est-il le roi ?|Ithaque|La Crète|Rhodes|Chypre
c|Quel héros grec a tué le Minotaure ?|Thésée|Persée|Achille|Hercule
c|Qui a écrit le roman « 1984 » ?|George Orwell|Aldous Huxley|Ray Bradbury|Isaac Asimov
c|Qui a écrit « L'Avare » ?|Molière|Racine|Corneille|Beaumarchais
c|Qui a écrit « Le Horla » ?|Guy de Maupassant|Émile Zola|Gustave Flaubert|Honoré de Balzac
c|Quel poète a écrit « Le Dormeur du val » ?|Arthur Rimbaud|Paul Verlaine|Charles Baudelaire|Victor Hugo
c|Dans la mythologie grecque, qui porte le ciel sur ses épaules ?|Atlas|Hercule|Prométhée|Achille
c|Quel héros grec est vulnérable au talon ?|Achille|Ulysse|Hector|Persée
c|Qui a écrit « Frankenstein » ?|Mary Shelley|Bram Stoker|Jane Austen|Edgar Allan Poe
r|Qui a peint le plafond de la chapelle Sixtine ?|Michel-Ange|Raphaël|Léonard de Vinci|Le Titien
r|Qui a peint « Le Cri » ?|Edvard Munch|Vincent van Gogh|Gustav Klimt|Paul Klee
r|Quel peintre a réalisé des montres molles ?|Salvador Dalí|Pablo Picasso|René Magritte|Joan Miró
r|Quel artiste américain a représenté des boîtes de soupe Campbell ?|Andy Warhol|Keith Haring|Jackson Pollock|Edward Hopper
m|Qui a composé « La Flûte enchantée » ?|Mozart|Beethoven|Verdi|Vivaldi
m|Combien de touches a un piano moderne standard ?|88|76|96|61
m|Quel groupe de K-pop a chanté « Dynamite » ?|BTS|Blackpink|Stray Kids|Twice
m|Quel signe, au début de la portée, permet de savoir le nom des notes ?|La clé|Le dièse|Le soupir|Le point d'orgue
p|Quel acteur a joué Iron Man de 2008 à 2019 ?|Robert Downey Jr.|Chris Evans|Chris Hemsworth|Mark Ruffalo
p|Quel est le vrai nom de Dark Vador ?|Anakin Skywalker|Ben Solo|Obi-Wan Kenobi|Sheev Palpatine
p|Quel pays est à l'origine de la série « Squid Game » ?|La Corée du Sud|Le Japon|La Chine|La Thaïlande
p|Quel réalisateur a fait « Inception » et « Interstellar » ?|Christopher Nolan|Steven Spielberg|Denis Villeneuve|Tim Burton
d|Quel studio a produit « Le Voyage de Chihiro » ?|Ghibli|Pixar|Disney|DreamWorks
d|Qui a créé le manga « Dragon Ball » ?|Akira Toriyama|Eiichiro Oda|Masashi Kishimoto|Hayao Miyazaki
d|Dans « L'Attaque des titans », comment s'appelle le héros principal ?|Eren|Livaï|Armin|Reiner
d|Dans quelle ville imaginaire vit Batman ?|Gotham City|Metropolis|Smallville|Central City
d|Dans « Death Note », de quoi se nourrit surtout le dieu de la mort Ryuk ?|De pommes|De chocolat|De sang|De riz
j|Aux échecs, combien de points vaut habituellement la dame ?|9|5|3|12
j|Combien de cases a la grille complète d'un sudoku classique ?|81|64|100|49
j|Dans quelle région fictive se déroule la première version de Pokémon ?|Kanto|Johto|Hoenn|Sinnoh
j|Quel studio a créé « Fortnite » ?|Epic Games|Ubisoft|Nintendo|Mojang
j|Quelle entreprise française a créé la série de jeux « Assassin's Creed » ?|Ubisoft|Nintendo|Sega|Rockstar
v|Quelle est la longueur d'un tour de piste d'athlétisme en plein air ?|400 mètres|200 mètres|500 mètres|800 mètres
v|Quelle ville a accueilli les premiers Jeux olympiques modernes, en 1896 ?|Athènes|Paris|Londres|Rome
v|Combien de trous compte un parcours de golf classique ?|18|9|12|21
v|Quel sport pratique-t-on au Tournoi des Six Nations ?|Le rugby|Le football|Le handball|Le hockey
v|Combien de temps dure un quart-temps dans le championnat américain de basket ?|12 minutes|10 minutes|15 minutes|20 minutes
v|Dans quelle ville se sont tenus les Jeux olympiques d'été de 2016 ?|Rio de Janeiro|Londres|Tokyo|Pékin
v|Quel champion a remporté le 100 mètres aux Jeux olympiques de 2008, 2012 et 2016 ?|Usain Bolt|Carl Lewis|Justin Gatlin|Tyson Gay
v|Quel nageur américain a gagné 23 médailles d'or olympiques ?|Michael Phelps|Mark Spitz|Ryan Lochte|Caeleb Dressel
v|Quel sport se joue avec un palet, des crosses et des patins ?|Le hockey sur glace|Le curling|Le polo|Le water-polo
v|Combien de joueurs une équipe de water-polo a-t-elle dans l'eau ?|7|5|6|9
u|À partir de quelle plante fabrique-t-on le tofu ?|Le soja|Le blé|Le maïs|Le riz
u|De quelle céréale vient la polenta ?|Le maïs|Le blé|Le riz|L'orge
u|De quel pays vient la feta ?|La Grèce|L'Italie|L'Espagne|La Hongrie`,
adultes: `
a|Lequel de ces animaux est le plus proche parent de l'éléphant ?|Le lamantin|L'hippopotame|Le rhinocéros|Le tapir
a|Combien de vertèbres cervicales une girafe a-t-elle ?|7|14|12|24||Autant que nous : elles sont simplement très longues.
a|Quel animal blatère ?|Le chameau|Le dindon|Le rhinocéros|Le corbeau
a|À quelle classe d'animaux l'axolotl appartient-il ?|Les amphibiens|Les poissons|Les reptiles|Les mammifères
a|Comment appelle-t-on le mâle de l'oie ?|Le jars|Le verrat|Le bouc|Le malard
a|À quel groupe le cloporte appartient-il ?|Les crustacés|Les insectes|Les arachnides|Les vers
a|Sur quelle grande île vivent la plupart des lémuriens à l'état sauvage ?|Madagascar|Bornéo|Sumatra|Ceylan
a|Qu'étudie la malacologie ?|Les mollusques|Les araignées|Les mammifères|Les algues
a|De quoi se nourrit un animal xylophage ?|De bois|De poissons|De fruits|De sang
a|Quel est le cri du cerf en rut ?|Il brame|Il glapit|Il rugit|Il mugit
a|Quel est le petit de la hase ?|Le levraut|Le lapereau|Le faon|Le marcassin
a|Qu'étudie l'herpétologie ?|Les reptiles et amphibiens|Les virus|Les champignons|Les oiseaux
a|Comment appelle-t-on la femelle du daim ?|La daine|La biche|La chevrette|La laie
a|Quel animal est un pinnipède ?|Le phoque|Le dauphin|La loutre|Le lamantin
a|Quel oiseau pond parfois ses œufs dans le nid des autres ?|Le coucou|Le merle|La pie|Le geai
a|Quel est le seul mammifère couvert de vraies écailles de kératine ?|Le pangolin|Le tatou|L'échidné|Le hérisson||La carapace du tatou est faite de plaques osseuses.
s|Quel métal a pour symbole chimique W ?|Le tungstène|Le vanadium|Le zirconium|Le platine||Ce W vient de « wolfram », son autre nom.
s|Quel est l'élément chimique le plus abondant dans l'Univers ?|L'hydrogène|L'hélium|L'oxygène|Le carbone
s|Quelle particule a été observée pour la première fois au CERN en 2012 ?|Le boson de Higgs|Le neutrino|Le quark top|Le positron
s|Quel est le pH de l'eau pure à 25 °C ?|7|1|5|14
s|À quelle température environ se situe le zéro absolu ?|−273 °C|−100 °C|−459 °C|−180 °C||C'est en degrés Fahrenheit qu'il vaut environ −459.
s|Quel chimiste a présenté un tableau périodique des éléments en 1869 ?|Dmitri Mendeleïev|Antoine Lavoisier|John Dalton|Niels Bohr
s|Quelle est l'unité de l'inductance électrique ?|Le henry|Le tesla|Le farad|Le siemens
s|Quel physicien a formulé le principe d'incertitude en 1927 ?|Werner Heisenberg|Erwin Schrödinger|Max Planck|Paul Dirac
s|Quel est le symbole chimique du plomb ?|Pb|Pl|Po|Pm
s|Quelle est la vitesse approximative du son dans l'air à 20 °C ?|343 m/s|150 m/s|1 000 m/s|3 000 m/s
s|Quel est le gaz rare le plus abondant dans l'atmosphère terrestre ?|L'argon|Le néon|L'hélium|Le krypton
s|Qui a découvert la radioactivité en 1896 ?|Henri Becquerel|Pierre Curie|Ernest Rutherford|Wilhelm Röntgen
s|Quel moine a établi les lois de l'hérédité avec des petits pois ?|Gregor Mendel|Nicolas Copernic|Giordano Bruno|Roger Bacon
e|Quelle ère s'est achevée avec la disparition des dinosaures non aviens ?|Le Mésozoïque|Le Paléozoïque|Le Cénozoïque|L'Holocène
e|Quel nuage est typique des orages ?|Le cumulonimbus|Le cirrus|Le stratus|L'altocumulus
e|Entre quelles planètes se trouve la ceinture principale d'astéroïdes ?|Mars et Jupiter|La Terre et Mars|Jupiter et Saturne|Vénus et la Terre
e|Quelle est la plus grande lune de Saturne ?|Titan|Encelade|Rhéa|Mimas
e|En quelle roche le calcaire se transforme-t-il sous l'effet de la chaleur et de la pression ?|Le marbre|Le granite|L'ardoise|Le basalte
n|Quelle glande, située à l'avant du cou, règle le métabolisme ?|La thyroïde|Le pancréas|L'hypophyse|La glande surrénale
n|Quel os forme le talon ?|Le calcanéum|L'astragale|La malléole|La rotule
n|Quelle vitamine manque aux personnes atteintes de scorbut ?|La vitamine C|La vitamine A|La vitamine D|La vitamine K
n|Combien de paires de nerfs crâniens compte l'être humain ?|12|10|8|24
k|Quel mathématicien a démontré le dernier théorème de Fermat ?|Andrew Wiles|Grigori Perelman|Terence Tao|Cédric Villani
k|Quelle est la valeur du nombre d'or, au centième ?|1,62|1,41|2,72|3,14
k|Combien font 17 × 13 ?|221|211|231|219
k|Combien vaut 2 puissance 10 ?|1 024|1 000|512|2 048
k|Un prix augmente de 20 %, puis baisse de 20 %. Où en est-on par rapport au départ ?|4 % de moins|Au même prix|4 % de plus|2 % de moins
k|Comment appelle-t-on un nombre égal à la somme de ses diviseurs, sauf lui-même, comme 6 ou 28 ?|Un nombre parfait|Un nombre premier|Un nombre irrationnel|Un nombre relatif
g|Quelle est la capitale de la Mongolie ?|Oulan-Bator|Astana|Bichkek|Douchanbé
g|Quelle est la capitale du Burkina Faso ?|Ouagadougou|Bamako|Niamey|Bobo-Dioulasso
g|Quelle est la capitale de la Slovénie ?|Ljubljana|Bratislava|Zagreb|Sarajevo
g|Quelle est la capitale du Nigeria ?|Abuja|Lagos|Kano|Accra
g|Quel pays est entièrement entouré par l'Afrique du Sud ?|Le Lesotho|La Namibie|Le Botswana|Le Zimbabwe
g|Quel détroit sépare l'Asie de l'Amérique du Nord ?|Béring|Magellan|Malacca|Ormuz
g|Quel est le lac le plus profond du monde ?|Le lac Baïkal|Le lac Tanganyika|Le lac Supérieur|Le lac Titicaca
g|Quelle est la préfecture du Jura ?|Lons-le-Saunier|Dole|Vesoul|Belfort
g|Quelle est la préfecture de l'Ardèche ?|Privas|Aubenas|Annonay|Valence
g|Quel est le point culminant de l'Amérique du Sud ?|L'Aconcagua|Le Chimborazo|Le Huascarán|Le Cotopaxi
g|Quel pays est devenu le plus peuplé du monde en 2023 ?|L'Inde|La Chine|Les États-Unis|L'Indonésie
g|Dans quel pays se trouve la Transylvanie ?|La Roumanie|La Hongrie|La Bulgarie|La Serbie
g|Quelle île Haïti et la République dominicaine se partagent-ils ?|Hispaniola|Cuba|La Jamaïque|Porto Rico
g|Quelle est la capitale de l'Éthiopie ?|Addis-Abeba|Asmara|Nairobi|Khartoum
g|Quelle est la capitale de la Bulgarie ?|Sofia|Bucarest|Skopje|Belgrade
g|Quelle est la capitale de l'Uruguay ?|Montevideo|Asunción|La Paz|Buenos Aires
g|Quelle est la capitale de l'Estonie ?|Tallinn|Riga|Vilnius|Helsinki
g|Quelle est la préfecture du Lot ?|Cahors|Figeac|Agen|Rodez
g|Quelle est la préfecture de la Haute-Marne ?|Chaumont|Langres|Saint-Dizier|Troyes
g|Dans quel pays se trouve le volcan Cotopaxi ?|L'Équateur|Le Chili|Le Mexique|La Bolivie
h|En quelle année Philippe Auguste a-t-il gagné la bataille de Bouvines ?|1214|1066|1415|1302
h|Quelle dynastie régnait juste avant les Capétiens ?|Les Carolingiens|Les Mérovingiens|Les Valois|Les Bourbons
h|Quel révolutionnaire a été renversé le 9 thermidor an II ?|Robespierre|Danton|Marat|Mirabeau
h|Au large de quel cap l'amiral Nelson a-t-il battu la flotte franco-espagnole en 1805 ?|Trafalgar|Finisterre|Gris-Nez|Bonne-Espérance
h|Quel traité a partagé l'empire de Charlemagne entre ses petits-fils en 843 ?|Le traité de Verdun|Le traité d'Utrecht|Le traité de Troyes|Le traité de Tordesillas
h|Qui fut le premier président de la République française ?|Louis-Napoléon Bonaparte|Adolphe Thiers|Patrice de Mac Mahon|Jules Grévy||Élu en 1848, il est devenu l'empereur Napoléon III en 1852.
h|Quel pharaon a imposé le culte d'Aton ?|Akhenaton|Ramsès II|Khéops|Thoutmôsis III
h|En quelle année l'URSS a-t-elle été dissoute ?|1991|1989|1985|1993
h|Qui a dirigé le gouvernement du Front populaire en 1936 ?|Léon Blum|Jean Jaurès|Édouard Daladier|Pierre Mendès France
h|Quel général carthaginois a franchi les Alpes avec des éléphants ?|Hannibal|Hamilcar|Scipion|Spartacus
h|Qui était la mère de Louis XIV ?|Anne d'Autriche|Marie de Médicis|Catherine de Médicis|Marie Leszczynska
h|Quel empereur romain est associé à l'édit de Milan, qui autorisa le christianisme en 313 ?|Constantin|Dioclétien|Trajan|Marc Aurèle
h|Quelle guerre les traités de Westphalie ont-ils close en 1648 ?|La guerre de Trente Ans|La guerre de Cent Ans|La guerre de Sept Ans|La guerre de Succession d'Espagne
h|En quelle année a eu lieu la Commune de Paris ?|1871|1848|1830|1889
h|En quelle année a eu lieu la bataille d'Hastings ?|1066|987|1099|1214
h|Qui a été élu roi des Francs en 987 ?|Hugues Capet|Pépin le Bref|Charles Martel|Clovis
h|Quel cardinal fut le principal ministre de Louis XIII ?|Richelieu|Mazarin|Fleury|Dubois
h|En quelle année l'édit de Nantes a-t-il été révoqué ?|1685|1598|1715|1661
h|Quel traité de 1992 a créé l'Union européenne ?|Le traité de Maastricht|Le traité de Rome|Le traité de Lisbonne|Le traité de Nice
h|Quelle bataille de 1415 fut un désastre pour la chevalerie française ?|Azincourt|Poitiers|Crécy|Patay
h|Quel ministre écrivain dirigea la Culture sous Charles de Gaulle ?|André Malraux|Jack Lang|François Mauriac|Maurice Druon
c|Qui a écrit « Le Rouge et le Noir » ?|Stendhal|Honoré de Balzac|Gustave Flaubert|Émile Zola
c|Qui a écrit « Cent ans de solitude » ?|Gabriel García Márquez|Jorge Luis Borges|Mario Vargas Llosa|Pablo Neruda
c|Qui a écrit « Crime et Châtiment » ?|Fiodor Dostoïevski|Léon Tolstoï|Anton Tchekhov|Nicolas Gogol
c|Quel écrivain a refusé le prix Nobel de littérature en 1964 ?|Jean-Paul Sartre|Albert Camus|André Malraux|Samuel Beckett
c|Qui a écrit « Les Liaisons dangereuses » ?|Choderlos de Laclos|Marivaux|Beaumarchais|Denis Diderot
c|Qui a écrit « La Condition humaine » ?|André Malraux|Albert Camus|André Gide|Jean-Paul Sartre
c|Qui a écrit « Mémoires d'Hadrien » ?|Marguerite Yourcenar|Marguerite Duras|Simone de Beauvoir|Colette
c|Qui a écrit « Le Procès » ?|Franz Kafka|Thomas Mann|Stefan Zweig|Hermann Hesse
r|Qui a peint « Le Radeau de la Méduse » ?|Théodore Géricault|Eugène Delacroix|Jacques-Louis David|Gustave Courbet
r|Qui a peint « La Jeune Fille à la perle » ?|Johannes Vermeer|Rembrandt|Frans Hals|Jan van Eyck
r|Qui a peint « Les Ménines » en 1656 ?|Diego Vélasquez|Francisco de Goya|Le Greco|Pierre Paul Rubens
r|Dans quelle ville se trouve la galerie des Offices ?|Florence|Rome|Venise|Milan
r|Quel architecte a travaillé plus de quarante ans à la Sagrada Família de Barcelone ?|Antoni Gaudí|Le Corbusier|Santiago Calatrava|Oscar Niemeyer
r|Qui a peint « Le Déjeuner sur l'herbe » en 1863 ?|Édouard Manet|Claude Monet|Edgar Degas|Gustave Courbet
r|Qui a peint « La Naissance de Vénus » vers 1485 ?|Sandro Botticelli|Raphaël|Titien|Le Caravage
m|Qui a composé « Le Sacre du printemps » ?|Igor Stravinsky|Sergueï Prokofiev|Piotr Tchaïkovski|Dmitri Chostakovitch
m|Qui a composé « La Traviata » ?|Giuseppe Verdi|Giacomo Puccini|Gioachino Rossini|Georges Bizet
m|Qui a composé « Le Lac des cygnes » ?|Piotr Tchaïkovski|Igor Stravinsky|Sergueï Prokofiev|Modeste Moussorgski
m|Quel album des Pink Floyd montre un prisme sur sa pochette ?|The Dark Side of the Moon|The Wall|Animals|Wish You Were Here
m|Quel groupe est mené par Kurt Cobain dans les années 1990 ?|Nirvana|Pearl Jam|Oasis|Radiohead
m|Quelle chanson de Queen dure près de six minutes et contient un passage d'opéra ?|Bohemian Rhapsody|We Are the Champions|Radio Ga Ga|Killer Queen
m|Quel chanteur a créé le personnage de Ziggy Stardust ?|David Bowie|Elton John|Iggy Pop|Lou Reed
m|Avec quelle chanson France Gall a-t-elle gagné l'Eurovision en 1965 ?|Poupée de cire, poupée de son|Ella, elle l'a|Laisse tomber les filles|Résiste
p|Qui a réalisé « Citizen Kane » ?|Orson Welles|John Ford|Howard Hawks|Frank Capra
p|Qui a réalisé « Les Sept Samouraïs » ?|Akira Kurosawa|Yasujiro Ozu|Kenji Mizoguchi|Takeshi Kitano
p|Qui a réalisé « La Dolce Vita » ?|Federico Fellini|Luchino Visconti|Roberto Rossellini|Vittorio De Sica
p|Qui a réalisé « Pulp Fiction » ?|Quentin Tarantino|Martin Scorsese|Oliver Stone|Brian De Palma
p|Qui a composé la musique de « Star Wars » ?|John Williams|Hans Zimmer|Ennio Morricone|Danny Elfman
p|Dans « Breaking Bad », quelle matière enseigne Walter White ?|La chimie|La physique|Les mathématiques|La biologie
p|Qui joue Ellen Ripley dans « Alien » ?|Sigourney Weaver|Linda Hamilton|Jamie Lee Curtis|Carrie Fisher
p|Qui a réalisé « Le Fabuleux Destin d'Amélie Poulain » ?|Jean-Pierre Jeunet|Luc Besson|Michel Gondry|Mathieu Kassovitz
p|Dans « Les Tontons flingueurs », qui signe les dialogues ?|Michel Audiard|Jacques Prévert|Bertrand Blier|Henri Jeanson
p|Dans « Matrix », de quelle couleur est la pilule que choisit Neo ?|Rouge|Bleue|Verte|Blanche
d|Qui a créé Corto Maltese ?|Hugo Pratt|Enki Bilal|Moebius|Jacques Tardi
d|Qui a écrit et dessiné « Persepolis » ?|Marjane Satrapi|Claire Bretécher|Pénélope Bagieu|Catherine Meurisse
d|Quel dessinateur a créé « L'Arabe du futur » ?|Riad Sattouf|Joann Sfar|Lewis Trondheim|Christophe Blain
d|Qui a réalisé le film d'animation « Mon voisin Totoro » ?|Hayao Miyazaki|Isao Takahata|Satoshi Kon|Mamoru Hosoda
j|Au bridge, combien de cartes chaque joueur reçoit-il ?|13|12|10|8
j|Au poker, quelle combinaison bat le full ?|Le carré|La couleur|La suite|Le brelan
j|Combien de cartes compte un jeu de tarot français ?|78|52|54|72
j|Quel jeu vidéo de 1980 met en scène un rond jaune poursuivi par des fantômes ?|Pac-Man|Donkey Kong|Space Invaders|Frogger
j|Quel jeu se joue avec des pierres noires et blanches sur 19 lignes par 19 ?|Le go|Le backgammon|L'awalé|Le mah-jong
v|Quel cycliste a gagné cinq Tours de France de suite, de 1991 à 1995 ?|Miguel Indurain|Bernard Hinault|Eddy Merckx|Greg LeMond
v|À quelle hauteur se trouve l'anneau d'un panier de basket ?|3,05 m|2,80 m|3,50 m|2,43 m
v|Quel pays a accueilli la première Coupe du monde de football, en 1930 ?|L'Uruguay|Le Brésil|L'Italie|L'Argentine
v|Quel cycliste belge est surnommé « le Cannibale » ?|Eddy Merckx|Tom Boonen|Roger De Vlaeminck|Philippe Gilbert
v|Quel joueur a marqué deux buts en finale de la Coupe du monde 1998 ?|Zinédine Zidane|Thierry Henry|Youri Djorkaeff|Lilian Thuram
v|Quelle Française a gagné Roland-Garros en 2000 ?|Mary Pierce|Amélie Mauresmo|Marion Bartoli|Nathalie Tauziat
v|Quel est le poids d'une boule de pétanque de compétition ?|De 650 à 800 g|De 300 à 400 g|De 1 à 1,2 kg|De 900 à 950 g
u|Avec quel cépage produit-on le chablis ?|Le chardonnay|Le sauvignon|Le riesling|Le chenin
u|Dans quel département se trouve le village de Camembert ?|L'Orne|Le Calvados|La Manche|L'Eure
u|Qu'est-ce que le garam masala ?|Un mélange d'épices|Un pain plat|Un thé vert|Un riz parfumé
u|Quelle sauce est une béchamel enrichie de fromage ?|La Mornay|La Soubise|La Nantua|La gribiche
u|De quelle région vient le vin de Pouilly-Fuissé ?|La Bourgogne|L'Alsace|La Champagne|La Provence
u|Quel est l'ingrédient principal du tahini ?|Le sésame|Le pois chiche|L'arachide|L'amande
u|Comment appelle-t-on le fait de cuire lentement une viande dans sa propre graisse ?|Confire|Blanchir|Pocher|Saisir
u|De quel pays est originaire le goulash ?|La Hongrie|La Pologne|L'Autriche|La Roumanie`
};
