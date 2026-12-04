// Banc test-117 (04/12) : « Simuler une chute » (essai) ne prévient plus les groupes ; une vraie chute, si (choix d'Elaid).
// Usage : PW=<chemin de playwright> node essais/essai-groupes/banc.mjs [ancien-index.html]   (Playwright + Chrome, appli servie depuis www/)
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright');
const WWW = new URL('../../www/', import.meta.url).pathname;
const INDEX = process.argv[2] || path.join(WWW, 'index.html');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg' };

async function essai(b, sim, langue) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, locale: langue === 'ar' ? 'ar-DZ' : langue === 'en' ? 'en-US' : 'fr-FR' });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 120)));
  await p.route('**/*', (r) => {
    const u = new URL(r.request().url());
    if (u.host !== 'local.test') return r.abort();
    const f = u.pathname === '/' || u.pathname === '/index.html' ? INDEX : path.join(WWW, decodeURIComponent(u.pathname));
    if (!existsSync(f)) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: readFileSync(f) });
  });
  await p.addInitScript((lg) => { try { localStorage.setItem('motoroute-lang', lg); } catch (e) {} }, langue);
  await p.clock.install();
  await p.goto('http://local.test/index.html');
  await p.clock.fastForward(3000); await p.clock.runFor(300);
  await p.evaluate(() => {
    window.__grp = 0; window.__push = [];
    window.mrSosSend = async () => { window.__grp++; return { ok: true, n: 1 }; };
    window.mrPushSos = async (o) => { window.__push.push(o); return { ok: true, recipients: 1, sent: 1 }; };
  });
  await p.evaluate((s) => window.mrAlarm(s), sim);
  await p.clock.runFor(1000);
  const compte = await p.evaluate(() => { const f = document.getElementById('fc'); const d = f && f.closest('dialog'); return d ? (d.open ? '' : '[fermée] ') + d.textContent : '(pas de compte à rebours)'; });
  // fastForward : saute le temps sans rejouer chaque seconde (le compte à rebours se cale sur l'heure de fin)
  await p.clock.fastForward(125000); await p.clock.runFor(1500); // fin du compte à rebours de 2 min → envoi
  await p.clock.fastForward(11000); await p.clock.runFor(1500);  // attente GPS (10 s max)
  const r = await p.evaluate(() => ({ grp: window.__grp, push: window.__push.map((o) => !!o.test), st: (document.getElementById('sos_st') || {}).innerText || '' }));
  await ctx.close();
  return { ...r, compte, errs };
}

const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
let okN = 0, n = 0;
const T = { fr: /anges gardiens seulement/, ar: /لملائكتك الحارسة فقط/, en: /guardian angels only/ };
for (const lg of ['fr', 'ar', 'en']) {
  const e = await essai(b, true, lg);
  const ok1 = e.grp === 0 && e.push.join() === 'true' && T[lg].test(e.compte) && T[lg].test(e.st) && !e.errs.length;
  n++; if (ok1) okN++;
  console.log((ok1 ? 'OK     ' : 'ÉCHEC  ') + `essai (${lg}) : aucun envoi aux groupes, sirène d'essai seule, texte « anges gardiens seulement »` + (ok1 ? '' : '  → ' + JSON.stringify(e).slice(0, 300)));
  const v = await essai(b, false, lg);
  const ok2 = v.grp === 1 && v.push.join() === 'false' && !T[lg].test(v.compte) && !v.errs.length;
  n++; if (ok2) okN++;
  console.log((ok2 ? 'OK     ' : 'ÉCHEC  ') + `vraie chute (${lg}) : groupes prévenus comme avant` + (ok2 ? '' : '  → ' + JSON.stringify(v).slice(0, 300)));
}
await b.close();
console.log(`${okN}/${n} réussis`);
