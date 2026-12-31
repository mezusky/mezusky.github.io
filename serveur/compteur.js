/* Compteur de clics du hub : un total par jour et par site. Jamais qui a cliqué.
   POST /api/clic   : le corps contient le nom court du site (celui de son image)
   GET  /api/clics  : les totaux, seulement avec la clé admin de Passe-Mondes */
import { DurableObject } from 'cloudflare:workers';

const MAX_HEURE = 60;      // clics comptés par connexion et par heure
const MAX_JOUR = 20000;    // écritures par jour, pour rester dans l'offre gratuite
const jour = (t = Date.now()) => new Date(t).toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });

export class Compteur extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS clics (j TEXT, s TEXT, n INTEGER NOT NULL, PRIMARY KEY (j, s)) WITHOUT ROWID');
    this.vus = new Map(); this.h = 0; this.j = ''; this.n = 0; // en mémoire seulement, rien n'est écrit
  }
  ajoute(s, ip) {
    const h = Math.floor(Date.now() / 36e5), j = jour();
    if (h !== this.h) { this.h = h; this.vus.clear(); }
    if (j !== this.j) { this.j = j; this.n = this.sql.exec('SELECT COALESCE(SUM(n),0) t FROM clics WHERE j=?', j).one().t; }
    const v = (this.vus.get(ip) || 0) + 1; this.vus.set(ip, v);
    if (v > MAX_HEURE || this.n >= MAX_JOUR) return false;
    this.n++;
    this.sql.exec('INSERT INTO clics VALUES (?,?,1) ON CONFLICT (j, s) DO UPDATE SET n = n + 1', j, s);
    return true;
  }
  lit() { return { auj: jour(), l: this.sql.exec('SELECT j, s, n FROM clics ORDER BY j').toArray().map((r) => [r.j, r.s, r.n]) }; }
}

const rep = (o, status = 200) => new Response(o === null ? null : JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const cpt = (env) => env.COMPTEUR.get(env.COMPTEUR.idFromName('hub'));
let NOMS = null;
async function noms(env) { // les seuls noms acceptés : les sites présents dans contenu.js
  if (NOMS) return NOMS;
  const lire = async (f) => (await env.ASSETS.fetch('https://hub.local/' + f)).text(), t = (await lire('contenu.js')) + (await lire('contenu.en.js')).replace(/"/g, "'");
  return NOMS = new Set([...t.matchAll(/'([a-z0-9-]{1,30})',(?:'https:|EXTENSION)/g)].map((m) => m[1].replace(/-[fr]$/, '')).concat('yt', 'tw'));
}

export default {
  async fetch(q, env) {
    const u = new URL(q.url);
    if (u.pathname === '/api/clic' && q.method === 'POST') {
      const o = q.headers.get('Origin') || '';
      if (o !== u.origin || /bot|crawl|spider|headless/i.test(q.headers.get('User-Agent') || '')) return rep(null, 204);
      if (+(q.headers.get('Content-Length') || 0) > 40) return rep(null, 204);
      const s = (await q.text()).slice(0, 40);
      if ((await noms(env)).has(s)) await cpt(env).ajoute(s, q.headers.get('CF-Connecting-IP') || '');
      return rep(null, 204);
    }
    if (u.pathname === '/api/clics' && q.method === 'GET') {
      const k = q.headers.get('X-Admin-Key');
      if (!k) return rep({ error: 'Il faut ta clé admin.' }, 403);
      let r; try { r = await env.JEU.fetch('https://jeu.local/api/admin/names', { headers: { 'X-Admin-Key': k } }); } catch { return rep({ error: 'Le serveur du jeu ne répond pas. Réessaie dans un instant.' }, 502); }
      if (!r.ok) return rep({ error: r.status === 403 || r.status === 401 ? 'Cette clé n\'est pas la bonne.' : 'Le serveur du jeu ne répond pas. Réessaie dans un instant.' }, r.status === 401 ? 403 : r.status);
      return rep(await cpt(env).lit());
    }
    return u.pathname.startsWith('/api/') ? rep({ error: 'Introuvable.' }, 404) : env.ASSETS.fetch(q);
  },
};
