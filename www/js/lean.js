/* MotoRoute — mesure de l'inclinaison (test-66, 25/10/2026).
   Même méthode que test-50 (études TU Dresden / IFZ 2020 (Stanglmayr et al.), Schlipsing 2012) : filtre complémentaire entre
   1) la vitesse de roulis du gyroscope (réaction immédiate) et
   2) l'angle d'équilibre tiré du virage : sin(angle) = vitesse × lacet mesuré dans le repère de la moto / g,
   avec le garde-fou GPS (ligne droite → 0°).
   Nouveautés test-66 (retours d'Elaid : alerte « le téléphone bouge » sans arrêt sur le support, angle instable) :
   - filtre anti-vibrations : chaque axe du gyroscope et de l'accéléromètre passe par un filtre passe-bas d'ordre 2
     (coupure ~3 Hz) avant tout calcul. Les vibrations du moteur, du support, du vent et de la route (≥ 8 Hz) sont gommées ;
     les vrais mouvements de la moto (< 2 Hz) passent intacts ;
   - détection « téléphone tenu en main / mal fixé » faite sur le signal filtré, avec une sensibilité réglable
     (faible / normale / forte) et une durée minimale ; plus aucune alerte pendant le trajet, seulement un conseil à l'arrêt ;
   - valeur affichée = médiane des 0,4 dernières secondes (plus de chiffres qui sautent).
   Module autonome (sans écran) : utilisé par index.html et par le banc d’essai scripts/banc/ (node scripts/banc/comparer.js).
   test-120 (05/12, synthèse des études : ETUDES-INCLINAISON.md) — chaque point se coupe par une option de create() (0 = calcul test-97) :
   - ax2 : axe de roulis perpendiculaire à la verticale MOTO (et non à la gravité apparente lente, qui bascule de ~16° en accélération) ;
   - yl  : lacet mesuré autour de la gravité apparente privée de sa composante avant/arrière (pas de fuite du roulis en freinant) ;
   - ve  : vitesse = intégrale de l'accélération avant recalée sur le GPS, retard GPS (0 à 2 s) estimé en ligne ;
   - mf  : fusion « à retard assorti » (même passe-bas sur le rapport vitesse × lacet et sur le roulis intégré), mesure robuste (Huber) ;
   - anc : cohérence roulis/lacet rapides = guidon détecté ; annulation adaptative de la part du guidon dans le roulis ; choix du modèle
           (fusion assortie si guidon, filtre complémentaire d'origine sinon) ; ls : correction géométrique de braquage (empattement × sin chasse).
   Le détecteur « téléphone qui bouge » garde exactement ses entrées test-97. */
(function (root) {
  'use strict';
  const R2 = Math.PI / 180;
  // sensibilité de la détection « téléphone qui bouge » : multiplie les seuils
  const SENS = { faible: 1.6, normale: 1, forte: 0.7 };

  // filtre passe-bas d'ordre 2 (deux étages du 1er ordre), robuste aux écarts d'échantillonnage du navigateur
  function lp2(fc) {
    const tau = 1 / (2 * Math.PI * fc);
    let a = null, b = null;
    return {
      step(x, dt) {
        if (a == null) { a = x; b = x; return x; }
        const k = dt / (tau + dt);
        a += (x - a) * k; b += (a - b) * k; return b;
      },
      reset() { a = b = null; }
    };
  }
  // test-120 : passe-bas de Butterworth d'ordre 4 (coupure fc, Hz), deux cellules du 2e ordre (Q = 0,541 et 1,307), intégrées
  // pas à pas (le pas du navigateur varie). Le MÊME filtre est appliqué aux deux voies de la fusion : son retard (~0,7 s) s'annule.
  function bw4(fc, ord) {
    const w = 2 * Math.PI * fc, Q = ord === 2 ? [.7071] : [.5412, 1.3066], N = Q.length; let x = null, v = [0, 0];
    return {
      step(u, dt) {
        if (x == null) { x = [u, u]; return u; }
        let inp = u; const n = Math.max(1, Math.ceil(dt * w / .15)), h = dt / n; // sous-pas si le pas est long (stabilité)
        for (let j = 0; j < n; j++) { inp = u; for (let i = 0; i < N; i++) { v[i] += h * (w * w * (inp - x[i]) - w / Q[i] * v[i]); x[i] += h * v[i]; inp = x[i]; } }
        return x[N - 1];
      },
      shift(d) { if (x) { x[0] += d; x[1] += d; } },
      reset() { x = null; v = [0, 0]; }
    };
  }
  const lp3 = fc => { const f = [lp2(fc), lp2(fc), lp2(fc)]; return { step: (v, dt) => v.map((x, i) => f[i].step(x, dt)), reset: () => f.forEach(z => z.reset()) }; };

  function create(o) {
    o = o || {};
    let U = o.U && o.U.length === 3 ? o.U.slice() : null;
    const KT = o.kt || 1.2, LT = o.lt || .25, LR = o.lr == null ? 1.5 : o.lr, SL = o.sl == null ? 1.2 : o.sl, RV = o.rv == null ? 25 : o.rv, BC = o.bc == null ? 1 : o.bc, SM = o.sm == null ? 1 : o.sm, YU = o.yu == null ? 1 : o.yu; // constantes du filtre (réglées sur le banc d'essai)
    const AX2 = o.ax2 == null ? 1 : o.ax2, YL = o.yl == null ? 1 : o.yl, MF = o.mf == null ? 1 : o.mf, FC = o.fc || .6, TC = o.tc || 1.5, RCL = o.rcl || 4; // test-120 (05/12) : 0 pour revenir au calcul test-97
    const FO = o.fo || 4, fzR = bw4(FC, FO), fzP = bw4(FC, FO), fzD = bw4(FC, FO);
    const DUAL = o.dual == null ? 1 : o.dual, FCB = o.fcb || 1.2, TCB = o.tcb || 1.2, TV = o.tv || 3, fbR = bw4(FCB, 2), fbP = bw4(FCB, 2), fbD = bw4(FCB, 2); let cB = 0, vA = 1, vB = 1, cA = 0; /* 2e voie (filtre léger) et variances d'innovation */
    const ANC = o.anc == null ? 11 : o.anc, LS = o.ls == null ? .6 : o.ls, HPT = o.hpt || .16; /* LS : empattement × sin(chasse) (m), Z H2 : 1,455 × sin 24,5° = 0,60 */ let hR = null, hY = null, cXY = 0, cXX = 1e-6, cYY = 1e-6, coh = 0, kS = 0, leanB = 0, wMF = 0, wSt = 0, sQ = 0, ssmO = 0, lssO = 0; /* cohérence roulis/lacet rapides (guidon) ; leanB : filtre complémentaire d'origine tenu à part */ let phG = 0, cOff = 0, mfOn = false, zEq = 0, nuS = .1, zdG = 0; // fusion à retard assorti
    const HK = o.hk == null ? 3 : o.hk, HM = o.hm == null ? .1 : o.hm, HX = o.hx == null ? .8 : o.hx, ZF = o.zf == null ? .9 : o.zf;
    /* test-120 : vitesse = intégrale de l'accélération longitudinale (axe avant appris) recalée sur le GPS. Le point GPS reçu à t
       décrit la vitesse à t - L (Doppler en retard de ~1 à 1,5 s) : on le compare à notre estimation d'alors. L est estimé en ligne
       (moindres carrés sur les variations de vitesse, a priori 1 s). */
    const VE = o.ve == null ? 1 : o.ve, LAGS = [0, .25, .5, .75, 1, 1.25, 1.5, 1.75, 2], LC = LAGS.map(() => 0), L0 = o.l0 == null ? 1 : o.l0;
    let vI = 0, vOff = null, vAb = 0, vLag = L0, vEst = 0, vFix = null; const vH = []; // vH : [ms, intégrale] // seuil de Huber = HK × échelle robuste, au moins HM (en sinus)
    let Uv = null, axP = null, gapT = 0; // verticale de la moto dans le repère du téléphone (UR si appris, sinon U) ; axe de roulis du pas précédent
    let sens = SENS[o.sens] ? o.sens : 'normale';
    // état qui survit d'un trajet à l'autre
    let Ug = null, wBi = 0, wBu = 0, fAx = null, nn = 0, fwN = 0;
    const fw = [0, 0, 0], fwB = [0, 0, 0]; let fwNB = 0; // axe avant de la moto, appris aux accélérations / freinages en ligne droite (fwB : version d'origine, détecteur de freinage)
    const cv = [0, 0, 0];
    // axe appris lors des trajets précédents (format test-50 : a = axe, c = sens) : point de départ, vite confirmé ou corrigé
    if (o.rollAx && o.rollAx.a && o.rollAx.a.length === 3) { const sg0 = o.rollAx.c < 0 ? -1 : 1; for (let i = 0; i < 3; i++) cv[i] = o.rollAx.a[i] * sg0 * .3; nn = .3; fAx = cv.map(x => x / .3); }
    const fG = lp3(3), fA = lp3(2), fD = lp3(1), fW = lp2(1);
    let dbg = {}, lastAf = null, Ur = o.Ur && o.Ur.length === 3 ? o.Ur.slice() : null, UrT = Ur ? 30 : 0, ssR = 0; // Ur : gravité apparente moyenne en ligne droite (test-86), UrT : secondes apprises
    // état d'un trajet
    let active = false, lTs = 0, spd = 0, lean = 0, leanU = 0, lss = 0, ssm = 0, dlt = 0, lssP = 0, rr = 0, looseT = 0, looseS = 0, lastB = null;
    let brkAT = 0, gBase = 0, looseMs = 0, rideMs = 0, vibSum = 0, vibN = 0, gAcc = 0, gAccT = 0, gAccN = 0, spP = null, spPT = 0;
    const gH = [], wB = [], bH = [], oH = [], rH = [], dH = [], aB = [];

    function gpsLean(n, ms) { const v = gH.filter(h => n - h[0] <= ms).map(h => h[1]).sort((p, q) => p - q); return v.length ? v[Math.floor(v.length / 2)] : null; }
    function leanCap(n) { const c = gpsLean(n, 3000); return c == null ? 12 : c < 4 ? 5 : Math.min(62, c * 1.15 + 8); }
    // axe de roulis (test-66) : direction de rotation du téléphone qui accompagne les changements de l'angle d'équilibre.
    // Covariance entre la rotation perpendiculaire à la verticale et la variation de l'angle d'équilibre : les vibrations
    // et le tangage (bosses, freinages) ne sont pas liés au virage, ils s'annulent ; le sens de l'axe sort tout seul.
    function learnAxis(gp, dLr, dt) {
      if (Math.abs(dLr) > 3.5) return; // > 200 °/s : mesure aberrante
      const k = Math.exp(-dt / 120); // mémoire ~2 min de conduite
      for (let i = 0; i < 3; i++) cv[i] = cv[i] * k + gp[i] * dLr * dt;
      nn = nn * k + dLr * dLr * dt;
      const m = Math.hypot(cv[0], cv[1], cv[2]);
      if (m > 1e-6) fAx = [cv[0] / m, cv[1] / m, cv[2] / m];
    }
    // test-66 : l'axe avant est mesuré directement quand la moto accélère ou freine en ligne droite (l'accéléromètre
    // penche vers l'avant/l'arrière, le GPS donne le sens). Il ne se mélange plus au tangage qui accompagne les virages
    // (cause d'un excès de 5 à 8° en virage serré). La covariance ne sert plus qu'à confirmer le sens du roulis.
    function learnFwd(af, A, n, dt, F = fw, upd = x => { fwN = x; }, N = fwN) {
      if (!gAccN || n - gAccN > 1500 || Math.abs(gAcc) < .7) return;
      let g4 = 0; for (const q of gH) if (n - q[0] <= 3000) g4 = Math.max(g4, Math.abs(q[1])); if (g4 > 4) return;
      const d = af[0] * A[0] + af[1] * A[1] + af[2] * A[2], hz = [af[0] - d * A[0], af[1] - d * A[1], af[2] - d * A[2]], m = Math.hypot(hz[0], hz[1], hz[2]);
      if (m < .3 * Math.abs(gAcc) || m > 3 * Math.abs(gAcc) + 1) return; // ne ressemble pas à l'accélération vue par le GPS
      const s = gAcc > 0 ? 1 : -1, k = Math.exp(-dt / 600);
      for (let i = 0; i < 3; i++) F[i] = F[i] * k + s * hz[i] * dt; // pondéré par l'accélération : le bruit s'annule
      upd(N * k + Math.abs(gAcc) * dt);
    }
    function rollAxis(A, orig) {
      const F = orig ? fwB : fw, FN = orig ? fwNB : fwN; // orig : calcul test-97 (sert au détecteur « téléphone qui bouge »)
      if (AX2 && Uv && !orig) A = Uv; // l'axe de roulis est perpendiculaire à la verticale de la MOTO, pas à la gravité apparente (qui bascule en accélération)
      if (FN > 4) { // ~2 s d'accélération franche (2 m/s²)
        const m0 = Math.hypot(F[0], F[1], F[2]);
        if (m0 > .5 * FN) { // mesures cohérentes entre elles
          const d = (F[0] * A[0] + F[1] * A[1] + F[2] * A[2]) / m0; let x = [F[0] / m0 - d * A[0], F[1] / m0 - d * A[1], F[2] / m0 - d * A[2]];
          const mx = Math.hypot(x[0], x[1], x[2]); if (mx > .5) { x = x.map(v => v / mx);
            // sens du roulis : donné par la covariance si elle est nette, sinon convention Android (pencher à gauche = rotation négative autour de l'avant)
            const c = cv[0] * x[0] + cv[1] * x[1] + cv[2] * x[2], cm = Math.hypot(cv[0], cv[1], cv[2]);
            const sg = cm > 1e-6 && Math.abs(c) > .5 * cm && nn > .1 ? Math.sign(c) : -1;
            return x.map(v => v * sg); }
        }
      }
      return axOk() ? fAx : null;
    }
    const axOk = () => fAx && nn > .25;

    function resetRide() {
      wBu = wBi; gAcc = 0; gAccT = 0; gAccN = 0; spP = null; spPT = 0;
      brkAT = 0; gBase = 0; lTs = 0; spd = 0; lean = 0; leanU = 0; lss = 0; ssm = 0; dlt = 0; lssP = 0; rr = 0; looseT = 0; looseS = 0; lastB = null;
      looseMs = 0; rideMs = 0; vibSum = 0; vibN = 0;
      gH.length = wB.length = bH.length = oH.length = rH.length = dH.length = aB.length = 0; wBi = 0;
      fG.reset(); fA.reset(); fD.reset(); fW.reset(); ssR = 0; axP = null; Uv = null; fzR.reset(); fzP.reset(); fzD.reset(); fbR.reset(); fbP.reset(); fbD.reset(); phG = 0; cOff = 0; mfOn = false; zEq = 0; hR = hY = null; cXY = 0; cXX = cYY = 1e-6; coh = 0; kS = 0; leanB = 0; wMF = 0; wSt = 0; sQ = 0; ssmO = 0; lssO = 0; nuS = .1; zdG = 0; vI = 0; vOff = null; vAb = 0; vEst = 0; vFix = null; vH.length = 0; LC.fill(0); vLag = L0; gapT = 0; if (UrT < 20) { Ur = null; UrT = 0; } /* 07/11 : référence « moto droite » bien apprise = gardée d'un trajet à l'autre */
    }

    // x, y, z : accélération incluant la gravité (m/s², vers le haut) ; al, be, ga : rotationRate du navigateur (°/s) ; n : ms
    function motion(x, y, z, al, be, ga, n) {
      const gap = lTs && n - lTs > 500; const dt = lTs ? Math.max(.001, Math.min(.2, (n - lTs) / 1000)) : .016; lTs = n; if (gap) gapT = n; // test-120 : trou de capteurs (appli en arrière-plan, appel)
      // vibrations mesurées (écart entre le signal brut et le signal filtré) : pour le conseil de fin de trajet
      const af = fA.step([x, y, z], dt); lastAf = af;
      const hr = Math.hypot(x - af[0], y - af[1], z - af[2]);
      if (active && spd >= 15) { vibSum += hr; vibN++; }
      const h = Math.hypot(af[0], af[1], af[2]);
      // direction de la gravité apparente, filtrée plus fort (1 Hz) pour reconnaître un téléphone en main (balancement lent)
      const ad1 = fD.step([x, y, z], dt), hd1 = Math.hypot(ad1[0], ad1[1], ad1[2]);
      if (active && hd1 > 4) { aB.push([n, ad1[0] / hd1, ad1[1] / hd1, ad1[2] / hd1]); while (aB.length && n - aB[0][0] > 1500) aB.shift(); }
      if (h > 6 && h < 14) {
        const v = [af[0] / h, af[1] / h, af[2] / h];
        if (!Ug) Ug = U ? U.slice() : v;
        else { const k = Math.min(.05, .36 * dt); Ug = Ug.map((q, i) => q * (1 - k) + v[i] * k); const m = Math.hypot(Ug[0], Ug[1], Ug[2]); Ug = Ug.map(q => q / m); }
      }
      const gv = fG.step([(be || 0) * R2, (ga || 0) * R2, (al || 0) * R2], dt);
      if (!active || !U) return;
      if (!Uv) Uv = U;
      if (VE) { let aF = 0; // accélération le long de l'axe avant (perpendiculaire à la verticale moto), m/s²
        if (fwN > 4) { const m0 = Math.hypot(fw[0], fw[1], fw[2]); if (m0 > .5 * fwN) { const d = (fw[0] * Uv[0] + fw[1] * Uv[1] + fw[2] * Uv[2]) / m0;
          const f = [fw[0] / m0 - d * Uv[0], fw[1] / m0 - d * Uv[1], fw[2] / m0 - d * Uv[2]], mf = Math.hypot(f[0], f[1], f[2]);
          if (mf > .5) aF = (af[0] * f[0] + af[1] * f[1] + af[2] * f[2]) / mf - vAb; } }
        vI += aF * dt; vH.push([n, vI]); while (vH.length && n - vH[0][0] > 3500) vH.shift();
        if (vOff != null) vEst = Math.max(0, vOff + vI); }
      { const A0 = Ug && (Ug[0] * U[0] + Ug[1] * U[1] + Ug[2] * U[2]) < .985 ? Ug : U;
        /* test-120 : l'axe avant servant à l'axe de roulis et à la vitesse est appris perpendiculairement à la verticale MOTO (Uv) ;
           le détecteur de freinage garde l'apprentissage d'origine (fwB), sinon un téléphone tenu en main « freine » sans arrêt
           (ses basculements passent pour des freinages) et l'alerte « téléphone qui bouge » ne part plus. */
        if (AX2) { learnFwd(ad1, Uv, n, dt); learnFwd(ad1, A0, n, dt, fwB, x => { fwNB = x; }, fwNB); }
        else { learnFwd(ad1, A0, n, dt); learnFwd(ad1, A0, n, dt, fwB, x => { fwNB = x; }, fwNB); } }
      if (spd < 15) { lean *= .9; leanU *= .9; lss *= .9; ssm *= .9; dlt *= .9; ssmO *= .9; lssO *= .9; dH.length = 0; mfOn = false; return; }
      rideMs += dt * 1000;
      const A = Ug || U, w0 = gv[0] * A[0] + gv[1] * A[1] + gv[2] * A[2];
      // dérive du gyroscope : apprise quand le GPS voit une ligne droite, puis retirée
      { const gl = gpsLean(n, 2500); if (gl != null && gl < 2 && Math.abs(w0 - wBi) < .15) wBi = wBi * (1 - .03 * dt) + w0 * .03 * dt; }
      /* test-71 : lacet mesuré autour de la gravité apparente INSTANTANÉE (accéléromètre filtré à 2 Hz), puis sin(angle) = vitesse × lacet / g.
         Avant : axe A qui suit la gravité apparente avec ~3 s de retard → +3 à +6° en entrée de virage (mauvais repère au moment du pic). */
      let wF0 = w0, wFo = w0; if (YU && lastAf) { let fv = lastAf;
        { const h0 = Math.hypot(fv[0], fv[1], fv[2]); if (h0 > 6 && h0 < 16) wFo = (gv[0] * fv[0] + gv[1] * fv[1] + gv[2] * fv[2]) / h0; } // lacet test-97 (pour le détecteur)
        // test-120 : on retire la composante avant/arrière de la gravité apparente (freinage, accélération) : sinon la vitesse de roulis
        // fuit dans le lacet (× sin du basculement, ~0,3 à 3 m/s²) pendant les entrées de virage freinées
        if (YL && axP) { const d = fv[0] * axP[0] + fv[1] * axP[1] + fv[2] * axP[2]; fv = [fv[0] - d * axP[0], fv[1] - d * axP[1], fv[2] - d * axP[2]]; }
        const hf = Math.hypot(fv[0], fv[1], fv[2]); if (hf > 6 && hf < 16) wF0 = (gv[0] * fv[0] + gv[1] * fv[1] + gv[2] * fv[2]) / hf; }
      { const gl = gpsLean(n, 2500); if (gl != null && gl < 2 && Math.abs(wF0 - wBu) < .15) wBu = wBu * (1 - .03 * dt) + wF0 * .03 * dt; }
      const vm = VE && vOff != null && n - spPT < 2500 ? vEst : spd / 3.6, /* test-120 (relecture) : GPS perdu → la vitesse intégrée dériverait sans limite */ w = w0 - wBi, wF = YU ? wF0 - wBu : w;
      const rat = vm * wF / 9.81, raw = Math.asin(Math.max(-.883, Math.min(.883, rat))) / R2;
      // détecteur « téléphone qui bouge » : mêmes entrées qu'en test-97 (vitesse GPS, lacet non projeté)
      const ratO = (spd / 3.6) * (YU ? wFo - wBu : w) / 9.81, rawO = Math.asin(Math.max(-.883, Math.min(.883, ratO))) / R2;
      const kl = Math.min(1, dt / LT);
      /* test-71 : on lisse d'abord le rapport vitesse × lacet / g, PUIS on convertit en angle. Avant, on lissait les angles déjà
         convertis : avec le bruit du gyroscope, l'arcsinus gonfle plus vers le haut que vers le bas (+3 à +6° en virage). */
      /* 07/11 : téléphone sur le GUIDON. Les corrections de direction (0,5–3 Hz) s'ajoutent au lacet de la moto et faisaient
         saturer vitesse × lacet / g (sauts de ±62°). Une moto ne change pas son angle d'équilibre de plus de ~1,2 par seconde
         (en sinus) : la variation du rapport est bornée, puis lissée. ssR = même rapport lissé sur ~1,5 s (sert à reconnaître la ligne droite). */
      const ratL = Math.max(-.85, Math.min(.85, rat)), sl = SL * dt;
      ssR += (Math.max(-.85, Math.min(.85, ratO)) - ssR) * Math.min(1, dt / LR);
      if (SM) { ssm += Math.max(-sl, Math.min(sl, (ratL - ssm) * kl)); lss = Math.asin(Math.max(-.883, Math.min(.883, ssm))) / R2; } else lss += (raw - lss) * kl;
      { const rO = Math.max(-.85, Math.min(.85, ratO)); ssmO += Math.max(-sl, Math.min(sl, (rO - ssmO) * kl)); lssO = Math.asin(Math.max(-.883, Math.min(.883, ssmO))) / R2; } // test-97 (détecteur, sens de l'axe) // angle d'équilibre lissé (~0,25 s : le bruit du lacet est multiplié par la vitesse)
      /* test-86 : la référence « moto droite » est réapprise en roulant. En ligne droite à vitesse stable (GPS droit, ni freinage ni
         accélération), la gravité apparente vue par le téléphone EST la verticale de la moto. Si la calibration a été faite sur la béquille
         latérale (moto penchée de 5 à 8°), l'angle du pilote (dlt) était faux d'autant et gonflait un côté de 5 à 10°. */
      { const gl2 = gpsLean(n, 2500), brk2 = gAccT && n - gAccT < 3000;
        if (lastAf && gl2 != null && gl2 < 1.5 && !brk2 && spd >= RV && Math.abs(ssR) < .07) { // 07/11 : ligne droite = GPS droit + lacet lissé ~0 (sin 4°), plus tolérant aux coups de guidon
          const hf = Math.hypot(lastAf[0], lastAf[1], lastAf[2]);
          if (hf > 8 && hf < 11.5) { const v = [lastAf[0] / hf, lastAf[1] / hf, lastAf[2] / hf], k = Math.min(.05, dt / 20);
            Ur = Ur ? Ur.map((q, i) => q * (1 - k) + v[i] * k) : v; const m = Math.hypot(Ur[0], Ur[1], Ur[2]); Ur = Ur.map(q => q / m); UrT += dt; } } }
      const UR = Ur && UrT > 8 && ((Ur[0] * U[0] + Ur[1] * U[1] + Ur[2] * U[2]) > .966 || UrT > 20) ? Ur : U; // 07/11 : au-delà de 20 s de ligne droite, on la croit même loin de la calibration (béquille) // appris sur 8 s de ligne droite et pas à plus de 15° de la calibration
      Uv = UR;
      const gp = [gv[0] - w0 * A[0], gv[1] - w0 * A[1], gv[2] - w0 * A[2]];
      const dL = (lssO - lssP) / dt; lssP = lssO; learnAxis(gp, dL * R2, dt);
      const ax = rollAxis(A);
      axP = ax;
      rr = ax ? (AX2 ? gv[0] * ax[0] + gv[1] * ax[1] + gv[2] * ax[2] : gp[0] * ax[0] + gp[1] * ax[1] + gp[2] * ax[2]) / R2 : 0; // °/s (déjà filtré)
      if (ANC && ax) {
        /* test-120 : le téléphone tourne avec le guidon autour de la colonne inclinée : chaque correction donne à la fois du roulis
           (× -sin chasse) et du lacet (× cos chasse), rapides et CORRÉLÉS. Un bruit de capteur est décorrélé d'un axe à l'autre.
           Cohérence (corrélation des parties rapides, > 0,6 Hz) = présence des corrections de guidon ; la part du roulis expliquée
           par le lacet rapide (régression) est retirée (annulation adaptative de bruit). */
        const kh = Math.min(1, dt / HPT); if (hR == null) { hR = rr; hY = wF / R2; }
        hR += (rr - hR) * kh; hY += (wF / R2 - hY) * kh; const xr = rr - hR, xy = wF / R2 - hY, kc = Math.min(1, dt / 4);
        cXY += (xr * xy - cXY) * kc; cXX += (xr * xr - cXX) * kc; cYY += (xy * xy - cYY) * kc;
        coh = cXY / Math.sqrt(cXX * cYY + 1e-9); kS = Math.max(-1, Math.min(1, cXY / (cYY + 1e-6)));
        const wc = Math.max(0, Math.min(1, (Math.abs(coh) - .3) / .3)); // n'agit que si la corrélation est nette
        wSt += (wc - wSt) * Math.min(1, dt / 3); sQ = Math.sqrt(Math.max(0, cXX * (1 - coh * coh))); // bruit de roulis rapide non expliqué par le guidon (°/s)
        if (ANC & 1) rr -= wc * kS * xy; }
      /* test-71 : angle de la MOTO, pas de l'ensemble moto + pilote. La formule vitesse × lacet donne l'inclinaison de l'ensemble.
         Quand le pilote se penche vers l'intérieur, la moto penche moins (la centrale d'une moto, ex. Z H2, mesure la moto seule).
         L'écart se voit dans l'accéléromètre : la gravité apparente penche sur le côté par rapport à la position calibrée « moto droite » (U).
         ax est l'axe de roulis (sens : rotation positive = pencher à gauche) ; gauche = ax × U. */
      if (BC && ax && lastAf && Math.abs(lss) > 8) { // virage franc seulement : en ligne droite, le freinage fausserait la mesure
        const Y = [ax[1] * UR[2] - ax[2] * UR[1], ax[2] * UR[0] - ax[0] * UR[2], ax[0] * UR[1] - ax[1] * UR[0]];
        const fu = lastAf[0] * UR[0] + lastAf[1] * UR[1] + lastAf[2] * UR[2], fy = lastAf[0] * Y[0] + lastAf[1] * Y[1] + lastAf[2] * Y[2];
        const d0 = fu > 4 ? Math.atan2(fy, fu) / R2 : 0, lim = Math.min(12, Math.abs(lss) * .35); // le pilote ne change pas l'angle de plus d'un tiers
        dlt += (Math.max(-lim, Math.min(lim, d0)) - dlt) * Math.min(1, dt / .6);
      } else dlt -= dlt * Math.min(1, dt / .4);
      const sg = 1, ok = !!ax;
      // téléphone tenu en main ou mal fixé : le gyroscope (filtré) s'agite alors que le GPS ne voit aucun virage
      wB.push([n, fW.step(w, dt)]); while (wB.length && n - wB[0][0] > 1500) wB.shift();
      let wm = 0; for (const q of wB) wm += q[1]; wm /= wB.length;
      let wv = 0; for (const q of wB) wv += (q[1] - wm) ** 2; const wsd = Math.sqrt(wv / wB.length);
      const S = SENS[sens];
      if (Math.abs(leanU) > 12 * S) { const s2 = Math.sign(leanU); if (!rH.length || rH[rH.length - 1][1] !== s2) rH.push([n, s2]); }
      while (rH.length && n - rH[0][0] > 4000) rH.shift();
      let g4 = 0; for (const q of gH) if (n - q[0] <= 4500) g4 = Math.max(g4, q[1]);
      // dispersion de la gravité apparente sur 1,5 s (degrés) : quasi nulle sur un support, même en virage
      /* 07/11 : on retire d'abord la composante avant/arrière (axe de roulis = axe avant) : un freinage ou une accélération fait basculer
         la gravité apparente vers l'avant sans que le téléphone bouge (fausse alerte avant chaque virage, le GPS ayant ~1-2 s de retard). */
      const axD = AX2 ? rollAxis(A, true) : ax; // détecteur : axe calculé comme en test-97 (test-120 : fonction de sécurité laissée inchangée)
      const pq = q => { if (!axD) return [q[1], q[2], q[3]]; const d = q[1] * axD[0] + q[2] * axD[1] + q[3] * axD[2], r = [q[1] - d * axD[0], q[2] - d * axD[1], q[3] - d * axD[2]], m = Math.hypot(r[0], r[1], r[2]) || 1; return [r[0] / m, r[1] / m, r[2] / m]; };
      let ad = 0; if (aB.length > 10) { const aP = aB.map(pq); let mx = 0, my = 0, mz = 0; for (const q of aP) { mx += q[0]; my += q[1]; mz += q[2]; } const mn = Math.hypot(mx, my, mz) || 1; mx /= mn; my /= mn; mz /= mn;
        let sq = 0; for (const q of aP) { const c = Math.max(-1, Math.min(1, q[0] * mx + q[1] * my + q[2] * mz)); sq += Math.acos(c) ** 2; } ad = Math.sqrt(sq / aP.length) / R2; }
      let adR = 0; if (aB.length > 10) { let mx = 0, my = 0, mz = 0; for (const q of aB) { mx += q[1]; my += q[2]; mz += q[3]; } const mn = Math.hypot(mx, my, mz) || 1; let sq = 0; for (const q of aB) { const c = Math.max(-1, Math.min(1, (q[1] * mx + q[2] * my + q[3] * mz) / mn)); sq += Math.acos(c) ** 2; } adR = Math.sqrt(sq / aB.length) / R2; }
      const adP = ad; ad = Math.max(adP * 1.8, Math.min(adR, adP * 2.5)); // téléphone en main : bouge dans tous les sens ; freinage : surtout vers l'avant
      if (o.debug) dbg = { brkAT, gAccT, dlt, wsd, ad, adR, adP, rh: rH.length, g4, lss, rr, raw, ok: !!ok, fwN, fwM: Math.hypot(fw[0], fw[1], fw[2]), ax: ax && ax.map(v => +v.toFixed(2)) };
      // mesures sur le banc d'essai (p95, ligne droite) : support avec fortes vibrations ad ≈ 3-3,7° ; téléphone en main ad ≈ 7-8°
      // 07/11 : freinage / accélération vus directement par l'accéléromètre le long de l'axe avant appris (le GPS a 1-2 s de retard)
      if (fwNB > 4) { const m0 = Math.hypot(fwB[0], fwB[1], fwB[2]); if (m0 > .5 * fwNB) { const aF = (af[0] * fwB[0] + af[1] * fwB[1] + af[2] * fwB[2]) / m0, aU = (af[0] * A[0] + af[1] * A[1] + af[2] * A[2]), fu = (fwB[0] * A[0] + fwB[1] * A[1] + fwB[2] * A[2]) / m0;
        if (Math.abs(aF - aU * fu) > 1.5) brkAT = n; } }
      // sans axe avant fiable : un freinage franc fait grossir la gravité apparente (√(g² + a²)), alors qu'un téléphone en main ne la change pas
      { const hm = Math.hypot(ad1[0], ad1[1], ad1[2]); if (!gBase) gBase = hm; if (Math.abs(lssO) < 4) gBase += (hm - gBase) * Math.min(1, dt / 15); if (hm - gBase > .3) brkAT = n; }
      const brk = (gAccT && n - gAccT < 3000) || (brkAT && n - brkAT < 2000); // freinage ou accélération franche (GPS ou accéléromètre)
      /* 07/11 : un vrai virage (lacet soutenu sur ~1,5 s, sin > 0,14 ≈ 8°) n'est pas un téléphone tenu en main : le GPS a ~2 s de retard
         en entrée de virage, l'alerte se déclenchait à tort et bloquait l'angle à 5° pendant 20 s. */
      const shaky = !brk && Math.abs(ssR) < .14 && (ad > 5.5 * S || (wsd > .35 * S && ad > 4 * S) || (rH.length >= 4 && ad > 4.5 * S)) && gH.length && g4 < 4;
      // il faut que ça dure (0,8 s) : une bosse ou une rafale de vent ne suffit pas
      looseS = shaky ? looseS + dt : Math.max(0, looseS - dt * 2);
      if (looseS > .8) { looseT = n; looseMs += dt * 1000; }
      // filtre complémentaire : roulis intégré (court terme) + angle d'équilibre (long terme, constante 1,2 s)
      const K = ok ? KT / (KT + dt) : 0;
      const lb = lss - BC * dlt; // angle d'équilibre ramené à la moto
      let t = ok ? K * (lean + sg * rr * dt) + (1 - K) * lb : lean + (lb - lean) * Math.min(1, dt * 6);
      const IMM = MF && (ANC & 8); let tB = 0, tPre = 0;
      if (IMM) { tB = ok ? K * (leanB + rr * dt) + (1 - K) * lb : leanB + (lb - leanB) * Math.min(1, dt * 6); }
      if (MF) {
        /* test-120 : fusion « à retard assorti ». Le rapport vitesse × lacet / g (NON écrêté : écrêter un signal très bruité
           l'écrase vers 0) passe par un passe-bas raide ; le roulis intégré du gyroscope passe par le MÊME filtre. Leur écart
           (décalage lent du gyroscope) est donc mesuré sans retard relatif ; angle = roulis intégré + décalage. */
        if (!mfOn) { fzR.reset(); fzP.reset(); fzD.reset(); fbR.reset(); fbP.reset(); fbD.reset(); phG = 0; cOff = lean; cA = cB = lean; vA = vB = 1; leanB = lean; mfOn = true; }
        phG += rr * dt;
        let d0r = 0;
        if (ax && lastAf) { const Y = [ax[1] * UR[2] - ax[2] * UR[1], ax[2] * UR[0] - ax[0] * UR[2], ax[0] * UR[1] - ax[1] * UR[0]];
          const fu = lastAf[0] * UR[0] + lastAf[1] * UR[1] + lastAf[2] * UR[2], fy = lastAf[0] * Y[0] + lastAf[1] * Y[1] + lastAf[2] * Y[2];
          d0r = fu > 4 ? Math.atan2(fy, fu) / R2 : 0;
          /* téléphone au guidon : en virage il est braqué de δ ≈ empattement / rayon autour de la colonne inclinée ; la gravité apparente
             lui paraît alors penchée de -sin(chasse)·δ. On ajoute ce terme quand le guidon est détecté (cohérence roulis/lacet). */
          if (LS && vm > 3) d0r += wSt * LS * wF / vm / R2; }
        /* mesure robuste (Huber) : on compare le rapport à celui que prédit l'état courant (angle moto + écart pilote, suivi par le
           gyroscope). Le bruit symétrique du guidon passe intact (pas de biais) ; un rapport impossible (vitesse GPS périmée après un
           fort freinage, saut de vitesse) est borné à HK × l'échelle robuste du bruit. */
        let rIn = Math.max(-RCL, Math.min(RCL, rat));
        if (HK) { const pr = Math.sin((lean + zdG) * R2), nu = rIn - pr, H = Math.min(HX, Math.max(HM, HK * nuS));
          nuS += (Math.min(Math.abs(nu), 2.5 * nuS + .02) - nuS) * Math.min(1, dt / 2);
          rIn = pr + Math.max(-H, Math.min(H, nu)); }
        const zr = fzR.step(rIn, dt), zp = fzP.step(phG, dt), zd = fzD.step(d0r, dt);
        zEq = Math.asin(Math.max(-.9, Math.min(.9, zr))) / R2;
        const lim = Math.min(12, Math.abs(zEq) * .35), wD = Math.max(0, Math.min(1, (Math.abs(zEq) - 4) / 4));
        zdG = BC * wD * Math.max(-lim, Math.min(lim, zd));
        const zb = zEq - zdG;
        const frz = Math.abs(zr) > ZF; // rapport filtré impossible (> sin 64°) : vitesse GPS périmée ou fausse → on garde le décalage
        if (!DUAL) { if (!frz) cOff += (zb - zp - cOff) * Math.min(1, dt / TC); t = phG + cOff; }
        else {
          /* deux voies : filtre raide (contre les corrections de guidon, mais le gyroscope est intégré plus longtemps) et filtre léger
             (peu de retard, meilleur quand le bruit est blanc). Chaque voie estime le décalage du gyroscope ; on les combine selon
             l'inverse de la variance de leurs innovations (la voie la moins bruitée compte le plus). */
          const zrB = fbR.step(rIn, dt), zpB = fbP.step(phG, dt), zdB = fbD.step(d0r, dt);
          const zeB = Math.asin(Math.max(-.9, Math.min(.9, zrB))) / R2, limB = Math.min(12, Math.abs(zeB) * .35), wDB = Math.max(0, Math.min(1, (Math.abs(zeB) - 4) / 4));
          const zbB = zeB - BC * wDB * Math.max(-limB, Math.min(limB, zdB));
          const eA = zb - zp - cA, eB = zbB - zpB - cB, kv = Math.min(1, dt / TV);
          vA += (eA * eA - vA) * kv; vB += (eB * eB - vB) * kv;
          if (!frz) cA += eA * Math.min(1, dt / TC); if (Math.abs(zrB) <= ZF) cB += eB * Math.min(1, dt / TCB);
          let wA = 1 / Math.max(.01, vA), wB2 = 1 / Math.max(.01, vB);
          if (ANC & 2) { wA = Math.max(0, Math.min(1, (Math.abs(coh) - .2) / .3)); wB2 = 1 - wA; } // guidon détecté : voie raide ; sinon voie légère
          cOff = (wA * cA + wB2 * cB) / (wA + wB2); t = phG + cOff; }
        if (IMM) { // modèles multiples : guidon détecté (cohérence) → fusion assortie ; sinon filtre complémentaire d'origine
          wMF += (Math.max(0, Math.min(1, (Math.abs(coh) - .2) / .3)) - wMF) * Math.min(1, dt / 2);
          t = wMF * t + (1 - wMF) * tB; if (gapT && n - gapT < 4000) t = tB; /* test-120 (relecture) : après un trou de capteurs, filtre d'origine pendant 4 s (la fusion assortie partait à ±60°) */ tPre = t; }
      }
      // ligne droite confirmée par le GPS pendant 3 s : on ramène doucement vers 0 (dérive, route abîmée, vent)
      { let gm = null; for (const q of gH) if (n - q[0] <= 3000) gm = Math.max(gm == null ? 0 : gm, Math.abs(q[1]));
        if (gm != null && gm < 2.5 && Math.abs(lss) < 6 && gH.length && n - gH[0][0] >= 2500) t -= t * Math.min(1, dt / 1.5); } // le gyroscope ne voit pas de virage non plus (le GPS a ~2 s de retard)
      const mx = 90 * dt; t = Math.max(lean - mx, Math.min(lean + mx, t));
      const cap = looseT && n - looseT < 20000 ? leanCap(n) : 62;
      lean = Math.max(-cap, Math.min(cap, t));
      if (IMM) leanB = tB + (lean - tPre); // mêmes corrections (retour à 0 en ligne droite, bornes) que la sortie
      if (MF) { const dC = lean - phG - cOff; cOff += dC; cA += dC; cB += dC; if (o.debug) { dbg.vA = vA; dbg.vB = vB; dbg.coh = coh; dbg.kS = kS; dbg.sQ = sQ; dbg.wSt = wSt; dbg.wMF = wMF; dbg.vEst = vEst * 3.6; dbg.vLag = vLag; dbg.zEq = zEq; dbg.zdG = zdG; dbg.cOff = cOff; dbg.phG = phG; dbg.nuS = nuS; } }
      leanU = Math.max(-62, Math.min(62, leanU + (rawO - leanU) * Math.min(1, dt * 6)));
      dH.push([n, lean]); while (dH.length && n - dH[0][0] > 400) dH.shift();
    }

    const hv = (a, b) => { const r = R2, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r, x = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
    const br = (q, w) => { const R = R2, y = Math.sin((w[1] - q[1]) * R) * Math.cos(w[0] * R), x = Math.cos(q[0] * R) * Math.sin(w[0] * R) - Math.sin(q[0] * R) * Math.cos(w[0] * R) * Math.cos((w[1] - q[1]) * R); return Math.atan2(y, x) / R; };
    // position GPS : vitesse en m/s, cap en degrés (null si absent), n en ms
    function gps(lat, lng, speed, heading, n) {
      const pt = [lat, lng], sp = Math.max(0, speed || 0);
      let hd = null;
      if (heading != null && !isNaN(heading) && sp > 4) hd = heading;
      else if (lastB && hv(lastB, pt) * 1000 >= Math.max(20, sp * 1.5)) { hd = br(lastB, pt); lastB = pt; }
      if (!lastB) lastB = pt;
      if (hd != null) {
        bH.push([n, hd]); while (bH.length && n - bH[0][0] > 8000) bH.shift();
        let ob = null; for (let i = bH.length - 2; i >= 0; i--) if (n - bH[i][0] >= 2000) { ob = bH[i]; break; }
        if (ob) {
          let d = hd - ob[1]; d = ((d + 540) % 360) - 180;
          oH.push(d * R2 / ((n - ob[0]) / 1000)); while (oH.length > 3) oH.shift();
          const md = oH.length < 3 ? 0 : oH.slice().sort((p, q) => p - q)[1], g0 = sp < 4 ? 0 : Math.atan(sp * Math.abs(md) / 9.81) / R2;
          gH.push([n, Math.min(62, g0)]); while (gH.length && n - gH[0][0] > 6000) gH.shift();
        }
      }
      if (spP != null && n > spPT) { const a = (sp - spP) / ((n - spPT) / 1000); if (Math.abs(a) > 1) gAccT = n; gAcc = a; gAccN = n; }
      spP = sp; spPT = n;
      spd = sp * 3.6;
      if (VE) {
        const vAt = ms => { if (!vH.length) return vI; if (ms <= vH[0][0]) return vH[0][1]; for (let i = vH.length - 1; i > 0; i--) if (vH[i - 1][0] <= ms) { const a = vH[i - 1], b = vH[i], f = b[0] > a[0] ? (ms - a[0]) / (b[0] - a[0]) : 0; return a[1] + f * (b[1] - a[1]); } return vI; };
        if (vFix && n - vFix[0] > 500 && n - vFix[0] < 2500 && sp > 3) { // estimation du retard : la variation de vitesse GPS doit égaler celle de l'intégrale décalée de L
          const ds = sp - vFix[1]; let best = 0, bc = Infinity;
          for (let j = 0; j < LAGS.length; j++) { const L = LAGS[j] * 1000, e = ds - (vAt(n - L) - vAt(vFix[0] - L)); LC[j] = LC[j] * .97 + e * e; const c = LC[j] + .3 * (LAGS[j] - L0) ** 2; if (c < bc) { bc = c; best = j; } }
          vLag = LAGS[best]; }
        vFix = [n, sp];
        const ref = vAt(n - vLag * 1000);
        const e0 = vOff == null ? 0 : sp - (vOff + ref);
        if (vOff == null || sp < 3 || Math.abs(e0) > 2.5) vOff = sp - ref; /* désaccord franc (saut de vitesse, GPS perdu) : on reprend le GPS */ else { const e = e0; vOff += .4 * e; vAb -= .02 * e; vAb = Math.max(-1, Math.min(1, vAb)); } // vAb : biais (pente de la route, accéléromètre)
        vEst = Math.max(0, vOff + vI); }
    }

    // valeur à afficher : médiane des 0,4 dernières secondes (0 sous 15 km/h)
    function display() {
      if (spd < 15 || !dH.length) return 0;
      const v = dH.map(q => q[1]).sort((a, b) => a - b);
      return v[Math.floor(v.length / 2)];
    }

    return {
      motion, gps, display,
      start() { resetRide(); active = true; },
      stop() { active = false; },
      refU: () => (Ur && UrT >= 20 ? Ur.map(v => Math.round(v * 1e4) / 1e4) : null), // 07/11 : à sauvegarder pour le prochain lancement
      setU(u) { U = u && u.length === 3 ? u.slice() : null; Ug = U ? U.slice() : null; Ur = null; UrT = 0; fAx = null; nn = 0; cv.fill(0); fw.fill(0); fwN = 0; fwB.fill(0); fwNB = 0; Uv = null; axP = null; },
      setSens(s) { if (SENS[s]) sens = s; },
      get lean() { return lean; },
      get leanU() { return leanU; },
      get speed() { return spd; },
      get dbg() { return dbg; },
      // angle (°) entre la gravité actuelle (filtrée) et la position calibrée « moto droite » : ~90° moto couchée
      tilt() { if (!U || !lastAf) return 0; const h = Math.hypot(lastAf[0], lastAf[1], lastAf[2]); if (h < 4) return 0;
        const c = (lastAf[0] * U[0] + lastAf[1] * U[1] + lastAf[2] * U[2]) / h; return Math.acos(Math.max(-1, Math.min(1, c))) / R2; },
      // test-86 : « boîte noire » — valeurs internes pour comprendre un écart avec le tableau de bord de la moto
      // [angle affiché, angle d'équilibre, angle du pilote, rapport vitesse×lacet/g, km/h, inclinaison vue par le GPS, vitesse de roulis °/s, référence apprise (0/1), écart gravité/calibration °,
      //  test-120 : angle d'équilibre filtré (fusion assortie) °, cohérence roulis/lacet rapides (guidon, ~0,6-0,9 au guidon), gain guidon (≈ tan chasse = 0,46), retard GPS estimé (s), poids de la fusion « guidon » 0-1]
      snap() { const r1 = v => Math.round(v * 10) / 10, gl = gpsLean(lTs, 2500); return [r1(lean), r1(lss), r1(dlt), Math.round(ssm * 1000) / 1000, Math.round(spd), gl == null ? -1 : r1(gl), Math.round(rr), Ur && UrT > 8 && ((Ur[0] * U[0] + Ur[1] * U[1] + Ur[2] * U[2]) > .966 || UrT > 20) ? 1 : 0, r1(this.tilt()), r1(zEq), Math.round(coh * 100) / 100, Math.round(kS * 100) / 100, vLag, Math.round(wMF * 100) / 100]; },
      looseAt: n => !!looseT && n - looseT < 5000,
      rollAx: () => { const ax = rollAxis(Ug || U || [0, 0, 1]); return ax ? { a: ax.map(v => Math.round(v * 1e4) / 1e4), c: 1 } : null; },
      // bilan du trajet : part du temps où le téléphone bougeait, niveau moyen de vibrations (m/s²)
      stats: () => ({ looseMs: Math.round(looseMs), rideMs: Math.round(rideMs), loosePct: rideMs > 0 ? Math.round(100 * looseMs / rideMs) : 0, vib: vibN ? Math.round(10 * vibSum / vibN) / 10 : 0 })
    };
  }

  const api = { create, SENS: Object.keys(SENS), version: 'test-120' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MrLean = api;
})(typeof window !== 'undefined' ? window : this);
