// Banc test-117 (04/12) : à la déconnexion, le jeton de notification de CE téléphone est effacé (choix d'Elaid).
// Usage : PW=<chemin de playwright> node essais/push/banc-deconnexion.mjs [ancien-push.js]   (Playwright + Chrome)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright');
const PUSH = process.argv[2] || new URL('../../www/js/push.js', import.meta.url).pathname;

async function monde(page, o) {
  await page.evaluate((o) => {
    const S = window.S = { user: { id: 'u1' }, online: true, rows: { ...(o.rows || {}) }, dels: [], ups: [], unreg: 0, reg: 0, rep: [], delErr: o.delErr || null, n: o.cache ? 1 : 0, cache: o.cache || null, dead: [] };
    Object.defineProperty(navigator, 'onLine', { get: () => S.online, configurable: true });
    const L = {};
    window.MR_FCM = true;
    window.Capacitor = { isNativePlatform: () => true, Plugins: {
      MrSms: { takeSos: async () => ({}) },
      PushNotifications: {
        createChannel: async () => {}, addListener: (n, f) => { L[n] = f; },
        checkPermissions: async () => ({ receive: 'granted' }), requestPermissions: async () => ({ receive: 'granted' }),
        // comme Firebase : getToken rend le jeton en cache ; deleteToken (non attendu par le module) le tue ~2 s plus tard
        register: async () => { S.reg++; if (!S.cache) S.cache = 'tok-A' + (S.n++ ? S.n : ''); const v = S.cache; setTimeout(() => L.registration && L.registration({ value: v }), 0); },
        unregister: async () => { S.unreg++; const old = S.cache; setTimeout(() => { if (S.cache === old) { if (old) S.dead.push(old); S.cache = null; } }, 2000); },
      } } };
    window.mrUser = () => S.user;
    window.mrSosReport = (what) => S.rep.push(what);
    const q = () => { const f = {}; let op = 'select', row = null; const b = {
      select() { return b; }, eq(k, v) { f[k] = v; return b; }, maybeSingle() { return b; },
      upsert(r) { op = 'upsert'; row = r; return b; }, delete() { op = 'delete'; return b; },
      then(ok, ko) { return Promise.resolve().then(() => {
        if (op === 'upsert') { S.ups.push(row.token); S.rows[row.user_id] = row.token; return { error: null }; }
        if (op === 'delete') { S.dels.push({ ...f }); if (S.delErr) return { error: { message: S.delErr } }; if (S.rows[f.user_id] === f.token) delete S.rows[f.user_id]; return { error: null }; }
        return { data: S.rows[f.user_id] ? { token: S.rows[f.user_id] } : null, error: null };
      }).then(ok, ko); } }; return b; };
    window.mrSb = { from: () => q(), functions: { invoke: async () => ({ data: { ok: true } }) }, auth: { refreshSession: async () => {} } };
  }, o);
}
// NB : la 1re inscription appelle déjà unregister une fois (aucune ligne sur le serveur → jeton neuf, test-45) : unreg part de 1.
const etat = (p) => p.evaluate(() => ({ ...S, tok: localStorage.getItem('mr_fcm_tok'), fg: localStorage.getItem('mr_fcm_oublier') }));

const cas = [
  ['enregistrement : le jeton de ce téléphone est retenu', {}, async (p) => { await p.clock.runFor(4000); const s = await etat(p); return s.ups.join() === 'tok-A' && s.tok === 'tok-A'; }],
  ['déconnexion en ligne : ligne effacée (ce jeton seulement), Firebase oublie, rien en attente', {}, async (p) => {
    await p.clock.runFor(4000); const r = await p.evaluate(() => window.mrPushForget()); const s = await etat(p);
    return r.server && r.firebase && s.dels.length === 1 && s.dels[0].user_id === 'u1' && s.dels[0].token === 'tok-A' && !s.rows.u1 && s.unreg === 2 && s.tok === null && s.fg === null; }],
  ['pas de réinscription pendant la déconnexion (session encore ouverte 15 s)', {}, async (p) => {
    await p.clock.runFor(4000); await p.clock.runFor(15000); // juste avant le passage de 23,5 s
    const avant = (await etat(p)).ups.length;
    await p.evaluate(() => window.mrPushForget()); await p.clock.runFor(3000); let s = await etat(p);
    const ok1 = s.ups.length === avant && !s.rows.u1;
    await p.evaluate(() => { S.user = null; }); // fin de la déconnexion (signOut)
    await p.clock.runFor(50000); s = await etat(p); // la réinscription différée (60 s) ne doit rien remettre non plus
    return ok1 && s.ups.length === avant && !s.rows.u1; }],
  ['hors ligne : rien vers le serveur, Firebase redemandé quand le réseau revient (personne connecté)', {}, async (p) => {
    await p.clock.runFor(4000); await p.evaluate(() => { S.online = false; }); const r = await p.evaluate(() => window.mrPushForget());
    let s = await etat(p); const ok1 = !r.server && s.dels.length === 0 && s.fg === '1' && s.unreg === 2;
    await p.evaluate(() => { S.user = null; S.online = true; }); await p.clock.runFor(21000); s = await etat(p);
    return ok1 && s.unreg === 3 && s.fg === null; }],
  ['panne du serveur : signalée, Firebase redemandé plus tard', { delErr: 'panne' }, async (p) => {
    await p.clock.runFor(4000); const r = await p.evaluate(() => window.mrPushForget()); const s = await etat(p);
    return !r.server && s.fg === '1' && s.rep.includes('jeton-fcm-effacement-deconnexion'); }],
  ['la ligne porte le jeton d\'un autre téléphone du compte : elle est gardée', {}, async (p) => {
    await p.clock.runFor(4000); await p.evaluate(() => { S.rows.u1 = 'tok-AUTRE'; }); await p.evaluate(() => window.mrPushForget()); const s = await etat(p);
    return s.rows.u1 === 'tok-AUTRE' && s.dels.length === 1 && s.unreg === 2; }],
  ['compte supprimé ({local:true}) : aucun appel au serveur, Firebase oublie', {}, async (p) => {
    await p.clock.runFor(4000); const r = await p.evaluate(() => window.mrPushForget({ local: true })); const s = await etat(p);
    return r.server && s.dels.length === 0 && s.unreg === 2 && s.fg === null; }],
  ['reconnexion du même compte après 15 s : nouveau jeton enregistré', {}, async (p) => {
    await p.clock.runFor(4000); await p.evaluate(() => window.mrPushForget()); await p.evaluate(() => { S.user = null; });
    await p.clock.runFor(16000); await p.evaluate(() => { S.user = { id: 'u1' }; }); await p.clock.runFor(21000); const s = await etat(p);
    return s.rows.u1 && !s.dead.includes(s.rows.u1) && s.tok === s.rows.u1; }],
  ['jeton mort effacé du serveur : l\'ancien jeton en cache est remplacé par un jeton vivant (essai du 04/12)', { cache: 'tok-VIEUX' }, async (p) => {
    await p.clock.runFor(4000); let s = await etat(p); const premier = s.rows.u1;
    await p.clock.runFor(70000); s = await etat(p);
    return s.dead.includes(premier) && s.rows.u1 && !s.dead.includes(s.rows.u1); }],
];

const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
let okN = 0;
for (const [nom, o, chk] of cas) {
  const p = await b.newPage(); await p.clock.install();
  await p.route('http://banc.local/**', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><html><head></head><body></body></html>' }));
  await p.goto('http://banc.local/');
  await p.evaluate(() => localStorage.clear()).catch(() => {});
  await monde(p, o);
  let good = false, err = '';
  try { await p.addScriptTag({ content: readFileSync(PUSH, 'utf8') }); good = !!(await chk(p)); } catch (e) { err = String(e).slice(0, 120); }
  if (!good) err += ' ' + JSON.stringify(await etat(p).catch(() => ({}))).slice(0, 200);
  if (good) okN++;
  console.log((good ? 'OK     ' : 'ÉCHEC  ') + nom + (good ? '' : '  → ' + err));
  await p.close();
}
await b.close();
console.log(`${okN}/${cas.length} réussis`);
