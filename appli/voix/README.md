# La voix enregistrée

`index.json` donne, pour chaque phrase du jeu, le paquet (`N.bin`), le début et la taille de son enregistrement (Opus).
L'appli assemble ces morceaux. Un prénom rare ou une question ajoutée par la famille est lu par la voix du téléphone.

Voix : modèle Kokoro-82M (Apache 2.0), voix `ff_siwis` d'après le corpus SIWIS (CC BY 4.0).

## Après avoir changé des questions

Depuis un dossier de travail, avec Python et Node (Playwright) :

    pip install sherpa-onnx soundfile onnxruntime espeakng-loader phonemizer-fork num2words faker
    # modèles à décompresser dans dl/ : kokoro-multi-lang-v1_0 et sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8
    # (publications « tts-models » et « asr-models » de k2-fsa/sherpa-onnx)
    node outils/extraire.cjs       # textes du jeu -> jeu.json
    python outils/textes.py        # liste à enregistrer -> textes.json
    python outils/enregistrer.py 0 1   # -> clips/ (seulement ce qui manque)
    python outils/emballe.py ..../appli/voix

Sans cette étape, les phrases nouvelles sont simplement lues par la voix du téléphone.

Un mot mal prononcé ? Ajouter sa graphie « comme ça se dit » dans `outils/prononce.py`, effacer ses fichiers de `clips/` et recommencer.
