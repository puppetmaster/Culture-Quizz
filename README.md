# CultureQuizz

Quiz familial en français où enfants, ados et adultes s'affrontent à armes égales.

Site et téléchargement : <https://puppetmaster.github.io/Culture-Quizz/>

- Français, anglais, espagnol, portugais, allemand et norvégien, une langue par personne si on veut : chacun lit ses questions dans sa langue, les autres suivent la traduction. Les textes sont dans `langues/`. Les modes voiture et voyage restent en français
- 1 038 questions, dont 449 difficiles, avec une bibliothèque pour en chercher, en ajouter ou en masquer
- Quinze thèmes, au choix ou tirés au hasard : animaux, sciences, musique, films, jeux, sport, cuisine…
- Sentier ou paroi, cinq jokers, 56 défis et des surprises entre les manches (désactivables)
- Mode voiture : tout se joue à la voix, sans défi ni écran pour la personne qui conduit
- Voix naturelle enregistrée dans l'appli, sans réseau
- Mode voyage : questions sur les lieux les plus proches (France métropolitaine)

## Contenu

- `index.html` : le jeu, sans étape de construction. Ouvrir le fichier dans un navigateur suffit.
- `questions.js` : les questions
- `voyage.js` : départements, villes et lieux du mode voyage
- `appli/` : l'appli Android et iPhone, voir [appli/README.md](appli/README.md)

## Données

- Départements et communes : Etalab
- Coordonnées de lieux : GeoNames, licence CC BY 4.0
- Voix enregistrée : modèle Kokoro-82M (licence Apache 2.0), voix issue du corpus SIWIS (CC BY 4.0)
