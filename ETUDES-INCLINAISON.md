# Inclinaison : ce que disent les études, et ce qui a été appliqué dans MotoRoute (05/12/2026)

> Demande d'Elaid (05/12) : compiler les résultats des autres sur la mesure de l'inclinaison, en tirer une conclusion et la mettre dans l'application.
> Travail fait par Claude avec 3 agents spécialisés : un mathématicien (filtrage), un physicien (dynamique de la moto et du guidon), un expert du sport moto
> (tableaux de bord, applis, protocole d'essai), plus une relecture du code. Deux recherches documentaires lancées en plus ont été arrêtées avant leur rapport :
> les sources de la partie 2 ont été lues par Claude et par ces agents.
> Tout a été mesuré sur le banc d'essai du projet (`scripts/banc/`), sur 3 tirages (graines 1, 7, 13). **Rien n'est encore vérifié sur la vraie moto.**

## 1. En bref

1. **La méthode de MotoRoute est déjà celle des études** (filtre qui combine le gyroscope pour la réaction rapide et « vitesse × lacet » pour la correction lente,
   comme l'étude de Dresde présentée à l'IFZ en 2020). Le problème n'était pas le choix de la méthode, mais trois détails.
2. **Le max du trajet était trop exigeant.** L'appli ne retenait un angle comme max que s'il était tenu ~1,2 à 1,5 s. Sur une route sinueuse (virages de 2 à 3 s),
   cela faisait perdre **7,6° en moyenne** au max (jusqu'à 9° téléphone au guidon). C'est l'explication la plus probable de l'écart du 06/11
   (tableau de bord 32°/29° contre appli 27°/17°, l'écart le plus fort à droite, côté des virages courts en Algérie).
3. **Le guidon et le retard du GPS** retardaient le calcul dans les virages courts (pic sous-estimé de 3 à 4°) et faisaient bouger l'angle en ligne droite.
4. **Appliqué dans test-120** : max tenu 0,6 s au lieu de 1,2 s, et nouveau filtrage (version du mathématicien). Sur le banc, l'écart du max sur virages courts passe
   de −7,6° à −1,2°, et l'angle en ligne droite de 5,8° à 3,9° (p95).
5. **À faire sur la moto** : le protocole de la partie 7 (comparaison au tableau de bord sur 4 à 6 passages, sans toucher au réglage).

## 2. Ce que disent les études

| Source | Capteurs, emplacement | Méthode | Précision publiée | Ce que MotoRoute en tire |
|---|---|---|---|---|
| Stanglmayr, Bäumler, Büttner, Prokop — TU Dresden, International Motorcycle Conference (IFZ) 2020 | smartphone **sur la selle passager** ; référence : centrale ADMA (GeneSys) | filtre de Kalman : gyroscope pour le roulis ; angle d'équilibre par vitesse GPS × lacet sous 10°, par l'accéléromètre au-dessus (avec correction de largeur de pneu) | écart RMS 1,8° (≈ 2° typique) ; jusqu'à 3° en virage établi, moins de 6° en roulis rapide ; vitesse GPS fausse jusqu'à 31 km/h par moments | c'est la méthode de base de MotoRoute depuis test-50. Ils notent que le GPS à 1 Hz et le décalage dans le temps sont la plus grosse source d'erreur, et que le support doit amortir les vibrations (~18 Hz) |
| Maceira et al., Sensors 2021 | centrale inertielle (essais en **simulation** multicorps seulement) | 3 estimateurs : vitesse × lacet / g ; rapport des vitesses angulaires arctan(ω_y/ω_z) (sans vitesse) ; filtre de Kalman étendu, combinés par un poids | RMS sous 1° sur sol plat, ~2,5° sur route en pente ou dévers | la formule vitesse × lacet **sous-estime** l'angle réel (pneus épais, effet gyroscopique). Rapport gyroscopique : essayé par le physicien, gain modeste |
| Mimmo & Zanzi 2023 (arXiv 2302.06265) | centrale inertielle + GNSS, Kawasaki Ninja 400 sur circuit, pilote professionnel | pré-filtre « manœuvre coordonnée » (accéléromètre + GNSS) puis Kalman avec le gyroscope | biais moyen ~1,2°, écart-type ~4,6° (référence elle-même estimée) | même principe que la correction `dlt` de MotoRoute (l'accéléromètre corrige l'écart pneus/pilote) |
| Gelmini, Strada, Tanelli, Savaresi et al. (Politecnico di Milano) | centrale inertielle sur deux-roues | auto-calibrage des 3 angles de montage de la centrale en roulant | — | MotoRoute fait déjà la même chose : axe avant appris aux accélérations et freinages, référence « moto droite » réapprise en ligne droite |
| Brevet Bosch US 8 260 505 | gyroscope + vitesse de roue | deux méthodes combinées : rotations mesurées, et vitesse × lacet / g | la seconde suppose un rayon constant : en zigzag elle **exagère l'angle d'un facteur 1,5 à 2** et a un retard important | explique les sauts de ±62° vus le 06/11 (coups de guidon = zigzag rapide) et pourquoi la vitesse × lacet ne peut être qu'une correction lente |
| Brevet Hitachi US 2019/0271543 | capteurs d'un appareil mobile, sans calibrage spécial | « attitude de base » apprise quand la moto roule droit (vitesse, courbure) | — | c'est la référence « moto droite » réapprise de MotoRoute (test-86) |
| J.S. Held, « Validation of Equations for Motorcycle and Rider Lean » (essais au VBOX) | VBOX GPS + centrale | comparaison angle calculé / angle mesuré | l'angle réel de la moto est presque toujours **supérieur** à l'angle calculé (pneu sans largeur, pilote supposé aligné) | confirme qu'il faut l'angle de la moto, pas de l'ensemble (correction `dlt`) |
| Étude de conduite naturelle (38 motards, > 13 000 virages, PMC3256186) | motos instrumentées sur route ouverte | — | 65 à 73 % des virages ne dépassent pas 20° | ordre de grandeur réaliste pour les essais d'Elaid |
| Garmin (zūmo), EatSleepRIDE, Motobit | applis et GPS du commerce | calibrage manuel (Garmin, à refaire à chaque changement de support) ou automatique en roulant (EatSleepRIDE, Motobit) | EatSleepRIDE annonce ±3 % ; les autres ne publient rien | aucune appli ne publie d'écart contre un tableau de bord ; aucune étude ne teste un téléphone **au guidon** |

**Ce sur quoi les études s'accordent :**
- Avec un smartphone, on peut espérer **±2° en moyenne et 3 à 6° au pire** (Dresde 2020), sur un téléphone bien fixé au cadre ou à la selle.
- La formule vitesse × lacet ne sert qu'à **corriger lentement** le gyroscope : elle est en retard et s'emballe dès que la trajectoire ondule (brevet Bosch).
- L'angle que mesure une centrale de moto est l'angle du **châssis**, plus grand que l'angle calculé par vitesse × lacet (pneus larges, pilote) : il faut corriger avec l'accéléromètre.
- Le **retard et le bruit du GPS à 1 Hz** sont la première source d'erreur.
- Le cas d'Elaid (téléphone **au centre du guidon**, qui tourne avec la direction) n'est étudié nulle part : c'est pour ça que le banc du projet et l'essai sur la moto comptent.

## 3. Pourquoi l'appli et le tableau de bord de la Z H2 ne donnent pas le même chiffre

Classé du plus probable au moins probable, pour le cas d'Elaid (téléphone au centre du guidon, routes sinueuses, comparaison au max G/D du tableau de bord).

| Cause | Sens de l'écart | Ordre de grandeur | Statut |
|---|---|---|---|
| Max « tenu 1,2-1,5 s » dans l'appli contre pic au tableau de bord | appli trop faible, surtout virages courts | −5 à −9° (banc) | **corrigé dans test-120** (tenu 0,6 s) |
| Retard du calcul dans les virages courts (filtres + vitesse GPS en retard de 1 à 1,5 s) | appli trop faible | −3 à −4° (banc) | **corrigé dans test-120** (fusion à retard assorti, vitesse estimée) |
| Coups de guidon (le téléphone tourne avec la direction autour de la colonne inclinée de ~24,5°) | bruit, ±10° en ligne droite | p95 ligne droite 10° en guidon agité | **réduit dans test-120** (annulation par cohérence roulis/lacet) |
| La formule vitesse × lacet donne l'angle de l'ensemble moto + pilote, pas de la moto | appli trop faible si le pilote reste dans l'axe ; trop forte si le pilote se penche dedans | 2 à 5° | déjà corrigé depuis test-71 par l'accéléromètre (`dlt`) |
| Pneus larges (190/55 à l'arrière) : la moto penche plus que l'angle d'équilibre (Cossalter, éq. 1.76) | appli trop faible | +3 à +4° vers 30° (calcul du physicien) | en partie couvert par `dlt` ; correction directe **non appliquée** (voir partie 6) |
| Freinage en entrée de virage avec la vitesse GPS en retard | appli trop forte en entrée | 1 à 3° | réduit (vitesse estimée par l'accéléromètre) |
| Calibrage fait sur la béquille | un côté gonflé de 5 à 10° | — | déjà corrigé depuis test-86 (référence « moto droite » réapprise en ligne droite) ; **ne s'apprend pas sur route uniquement sinueuse** → calibrer moto droite |
| Dévers de la route | aucun : l'appli et la centrale mesurent toutes deux par rapport à la verticale | — | — |

Ce qu'on sait de la Z H2 (expert sport moto) : centrale Bosch (accélérations 3 axes, roulis, tangage) ; le lacet est calculé par le calculateur Kawasaki ;
le max gauche/droite existe (résumé de trajet Rideology, fonction max sur la Ninja H2). **Ni Bosch ni Kawasaki ne publient de précision ni la façon dont le max est filtré.**
Chez Honda (CBR1000RR-R), le max compte depuis le démarrage et s'efface au contact coupé ; chez Ducati, le pic reste affiché ~1,5 s.

Angles réalistes sur route ouverte : une étude de conduite naturelle (38 motards, plus de 13 000 virages) trouve que 65 à 73 % des virages ne dépassent pas 20°.
Les 32°/29° d'Elaid sont plausibles sur route sinueuse. Un écart de ~3° entre gauche et droite au tableau de bord est normal ; 10° dans l'appli signalait un défaut de l'appli.

## 4. Les avis des spécialistes

### Mathématicien (filtrage)
- **Axe de roulis** : il était calculé perpendiculairement à la gravité apparente « lente », qui bascule de ~16° en accélération → axe faux de ±10 à 13°, gain du gyroscope 0,94 au lieu de 1.
- **Écrêtage avant moyenne** (le rapport vitesse × lacet saturait à ±62° avec le bruit du guidon) → la moyenne était écrasée vers 0, constante de temps effective ~2,6 s : d'où le retard dans les virages courts.
- **Filtre complémentaire non assorti** : on mélangeait un gyroscope instantané et un angle d'équilibre en retard → biais pendant les transitions.
- **Proposé et appliqué** : même passe-bas (Butterworth ordre 4, 0,6 Hz) sur les deux voies, pour que leur retard s'annule ; mesure robuste (Huber) au lieu de l'écrêtage ;
  vitesse = intégrale de l'accélération avant recalée sur le GPS, avec le retard du GPS estimé en roulant ; détection des coups de guidon par la cohérence roulis/lacet rapides
  (le coefficient appris tombe sur tan 24,5° = 0,46, la chasse de la Z H2, sans l'avoir imposé) ; modèle « guidon » seulement quand le guidon est détecté.
- **Défaut ancien repéré, non corrigé** : le détecteur de freinage se déclenche parfois au premier freinage avant un virage quand le GPS est en retard, et fige l'angle. À reprendre à part.

### Physicien (dynamique)
- **Rapport des vitesses angulaires** : en virage établi, tan φ = ω_latéral / ω_vertical, sans la vitesse GPS (Maceira et al., Sensors 2021). Sur le guidon, ω_latéral n'est pas
  pollué par la direction (l'axe de colonne n'a pas de composante latérale). Essayé : gain modeste (erreur moyenne 2,73 → 2,56°), car ω_vertical, lui, est pollué.
- **Pneus épais** : la moto penche de arcsin(k·sin φ) de plus que l'ensemble, k = t/(h − t) ≈ 0,15 pour la Z H2 (Cossalter). Maceira et al. notent aussi que atan(v·lacet/g) **sous-estime** l'angle réel.
- **La correction `dlt` (accéléromètre) est physiquement juste** : c'est le principe de Mimmo & Zanzi 2023.
- **Guidon braqué** : le téléphone est incliné de sin(chasse) × braquage vers l'intérieur : +0,8° pour un rayon de 40 m, +2° pour 15 m.
- Le banc ne modélise ni les pneus épais, ni le bras de levier de l'accéléromètre, ni le tangage (freinage, bosses) : c'est le principal point faible réel du rapport gyroscopique.

### Expert sport moto (terrain)
- **Comparer la même chose** : le tableau de bord donne l'angle du châssis, très probablement le pic. L'appli doit comparer son pic, pas un max tenu longtemps (corrigé).
- **Calibrer sur plusieurs passages**, pas sur un seul trajet (à faire, voir partie 6).
- **Affichage sobre** : l'angle courant en petit ; « dernier virage 24° G » 2 à 3 s après chaque virage (comme Ducati) ; en fin de trajet, max G/D et nombre de virages au-delà de 20°.
  Pas d'alerte d'angle par défaut (elle pousserait à chercher l'angle).
- **Texte honnête** dans l'appli : « estimation à ±3° ; le tableau de bord mesure la moto seule ».

## 5. Ce qui a été appliqué (test-120)

| Fichier | Changement |
|---|---|
| `www/js/lean.js` (+ copie `docs/app/js/lean.js`) | nouveau filtrage (version du mathématicien) ; chaque nouveauté se coupe par une option de `create()` (`ax2`, `yl`, `ve`, `mf`, `anc`, `ls` à 0 = calcul test-97) ; version `test-120` |
| `www/js/lean.js` `snap()` | la boîte noire envoie 5 valeurs de plus : angle d'équilibre filtré, cohérence guidon, gain guidon (≈ 0,46 attendu), retard GPS estimé (s), poids du modèle « guidon » |
| `www/index.html` (+ `docs/app/index.html`) | max du trajet retenu s'il est tenu 0,6 s (fenêtre 0,8 s) au lieu de 1,2 s ; `S.leanAlgo = 4` (les anciens coefficients « Ma moto affichait un autre angle ? » sont effacés, ils correspondaient à l'ancien calcul) ; trajets marqués `lv: 4` |
| `www/js/inclinaison.js` (+ copie) | réglage gardé seulement pour les trajets `lv ≥ 4` ; colonnes de la boîte noire |
| `scripts/banc/banc-realiste.js` | nouveau parcours « sinueuse » à virages courts (3 scénarios, `GUIDON=courts`) |
| Corrections après relecture du code | GPS perdu (tunnel, précision > 50 m) : on revient à la vitesse GPS au lieu d'une vitesse intégrée qui dériverait ; après un trou de capteurs (appli en arrière-plan, appel), filtre d'origine pendant 4 s (sinon pics à ±60° sur le banc) ; retard GPS estimé remis à zéro à chaque trajet ; un trajet en cours sauvé par une ancienne version reste marqué `lv: 3`. Ces deux pics auraient pu aider une fausse alerte de chute (`ml ≥ 50` dans `index.html`) : après correction, le banc revient au niveau de test-97 (0 trajet sur 112 au-delà de 50° à tort) |

### Résultats sur le banc (moyenne de 3 tirages)

| Mesure | test-97 (avant) | Version du physicien (non retenue) | **test-120** |
|---|---|---|---|
| Erreur moyenne en virage, 11 parcours longs | 2,73° | 2,56° | **2,38°** |
| Pire 5 % des cas en virage | 7,4° | 6,8° | **6,5°** |
| Angle en ligne droite (p95) | 5,8° | 5,6° | **3,9°** |
| Pic par virage, virages courts au guidon (normal / pilote dans l'axe) | −3,3° / −3,7° | −2,5° / −3,1° | **+0,8° / +1,4°** |
| Max du trajet comme l'appli le retient, virages longs | −0,8° | — | **+1,3°** |
| Max du trajet comme l'appli le retient, virages courts | −7,6° | — | **−1,2°** |
| Ancien banc (`comparer.js`), 7 scénarios moto | référence | — | à ±0,3° près |
| Alerte « téléphone tenu en main » (voiture, téléphone en main) | 31 % | — | 31 % (inchangée) |

À savoir : sur les virages **longs** au guidon, test-120 surestime le pic de 2,6 à 3,2° sur le banc (le max retenu de +1,3° en moyenne).
Le banc injecte un bruit de gyroscope bien plus fort qu'un vrai téléphone, ce qui pénalise surtout le nouveau filtrage ; à confirmer sur la moto.
Les deux scénarios « voiture » de l'ancien banc ne sont plus comparables (le calcul estime le roulis du véhicule, ~0 pour une voiture, depuis test-71).

## 6. Ce qui n'a pas été appliqué, et pourquoi

- **Rapport gyroscopique et correction directe des pneus (physicien)** : gain plus faible que le filtrage retenu sur le banc, et le banc ne peut pas juger les pneus.
  À reprendre avec les vraies mesures : si, sur de longs virages stables, l'appli reste sous le tableau de bord d'un écart qui grandit avec l'angle, c'est l'effet des pneus (k ≈ 0,1 à 0,15).
- **Calibrage sur plusieurs passages** (expert) : remplacer le coefficient tiré d'un seul trajet par une moyenne d'au moins 4 passages, refusée si les passages varient de plus de 4°.
  À faire après le protocole d'essai, quand on saura si l'écart restant est un décalage fixe ou un coefficient.
- **Affichage « dernier virage »** et texte « estimation à ±3° » : idées notées, pas de changement d'écran dans cette version.
- **Faux freinage avant virage** (mathématicien) : défaut ancien, à traiter à part.

## 7. Protocole d'essai sur la moto (à faire par Elaid)

1. Dans le manuel de la Z H2, lire la rubrique sur l'angle d'inclinaison. Tester : couper le contact 10 s et le remettre. Si le max revient à 0, un passage = un cycle de contact.
   Sinon, photographier le tableau de bord avant et après chaque passage.
2. Avec test-120, les anciens réglages sont effacés automatiquement. Ne rien saisir dans « Ma moto affichait un autre angle ? » pendant toute la séance.
3. Calibrer **moto droite** (pas sur la béquille), téléphone bien serré, toujours le même support. Rouler 2 min en ligne droite avant les virages.
4. Route connue, sèche, de jour, peu fréquentée, 8 à 15 km de courbes moyennes, sans épingles ni ronds-points. Aller-retour : chaque courbe donne un virage à gauche et un à droite.
5. 50 à 80 km/h en respectant les limites, assis dans l'axe de la moto, gaz constants dans la courbe, freinage fini avant l'entrée. Viser 15 à 25° : **ne pas chercher l'angle**.
6. Un passage = 5 à 10 min : démarrer un trajet, rouler, s'arrêter en lieu sûr, photographier le tableau de bord, arrêter le trajet, toucher « 📡 Envoyer les mesures du dernier trajet ».
7. Noter pour chaque passage : route, sens, nombre de virages, max G/D du tableau de bord, max G/D de l'appli, remarques (circulation, freinage en courbe, vent).
8. 4 à 6 passages par séance, sur 2 jours, pour au moins 8 comparaisons par côté. Dire ensuite à Claude « regarde Sentry » : il lira les mesures envoyées.
9. Lecture des écarts (tableau de bord − appli) : écart constant → décalage ; écart qui grandit avec l'angle → coefficient (pneus) ; écart surtout sur les virages courts → retard du calcul.
   Appli validée si 80 % des passages tombent à ±3°.

## 8. Limites

- Toutes les mesures viennent d'un **banc simulé** ; la boîte noire actuelle (1 ligne par seconde, valeurs déjà calculées) ne permet pas de rejouer un vrai trajet.
- Le banc a des sauts de vitesse instantanés sur la route « moto » (30 → 90 km/h), qui fabriquent un faux angle de 48° : ce scénario n'est pas pris en compte pour les max.
- Aucune étude publiée ne teste un téléphone fixé au guidon, et aucune ne publie d'écart entre une appli et un tableau de bord.

## 9. Sources

Lues pendant ce travail (par Claude ou par les agents) :
- Stanglmayr, Bäumler, Büttner, Prokop (TU Dresden), *Towards Safer Rides: Measuring Motorcycle Dynamics with Smartphones*, IMC/IFZ 2020 : https://www.ifz.de/IMC/Session8/IMC2020-Session8-IFZ_2020_TUD_Paper_Smartphones_MotorcycleDynamics.pdf
- Maceira et al., *Roll Angle Estimation of a Motorcycle through Inertial Measurements*, Sensors 2021 : https://pmc.ncbi.nlm.nih.gov/articles/PMC8512544/
- Mimmo & Zanzi, *High-Performance Motorbike Lean Angle Estimation*, 2023 : https://arxiv.org/abs/2302.06265
- Gelmini et al., *Self-calibration algorithm for an IMU in two-wheeled vehicles* : https://re.public.polimi.it/bitstream/11311/1069593/2/self_calibration_v2.pdf
- Cossalter, *Motorcycle Dynamics*, extrait (éq. 1.3 et 1.76) : https://catalogimages.wiley.com/images/db/pdf/9781119950189.excerpt.pdf
- Brevet Bosch US 8 260 505, *Apparatus and method for determining roll angle of a motorcycle* : https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8260505
- Brevet Hitachi US 2019/0271543, *Method and system for lean angle estimation of motorcycles* : https://patents.justia.com/patent/20190271543
- J.S. Held, *Validation of Equations for Motorcycle and Rider Lean on a Curve* : https://www.jsheld.com/uploads/Validation-of-Equations-for-Motorcycle-and-Rider-Lean-on-a-Curve.pdf
- Étude de conduite naturelle (angles en virage) : https://pmc.ncbi.nlm.nih.gov/articles/PMC3256186/
- Seuils d'angle de roulis, IFZ 2020 (Pless, Scherer) : https://www.ifz.de/IMC/Session8/IMC2020-Session8-IFZ2020_RollAngleThreshold_Pless_Scherer.pdf
- Racelogic, installation d'une centrale pour moto : https://en.racelogic.support/Knowledge_Base/Installing_and_Configuring_an_IMU_for_Motorcycle_Applications
- EatSleepRIDE, *Lean Angle: why is the number so hard to find?* : https://eatsleepride.com/stories/lean_angle_why_is_the_number_so_hard_to_find-22918
- Motobit, *Lean angle: what to consider* : https://www.getmotobit.com/support-center/lean-angle-what-to-consider/
- Garmin zūmo, *Lean Angles* : https://www8.garmin.com/manuals/webhelp/GUID-4BE99090-811B-47FE-896B-D04EF0B4ED72/EN-US/GUID-0DC770A3-F095-47F9-935E-4E808386C64A.html
- Honda CBR1000RR-R, manuel (max d'inclinaison) : https://webom.hondamotopub.com/webom/HMEE/MKR241/html/GOG004001.html
- Kawasaki Z H2 (fiche technique, chasse 24,9°, pneu 190/55) : https://www.kawasaki.com/en-us/motorcycle/z/z-hypernaked/z-h2/2026-z-h2-se-abs
- Kawasaki H2 et angle max : https://www.webbikeworld.com/get-lean-kawasaki-h2/ ; Ducati, affichage du pic : https://ducatiforum.com/t/2025-v4-lean-angle-indicator.65154/

Outils d'essai de cette synthèse : `scripts/banc/banc-realiste.js` (parcours longs : `GUIDON=1` ; virages courts : `GUIDON=courts`) et `scripts/banc/comparer.js`.
