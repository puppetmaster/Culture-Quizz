// Découpe un texte en morceaux déjà enregistrés. Ce qui manque est laissé à la voix du téléphone.
export const norm = t => t.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}%°€×+−]+/gu, ' ').trim();
export const sansAccent = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const LONG = 45, FIN = /[.!?…:]/;

// existe(clé) : le morceau est-il enregistré ? noms : prénoms des joueurs. variante(nom) : la clé d'un prénom écrit sans ses accents
export function decoupe(texte, existe, noms = [], variante = () => null) {
  const mots = [], seps = [];
  // « 1 : Le lion. » se dit « Numéro un, le lion. »
  for (const m of texte.replace(/(^|[.…!?] +)([1-4]) : /g, '$1numéro $2, ').matchAll(/([\p{L}\p{N}%°€×+−]+)([^\p{L}\p{N}%°€×+−]*)/gu)) { mots.push(m[1]); seps.push(m[2]); }
  const n = mots.length, cles = mots.map(norm), libre = Array(n).fill(false);
  for (const nom of noms) {
    const l = norm(nom).split(' '), v = l[0] && !existe(l.join(' ')) && variante(l.join(' '));
    for (let i = 0; l[0] && i + l.length <= n; i++) if (l.every((w, k) => cles[i + k] === w)) l.forEach((_, k) => { libre[i + k] = true; if (v) cles[i + k] = v.split(' ')[k] ?? ''; });
  }
  const phrase = []; let p = 0;
  for (let i = 0; i < n; i++) { phrase.push(p); if (FIN.test(seps[i])) p++; }
  const interdit = new Set();
  for (;;) {
    // Le moins de morceaux possible ; un mot non enregistré coûte cher
    const cout = Array(n + 1).fill(Infinity), suite = Array(n);
    cout[n] = 0;
    for (let i = n - 1; i >= 0; i--) {
      cout[i] = 5 + cout[i + 1]; suite[i] = 0;
      for (let j = i, c = ''; j < n && j < i + LONG && !interdit.has(phrase[j]); j++) {
        c += (j > i ? ' ' : '') + cles[j];
        if (1 + cout[j + 1] < cout[i] && existe(c)) { cout[i] = 1 + cout[j + 1]; suite[i] = [j, c]; }
      }
    }
    const out = []; let encore = false;
    for (let i = 0; i < n;) {
      const s = suite[i];
      if (s) { out.push({ cle: s[1], sep: seps[s[0]] }); i = s[0] + 1; continue; }
      // Une phrase en partie inconnue est lue en entier par le téléphone, sauf si seul un prénom manque
      if (!libre[i] && !interdit.has(phrase[i])) { interdit.add(phrase[i]); encore = true; }
      const d = out.at(-1), t = mots[i] + seps[i];
      if (d?.dit) { d.dit += t; d.sep = seps[i]; } else out.push({ dit: t, sep: seps[i] });
      i++;
    }
    if (!encore) return out;
  }
}
export const silence = s => /…/.test(s) ? .45 : FIN.test(s) ? .28 : /,/.test(s) ? .12 : .03;
