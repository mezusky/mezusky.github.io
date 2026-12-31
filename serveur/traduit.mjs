/* Traduit les textes du code à la mise en ligne, sans jamais toucher aux clés, aux classes ni aux noms de données. */
import { parse } from './acorn.mjs';
const LISIBLE = /^(aria-label|title|placeholder|alt)$/, ech = (t, q) => (q === '`' ? t.replace(/[\\`]|\$\{/g, '\\$&') : t.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replaceAll(q, '\\' + q));
export function traduit(JS, TXT, MOTS) {
  const A = parse(JS, { ecmaVersion: 'latest' }), R = [], vus = new Set(), reste = new Map();
  const un = (t, html) => { const k = t.trim(); if (!k) return t; const v = Object.hasOwn(TXT, k) ? TXT[k] : html && Object.hasOwn(MOTS, k) ? MOTS[k] : null; if (v === null) { if (/[A-Za-zÀ-ü]{2}/.test(k)) reste.set(k, html ? 'html' : 'mot'); return t; } vus.add(k); return t.replace(k, () => v); };
  /* e : où on en est, dans le texte, dans une balise, ou dans un attribut (et lequel) */
  const html = (s, e) => { let o = '', i = 0; while (i < s.length) {
    if (e.a != null) { let j = s.indexOf('"', i); if (j < 0) j = s.length; const p = s.slice(i, j); o += LISIBLE.test(e.a) ? un(p, 1) : p; if (j < s.length) { o += '"'; e.a = null; } i = j + 1; }
    else if (e.b) { const m = /([\w-]+)="|>/g; m.lastIndex = i; const x = m.exec(s); if (!x) { o += s.slice(i); break; } o += s.slice(i, m.lastIndex); i = m.lastIndex; if (x[1]) e.a = x[1]; else e.b = 0; }
    else { let j = s.slice(i).search(/<[a-z/$!]|<$/i); j = j < 0 ? s.length : i + j; o += un(s.slice(i, j), 1); if (j < s.length) { o += '<'; e.b = 1; } i = j + 1; } } return o; };
  (function v(n, cle) {
    if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach((x) => v(x));
    if (n.type === 'TemplateLiteral') { const T = n.quasis.map((q) => q.value.cooked), h = /<[a-z/]/i.test(T.join('')), e = { b: 0, a: null };
      /* un morceau qui commence au milieu d'une balise */
      if (h) { const p = T[0].search(/[<>]/); if (p >= 0 && T[0][p] === '>' && /=/.test(T[0].slice(0, p))) e.b = 1; }
      n.quasis.forEach((q, i) => { const t = T[i], r = h ? html(t, e) : un(t, 1); if (r !== t) R.push([q.start, q.end, ech(r, '`')]); }); return n.expressions.forEach((x) => v(x)); }
    if (n.type === 'Literal' && typeof n.value === 'string') { const s = n.value, r = /<[a-z/]/i.test(s) ? html(s, { b: 0, a: null }) : un(s, 0), q = JS[n.start]; if (r !== s) R.push([n.start, n.end, q + ech(r, q) + q]); return; }
    for (const k in n) if (k !== 'type' && !(k === 'key' && !n.computed)) v(n[k]);
  })(A);
  R.sort((a, b) => b[0] - a[0]); for (const [a, b, t] of R) JS = JS.slice(0, a) + t + JS.slice(b);
  parse(JS, { ecmaVersion: 'latest' }); return { JS, reste, vus };
}
