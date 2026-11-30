/* MotoRoute – alertes SOS envoyées pour de vrai aux groupes (20/10/2026)
   - Envoi : une ligne par groupe actif dans la table Supabase « sos_alerts » (script supabase/sos-alertes.sql).
   - Réception : temps réel Supabase + vérification au démarrage et toutes les 45 s, tant que l'app est ouverte.
   - Fenêtres d'information au style MotoRoute à la place des alertes grises du téléphone. */
(function () {
  const L = () => (typeof lang !== 'undefined' ? lang : 'fr');
  const W = (f, a, e) => (L() === 'ar' ? a : L() === 'en' ? e : f);
  const ESC = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SEEN = 'mr_sos_seen';

  /* ---------- Fenêtres d'information MotoRoute (remplace alert()) ---------- */
  const css = document.createElement('style');
  css.textContent = `
  dialog#mr_note,dialog#mr_ask,dialog#mr_sos{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;border-radius:0;box-shadow:none;color:inherit;overflow:auto;box-sizing:border-box}
  dialog#mr_note::backdrop,dialog#mr_ask::backdrop,dialog#mr_sos::backdrop{background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none}
  dialog#mr_note[open],dialog#mr_ask[open],dialog#mr_sos[open]{display:flex}
  #mr_note{position:fixed;inset:0;z-index:2147483000;align-items:center;justify-content:center;padding:20px;background:rgba(5,8,12,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:mrnIn .18s ease-out}
  #mr_note .b{max-width:420px;width:100%;background:var(--card,#1a1d22);color:var(--ink,#f1f1f1);border:1px solid var(--line,#333);border-top:3px solid var(--acc,#f2b705);border-radius:16px;padding:18px 18px 14px;box-shadow:0 18px 50px rgba(0,0,0,.45);font:16px/1.45 Barlow,Cairo,system-ui,sans-serif}
  #mr_note .t{white-space:pre-wrap;word-break:break-word}
  #mr_note .a{display:flex;justify-content:flex-end;margin-top:14px}
  #mr_note button{background:var(--acc,#f2b705);color:var(--on-acc,#111);border:0;border-radius:10px;padding:10px 22px;font:600 16px Barlow,Cairo,sans-serif}
  @keyframes mrnIn{from{opacity:0}to{opacity:1}}
  #mr_ask{position:fixed;inset:0;z-index:2147483100;align-items:center;justify-content:center;padding:20px;background:rgba(5,8,12,.6);-webkit-backdrop-filter:none;backdrop-filter:none;animation:mrnIn .18s ease-out}
  #mr_ask .b{max-width:440px;width:100%;max-height:90vh;overflow:auto;background:var(--card,#1a1d22);color:var(--ink,#f1f1f1);border:1px solid var(--line,#333);border-top:3px solid var(--acc,#f2b705);border-radius:16px;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.45);font:16px/1.45 Barlow,Cairo,system-ui,sans-serif}
  #mr_ask h3{margin:0 0 8px;font:700 21px 'Barlow Condensed',Cairo,sans-serif}
  #mr_ask .t{white-space:pre-wrap;word-break:break-word}
  #mr_ask .a{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px;margin-top:14px}
  #mr_ask button{border-radius:10px;padding:11px 18px;font:600 16px Barlow,Cairo,sans-serif;border:1px solid var(--line,#444)}
  #mr_ask .y{background:var(--acc,#f2b705);color:var(--on-acc,#111);border-color:transparent}
  #mr_ask .n{background:transparent;color:var(--ink,#f1f1f1)}
  #mr_sos{position:fixed;inset:0;z-index:2147483600;align-items:center;justify-content:center;padding:18px;background:rgba(120,0,0,.82);-webkit-backdrop-filter:none;backdrop-filter:none;animation:mrSosP 1s ease-in-out infinite alternate}
  @keyframes mrSosP{from{background:rgba(120,0,0,.82)}to{background:rgba(190,10,10,.9)}}
  #mr_sos .b{max-width:440px;width:100%;background:#140708;color:#fff;border:2px solid #ff3b30;border-radius:18px;padding:20px;box-shadow:0 0 60px rgba(255,59,48,.6);font:16px/1.45 Barlow,Cairo,system-ui,sans-serif}
  #mr_sos h2{margin:0 0 6px;font:700 26px 'Barlow Condensed',Cairo,sans-serif;color:#ff6b61}
  #mr_sos .m{white-space:pre-wrap;word-break:break-word;margin:8px 0;color:#ffd9d6}
  #mr_sos .k{font-size:14px;color:#ffb3ad}
  #mr_sos .r{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
  #mr_sos a,#mr_sos button{flex:1 1 140px;text-align:center;text-decoration:none;border-radius:12px;padding:13px 10px;font:600 16px Barlow,Cairo,sans-serif;border:0}
  #mr_sos a{background:#ff3b30;color:#fff}#mr_sos button{background:#2a1416;color:#fff;border:1px solid #6b2a2a}`;
  document.head.appendChild(css);

  /* test-108 : chaque fenêtre MotoRoute (#mr_note, #mr_ask, #mr_sos) est sa propre <dialog> ouverte avec showModal(),
     donc dans la « couche supérieure », calée sur l'écran. Avant, elle était posée DANS la fenêtre ouverte (ex. Mes urgences) :
     celle-ci a un flou d'arrière-plan (backdrop-filter), qui fait que « position:fixed » se cale sur elle et pas sur l'écran.
     Quand Mes urgences était défilée vers le bas, la fenêtre apparaissait coupée en haut (vu dans la vidéo Google, 17/11),
     et un nouveau dessin de Mes urgences (innerHTML) pouvait l'effacer. */
  const OWN = ['mr_note', 'mr_ask', 'mr_sos'];
  const parentDlg = () => [...document.querySelectorAll('dialog[open]')].filter(x => !OWN.includes(x.id)).pop() || null;
  function mount(d) {
    document.body.appendChild(d);
    try { if (typeof d.showModal === 'function') { d.showModal(); return; } } catch (e) {}
    d.setAttribute('open', ''); // repli pour un très vieux navigateur : reste plein écran par le CSS
  }
  function unmount(d) { try { if (d.open && typeof d.close === 'function') d.close(); } catch (e) {} d.remove(); }

  const queue = [];
  function showNext() {
    if (document.getElementById('mr_note') || !queue.length) return;
    const msg = queue.shift(), d = document.createElement('dialog');
    d.id = 'mr_note'; d.setAttribute('role', 'alertdialog');
    d.innerHTML = `<div class="b"><div class="t">${ESC(msg)}</div><div class="a"><button type="button">OK</button></div></div>`;
    let gone = false;
    const close = () => { if (gone) return; gone = true; unmount(d); setTimeout(showNext, 60); };
    d.querySelector('button').onclick = close;
    d.addEventListener('click', e => { if (e.target === d) close(); });
    d.addEventListener('close', close); // bouton Retour d'Android ou Échap
    mount(d);
    setTimeout(() => { try { d.querySelector('button').focus(); } catch (e) {} }, 30);
  }
  window.alert = function (m) { queue.push(m == null ? '' : String(m)); showNext(); };

  /* test-105 : vrai choix au style MotoRoute (titre + 2 boutons nommés), à la place de confirm() qui ressemblait
     à une fenêtre système. o = { title, text, yes, no } ; rend une promesse true (yes) / false (no, fond, Échap). */
  window.mrAsk = function (o) {
    o = o || {};
    return new Promise(res => {
      const d = document.createElement('dialog');
      d.id = 'mr_ask'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'mr_ask_h');
      d.innerHTML = `<div class="b"><h3 id="mr_ask_h">${ESC(o.title || '')}</h3><div class="t">${ESC(o.text || '')}</div><div class="a"><button type="button" class="n" data-v="0">${ESC(o.no || W('Pas maintenant', 'ليس الآن', 'Not now'))}</button><button type="button" class="y" data-v="1">${ESC(o.yes || W('J’accepte', 'أوافق', 'I agree'))}</button></div></div>`;
      let done = false;
      const end = v => { if (done) return; done = true; unmount(d); res(v); };
      d.addEventListener('click', e => { const b = e.target.closest('button[data-v]'); if (b) end(b.dataset.v === '1'); else if (e.target === d) end(false); });
      d.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); end(false); } });
      // bouton Retour d'Android : il ferme la fenêtre du dessus, c'est-à-dire cette question → réponse « non »
      d.addEventListener('close', () => end(false));
      const host = parentDlg();
      // si la fenêtre d'en dessous se ferme (ex. écran de connexion qui s'ouvre), on répond « non » aussi
      if (host) host.addEventListener('close', () => end(false), { once: true });
      mount(d);
      setTimeout(() => { try { d.querySelector('.y').focus(); } catch (e) {} }, 30);
    });
  };

  /* ---------- Envoi ---------- */
  window.mrSosGrpLabel = () => W('Alerter mes groupes', 'تنبيه مجموعاتي', 'Alert my groups');
  window.mrSosStatus = function (r) {
    if (r && r.ok) return '✅ <b>' + W(`Alerte envoyée à ${r.n} groupe${r.n > 1 ? 's' : ''}`, `تم إرسال التنبيه إلى ${r.n} مجموعة`, `Alert sent to ${r.n} group${r.n > 1 ? 's' : ''}`) + '</b>';
    const why = r && r.why;
    if (why === 'nouser') return '⚠️ ' + W('Pas connecté : alerte non envoyée aux groupes. Appelle ou envoie WhatsApp.', 'غير متصل: لم يُرسل التنبيه. اتصل أو أرسل عبر واتساب.', 'Not signed in: groups not alerted. Call or use WhatsApp.');
    if (why === 'nogroup') return '⚠️ ' + W('Tu n’es membre d’aucun groupe : personne à alerter. Appelle ou envoie WhatsApp.', 'لست عضوًا في أي مجموعة. اتصل أو أرسل عبر واتساب.', 'You are not in any group. Call or use WhatsApp.');
    if (why === 'noserver') return '⚠️ ' + W('Alertes pas encore activées sur le serveur (script sos-alertes.sql). Appelle ou envoie WhatsApp.', 'التنبيهات غير مفعلة على الخادم بعد. اتصل أو أرسل عبر واتساب.', 'Alerts not enabled on the server yet. Call or use WhatsApp.');
    // test-67 : alerte gardée dans le téléphone et renvoyée toute seule quand internet revient
    if (why === 'queued') return '⏳ <b>' + W('Pas de réseau : alerte aux groupes en attente.', 'لا توجد شبكة: تنبيه المجموعات في الانتظار.', 'No network: group alert waiting.') + '</b> ' + W('Elle partira toute seule dès que internet revient (pendant 2 h). Le SMS, lui, part sans internet. Appelle aussi.', 'سيُرسل تلقائيًا فور عودة الإنترنت (خلال ساعتين). الرسالة القصيرة تُرسل دون إنترنت. اتصل أيضًا.', 'It will go out by itself as soon as internet is back (for 2 h). The SMS goes without internet. Call too.');
    if (why === 'trop') return '⚠️ ' + W('Trop d’alertes en 1 heure (5 au maximum) : alerte aux groupes non renvoyée. Appelle ou envoie WhatsApp.', 'تنبيهات كثيرة خلال ساعة (5 كحد أقصى). اتصل أو أرسل عبر واتساب.', 'Too many alerts in 1 hour (5 max). Call or use WhatsApp.');
    if (why === 'refus') return '⚠️ ' + W('Le serveur a refusé l’alerte (tu n’es plus membre actif de ce groupe ?). Appelle ou envoie WhatsApp.', 'رفض الخادم التنبيه. اتصل أو أرسل عبر واتساب.', 'The server refused the alert. Call or use WhatsApp.');
    if (why === 'expire') return '❌ ' + W('Pas de réseau pendant 2 h : alerte aux groupes abandonnée.', 'لا شبكة لمدة ساعتين: أُلغي تنبيه المجموعات.', 'No network for 2 h: group alert dropped.');
    return '❌ ' + W('Pas de réseau : alerte non envoyée. Appelle ou envoie WhatsApp.', 'لا توجد شبكة: لم يُرسل التنبيه. اتصل أو أرسل عبر واتساب.', 'No network: alert not sent. Call or use WhatsApp.');
  };

  async function activeGroups(c, u) {
    const r = await c.from('group_members').select('group_id,status').eq('user_id', u.id);
    if (r.error) throw r.error;
    return [...new Set((r.data || []).filter(x => (x.status || 'active') === 'active').map(x => x.group_id))];
  }
  function firstName(u) {
    const m = (u && u.user_metadata) || {};
    return String(m.first_name || (typeof S !== 'undefined' && S.me && S.me.name) || 'Motard').split(' ')[0].slice(0, 40);
  }
  /* test-105 : le titre de l'alerte (« X a peut-être chuté ») et son texte utilisent le même nom :
     celui de la fiche d'urgence s'il existe, sinon le prénom du compte. */
  function alertName(u) {
    const n = String((typeof S !== 'undefined' && S.ice && S.ice.name) || '').trim().replace(/\s+/g, ' ');
    return n ? n.slice(0, 40) : firstName(u);
  }
  window.mrSosName = () => alertName(curUser());

  /* ---------- test-67 : signalement à Sentry (jamais bloquant, sans position ni texte du message) ---------- */
  function report(what, err, extra) {
    try {
      const SN = window.Sentry; if (!SN) return;
      const ctx = { tags: { mr: 'sos', mr_step: what }, extra: extra || {} };
      if (err instanceof Error) SN.captureException(err, ctx);
      else SN.captureMessage('SOS : ' + what + (err ? ' (' + String((err && (err.code || err.message)) || err).slice(0, 120) + ')' : ''), ctx);
    } catch (e) {}
  }
  window.mrSosReport = report;

  /* ---------- test-67 : file d'attente SOS persistante ----------
     Sans réseau, l'alerte aux groupes (canal « grp ») et la sirène (canal « push », fonction sos-push)
     ne sont plus abandonnées : elles sont gardées dans le téléphone (localStorage, survit à la fermeture)
     et renvoyées dès que le réseau revient (événement « online », retour dans l'app, et nouvel essai
     après 5 s, 15 s, 30 s puis toutes les 60 s, pendant 2 h au maximum).
     Chaque alerte a un identifiant unique (aid) envoyé au serveur : un renvoi ne crée jamais de doublon.
     Le SMS local n'est pas concerné : il part tout de suite, sans internet.
     API pour l'écran : window.MrSosQueue.pending(), .all(), .cancel(), .flush(), .on(fn). */
  const QK = 'mr_sos_queue', DELAYS = [5000, 15000, 30000, 60000], MAX_AGE = 2 * 3600e3;
  const senders = {}, subs = [];
  let qbusy = false, qtimer = null, qmem = null;
  const uuid = () => {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
  };
  // test-110 : la file en mémoire fait foi ; le stockage n'est relu qu'au démarrage. Avant, si la mémoire du téléphone
  // était pleine, qsave() échouait, qload() relisait l'ancienne file sans la nouvelle alerte, et l'alerte ne partait jamais.
  function qload() {
    if (qmem) return qmem;
    try { const a = JSON.parse(localStorage.getItem(QK) || '[]'); if (Array.isArray(a)) return (qmem = a); } catch (e) {}
    return (qmem = []);
  }
  function qsave(a) {
    // on garde les alertes terminées 24 h (pour afficher leur état), au plus 30 lignes
    const now = Date.now();
    qmem = a.filter(x => x.state === 'pending' || now - (x.end || x.at) < 24 * 3600e3).slice(-30);
    try { localStorage.setItem(QK, JSON.stringify(qmem)); } catch (e) { report('file-sauvegarde', e); }
  }
  const pub = x => ({ id: x.id, ch: x.ch, kind: x.p && x.p.kind, test: !!(x.p && x.p.test), at: x.at, tries: x.tries, next: x.next, state: x.state, why: x.why || null });
  function emit(x) { const v = pub(x); subs.slice().forEach(f => { try { f(v, x.res); } catch (e) {} }); }
  function plan() {
    clearTimeout(qtimer); qtimer = null;
    const p = qload().filter(x => x.state === 'pending');
    if (!p.length) return;
    const wait = Math.max(0, Math.min(...p.map(x => x.next || 0)) - Date.now());
    qtimer = setTimeout(flush, Math.min(wait, 60000) + 50);
  }
  function finish(a, x, state, res, why) {
    x.state = state; x.res = res || null; x.why = why || null; x.end = Date.now();
    qsave(a); emit(x);
  }
  // Un seul essai pour une alerte. Le « sender » rend { done:true, res } (fini, réussi ou refus définitif)
  // ou { done:false, why } (à réessayer) ; une exception = à réessayer.
  async function attempt(x, force) {
    let a = qload(), cur = a.find(y => y.id === x.id);
    if (!cur || cur.state !== 'pending') return cur;
    if (Date.now() - cur.at > MAX_AGE) { finish(a, cur, 'expired', null, 'expire'); report('abandon-apres-2h', null, { ch: cur.ch, tries: cur.tries }); return cur; }
    if (!force && (cur.next || 0) > Date.now()) return cur;
    const fn = senders[cur.ch];
    if (!fn) return cur; // le module qui envoie ce canal n'est pas encore chargé
    let out;
    // test-98 : 15 s au plus par essai. Sur un réseau « connecté sans données », l'envoi pouvait attendre sans fin
    // et bloquer la file (la sirène attendait derrière). Renvoyer est sans risque : le serveur ignore un doublon (aid / client_id).
    let tmo;
    try {
      out = await Promise.race([fn(cur.p, cur), new Promise(r => { tmo = setTimeout(() => r({ done: false, why: 'timeout' }), 15000); })]);
    } catch (e) { out = { done: false, why: 'net', err: e }; }
    finally { clearTimeout(tmo); }
    a = qload(); cur = a.find(y => y.id === x.id);
    if (!cur || cur.state !== 'pending') return cur; // annulée pendant l'envoi
    cur.tries = (cur.tries || 0) + 1;
    if (out && out.done) { finish(a, cur, out.res && out.res.ok ? 'sent' : 'failed', out.res, out.res && out.res.why); return cur; }
    cur.why = (out && out.why) || 'net';
    cur.next = Date.now() + DELAYS[Math.min(cur.tries - 1, DELAYS.length - 1)];
    if (cur.tries === 1) report('echec-' + cur.ch + '-mis-en-file', out && out.err, { ch: cur.ch, why: cur.why });
    qsave(a); emit(cur);
    return cur;
  }
  async function flush(force) {
    if (qbusy) return; qbusy = true;
    try {
      for (const x of qload().filter(y => y.state === 'pending')) { await attempt(x, force === true); }
    } catch (e) { report('file-flush', e); }
    finally { qbusy = false; plan(); }
  }
  window.MrSosQueue = {
    // ajoute une alerte et fait tout de suite un premier essai ; rend l'état après cet essai
    async add(ch, payload) {
      const x = { id: (payload && payload.aid) || uuid(), ch, p: payload || {}, at: Date.now(), tries: 0, next: 0, state: 'pending' };
      x.p.aid = x.id;
      const a = qload(); a.push(x); qsave(a); emit(x);
      while (qbusy) await new Promise(r => setTimeout(r, 30));
      qbusy = true;
      let cur;
      try { cur = await attempt(x, true); } finally { qbusy = false; plan(); }
      return cur || x;
    },
    register(ch, fn) { senders[ch] = fn; setTimeout(flush, 0); },
    pending: () => qload().filter(x => x.state === 'pending').map(pub),
    all: () => qload().map(pub),
    // fausse alerte : on vide la file (rien ne partira plus) ; rend le nombre d'alertes retirées
    cancel() {
      const a = qload(); let n = 0;
      a.forEach(x => { if (x.state === 'pending') { x.state = 'cancelled'; x.end = Date.now(); n++; emit(x); } });
      qsave(a); plan(); return n;
    },
    flush: () => flush(true),
    on(fn) { subs.push(fn); return () => { const i = subs.indexOf(fn); if (i >= 0) subs.splice(i, 1); }; },
  };
  try { window.addEventListener('online', () => flush(true)); } catch (e) {}
  document.addEventListener('visibilitychange', () => { if (!document.hidden) flush(true); });
  try { const A = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App; if (A && A.addListener) A.addListener('resume', () => flush(true)); } catch (e) {}
  setInterval(() => { if (qload().some(x => x.state === 'pending')) flush(); }, 60000);
  setTimeout(flush, 1500); // alertes restées en attente quand l'app a été fermée

  /* Envoi réel aux groupes (un essai). Identifiant d'alerte « client_id » : le serveur ignore un renvoi déjà reçu. */
  let noCid = false; // serveur sans la colonne client_id (test-67.sql pas encore passé)
  // 05/11/2026 : hors ligne, le compte enregistré sur le téléphone suffit pour mettre l'alerte en file.
  const curUser = () => (window.mrUser && window.mrUser()) || (window.mrStoredUser && window.mrStoredUser()) || null;
  async function sendGroups(p, x) {
    const c = window.mrSb, u = curUser();
    if (!c || !u) return { done: false, why: 'nouser' }; // déconnecté : on attend (2 h max)
    if (p.uid && p.uid !== u.id) return { done: true, res: { ok: false, why: 'otheruser' } }; // alerte d'un autre compte : jamais envoyée au nom du compte actuel
    const gs = await activeGroups(c, u);
    if (!gs.length) return { done: true, res: { ok: false, why: 'nogroup' } };
    // heure réelle de l'alerte (pas celle du renvoi) : les membres voient « il y a 40 min » et non « à l'instant »
    const at = new Date(x && x.at || Date.now()).toISOString();
    const mk = cid => gs.map(g => Object.assign({ group_id: g, first_name: alertName(u), msg: String(p.msg || '').slice(0, 500), lat: p.lat, lng: p.lng, kind: p.kind === 'sos' ? 'sos' : 'chute', created_at: at }, cid ? { client_id: p.aid } : {}));
    let r = await c.from('sos_alerts').insert(mk(!noCid));
    if (r.error && /client_id/i.test(r.error.message || '')) { noCid = true; r = await c.from('sos_alerts').insert(mk(false)); }
    if (!r.error) return { done: true, res: { ok: true, n: gs.length } };
    const m = String(r.error.message || ''), code = String(r.error.code || '');
    if (code === '23505') return { done: true, res: { ok: true, n: gs.length, dup: true } }; // déjà reçue par le serveur
    if (/mr-sos-trop/.test(m)) { report('groupes-limite-5-par-heure', r.error); return { done: true, res: { ok: false, why: 'trop' } }; }
    if (/relation|schema cache/i.test(m) && /sos_alerts/i.test(m)) { report('groupes-table-absente', r.error); return { done: true, res: { ok: false, why: 'noserver' } }; }
    if (code === '42501' || /row-level security/i.test(m)) { report('groupes-refus-serveur', r.error); return { done: true, res: { ok: false, why: 'refus' } }; }
    return { done: false, why: 'net', err: r.error };
  }
  window.MrSosQueue.register('grp', sendGroups);

  window.mrSosSend = async function (msg, ll, kind) {
    const c = window.mrSb, u = curUser();
    if (!c || !u) return { ok: false, why: 'nouser' };
    let lat = null, lng = null;
    if (ll) { const p = String(ll).split(','); lat = parseFloat(p[0]); lng = parseFloat(p[1]); if (isNaN(lat) || isNaN(lng)) lat = lng = null; }
    try {
      const x = await window.MrSosQueue.add('grp', { msg: String(msg || '').slice(0, 500), lat, lng, kind: kind === 'sos' ? 'sos' : 'chute', uid: u.id });
      if (x.state === 'pending') return { ok: false, why: 'queued', id: x.id };
      return Object.assign({ id: x.id }, x.res || { ok: false, why: x.why || 'net' });
    } catch (e) { report('groupes-envoi', e); return { ok: false, why: 'net' }; }
  };

  /* test-67 : fausse alerte. Vide la file (rien ne partira plus) et retire des groupes les alertes déjà
     envoyées depuis 2 h (ceux qui ne les ont pas encore vues ne les verront plus). Une sirène déjà
     partie ne peut pas être rappelée. Rend { cancelled, removed }. */
  window.mrSosCancel = async function () {
    let cancelled = 0, removed = 0;
    try { cancelled = window.MrSosQueue.cancel(); } catch (e) { report('annulation-file', e); }
    const c = window.mrSb, u = window.mrUser && window.mrUser();
    if (c && u) {
      try {
        const r = await c.from('sos_alerts').delete().eq('user_id', u.id).gte('created_at', new Date(Date.now() - 2 * 3600e3).toISOString());
        if (r && r.error) report('annulation-serveur', r.error); else removed = 1;
      } catch (e) { report('annulation-serveur', e); }
    }
    return { cancelled, removed };
  };

  // Quand une alerte en file finit par partir, on met à jour la ligne d'état si elle est encore à l'écran
  window.MrSosQueue.on((x, res) => {
    if (x.ch !== 'grp' || x.state === 'pending' || x.tries < 2) return;
    const el = document.getElementById('sos_st') || document.getElementById('sos_gst');
    if (el) el.innerHTML = x.state === 'cancelled' ? W('Alerte aux groupes annulée.', 'أُلغي تنبيه المجموعات.', 'Group alert cancelled.') : window.mrSosStatus(res || { ok: false, why: x.why });
  });

  // Bouton « Alerter mes groupes » sous le SOS manuel (onglet Route)
  document.addEventListener('click', async e => {
    const b = e.target.closest && e.target.closest('[data-sosgrp]');
    if (!b) return;
    const out = document.getElementById('sosOut'), st = document.getElementById('sos_gst');
    b.disabled = true;
    if (st) st.textContent = W('Envoi…', 'جارٍ الإرسال…', 'Sending…');
    const r = await window.mrSosSend(out && out.dataset.msg, out && out.dataset.ll, 'sos');
    if (st) st.innerHTML = window.mrSosStatus(r);
    b.disabled = false;
  });

  /* ---------- Réception ---------- */
  const seen = () => { try { return JSON.parse(localStorage.getItem(SEEN) || '[]'); } catch (e) { return []; } };
  const markSeen = k => { try { const a = seen().filter(x => x !== k); a.unshift(k); localStorage.setItem(SEEN, JSON.stringify(a.slice(0, 200))); } catch (e) {} };
  const keyOf = a => a.user_id + '@' + Math.floor(new Date(a.created_at).getTime() / 120000);
  const sosQ = [];
  let tone = null;

  function siren(on) {
    try {
      if (!on) { if (tone) { tone.stop(); tone = null; } navigator.vibrate && navigator.vibrate(0); return; }
      if (tone) return;
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ac = new AC(), o = ac.createOscillator(), g = ac.createGain();
      o.type = 'square'; g.gain.value = 0.18; o.connect(g); g.connect(ac.destination); o.start();
      let hi = false; const iv = setInterval(() => { hi = !hi; o.frequency.setValueAtTime(hi ? 960 : 640, ac.currentTime); }, 380);
      tone = { stop() { clearInterval(iv); try { o.stop(); ac.close(); } catch (e) {} } };
      navigator.vibrate && navigator.vibrate([600, 300, 600, 300, 600, 300, 600, 300, 600]);
    } catch (e) {}
  }
  function ago(ts) {
    const m = Math.max(0, Math.round((Date.now() - new Date(ts).getTime()) / 60000));
    return m < 1 ? W('à l’instant', 'الآن', 'just now') : m < 60 ? W(`il y a ${m} min`, `منذ ${m} د`, `${m} min ago`) : W(`il y a ${Math.round(m / 60)} h`, `منذ ${Math.round(m / 60)} س`, `${Math.round(m / 60)} h ago`);
  }
  function showSos() {
    const cur = document.getElementById('mr_sos');
    // test-108 : sirène coupée seulement si plus aucune alerte n'est affichée (une 2e alerte arrivée juste après « J'ai vu » la garde)
    if (cur || !sosQ.length) { if (!sosQ.length && !cur) siren(false); return; }
    // test-108 : le compte à rebours de MA chute passe avant l'alerte d'un autre membre (sinon elle cacherait « Je vais bien »)
    if (document.querySelector('dialog[open][data-mrfall]')) { setTimeout(showSos, 3000); return; }
    const a = sosQ.shift(), d = document.createElement('dialog');
    const fall = a.kind !== 'sos', who = ESC(a.first_name || W('Un membre', 'عضو', 'A member'));
    const map = a.lat != null && a.lng != null ? `https://maps.google.com/?q=${a.lat},${a.lng}` : '';
    d.id = 'mr_sos'; d.dataset.k = keyOf(a); d.setAttribute('role', 'alertdialog');
    d.innerHTML = `<div class="b"><h2>🚨 ${fall ? W(`${who} a peut-être chuté`, `ربما سقط ${who}`, `${who} may have crashed`) : W(`${who} demande de l’aide`, `${who} يطلب المساعدة`, `${who} needs help`)}</h2>
      <div class="k">${ago(a.created_at)}</div><div class="m">${ESC(a.msg || '')}</div>
      <div class="r">${map ? `<a href="${map}" target="_blank" rel="noopener">📍 ${W('Voir sa position', 'عرض موقعه', 'See location')}</a>` : ''}
      <button type="button" data-ok="1">✔ ${W('J’ai vu', 'رأيت', 'Seen')}</button></div></div>`;
    let fin = false;
    const done = () => { if (fin) return; fin = true; markSeen(keyOf(a)); try { window.mrSpeakStop && window.mrSpeakStop(); } catch (e) {} unmount(d); setTimeout(showSos, 80); };
    d.querySelector('[data-ok]').onclick = done;
    // Échap : l'alerte reste (il faut toucher « J'ai vu »). Si un autre code la ferme quand même (ex. écran de connexion
    // qui ferme toutes les fenêtres), on la remet en tête de file et on la réaffiche.
    d.addEventListener('cancel', e => e.preventDefault());
    d.addEventListener('close', () => { if (fin) return; fin = true; d.remove(); sosQ.unshift(a); setTimeout(showSos, 1500); });
    mount(d); if (!a.voice) siren(true);
  }
  function receive(a) {
    // test-115 : une alerte arrivée par la sirène (a.voice) est déjà sur ce téléphone : on l'affiche même sans session
    // (connexion expirée, écran de connexion, démarrage lent pendant le rafraîchissement). Avant, elle était jetée :
    // sirène et voix, mais pas d'écran rouge ni de « Voir sa position ». Les alertes lues sur le serveur demandent toujours un compte.
    const u = (window.mrUser && window.mrUser()) || (window.mrStoredUser && window.mrStoredUser()) || null;
    if (!a || (!u && !a.voice) || (u && a.user_id === u.id)) return;
    if (Date.now() - new Date(a.created_at).getTime() > 6 * 3600e3) return;
    const k = keyOf(a);
    if (seen().includes(k) || sosQ.some(x => keyOf(x) === k)) return;
    const cur = document.getElementById('mr_sos'); if (cur && cur.dataset.k === k) return;
    sosQ.push(a); showSos();
  }
  async function poll() {
    const c = window.mrSb, u = window.mrUser && window.mrUser();
    if (!c || !u || document.hidden) return;
    try {
      const since = new Date(Date.now() - 6 * 3600e3).toISOString();
      const r = await c.from('sos_alerts').select('*').gte('created_at', since).neq('user_id', u.id).order('created_at', { ascending: true }).limit(30);
      (r.data || []).forEach(receive);
    } catch (e) {}
  }
  let chan = null, chanUser = null;
  function listen() {
    const c = window.mrSb, u = window.mrUser && window.mrUser();
    if (!c || !u) { if (chan) { try { c && c.removeChannel(chan); } catch (e) {} chan = null; chanUser = null; } return; }
    if (chan && chanUser === u.id) return;
    try {
      if (chan) c.removeChannel(chan);
      chanUser = u.id;
      chan = c.channel('mr-sos-' + u.id).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'sos_alerts' }, p => receive(p.new)).subscribe();
    } catch (e) { chan = null; }
  }
  window.mrSosReceive = receive;
  function boot() { listen(); poll(); }
  setTimeout(boot, 2500);
  setInterval(boot, 45000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) boot(); });
})();
