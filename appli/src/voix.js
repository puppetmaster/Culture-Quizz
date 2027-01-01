// Voix enregistrée : les phrases du jeu sont rangées dans des paquets (voix/*.bin), avec un index (voix/index.json).
import { decoupe, norm, sansAccent, silence } from './morceaux.js';

export function voixEnregistree() {
  let index = null, ctx = null, tour = 0, sources = [];
  const variantes = new Map(), paquets = new Map();
  const pret = fetch('voix/index.json').then(r => r.ok ? r.json() : null).then(j => {
    if (!j) return;
    index = new Map(Object.entries(j));
    for (const k of index.keys()) if (!k.includes(' ')) { const s = sansAccent(k); if (!variantes.has(s)) variantes.set(s, k); }
    window.dispatchEvent(new Event('voix'));
  }).catch(() => {});
  const paquet = n => {
    let p = paquets.get(n);
    if (p) paquets.delete(n);
    else { p = fetch(`voix/${n}.bin`).then(r => { if (!r.ok) throw Error('paquet absent'); return r.arrayBuffer(); }); p.catch(() => paquets.delete(n)); }
    paquets.set(n, p);
    if (paquets.size > 14) paquets.delete(paquets.keys().next().value);
    return p;
  };
  const son = async cle => { const [n, debut, taille] = index.get(cle); return ctx.decodeAudioData((await paquet(n)).slice(debut, debut + taille)); };
  const delai = (p, ms) => Promise.race([p, new Promise((_, non) => setTimeout(() => non(Error('trop long')), ms))]);
  const stop = () => { tour++; for (const s of sources) try { s.stop(); } catch { /* déjà fini */ } sources = []; };
  return {
    get pret() { return !!index; },
    attente: pret,
    stop,
    // Lit un texte ; tel(t) lit un bout avec la voix du téléphone. Rend false si rien n'a pu être lu
    async dire(texte, noms, tel) {
      stop();
      const moi = tour, l = index ? decoupe(texte, k => index.has(k), noms, n => variantes.get(sansAccent(norm(n)))) : [];
      if (!l.some(m => m.cle)) return false;
      try {
        ctx ??= new AudioContext();
        if (ctx.state !== 'running') await delai(ctx.resume(), 1500);
        const sons = l.map(m => m.cle ? son(m.cle) : null);
        sons.forEach(s => s?.catch(() => {}));
        for (let i = 0; i < l.length;) {
          if (moi !== tour) return true;
          if (l[i].dit) { await tel(l[i].dit); i++; continue; }
          // Les morceaux qui se suivent sont programmés d'un coup, sans trou
          let fin = 0, der = null, t = 0;
          for (; i < l.length && l[i].cle; i++) {
            const b = await delai(sons[i], 6000);
            if (moi !== tour) return true;
            t = Math.max(fin, ctx.currentTime + .02);
            der = ctx.createBufferSource(); der.buffer = b; der.connect(ctx.destination); der.start(t); sources.push(der);
            fin = t + b.duration + silence(l[i].sep);
          }
          const reste = (fin - ctx.currentTime) * 1000;
          await delai(new Promise(ok => { der.onended = ok; }), reste + 4000);
          if (moi === tour && i < l.length) await new Promise(ok => setTimeout(ok, 60));
        }
        if (moi === tour) sources = [];
        return true;
      } catch { if (moi !== tour) return true; stop(); return false; }
    },
  };
}
