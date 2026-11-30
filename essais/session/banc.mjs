// Banc : alerte touchée dans la barre de notifications alors que la session du destinataire est morte.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright');
// Banc test-115 : une alerte SOS arrivée par la sirène (Firebase) doit s'afficher même sans session.
// Usage : node essais/session/banc.mjs [ancien-sos.js]   (Playwright + Chrome)
import { readFileSync } from 'node:fs';
const R = new URL('../../www/js/', import.meta.url).pathname;
const payload = { type:'sos', uid:'aaaaaaaa-0000-0000-0000-000000000001', self:'0', who:'Karim', msg:'🚨 Karim a fait une chute. Position : https://maps.google.com/?q=35.97,0.92', lat:'35.97000', lng:'0.92000', test:'0', say:'…', at:String(Date.now()) };
async function run(sosFile, label, cas) {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent('<!doctype html><html><head></head><body></body></html>');
  await p.evaluate(({payload, cas}) => {
    let pending = JSON.stringify(payload); window.spoken = 0; window.stopped = 0;
    window.Capacitor = { isNativePlatform: () => true, Plugins: { MrSms: {
      takeSos: async () => { const d = pending; pending = null; return { data: d }; },
      speak: () => { window.spoken++; }, stopSiren: () => { window.stopped++; }, stopSpeak(){} } } };
    window.mrSb = undefined;                       // pas de client utile
    window.mrUser = () => null;                    // session morte : SIGNED_OUT, écran de connexion
    window.mrStoredUser = () => cas === 'stocke' ? { id: 'bbbbbbbb-0000-0000-0000-000000000002' } : null;
  }, { payload, cas });
  await p.addScriptTag({ content: readFileSync(sosFile, 'utf8') });
  await p.addScriptTag({ content: readFileSync(R + 'push.js', 'utf8') });
  await p.waitForTimeout(2200);
  const r = await p.evaluate(() => ({ alerte: !!document.getElementById('mr_sos'), lien: !!document.querySelector('#mr_sos a[href*="maps.google.com"]'), voix: window.spoken, sireneCoupee: window.stopped }));
  console.log(label.padEnd(28), cas.padEnd(8), JSON.stringify(r));
  await b.close();
}
for (const cas of ['aucun', 'stocke']) { if (process.argv[2]) await run(process.argv[2], 'AVANT', cas); await run(R + 'sos.js', 'MAINTENANT', cas); }
