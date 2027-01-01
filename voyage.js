// Mode voyage. Départements et régions : découpage administratif officiel (Etalab). Coordonnées des villes : GeoNames, CC BY 4.0.
// DEPS : code, nom, liaison (0 de, 1 d', 2 du, 3 de la, 4 des, 5 de l'), préfecture, région, latitude, longitude, voisins, contacts ponctuels
window.DEPS = [
["01","Ain",5,"Bourg-en-Bresse","Auvergne-Rhône-Alpes",46.21,5.23,"38 39 69 71 73 74","25"],
["02","Aisne",5,"Laon","Hauts-de-France",49.56,3.63,"08 51 59 60 77 80","62"],
["03","Allier",5,"Moulins","Auvergne-Rhône-Alpes",46.56,3.33,"18 23 42 58 63 71","36"],
["04","Alpes-de-Haute-Provence",4,"Digne-les-Bains","Provence-Alpes-Côte d'Azur",44.09,6.23,"05 06 26 83 84","13"],
["05","Hautes-Alpes",4,"Gap","Provence-Alpes-Côte d'Azur",44.56,6.08,"04 26 38 73","84"],
["06","Alpes-Maritimes",4,"Nice","Provence-Alpes-Côte d'Azur",43.7,7.27,"04 83",""],
["07","Ardèche",5,"Privas","Auvergne-Rhône-Alpes",44.73,4.6,"26 30 38 42 43 48 84","69"],
["08","Ardennes",4,"Charleville-Mézières","Grand Est",49.77,4.72,"02 51 55","54 59"],
["09","Ariège",5,"Foix","Occitanie",42.96,1.61,"11 31 66","65"],
["10","Aube",5,"Troyes","Grand Est",48.3,4.09,"21 51 52 77 89",""],
["11","Aude",5,"Carcassonne","Occitanie",43.21,2.35,"09 31 34 66 81",""],
["12","Aveyron",5,"Rodez","Occitanie",44.35,2.57,"15 30 34 46 48 81 82",""],
["13","Bouches-du-Rhône",4,"Marseille","Provence-Alpes-Côte d'Azur",43.3,5.38,"30 83 84","04 34"],
["14","Calvados",2,"Caen","Normandie",49.19,-0.36,"27 50 61","76"],
["15","Cantal",2,"Aurillac","Auvergne-Rhône-Alpes",44.93,2.44,"12 19 43 46 48 63",""],
["16","Charente",3,"Angoulême","Nouvelle-Aquitaine",45.65,0.15,"17 24 79 86 87","33"],
["17","Charente-Maritime",3,"La Rochelle","Nouvelle-Aquitaine",46.16,-1.15,"16 24 33 79 85",""],
["18","Cher",2,"Bourges","Centre-Val de Loire",47.08,2.4,"03 23 36 41 45 58","89"],
["19","Corrèze",3,"Tulle","Nouvelle-Aquitaine",45.27,1.77,"15 23 24 46 63 87",""],
["21","Côte-d'Or",3,"Dijon","Bourgogne-Franche-Comté",47.32,5.02,"10 39 52 58 70 71 89","25"],
["22","Côtes-d'Armor",4,"Saint-Brieuc","Bretagne",48.52,-2.77,"29 35 56",""],
["23","Creuse",3,"Guéret","Nouvelle-Aquitaine",46.17,1.87,"03 18 19 36 63 87",""],
["24","Dordogne",3,"Périgueux","Nouvelle-Aquitaine",45.19,0.71,"16 17 19 33 46 47 87",""],
["25","Doubs",2,"Besançon","Bourgogne-Franche-Comté",47.25,6.02,"39 70 90","01 21 68"],
["26","Drôme",3,"Valence","Auvergne-Rhône-Alpes",44.93,4.91,"04 05 07 38 84","30 42"],
["27","Eure",5,"Évreux","Normandie",49.02,1.15,"14 28 60 61 76 78 95",""],
["28","Eure-et-Loir",1,"Chartres","Centre-Val de Loire",48.45,1.49,"27 41 45 61 72 78 91",""],
["29","Finistère",2,"Quimper","Bretagne",48,-4.1,"22 56",""],
["2A","Corse-du-Sud",3,"Ajaccio","Corse",41.92,8.74,"2B",""],
["2B","Haute-Corse",3,"Bastia","Corse",42.7,9.45,"2A",""],
["30","Gard",2,"Nîmes","Occitanie",43.83,4.36,"07 12 13 34 48 84","26"],
["31","Haute-Garonne",3,"Toulouse","Occitanie",43.6,1.44,"09 11 32 65 81 82",""],
["32","Gers",2,"Auch","Occitanie",43.65,0.59,"31 40 47 64 65 82",""],
["33","Gironde",3,"Bordeaux","Nouvelle-Aquitaine",44.84,-0.58,"17 24 40 47","16"],
["34","Hérault",5,"Montpellier","Occitanie",43.61,3.88,"11 12 30 81","13"],
["35","Ille-et-Vilaine",1,"Rennes","Bretagne",48.11,-1.67,"22 44 49 50 53 56","61"],
["36","Indre",5,"Châteauroux","Centre-Val de Loire",46.81,1.69,"18 23 37 41 86 87","03"],
["37","Indre-et-Loire",1,"Tours","Centre-Val de Loire",47.39,0.7,"36 41 49 72 86","79"],
["38","Isère",5,"Grenoble","Auvergne-Rhône-Alpes",45.18,5.71,"01 05 07 26 42 69 73",""],
["39","Jura",2,"Lons-le-Saunier","Bourgogne-Franche-Comté",46.68,5.56,"01 21 25 70 71","74"],
["40","Landes",4,"Mont-de-Marsan","Nouvelle-Aquitaine",43.89,-0.5,"32 33 47 64","65"],
["41","Loir-et-Cher",2,"Blois","Centre-Val de Loire",47.59,1.33,"18 28 36 37 45 72","61"],
["42","Loire",3,"Saint-Étienne","Auvergne-Rhône-Alpes",45.43,4.39,"03 07 38 43 63 69 71","26"],
["43","Haute-Loire",3,"Le Puy-en-Velay","Auvergne-Rhône-Alpes",45.04,3.89,"07 15 42 48 63",""],
["44","Loire-Atlantique",3,"Nantes","Pays de la Loire",47.22,-1.55,"35 49 56 85","53"],
["45","Loiret",2,"Orléans","Centre-Val de Loire",47.9,1.9,"18 28 41 58 77 89 91",""],
["46","Lot",2,"Cahors","Occitanie",44.45,1.44,"12 15 19 24 47 82","81"],
["47","Lot-et-Garonne",2,"Agen","Nouvelle-Aquitaine",44.2,0.62,"24 32 33 40 46 82",""],
["48","Lozère",3,"Mende","Occitanie",44.52,3.5,"07 12 15 30 43",""],
["49","Maine-et-Loire",0,"Angers","Pays de la Loire",47.47,-0.55,"35 37 44 53 72 79 85 86",""],
["50","Manche",3,"Saint-Lô","Normandie",49.12,-1.09,"14 35 53 61",""],
["51","Marne",3,"Châlons-en-Champagne","Grand Est",48.95,4.37,"02 08 10 52 55 77",""],
["52","Haute-Marne",3,"Chaumont","Grand Est",48.11,5.14,"10 21 51 55 70 88",""],
["53","Mayenne",3,"Laval","Pays de la Loire",48.07,-0.76,"35 49 50 61 72","44"],
["54","Meurthe-et-Moselle",0,"Nancy","Grand Est",48.68,6.18,"55 57 67 88","08"],
["55","Meuse",3,"Bar-le-Duc","Grand Est",48.77,5.16,"08 51 52 54 88","57"],
["56","Morbihan",2,"Vannes","Bretagne",47.66,-2.76,"22 29 35 44",""],
["57","Moselle",3,"Metz","Grand Est",49.12,6.17,"54 67","55 88"],
["58","Nièvre",3,"Nevers","Bourgogne-Franche-Comté",46.99,3.16,"03 18 21 45 71 89",""],
["59","Nord",2,"Lille","Hauts-de-France",50.63,3.06,"02 62 80","08"],
["60","Oise",5,"Beauvais","Hauts-de-France",49.43,2.08,"02 27 76 77 80 95","78 93"],
["61","Orne",5,"Alençon","Normandie",48.43,0.09,"14 27 28 50 53 72","35 41"],
["62","Pas-de-Calais",2,"Arras","Hauts-de-France",50.29,2.78,"59 80","02"],
["63","Puy-de-Dôme",2,"Clermont-Ferrand","Auvergne-Rhône-Alpes",45.78,3.09,"03 15 19 23 42 43",""],
["64","Pyrénées-Atlantiques",4,"Pau","Nouvelle-Aquitaine",43.31,-0.36,"32 40 65",""],
["65","Hautes-Pyrénées",4,"Tarbes","Occitanie",43.23,0.08,"31 32 64","09 40"],
["66","Pyrénées-Orientales",4,"Perpignan","Occitanie",42.7,2.9,"09 11",""],
["67","Bas-Rhin",2,"Strasbourg","Grand Est",48.58,7.75,"54 57 68 88",""],
["68","Haut-Rhin",2,"Colmar","Grand Est",48.08,7.36,"67 88 90","25 70"],
["69","Rhône",2,"Lyon","Auvergne-Rhône-Alpes",45.75,4.85,"01 38 42 71","07"],
["70","Haute-Saône",3,"Vesoul","Bourgogne-Franche-Comté",47.63,6.14,"21 25 39 52 88 90","68"],
["71","Saône-et-Loire",0,"Mâcon","Bourgogne-Franche-Comté",46.31,4.83,"01 03 21 39 42 58 69",""],
["72","Sarthe",3,"Le Mans","Pays de la Loire",48,0.2,"28 37 41 49 53 61",""],
["73","Savoie",3,"Chambéry","Auvergne-Rhône-Alpes",45.57,5.92,"01 05 38 74",""],
["74","Haute-Savoie",3,"Annecy","Auvergne-Rhône-Alpes",45.91,6.13,"01 73","39"],
["75","Paris",0,"Paris","Île-de-France",48.85,2.35,"92 93 94","77 78 91 95"],
["76","Seine-Maritime",3,"Rouen","Normandie",49.44,1.1,"27 60 80","14"],
["77","Seine-et-Marne",0,"Melun","Île-de-France",48.55,2.65,"02 10 45 51 60 89 91 93 94 95","75"],
["78","Yvelines",4,"Versailles","Île-de-France",48.8,2.13,"27 28 91 92 95","60 75 93 94"],
["79","Deux-Sèvres",4,"Niort","Nouvelle-Aquitaine",46.32,-0.46,"16 17 49 85 86","37"],
["80","Somme",3,"Amiens","Hauts-de-France",49.9,2.3,"02 59 60 62 76",""],
["81","Tarn",2,"Albi","Occitanie",43.93,2.15,"11 12 31 34 82","46"],
["82","Tarn-et-Garonne",2,"Montauban","Occitanie",44.02,1.36,"12 31 32 46 47 81",""],
["83","Var",2,"Toulon","Provence-Alpes-Côte d'Azur",43.12,5.93,"04 06 13 84",""],
["84","Vaucluse",2,"Avignon","Provence-Alpes-Côte d'Azur",43.95,4.81,"04 07 13 26 30 83","05"],
["85","Vendée",3,"La Roche-sur-Yon","Pays de la Loire",46.67,-1.43,"17 44 49 79",""],
["86","Vienne",3,"Poitiers","Nouvelle-Aquitaine",46.58,0.34,"16 36 37 49 79 87",""],
["87","Haute-Vienne",3,"Limoges","Nouvelle-Aquitaine",45.83,1.25,"16 19 23 24 36 86",""],
["88","Vosges",4,"Épinal","Grand Est",48.18,6.45,"52 54 55 67 68 70 90","57"],
["89","Yonne",5,"Auxerre","Bourgogne-Franche-Comté",47.8,3.57,"10 21 45 58 77","18"],
["90","Territoire de Belfort",2,"Belfort","Bourgogne-Franche-Comté",47.64,6.85,"25 68 70 88",""],
["91","Essonne",5,"Évry-Courcouronnes","Île-de-France",48.63,2.44,"28 45 77 78 92 94","75 93 95"],
["92","Hauts-de-Seine",4,"Nanterre","Île-de-France",48.89,2.21,"75 78 91 93 94 95",""],
["93","Seine-Saint-Denis",3,"Bobigny","Île-de-France",48.91,2.45,"75 77 92 94 95","60 78 91"],
["94","Val-de-Marne",2,"Créteil","Île-de-France",48.79,2.47,"75 77 91 92 93","78 95"],
["95","Val-d'Oise",2,"Pontoise","Île-de-France",49.05,2.1,"27 60 77 78 92 93","75 91 94"]
];
// VILLES : nom|latitude|longitude|département|1 si on peut demander son département
window.VILLES = `
Paris|48.85|2.35|75|1
Marseille|43.3|5.38|13|1
Lyon|45.75|4.85|69|1
Toulouse|43.6|1.44|31|1
Nice|43.7|7.27|06|1
Nantes|47.22|-1.55|44|1
Montpellier|43.61|3.88|34|1
Strasbourg|48.58|7.75|67|1
Bordeaux|44.84|-0.58|33|1
Lille|50.63|3.06|59|1
Rennes|48.11|-1.67|35|1
Toulon|43.12|5.93|83|1
Reims|49.27|4.03|51|1
Saint-Étienne|45.43|4.39|42|1
Le Havre|49.49|0.11|76|1
Villeurbanne|45.77|4.88|69|1
Dijon|47.32|5.02|21|1
Angers|47.47|-0.55|49|1
Grenoble|45.18|5.71|38|1
Nîmes|43.83|4.36|30|1
Aix-en-Provence|43.53|5.45|13|1
Saint-Denis|48.94|2.35|93|0
Clermont-Ferrand|45.78|3.09|63|1
Le Mans|48|0.2|72|1
Brest|48.39|-4.49|29|1
Tours|47.39|0.7|37|1
Amiens|49.9|2.3|80|1
Annecy|45.91|6.13|74|1
Limoges|45.83|1.25|87|1
Metz|49.12|6.17|57|1
Perpignan|42.7|2.9|66|1
Boulogne-Billancourt|48.84|2.24|92|1
Besançon|47.25|6.02|25|1
Rouen|49.44|1.1|76|1
Orléans|47.9|1.9|45|1
Montreuil|48.86|2.44|93|0
Caen|49.19|-0.36|14|1
Argenteuil|48.95|2.25|95|1
Mulhouse|47.75|7.33|68|1
Nancy|48.68|6.18|54|1
Tourcoing|50.72|3.16|59|1
Roubaix|50.69|3.17|59|1
Nanterre|48.89|2.21|92|1
Vitry-sur-Seine|48.79|2.4|94|1
Asnières-sur-Seine|48.92|2.28|92|1
Créteil|48.79|2.47|94|1
Avignon|43.95|4.81|84|1
Colombes|48.92|2.25|92|1
Poitiers|46.58|0.34|86|1
Aubervilliers|48.92|2.38|93|1
Aulnay-sous-Bois|48.94|2.49|93|1
Dunkerque|51.03|2.38|59|1
Versailles|48.8|2.13|78|1
Courbevoie|48.9|2.26|92|1
Rueil-Malmaison|48.88|2.19|92|1
Béziers|43.34|3.21|34|1
Pau|43.31|-0.36|64|1
La Rochelle|46.16|-1.15|17|0
Mérignac|44.84|-0.65|33|0
Champigny-sur-Marne|48.82|2.49|94|1
Antibes|43.59|7.11|06|1
Saint-Maur-des-Fossés|48.79|2.49|94|1
Ajaccio|41.92|8.74|2A|1
Saint-Nazaire|47.28|-2.21|44|0
Cannes|43.55|7.01|06|1
Noisy-le-Grand|48.85|2.56|93|1
Drancy|48.93|2.45|93|1
Cergy|49.04|2.08|95|1
Levallois-Perret|48.89|2.29|92|1
Issy-les-Moulineaux|48.82|2.28|92|1
Calais|50.95|1.86|62|1
Pessac|44.81|-0.63|33|1
Colmar|48.08|7.36|68|1
Évry-Courcouronnes|48.63|2.44|91|1
Vénissieux|45.7|4.89|69|1
Ivry-sur-Seine|48.82|2.38|94|1
Valence|44.93|4.91|26|0
Clichy|48.9|2.31|92|1
Quimper|48|-4.1|29|1
Antony|48.75|2.3|92|1
Bourges|47.08|2.4|18|1
La Seyne-sur-Mer|43.1|5.88|83|1
Montauban|44.02|1.36|82|1
Villeneuve-d'Ascq|50.62|3.17|59|1
Le Blanc-Mesnil|48.94|2.46|93|1
Troyes|48.3|4.09|10|1
Pantin|48.89|2.41|93|1
Villejuif|48.79|2.36|94|1
Chambéry|45.57|5.92|73|1
Niort|46.32|-0.46|79|1
Fréjus|43.43|6.74|83|1
Neuilly-sur-Seine|48.88|2.27|92|1
Sarcelles|49|2.38|95|1
Clamart|48.8|2.27|92|1
Lorient|47.75|-3.37|56|1
Narbonne|43.18|3|11|1
Bobigny|48.91|2.45|93|1
Meaux|48.96|2.88|77|1
Maisons-Alfort|48.81|2.44|94|1
Hyères|43.12|6.13|83|1
Vannes|47.66|-2.76|56|1
Beauvais|49.43|2.08|60|1
La Roche-sur-Yon|46.67|-1.43|85|1
Chelles|48.88|2.59|77|0
Corbeil-Essonnes|48.61|2.49|91|1
Cholet|47.06|-0.88|49|1
Bayonne|43.49|-1.47|64|1
Fontenay-sous-Bois|48.85|2.48|94|1
Saint-Ouen-sur-Seine|48.91|2.33|93|1
Cagnes-sur-Mer|43.66|7.15|06|1
Vaulx-en-Velin|45.79|4.93|69|1
Épinay-sur-Seine|48.95|2.32|93|1
Saint-Quentin|49.85|3.29|02|1
Sartrouville|48.95|2.19|78|1
Sevran|48.94|2.53|93|1
Arles|43.68|4.63|13|1
Massy|48.73|2.28|91|0
Albi|43.93|2.15|81|1
Gennevilliers|48.93|2.3|92|1
Saint-Herblain|47.22|-1.65|44|1
Grasse|43.66|6.93|06|1
Bondy|48.9|2.49|93|1
Les Sables-d'Olonne|46.5|-1.78|85|1
Laval|48.07|-0.76|53|1
Évreux|49.02|1.15|27|1
Saint-Priest|45.7|4.94|69|0
Suresnes|48.87|2.23|92|1
Martigues|43.41|5.06|13|1
Vincennes|48.85|2.44|94|1
Aubagne|43.29|5.57|13|1
Saint-Malo|48.65|-2.01|35|1
Livry-Gargan|48.92|2.54|93|1
Blois|47.59|1.33|41|1
Rosny-sous-Bois|48.87|2.5|93|1
La Courneuve|48.93|2.4|93|1
Brive-la-Gaillarde|45.16|1.53|19|1
Bastia|42.7|9.45|2B|1
Talence|44.81|-0.59|33|1
Meudon|48.81|2.23|92|1
Montrouge|48.82|2.31|92|1
Alès|44.12|4.08|30|1
Carcassonne|43.21|2.35|11|1
Melun|48.55|2.65|77|1
Choisy-le-Roi|48.77|2.42|94|1
Saint-Germain-en-Laye|48.9|2.09|78|1
Belfort|47.64|6.85|90|1
Charleville-Mézières|49.77|4.72|08|1
Alfortville|48.81|2.42|94|1
Noisy-le-Sec|48.89|2.46|93|1
Sète|43.4|3.69|34|1
Chalon-sur-Saône|46.78|4.85|71|1
Bagneux|48.8|2.31|92|0
Tarbes|43.23|0.08|65|1
Saint-Brieuc|48.52|-2.77|22|1
Istres|43.51|4.99|13|1
Salon-de-Provence|43.64|5.09|13|1
Puteaux|48.88|2.24|92|1
Caluire-et-Cuire|45.79|4.85|69|1
Rezé|47.18|-1.55|44|1
Mantes-la-Jolie|48.99|1.72|78|1
Valenciennes|50.36|3.53|59|1
Anglet|43.49|-1.52|64|1
Bagnolet|48.87|2.42|93|1
Bron|45.74|4.91|69|1
Châlons-en-Champagne|48.95|4.37|51|1
Châteauroux|46.81|1.69|36|1
Arras|50.29|2.78|62|1
Thionville|49.36|6.16|57|1
Villenave-d'Ornon|44.78|-0.57|33|1
Castres|43.61|2.24|81|0
Bourg-en-Bresse|46.21|5.23|01|1
Gagny|48.88|2.53|93|1
Le Cannet|43.58|7.02|06|1
Angoulême|45.65|0.15|16|1
Garges-lès-Gonesse|48.97|2.4|95|1
Villepinte|48.96|2.53|93|0
Stains|48.95|2.38|93|1
Gap|44.56|6.08|05|1
Poissy|48.93|2.05|78|1
Colomiers|43.61|1.33|31|1
Wattrelos|50.7|3.22|59|1
Draguignan|43.54|6.46|83|1
Compiègne|49.42|2.83|60|1
Montélimar|44.55|4.75|26|1
Boulogne-sur-Mer|50.73|1.61|62|1
Douai|50.37|3.08|59|1
Marcq-en-Barœul|50.67|3.08|59|1
Neuilly-sur-Marne|48.85|2.55|93|1
Pontault-Combault|48.8|2.61|77|1
La Ciotat|43.17|5.6|13|1
Joué-lès-Tours|47.35|0.67|37|1
Tremblay-en-France|48.95|2.57|93|1
Chartres|48.45|1.49|28|1
Oullins-Pierre-Bénite|45.71|4.81|69|1
Thonon-les-Bains|46.37|6.48|74|1
Franconville|48.98|2.23|95|0
Saint-Martin-d'Hères|45.18|5.76|38|1
Annemasse|46.19|6.24|74|1
Savigny-sur-Orge|48.68|2.35|91|1
Échirolles|45.15|5.71|38|1
Palaiseau|48.72|2.25|91|1
Romainville|48.89|2.43|93|1
Saint-Raphaël|43.42|6.77|83|0
Six-Fours-les-Plages|43.09|5.82|83|1
Conflans-Sainte-Honorine|49|2.1|78|1
Vitrolles|43.46|5.25|13|0
Châtillon|48.8|2.29|92|0
Meyzieu|45.77|5|69|1
Athis-Mons|48.71|2.39|91|1
Bezons|48.92|2.21|95|1
Haguenau|48.82|7.79|67|1
Creil|49.26|2.48|60|1
Villeneuve-Saint-Georges|48.73|2.45|94|1
Villefranche-sur-Saône|45.99|4.72|69|1
Châtenay-Malabry|48.77|2.27|92|1
Saint-Chamond|45.48|4.51|42|1
Sainte-Geneviève-des-Bois|48.65|2.32|91|0
Roanne|46.04|4.07|42|1
Le Perreux-sur-Marne|48.85|2.5|94|1
Mâcon|46.31|4.83|71|1
Auxerre|47.8|3.57|89|1
Schiltigheim|48.61|7.75|67|1
Trappes|48.77|2.02|78|1
Les Mureaux|48.99|1.91|78|1
Houilles|48.92|2.19|78|1
Marignane|43.42|5.21|13|1
Romans-sur-Isère|45.05|5.07|26|1
Villiers-sur-Marne|48.83|2.55|94|1
Montluçon|46.34|2.6|03|1
Nevers|46.99|3.16|58|1
Lens|50.43|2.83|62|1
Thiais|48.76|2.4|94|1
Saint-Médard-en-Jalles|44.9|-0.72|33|1
Agen|44.2|0.62|47|1
Montigny-le-Bretonneux|48.77|2.03|78|1
Nogent-sur-Marne|48.84|2.48|94|1
Aix-les-Bains|45.69|5.91|73|1
Épinal|48.18|6.45|88|1
Saint-Laurent-du-Var|43.67|7.19|06|1
Pontoise|49.05|2.1|95|1
Bègles|44.81|-0.55|33|1
Plaisir|48.82|1.95|78|1
Herblay-sur-Seine|48.99|2.17|95|1
Vienne|45.53|4.87|38|1
Carpentras|44.06|5.05|84|1
Mont-de-Marsan|43.89|-0.5|40|1
Dreux|48.74|1.37|28|1
Vigneux-sur-Seine|48.7|2.41|91|1
Rillieux-la-Pape|45.82|4.9|69|1
Goussainville|49.01|2.47|95|0
Ris-Orangis|48.65|2.41|91|1
L'Haÿ-les-Roses|48.78|2.34|94|1
Savigny-le-Temple|48.57|2.58|77|1
Cambrai|50.18|3.23|59|1
Cachan|48.8|2.34|94|1
Châtellerault|46.82|0.55|86|1
Viry-Châtillon|48.67|2.39|91|1
Le Chesnay-Rocquencourt|48.82|2.12|78|1
Menton|43.78|7.5|06|1
Chatou|48.89|2.16|78|1
Malakoff|48.82|2.3|92|1
La Garenne-Colombes|48.9|2.25|92|1
Tournefeuille|43.59|1.32|31|1
Bourgoin-Jallieu|45.59|5.27|38|1
Draveil|48.68|2.41|91|1
Liévin|50.42|2.78|62|1
Villiers-le-Bel|49.01|2.4|95|1
Vandœuvre-lès-Nancy|48.65|6.18|54|1
Agde|43.31|3.48|34|1
Décines-Charpieu|45.77|4.96|69|1
Saint-Cloud|48.85|2.2|92|1
Villemomble|48.88|2.5|93|1
Guyancourt|48.77|2.07|78|1
Orange|44.14|4.81|84|1
Fresnes|48.76|2.32|94|0
Saint-Étienne-du-Rouvray|49.38|1.1|76|1
Ermont|48.99|2.26|95|1
Clichy-sous-Bois|48.91|2.55|93|1
Vallauris|43.58|7.05|06|1
Périgueux|45.19|0.71|24|1
Sotteville-lès-Rouen|49.41|1.09|76|1
Bois-Colombes|48.92|2.27|92|1
Le Plessis-Robinson|48.79|2.27|92|1
Charenton-le-Pont|48.82|2.41|94|1
Maubeuge|50.28|3.97|59|1
Montfermeil|48.9|2.58|93|1
Vanves|48.82|2.29|92|1
Saint-Sébastien-sur-Loire|47.21|-1.5|44|1
Orvault|47.27|-1.62|44|1
Dieppe|49.92|1.08|76|1
Soissons|49.38|3.32|02|1
Yerres|48.72|2.49|91|1
Illkirch-Graffenstaden|48.53|7.72|67|1
Sucy-en-Brie|48.77|2.53|94|1
Rambouillet|48.64|1.83|78|1
Gonesse|48.99|2.45|95|1
Blagnac|43.63|1.39|31|1
Taverny|49.03|2.22|95|1
La Teste-de-Buch|44.63|-1.15|33|1
Bussy-Saint-Georges|48.84|2.7|77|1
Champs-sur-Marne|48.85|2.6|77|1
Limeil-Brévannes|48.74|2.49|94|1
Cormeilles-en-Parisis|48.97|2.2|95|1
Bergerac|44.85|0.48|24|1
Sens|48.2|3.28|89|1
Lambersart|50.65|3.03|59|1
Armentières|50.69|2.88|59|1
Gradignan|44.77|-0.61|33|1
Villeparisis|48.94|2.61|77|1
Sannois|48.97|2.25|95|1
Étampes|48.44|2.16|91|1
Grigny|48.65|2.39|91|0
Cenon|44.86|-0.53|33|1
Brétigny-sur-Orge|48.61|2.31|91|1
Lunel|43.68|4.14|34|1
La Garde|43.12|6.01|83|0
Élancourt|48.78|1.96|78|1
Saumur|47.26|-0.08|49|1
Vertou|47.17|-1.47|44|1
Aurillac|44.93|2.44|15|1
Eaubonne|49|2.28|95|1
Biarritz|43.48|-1.56|64|1
Miramas|43.59|5|13|1
Muret|43.46|1.33|31|1
Castelnau-le-Lez|43.63|3.9|34|1
Villeneuve-la-Garenne|48.94|2.31|92|1
Les Ulis|48.68|2.17|91|1
Les Pavillons-sous-Bois|48.91|2.51|93|1
Sèvremoine|47.12|-0.99|49|1
Le Grand-Quevilly|49.4|1.05|76|1
Lormont|44.88|-0.52|33|1
Hénin-Beaumont|50.41|2.96|62|1
Brunoy|48.69|2.49|91|1
Cavaillon|43.83|5.04|84|1
Saint-Ouen-l'Aumône|49.04|2.12|95|1
Alençon|48.43|0.09|61|1
Saintes|45.75|-0.63|17|1
Vernon|49.09|1.46|27|0
Béthune|50.53|2.64|62|1
Vichy|46.13|3.43|03|1
Le Bouscat|44.86|-0.6|33|1
Vierzon|47.22|2.07|18|1
Libourne|44.91|-0.24|33|1
Eysines|44.88|-0.65|33|1
Montbéliard|47.51|6.8|25|1
Orly|48.75|2.39|94|1
Laon|49.56|3.63|02|1
Frontignan|43.45|3.75|34|1
Le Kremlin-Bicêtre|48.81|2.36|94|1
Couëron|47.22|-1.72|44|1
Fontenay-aux-Roses|48.79|2.29|92|1
Montgeron|48.71|2.45|91|1
Rodez|44.35|2.57|12|1
Les Lilas|48.88|2.42|93|1
Dole|47.09|5.49|39|1
La Valette-du-Var|43.14|5.98|83|1
Dammarie-les-Lys|48.52|2.65|77|1
Olivet|47.86|1.9|45|0
Hérouville-Saint-Clair|49.21|-0.31|14|1
Rochefort|45.94|-0.97|17|0
Combs-la-Ville|48.66|2.57|77|1
Lanester|47.76|-3.34|56|1
Roissy-en-Brie|48.79|2.65|77|1
Tassin-la-Demi-Lune|45.75|4.79|69|1
Saint-Jean-de-Braye|47.91|1.98|45|1
Deuil-la-Barre|48.98|2.33|95|1
Maisons-Laffitte|48.95|2.15|78|1
Vélizy-Villacoublay|48.78|2.19|78|1
Challans|46.84|-1.87|85|1
Saint-Dizier|48.64|4.95|52|1
Torcy|48.85|2.65|77|0
Saint-Louis|47.59|7.56|68|0
Manosque|43.83|5.79|04|1
Loos|50.61|3.02|59|1
Gif-sur-Yvette|48.68|2.13|91|1
Les Pennes-Mirabeau|43.41|5.31|13|1
Oyonnax|46.26|5.66|01|1
Montigny-lès-Cormeilles|48.98|2.2|95|1
Auch|43.65|0.59|32|1
Abbeville|50.11|1.84|80|1
Villeneuve-sur-Lot|44.41|0.7|47|1
Mantes-la-Ville|48.97|1.7|78|1
Sèvres|48.82|2.22|92|1
Montereau-Fault-Yonne|48.38|2.95|77|1
Achères|48.96|2.07|78|0
Le Petit-Quevilly|49.41|1.06|76|1
Arcueil|48.8|2.33|94|1
Épernay|49.04|3.96|51|1
Gujan-Mestras|44.64|-1.07|33|1
Dax|43.71|-1.05|40|1
Millau|44.1|3.08|12|1
Fontaine|45.19|5.69|38|0
Longjumeau|48.7|2.31|91|1
Neuilly-Plaisance|48.86|2.51|93|1
Hazebrouck|50.72|2.54|59|1
Nogent-sur-Oise|49.27|2.47|60|1
Voiron|45.36|5.59|38|1
Fleury-les-Aubrais|47.93|1.92|45|1
La Madeleine|50.65|3.08|59|1
Saint-Michel-sur-Orge|48.63|2.31|91|1
Montmorency|48.99|2.34|95|1
Montigny-lès-Metz|49.1|6.15|57|1
Sainte-Foy-lès-Lyon|45.73|4.8|69|1
Morsang-sur-Orge|48.66|2.35|91|1
Mandelieu-la-Napoule|43.55|6.94|06|1
Gardanne|43.45|5.47|13|1
Lagny-sur-Marne|48.87|2.72|77|1
Allauch|43.34|5.48|13|1
Bruay-la-Buissière|50.48|2.55|62|1
Givors|45.59|4.77|69|1
Saint-Gratien|48.97|2.29|95|0
Saint-Cyr-l'École|48.8|2.07|78|1
Ozoir-la-Ferrière|48.77|2.67|77|1
Saint-Genis-Laval|45.7|4.79|69|1
Le Plessis-Trévise|48.81|2.57|94|1
Mons-en-Barœul|50.63|3.12|59|1
Plaisance-du-Touch|43.57|1.3|31|1
Saint-Mandé|48.84|2.42|94|1
Bourg-la-Reine|48.78|2.32|92|1
Villeneuve-le-Roi|48.74|2.4|94|1
Carquefou|47.3|-1.49|44|1
Sceaux|48.78|2.29|92|1
Concarneau|47.88|-3.92|29|1
Chaumont|48.11|5.14|52|0
Lingolsheim|48.56|7.68|67|1
Carrières-sous-Poissy|48.95|2.04|78|1
Coudekerque-Branche|51.02|2.39|59|1
Wasquehal|50.67|3.13|59|1
Halluin|50.79|3.13|59|1
La Chapelle-sur-Erdre|47.3|-1.55|44|1
Denain|50.33|3.39|59|1
Cugnaux|43.54|1.34|31|1
Maurepas|48.76|1.93|78|0
Chaville|48.81|2.19|92|1
Croix|50.68|3.15|59|0
Bouguenais|47.18|-1.62|44|1
Joinville-le-Pont|48.83|2.47|94|1
Le Creusot|46.81|4.42|71|1
Forbach|49.19|6.89|57|1
La Celle-Saint-Cloud|48.85|2.15|78|1
Mitry-Mory|48.98|2.62|77|1
Chilly-Mazarin|48.71|2.32|91|1
Beaune|47.02|4.84|21|1
Lannion|48.73|-3.46|22|1
Fougères|48.35|-1.2|35|1
L'Isle-sur-la-Sorgue|43.92|5.05|84|1
Grande-Synthe|51.02|2.3|59|1
Mont-Saint-Aignan|49.46|1.09|76|1
Sarreguemines|49.11|7.07|57|1
Cahors|44.45|1.44|46|1
Bruges|44.88|-0.61|33|1
Bourg-lès-Valence|44.95|4.89|26|1
Albertville|45.67|6.39|73|1
Bressuire|46.84|-0.49|79|1
Gentilly|48.81|2.34|94|1
Cournon-d'Auvergne|45.74|3.2|63|1
Vence|43.72|7.11|06|1
Chevilly-Larue|48.76|2.35|94|1
Ronchin|50.6|3.09|59|1
Mougins|43.6|7|06|1
Bruz|48.02|-1.75|35|1
Lisieux|49.15|0.23|14|1
Sélestat|48.26|7.45|67|1
La Crau|43.15|6.07|83|1
Pertuis|43.69|5.5|84|1
Le Mée-sur-Seine|48.53|2.63|77|1
Saint-Lô|49.12|-1.09|50|1
Villefontaine|45.61|5.15|38|1
Royan|45.63|-1.03|17|1
Vitré|48.12|-1.21|35|1
Juvisy-sur-Orge|48.68|2.38|91|1
Saint-Fons|45.71|4.85|69|1
Saint-Dié-des-Vosges|48.28|6.95|88|1
Moulins|46.56|3.33|03|0
Sorgues|44.01|4.87|84|1
Brie-Comte-Robert|48.69|2.61|77|1
Ploemeur|47.73|-3.43|56|1
Riom|45.89|3.11|63|1
Meylan|45.21|5.78|38|1
Cesson-Sévigné|48.12|-1.6|35|1
Pornic|47.11|-2.09|44|1
Chennevières-sur-Marne|48.8|2.54|94|1
Louviers|49.22|1.17|27|1
Faches-Thumesnil|50.58|3.07|59|1
Hem|50.65|3.19|59|1
Bischheim|48.62|7.75|67|1
Le Puy-en-Velay|45.04|3.89|43|1
Sanary-sur-Mer|43.12|5.8|83|1
Cognac|45.7|-0.33|16|1
Moissy-Cramayel|48.63|2.6|77|1
Bry-sur-Marne|48.84|2.52|94|1
Châteauneuf-les-Martigues|43.38|5.16|13|1
Le Pontet|43.96|4.86|84|0
Romorantin-Lanthenay|47.37|1.75|41|1
Floirac|44.83|-0.53|33|0
Bonneuil-sur-Marne|48.77|2.48|94|1
Lunéville|48.59|6.49|54|1
Bagnols-sur-Cèze|44.16|4.62|30|1
Hendaye|43.36|-1.77|64|1
Pontarlier|46.9|6.36|25|1
Soisy-sous-Montmorency|48.99|2.3|95|1
Saint-Égrève|45.23|5.68|38|1
Digne-les-Bains|44.09|6.23|04|1
Osny|49.07|2.06|95|1
Écully|45.77|4.78|69|1
Carvin|50.49|2.96|62|1
Saint-Maximin-la-Sainte-Baume|43.45|5.86|83|1
Limay|49|1.74|78|1
Jouy-le-Moutier|49.01|2.04|95|1
Brignoles|43.41|6.06|83|1
Cluses|46.06|6.57|74|1
Balma|43.61|1.5|31|1
Garches|48.84|2.18|92|1
Ambarès-et-Lagrave|44.93|-0.49|33|1
Villeneuve-Loubet|43.66|7.12|06|1
L'Isle-d'Abeau|45.62|5.22|38|1
Chamalières|45.77|3.07|63|1
Avion|50.41|2.83|62|1
Yutz|49.36|6.19|57|1
Lattes|43.57|3.9|34|1
Marmande|44.5|0.17|47|1
Boissy-Saint-Léger|48.75|2.51|94|1
Sallanches|45.94|6.63|74|1
Saran|47.95|1.88|45|1
Fécamp|49.76|0.37|76|1
Annonay|45.24|4.67|07|1
Viroflay|48.8|2.16|78|1
Blanquefort|44.91|-0.64|33|0
Montceau-les-Mines|46.67|4.37|71|1
Firminy|45.39|4.29|42|1
Saint-Cyr-sur-Loire|47.4|0.67|37|1
Le Pré-Saint-Gervais|48.89|2.4|93|1
La Baule-Escoublac|47.29|-2.36|44|1
Verdun|49.16|5.38|55|0
Guérande|47.33|-2.43|44|1
Les Clayes-sous-Bois|48.82|1.99|78|1
Saint-Jean-de-la-Ruelle|47.91|1.86|45|1
Marly-le-Roi|48.87|2.08|78|1
Sedan|49.7|4.94|08|1
Cestas|44.74|-0.68|33|1
Lons-le-Saunier|46.68|5.56|39|1
Bois-d'Arcy|48.8|2.02|78|0
Châteaurenard|43.88|4.85|13|1
Mauguio|43.62|4.01|34|1
Les Herbiers|46.87|-1.02|85|1
Orsay|48.7|2.19|91|1
Pamiers|43.12|1.61|09|1
Rumilly|45.86|5.95|74|0
Mennecy|48.57|2.44|91|1
Sainte-Luce-sur-Loire|47.25|-1.48|44|1
Coulommiers|48.81|3.08|77|1
Landerneau|48.45|-4.25|29|1
Trélazé|47.45|-0.47|49|1
Verneuil-sur-Seine|48.97|1.96|78|1
Saint-Julien-en-Genevois|46.14|6.08|74|1
Gaillac|43.9|1.9|81|1
Saint-Leu-la-Forêt|49.02|2.25|95|1
Montbrison|45.61|4.07|42|1
Vauréal|49.03|2.03|95|1
Sin-le-Noble|50.36|3.13|59|1
Domont|49.03|2.33|95|1
Le Pecq|48.89|2.1|78|1
Noisiel|48.85|2.62|77|1
Saint-Amand-les-Eaux|50.45|3.43|59|1
Ambérieu-en-Bugey|45.96|5.35|01|1
Le Bourget|48.93|2.44|93|1
Lucé|48.44|1.46|28|1
Hennebont|47.81|-3.27|56|1
Saint-Pierre-des-Corps|47.39|0.75|37|1
Fos-sur-Mer|43.44|4.94|13|1
Biscarrosse|44.39|-1.17|40|1
Hayange|49.33|6.06|57|1
Port-de-Bouc|43.41|4.98|13|1
Toul|48.68|5.89|54|1
Saint-Just-Saint-Rambert|45.5|4.24|42|1
Vendôme|47.79|1.07|41|1
Saint-Fargeau-Ponthierry|48.56|2.53|77|1
Beaucaire|43.81|4.64|30|0
Montévrain|48.87|2.75|77|1
Longwy|49.52|5.76|54|1
Francheville|45.74|4.76|69|0
Fontainebleau|48.41|2.7|77|1
Le Vésinet|48.89|2.13|78|1
Wittenheim|47.81|7.33|68|1
Guipavas|48.44|-4.4|29|1
Wattignies|50.59|3.04|59|1
Montivilliers|49.55|0.19|76|1
Elbeuf|49.29|1|76|1
Roquebrune-sur-Argens|43.44|6.64|83|1
Tarascon|43.81|4.66|13|1
Bouc-Bel-Air|43.45|5.41|13|1
Castanet-Tolosan|43.52|1.5|31|1
Avrillé|47.5|-0.58|49|0
Rive-de-Gier|45.53|4.62|42|1
Morlaix|48.58|-3.83|29|1
Ramonville-Saint-Agne|43.55|1.47|31|1
Senlis|49.21|2.59|60|0
Issoire|45.54|3.25|63|1
Montmagny|48.97|2.35|95|1
Château-Thierry|49.05|3.4|02|1
Vesoul|47.63|6.14|70|1
Haubourdin|50.61|2.99|59|1
Lognes|48.84|2.63|77|1
Saint-Brice-sous-Forêt|49|2.35|95|1
Verrières-le-Buisson|48.75|2.27|91|1
Arnouville|48.98|2.42|95|1
Saint-Avertin|47.36|0.74|37|1
Woippy|49.15|6.15|57|1
Romilly-sur-Seine|48.51|3.73|10|1
La Flèche|47.7|-0.08|72|1
Illzach|47.77|7.35|68|1
Saint-Jean-de-Luz|43.39|-1.66|64|1
Montargis|48|2.73|45|1
Carrières-sur-Seine|48.91|2.18|78|1
Fameck|49.3|6.11|57|1
Laxou|48.68|6.15|54|1
Dinan|48.46|-2.05|22|1
Saint-Avold|49.1|6.7|57|1
Le Raincy|48.9|2.52|93|1
Saint-Gilles|43.68|4.43|30|0
Bailleul|50.74|2.74|59|0
Villers-lès-Nancy|48.67|6.15|54|1
Saint-Orens-de-Gameville|43.55|1.53|31|1
Pontivy|48.07|-2.96|56|1
Bar-le-Duc|48.77|5.16|55|1
Ollioules|43.14|5.85|83|1
Montesson|48.91|2.14|78|1
Saint-Brevin-les-Pins|47.25|-2.17|44|1
Bois-Guillaume|49.46|1.12|76|1
Saint-Maurice|48.82|2.43|94|0
Saint-Paul-lès-Dax|43.73|-1.05|40|1
Saint-Genis-Pouilly|46.24|6.02|01|1
Flers|48.74|-0.57|61|0
Plérin|48.54|-2.78|22|1
Valenton|48.75|2.46|94|1
Canteleu|49.44|1.02|76|1
Billère|43.3|-0.4|64|1
Saint-Omer|50.75|2.26|62|0
Rixheim|47.75|7.4|68|1
Persan|49.15|2.27|95|1
Crépy-en-Valois|49.23|2.89|60|1
Castelsarrasin|44.04|1.11|82|1
Montataire|49.26|2.44|60|1
Chenôve|47.29|5|21|1
Auray|47.67|-2.99|56|1
Pont-à-Mousson|48.91|6.06|54|1
Hautmont|50.25|3.92|59|1
Saint-Martin-de-Crau|43.64|4.81|13|1
Morangis|48.7|2.34|91|0
Sainte-Maxime|43.31|6.64|83|1
Roncq|50.75|3.12|59|1
Audincourt|47.48|6.85|25|1
Douarnenez|48.1|-4.33|29|1
Fontenay-le-Comte|46.47|-0.81|85|1
Juvignac|43.61|3.81|34|1
Lys-lez-Lannoy|50.67|3.22|59|1
Bollène|44.28|4.75|84|1
Lieusaint|48.63|2.55|77|0
Ostwald|48.54|7.71|67|1
Vaires-sur-Marne|48.88|2.64|77|1
Méru|49.23|2.13|60|1
Thouars|46.98|-0.21|79|1
Mions|45.66|4.95|69|1
Andrésy|48.98|2.06|78|1
Caudry|50.12|3.41|59|1
Berre-l'Étang|43.48|5.17|13|1
Carros|43.79|7.19|06|1
Saint-Jacques-de-la-Lande|48.07|-1.72|35|1
Pierrelatte|44.38|4.7|26|1
Fleury-Mérogis|48.64|2.36|91|1
Fontenay-le-Fleury|48.81|2.05|78|1
Avon|48.4|2.72|77|0
Gex|46.33|6.06|01|1
Lons|43.32|-0.41|64|1
Amilly|47.97|2.77|45|0
Plouzané|48.38|-4.62|29|1
Argentan|48.74|-0.02|61|1
Gien|47.69|2.63|45|1
Plougastel-Daoulas|48.37|-4.37|29|1
Genas|45.73|5|69|1
Moissac|44.1|1.09|82|1
Tulle|45.27|1.77|19|1
Mouvaux|50.7|3.13|59|1
Kingersheim|47.79|7.33|68|1
Claye-Souilly|48.94|2.69|77|1
Bonneville|46.08|6.41|74|0
Saint-Jean-de-Védas|43.58|3.83|34|1
Cusset|46.13|3.46|03|1
Monteux|44.04|5|84|1
Cuers|43.24|6.07|83|1
Freyming-Merlebach|49.15|6.78|57|1
Lourdes|43.1|-0.05|65|1
Seclin|50.55|3.03|59|1
Val-de-Reuil|49.27|1.21|27|1
Saint-André-lez-Lille|50.67|3.05|59|1
Canet-en-Roussillon|42.7|3.02|66|1
Anzin|50.37|3.5|59|1
Autun|46.95|4.3|71|1
Les Ponts-de-Cé|47.42|-0.52|49|1
Villeneuve-lès-Avignon|43.97|4.8|30|1
Outreau|50.71|1.59|62|1
Graulhet|43.77|1.99|81|1
Saint-Hilaire-de-Riez|46.71|-1.93|85|1
Tergnier|49.66|3.3|02|1
Auriol|43.37|5.63|13|1
Noyon|49.58|3|60|1
Betton|48.18|-1.64|35|1
Tarnos|43.54|-1.46|40|1
Guéret|46.17|1.87|23|1
Fonsorbes|43.54|1.23|31|1
Berck|50.4|1.6|62|1
Amboise|47.41|0.98|37|1
Yzeure|46.57|3.35|03|1
Nemours|48.28|2.69|77|1
Mayenne|48.3|-0.61|53|1
Châteaudun|48.07|1.34|28|1
Saint-André-les-Vergers|48.29|4.05|10|1
Pornichet|47.27|-2.34|44|1
Comines|50.76|3.01|59|1
Aubergenville|48.96|1.85|78|1
Chambray-lès-Tours|47.34|0.7|37|1
Andernos-les-Bains|44.75|-1.1|33|1
Châlette-sur-Loing|48.01|2.74|45|1
Mèze|43.43|3.61|34|1
Bayeux|49.28|-0.7|14|1
La Chapelle-Saint-Luc|48.32|4.04|10|1
L'Union|43.66|1.48|31|1
Marquette-lez-Lille|50.68|3.07|59|1
Vidauban|43.43|6.43|83|1
Obernai|48.46|7.48|67|1
Rognac|43.49|5.23|13|1
Louvres|49.04|2.5|95|1
Villetaneuse|48.96|2.34|93|1
Solliès-Pont|43.19|6.04|83|1
Granville|48.84|-1.6|50|1
Brignais|45.67|4.75|69|1
L'Isle-Adam|49.11|2.23|95|1
Saint-Avé|47.69|-2.75|56|1
Quimperlé|47.87|-3.55|29|1
Mende|44.52|3.5|48|1
Aubenas|44.62|4.39|07|1
Pont-du-Château|45.8|3.25|63|1
Gisors|49.28|1.78|27|1
Pont-Sainte-Maxence|49.3|2.6|60|1
Sablé-sur-Sarthe|47.84|-0.33|72|1
Le Chambon-Feugerolles|45.39|4.32|42|1
Vernouillet|48.72|1.37|28|0
Cogolin|43.25|6.53|83|1
Châteaubriant|47.72|-1.38|44|1
Creutzwald|49.21|6.7|57|1
Harnes|50.45|2.9|62|1
Bischwiller|48.77|7.85|67|1
La Queue-en-Brie|48.79|2.58|94|1
Triel-sur-Seine|48.98|2.01|78|1
Riedisheim|47.75|7.37|68|1
Raismes|50.38|3.48|59|1
Sarrebourg|48.74|7.06|57|1
Castelnaudary|43.32|1.95|11|1
Bully-les-Mines|50.44|2.73|62|1
Saint-Gaudens|43.11|0.72|31|1
Ferney-Voltaire|46.26|6.11|01|1
Craponne|45.75|4.72|69|1
La Motte-Servolex|45.6|5.87|73|1
Cernay|47.81|7.18|68|0
Mios|44.61|-0.94|33|1
Roquebrune-Cap-Martin|43.76|7.48|06|1
Florange|49.32|6.12|57|1
Barentin|49.55|0.96|76|1
Septèmes-les-Vallons|43.4|5.37|13|0
Marly|50.35|3.55|59|0
Saint-Pierre-du-Perray|48.61|2.49|91|0
Vedène|43.98|4.9|84|0
Valbonne|43.63|7|06|0
Ifs|49.14|-0.35|14|0
Beausoleil|43.74|7.42|06|0
Villepreux|48.83|2|78|0
Dammartin-en-Goële|49.05|2.68|77|0
Le Relecq-Kerhuon|48.41|-4.39|29|0
Talant|47.34|5.01|21|0
Somain|50.36|3.28|59|0
Hœnheim|48.62|7.76|67|0
Seyssinet-Pariset|45.18|5.69|38|0
Baugé-en-Anjou|47.54|-0.11|49|0
Pacé|48.15|-1.77|35|0
Dugny|48.95|2.42|93|0
Arpajon|48.59|2.25|91|0
Vauvert|43.7|4.28|30|0
Saint-Cyr-sur-Mer|43.18|5.7|83|0
Villecresnes|48.72|2.54|94|0
Sassenage|45.21|5.66|38|0
Bruay-sur-l'Escaut|50.4|3.54|59|0
Thiers|45.86|3.55|63|0
Plan-de-Cuques|43.35|5.46|13|0
Provins|48.56|3.3|77|0
Saint-Estève|42.71|2.84|66|0
Saint-Germain-lès-Arpajon|48.6|2.26|91|0
Méricourt|50.4|2.86|62|0
Pia|42.74|2.92|66|0
Épinay-sous-Sénart|48.69|2.51|91|0
Chauny|49.62|3.22|02|0
Nœux-les-Mines|50.48|2.67|62|0
Bolbec|49.57|0.47|76|0
Maizières-lès-Metz|49.21|6.16|57|0
Ploufragan|48.49|-2.79|22|0
Pontchâteau|47.44|-2.09|44|0
Vaux-le-Pénil|48.53|2.69|77|0
Saverne|48.74|7.36|67|0
Fourmies|50.02|4.05|59|0
Yvetot|49.62|0.76|76|0
Enghien-les-Bains|48.97|2.32|95|0
Biganos|44.64|-0.98|33|0
Gravelines|50.99|2.13|59|0
Gaillard|46.19|6.21|74|0
Saint-Junien|45.89|0.9|87|0
Dourdan|48.53|2.01|91|0
Briançon|44.9|6.64|05|0
Le Haillan|44.87|-0.68|33|0
La Roche-sur-Foron|46.07|6.3|74|0
Panazol|45.84|1.31|87|0
Montlouis-sur-Loire|47.39|0.83|37|0
Corbas|45.67|4.9|69|0
Le Luc|43.39|6.31|83|0
Tournon-sur-Rhône|45.07|4.83|07|0
Villefranche-de-Rouergue|44.35|2.04|12|0
Castelginest|43.69|1.43|31|0
Saint-Jean|43.66|1.5|31|0
Guebwiller|47.92|7.2|68|0
Guilherand-Granges|44.93|4.87|07|0
Cesson|48.56|2.61|77|0
Chassieu|45.75|4.97|69|0
Porto-Vecchio|41.59|9.28|2A|0
Issoudun|46.95|1.99|36|0
Riorges|46.04|4.04|42|0
Chevigny-Saint-Sauveur|47.3|5.13|21|0
Arcachon|44.66|-1.17|33|0
Ville-d'Avray|48.82|2.19|92|0
Pélissanne|43.63|5.15|13|0
Le Taillan-Médoc|44.9|-0.67|33|0
Villeneuve-Tolosane|43.52|1.34|31|0
La Chapelle-Saint-Mesmin|47.89|1.83|45|0
Mouans-Sartoux|43.62|6.97|06|0
Croissy-sur-Seine|48.88|2.14|78|0
Wambrechies|50.68|3.05|59|0
Thouaré-sur-Loire|47.27|-1.44|44|0
Vitry-le-François|48.72|4.58|51|0
Ormesson-sur-Marne|48.79|2.54|94|0
Lavaur|43.7|1.82|81|0
Pont-Saint-Esprit|44.25|4.65|30|0
Maromme|49.48|1.02|76|0
Le Pont-de-Claix|45.12|5.7|38|0
Stiring-Wendel|49.2|6.93|57|0
Fondettes|47.4|0.6|37|0
Vétraz-Monthoux|46.17|6.26|74|0
Saint-Saulve|50.37|3.56|59|0
Trets|43.45|5.68|13|0
Le Pradet|43.11|6.02|83|0
Tarare|45.9|4.43|69|0
Saint-Martin-Boulogne|50.73|1.62|62|0
Orthez|43.49|-0.77|64|0
Amnéville|49.26|6.13|57|0
Villeneuve-lès-Maguelone|43.53|3.87|34|0
Chanteloup-les-Vignes|48.98|2.03|78|0
Passy|45.92|6.7|74|0
Annœullin|50.53|2.93|59|0
Châteaugiron|48.05|-1.5|35|0
Igny|48.74|2.22|91|0
Déville-lès-Rouen|49.47|1.05|76|0
Erstein|48.42|7.66|67|0
Dinard|48.63|-2.06|35|0
Tinqueux|49.25|3.98|51|0
Bondoufle|48.61|2.38|91|0
Allonnes|47.97|0.16|72|0
Beaumont|45.75|3.08|63|0
Épinay-sur-Orge|48.67|2.31|91|0
Étaples|50.52|1.63|62|0
Oloron-Sainte-Marie|43.19|-0.61|64|0
Parempuyre|44.95|-0.61|33|0
Léognan|44.73|-0.6|33|0
Chantepie|48.09|-1.62|35|0
Urrugne|43.36|-1.7|64|0
Wittelsheim|47.81|7.24|68|0
Mainvilliers|48.45|1.46|28|0
Voisins-le-Bretonneux|48.76|2.05|78|0
Héricourt|47.57|6.76|70|0
Vieux-Condé|50.46|3.57|59|0
La Trinité|43.74|7.31|06|0
Treillières|47.33|-1.62|44|0
Chantilly|49.19|2.47|60|0
La Londe-les-Maures|43.14|6.23|83|0
Fosses|49.1|2.51|95|0
Clermont|49.38|2.41|60|0
Longuenesse|50.73|2.24|62|0
Charvieu-Chavagneux|45.75|5.15|38|0
Seysses|43.5|1.31|31|0
Limoux|43.05|2.22|11|0
Biot|43.63|7.1|06|0
Pernes-les-Fontaines|44|5.06|84|0
Valentigney|47.46|6.83|25|0
Brumath|48.73|7.71|67|0
Eybens|45.15|5.75|38|0
Villers-Cotterêts|49.25|3.09|02|0
La Riche|47.39|0.67|37|0
Portes-lès-Valence|44.88|4.87|26|0
Caudebec-lès-Elbeuf|49.28|1.02|76|0
Saint-Gély-du-Fesc|43.69|3.8|34|0
Marck|50.95|1.94|62|0
Cabestany|42.68|2.94|66|0
Divonne-les-Bains|46.36|6.13|01|0
Aubière|45.75|3.11|63|0
Auterive|43.35|1.48|31|0
Thorigny-sur-Marne|48.89|2.72|77|0
Fouesnant|47.89|-4.01|29|0
Andrézieux-Bouthéon|45.53|4.26|42|0
Miribel|45.83|4.95|01|0
Blain|47.48|-1.76|44|0
Aizenay|46.74|-1.61|85|0
Lézignan-Corbières|43.2|2.76|11|0
Gignac-la-Nerthe|43.39|5.24|13|0
Fuveau|43.46|5.56|13|0
Gerzat|45.83|3.14|63|0
Mondeville|49.17|-0.32|14|0
Serris|48.85|2.79|77|0
Oignies|50.46|2.99|62|0
Pfastatt|47.77|7.3|68|0
Borgo|42.55|9.43|2B|0
Feyzin|45.67|4.86|69|0
Villebon-sur-Yvette|48.71|2.24|91|0
Sainte-Savine|48.3|4.05|10|0
Buxerolles|46.62|0.48|86|0
Marly|49.06|6.15|57|0
La Ferté-sous-Jouarre|48.95|3.13|77|0
Cabriès|43.44|5.38|13|0
Beaumont-sur-Oise|49.14|2.29|95|0
Le Beausset|43.2|5.8|83|0
Couzeix|45.88|1.24|87|0
Lillers|50.56|2.48|62|0
Courrières|50.46|2.95|62|0
Ploërmel|47.93|-2.4|56|0
Jeumont|50.3|4.1|59|0
Avranches|48.68|-1.36|50|0
Apt|43.88|5.4|84|0
Parthenay|46.65|-0.25|79|0
Pierrelaye|49.02|2.15|95|0
Le Muy|43.47|6.57|83|0
Douchy-les-Mines|50.3|3.39|59|0
Villerupt|49.47|5.93|54|0
Saint-Pierre-du-Mont|43.88|-0.52|40|0
Maxéville|48.71|6.17|54|0
Soyaux|45.64|0.2|16|0
Mazamet|43.49|2.37|81|0
Ingré|47.92|1.83|45|0
Auchel|50.5|2.47|62|0
Saint-Loubès|44.92|-0.43|33|0
Lambesc|43.65|5.26|13|0
Pont-Audemer|49.35|0.52|27|0
La Farlède|43.17|6.04|83|0
Neuville-en-Ferrain|50.75|3.16|59|0
Loudéac|48.18|-2.75|22|0
Méry-sur-Oise|49.06|2.19|95|0
Aniche|50.33|3.25|59|0
Chambly|49.17|2.25|60|0
Saint-Grégoire|48.15|-1.69|35|0
Léguevin|43.6|1.23|31|0
Foix|42.96|1.61|09|0
Voreppe|45.29|5.63|38|0
Bourg-de-Péage|45.03|5.05|26|0
Lançon-Provence|43.59|5.13|13|0
Saint-Max|48.7|6.21|54|0
Saint-Amand-Montrond|46.72|2.5|18|0
Saint-Laurent-de-la-Salanque|42.77|2.99|66|0
Saint-Lys|43.51|1.18|31|0
Carmaux|44.05|2.16|81|0
Ézanville|49.03|2.37|95|0
Lorgues|43.49|6.36|83|0
Beauchamp|49.02|2.2|95|0
Roche-la-Molière|45.43|4.33|42|0
Le Rheu|48.1|-1.8|35|0
Merville|50.64|2.64|59|0
Frouzins|43.51|1.33|31|0
Figeac|44.61|2.03|46|0
Portet-sur-Garonne|43.52|1.41|31|0
Montlhéry|48.64|2.27|91|0
Grand-Couronne|49.36|1.01|76|0
Bernay|49.09|0.6|27|0
Revel|43.46|2|31|0
Bondues|50.7|3.09|59|0
Aytré|46.13|-1.12|17|0
Montigny-en-Gohelle|50.43|2.94|62|0
Cosne-Cours-sur-Loire|47.41|2.93|58|0
Saint-Sulpice-la-Pointe|43.77|1.69|81|0
Vernouillet|48.97|1.98|78|0
Basse-Goulaine|47.21|-1.47|44|0
Saint-Doulchard|47.1|2.35|18|0
Aucamville|43.67|1.43|31|0
Saint-Jean-d'Illac|44.81|-0.78|33|0
Pérols|43.56|3.95|34|0
Crosne|48.72|2.46|91|0
Lesquin|50.58|3.12|59|0
Saint-Rémy-de-Provence|43.79|4.83|13|0
Aire-sur-la-Lys|50.64|2.4|62|0
Audenge|44.68|-1.01|33|0
Nort-sur-Erdre|47.44|-1.5|44|0
Darnétal|49.45|1.15|76|0
Saint-Jean-le-Blanc|47.89|1.92|45|0
Séné|47.62|-2.74|56|0
Bures-sur-Yvette|48.7|2.17|91|0
Savenay|47.36|-1.94|44|0
Redon|47.65|-2.08|35|0
L'Isle-Jourdain|43.61|1.08|32|0
Leers|50.68|3.24|59|0
Albert|50|2.65|80|0
Ville-la-Grand|46.2|6.25|74|0
Elne|42.6|2.97|66|0
Vallet|47.16|-1.27|44|0
Quincy-sous-Sénart|48.67|2.53|91|0
Tonneins|44.39|0.31|47|0
Lescar|43.33|-0.43|64|0
Arques|50.73|2.3|62|0
Landivisiau|48.51|-4.07|29|0
Dombasle-sur-Meurthe|48.62|6.36|54|0
Luçon|46.46|-1.17|85|0
Sallaumines|50.42|2.86|62|0
Guichen|47.97|-1.8|35|0
Carqueiranne|43.09|6.07|83|0
Saint-Philbert-de-Grand-Lieu|47.04|-1.64|44|0
Belley|45.76|5.69|01|0
Magny-les-Hameaux|48.74|2.06|78|0
Chaponost|45.71|4.74|69|0
Rombas|49.25|6.09|57|0
Mont-Saint-Martin|49.54|5.78|54|0
Jarville-la-Malgrange|48.67|6.2|54|0
Liffré|48.21|-1.51|35|0
La Ravoire|45.56|5.96|73|0
Livron-sur-Drôme|44.78|4.84|26|0
Le Passage|44.2|0.6|47|0
Molsheim|48.54|7.49|67|0
Nogent-le-Rotrou|48.32|0.82|28|0
Paray-le-Monial|46.45|4.12|71|0
Poisy|45.92|6.06|74|0
Vert-Saint-Denis|48.57|2.62|77|0
Hagondange|49.25|6.16|57|0
Les Sorinières|47.15|-1.53|44|0
Rivesaltes|42.77|2.87|66|0
Évian-les-Bains|46.4|6.59|74|0
Condé-sur-l'Escaut|50.45|3.59|59|0
Fontaine-lès-Dijon|47.34|5.02|21|0
Le Crès|43.65|3.94|34|0
Valréas|44.38|4.99|84|0
Dardilly|45.81|4.75|69|0
Ouistreham|49.28|-0.26|14|0
Sarzeau|47.53|-2.77|56|0
Beuvry|50.52|2.69|62|0
Ussel|45.55|2.31|19|0
Capbreton|43.64|-1.43|40|0
Le Teich|44.63|-1.02|33|0
Launaguet|43.68|1.46|31|0
Scionzier|46.06|6.55|74|0
Breuillet|48.57|2.17|91|0
Varennes-Vauzelles|47.02|3.14|58|0
Bougival|48.86|2.14|78|0
Tomblaine|48.68|6.22|54|0
Grabels|43.65|3.8|34|0
Chécy|47.89|2.02|45|0
Lamorlaye|49.16|2.45|60|0
Grenade|43.77|1.28|31|0
Magny-le-Hongre|48.86|2.82|77|0
La Fare-les-Oliviers|43.55|5.19|13|0
Escaudain|50.33|3.34|59|0
Irigny|45.67|4.82|69|0
Morières-lès-Avignon|43.94|4.9|84|0
Joigny|47.98|3.4|89|0
Quéven|47.78|-3.42|56|0
Saint-Paul-Trois-Châteaux|44.35|4.76|26|0
Cornebarrieu|43.65|1.32|31|0
Pibrac|43.62|1.29|31|0
Veauche|45.56|4.29|42|0
Quetigny|47.32|5.12|21|0
Boucau|43.53|-1.47|64|0
Cébazat|45.83|3.1|63|0
Meulan-en-Yvelines|49.01|1.91|78|0
Bellerive-sur-Allier|46.12|3.4|03|0
Velaux|43.53|5.26|13|0
Roquevaire|43.35|5.6|13|0
Entraigues-sur-la-Sorgue|44|4.93|84|0
Les Angles|43.96|4.76|30|0
Longvic|47.29|5.06|21|0
Le Thor|43.93|5|84|0
Chartres-de-Bretagne|48.04|-1.71|35|0
Périgny|46.15|-1.1|17|0
Bessancourt|49.04|2.21|95|0
Saint-Jean-de-Monts|46.79|-2.08|85|0
Gouvieux|49.19|2.41|60|0
Nangis|48.56|3.01|77|0
Pithiviers|48.17|2.25|45|0
Golbey|48.2|6.44|88|0
Gretz-Armainvilliers|48.74|2.73|77|0
Monistrol-sur-Loire|45.29|4.17|43|0
Le Portel|50.71|1.58|62|0
Sarlat-la-Canéda|44.89|1.22|24|0
La Ferté-Bernard|48.19|0.65|72|0
Le Teil|44.55|4.68|07|0
Wingles|50.49|2.85|62|0
Beauzelle|43.67|1.38|31|0
Chamonix-Mont-Blanc|45.92|6.87|74|0
Soustons|43.75|-1.33|40|0
Aigues-Mortes|43.57|4.19|30|0
Artigues-près-Bordeaux|44.86|-0.5|33|0
Plabennec|48.5|-4.43|29|0
Petit-Couronne|49.38|1.02|76|0
Coutras|45.04|-0.13|33|0
Margny-lès-Compiègne|49.43|2.82|60|0
Saint-Chamas|43.55|5.04|13|0
Essey-lès-Nancy|48.7|6.23|54|0
Saint-Jory|43.74|1.37|31|0
Crest|44.73|5.02|26|0
Isbergues|50.62|2.46|62|0
Janzé|47.96|-1.5|35|0
Le Poiré-sur-Vie|46.77|-1.51|85|0
Domérat|46.36|2.53|03|0
Marcoussis|48.64|2.24|91|0
Aulnoye-Aymeries|50.2|3.84|59|0
Crolles|45.28|5.88|38|0
Ergué-Gabéric|48|-4.02|29|0
Puget-sur-Argens|43.46|6.69|83|0
Roussillon|45.37|4.81|38|0
Le Grau-du-Roi|43.54|4.14|30|0
Sérignan|43.28|3.28|34|0
Saint-Renan|48.43|-4.62|29|0
Port-Saint-Louis-du-Rhône|43.39|4.83|13|0
Chantonnay|46.69|-1.05|85|0
Sautron|47.26|-1.67|44|0
Le Loroux-Bottereau|47.24|-1.35|44|0
Rouvroy|50.39|2.9|62|0
Thaon-les-Vosges|48.25|6.42|88|0
Châteauneuf-sur-Loire|47.87|2.22|45|0
Bormes-les-Mimosas|43.15|6.34|83|0
Lillebonne|49.52|0.54|76|0
Privas|44.73|4.6|07|0
Vendin-le-Vieil|50.47|2.87|62|0
Vif|45.06|5.67|38|0
Uzès|44.01|4.42|30|0
Le Plessis-Bouchard|49|2.23|95|0
Peymeinade|43.64|6.88|06|0
Unieux|45.4|4.27|42|0
La Salvetat-Saint-Gilles|43.58|1.27|31|0
Saint-Vallier|46.64|4.37|71|0
Pont-l'Abbé|47.87|-4.22|29|0
Éguilles|43.57|5.36|13|0
Onnaing|50.39|3.6|59|0
Ballan-Miré|47.34|0.61|37|0
Hirson|49.92|4.08|02|0
Reignier-Ésery|46.13|6.27|74|0
Pérenchies|50.67|2.97|59|0
Groslay|48.99|2.35|95|0
Saint-Aubin-lès-Elbeuf|49.3|1.01|76|0
La Grande-Motte|43.57|4.08|34|0
Bassens|44.9|-0.52|33|0
Vaucresson|48.84|2.16|92|0
Pignan|43.58|3.76|34|0
Venelles|43.6|5.48|13|0
Larmor-Plage|47.71|-3.38|56|0
Marseillan|43.36|3.53|34|0
Trignac|47.32|-2.19|44|0
Orchies|50.47|3.23|59|0
Saint-Claude|46.39|5.86|39|0
Feurs|45.73|4.23|42|0
Marguerittes|43.86|4.45|30|0
Bouaye|47.14|-1.69|44|0
Saint-Gilles-Croix-de-Vie|46.7|-1.95|85|0
Carbon-Blanc|44.9|-0.5|33|0
Coutances|49.05|-1.45|50|0
Bihorel|49.45|1.12|76|0
Saint-Pierre-lès-Elbeuf|49.28|1.04|76|0
Tonnay-Charente|45.94|-0.89|17|0
Harfleur|49.51|0.2|76|0
Tournan-en-Brie|48.74|2.77|77|0
Guilers|48.43|-4.56|29|0
Bandol|43.14|5.75|83|0
Évron|48.16|-0.4|53|0
Meximieux|45.91|5.2|01|0
Thuir|42.63|2.75|66|0
Pégomas|43.6|6.93|06|0
Souffelweyersheim|48.64|7.74|67|0
Charnay-lès-Mâcon|46.31|4.78|71|0
Donges|47.32|-2.08|44|0
Mazingarbe|50.47|2.72|62|0
Salles|44.55|-0.87|33|0
Vern-sur-Seiche|48.05|-1.6|35|0
Anse|45.94|4.72|69|0
La Colle-sur-Loup|43.69|7.1|06|0
Paray-Vieille-Poste|48.71|2.36|91|0
Ballancourt-sur-Essonne|48.53|2.39|91|0
Le Mesnil-Esnard|49.41|1.15|76|0
Linselles|50.74|3.08|59|0
La Ville-du-Bois|48.66|2.27|91|0
Chinon|47.17|0.24|37|0
Questembert|47.66|-2.45|56|0
Coulaines|48.02|0.2|72|0
Cavalaire-sur-Mer|43.17|6.53|83|0
Talange|49.24|6.17|57|0
Rochefort-du-Gard|43.98|4.69|30|0
Sorbiers|45.49|4.44|42|0
La Tour-du-Pin|45.57|5.44|38|0
Les Arcs|43.46|6.48|83|0
Boussy-Saint-Antoine|48.69|2.53|91|0
Seyssins|45.16|5.69|38|0
Guénange|49.3|6.21|57|0
Monts|47.28|0.62|37|0
Vineuil|47.58|1.38|41|0
Wintzenheim|48.07|7.29|68|0
Martignas-sur-Jalle|44.85|-0.78|33|0
Jarny|49.16|5.88|54|0
Languidic|47.83|-3.16|56|0
La Ricamarie|45.41|4.37|42|0
Champagnole|46.74|5.91|39|0
Bellegarde|43.75|4.52|30|0
Gleizé|45.99|4.7|69|0
Aureilhan|43.24|0.1|65|0
Beaugency|47.78|1.63|45|0
Saint-Vincent-de-Tyrosse|43.66|-1.3|40|0
Vaujours|48.93|2.57|93|0
Aussonne|43.68|1.32|31|0
Isle|45.8|1.23|87|0
Louveciennes|48.86|2.11|78|0
Linas|48.63|2.26|91|0
Jouy-en-Josas|48.76|2.17|78|0
Libercourt|50.48|3.02|62|0
Le Soler|42.68|2.79|66|0
Saint-Affrique|43.96|2.89|12|0
Langueux|48.49|-2.72|22|0
Billy-Montigny|50.42|2.9|62|0
Houplines|50.69|2.92|59|0
Geispolsheim|48.52|7.65|67|0
Mordelles|48.08|-1.84|35|0
Contes|43.81|7.31|06|0
Ustaritz|43.4|-1.46|64|0
Romagnat|45.73|3.1|63|0
Saint-Julien-de-Concelles|47.25|-1.38|44|0
Lure|47.68|6.5|70|0
Achicourt|50.27|2.76|62|0
Gargenville|48.99|1.81|78|0
Publier|46.39|6.54|74|0
Sisteron|44.19|5.95|04|0
Cappelle-la-Grande|51|2.36|59|0
Claix|45.12|5.67|38|0
Bompas|42.73|2.93|66|0
Courcelles-lès-Lens|50.42|3.02|62|0
Baillargues|43.66|4.02|34|0
Malzéville|48.71|6.18|54|0
Corte|42.31|9.15|2B|0
Moirans|45.33|5.55|38|0
Neuville-sur-Saône|45.88|4.84|69|0
Lagord|46.19|-1.15|17|0
Terville|49.35|6.13|57|0
Pézenas|43.46|3.42|34|0
La Verpillière|45.63|5.15|38|0
Saint-Étienne-de-Montluc|47.28|-1.78|44|0
Hettange-Grande|49.41|6.15|57|0
Chessy|48.88|2.77|77|0
Saint-Aubin-de-Médoc|44.91|-0.72|33|0
Saint-Denis-en-Val|47.87|1.97|45|0
La Couronne|45.61|0.1|16|0
Nieppe|50.7|2.84|59|0
Thann|47.81|7.1|68|0
Cranves-Sales|46.19|6.3|74|0
Wavrin|50.57|2.94|59|0
Saint-Rémy-lès-Chevreuse|48.71|2.08|78|0
Noisy-le-Roi|48.84|2.06|78|0
Les Andelys|49.25|1.41|27|0
Beynes|48.86|1.87|78|0
Saint-Marcellin|45.15|5.32|38|0
Émerainville|48.81|2.62|77|0
Bidart|43.44|-1.59|64|0
Pluvigner|47.78|-3.01|56|0
Falaise|48.89|-0.2|14|0
Langon|44.55|-0.25|33|0
Bain-de-Bretagne|47.84|-1.68|35|0
Mimizan|44.2|-1.23|40|0
Villars|45.47|4.36|42|0
Bourg-Saint-Andéol|44.37|4.64|07|0
Biguglia|42.63|9.42|2B|0
Hasparren|43.38|-1.31|64|0
Tullins|45.3|5.49|38|0
Saint-Prix|49.02|2.27|95|0
Déols|46.83|1.7|36|0
Parentis-en-Born|44.35|-1.07|40|0
Auxonne|47.19|5.39|21|0
Gérardmer|48.07|6.88|88|0
Saint-Péray|44.95|4.85|07|0
Sausset-les-Pins|43.33|5.1|13|0
Lesneven|48.57|-4.32|29|0
Wissembourg|49.04|7.95|67|0
Rosporden|47.97|-3.83|29|0
Saint-Apollinaire|47.33|5.08|21|0
Melesse|48.22|-1.69|35|0
Saint-Yrieix-sur-Charente|45.68|0.13|16|0
Sucé-sur-Erdre|47.33|-1.53|44|0
Châteaubourg|48.11|-1.4|35|0
Saint-Jean-de-Maurienne|45.28|6.35|73|0
Céret|42.49|2.75|66|0
Villard-Bonnot|45.23|5.88|38|0
Crozon|48.25|-4.49|29|0
Huningue|47.6|7.58|68|0
Saint-Berthevin|48.07|-0.83|53|0
Saint-Germain-lès-Corbeil|48.62|2.49|91|0
Pordic|48.57|-2.82|22|0
Clisson|47.09|-1.28|44|0
Toulouges|42.67|2.83|66|0
Fabrègues|43.55|3.78|34|0
Rethel|49.51|4.37|08|0
Saujon|45.67|-0.93|17|0
Langres|47.86|5.33|52|0
Soisy-sur-Seine|48.65|2.45|91|0
Yssingeaux|45.14|4.12|43|0
Carhaix-Plouguer|48.28|-3.57|29|0
Lagnieu|45.9|5.34|01|0
Ruelle-sur-Touvre|45.68|0.23|16|0
Remiremont|48.02|6.59|88|0
Gières|45.18|5.79|38|0
Saint-Benoît|46.55|0.34|86|0
Lisses|48.6|2.42|91|0
Trélissac|45.2|0.78|24|0
Cournonterral|43.56|3.72|34|0
Saint-Nicolas-de-Port|48.63|6.3|54|0
Audun-le-Tiche|49.47|5.96|57|0
Fresnes-sur-Escaut|50.43|3.58|59|0
Digoin|46.48|3.98|71|0
Pontcharra|45.44|6.02|38|0
Paimpol|48.78|-3.04|22|0
Lanton|44.71|-1.04|33|0
Perros-Guirec|48.81|-3.44|22|0
Villemoisson-sur-Orge|48.67|2.34|91|0
Barlin|50.45|2.62|62|0
Courtry|48.92|2.6|77|0
Rosny-sur-Seine|49|1.63|78|0
Gournay-sur-Marne|48.86|2.58|93|0
Moyeuvre-Grande|49.25|6.04|57|0
Courdimanche|49.04|2|95|0
Nanteuil-lès-Meaux|48.93|2.9|77|0
Ensisheim|47.87|7.35|68|0
Le Pian-Médoc|44.96|-0.67|33|0
Vizille|45.08|5.77|38|0
La Ferté-Saint-Aubin|47.72|1.94|45|0
Montoir-de-Bretagne|47.33|-2.15|44|0
Le Mesnil-Saint-Denis|48.74|1.96|78|0
Bourg-Saint-Maurice|45.61|6.77|73|0
Waziers|50.39|3.11|59|0
La Gaude|43.72|7.15|06|0
Saint-Pée-sur-Nivelle|43.36|-1.55|64|0
Vendargues|43.66|3.97|34|0
Orgeval|48.92|1.98|78|0
Lodève|43.73|3.32|34|0
Colombelles|49.2|-0.3|14|0
Mably|46.06|4.06|42|0
Herbignac|47.45|-2.32|44|0
Chauray|46.36|-0.38|79|0
Caudan|47.81|-3.34|56|0
Kervignac|47.76|-3.24|56|0
Templeuve-en-Pévèle|50.52|3.18|59|0
Écouen|49.02|2.38|95|0
Sainte-Pazanne|47.1|-1.81|44|0
Labenne|43.59|-1.43|40|0
Montauroux|43.62|6.77|83|0
Pleurtuit|48.58|-2.06|35|0
Égly|48.58|2.22|91|0
Saint-Ismier|45.25|5.83|38|0
Eckbolsheim|48.58|7.69|67|0
Ugine|45.76|6.42|73|0
Wissous|48.73|2.32|91|0
Trégunc|47.85|-3.85|29|0
Balaruc-les-Bains|43.44|3.68|34|0
La Talaudière|45.48|4.43|42|0
Eyguières|43.69|5.03|13|0
Bagnères-de-Bigorre|43.06|0.15|65|0
Guingamp|48.56|-3.15|22|0
Viriat|46.25|5.22|01|0
Pont-Saint-Martin|47.12|-1.58|44|0
Péronne|49.93|2.94|80|0
Auby|50.41|3.05|59|0
Aulnoy-lez-Valenciennes|50.33|3.53|59|0
Villemandeur|47.99|2.72|45|0
Notre-Dame-de-Bondeville|49.48|1.05|76|0
Leforest|50.44|3.06|62|0
Barr|48.41|7.45|67|0
Brech|47.72|-3|56|0
Manduel|43.82|4.47|30|0
Jurançon|43.29|-0.39|64|0
Épône|48.95|1.82|78|0
Uckange|49.3|6.15|57|0
Sathonay-Camp|45.82|4.87|69|0
Trévoux|45.94|4.77|01|0
Saint-André-des-Eaux|47.31|-2.31|44|0
Soultz-Haut-Rhin|47.89|7.23|68|0
Chauvigny|46.57|0.64|86|0
Sainte-Adresse|49.51|0.08|76|0
Castelnau-d'Estrétefonds|43.78|1.36|31|0
Nérac|44.14|0.34|47|0
Marsillargues|43.66|4.17|34|0
Étréchy|48.49|2.19|91|0
Saint-Bonnet-de-Mure|45.69|5.03|69|0
Bailly-Romainvilliers|48.85|2.82|77|0
Bétheny|49.28|4.05|51|0
Valognes|49.51|-1.47|50|0
Fontaines-sur-Saône|45.84|4.84|69|0
Cognin|45.56|5.89|73|0
Morteau|47.06|6.61|25|0
Luisant|48.43|1.47|28|0
Houdain|50.45|2.54|62|0
Saint-Pol-de-Léon|48.68|-3.98|29|0
Plédran|48.45|-2.75|22|0
Bourbourg|50.95|2.2|59|0
Sénas|43.74|5.08|13|0
Escalquens|43.52|1.56|31|0
Jacou|43.66|3.91|34|0
Lucciana|42.55|9.42|2B|0
Lésigny|48.74|2.62|77|0
Changé|47.98|0.28|72|0
Cadaujac|44.76|-0.53|33|0
Trans-en-Provence|43.5|6.49|83|0
Surgères|46.11|-0.75|17|0
Montluel|45.85|5.06|01|0
Castries|43.68|3.98|34|0
Acigné|48.13|-1.54|35|0
Carnoux-en-Provence|43.26|5.56|13|0
Veigné|47.29|0.74|37|0
Auvers-sur-Oise|49.07|2.17|95|0
Noyelles-sous-Lens|50.43|2.87|62|0
Lutterbach|47.76|7.28|68|0
Le Coteau|46.02|4.09|42|0
Loudun|47.01|0.08|86|0
Laudun-l'Ardoise|44.1|4.67|30|0
Domène|45.2|5.83|38|0
Chabeuil|44.9|5.01|26|0
Saint-Thibault-des-Vignes|48.87|2.68|77|0
Les Essarts-le-Roi|48.72|1.9|78|0
Saint-Yrieix-la-Perche|45.51|1.2|87|0
Nyons|44.36|5.14|26|0
Montfort-sur-Meu|48.14|-1.95|35|0
Quesnoy-sur-Deûle|50.71|3|59|0
Caussade|44.16|1.54|82|0
Loos-en-Gohelle|50.46|2.79|62|0
Poussan|43.49|3.67|34|0
Beuvrages|50.38|3.49|59|0
Douvaine|46.31|6.3|74|0
Ploeren|47.66|-2.86|56|0
Liancourt|49.33|2.47|60|0
Saint-Jean-d'Angély|45.94|-0.52|17|0
Brindas|45.72|4.69|69|0
Divion|50.47|2.51|62|0
Puilboreau|46.19|-1.12|17|0
Saint-Julien-les-Villas|48.27|4.1|10|0
Merville|43.72|1.3|31|0
Cambo-les-Bains|43.36|-1.4|64|0
Plouguerneau|48.6|-4.5|29|0
Moëlan-sur-Mer|47.81|-3.63|29|0
Meyreuil|43.49|5.5|13|0
Gaillon|49.16|1.34|27|0
Itteville|48.52|2.34|91|0
Saint-Alban-Leysse|45.58|5.95|73|0
Saulx-les-Chartreux|48.69|2.27|91|0
Neufchâteau|48.36|5.7|88|0
Saint-Victoret|43.42|5.23|13|0
Le Péage-de-Roussillon|45.37|4.8|38|0
Othis|49.07|2.68|77|0
Feignies|50.3|3.92|59|0
Vigneux-de-Bretagne|47.33|-1.74|44|0
Migennes|47.97|3.52|89|0
Fronton|43.84|1.39|31|0
Meung-sur-Loire|47.83|1.7|45|0
Luxeuil-les-Bains|47.82|6.37|70|0
Montech|43.96|1.23|82|0
Cassis|43.22|5.54|13|0
Chalonnes-sur-Loire|47.35|-0.76|49|0
Thônes|45.88|6.33|74|0
Châtelaillon-Plage|46.07|-1.09|17|0
Gignac|43.65|3.55|34|0
Elven|47.73|-2.59|56|0
La Bassée|50.53|2.81|59|0
Le Lavandou|43.14|6.37|83|0
Grenay|50.45|2.75|62|0
Honfleur|49.42|0.23|14|0
Gigean|43.5|3.71|34|0
Saint-Pierre-d'Oléron|45.94|-1.31|17|0
Laneuveville-devant-Nancy|48.66|6.23|54|0
Lentilly|45.82|4.66|69|0
Sury-le-Comtal|45.54|4.19|42|0
Canohès|42.65|2.84|66|0
Loriol-sur-Drôme|44.75|4.82|26|0
La Penne-sur-Huveaune|43.28|5.52|13|0
Montauban-de-Bretagne|48.2|-2.04|35|0
Bouffémont|49.04|2.3|95|0
Ceyrat|45.73|3.06|63|0
Chasse-sur-Rhône|45.58|4.81|38|0
Furiani|42.66|9.41|2B|0
Labarthe-sur-Lèze|43.45|1.4|31|0
Héric|47.41|-1.65|44|0
Labruguière|43.54|2.26|81|0
Bouchemaine|47.42|-0.61|49|0
Gémenos|43.3|5.63|13|0
Thoiry|46.24|5.98|01|0
Saint-Juéry|43.95|2.22|81|0
Saint-Jean-Bonnefonds|45.46|4.44|42|0
Champigneulles|48.73|6.16|54|0
Rives|45.35|5.5|38|0
La Bouilladisse|43.4|5.59|13|0
Sainte-Livrade-sur-Lot|44.4|0.59|47|0
Eaunes|43.42|1.35|31|0
La Chevrolière|47.09|-1.61|44|0
Marange-Silvange|49.21|6.1|57|0
Saint-Alban|43.69|1.41|31|0
Cormontreuil|49.22|4.05|51|0
La Mulatière|45.73|4.81|69|0
Ondres|43.56|-1.45|40|0
Bon-Encontre|44.19|0.67|47|0
Lezoux|45.83|3.38|63|0
Gueugnon|46.6|4.06|71|0
Brioude|45.29|3.38|43|0
Estaires|50.65|2.73|59|0
Neuves-Maisons|48.62|6.11|54|0
Chatuzange-le-Goubet|45|5.09|26|0
Ploudalmézeau|48.53|-4.65|29|0
Ambert|45.55|3.74|63|0
Limours|48.65|2.08|91|0
Marignier|46.09|6.5|74|0
La Montagne|47.19|-1.68|44|0
Changé|48.1|-0.79|53|0
Gouesnou|48.45|-4.46|29|0
Eu|50.05|1.42|76|0
Champagne-sur-Seine|48.4|2.8|77|0
Calvisson|43.79|4.2|30|0
Arès|44.77|-1.13|33|0
Longpont-sur-Orge|48.64|2.29|91|0
Villers-Saint-Paul|49.29|2.49|60|0
Le Perray-en-Yvelines|48.69|1.86|78|0
Saint-Pathus|49.07|2.8|77|0
Condom|43.96|0.37|32|0
Grézieu-la-Varenne|45.75|4.69|69|0
Vezin-le-Coquet|48.12|-1.75|35|0
Saint-Priest-en-Jarez|45.47|4.38|42|0
Cuincy|50.38|3.05|59|0
Saint-Florent-sur-Cher|47|2.25|18|0
Saint-Laurent-Blangy|50.29|2.81|62|0
Plonéour-Lanvern|47.9|-4.28|29|0
Sciez|46.33|6.38|74|0
Péronnas|46.18|5.21|01|0
Frouard|48.76|6.13|54|0
Saint-André-de-Sangonis|43.65|3.5|34|0
Courthézon|44.09|4.88|84|0
La Tronche|45.21|5.75|38|0
Embrun|44.56|6.5|05|0
Combourg|48.41|-1.74|35|0
Saint-Rémy|46.76|4.84|71|0
Mûrs-Erigné|47.4|-0.55|49|0
Jœuf|49.23|6.02|54|0
Saint-Flour|45.03|3.09|15|0
Bréal-sous-Montfort|48.05|-1.86|35|0
Saint-Jorioz|45.83|6.16|74|0
Magnanville|48.97|1.68|78|0
Mehun-sur-Yèvre|47.14|2.21|18|0
Izon|44.92|-0.36|33|0
Baud|47.87|-3.02|56|0
Givet|50.14|4.83|08|0
Plescop|47.7|-2.81|56|0
Arpajon-sur-Cère|44.9|2.46|15|0
Nandy|48.58|2.56|77|0
Villemur-sur-Tarn|43.87|1.5|31|0
Bons-en-Chablais|46.26|6.37|74|0
Le Mesnil-le-Roi|48.94|2.13|78|0
Dompierre-sur-Mer|46.19|-1.06|17|0
Champagne-au-Mont-d'Or|45.79|4.79|69|0
Thyez|46.08|6.54|74|0
Avallon|47.49|3.91|89|0
Vaugneray|45.74|4.66|69|0
Pont-de-Chéruy|45.75|5.17|38|0
Bonchamp-lès-Laval|48.07|-0.7|53|0
Châtel-Guyon|45.92|3.06|63|0
Milhaud|43.79|4.31|30|0
Esvres|47.29|0.79|37|0
Louvroil|50.26|3.96|59|0
Vouneuil-sous-Biard|46.57|0.27|86|0
Lallaing|50.39|3.17|59|0
Mazan|44.06|5.13|84|0
Mornant|45.62|4.67|69|0
Belin-Béliet|44.5|-0.78|33|0
Noyal-sur-Vilaine|48.11|-1.52|35|0
Solliès-Toucas|43.21|6.02|83|0
Châtenoy-le-Royal|46.8|4.81|71|0
Pluneret|47.68|-2.96|56|0
Saint-Pryvé-Saint-Mesmin|47.88|1.87|45|0
Wimereux|50.77|1.61|62|0
Homécourt|49.22|5.99|54|0
Mer|47.71|1.51|41|0
Jassans-Riottier|45.98|4.76|01|0
Fleurance|43.85|0.66|32|0
Saint-Martin-de-Seignanx|43.54|-1.39|40|0
Cuges-les-Pins|43.28|5.7|13|0
Loches|47.13|1|37|0
Malaunay|49.53|1.04|76|0
Terrasson-Lavilledieu|45.13|1.3|24|0
Pont-Évêque|45.53|4.91|38|0
Saint-Marcel|46.77|4.89|71|0
Guer|47.91|-2.12|56|0
Bruguières|43.73|1.41|31|0
Horbourg-Wihr|48.08|7.39|68|0
Saint-Quentin-Fallavier|45.64|5.11|38|0
Prades-le-Lez|43.7|3.86|34|0
Menucourt|49.03|1.98|95|0
Saint-Genest-Lerpt|45.44|4.34|42|0
Saint-Marcel-lès-Valence|44.97|4.95|26|0
Feytiat|45.81|1.33|87|0
Saint-Mitre-les-Remparts|43.46|5.01|13|0
Octeville-sur-Mer|49.55|0.12|76|0
Petite-Rosselle|49.21|6.86|57|0
Mallemort|43.73|5.18|13|0
Behren-lès-Forbach|49.17|6.94|57|0
Le Blanc|46.63|1.06|36|0
Aurec-sur-Loire|45.37|4.2|43|0
Saint-Denis-lès-Bourg|46.2|5.19|01|0
Fayence|43.63|6.7|83|0
Oraison|43.92|5.92|04|0
Prades|42.62|2.42|66|0
Jonage|45.8|5.05|69|0
Dourges|50.44|2.99|62|0
Vendenheim|48.67|7.71|67|0
Palavas-les-Flots|43.53|3.93|34|0
Le Barcarès|42.79|3.04|66|0
Blainville-sur-Orne|49.23|-0.3|14|0
Saint-Cannat|43.62|5.3|13|0
Sainte-Sigolène|45.24|4.23|43|0
Ostricourt|50.45|3.03|59|0
Haute-Goulaine|47.2|-1.43|44|0
Pecquencourt|50.38|3.21|59|0
Fouquières-lès-Lens|50.43|2.91|62|0
Mutzig|48.54|7.46|67|0
Pierrefeu-du-Var|43.22|6.15|83|0
Maule|48.91|1.85|78|0
Hersin-Coupigny|50.45|2.65|62|0
Noves|43.88|4.9|13|0
Saint-Martin-le-Vinoux|45.2|5.72|38|0
Bois-le-Roi|48.47|2.7|77|0
Esbly|48.91|2.81|77|0
Bouillargues|43.8|4.43|30|0
Saint-Jean-de-Boiseau|47.19|-1.72|44|0
Beauvoisin|43.72|4.32|30|0
Gévezé|48.22|-1.79|35|0
Mondonville|43.67|1.29|31|0
Vaison-la-Romaine|44.24|5.07|84|0
Mortagne-sur-Sèvre|46.99|-0.95|85|0
Luc-la-Primaube|44.31|2.54|12|0
Le Castellet|43.2|5.78|83|0
Jouars-Pontchartrain|48.79|1.9|78|0
Pavilly|49.57|0.95|76|0
Marly-la-Ville|49.08|2.5|95|0
Trith-Saint-Léger|50.32|3.48|59|0
Commentry|46.29|2.74|03|0
Saint-Girons|42.98|1.15|09|0
Donzère|44.44|4.71|26|0
Clapiers|43.66|3.89|34|0
Saint-Mandrier-sur-Mer|43.08|5.93|83|0
Noyelles-Godault|50.42|2.99|62|0
Fontenay-Trésigny|48.71|2.87|77|0
La Verrière|48.75|1.95|78|0
Ablon-sur-Seine|48.73|2.43|94|0
Lavelanet|42.93|1.85|09|0
Corbie|49.91|2.51|80|0
Aubignan|44.1|5.03|84|0
Hombourg-Haut|49.13|6.77|57|0
Benfeld|48.37|7.59|67|0
Marnaz|46.06|6.53|74|0
Naintré|46.76|0.48|86|0
Roost-Warendin|50.42|3.1|59|0
Saint-Denis-de-Pile|44.99|-0.21|33|0
Blanzy|46.7|4.39|71|0
Vias|43.31|3.42|34|0
Loon-Plage|51|2.22|59|0
Villennes-sur-Seine|48.94|1.99|78|0
Ciboure|43.38|-1.67|64|0
Quiévrechain|50.39|3.67|59|0
Sains-en-Gohelle|50.45|2.68|62|0
Fleury-sur-Orne|49.15|-0.38|14|0
Le Puy-Sainte-Réparade|43.66|5.43|13|0
Montdidier|49.65|2.57|80|0
Grand-Champ|47.76|-2.85|56|0
Nègrepelisse|44.07|1.52|82|0
Tain-l'Hermitage|45.07|4.86|26|0
Fontenilles|43.55|1.19|31|0
Saint-André-de-la-Roche|43.73|7.28|06|0
Aixe-sur-Vienne|45.8|1.14|87|0
Saintry-sur-Seine|48.6|2.5|91|0
Saint-Zacharie|43.39|5.71|83|0
Eschau|48.49|7.72|67|0
Saint-Arnoult-en-Yvelines|48.57|1.94|78|0
Grand-Charmont|47.53|6.83|25|0
Lesparre-Médoc|45.31|-0.94|33|0
Douvrin|50.51|2.83|62|0
Rabastens|43.83|1.72|81|0
Montpon-Ménestérol|45.01|0.16|24|0
Riantec|47.71|-3.32|56|0
La Wantzenau|48.66|7.83|67|0
Gond-Pontouvre|45.68|0.17|16|0
Oberhausbergen|48.61|7.69|67|0
Le Poinçonnet|46.76|1.72|36|0
Seloncourt|47.46|6.86|25|0
Port-la-Nouvelle|43.02|3.04|11|0
Fismes|49.31|3.69|51|0
Chambourcy|48.91|2.04|78|0
Boé|44.16|0.63|47|0
Ludres|48.62|6.17|54|0
Ventabren|43.54|5.3|13|0
Bessan|43.36|3.42|34|0
Arradon|47.63|-2.82|56|0
Garéoult|43.33|6.05|83|0
Kembs|47.69|7.5|68|0
Roye|49.7|2.79|80|0
Cessy|46.32|6.07|01|0
Villabé|48.59|2.45|91|0
Dol-de-Bretagne|48.55|-1.75|35|0
Saint-Galmier|45.6|4.31|42|0
Sillingy|45.95|6.04|74|0
Annezin|50.53|2.62|62|0
Montmorillon|46.43|0.87|86|0
Briec|48.1|-4|29|0
Buc|48.78|2.13|78|0
Nieul-sur-Mer|46.2|-1.17|17|0
Lannemezan|43.13|0.38|65|0
Saint-Just-en-Chaussée|49.51|2.43|60|0
Mouroux|48.82|3.04|77|0
Viry|46.11|6.04|74|0
Le Barp|44.61|-0.77|33|0
Bédarieux|43.62|3.16|34|0
Algrange|49.36|6.05|57|0
Roquefort-la-Bédoule|43.25|5.59|13|0
Sarrians|44.08|4.97|84|0
Saint-Laurent-de-Mure|45.69|5.04|69|0
Calvi|42.57|8.76|2B|0
Vergèze|43.74|4.22|30|0
Fenouillet|43.68|1.39|31|0
Simiane-Collongue|43.43|5.43|13|0
Oye-Plage|50.98|2.04|62|0
Fegersheim|48.49|7.68|67|0
Wasselonne|48.64|7.45|67|0
Magny-en-Vexin|49.16|1.79|95|0
Le Palais-sur-Vienne|45.86|1.32|87|0
Peypin|43.39|5.58|13|0
Thizy-les-Bourgs|46.03|4.31|69|0
Saint-Hilaire-du-Harcouët|48.58|-1.09|50|0
Ensuès-la-Redonne|43.35|5.2|13|0
Canéjan|44.76|-0.65|33|0
Plouay|47.91|-3.33|56|0
Saint-Gervais-les-Bains|45.89|6.72|74|0
Melle|46.22|-0.14|79|0
Doullens|50.16|2.34|80|0
Flines-lez-Raches|50.42|3.18|59|0
Lacanau|44.98|-1.08|33|0
Coursan|43.23|3.06|11|0
Orgères|48|-1.67|35|0
Beaucouzé|47.47|-0.63|49|0
Bannalec|47.93|-3.7|29|0
Gournay-en-Bray|49.48|1.72|76|0
Piolenc|44.18|4.76|84|0
Revin|49.94|4.64|08|0
Épernon|48.61|1.67|28|0
Saint-Michel-Chef-Chef|47.18|-2.15|44|0
Lannilis|48.57|-4.52|29|0
Missillac|47.48|-2.16|44|0
Marolles-en-Hurepoix|48.56|2.3|91|0
Valdahon|47.15|6.35|25|0
Aimargues|43.68|4.21|30|0
Saint-Privat-des-Vieux|44.14|4.13|30|0
Carry-le-Rouet|43.33|5.15|13|0
Tournus|46.57|4.91|71|0
Mondelange|49.26|6.17|57|0
Montbonnot-Saint-Martin|45.23|5.8|38|0
Saleilles|42.65|2.95|66|0
Marcheprime|44.69|-0.85|33|0
Mourenx|43.37|-0.63|64|0
Ligné|47.41|-1.38|44|0
Altkirch|47.62|7.24|68|0
Lèves|48.47|1.48|28|0
Dainville|50.28|2.73|62|0
Longueau|49.87|2.36|80|0
Saint-Xandre|46.2|-1.1|17|0
Gan|43.23|-0.39|64|0
Cancale|48.68|-1.85|35|0
Bédarrides|44.04|4.9|84|0
La Roquette-sur-Siagne|43.6|6.96|06|0
Pouzauges|46.78|-0.84|85|0
Caumont-sur-Durance|43.89|4.95|84|0
Sausheim|47.79|7.37|68|0
La Crèche|46.37|-0.3|79|0
Rocbaron|43.31|6.08|83|0
Sigean|43.03|2.98|11|0
Parmain|49.11|2.21|95|0
Montrond-les-Bains|45.64|4.24|42|0
Santes|50.59|2.96|59|0
Pourrières|43.51|5.73|83|0
Sainghin-en-Weppes|50.56|2.9|59|0
Wallers|50.37|3.39|59|0
Challes-les-Eaux|45.55|5.98|73|0
Delle|47.51|7|90|0
La Gorgue|50.64|2.72|59|0
Rungis|48.75|2.35|94|0
Gannat|46.1|3.2|03|0
Sauvian|43.29|3.26|34|0
La Ville-aux-Dames|47.4|0.77|37|0
Bohain-en-Vermandois|49.99|3.45|02|0
Ternay|45.6|4.81|69|0
Genay|45.9|4.84|69|0
Wormhout|50.88|2.47|59|0
Liverdun|48.75|6.06|54|0
Ludon-Médoc|44.98|-0.6|33|0
Saint-Gilles|48.15|-1.82|35|0
Carbonne|43.3|1.23|31|0
Beaurains|50.27|2.79|62|0
Le Port-Marly|48.89|2.11|78|0
Viarmes|49.13|2.37|95|0
Ille-sur-Têt|42.67|2.62|66|0
Ambazac|45.96|1.4|87|0
Pollestres|42.64|2.87|66|0
Quincy-Voisins|48.9|2.88|77|0
Baisieux|50.61|3.25|59|0
Chazelles-sur-Lyon|45.64|4.39|42|0
Nogent-sur-Seine|48.49|3.5|10|0
Lardy|48.52|2.27|91|0
Roquemaure|44.05|4.78|30|0
Aussillon|43.5|2.37|81|0
Saint-Sébastien-de-Morsent|49.01|1.09|27|0
Nouzonville|49.81|4.75|08|0
Saint-Mars-du-Désert|47.37|-1.41|44|0
Coublevie|45.36|5.61|38|0
Servian|43.43|3.3|34|0
La Garnache|46.89|-1.83|85|0
Neuville-de-Poitou|46.69|0.24|86|0
Chevreuse|48.71|2.03|78|0
Ernée|48.3|-0.93|53|0
Grans|43.61|5.06|13|0
Drap|43.76|7.32|06|0
Nueil-les-Aubiers|46.93|-0.58|79|0
Guînes|50.87|1.87|62|0
Foulayronnes|44.24|0.65|47|0
Étoile-sur-Rhône|44.84|4.89|26|0
La Roque-d'Anthéron|43.72|5.31|13|0
Rosheim|48.5|7.47|67|0
Ollainville|48.59|2.22|91|0
La Ferrière|46.71|-1.31|85|0
Aubigny-sur-Nère|47.49|2.44|18|0
Crégy-lès-Meaux|48.98|2.87|77|0
Arnage|47.93|0.19|72|0
Châtillon-sur-Seine|47.86|4.57|21|0
Saint-Memmie|48.95|4.38|51|0
Fenain|50.37|3.3|59|0
Saint-Genis-les-Ollières|45.76|4.73|69|0
Coulogne|50.92|1.88|62|0
Boulay-Moselle|49.18|6.5|57|0
Marsannay-la-Côte|47.27|4.99|21|0
Mouguerre|43.47|-1.42|64|0
Wervicq-Sud|50.77|3.04|59|0
Rousset|43.48|5.62|13|0
Flers-en-Escrebieux|50.4|3.06|59|0
Aiffres|46.29|-0.41|79|0
Reichshoffen|48.93|7.67|67|0
Lacroix-Saint-Ouen|49.36|2.79|60|0
Le Cendre|45.72|3.19|63|0
Ploumagoar|48.55|-3.13|22|0
Heillecourt|48.65|6.2|54|0
Marles-les-Mines|50.5|2.51|62|0
Peyrolles-en-Provence|43.65|5.58|13|0
Saint-Pierre-lès-Nemours|48.27|2.68|77|0
Vic-le-Comte|45.64|3.25|63|0
Drusenheim|48.76|7.95|67|0
Charbonnières-les-Bains|45.78|4.75|69|0
Garons|43.77|4.43|30|0
Levens|43.86|7.23|06|0
Cormelles-le-Royal|49.15|-0.33|14|0
Saint-Astier|45.15|0.53|24|0
Cruseilles|46.03|6.11|74|0
Calonne-Ricouart|50.49|2.47|62|0
Gray|47.45|5.59|70|0
Trèbes|43.21|2.44|11|0
Reyrieux|45.94|4.81|01|0
Bléré|47.33|0.99|37|0
Commercy|48.76|5.59|55|0
Chagny|46.91|4.75|71|0
Mériel|49.08|2.21|95|0
Bretignolles-sur-Mer|46.63|-1.87|85|0
Erquinghem-Lys|50.68|2.85|59|0
Idron|43.29|-0.31|64|0
Dechy|50.35|3.12|59|0
La Balme-de-Sillingy|45.97|6.04|74|0
Plessé|47.54|-1.89|44|0
Mundolsheim|48.64|7.71|67|0
Le Pellerin|47.2|-1.76|44|0
Mouy|49.32|2.32|60|0
Gambsheim|48.69|7.88|67|0
Audruicq|50.88|2.08|62|0
Bethoncourt|47.54|6.81|25|0
Barberaz|45.56|5.94|73|0
Saint-Lyphard|47.4|-2.31|44|0
Villers-le-Lac|47.06|6.67|25|0
Tresses|44.85|-0.46|33|0
Valence|44.11|0.89|82|0
Brebières|50.33|3.02|62|0
Blotzheim|47.6|7.5|68|0
Mormant|48.61|2.89|77|0
Champniers|45.71|0.2|16|0
Condat-sur-Vienne|45.79|1.23|87|0
Mouilleron-le-Captif|46.72|-1.45|85|0
Moulins-lès-Metz|49.1|6.11|57|0
Valleiry|46.11|5.97|74|0
Cazouls-lès-Béziers|43.39|3.1|34|0
Florensac|43.38|3.47|34|0
Châtillon-sur-Chalaronne|46.12|4.96|01|0
Pont-Sainte-Marie|48.32|4.09|10|0
Bauvin|50.52|2.89|59|0
Le Rove|43.37|5.25|13|0
Mulsanne|47.91|0.25|72|0
Guémené-Penfao|47.63|-1.83|44|0
Séméac|43.23|0.11|65|0
Nuits-Saint-Georges|47.14|4.95|21|0
Mignaloux-Beauvoir|46.54|0.41|86|0
Laillé|47.98|-1.72|35|0
Farébersviller|49.12|6.87|57|0
Forcalquier|43.96|5.78|04|0
Saint-Clément-de-Rivière|43.68|3.83|34|0
Marquise|50.81|1.71|62|0
Le Bourget-du-Lac|45.65|5.85|73|0
Nans-les-Pins|43.37|5.78|83|0
Surzur|47.58|-2.63|56|0
Vernaison|45.65|4.81|69|0
Tourves|43.41|5.92|83|0
Saint-Saturnin-lès-Avignon|43.96|4.93|84|0
Gorges|47.1|-1.3|44|0
Vaux-sur-Seine|49.01|1.97|78|0
Jonquières|44.12|4.9|84|0
Beynost|45.84|5|01|0
Brou-sur-Chantereine|48.88|2.63|77|0
Pauillac|45.2|-0.75|33|0
Gauchy|49.83|3.27|02|0
Schweighouse-sur-Moder|48.82|7.73|67|0
Scaër|48.03|-3.7|29|0
Bassens|45.58|5.94|73|0
Valdoie|47.67|6.84|90|0
Coubron|48.92|2.58|93|0
Villerest|46|4.03|42|0
Loison-sous-Lens|50.44|2.85|62|0
Seichamps|48.71|6.26|54|0
Villars-les-Dombes|46|5.03|01|0
L'Étang-la-Ville|48.87|2.06|78|0
Baume-les-Dames|47.35|6.36|25|0
Trilport|48.96|2.95|77|0
Pont-l'Évêque|49.29|0.19|14|0
Douvres-la-Délivrande|49.29|-0.38|14|0
Le Cannet-des-Maures|43.39|6.34|83|0
Villeneuve-sur-Yonne|48.08|3.3|89|0
Longuyon|49.44|5.61|54|0
Saint-Vit|47.18|5.82|25|0
Saint-Chéron|48.55|2.12|91|0
Ferrière-la-Grande|50.26|3.99|59|0
Cucq|50.48|1.62|62|0
Villenoy|48.94|2.86|77|0
Chavanoz|45.77|5.19|38|0
Sully-sur-Loire|47.76|2.37|45|0
Dives-sur-Mer|49.28|-0.1|14|0
Saint-Marcellin-en-Forez|45.5|4.17|42|0
Faulquemont|49.05|6.6|57|0
Pulnoy|48.7|6.26|54|0
Genlis|47.24|5.22|21|0
Billy-Berclau|50.52|2.87|62|0
Saint-Georges-de-Didonne|45.61|-1|17|0
Saint-Pantaléon-de-Larche|45.14|1.45|19|0
Muzillac|47.55|-2.48|56|0
Baden|47.62|-2.92|56|0
Châteaulin|48.2|-4.09|29|0
Ornex|46.27|6.1|01|0
Giberville|49.18|-0.28|14|0
Habsheim|47.73|7.42|68|0
Yffiniac|48.48|-2.68|22|0
Sommières|43.79|4.09|30|0
Villefranche-de-Lauragais|43.4|1.72|31|0
La Ferté Macé|48.59|-0.36|61|0
Blaye|45.13|-0.66|33|0
Haillicourt|50.48|2.57|62|0
Bonnières-sur-Seine|49.04|1.58|78|0
Luynes|47.38|0.55|37|0
Petite-Forêt|50.37|3.48|59|0
Laventie|50.63|2.77|62|0
Saint-Sever|43.76|-0.57|40|0
Bezannes|49.22|3.99|51|0
Champagne-sur-Oise|49.14|2.24|95|0
Sainte-Soulle|46.19|-1.02|17|0
La Mézière|48.22|-1.76|35|0
Gruissan|43.11|3.09|11|0
Saint-Étienne-au-Mont|50.68|1.63|62|0
Pacy-sur-Eure|49.02|1.38|27|0
Decazeville|44.56|2.25|12|0
Allinges|46.34|6.46|74|0
Saint-James|48.52|-1.33|50|0
Rambervillers|48.34|6.64|88|0
Plouigneau|48.57|-3.7|29|0
Beaurepaire|45.34|5.05|38|0
Lestrem|50.62|2.69|62|0
Villefranche-sur-Mer|43.7|7.31|06|0
Luzarches|49.11|2.42|95|0
Mamers|48.35|0.37|72|0
Neuville-aux-Bois|48.07|2.05|45|0
Lorette|45.51|4.58|42|0
Saint-Mathieu-de-Tréviers|43.77|3.86|34|0
La Souterraine|46.24|1.49|23|0
Bousbecque|50.77|3.08|59|0
Le Fenouiller|46.72|-1.9|85|0
Montchanin|46.75|4.47|71|0
Bitche|49.05|7.43|57|0
Beaucourt|47.49|6.92|90|0
Saint-Nom-la-Bretèche|48.86|2.02|78|0
La Mure|44.9|5.79|38|0
Verdun-sur-Garonne|43.85|1.23|82|0
Heyrieux|45.63|5.06|38|0
Souppes-sur-Loing|48.18|2.74|77|0
Nivillac|47.53|-2.28|56|0
Créon|44.77|-0.35|33|0
Witry-lès-Reims|49.29|4.12|51|0
La Grand-Croix|45.5|4.56|42|0
Cluny|46.43|4.66|71|0
Lisle-sur-Tarn|43.85|1.81|81|0
Decize|46.83|3.46|58|0
Laigneville|49.29|2.45|60|0
Pechbonnieu|43.7|1.47|31|0
Claira|42.76|2.96|66|0
Mandres-les-Roses|48.7|2.55|94|0
Bruyères-sur-Oise|49.16|2.33|95|0
Sainte-Eulalie|44.91|-0.47|33|0
Briare|47.63|2.74|45|0
Castelnau-de-Médoc|45.03|-0.8|33|0
Gratentour|43.72|1.43|31|0
Ballainvilliers|48.67|2.3|91|0
Verneuil-sur-Vienne|45.85|1.13|87|0
Le Versoud|45.22|5.87|38|0
Mourmelon-le-Grand|49.13|4.36|51|0
Saint-Père-en-Retz|47.21|-2.04|44|0
Bégard|48.63|-3.3|22|0
Grand-Fort-Philippe|51|2.11|59|0
Saint-Pourçain-sur-Sioule|46.31|3.29|03|0
Lambres-lez-Douai|50.35|3.07|59|0
Volvic|45.87|3.04|63|0
Uchaud|43.76|4.27|30|0
Le Quesnoy|50.25|3.64|59|0
Quiberon|47.48|-3.12|56|0
Amplepuis|45.97|4.33|69|0
Montbazon|47.28|0.7|37|0
La Côte-Saint-André|45.39|5.26|38|0
Bonneval|48.18|1.39|28|0
Écommoy|47.83|0.27|72|0
Ceyreste|43.21|5.63|13|0
Blendecques|50.72|2.29|62|0
Fagnières|48.96|4.32|51|0
La Voulte-sur-Rhône|44.8|4.78|07|0
Cazères|43.21|1.09|31|0
Bazas|44.43|-0.21|33|0
Sainte-Marie-aux-Mines|48.25|7.18|68|0
La Turballe|47.35|-2.51|44|0
Vitry-en-Artois|50.33|2.98|62|0
Phalempin|50.52|3.02|59|0
Vic-en-Bigorre|43.39|0.05|65|0
Die|44.75|5.37|26|0
Saint-Jean-de-Bournay|45.5|5.14|38|0
Rosières-près-Troyes|48.26|4.07|10|0
Saint-Martin-de-Valgalgues|44.16|4.08|30|0
Cysoing|50.57|3.22|59|0
Conches-en-Ouche|48.96|0.94|27|0
Pignans|43.3|6.23|83|0
Paron|48.18|3.25|89|0
Monnaie|47.5|0.79|37|0
Bornel|49.2|2.21|60|0
Desvres|50.67|1.83|62|0
Legé|46.88|-1.6|44|0
Robion|43.85|5.11|84|0
Charly|45.65|4.79|69|0
Salbris|47.42|2.05|41|0
Saverdun|43.24|1.57|09|0
Billom|45.72|3.34|63|0
Rilhac-Rancon|45.9|1.32|87|0
Bourgbarré|48|-1.61|35|0
Le Coudray-Montceaux|48.56|2.5|91|0
Cléon|49.31|1.03|76|0
Cerizay|46.82|-0.66|79|0
Maraussan|43.37|3.16|34|0
Teyran|43.69|3.93|34|0
Argenton-sur-Creuse|46.59|1.52|36|0
Pompey|48.77|6.13|54|0
Saint-Romain-de-Colbosc|49.53|0.36|76|0
Vittel|48.2|5.95|88|0
Saint-Germain-du-Puy|47.1|2.48|18|0
Dagneux|45.85|5.08|01|0
La Haie-Fouassière|47.15|-1.4|44|0
Verneuil-en-Halatte|49.28|2.52|60|0
Ingersheim|48.1|7.3|68|0
Saint-Martin-des-Champs|48.58|-3.83|29|0
Locminé|47.89|-2.84|56|0
Sadirac|44.78|-0.41|33|0
Marvejols|44.55|3.29|48|0
La Plaine-sur-Mer|47.14|-2.19|44|0
Venansault|46.69|-1.51|85|0
Casteljaloux|44.31|0.09|47|0
Limas|45.98|4.71|69|0
Écouflant|47.53|-0.53|49|0
La Ferté-Gaucher|48.78|3.31|77|0
Chasseneuil-du-Poitou|46.65|0.37|86|0
Salies-de-Béarn|43.47|-0.92|64|0
Sanguinet|44.48|-1.08|40|0
Soufflenheim|48.83|7.96|67|0
Grésy-sur-Aix|45.72|5.93|73|0
La Chapelle-des-Fougeretz|48.18|-1.73|35|0
Munster|48.04|7.14|68|0
Reichstett|48.65|7.75|67|0
Vermelles|50.49|2.75|62|0
Barbezieux-Saint-Hilaire|45.47|-0.15|16|0
Mésanger|47.43|-1.23|44|0
Saint-Méloir-des-Ondes|48.64|-1.9|35|0
Chavagne|48.05|-1.79|35|0
Village-Neuf|47.61|7.57|68|0
Clohars-Carnoët|47.8|-3.59|29|0
La Charité-sur-Loire|47.18|3.02|58|0
Beuzeville|49.34|0.34|27|0
Samer|50.64|1.75|62|0
Le Trait|49.47|0.82|76|0
Mirecourt|48.3|6.13|88|0
Saint-Paul-en-Jarez|45.49|4.57|42|0
Graveson|43.85|4.77|13|0
Herrlisheim|48.73|7.91|67|0
Rognes|43.66|5.35|13|0
La Suze-sur-Sarthe|47.89|0.03|72|0
Fumel|44.5|0.97|47|0
Phalsbourg|48.77|7.26|57|0
Bièvres|48.76|2.22|91|0
Ribeauvillé|48.2|7.32|68|0
Le Ban-Saint-Martin|49.12|6.15|57|0
Hallennes-lez-Haubourdin|50.62|2.97|59|0
Viuz-en-Sallaz|46.15|6.41|74|0
Bavilliers|47.62|6.84|90|0
Saint-Pol-sur-Ternoise|50.38|2.33|62|0
Saint-Georges-de-Reneins|46.06|4.72|69|0
Sequedin|50.63|2.98|59|0
Bourbon-Lancy|46.62|3.77|71|0
Flayosc|43.53|6.4|83|0
Saint-Hilaire-de-Brethmas|44.08|4.12|30|0
Sangatte|50.95|1.75|62|0
La Bouëxière|48.18|-1.43|35|0
Bar-sur-Aube|48.23|4.71|10|0
Auzeville-Tolosane|43.53|1.48|31|0
Bédée|48.18|-1.94|35|0
Neufchâtel-en-Bray|49.73|1.44|76|0
Soucieu-en-Jarrest|45.68|4.7|69|0
Blénod-lès-Pont-à-Mousson|48.88|6.05|54|0
Ascain|43.35|-1.62|64|0
Soullans|46.8|-1.9|85|0
Saint-Méen-le-Grand|48.19|-2.19|35|0
La Tremblade|45.77|-1.14|17|0
La Tour-de-Salvagny|45.81|4.72|69|0
Villers-Bretonneux|49.87|2.52|80|0
Véretz|47.36|0.81|37|0
Angres|50.41|2.76|62|0
Montbard|47.62|4.34|21|0
Bas-en-Basset|45.31|4.11|43|0
Guesnain|50.35|3.15|59|0
Plouha|48.68|-2.93|22|0
Argentré-du-Plessis|48.06|-1.15|35|0
La Fouillouse|45.5|4.32|42|0
Évin-Malmaison|50.44|3.03|62|0
Noiseau|48.78|2.55|94|0
Auberchicourt|50.33|3.23|59|0
Auchy-les-Mines|50.51|2.78|62|0
Dompierre-sur-Yon|46.74|-1.38|85|0
Tourrette-Levens|43.79|7.28|06|0
Hagetmau|43.66|-0.59|40|0
Trouville-sur-Mer|49.37|0.08|14|0
Bouloc|43.78|1.41|31|0
Ars-sur-Moselle|49.08|6.07|57|0
Saint-Pierre-de-Chandieu|45.65|5.01|69|0
Vayres|44.9|-0.32|33|0
Mandeure|47.45|6.81|25|0
Jargeau|47.86|2.13|45|0
Puget-Ville|43.29|6.14|83|0
Iffendic|48.13|-2.03|35|0
Salaise-sur-Sanne|45.35|4.81|38|0
Espalion|44.52|2.76|12|0
Plaintel|48.41|-2.82|22|0
Arnas|46.02|4.71|69|0
Cabannes|43.86|4.95|13|0
Bizanos|43.29|-0.35|64|0
Tiercé|47.62|-0.47|49|0
Grimaud|43.27|6.52|83|0
Dieulouard|48.84|6.07|54|0
Macau|45.01|-0.62|33|0
Sézanne|48.72|3.72|51|0
Annay|50.46|2.88|62|0
Hœrdt|48.7|7.78|67|0
La Frette-sur-Seine|48.98|2.18|95|0
Biache-Saint-Vaast|50.31|2.95|62|0
Retiers|47.91|-1.38|35|0
Leucate|42.91|3.03|11|0
Milly-la-Forêt|48.4|2.47|91|0
Bages|42.61|2.89|66|0
Le Thillay|49.01|2.47|95|0
Bonson|45.52|4.21|42|0
Gréasque|43.43|5.54|13|0
La Guerche-de-Bretagne|47.94|-1.23|35|0
Vivonne|46.43|0.26|86|0
Plourin-lès-Morlaix|48.53|-3.78|29|0
Chaponnay|45.63|4.94|69|0
Jouques|43.64|5.64|13|0
Villiers-sur-Orge|48.66|2.3|91|0
Communay|45.6|4.83|69|0
Camaret-sur-Aigues|44.16|4.87|84|0
Crespin|50.42|3.66|59|0
Saint-Aunès|43.64|3.97|34|0
Castelmaurou|43.68|1.53|31|0
Plougonvelin|48.34|-4.72|29|0
Sainte-Marie-aux-Chênes|49.19|6|57|0
Montagnac|43.48|3.48|34|0
Saint-Marcel|49.1|1.45|27|0
Lunel-Viel|43.68|4.09|34|0
Saint-Pair-sur-Mer|48.81|-1.57|50|0
Marchiennes|50.4|3.28|59|0
Freneuse|49.05|1.6|78|0
Noirmoutier-en-l'Île|47|-2.27|85|0
Lamotte-Beuvron|47.6|2.03|41|0
Villeneuve-lès-Béziers|43.32|3.28|34|0
Jacob-Bellecombette|45.56|5.91|73|0
Gonfaron|43.32|6.29|83|0
Montigny-en-Ostrevent|50.37|3.18|59|0
Bretteville-sur-Odon|49.17|-0.42|14|0
Maintenon|48.59|1.58|28|0
Saint-Nicolas|50.3|2.78|62|0
La Chapelle-des-Marais|47.45|-2.24|44|0
Plobsheim|48.47|7.72|67|0
Guise|49.9|3.63|02|0
Saint-Laurent-du-Pont|45.39|5.73|38|0
La Réole|44.58|-0.04|33|0
Jarnac|45.68|-0.17|16|0
Charmes|48.37|6.29|88|0
Cap-d'Ail|43.72|7.41|06|0
Hergnies|50.47|3.53|59|0
Royat|45.76|3.05|63|0
Marans|46.31|-0.99|17|0
Écrouves|48.68|5.84|54|0
Montrabé|43.64|1.52|31|0
La Chaussée-Saint-Victor|47.62|1.37|41|0
Nozay|48.66|2.24|91|0
Villeneuve-de-la-Raho|42.64|2.92|66|0
Chancelade|45.21|0.67|24|0
Vinon-sur-Verdon|43.72|5.81|83|0
Thourotte|49.48|2.88|60|0
Rousson|44.19|4.15|30|0
Maurecourt|49|2.06|78|0
Saint-Jeannet|43.75|7.14|06|0
Guignes|48.63|2.8|77|0
Monein|43.32|-0.58|64|0
Capdenac-Gare|44.58|2.08|12|0
Vinay|45.21|5.41|38|0
Saclay|48.73|2.17|91|0
Valras-Plage|43.25|3.29|34|0
Craon|47.85|-0.95|53|0
Provin|50.51|2.91|59|0
Angerville|48.31|2|91|0
Ornans|47.11|6.14|25|0
Serres-Castet|43.39|-0.35|64|0
Millas|42.69|2.7|66|0
Morigny-Champigny|48.45|2.18|91|0
Sierentz|47.66|7.45|68|0
Caveirac|43.82|4.27|30|0
Miniac-Morvan|48.51|-1.9|35|0
Ghisonaccia|42.02|9.41|2B|0
Villemoustaussou|43.25|2.37|11|0
Montbeton|44.02|1.3|82|0
Marckolsheim|48.16|7.54|67|0
Truchtersheim|48.66|7.61|67|0
Haisnes|50.51|2.79|62|0
Labège|43.53|1.54|31|0
Château-Renault|47.59|0.91|37|0
Ardres|50.86|1.98|62|0
Carignan-de-Bordeaux|44.8|-0.48|33|0
Carnoules|43.3|6.19|83|0
Clarensac|43.83|4.22|30|0
Saint-Georges-lès-Baillargeaux|46.67|0.4|86|0
Le Tréport|50.06|1.38|76|0
Ham|49.75|3.07|80|0
Riec-sur-Bélon|47.83|-3.7|29|0
Ormes|47.94|1.82|45|0
Prigonrieux|44.85|0.4|24|0
Morlaàs|43.34|-0.26|64|0
Langeais|47.33|0.4|37|0
Saint-Léonard-de-Noblat|45.84|1.49|87|0
Sarralbe|49|7.03|57|0
Cadenet|43.73|5.37|84|0
Cheval-Blanc|43.8|5.06|84|0
Villeneuve|43.89|5.86|04|0
Goven|48.01|-1.85|35|0
Camon|49.89|2.34|80|0
Gattières|43.76|7.18|06|0
Roullet-Saint-Estèphe|45.58|0.05|16|0
Buzançais|46.89|1.42|36|0
Poulx|43.91|4.42|30|0
Niederbronn-les-Bains|48.95|7.64|67|0
Louverné|48.12|-0.72|53|0
Saulxures-lès-Nancy|48.69|6.24|54|0
Pons|45.58|-0.55|17|0
Égletons|45.41|2.05|19|0
Nilvange|49.34|6.05|57|0
Morestel|45.68|5.46|38|0
Ytrac|44.91|2.36|15|0
Beaumont-lès-Valence|44.86|4.94|26|0
Hillion|48.51|-2.67|22|0
Le Val|43.44|6.07|83|0
Sevrier|45.86|6.14|74|0
Tigery|48.64|2.51|91|0
Saint-Maurice-de-Beynost|45.83|4.98|01|0
Steenvoorde|50.81|2.58|59|0
Villard-de-Lans|45.07|5.56|38|0
Montélier|44.93|5.03|26|0
Saint-Savin|45.63|5.31|38|0
Ussac|45.19|1.51|19|0
Coignières|48.75|1.92|78|0
Bessières|43.8|1.61|31|0
Friville-Escarbotin|50.09|1.55|80|0
Is-sur-Tille|47.53|5.11|21|0
Sandillon|47.85|2.03|45|0
Millery|45.63|4.78|69|0
Eyragues|43.84|4.84|13|0
Rang-du-Fliers|50.42|1.64|62|0
Châtenois|48.27|7.4|67|0
Nozay|47.56|-1.63|44|0
Lanvallay|48.46|-2.03|22|0
Agneaux|49.12|-1.11|50|0
Breteuil|48.83|0.92|27|0
Châteauneuf-sur-Isère|45.02|4.93|26|0
Roquettes|43.5|1.37|31|0
Pontorson|48.55|-1.51|50|0
Ecquevilly|48.95|1.92|78|0
Leuville-sur-Orge|48.62|2.27|91|0
Vimy|50.37|2.81|62|0
Courseulles-sur-Mer|49.33|-0.46|14|0
La Norville|48.58|2.26|91|0
Barbentane|43.9|4.75|13|0
Combrit|47.89|-4.16|29|0
Rognonas|43.9|4.8|13|0
Tonnerre|47.86|3.97|89|0
Beauvallon|44.86|4.91|69|0
Désertines|46.35|2.62|03|0
Nanteuil-le-Haudouin|49.14|2.81|60|0
Maîche|47.25|6.8|25|0
Serémange-Erzange|49.32|6.09|57|0
La Séguinière|47.06|-0.94|49|0
Fleury|43.23|3.14|11|0
Brives-Charensac|45.05|3.93|43|0
Mimet|43.41|5.51|13|0
Forges-les-Bains|48.63|2.1|91|0
Angoulins|46.11|-1.11|17|0
Plomelin|47.93|-4.15|29|0
Saint-Just-Malmont|45.34|4.31|43|0
Rouffach|47.96|7.3|68|0
Saint-Laurent-Nouan|47.72|1.6|41|0
Sanvignes-les-Mines|46.66|4.29|71|0
Betschdorf|48.9|7.9|67|0
Le Touquet-Paris-Plage|50.52|1.59|62|0
Pluguffan|47.98|-4.18|29|0
Rians|43.61|5.76|83|0
Breteuil|49.63|2.3|60|0
Jouarre|48.93|3.13|77|0
Wolfisheim|48.59|7.67|67|0
Corenc|45.22|5.76|38|0
Pomponne|48.88|2.68|77|0
Grisolles|43.83|1.3|82|0
Redessan|43.83|4.5|30|0
Nailloux|43.36|1.62|31|0
Bartenheim|47.63|7.48|68|0
Le Rouret|43.68|7.02|06|0
Montarnaud|43.65|3.7|34|0
Plumergat|47.74|-2.92|56|0
Le Châtelet-en-Brie|48.51|2.79|77|0
Gourdon|44.74|1.38|46|0
Saint-Aubin-du-Cormier|48.26|-1.4|35|0
Escautpont|50.42|3.55|59|0
Le Neubourg|49.15|0.91|27|0
Carnac|47.58|-3.08|56|0
Pont-du-Casse|44.23|0.68|47|0
Romillé|48.22|-1.89|35|0
Bray-Dunes|51.08|2.52|59|0
Brionne|49.2|0.72|27|0
Marlenheim|48.62|7.49|67|0
Selles-sur-Cher|47.28|1.55|41|0
Bollwiller|47.86|7.26|68|0
Salouël|49.87|2.24|80|0
Guignen|47.92|-1.86|35|0
Le Pouliguen|47.27|-2.43|44|0
Herserange|49.52|5.79|54|0
Thumeries|50.48|3.06|59|0
Anneyron|45.27|4.89|26|0
Hérin|50.36|3.45|59|0
Sées|48.6|0.17|61|0
Courpière|45.76|3.54|63|0
Tourrettes-sur-Loup|43.72|7.06|06|0
Saint-Florentin|48|3.72|89|0
Indre|47.2|-1.67|44|0
Aigrefeuille-sur-Maine|47.08|-1.4|44|0
Le Plessis-Pâté|48.61|2.32|91|0
Servon-sur-Vilaine|48.12|-1.46|35|0
Vieillevigne|46.97|-1.43|44|0
Fouras|45.99|-1.09|17|0
Gondecourt|50.54|2.98|59|0
Sainte-Menehould|49.09|4.9|51|0
Saint-Romain-le-Puy|45.56|4.12|42|0
Solesmes|50.18|3.5|59|0
Mareil-Marly|48.88|2.07|78|0
Aulnat|45.8|3.17|63|0
Turckheim|48.09|7.28|68|0
Condé-sur-Vire|49.05|-1.03|50|0
Montferrier-sur-Lez|43.67|3.85|34|0
La Destrousse|43.38|5.61|13|0
Ghyvelde|51.05|2.53|59|0
Le Houlme|49.51|1.04|76|0
Chanteloup-en-Brie|48.85|2.74|77|0
Pézilla-la-Rivière|42.7|2.77|66|0
Neuilly-en-Thelle|49.22|2.29|60|0
Brie|45.74|0.24|16|0
Arsac|45|-0.69|33|0
Nissan-lez-Enserune|43.29|3.13|34|0
Pusignan|45.76|5.07|69|0
Saint-Lubin-des-Joncherets|48.77|1.22|28|0
Chaingy|47.88|1.77|45|0
Saffré|47.5|-1.58|44|0
Neufchâtel-Hardelot|50.62|1.64|62|0
Monéteau|47.85|3.58|89|0
Bouchain|50.29|3.31|59|0
Saint-Joachim|47.38|-2.19|44|0
Eauze|43.86|0.1|32|0
Abscon|50.33|3.3|59|0
Bouxières-aux-Dames|48.75|6.16|54|0
Longeville-lès-Metz|49.11|6.14|57|0
Les Mées|44.03|5.98|04|0
Locmiquélic|47.72|-3.34|56|0
Sainte-Maure-de-Touraine|47.11|0.62|37|0
Survilliers|49.1|2.54|95|0
Baccarat|48.45|6.74|54|0
Benet|46.37|-0.59|85|0
Groisy|46.01|6.17|74|0
Allassac|45.26|1.48|19|0
Aramon|43.89|4.68|30|0
Caissargues|43.8|4.38|30|0
Leffrinckoucke|51.03|2.46|59|0
Plélan-le-Grand|48|-2.1|35|0
Loctudy|47.83|-4.17|29|0
Chevry-Cossigny|48.72|2.66|77|0
Avermes|46.59|3.31|03|0
Le Revest-les-Eaux|43.18|5.93|83|0
Staffelfelden|47.83|7.25|68|0
Saint-Genès-Champanelle|45.72|3.02|63|0
Pleslin-Trigavou|48.53|-2.07|22|0
Juziers|48.99|1.85|78|0
Issou|48.99|1.79|78|0
Verson|49.15|-0.46|14|0
Saint-Rémy-sur-Avre|48.76|1.25|28|0
Campbon|47.41|-1.97|44|0
Saint-Cézaire-sur-Siagne|43.65|6.79|06|0
Seignosse|43.69|-1.37|40|0
Le Croisic|47.29|-2.51|44|0
Landévant|47.76|-3.12|56|0
Trouy|47.01|2.36|18|0
Le Cellier|47.32|-1.35|44|0
Saint-Étienne-de-Tulmont|44.05|1.47|82|0
Offemont|47.66|6.88|90|0
Générac|43.73|4.35|30|0
Hourtin|45.19|-1.06|33|0
Paulhan|43.54|3.46|34|0
Le Coudray|48.42|1.5|28|0
Hochfelden|48.76|7.57|67|0
La Châtre|46.58|1.99|36|0
Pont-Scorff|47.83|-3.4|56|0
Bressols|43.97|1.34|82|0
Beauvoir-sur-Mer|46.91|-2.04|85|0
Plouarzel|48.43|-4.73|29|0
Bresles|49.41|2.25|60|0
Saint-Vallier|45.17|4.82|26|0
Bourg-Achard|49.35|0.82|27|0
Montmélian|45.51|6.06|73|0
Fay-de-Bretagne|47.41|-1.79|44|0
Montsoult|49.07|2.32|95|0
Nogent-le-Roi|48.65|1.53|28|0
Salernes|43.56|6.23|83|0
La Chapelle-de-Guinchay|46.21|4.76|71|0
Cinq-Mars-la-Pile|47.35|0.46|37|0
Vaux-sur-Mer|45.64|-1.06|17|0
Gravigny|49.05|1.17|27|0
Cordemais|47.29|-1.88|44|0
Avesnes-sur-Helpe|50.12|3.93|59|0
Neuville-Saint-Rémy|50.19|3.22|59|0
Limonest|45.84|4.77|69|0
Layrac|44.13|0.66|47|0
Le Plessis-Belleville|49.1|2.76|60|0
Erdeven|47.64|-3.16|56|0
Vaulnaveys-le-Haut|45.13|5.82|38|0
Raimbeaucourt|50.43|3.09|59|0
Hauterives|45.26|5.02|26|0`;
// LIEUX : @nom|latitude|longitude puis ses questions : niveau (p petits, e enfants, g ados et adultes)|question|bonne réponse|mauvaises…||anecdote
window.LIEUX = `
@Paris|48.85|2.35
p|Quelle grande tour voit-on à Paris ?|🗼 La tour Eiffel|🏰 Le château de sable|🎡 La tour de cubes
e|Quel célèbre musée parisien a une pyramide de verre dans sa cour ?|Le Louvre|Le musée d'Orsay|Le Centre Pompidou|Le musée Rodin
g|Quelle cathédrale parisienne a rouvert en décembre 2024 après un incendie ?|Notre-Dame|Le Sacré-Cœur|Saint-Eustache|Saint-Sulpice||L'incendie avait eu lieu le 15 avril 2019.
@Versailles|48.8|2.13
p|Qui habitait dans le château de Versailles ?|👑 Le roi|🏴‍☠️ Un pirate|👨‍🚀 Un astronaute
e|Quel roi a installé sa cour au château de Versailles ?|Louis XIV|Napoléon Ier|Charlemagne|Clovis
g|Comment s'appelle la grande salle aux miroirs du château de Versailles ?|La galerie des Glaces|La salle du Jeu de paume|Le salon d'Hercule|La galerie des Batailles
@Disneyland Paris|48.87|2.78
p|Quelle souris célèbre rencontre-t-on à Disneyland ?|🐭 Mickey|🐱 Garfield|🐶 Milou
@Fontainebleau|48.41|2.7
e|Que trouve-t-on autour du château de Fontainebleau ?|Une grande forêt|Une plage de l'océan|Un volcan|Un glacier
@Chartres|48.45|1.49
e|Qu'est-ce qui rend célèbre la cathédrale de Chartres ?|Ses vitraux bleus|Sa tour penchée|Son toit en or|Son horloge géante||On parle même du « bleu de Chartres ».
@Reims|49.27|4.03
e|Que faisait-on des rois de France dans la cathédrale de Reims ?|On les sacrait|On les emprisonnait|On les mesurait|On les soignait
g|Quelle boisson fait la renommée des caves de Reims et d'Épernay ?|Le champagne|Le cidre|Le cognac|La bière
@Amiens|49.9|2.3
e|Quel écrivain, auteur du « Tour du monde en quatre-vingts jours », a vécu à Amiens ?|Jules Verne|Victor Hugo|Molière|Jean de La Fontaine
@Lille|50.63|3.06
p|Quel plat croustillant mange-t-on beaucoup à Lille ?|🍟 Les frites|🍣 Les sushis|🌮 Les tacos
e|Comment s'appelle le grand marché aux puces de Lille en septembre ?|La Braderie|Le Carnaval|La Kermesse|La Foire du Trône
g|Quel plat est emblématique de la Braderie de Lille ?|Les moules-frites|La bouillabaisse|Le cassoulet|La choucroute
@Lens|50.43|2.83
g|Quel musée parisien a ouvert une antenne à Lens en 2012 ?|Le Louvre|Le musée d'Orsay|Le Centre Pompidou|Le musée du quai Branly
@Calais|50.95|1.86
p|Que passe-t-on pour aller de Calais en Angleterre ?|🌊 La mer|🌵 Le désert|🌋 Un volcan
e|Quel pays peut-on apercevoir depuis Calais par temps clair ?|L'Angleterre|L'Espagne|L'Italie|La Norvège
g|Quel sculpteur a réalisé « Les Bourgeois de Calais » ?|Auguste Rodin|Camille Claudel|Auguste Bartholdi|Aristide Maillol
@Boulogne-sur-Mer|50.73|1.61
p|Que voit-on nager à Nausicaá, à Boulogne-sur-Mer ?|🐠 Des poissons|🐄 Des vaches|🦒 Des girafes
e|Qu'est-ce que Nausicaá, à Boulogne-sur-Mer ?|Un grand aquarium|Un château fort|Un parc de volcans|Un musée du train
@Rouen|49.44|1.1
e|Quelle héroïne est morte à Rouen en 1431 ?|Jeanne d'Arc|Marie-Antoinette|Aliénor d'Aquitaine|Catherine de Médicis
g|Quel peintre a réalisé une série de tableaux de la cathédrale de Rouen ?|Claude Monet|Paul Cézanne|Paul Gauguin|Henri Matisse
@Giverny|49.08|1.53
p|Que peignait le peintre Claude Monet dans son jardin de Giverny ?|🌸 Des fleurs|🤖 Des robots|🚀 Des fusées
e|Quelles fleurs flottent sur l'étang du jardin de Monet, à Giverny ?|Les nymphéas|Les tournesols|Les coquelicots|Les tulipes
@Étretat|49.71|0.2
e|De quelle couleur sont les falaises d'Étretat ?|Blanches|Noires|Rouges|Vertes||Elles sont faites de craie.
@Le Havre|49.49|0.11
g|Quel architecte a reconstruit le centre du Havre après la guerre ?|Auguste Perret|Le Corbusier|Gustave Eiffel|Jean Nouvel
@Caen|49.19|-0.36
e|Quel duc de Normandie a fait bâtir le château de Caen, vers 1060 ?|Guillaume le Conquérant|Richard Cœur de Lion|Louis XIV|Vercingétorix||Quelques années plus tard, en 1066, il est devenu roi d'Angleterre.
@Bayeux|49.28|-0.7
e|Que raconte la célèbre tapisserie de Bayeux ?|La conquête de l'Angleterre|La vie de Jeanne d'Arc|La Révolution française|Un voyage sur la Lune
g|En quelle année a eu lieu la bataille d'Hastings, racontée par la tapisserie de Bayeux ?|1066|987|1214|1415
@Mont-Saint-Michel|48.64|-1.51
p|Où se trouve le Mont-Saint-Michel ?|🌊 Au bord de la mer|🌵 Dans le désert|🏙️ Au milieu d'une grande ville
e|Que fait la mer autour du Mont-Saint-Michel ?|Elle monte et elle descend|Elle bout|Elle gèle tous les hivers|Elle devient rouge
@Cherbourg|49.64|-1.62
g|Quel sous-marin nucléaire peut-on visiter à la Cité de la Mer de Cherbourg ?|Le Redoutable|Le Nautilus|Le Terrible|Le Triomphant
@Saint-Malo|48.65|-2.01
p|Quels marins cherchaient des trésors ?|🏴‍☠️ Les pirates|🚒 Les pompiers|👩‍🍳 Les cuisiniers
e|Quel surnom donne-t-on à Saint-Malo ?|La cité corsaire|La ville rose|La ville lumière|La cité des papes
g|Quel navigateur, né à Saint-Malo, a exploré le Saint-Laurent au XVIe siècle ?|Jacques Cartier|Samuel de Champlain|Jean-François de La Pérouse|Bougainville
@Rennes|48.11|-1.67
g|Quel édifice de Rennes fut gravement endommagé par un incendie en février 1994 ?|Le parlement de Bretagne|La cathédrale Saint-Pierre|L'opéra|Les portes mordelaises
p|Quelle spécialité ronde et plate mange-t-on en Bretagne ?|🥞 La crêpe|🍕 La pizza|🍔 Le hamburger
@Brest|48.39|-4.49
e|Quel musée de Brest présente des animaux marins ?|Océanopolis|Nausicaá|Vulcania|La Cité de l'espace
@Quimper|48|-4.1
g|Pour quel artisanat Quimper est-elle réputée ?|La faïence|La coutellerie|La dentelle au fuseau|Le verre soufflé
@Carnac|47.59|-3.08
p|À Carnac, que voit-on en longues rangées dans les champs ?|🪨 De grandes pierres|🚀 Des fusées|🎄 Des sapins de Noël
e|Comment s'appellent les grandes pierres dressées de Carnac ?|Des menhirs|Des obélisques|Des totems|Des stalactites
@Nantes|47.22|-1.55
p|Quel animal géant, en bois et en métal, peut transporter des passagers à Nantes ?|🐘 Un éléphant|🐧 Un manchot|🐌 Un escargot
e|Quel écrivain, auteur de « Vingt Mille Lieues sous les mers », est né à Nantes ?|Jules Verne|Victor Hugo|Alexandre Dumas|Charles Perrault
g|Quel texte Henri IV a-t-il signé à Nantes en 1598 ?|Un édit de tolérance envers les protestants|Le traité de paix avec l'Autriche|Le Code civil|La Déclaration des droits de l'homme
@Le Mans|48|0.2
p|Que fait-on sur le célèbre circuit du Mans ?|🏎️ Une course de voitures|🏊 De la natation|⛷️ Du ski
e|Combien de temps dure la célèbre course automobile du Mans ?|24 heures|12 heures|2 heures|48 heures
@Angers|47.47|-0.55
g|Quelle célèbre tapisserie médiévale est exposée au château d'Angers ?|L'Apocalypse|La Dame à la licorne|La tapisserie de Bayeux|La Chasse à la licorne
@Saumur|47.26|-0.08
e|De quoi est spécialiste le Cadre noir de Saumur ?|D'équitation|De natation|De magie|De cuisine
p|Sur quel animal monte-t-on au Cadre noir de Saumur ?|🐴 Le cheval|🐪 Le chameau|🐘 L'éléphant
@Tours|47.39|0.7
e|Quels monuments font la célébrité du Val de Loire ?|Ses châteaux|Ses volcans|Ses pyramides|Ses gratte-ciel
g|Quel château de la Loire enjambe le Cher ?|Chenonceau|Chambord|Amboise|Villandry
@Amboise|47.41|0.98
e|Quel génie italien a fini sa vie au Clos Lucé, à Amboise ?|Léonard de Vinci|Galilée|Michel-Ange|Christophe Colomb
@Blois|47.59|1.33
p|Qu'y a-t-il au château de Chambord ?|🏰 De grandes tours|🎢 Des montagnes russes|🐧 Des manchots
e|Quel roi a fait construire le château de Chambord ?|François Ier|Louis XIV|Henri IV|Napoléon Ier
g|Qu'a de particulier le grand escalier du château de Chambord ?|Il est à double révolution|Il est en verre|Il ne mène nulle part|Il est entièrement en bois||Deux personnes peuvent monter et descendre sans se croiser.
@Orléans|47.9|1.9
e|Quelle héroïne est fêtée chaque année à Orléans ?|Jeanne d'Arc|Marie Curie|Sainte Geneviève|Cléopâtre
@Bourges|47.08|2.4
g|Quel festival de musique se tient chaque année à Bourges ?|Le Printemps de Bourges|Les Vieilles Charrues|Les Francofolies|Les Eurockéennes
@Poitiers|46.58|0.34
p|Au Futuroscope, que vient-on faire ?|🎢 S'amuser|🛌 Dormir|🦷 Se brosser les dents
e|Quel parc d'attractions se trouve près de Poitiers ?|Le Futuroscope|Disneyland|Le parc Astérix|Le Puy du Fou
g|Quel chef franc a remporté la bataille de Poitiers en 732 ?|Charles Martel|Clovis|Pépin le Bref|Roland
@Puy du Fou|46.89|-0.93
p|Au Puy du Fou, qui porte une armure ?|🛡️ Les chevaliers|👩‍⚕️ Les docteurs|🧑‍🍳 Les cuisiniers
e|De quoi parlent les spectacles du Puy du Fou ?|De l'Histoire|De l'espace|Des dinosaures|Des robots
@La Rochelle|46.16|-1.15
e|Quelle île est reliée à La Rochelle par un pont ?|L'île de Ré|L'île d'Yeu|La Corse|Belle-Île
g|Qui a dirigé le siège de La Rochelle en 1627-1628 pour Louis XIII ?|Richelieu|Mazarin|Colbert|Sully
@Rochefort|45.94|-0.97
e|Quel fort se dresse en pleine mer entre les îles d'Aix et d'Oléron ?|Le fort Boyard|Le fort Vauban|Le fort Knox|Le fort Carré
@Cognac|45.7|-0.33
g|À partir de quel fruit fabrique-t-on le cognac ?|Le raisin|La pomme|La poire|La prune
@Angoulême|45.65|0.15
e|De quel art Angoulême est-elle la capitale en France ?|La bande dessinée|Le cirque|La danse|La cuisine
@Limoges|45.83|1.25
g|Quel matériau, découvert près de Limoges au XVIIIe siècle, permet de faire la porcelaine ?|Le kaolin|Le silex|L'ardoise|Le marbre
e|Quels objets fragiles ont rendu Limoges célèbre ?|Les assiettes en porcelaine|Les lunettes|Les ampoules|Les vases en cristal
@Lascaux|45.05|1.17
p|À Lascaux, qu'ont dessiné les hommes préhistoriques ?|🐂 Des animaux|🚗 Des voitures|📺 Des télévisions
e|Où se trouvent les dessins préhistoriques de Lascaux ?|Dans une grotte|Sur un pont|Dans une église|Au sommet d'une tour
@Bordeaux|44.84|-0.58
p|Qu'est-ce qu'un canelé, à Bordeaux ?|🧁 Un gâteau|🐟 Un poisson|🎩 Un chapeau
e|Quel fleuve traverse Bordeaux ?|La Garonne|La Seine|La Loire|Le Rhône
g|Quel philosophe, auteur des « Essais », fut maire de Bordeaux ?|Montaigne|Montesquieu|Descartes|Pascal
@Arcachon|44.66|-1.17
p|En quoi est faite la dune du Pilat ?|🏖️ En sable|❄️ En neige|🍫 En chocolat
e|Quel record détient la dune du Pilat ?|La plus haute dune d'Europe|La plus vieille dune du monde|La plus petite dune de France|La dune la plus froide
@Biarritz|43.48|-1.56
p|Que fait-on sur les vagues à Biarritz ?|🏄 Du surf|🚲 Du vélo|⛸️ Du patin
@Bayonne|43.49|-1.47
g|Quel produit de charcuterie porte le nom de Bayonne ?|Le jambon|L'andouille|Le saucisson|Le boudin
e|Quel petit piment rouge fait la fierté du Pays basque ?|Le piment d'Espelette|Le piment oiseau|Le paprika|Le piment de Cayenne
@Pau|43.31|-0.36
g|Quel roi de France est né au château de Pau ?|Henri IV|François Ier|Louis XIII|Henri III
@Lourdes|43.1|-0.05
e|Quelles montagnes voit-on près de Lourdes ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges
@Toulouse|43.6|1.44
p|Qu'est-ce qui est fabriqué à Toulouse et vole dans le ciel ?|✈️ L'avion|🎈 Le ballon|🪁 Le cerf-volant
e|Quel surnom donne-t-on à Toulouse ?|La ville rose|La ville blanche|La ville lumière|La cité corsaire||À cause de la couleur de ses briques.
g|Quelle fleur est l'emblème de Toulouse ?|La violette|La rose|Le lys|Le mimosa
@Albi|43.93|2.15
g|Quel peintre des cabarets parisiens est né à Albi ?|Toulouse-Lautrec|Degas|Renoir|Cézanne
@Carcassonne|43.21|2.35
p|De quoi est entourée la vieille cité de Carcassonne ?|🏰 De remparts|🌋 De volcans|🧊 De glace
e|Que voit-on autour de la cité médiévale de Carcassonne ?|Des remparts et des tours|Des pyramides|Des gratte-ciel|Des moulins géants
g|Quel architecte a restauré la cité de Carcassonne au XIXe siècle ?|Viollet-le-Duc|Haussmann|Garnier|Mansart
@Castelnaudary|43.32|1.95
g|De quel plat Castelnaudary se dit-elle la capitale mondiale ?|Le cassoulet|L'aligot|La garbure|La brandade
@Perpignan|42.7|2.9
e|De quel pays Perpignan est-elle proche ?|L'Espagne|L'Italie|L'Allemagne|La Belgique
@Montpellier|43.61|3.88
g|Quelle faculté de Montpellier est réputée la plus ancienne du monde encore en activité ?|La faculté de médecine|La faculté de droit|La faculté de théologie|La faculté des sciences
@Nîmes|43.83|4.36
e|Qui a construit les arènes de Nîmes ?|Les Romains|Les Vikings|Les Gaulois|Les Égyptiens
g|Quel tissu tirerait son nom de la ville de Nîmes ?|Le denim|Le velours|Le satin|Le tweed||Son nom viendrait de la « serge de Nîmes ».
@pont du Gard|43.95|4.54
e|À quoi servait le pont du Gard à l'époque romaine ?|À transporter de l'eau|À surveiller la mer|À faire passer des trains|À stocker du blé
@Millau|44.1|3.08
p|Que fait-on sur le viaduc de Millau ?|🚗 On roule très haut|🏊 On nage|⛷️ On skie
e|Quel pont géant passe au-dessus du Tarn à Millau ?|Le viaduc de Millau|Le pont du Gard|Le pont de Normandie|Le pont d'Avignon
@Avignon|43.95|4.81
p|Que fait-on sur le pont d'Avignon dans la chanson ?|💃 On danse|😴 On dort|🍽️ On mange
e|Qui habitait dans le grand palais d'Avignon au Moyen Âge ?|Des papes|Des pharaons|Des pirates|Des empereurs romains
g|Qui a fondé le Festival d'Avignon en 1947 ?|Jean Vilar|Louis Jouvet|Gérard Philipe|Ariane Mnouchkine
@Arles|43.68|4.63
p|Quels oiseaux roses voit-on en Camargue ?|🦩 Les flamants roses|🐧 Les manchots|🦆 Les canards
e|De quelle couleur sont les chevaux de Camargue adultes ?|Blancs|Noirs|Bruns|Roux||Ils naissent foncés et blanchissent en grandissant.
g|Quel peintre a vécu à Arles en 1888 et y a accueilli Gauguin ?|Van Gogh|Cézanne|Matisse|Picasso
@Marseille|43.3|5.38
p|Sur quel véhicule va-t-on voir les îles à Marseille ?|⛵ Le bateau|🚜 Le tracteur|🚂 Le train
e|Comment s'appelle la soupe de poissons de Marseille ?|La bouillabaisse|La choucroute|La tartiflette|La ratatouille
g|Quel personnage de Dumas est enfermé au château d'If, au large de Marseille ?|Edmond Dantès|D'Artagnan|Athos|Rochefort
@Aix-en-Provence|43.53|5.45
g|Quelle montagne proche d'Aix Paul Cézanne a-t-il peinte des dizaines de fois ?|La Sainte-Victoire|Le mont Ventoux|Le Luberon|Les Alpilles
@Toulon|43.12|5.93
e|Quels grands bateaux voit-on au port militaire de Toulon ?|Des navires de guerre|Des drakkars|Des pirogues|Des galères romaines
@Grasse|43.66|6.93
e|Quel produit sentant bon a rendu Grasse célèbre ?|Le parfum|Le pain|Le fromage|Le café
@Cannes|43.55|7.01
g|Quelle récompense suprême décerne-t-on au Festival de Cannes ?|La Palme d'or|Le Lion d'or|L'Ours d'or|Le César
@Nice|43.7|7.27
p|Que jette-t-on en l'air au carnaval ?|🎉 Des confettis|🪨 Des cailloux|👞 Des chaussures
e|Au bord de quelle mer se trouve Nice ?|La Méditerranée|La Manche|La mer du Nord|L'océan Atlantique
g|Comment s'appelle la célèbre avenue du bord de mer à Nice ?|La promenade des Anglais|La Croisette|La Canebière|La promenade des Planches
@Ajaccio|41.92|8.74
e|Quel empereur est né à Ajaccio ?|Napoléon Ier|Charlemagne|Jules César|Napoléon III
@Bastia|42.7|9.45
p|Comment peut-on aller en Corse ?|⛴️ En bateau|🚲 À vélo|🚌 En bus
@Grenoble|45.18|5.71
p|Que fait-on dans la neige près de Grenoble ?|⛷️ Du ski|🏄 Du surf sur les vagues|🐪 Du chameau
e|Quel fruit à coque fait la réputation de Grenoble ?|La noix|La noisette|L'amande|La châtaigne
g|En quelle année Grenoble a-t-elle accueilli les Jeux olympiques d'hiver ?|1968|1924|1992|1956
@Chamonix|45.92|6.87
p|De quelle couleur est le sommet du mont Blanc ?|⚪ Blanc|🟢 Vert|🔴 Rouge
e|Quelle est la plus haute montagne des Alpes ?|Le mont Blanc|L'Everest|Le Ventoux|Le puy de Dôme
g|Comment s'appelle le grand glacier que l'on visite depuis Chamonix ?|La Mer de Glace|Le glacier d'Aletsch|Le glacier Blanc|Le glacier de la Girose
@Annecy|45.91|6.13
e|Au bord de quoi se trouve la vieille ville d'Annecy ?|D'un lac|De l'océan|D'un volcan|D'un désert
@Albertville|45.67|6.39
g|Quel événement Albertville a-t-elle accueilli en 1992 ?|Les Jeux olympiques d'hiver|La Coupe du monde de football|L'Exposition universelle|Les Jeux méditerranéens
@Lyon|45.75|4.85
p|Comment s'appelle la marionnette de Lyon ?|🎭 Guignol|👃 Pinocchio|🧸 Winnie
e|Quelle fête illumine Lyon autour du 8 décembre ?|La fête des Lumières|Le carnaval|La fête de la Musique|La Braderie
g|Quels frères, installés à Lyon, ont inventé le Cinématographe ?|Les frères Lumière|Les frères Montgolfier|Les frères Goncourt|Les frères Michelin||Ils sont nés à Besançon.
@Annonay|45.24|4.67
e|Quel engin volant s'est élevé dans le ciel d'Annonay en 1783 ?|Une montgolfière|Un avion|Un hélicoptère|Une fusée||Elle porte le nom de ses inventeurs, les frères Montgolfier.
@Hauterives|45.25|5.03
e|Comment appelle-t-on la construction du facteur Cheval à Hauterives ?|Le Palais idéal|Le Château d'eau|La Tour penchée|La Maison bleue
@Saint-Étienne|45.43|4.39
g|Quel surnom donne-t-on aux footballeurs de Saint-Étienne ?|Les Verts|Les Canaris|Les Gones|Les Merlus
@Montélimar|44.55|4.75
p|Quelle friandise fabrique-t-on à Montélimar ?|🍬 Le nougat|🍟 Les frites|🧀 Le fromage
e|Quel ingrédient sucré trouve-t-on dans le nougat de Montélimar ?|Du miel|De la moutarde|Du ketchup|Du vinaigre
@Clermont-Ferrand|45.78|3.09
p|Qu'est-ce qui crache de la lave ?|🌋 Un volcan|⛲ Une fontaine|🏔️ Une montagne de neige
e|Quels reliefs voit-on autour de Clermont-Ferrand ?|D'anciens volcans|Des dunes de sable|Des icebergs|Des falaises de craie
g|Quel scientifique et philosophe est né à Clermont en 1623 ?|Blaise Pascal|René Descartes|Pierre de Fermat|Denis Papin
@Le Puy-en-Velay|45.04|3.89
g|Quelle légumineuse verte porte l'appellation du Puy ?|La lentille|Le pois cassé|La fève|Le haricot
@Vichy|46.13|3.43
g|Pour quel type d'eaux Vichy est-elle célèbre ?|Des eaux thermales|Des eaux salées marines|Des eaux de fonte|Des eaux souterraines glacées
@Dijon|47.32|5.02
p|Quelle sauce jaune qui pique vient de Dijon ?|🌭 La moutarde|🍅 Le ketchup|🍫 La sauce au chocolat
e|Quel condiment a rendu Dijon célèbre ?|La moutarde|Le poivre|Le sel|Le vinaigre
g|Quels puissants seigneurs avaient leur palais à Dijon ?|Les ducs de Bourgogne|Les comtes de Toulouse|Les ducs de Normandie|Les comtes de Champagne
@Beaune|47.02|4.84
g|Quel chancelier du duc de Bourgogne a fondé les Hospices de Beaune en 1443 ?|Nicolas Rolin|Jacques Cœur|Richelieu|Sully||Il les a fondés avec son épouse, Guigone de Salins, pour soigner les pauvres.
@Besançon|47.25|6.02
g|Quel ingénieur de Louis XIV a bâti la citadelle de Besançon ?|Vauban|Mansart|Le Nôtre|Louvois
e|Quels objets fabriquait-on beaucoup à Besançon ?|Des montres|Des parfums|Des bateaux|Des guitares
@Montbéliard|47.51|6.8
p|Quel animal est sur le logo de Peugeot ?|🦁 Un lion|🐘 Un éléphant|🐰 Un lapin
@Belfort|47.64|6.85
g|Quel sculpteur a réalisé le Lion de Belfort ?|Auguste Bartholdi|Auguste Rodin|François Rude|Jean-Baptiste Carpeaux||Il est aussi l'auteur de la statue de la Liberté.
@Colmar|48.08|7.36
e|Quel sculpteur de la statue de la Liberté est né à Colmar ?|Auguste Bartholdi|Auguste Rodin|Gustave Eiffel|Michel-Ange
@Strasbourg|48.58|7.75
p|Quel grand oiseau blanc fait son nid sur les toits d'Alsace ?|🪽 La cigogne|🦉 Le hibou|🦜 Le perroquet
e|Quel grand fleuve passe à Strasbourg et sépare la France de l'Allemagne ?|Le Rhin|Le Rhône|La Seine|Le Danube
g|Quelle institution européenne siège à Strasbourg ?|Le Parlement européen|La Banque centrale européenne|La Commission européenne|Europol
@Mulhouse|47.75|7.33
e|Que peut-on admirer dans le célèbre musée de la collection Schlumpf, à Mulhouse ?|Des voitures anciennes|Des avions de chasse|Des sous-marins|Des squelettes de dinosaures||C'est le Musée national de l'Automobile.
@Épinal|48.18|6.45
e|Qu'appelle-t-on des « images d'Épinal » ?|Des images colorées et populaires|Des photos de l'espace|Des radios médicales|Des cartes de métro
@Nancy|48.68|6.18
p|Quel petit gâteau rond vient de Nancy ?|🍪 Le macaron|🌭 Le hot-dog|🥕 La carotte
g|Quelle place de Nancy, aux grilles dorées, est classée à l'Unesco ?|La place Stanislas|La place Bellecour|La place Kléber|La place des Vosges
@Metz|49.12|6.17
g|Quelle grande institution culturelle parisienne a ouvert une antenne à Metz en 2010 ?|Le Centre Pompidou|Le Louvre|Le musée d'Orsay|Le musée Guimet
@Verdun|49.16|5.38
e|Pendant quelle guerre la bataille de Verdun a-t-elle eu lieu ?|La Première Guerre mondiale|La guerre de Cent Ans|La Seconde Guerre mondiale|Les guerres napoléoniennes
g|En quelle année s'est déroulée la bataille de Verdun ?|1916|1914|1918|1940
@Troyes|48.3|4.09
g|Quel chevalier est le héros du « Conte du Graal », de Chrétien de Troyes ?|Perceval|Lancelot|Yvain|Tristan
@Charleville-Mézières|49.77|4.72
g|Quel poète est né à Charleville en 1854 ?|Arthur Rimbaud|Paul Verlaine|Charles Baudelaire|Stéphane Mallarmé
p|Qui bouge grâce à des fils au théâtre ?|🎭 Une marionnette|🐟 Un poisson|🪨 Une pierre
@parc Astérix|49.13|2.57
p|Au parc Astérix, qui est l'ami d'Obélix ?|🐶 Idéfix|🐭 Mickey|🐱 Garfield
e|Que boit Astérix pour devenir très fort ?|De la potion magique|Du lait chaud|Du jus de carotte|De l'eau de mer
@Compiègne|49.42|2.83
g|Quel accord fut signé près de Compiègne le 11 novembre 1918 ?|L'armistice de la Première Guerre mondiale|Le traité de Versailles|Le traité de Rome|L'édit de Nantes`;
