// Banc test-115 : décocher « Partager mes trajets » efface les trajets du serveur ; échec réseau → repris plus tard.
// Usage : node essais/trajets/banc.mjs   (le code est extrait tel quel de www/index.html)
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const h = readFileSync(new URL('../../www/index.html', import.meta.url), 'utf8');
const src = h.slice(h.indexOf('let upBusy=false;'), h.indexOf('async function loadMem('));
function setup({ fail = 0, user = true, uid = 'u1', onUp = null } = {}) {
  const calls = [];
  let left = fail;
  const tbl = {
    delete() {
      const f = [];
      const q = { eq(k, v) { f.push(k + '=' + v); return q; },
        then(res, rej) { calls.push('delete' + (f.includes('shared=false') ? ':non-partages' : '')); const r = left > 0 ? (left--, { error: { message: 'réseau' } }) : { error: null }; return Promise.resolve(r).then(res, rej); } };
      return q;
    },
    upsert: async (o) => { calls.push('upsert:' + o.local_id); if (onUp) onUp(); return { error: null }; },
  };
  const ctx = { S: { rideShare: false, rides: [{ id: 1, a: [1, 2], b: [3, 4], km: 5, up: 1 }, { id: 2, a: [1, 2], b: [3, 4], km: 6, up: 1 }] },
    save() {}, render() {}, loadMem() {}, mkey: '', console: { error() {} }, Date, String,
    sb: () => ({ from: () => tbl }), usr: () => (user ? { id: uid } : null), window: {}, setTimeout: (f) => { ctx.later = f; return 0; } };
  vm.createContext(ctx);
  vm.runInContext(src.replace('async function loadMem', '') + ';this.up=up;this.setShare=setShare;', ctx);
  return { ctx, calls };
}
let ok = 0, ko = 0;
const t = async (n, f) => { try { await f(); ok++; console.log('✔', n); } catch (e) { ko++; console.log('✘', n, '—', e.message); } };
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m} : ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`); };
await t('décocher efface tout sur le serveur', async () => {
  const s = setup(); s.ctx.S.rideShare = true; await s.ctx.setShare(false);
  eq(s.calls, ['delete'], 'appels'); eq(s.ctx.S.rideShareDel, 0, 'plus rien en attente'); eq(s.ctx.S.rides.map(r => r.up), [undefined, undefined], 'marques up retirées');
});
await t('échec réseau : effacement gardé en attente puis repris', async () => {
  const s = setup({ fail: 1 }); await s.ctx.setShare(false);
  eq(!!s.ctx.S.rideShareDel, true, 'en attente'); await s.ctx.up(); eq(s.calls, ['delete', 'delete'], 'repris'); eq(s.ctx.S.rideShareDel, 0, 'fini');
});
await t('sans compte : rien, reste en attente', async () => {
  const s = setup({ user: false }); await s.ctx.setShare(false); eq(s.calls, [], 'appels'); eq(!!s.ctx.S.rideShareDel, true, 'en attente');
});
await t('recocher renvoie tous les trajets', async () => {
  const s = setup(); await s.ctx.setShare(true); eq(s.calls, ['upsert:1', 'upsert:2'], 'appels'); eq(s.ctx.S.rideShareDel, 0, 'rien à effacer');
});
await t('partage décoché sans effacement en attente : aucun appel', async () => {
  const s = setup(); await s.ctx.up(); eq(s.calls, [], 'appels');
});
await t('nettoyage après mise à jour : seulement les trajets non partagés', async () => {
  const s = setup(); s.ctx.later(); await new Promise(r => setTimeout(r, 5)); eq(s.calls, ['delete:non-partages'], 'appels'); eq(s.ctx.S.rides.map(r => r.up), [1, 1], 'marques up gardées');
  const s2 = setup(); s2.ctx.S.rideDel115 = 1; s2.ctx.later(); await new Promise(r => setTimeout(r, 5)); eq(s2.calls, [], 'une seule fois');
});
await t('effacement demandé par un autre compte : pas touché', async () => {
  const s = setup({ uid: 'u2' }); s.ctx.S.rideShareDel = { u: 'u1' }; await s.ctx.up(); eq(s.calls, [], 'appels'); eq(s.ctx.S.rideShareDel, 0, 'abandonné');
});
await t('décoché pendant un envoi : envoi arrêté puis effacement immédiat', async () => {
  let s; s = setup({ onUp: () => { s.ctx.S.rideShare = false; s.ctx.S.rideShareDel = { u: 'u1' }; } });
  s.ctx.S.rides.forEach(r => { delete r.up; }); s.ctx.S.rideShare = true; await s.ctx.up();
  eq(s.calls, ['upsert:1'], 'un seul envoi'); s.ctx.later(); await new Promise(r => setTimeout(r, 5)); eq(s.calls, ['upsert:1', 'delete'], 'effacé tout de suite');
});
console.log(`\n${ok}/${ok + ko}`); process.exit(ko ? 1 : 0);
