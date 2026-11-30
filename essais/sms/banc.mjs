// Banc d'essai de smsSendAll (test-114) : envoi du SMS d'alerte aux 2 contacts de la fiche.
// Usage : node essais/sms/banc.mjs [www/index.html]
// La fonction est extraite telle quelle de index.html et exécutée avec un faux plugin SMS (P.send).
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const file = process.argv[2] || new URL('../../www/index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
const a = html.indexOf('const SMS_RETRY=');
const b = html.indexOf('\n let simu=false;', a) > 0 ? html.indexOf('\n let simu=false;', a) : html.indexOf('\nlet simu=false;', a);
if (a < 0 || b < 0) { console.error('smsSendAll introuvable dans', String(file)); process.exit(2); }
const src = html.slice(a, b);

const z = { ok: 'OK {n}', ko: 'KO {n}', sim: 'SIM {s}' };
function setup(plan, opts = {}) {
  // plan[numéro] = liste de résultats par essai : 'ok' ou un code d'erreur
  const log = [], calls = [];
  const ctx = {
    smsOk: true, fine: 0,
    UW: (f) => f, esc: (s) => String(s), smsWhy: (m) => m,
    sosFineBtn() { ctx.fine++; },
    setTimeout: (f, ms) => setTimeout(f, Math.min(ms, 5)),
    Promise, String, console,
  };
  ctx.sosFineBtn = ctx.sosFineBtn.bind(ctx);
  vm.createContext(ctx);
  vm.runInContext(src + '\nthis.smsSendAll=smsSendAll;', ctx);
  const A = { dataset: {} };
  const tries = {};
  const P = {
    async send(o) {
      const i = tries[o.to] = (tries[o.to] || 0) + 1;
      calls.push({ to: o.to, i, anySim: o.anySim, t: Date.now() });
      if (opts.onSend) opts.onSend(o, i, A);
      await new Promise((r) => setTimeout(r, 2));
      const r = (plan[o.to] || [])[i - 1] || 'erreur';
      if (r === 'ok') return { simName: 'SIM 1' };
      throw new Error(r);
    },
  };
  const line = (t) => log.push(t);
  return { run: (nums) => ctx.smsSendAll(P, nums, 'SMS', false, line, A, z, 5), ctx, A, log, calls };
}

let pass = 0, fail = 0;
async function t(name, fn) {
  try { await fn(); pass++; console.log('✔', name); }
  catch (e) { fail++; console.log('✘', name, '—', e.message); }
}
const eq = (x, y, m) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${m} : obtenu ${JSON.stringify(x)}, attendu ${JSON.stringify(y)}`); };

const N1 = '0555000001', N2 = '0555000002';

await t('les 2 contacts servis au 1er tour', async () => {
  const s = setup({ [N1]: ['ok'], [N2]: ['ok'] });
  eq(await s.run([N1, N2]), 2, 'sent'); eq(s.calls.length, 2, 'appels'); eq(s.A.dataset.smsSent, '1', 'smsSent');
});
await t('le 2e contact reçoit au 1er tour même si le 1er ne répond pas (bug corrigé)', async () => {
  const s = setup({ [N1]: ['pas-de-reponse-du-reseau', 'pas-de-reponse-du-reseau', 'pas-de-reponse-du-reseau'], [N2]: ['ok'] });
  eq(await s.run([N1, N2]), 1, 'sent');
  eq(s.calls.filter((c) => c.to === N2).length, 1, 'N2 envoyé une seule fois');
  eq(s.calls[1].to, N2, '2e appel = N2 (avant que N1 réessaie)');
  eq(s.calls.filter((c) => c.to === N1).length, 3, 'N1 essayé 3 fois');
});
await t('envoi simultané : N2 part avant la fin de N1', async () => {
  const s = setup({ [N1]: ['ok'], [N2]: ['ok'] });
  await s.run([N1, N2]);
  if (s.calls[1].t - s.calls[0].t > 1) throw new Error('N2 attend N1');
});
await t('pas de double envoi à un contact déjà servi', async () => {
  const s = setup({ [N1]: ['ok'], [N2]: ['reseau-instable', 'ok'] });
  eq(await s.run([N1, N2]), 2, 'sent');
  eq(s.calls.map((c) => c.to), [N1, N2, N2], 'ordre des appels');
});
await t('3e tour avec la SIM par défaut (anySim)', async () => {
  const s = setup({ [N1]: ['pas-de-reseau', 'pas-de-reseau', 'ok'] });
  eq(await s.run([N1]), 1, 'sent'); eq(s.calls.map((c) => !!c.anySim), [false, false, true], 'anySim');
});
await t('erreur non réessayée (numero-non-autorise, trop-de-sms)', async () => {
  const s = setup({ [N1]: ['numero-non-autorise'], [N2]: ['trop-de-sms'] });
  eq(await s.run([N1, N2]), 0, 'sent'); eq(s.calls.length, 2, 'appels');
  if (s.log.some((l) => l.includes('20 s'))) throw new Error('pause annoncée pour rien');
});
await t('pas de 4e essai', async () => {
  const s = setup({ [N1]: ['erreur', 'erreur', 'erreur', 'ok'] });
  eq(await s.run([N1]), 0, 'sent'); eq(s.calls.length, 3, 'appels');
});
await t('no-permission → smsOk=false, pas réessayé', async () => {
  const s = setup({ [N1]: ['no-permission'] });
  eq(await s.run([N1]), 0, 'sent'); eq(s.ctx.smsOk, false, 'smsOk'); eq(s.calls.length, 1, 'appels');
});
await t('fausse alerte avant le 1er tour : rien n\'est envoyé', async () => {
  const s = setup({ [N1]: ['ok'] });
  s.A.dataset.undo = '1';
  eq(await s.run([N1]), 0, 'sent'); eq(s.calls.length, 0, 'appels');
});
await t('fausse alerte pendant un envoi : bouton « je vais bien » affiché, pas de nouvel essai', async () => {
  const s = setup({ [N1]: ['ok'], [N2]: ['pas-de-reseau', 'ok'] }, { onSend: (o, i, A) => { A.dataset.undo = '1'; } });
  eq(await s.run([N1, N2]), 1, 'sent'); eq(s.ctx.fine, 1, 'sosFineBtn'); eq(s.calls.length, 2, 'appels');
});
await t('aucun numéro : 0 envoi, pas d\'erreur', async () => {
  const s = setup({});
  eq(await s.run([]), 0, 'sent'); eq(s.calls.length, 0, 'appels');
});

await t('contacts restés sans SMS listés (smsSendAll.ko)', async () => {
  const s = setup({ [N1]: ['erreur', 'erreur', 'erreur'], [N2]: ['ok'] });
  eq(await s.run([N1, N2]), 1, 'sent'); eq([...s.ctx.smsSendAll.ko], [N1], 'ko');
  const s2 = setup({ [N1]: ['ok'], [N2]: ['ok'] }); await s2.run([N1, N2]); eq([...s2.ctx.smsSendAll.ko], [], 'ko vide');
});

console.log(`\n${pass}/${pass + fail}`);
process.exit(fail ? 1 : 0);
