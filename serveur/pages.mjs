/* Mise en ligne : fabrique dist/ avec une vraie page HTML par adresse (voir adresses.js), le plan du site et la page 404.
   Lancé tout seul par Cloudflare (wrangler.jsonc, « build »). Le contenu vient de contenu.js, rien à modifier ici pour ajouter un site. */
import { readFileSync as lis, writeFileSync as ecris, rmSync, mkdirSync, readdirSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as EN from './en.mjs';
import { TXT, MOTS, CODE } from './en-espace.mjs';
import { traduit } from './traduit.mjs';

const D = 'dist', SITE = 'https://mezusky.com', PAS = new Set([D, '.git', '.github', '.gitignore', '.assetsignore', 'wrangler.jsonc', 'README.md', 'node_modules', '.wrangler', 'serveur', 'test', 'sitemap.xml']);
rmSync(D, { recursive: true, force: true }); mkdirSync(D);
for (const f of readdirSync('.')) if (!PAS.has(f)) cpSync(f, `${D}/${f}`, { recursive: true });

const TOUT = '{U,MOI,BESOINS,TOP,RES,VID,GUIDES,PHARES,VOTE,TRADUITS,EXTENSION,TRAD_EN_LIGNE}';
const FR = new Function(lis('contenu.js', 'utf8') + ';return ' + TOUT)();
/* Le contenu anglais : la même liste, avec les textes et les adresses de en.mjs, sans les sites uniquement en français */
const version = (v) => (v === 'Rétro' ? 'Retro' : v), besEN = {};
const siteEN = (id, nom, v) => { const [u, t, f, k, i, b] = EN.SITES[id]; besEN[id] = b; return [nom, id, u, version(v), 'English', t, f, k, i]; };
const AN = { ...FR, BESOINS: besEN, TOP: EN.TOP, GUIDES: [], TRADUITS: [],
  U: FR.U.map((u) => ({ ...u, c: u.c.map((c) => { const s = c.s.filter((x) => EN.SITES[x[1]]).map((x) => siteEN(x[1], EN.NOMS[x[1]] || x[0], x[3])); for (const [id, [cat, nom, v]] of Object.entries(EN.PLUS)) if (cat === c.id) s.unshift(siteEN(id, nom, v)); return { ...c, n: EN.CATS[c.id][0], i: EN.CATS[c.id][1], s }; }).filter((c) => c.s.length) })),
  MOI: FR.MOI.map((m) => { const x = EN.MOI[m[1]]; return x ? [x[0], m[1], m[2], ...x.slice(1)] : m; }) };
const TXA = EN.TXA, ctEN = Object.entries(AN).map(([k, v]) => `const ${k}=${JSON.stringify(v)};`).join('\n') + `\nconst TXA=${JSON.stringify(TXA)};\n`;
const pubs = (t) => new Function(t + lis('adresses.js', 'utf8') + ';return PUB')(), PF = pubs(lis('contenu.js', 'utf8')), PE = pubs(ctEN);
const chemins = (P) => Object.fromEntries(Object.entries(P).map(([n, o]) => [n, o.p]));
/* Les sites qui n'existent que dans l'autre langue, pour garder les favoris en changeant de langue */
const hors = (de, ici, l, t) => { const a = new Set(ici.U.flatMap((u) => u.c.flatMap((c) => c.s.map((s) => s[1])))); return Object.fromEntries(de.U.flatMap((u) => u.c.flatMap((c) => c.s)).filter((s) => !a.has(s[1])).map((s) => [s[1], [s[0], s[1], s[2], `${l === 'FR' ? version(s[3]) : s[3]}, ${l}`, '', t]])); };
const plan = [];
const E = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const h8 = (t) => createHash('sha256').update(t).digest('hex').slice(0, 10), maj = (t) => t[0].toUpperCase() + t.slice(1);
function langue(L) {
const fr = L === 'fr', { U, MOI, BESOINS, VID } = fr ? FR : AN, PUB = fr ? PF : PE, X = fr ? PE : PF, M = EN.MOTS, RT = fr ? 'Rétro' : 'Retro', DP = fr ? ' : ' : ': ';
const GRAND = { 'DOFUS 3': ['dofus', 'DOFUS 3'], [RT]: ['dofus-retro', 'DOFUS ' + RT], Forever: ['wow', 'WoW Forever'], Retail: ['wow-retail', 'WoW Retail'] };
const VERS = { dofus: 'DOFUS 3', 'dofus-retro': RT, wow: 'Forever', 'wow-retail': 'Retail' };
const CATS = U.flatMap((u) => u.c), TOUS = CATS.flatMap((c) => c.s.map((s) => ({ s, c }))), un = (i) => TOUS.find((x) => x.s[1] === i) || { s: MOI.find((s) => s[1] === i) };

/* Le style et le code sortent de la page : chargés une fois, gardés par le navigateur, et des pages légères */
let H = lis('index.html', 'utf8'); if (!fr) for (const [x, y] of EN.PAGE) { if (!H.includes(x)) console.warn('Texte introuvable (page) :', x); H = H.replaceAll(x, y); } const css = [], js = [];
H = H.replace(/<style>([\s\S]*?)<\/style>\n?/g, (_, t) => (css.push(t), ''));
H = H.replace(/<script>([\s\S]*?)<\/script>/g, (_, t) => (js.push(t), js.length === 1 ? '@@JS@@' : ''));
let JS = js.map((t) => t.trim()).join('\n;\n'); if (!fr) for (const [x, y] of EN.DICO) { if (!JS.includes(x)) console.warn('Texte introuvable (code) :', x.slice(0, 90)); JS = JS.replaceAll(x, y); }
if (!fr) { const debut = '/* ---------- Mon espace : tout est gardé'; if (!JS.includes(debut)) throw new Error('Début de « Mon espace » introuvable'); for (const [x, y] of CODE) { if (!JS.includes(x)) console.warn('Texte introuvable (espace) :', x.slice(0, 90)); JS = JS.replaceAll(x, y); } const t = traduit(JS, TXT, MOTS); if (process.env.RESTE) ecris('/tmp/reste.json', JSON.stringify([...t.reste])); for (const k of Object.keys(TXT)) if (!t.vus.has(k)) console.warn('Traduction inutilisée :', k.slice(0, 90)); JS = t.JS.replace(debut, () => lis('serveur/en-direct.js', 'utf8').replace('@@MOTS@@', () => JSON.stringify(MOTS)).replace('@@V@@', h8(lis('objets/en.json'))) + debut); }
const CSS = css.join('\n'), fc = `app-${h8(CSS)}.css`, fj = `app-${fr ? '' : 'en-'}${h8(JS)}.js`;
mkdirSync(`${D}/app`, { recursive: true }); ecris(`${D}/app/${fc}`, CSS); ecris(`${D}/app/${fj}`, JS);
const cf = fr ? 'contenu.js' : 'contenu.en.js', af = fr ? 'adresses.js' : 'adresses.en.js'; if (!fr) ecris(`${D}/${cf}`, ctEN);
ecris(`${D}/${af}`, lis('adresses.js', 'utf8') + `\nconst AUTRE=${JSON.stringify({ l: fr ? 'en' : 'fr', p: chemins(X) })};\nconst HORS=${JSON.stringify(hors(fr ? AN : FR, fr ? FR : AN, fr ? 'EN' : 'FR', fr ? 'En anglais' : 'In French'))};\n`);
const cv = h8(lis(`${D}/${cf}`)), av = h8(lis(`${D}/${af}`));
const met = (a, b) => { if (typeof a === 'string' ? !H.includes(a) : !a.test(H)) throw new Error('Repère introuvable dans index.html : ' + a); H = H.replace(a, () => b); };
met('@@JS@@', `<script src="app/${fj}"></script>`); met('</head>', `<link rel="stylesheet" href="app/${fc}">\n</head>`);
met(/contenu\.js\?v=\d+/, `${cf}?v=${cv}`); met(/adresses\.js\?v=\d+/, `${af}?v=${av}`);
met(/<noscript>[\s\S]*?<\/noscript>/, '@@VUE@@'); met(/<title>[\s\S]*?<\/title>/, '<title>@@T@@</title>'); met(/<meta name="description" content="[^"]*">/, '<meta name="description" content="@@D@@">');
met(/(<meta property="og:title" content=")[^"]*/, '<meta property="og:title" content="@@T@@'); met(/(<meta property="og:description" content=")[^"]*/, '<meta property="og:description" content="@@D@@');
met(/(<meta property="og:url" content=")[^"]*/, '<meta property="og:url" content="@@U@@'); met(/<meta property="og:image" content="[^"]*"/, '<meta property="og:image" content="@@I@@"'); met('<meta property="og:type"', `<meta property="og:locale" content="${fr ? 'fr_FR' : 'en_US'}"><meta property="og:type"`); met(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="@@U@@">@@HL@@@@LD@@');

/* Le texte de chaque page, lisible sans JavaScript. Le site le remplace par la même chose, en plus joli */
const lien = (n, t) => `<a href="${PUB[n].p}">${E(t)}</a>`, dehors = (s) => (s[2] ? `<a href="${E(s[2])}" rel="noopener">${fr ? 'Aller sur ' : M.aller}${E(s[0])}</a>` : '');
const fiche = (s) => `<h3>${lien('site-' + s[1], s[0])}</h3><p>${E(BESOINS[s[1]] || s[5])}</p>`;
const compar = (n) => Object.entries(PUB).find(([, o]) => o.c && n(o));
const vue = {
  accueil: () => `<h1>${fr ? 'Les meilleurs sites de joueurs DOFUS et WoW' : M.h1}</h1><p>${E(PUB.accueil.d)}</p>` + Object.values(GRAND).map(([n, t]) => `<h2>${lien(n, t)}</h2><ul>${TOUS.filter(({ s }) => GRAND[s[3]][0] === n).map(({ s }) => `<li>${lien('site-' + s[1], s[0])}${DP}${E(s[5])}</li>`).join('')}</ul>`).join('') + `<p>${lien('mezusky', 'Mezusky')} ${lien('proposer', fr ? 'Proposer un site' : M.prop)}</p>`,
  version: (n) => { const v = VERS[n]; return `<h1>${E(fr ? `Tu cherches quoi sur ${GRAND[v][1]} ?` : M.cherche(GRAND[v][1]))}</h1><p>${E(PUB[n].d)}</p>` + CATS.filter((c) => c.s.some((s) => s[3] === v)).map((c) => { const x = compar((o) => o.c === c.id && o.v === v); return `<section><h2>${E(c.n)}</h2><p>${E(c.i)}${x ? ' ' + lien(x[0], x[1].h) : ''}</p>${c.s.filter((s) => s[3] === v).map(fiche).join('')}</section>`; }).join(''); },
  comparer: (n) => { const o = PUB[n], c = CATS.find((x) => x.id === o.c); return `<p>${lien(GRAND[o.v][0], fr ? 'Tous les sites ' + GRAND[o.v][1] : M.tous(GRAND[o.v][1]))}</p><h1>${E(o.h)}</h1><p>${E(o.i)}</p>` + c.s.filter((s) => s[3] === o.v).map((s) => `<article><h2>${lien('site-' + s[1], s[0])}</h2><p>${E(s[5])}. ${E(s[4])}.</p><ul>${s[6].map((f) => `<li>${E(f)}</li>`).join('')}</ul><h3>${fr ? 'Prends-le si…' : M.si}</h3><p>${E(maj(s[8]))}</p><h3>${fr ? 'Bon à savoir' : M.savoir}</h3><p>${E(s[7])}</p><p>${dehors(s)}</p></article>`).join(''); },
  site: (n) => { const { s, c } = un(PUB[n].s), l = c ? c.s.filter((x) => x[3] === s[3] && x !== s) : MOI.filter((x) => x !== s), x = c && compar((o) => o.c === c.id && o.v === s[3]); return `<p>${c ? lien(GRAND[s[3]][0], fr ? 'Tous les sites ' + GRAND[s[3]][1] : M.tous(GRAND[s[3]][1])) : lien('mezusky', 'Mezusky')}</p><h1>${E(s[0])}</h1><p>${E(s[5])}</p><p>${E(c ? GRAND[s[3]][1] : s[3])}, ${E(s[4])}</p><p>${dehors(s)}</p><h2>${fr ? 'Ce que tu y trouves' : M.trouve}</h2><ul>${s[6].map((f) => `<li>${E(f)}</li>`).join('')}</ul><h2>${fr ? 'Prends-le si…' : M.si}</h2><p>${E(maj(s[8]))}</p><h2>${fr ? 'Bon à savoir' : M.savoir}</h2><p>${E(s[7])}</p>${l.length ? `<h2>${c ? (fr ? 'Les autres sites pour le même besoin' : M.autres) : fr ? 'Mes autres créations' : M.moi}</h2><ul>${l.map((y) => `<li>${lien('site-' + y[1], y[0])}${DP}${E(maj(c ? y[8] : y[5]))}</li>`).join('')}</ul>` : ''}${x ? `<p>${lien(x[0], x[1].h)}</p>` : ''}`; },
  mezusky: () => `<h1>Mezusky</h1><p>${E(PUB.mezusky.d)}</p><ul>${MOI.map((s) => `<li>${lien('site-' + s[1], s[0])}${DP}${E(s[5])}</li>`).join('')}</ul><h2>${fr ? 'Mes vidéos' : M.videos}</h2><ul>${VID.map((v) => `<li><a href="https://www.youtube.com/watch?v=${v[1]}">${E(v[0])}</a></li>`).join('')}</ul>`,
  proposer: () => `<h1>${fr ? 'Proposer un site' : M.prop}</h1><p>${E(PUB.proposer.d)}</p>`,
};
const ld = (o) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o }).replace(/</g, '\\u003c')}</script>`;
const fil = (...L) => ld({ '@type': 'BreadcrumbList', itemListElement: L.map(([n, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: SITE + PUB[n].p })) });

for (const [n, o] of Object.entries(PUB)) {
  const x = o.s && un(o.s), g = GRAND[o.v];
  const hl = X[n] && X[n].k === X[n].p && o.k === o.p, HL = hl ? [['fr', PF[n].p], ['en', PE[n].p], ['x-default', PE[n].p]].map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE + p}">`).join('') : '';
  const v = n === 'accueil' ? vue.accueil() : VERS[n] ? vue.version(n) : o.c ? vue.comparer(n) : o.s ? vue.site(n) : vue[n]();
  const FA = n === 'accueil' ? '' : o.c ? fil(['accueil', 'Mezusky'], [g[0], g[1]], [n, o.h]) : x?.c ? fil(['accueil', 'Mezusky'], [g[0], g[1]], [n, x.s[0]]) : x ? fil(['accueil', 'Mezusky'], ['mezusky', fr ? 'Mes créations' : M.creations], [n, x.s[0]]) : fil(['accueil', 'Mezusky'], [n, o.t.split(DP)[0]]);
  const F = { T: E(o.t), D: E(o.d), U: SITE + o.k, I: x ? `${SITE}/img/${o.s}.webp` : `${SITE}/img/partage-${L}.jpg?v=4`, LD: FA, HL, VUE: `<div class="w">${v}</div>` };
  let p = H.replace(/@@([A-Z]+)@@/g, (_, k) => F[k]);
  if (n !== 'accueil' || !fr) p = p.replace(/<script type="application\/ld\+json">\{"@context": "https:\/\/schema\.org", "@type": "WebSite"[\s\S]*?<\/script>/, '');
  if (o.p !== '/') mkdirSync(D + o.p, { recursive: true });
  ecris(`${D}${o.p}index.html`, p); if (o.k === o.p) plan.push(SITE + o.p);
}
return Math.round(H.length / 1024);
}
const ko = langue('fr'); langue('en');
plan.push(SITE + '/passe-mondes/');
ecris(`${D}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${plan.map((u) => `<url><loc>${u}</loc></url>`).join('')}</urlset>\n`);
ecris(`${D}/404.html`, `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page introuvable | Mezusky</title><link rel="icon" href="/favicon.ico"><style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:start;gap:8px;padding:24px;background:#0e1016;color:#f1f2f6;font:18px/1.5 system-ui,sans-serif}h1{font-size:30px;font-weight:400;margin:0}p{margin:0;color:#b4bbca}nav{display:flex;flex-wrap:wrap;gap:10px 26px;margin-top:14px}a{color:#fff;padding:8px 0}</style></head><body><h1>Cette page n'existe pas</h1><p>Le lien est peut-être ancien. Tu cherchais un site pour :</p><nav><a href="/dofus/">DOFUS 3</a><a href="/dofus-retro/">DOFUS Rétro</a><a href="/wow-forever/">WoW Forever</a><a href="/wow-retail/">WoW Retail</a><a href="/">Accueil</a><a href="/en/" lang="en">English version</a></nav></body></html>`);
console.log(`${plan.length} adresses, page type : ${ko} Ko`);
