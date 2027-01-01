// Pont entre le jeu (écrit pour le web) et le téléphone.
// Il fournit au jeu les mêmes interfaces que le navigateur (speechSynthesis, SpeechRecognition, wakeLock),
// branchées sur les services du téléphone, plus le GPS et le bouton retour dans window.NATIVE.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Geolocation } from '@capacitor/geolocation';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { SpeechRecognition as Ears } from '@capacitor-community/speech-recognition';
import { TextToSpeech as Voice } from '@capacitor-community/text-to-speech';
import { voixEnregistree } from './voix.js';

if (Capacitor.isNativePlatform()) {
  const ios = Capacitor.getPlatform() === 'ios';
  const quiet = p => Promise.resolve(p).catch(() => {});
  const give = (name, value) => Object.defineProperty(window, name, { value, configurable: true, writable: true });

  // --- Voix
  let turn = 0;
  // Toutes les voix françaises installées, avec leur numéro pour le moteur vocal ; la première est celle des réglages
  const voices = [{ name: 'Téléphone', lang: 'fr-FR', voiceURI: 'telephone', tel: true, n: -1 }];
  (async () => {
    for (let k = 0; k < 8; k++) {
      try {
        const all = (await Voice.getSupportedVoices()).voices;
        if (all?.length) {
          all.forEach((v, n) => { if (/^fr/i.test(v.lang) && !/-language$/i.test(v.voiceURI)) voices.push({ name: v.name, lang: v.lang, voiceURI: v.voiceURI, localService: v.localService, n }); });
          window.dispatchEvent(new Event('voix'));
          return;
        }
      } catch { /* moteur pas encore prêt */ }
      await new Promise(r => setTimeout(r, 700));
    }
  })();
  give('SpeechSynthesisUtterance', function (text) { this.text = text; this.rate = 1; });
  give('speechSynthesis', {
    getVoices: () => [...voices],
    cancel() { turn++; quiet(Voice.stop()); },
    async speak(u) {
      const mine = ++turn;
      u.onstart?.();
      // Au tout premier lancement, le moteur vocal d'Android peut ne pas être prêt : on réessaie
      for (let n = 0; ; n++) {
        try {
          await Voice.speak({ text: u.text, lang: u.voice?.lang || 'fr-FR', rate: u.rate, voice: u.voice?.n ?? -1, category: 'playback' });
          if (mine === turn) u.onend?.();
          return;
        } catch (e) {
          if (mine !== turn) return;
          if (n === 3 || u.voice?.n >= 0) return u.onerror?.({ error: 'synthesis-failed' });
          await new Promise(r => setTimeout(r, 500));
          if (mine !== turn) return;
        }
      }
    },
  });

  // --- Micro
  const allowed = async () => {
    try {
      if (!(await Ears.available()).available) return false;
      if ((await Ears.checkPermissions()).speechRecognition === 'granted') return true;
      return (await Ears.requestPermissions()).speechRecognition === 'granted';
    } catch { return false; }
  };
  // Une seule écoute à la fois : les événements d'iOS sont communs à toutes
  let current = null;
  if (ios) quiet(Ears.addListener('partialResults', e => current?.partial(e.matches)));
  if (ios) quiet(Ears.addListener('listeningState', e => { if (e.status === 'stopped') current?.stopped(); }));
  class Recognition {
    done = false; said = null; timer = 0;
    async start() {
      if (!(await allowed())) return this.finish('not-allowed');
      if (this.done) return;
      current?.finish(); current = this;
      this.onstart?.();
      try {
        // iOS n'arrête pas l'écoute au silence : on suit les résultats partiels et on conclut après une pause
        const r = await Ears.start({ language: 'fr-FR', maxResults: 5, partialResults: ios, popup: false });
        if (!ios) { this.result(r?.matches); this.finish(); }
      } catch (e) { this.finish(why(e?.message)); }
    }
    partial(m) { if (this.done || !m?.length) return; this.said = m; clearTimeout(this.timer); this.timer = setTimeout(() => this.stopped(), 1300); }
    stopped() { if (this.done) return; const m = this.said; this.result(m); quiet(Ears.stop()); this.finish(m ? null : 'no-speech'); }
    result(m) { if (!this.done && m?.length) this.onresult?.({ resultIndex: 0, results: [m.map(transcript => ({ transcript }))] }); }
    finish(error) { if (this.done) return; this.done = true; clearTimeout(this.timer); if (current === this) current = null; if (error) this.onerror?.({ error }); this.onend?.(); }
    abort() { if (this.done) return; const live = current === this; this.finish(); if (live) quiet(Ears.stop()); }
  }
  const why = (m = '') => /permission|denied/i.test(m) ? 'not-allowed' : /network|server/i.test(m) ? 'network' : /no match|no speech/i.test(m) ? 'no-speech' : 'aborted';
  give('SpeechRecognition', Recognition);
  give('webkitSpeechRecognition', undefined);

  // --- Écran allumé pendant le mode voiture
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { async request() { await KeepAwake.keepAwake(); return { release: () => quiet(KeepAwake.allowSleep()) }; } } });

  // --- GPS et bouton retour
  let watch = null;
  const stopGps = async () => { const id = watch; watch = null; if (id) await quiet(Geolocation.clearWatch({ id })); };
  window.NATIVE = {
    ios,
    enreg: voixEnregistree(),
    mic: allowed,
    // Appelle moved({la, lo}) à chaque déplacement ; renvoie la première position ou lève 'refus' / 'indisponible'
    async gps(moved) {
      await stopGps();
      let p;
      try { p = await Geolocation.requestPermissions({ permissions: ['location', 'coarseLocation'] }); } catch { throw Error('indisponible'); }
      if (p.location !== 'granted' && p.coarseLocation !== 'granted') throw Error('refus');
      const at = x => ({ la: x.coords.latitude, lo: x.coords.longitude });
      let first;
      try { first = at(await Geolocation.getCurrentPosition({ enableHighAccuracy: false, timeout: 15000, maximumAge: 120000 })); } catch { throw Error('indisponible'); }
      watch = await quiet(Geolocation.watchPosition({ enableHighAccuracy: false, timeout: 30000, maximumAge: 30000 }, x => { if (x) moved(at(x)); }));
      return first;
    },
    stopGps,
    quit: () => App.exitApp(),
  };
  quiet(App.addListener('backButton', () => window.dispatchEvent(new Event('retour'))));
}
