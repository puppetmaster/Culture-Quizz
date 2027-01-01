# CultureQuizz, l'appli

Appli Android et iPhone fabriquée avec Capacitor à partir du jeu web du dossier parent.

- `../index.html`, `../questions.js`, `../voyage.js` : le jeu, commun au web et à l'appli.
- `src/native.js` : pont vers le téléphone (voix, micro, GPS, écran allumé, bouton retour).
- `src/voix.js`, `src/morceaux.js`, `voix/` : la voix enregistrée, voir [voix/README.md](voix/README.md).
- `build.js` : prépare `www/` (jeu, polices embarquées, pont).

## Android

Il faut Node 24, Java 21 et le SDK Android 37 (`ANDROID_HOME`).

    npm ci
    npm run android

Le fichier à installer est `android/app/build/outputs/apk/debug/app-debug.apk`.
Il est signé avec `android/app/test.keystore`, une clé de test.

Pour la version à distribuer, signée avec la vraie clé (gardée hors du dépôt) :

    cd android && CLE_APPLI=/chemin/cle.properties ./gradlew assembleRelease

À chaque version distribuée, augmenter `versionCode` dans `android/app/build.gradle`.

## iPhone

Il faut un Mac avec Xcode et un compte développeur Apple. Cette version n'a pas encore été compilée.

    npm ci
    npm run sync
    npx cap open ios
