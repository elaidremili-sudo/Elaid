# MotoRoute – Point de reprise

> **Lire d'abord BILAN-AVANT-FINALISATION.md (audit du 31/10, tâches restantes).**

**➡️ DERNIER POINT : 13/12, 19 h 50 — test fermé 1.0.122 EN EXAMEN chez Google ; sos-push v23 DÉPLOYÉE ; SHA-1 Play ajoutée dans Firebase et Google Cloud.**
- **Test fermé Alpha** : version **222 (1.0.122, AAB test-122)** + 14 modifications envoyées à Google le 13/12 à 19 h 18 (avec le « ok vasy » d'Elaid). Vérifications rapides automatiques passées sans problème ; à 19 h 27 la Vue d'ensemble de la publication affiche « Vos modifications sont en cours d'examen ». Liste « Club MotoRoute » = 12 testeurs (2 ajoutés le 13/12). Seul avertissement : pas de fichier de désobscurcissement R8/ProGuard.
- **sos-push v23 EN LIGNE** (13/12, 19 h 47, version 23, verify_jwt true comme la v22) : déployée par la CLI Supabase depuis le PC de la maison (`npx.cmd -y supabase@latest functions deploy sos-push --project-ref ixtqlxltwuktpdznbhnx --use-api`, dossier `Documents\sos-push-v23`). Fichier téléchargé depuis le commit c20a329, SHA-256 C5E2A021…11D95 identique au dépôt ; code en ligne relu (« Position inconnue (pas de GPS) » FR/AR/EN). Le PC reste connecté à la CLI Supabase (connexion autorisée par Elaid) → les prochains déploiements n'auront plus besoin de connexion. ⚠️ Sur ce PC, PowerShell bloque `npx.ps1` : utiliser `npx.cmd`.
- **SHA-1 de la clé de signature Play = `FC:F0:2F:5A:2A:94:85:D4:3E:62:27:BA:76:AE:4C:37:6E:44:EE:DE`** (copiée depuis Play Console → Intégrité de l'appli → Clé classique). ⚠️ La valeur notée le 06/12 (6E:B4:…:AA:4A) était FAUSSE : c'était le début de la SHA-256. Ajoutée le 13/12 dans **Firebase** (motoroute-9f566, appli Android com.motoroute.app) et dans la clé Google Cloud **« Android key (auto created by Firebase) »** (restriction Android : l'ancienne empreinte A9:BF:18:6E:… est gardée, FC:F0:… ajoutée). Google met jusqu'à 5 min à l'appliquer.
- **Module Agent Archive** (plugin Claude Code) : jamais configuré (pas de clé) ; désactivé le 13/12 dans l'espace en ligne de Claude. À désactiver aussi dans les plugins du compte claude.ai et sur les PC (`/plugin`) pour qu'il ne redemande plus sa configuration.
- **Suite** : 1) attendre la réponse de Google (≤ 7 jours en général), puis envoyer le lien d'inscription aux 12 testeurs (14 jours de suite inscrits avant de demander la production) ; 2) essai inclinaison sur la moto (protocole partie 7 d'ETUDES-INCLINAISON.md, puis « regarde Sentry ») ; 3) plus tard : micIntro / mode « Later ».

**Point précédent : 06/12, 20 h 05 — test-122 sur les 2 téléphones ; test fermé configuré (Algérie, liste « Club MotoRoute » 10/12 testeurs, e-mail commentaires motoroute.club@gmail.com) ; reste 2 testeurs + choix de la version.**
- **Vérifié le 06/12 soir sur les 2 téléphones (test-121)** : explication du micro AVANT la fenêtre d'Android ✅ ; pas de « is talking » chez l'autre pendant l'explication ✅ ; notification « 📻 Talkie-walkie — canal now » ✅. Essai sirène (Reno5/Ali → ange gardien Elaid/Reno12) ✅ : sirène, écran rouge, mention TEST.
- **test-122 (commit 8dfd11b)** : l'explication s'intitule « Autoriser le micro et le casque ? » et annonce la fenêtre « appareils à proximité » (casque/intercom Bluetooth), FR/AR/EN + docs/app. Texte non vu à l'écran (les 2 téléphones l'avaient déjà montré ; il faut effacer les données pour le revoir).
- **sos-push v23 dans le dépôt, PAS DÉPLOYÉE (commit c20a329)** : sans position, « Position inconnue (pas de GPS) » au lieu de « Position : » vide. En ligne : v22. Déployer par la CLI Supabase (fichier exact) ou un workflow GitHub avec jeton d'accès (Elaid crée le jeton) — ne pas recopier 27 Ko à la main.
- **Fiche Play Store** : captures remises dans l'ordre 1→5 (enregistré, pas envoyé).
- **SHA-1 de la clé de signature Play** : ~~6E:B4:9F:F2:71:81:31:4F:CB:F2:B2:7E:D9:D0:CD:80:7F:17:AA:4A~~ (FAUX, corrigé le 13/12 : voir le point du 13/12) → à ajouter dans Firebase (motoroute-9f566) et dans les restrictions de la clé Google Cloud avant la sortie (Elaid a dit « laisse tomber » ce soir).
- **Protection mots de passe divulgués (Supabase)** : impossible, offre Pro seulement (projet en offre gratuite).
- **Suite** : 2 testeurs de plus ; essai inclinaison sur la moto (test-122 contient test-120) ; puis, avec le « oui » d'Elaid, créer la version test fermé (AAB test-122 ou suivante).

**Point précédent : 06/12, 9 h 30 — Play Console : configuration FINIE (11/11) ; test-121 (corrections talkie) lancée.**
- **Fait le 06/12** : vidéo talkie (54 s, 2 téléphones, sous-titres anglais, prénom flouté) https://youtu.be/jrBlmaExSs8 (non répertoriée ; fichiers `Documents\MotoRoute-video-talkie\`). Play Console : **Autorisations des services de premier plan** enregistrées (Lecture multimédia → youtu.be/DF_-LlTF6T0 ; Entrée audio en arrière-plan → talkie) ; catégorie **Auto et véhicules** ; e-mail de contact motoroute.club@gmail.com publié ; **fiche Play Store fr-FR** (textes rédigés le 06/12, icône, bannière, 5 captures de `play-store/`, captures signalées « IA » à cause des fonds d'écran générés).
- **« Envoyer l'appli pour examen » reste grisé** : il faut maintenant le **test fermé** (pays, ≥ 12 testeurs pendant 14 jours, version). Choix d'Elaid à faire : liste des testeurs, version (test-121 contient aussi l'inclinaison de test-120 → essai moto d'abord).
- **test-121 (06/12)** — corrections du talkie vues pendant le tournage :
  1. `join()` affiche l'explication du micro (`micIntro`) **avant** `natCall('start')` (fenêtre micro d'Android) ; « Later » = on ne rejoint pas.
  2. `startTalk()` : si l'explication n'est pas encore acceptée, on l'affiche et on s'arrête **sans `claim()`** (avant, les autres voyaient « X is talking » pendant que la fenêtre était ouverte) ; l'appui suivant parle. Une seule fenêtre à la fois (double appui).
  3. Notification : `start({channel, label, lang})` → titre « Walkie-talkie — channel <nom du canal> » dans la langue de l'appli (avant : identifiant `g:uuid`, en français).
  À vérifier sur les 2 téléphones (désinstaller puis installer l'APK, ou effacer `mr_mic_intro`) : ordre des fenêtres, pas de « is talking » chez l'autre pendant l'explication, titre de la notification.
- Ordre des captures de la fiche : remis 1 → 5 le 06/12 au soir.

**Point précédent : 05/12, 20 h 15 — Sécurité des données FINIE ; vidéo du talkie en préparation (≈ 90 % du parcours Play Console).**
- **Sécurité des données : ENREGISTRÉE** (16 types remplis selon `play-store/securite-des-donnees.md`, aperçu vérifié conforme). Reste dans Contenu de l'appli : **Autorisations des services de premier plan** seulement.
- **Vidéo talkie — téléphones prêts (PC, scrcpy + adb, `Documents\MotoRoute-video-talkie\outils.ps1` : fonctions Shot/T, variables $adb $ff $A $B ; attention, les commentaires A/B du fichier sont inversés)** :
  - **Récepteur = Reno5 `1dda54a0`** (compte d'essai, anglais) : a rejoint le canal « now », micro + appareils à proximité accordés, état « Live ». L'en-tête montre le prénom du compte → **à masquer au montage**.
  - **Parleur filmé = Reno12 Pro `X8GISSMZUGCMBUGQ`** (compte Google Review, anglais, 1.0.119 du Play Store) : appli relancée, **micro NON accordé** (pour filmer la fenêtre d'Android), canal « now » présélectionné.
  - **Avant de filmer** : vider le volet de notifications du Reno12 (une notification Messenger affiche un nom de personne).
  - **Déroulé à filmer** (enregistrement scrcpy des 2 écrans, puis montage côte à côte avec sous-titres anglais, ffmpeg) : Riding → « Join the channel » → fenêtre Android (Microphone « lors de l'utilisation » + Appareils à proximité) → « Live » → volet : notification « 📻 Walkie-talkie — channel now » avec Talk / Stop → écran verrouillé → « Talk » depuis la notification (Elaid parle ~5 s, ou voix de synthèse du PC) → le Reno5 affiche qui parle → « Stop » → la notification disparaît.
  - Puis YouTube **non répertoriée**, et Play Console → Autorisations des services de premier plan : « Lecture de contenus multimédias » + https://youtu.be/DF_-LlTF6T0 ; « Microphone » + lien talkie + textes de `play-store/declaration-micro-talkie.md` (section 2) → Enregistrer → **Vue d'ensemble de la publication → Envoyer pour examen**.
- ⚠️ **Constaté (à corriger dans une prochaine version, pas encore fait)** : « Join the channel » appelle `MrTalkie.start` qui ouvre directement la fenêtre micro d'Android ; l'avertissement de l'appli (« Allow the microphone? », `micIntro` dans `www/js/talkie.js`) n'apparaît qu'au premier « Press to talk », donc **après** la fenêtre d'Android. Google demande l'avertissement **avant**. Correction prévue : dans `join()`, appeler `micIntro()` avant `natCall('start')` (et ne pas rejoindre si « Later »). Pas mis dans la version Play actuelle : test-120 (inclinaison) ne doit pas partir sur Play avant l'essai sur la moto.
- **test-120 (05/12)** : inclinaison revue d'après les études (`ETUDES-INCLINAISON.md`), fabriquée, à essayer sur la moto (protocole partie 7) avant tout envoi sur Play.

**🏍️ 05/12 (soir) — test-120 : inclinaison revue d'après les études** (détail et sources : `ETUDES-INCLINAISON.md`). Max du trajet tenu 0,6 s au lieu de 1,2 s (perdait ~8° sur les virages courts) ; nouveau filtrage de `lean.js` (fusion à retard assorti, vitesse estimée, coups de guidon annulés) ; anciens coefficients du tableau de bord effacés (`leanAlgo` 4, trajets `lv` 4) ; boîte noire + 5 colonnes. Banc : max sur virages courts −7,6° → −1,2°, ligne droite p95 5,8° → 3,9°. **Rien de vérifié sur la moto** : faire le protocole de la partie 7 d'ETUDES-INCLINAISON.md, puis « regarde Sentry ». La Play Console (point ci-dessous) reste la priorité ; test-120 n'a pas à être envoyée sur Play avant l'essai sur la moto.

**Point précédent : 04/12, 21 h 00 — Contenu de l'appli presque fini (Claude a travaillé directement dans Chrome via le panneau Claude in Chrome).**
- **Enregistrées (11)** : confidentialité ; annonces (oui) ; identifiant publicitaire (oui, publicité) ; appli gouvernementale (non) ; fonctions financières (aucune) ; informations de connexion (compte remilielaid2026, mot de passe tapé par Elaid, instructions EN 482 car.) ; cible 18+ (accès bloqué aux mineurs identifiés) ; santé = « Urgence et premiers secours » ; SMS = « sécurité physique / alerte d'urgence » + instructions 496 car. + vidéo youtu.be/jsZCXQYPMCI + 4 engagements ; position (5 usages, texte 942 car., pas d'arrière-plan) ; classification IARC (catégorie « autres », langage oui à cause d'Audius/radios, partage de position oui, blocage/signalement/modération oui).
- **Sécurité des données : BROUILLON** — étape 2 faite (chiffré oui, compte e-mail + mot de passe, URL suppression), étape 3 : 16 types cochés selon `play-store/securite-des-donnees.md`. **Reprendre à l'étape 4** (pour chaque type : collecté/partagé, éphémère, obligatoire/facultatif, finalités — tableau du fichier).
- **Service de premier plan : bloqué** tant que la vidéo du talkie (micro) n'existe pas. Vidéo musique faite et vérifiée (aucune donnée perso, volet flouté) : **https://youtu.be/DF_-LlTF6T0** (non répertoriée) ; fichier PC `Documents\MotoRoute-video-musique\motoroute-media-playback-demo.mp4` ; script d'enregistrement `enregistrer.ps1` (scrcpy + adb, Reno12 Pro X8GISSMZUGCMBUGQ, compte d'essai en anglais). À faire : vidéo talkie (2 téléphones, Elaid parle), puis cocher « Lecture de contenus multimédias » + lien DF_-LlTF6T0 et « Entrée audio en arrière-plan » + lien talkie, Enregistrer.
- Ensuite : Vue d'ensemble de la publication → envoyer les modifications pour examen ; SHA-1 de la clé Google → Firebase/Google Cloud ; essais sirène.

**Point précédent : 04/12, 19 h 56 — test-119 publiée en TEST INTERNE sur Google Play et installée depuis Play sur le Reno5.**
- La Play Console refusait MotoRoute-117.aab (« protection automatique » = minSdk 24 exigé, Capacitor 7 met 23). `scripts/patch-android.js` passe `android/variables.gradle` à **minSdkVersion = 24** (Android 7.0) ; la fabrication vérifie `minSdkVersion:'24'` (aapt2). test-118 = même code mais contrôle mal écrit ; **test-119** = bonne (versionCode 219, 1.0.119).
- Tests internes : release **219 (1.0.119)** publiée le 04/12 à 19 h 50 (notes fr-FR). Liste **Club MotoRoute** était décochée → cochée et enregistrée. Lien d'invitation : https://play.google.com/apps/internaltest/4700349354119904866
- Reno5 (compte alliloulepatron@gmail.com) : test-117 désinstallée (données effacées), invitation acceptée, **1.0.119 installée par le Play Store** (installer = com.android.vending). Reno12 Pro (compte elaidremili@gmail.com) : **1.0.119 installée par le Play Store** aussi (vérifié par adb à 20 h 00), l'appli s'ouvre (présentation du premier lancement).
- Branche temporaire `transfert-aab` (fichier .aab pour l'envoi depuis Chrome) : à supprimer sur GitHub.
- **Suite** : étape 2 (Contenu de l'appli), puis étape 4 (SHA-1 de la clé de signature Google → Firebase + Google Cloud), puis essais sirène (étape 5) avec les versions Play.

**Point précédent : 04/12, 14 h 10 — test-117 publiée, sos-push v22 en ligne, vidéo YouTube en ligne, appli créée dans la Play Console. On reprend à : « Créer une version » en test interne avec MotoRoute-117.aab.**
- **Où on en est** : test-117 fusionnée dans `main` (3320a91), release **test-117** (MotoRoute-117.aab + MotoRoute-test-117.apk). sos-push **v22 déployée** (04/12 12 h 37, version 22 ; essais SOS = anges gardiens seulement). Vidéo SMS v11 sur YouTube, **Non répertoriée** : **https://youtu.be/jsZCXQYPMCI** (I majuscule à la fin, vérifié).
- **Play Console** (compte personnel « Remili elaid », ID 6876478719556828364) : appli **MotoRoute créée** (ID 4975146141726476688), package **com.motoroute.app** (vérifié dans le manifeste de l'AAB 117), fr-FR, Appli, Sans frais, Signature d'application Play acceptée (clé générée par Google ; notre clé « motoroute » = clé d'importation). **Tests internes → Testeurs** : liste **Club MotoRoute** enregistrée et cochée, 3 utilisateurs (elaidremili@gmail.com, alliloulepatron@gmail.com, remilielaid2026@gmail.com). Le lien d'invitation apparaîtra après la première publication.
- **Prochaines étapes, dans l'ordre (clics d'Elaid dans Chrome, Claude guide sur photos)** :
  1. Tests internes → **Créer une version** → garder la clé générée par Google → **Importer** `C:\Users\Hp\Documents\MotoRoute-test-117\MotoRoute-117.aab` (déjà sur le PC, 34 259 882 octets = GitHub) → notes de version → Suivant → photo à Claude (ne pas publier avant d'avoir vu les avertissements).
  2. Contenu de l'appli : déclaration SMS (lien YouTube + Textes 1, 2, 3), Accès à l'appli (mot de passe du compte examinateur à mettre à la place de [mot de passe]), Sécurité des données (`play-store/securite-des-donnees.md` + case Contacts), public cible **18+**, annonces = oui + identifiant publicitaire, politique de confidentialité (https://elaidremili-sudo.github.io/Elaid/confidentialite.html, version du 2 décembre 2026) ; services au premier plan (micro du talkie, `play-store/declaration-micro-talkie.md`) : **vidéo du talkie encore à tourner**. Tous les textes à coller : `play-store/montage-video/v11/play-console-a-coller-04-12.txt` = PC `Documents\MotoRoute-video-Google-19-11\play-console-a-coller-04-12.txt`.
  3. Enregistrer et publier le test interne → ouvrir le lien d'invitation sur les 2 téléphones.
  4. Après le 1er envoi : copier la **SHA-1 de la clé de signature Google** (Play Console → Intégrité de l'appli) dans Firebase (motoroute-9f566) et dans les restrictions de la clé Google Cloud.
  5. Essais test-117 sur les téléphones : Reno12 Pro connecté au compte Elaid (ange gardien de « Rider ») → « Simuler une chute » sur le Reno5 → la sirène doit sonner ; puis Reno12 Pro déconnecté → plus rien ; vérifier qu'aucun jeton n'est UNREGISTERED (sos_push_log / journaux sos-push). Essai « 2 SMS » : mettre un 2e numéro dans la fiche de « Rider ».
  6. Plus tard : déclarer le statut de professionnel (avant février 2027), test fermé 12 testeurs × 14 jours, ANPDP, AdMob TESTING=false le jour de la sortie.
- **Outils** : Claude in Chrome **impossible** ici (compte à appareils de confiance + conversation non reliée à un ordinateur) ; le panneau Claude ouvert dans Chrome affiche CETTE conversation, il ne clique pas. Desktop Commander sur le PC = commandes et fichiers seulement (pas de clics). adb : `C:\Users\Hp\AppData\Local\Microsoft\WinGet\Packages\Genymobile.scrcpy_Microsoft.Winget.Source_8wekyb3d8bbwe\scrcpy-win64-v5.0.1\adb.exe` ; Reno5 = 1dda54a0, Reno12 Pro = X8GISSMZUGCMBUGQ. APK 117 sur le PC : `Documents\MotoRoute-test-117\MotoRoute-test-117.apk` ; **test-117 installée sur le Reno5** par adb à 14 h 10 (versionName 1.0.117, versionCode 217, données gardées) ; Reno12 Pro encore à mettre à jour.

**Point précédent : 04/12, 9 h 20 (dépassé : test-117 a ensuite été fabriquée et v22 déployée, voir ci-dessus) — test-117 prête sur la branche `test-117` ; sos-push v22 écrite.**
- **Décisions d'Elaid (04/12)** : 1) jeton de notification effacé à la déconnexion ; 2) essais SOS (« Tester la sirène », « Simuler une chute ») vers les anges gardiens seulement, hors plafond des groupes.
- **Appli (`www/js/push.js`, `www/index.html`)** : `mrPushForget()` avant `signOut` (et `{local:true}` après suppression du compte) : efface la ligne `push_tokens` seulement si elle porte le jeton de CE téléphone (clé `mr_fcm_tok`), puis `PushNotifications.unregister()` (Android : `deleteToken()` sans attendre, vérifié dans @capacitor/push-notifications 7.0.7) ; hors ligne/panne → `mr_fcm_oublier`=1, `unregister` redemandé toutes les 20 s quand le réseau revient et que personne n'est connecté ; 15 s sans réinscription pendant la déconnexion. « Simuler une chute » n'appelle plus `mrSosSend` (groupes) ; textes FR/AR/EN « sirène à tes anges gardiens seulement » (compte à rebours, écran d'envoi, aide « Mode essai »).
- **Serveur** : `supabase/functions/sos-push/index.ts` v22 : `test` → anges gardiens seuls, groupes jamais lus. Banc 43/43 (la v21 échoue sur les 6 nouveaux cas). **Déploiement refusé par le garde-fou de la session → à faire avec l'accord explicite d'Elaid** (retour arrière : redéployer la v21 de `main`).
- **Bancs** : `PW=… node essais/push/banc-deconnexion.mjs` 8/8 (ancien push.js 0/8) ; `PW=… node essais/essai-groupes/banc.mjs` 6/6 (ancienne index.html 3/6). Relectures par agents lancées puis arrêtées par Elaid : à refaire avant la fusion.
- **Essais sur téléphones (04/12, 11 h 52, test-116, sos-push v21)** : Reno5 (1dda54a0, compte « Rider », SIM Ooredoo d'Ali) = A ; Reno12 Pro (X8GISSMZUGCMBUGQ, déconnecté, SIM 0561609454) = B. « Simulate a crash » sur A → **SMS TEST reçu sur B** (rapport de l'opérateur OK). **Sirène pas partie : A sans internet** (données Ooredoo = portail captif, crédit épuisé ? ; wifi « laid » hors de portée ; partage de connexion par adb refusé). Fiche de « Rider » : 1 seul numéro → essai « 2 SMS » à refaire avec un 2e numéro. Ajouté en base : Elaid et Ali anges gardiens de « Rider » (pour les essais de sirène, y compris v22). adb : `C:\Users\Hp\AppData\Local\Microsoft\WinGet\Packages\Genymobile.scrcpy_…\scrcpy-win64-v5.0.1\adb.exe` (les .ps1 de motoroute-tournage ne se lancent plus : scripts désactivés sur le PC → commandes en ligne).
- **2e essai (12 h 22, Reno5 avec internet)** : sos-push appelé (journal : test, sent 0), Firebase répond UNREGISTERED pour les jetons d'Elaid et d'Ali (dates 17–18/11) → jetons morts effacés par le serveur (normal). Le Reno12 Pro déconnecté n'a AUCUN jeton valide sur le serveur (réinstallé depuis, jamais reconnecté) : l'essai « B déconnecté reçoit l'alerte » ne peut se faire qu'après une connexion de B à un compte ange gardien de « Rider » (Elaid ou Ali), puis déconnexion — et avec test-117 ce téléphone ne doit justement plus rien recevoir. Essai « fausse alerte → rien au groupe » sans objet : « Rider » n'est dans aucun groupe.
- **3e essai (12 h 29) → BUG TROUVÉ (présent depuis test-45, donc dans test-116)** : Reno12 Pro connecté au compte Elaid (jeton enregistré 12 h 27), puis déconnecté ; chute simulée sur le Reno5 → Firebase : UNREGISTERED pour ce jeton de 4 min. Cause : dans `setup()` (push.js), ligne effacée côté serveur → `unregister()` puis `register()` ; le module Android lance `deleteToken()` sans l'attendre, `getToken()` rend l'ancien jeton du cache, qui meurt juste après → téléphone muet jusqu'à 30 min. **Corrigé dans test-117** : `register()` redemandé après 15 s et 60 s (le jeton frais remplace le mort). Banc `essais/push/banc-deconnexion.mjs` 9/9 (le simulateur reproduit le `deleteToken` différé ; ancien code 8/9, échoue sur ce cas).
- **YouTube / Play Console** : Claude in Chrome impossible (conversation non reliée à un ordinateur de confiance). Préparé sur le PC : Chrome ouvert sur youtube.com/upload, l'Explorateur sur motoroute-demo-sms-v11.mp4, la demande toute prête (demande-claude-chrome-youtube.txt) dans le presse-papiers, à coller dans le panneau Claude de Chrome.
- **PC de la maison** : Desktop Commander cassé (`feature-flags.js` manquant dans `%LocalAppData%\npm-cache\_npx\4b4c857f6efdfb61`) → processus node arrêtés, dossier effacé, réinstallation `npx -y @wonderwhy-er/desktop-commander@latest remote` en cours à 9 h 05 (connexion lente). Essais sur téléphones pas encore faits.

**Point précédent : 02/12, midi — vérification complète avant la Play Console (3 relectures par agents + serveur + AAB 115).**
- **PLAN DU SOIR (02/12, devant le PC de la maison — Elaid ne connaît pas son compte Microsoft/OneDrive, il préfère attendre le PC)** :
  1. Elaid allume le PC (Desktop Commander, appareil DESKTOP-P80HO62) et branche les 2 téléphones en USB (débogage USB) → « c'est branché ».
  2. Claude installe test-116 sur A et B et fait les 3 essais : B déconnecté, « Simuler une chute » sur A, toucher la notification sur B → écran rouge + « Voir sa position » ; fiche de A avec 2 numéros → 2 SMS (TEST) ; nouvelle chute puis « C'était une fausse alerte » tout de suite → rien vers le groupe. Regarder en même temps les journaux sos-push (nouvelles clés). La sirène : demander à Elaid si elle sonne.
  3. Vidéo v11 : `Documents\MotoRoute-video-Google-19-11\motoroute-demo-sms-v11.mp4` → studio.youtube.com, non répertoriée, « pas conçue pour les enfants », titre + description de `play-store/montage-video/v11/textes-play-console-v13.txt`.
  4. Play Console : MotoRoute-116.aab en **test interne** ; Contenu de l'appli (politique : vérifier « 2 décembre 2026 » ; Accès à l'appli v13 ; Sécurité des données ; 18+ ; annonces + identifiant publicitaire oui ; déclaration SMS = Textes 1 et 3 de v13 + Texte 2 de declaration-sms.md + lien YouTube ; services au premier plan = declaration-micro-talkie.md, **vidéo du talkie encore à tourner**).
  5. Décisions à demander : jeton de notification effacé à la déconnexion ? essais SOS seulement vers les anges gardiens et hors plafond ? → test-117 avant le test fermé (12 testeurs × 14 jours).
- **AAB 115 vérifiée** : cible API 36 (exigée depuis le 31/08/2026), signée MotoRoute, versionCode 215, aucune autorisation refusée par Google ; AdMob encore en pubs de test (normal). Serveur : 6 fonctions aux bonnes versions, 5 tâches cron sans échec depuis 48 h, purge talkie OK.
- **Corrigé dans l'appli (branche `verif-avant-play`, à fabriquer en test-116)** :
  - fausse alerte touchée pendant l'attente du GPS (10 s max) : l'alerte aux groupes et la sirène partaient quand même → arrêt complet (`www/index.html`, sendSos) ;
  - « Je vais bien » pendant le compte à rebours effaçait aussi un vrai SOS envoyé dans les 2 h (panne…) → ne vide plus que la file ;
  - session perdue pendant une chute : l'écran de connexion fermait ou recouvrait la fenêtre « Je vais bien » → il attend qu'elle soit fermée (idem alerte reçue `mr_sos`) ;
  - accord groupe sanguin / « contact prévenu » gardé d'un compte à l'autre sur le même téléphone → retiré au changement de compte (`fiche-sync.js`) ;
  - fenêtre du micro : disait « rien n'est écouté en continu » alors que « Détection du moteur » écoute appli ouverte → texte FR/AR/EN corrigé (`talkie.js`) ; rappel « Spam et Promotions » aligné pour « mot de passe oublié ».
- **Textes** : politique du 2 décembre 2026 (micro du moteur, demande SMS depuis « Tester le SMS » / « Simuler une chute ») ; page de suppression (messages vocaux ≤ 24 h) ; `securite-des-donnees.md` (contacts facultatifs, note SMS non chiffré) ; `declaration-sms.md` marqué « ne pas coller, utiliser v13 » ; `declaration-micro-talkie.md` à jour.
- **Fonctions serveur** (talkie, sos-push, delete-account, partner-notify) : nouvelles clés `sb_…` avec repli sur les anciennes (Supabase retire anon/service_role fin 2026). **Déployées le 02/12 vers 11 h 50 sur demande d'Elaid** : talkie v11 (toujours SANS vérification JWT ; purge testée par pg_net → 200 ok), delete-account v10, partner-notify v10, sos-push v21 (les 3 répondent 401 « nouser » à un appel sans compte : elles démarrent). À confirmer par un vrai essai de chute (sirène sur B). Retour arrière : redéployer la version précédente depuis le dépôt (commit a1f47f8). Banc sos-push 37/37.
- **Restent à décider par Elaid** : jeton de notification gardé à la déconnexion (2 relectures le signalent : un téléphone déconnecté puis prêté reçoit encore les alertes) ; les essais (« Tester », « Simuler une chute ») font sonner aussi les groupes et comptent dans le plafond de 5 alertes/h ; plafond SMS par essai et non par alerte (réseau faible + arabe) ; `fcm-check` à supprimer du tableau de bord ; protection des mots de passe divulgués (Auth) désactivée.

**Point précédent : 30/11, 21 h — test-115 : alertes vues sans session, message de la sirène juste, promesses de suppression tenues (serveur + appli).**
- **Alerte sans session** (`www/js/sos.js` receive) : une alerte arrivée par la sirène Firebase (`a.voice`) s'affiche même si la session a expiré ou pendant le rafraîchissement au démarrage (avant : sirène + voix, mais écran rouge et « Voir sa position » jetés). Les alertes lues sur le serveur demandent toujours un compte. Banc : `PW=<chemin playwright> node essais/session/banc.mjs [ancien sos.js]`.
- **Déconnexion** : `sb.auth.signOut({scope:'local'})` — ne déconnecte plus tous les téléphones du compte. Choix gardé : le jeton push n'est PAS effacé à la déconnexion (un téléphone déconnecté entend toujours la sirène du compte et voit l'alerte ; sécurité d'abord — à changer si Elaid préfère).
- **Message de la sirène** (`www/js/push.js` mrPushStatus, FR/AR/EN) : distingue « N sans l'app Android à jour » / « N envois échoués chez Google » / « liste peut-être incomplète, panne du serveur » / « envoyée, nombre inconnu » (panne après envoi).
- **Trajets partagés** (`www/index.html`) : décocher EFFACE du serveur (avant : masqués seulement), repris si le réseau manque, lié au compte ; décoché pendant un envoi → arrêt + effacement immédiat ; recochage renvoie tout ; une fois après la mise à jour : effacement des seuls trajets `shared=false` d'une ancienne version. Banc `node essais/trajets/banc.mjs` 8/8.
- **Serveur (appliqué le 30/11, détail dans `supabase/test-115.sql` partie A)** : signalements effacés aussi quand l'auteur signalé supprime son compte (cascade) ; droits réduits (message_reports, user_blocks, trajets ; plus rien pour anon) ; talkie : fichiers > 24 h effacés orphelins compris (`mr_talkie_expired_files`), l'auteur ne relit plus après 24 h, **pg_net installé + tâche cron `talkie-purge` toutes les 15 min** → fonction **talkie v10** déployée SANS vérification JWT (purge ouverte, n'efface que > 24 h ; autres actions : compte obligatoire). Essai : 200 `{"ok":true,"removed":0}`, session talkie_live de 22 jours effacée.
- **Politique** (`docs/confidentialite.html` FR/AR/EN) : trajets « effacés du serveur dès que tu décoches » ; signalement effacé aussi si l'auteur supprime son compte.
- **Non fait, décidé** : CSP (avec `unsafe-inline` obligatoire, gain faible, risque de casser sans bruit floutage/cartes/musique) ; `fcm-check` laissée neutralisée (410, aucun appel, aucun secret) — suppression d'un clic possible dans le tableau de bord.
- **Pour Elaid** : 1) ~~coller la partie B~~ : **B1 appliquée par Claude le 01/12** (tâche cron `mr-purge-trajets-non-partages`, 1er passage OK) ; B2 appliquée le 01/12 sur décision d'Elaid (« 90 jours ») : tâche cron `mr-purge-signalements` 03:37 UTC + politique FR/AR/EN ; 2) installer test-115 ; essai : téléphone B déconnecté, « Simuler une chute » sur A, toucher la notification sur B → écran rouge + « Voir sa position » ; 3) Play Console : **MotoRoute-115.aab**.
- **À vérifier vite** : Supabase annonce la fin des anciennes clés `anon`/`service_role` (fin 2026 selon la doc lue par un agent) ; `talkie` et `delete-account` lisent `SUPABASE_SERVICE_ROLE_KEY`/`SUPABASE_ANON_KEY` → vérifier Settings > API Keys et migrer si besoin.


**Point du 30/11, 18 h — test-114 PRÊTE (fusionnée dans main ; la fabrication part au push) : le 2ᵉ contact reçoit le SMS d'alerte même si le réseau est faible.**
- Avant : 3 essais au 1er contact (60 s + 20 s chacun) avant le 2ᵉ, et les essais « pas-de-reponse-du-reseau » (non rendus) remplissaient le plafond commun de 6 morceaux → « trop-de-sms » pour le 2ᵉ.
- `www/index.html` : `smsSendAll()` — chaque tour (3 au plus, pause 20 s, SIM par défaut au 3ᵉ) envoie en même temps à tous les contacts encore en échec ; `smsSendAll.ko` = contacts restés sans SMS → lien « Envoyer le SMS (déjà rempli) » pour eux seuls si l'autre a été servi (retiré après « fausse alerte ») ; `iceKey()` : doublons repérés sur la forme locale (+213/00213/213 → 0, même règle que `norm()` Android), sinon la même personne recevait 2 SMS par tour.
- `scripts/patch-android.js` (MrSmsPlugin) : plafond PAR NUMÉRO, 9 morceaux / 10 min pour une vraie alerte (3 essais × 3 morceaux d'un SMS arabe long, même sans réponse du réseau) ; compteur séparé pour les SMS de test (`sms_t_<num>`, 6) qui n'entament plus la part d'une vraie alerte ; plafond global gardé (`sms_all`, 30) ; remboursement sur la bonne clé.
- Essais : `node essais/sms/banc.mjs` → 12/12 (vraie fonction extraite de index.html, faux plugin) ; même fonction dans Chrome + page complète fr/ar/en sans erreur ; plafond Java compilé hors Android (javac 21, faux SharedPreferences) 15/15 ; 2 relectures indépendantes : « on peut publier » (restes mineurs : plafond global si la fiche a changé plusieurs fois en 10 min ; SMS de test arabe en 3 morceaux = 2 essais ; « je vais bien » proposé aussi au contact sans SMS, comme avant).
- **Pour Elaid** : après la fabrication, installer test-114 sur les 2 téléphones ; essai conseillé : fiche avec 2 numéros, « Simuler une chute » → les 2 doivent recevoir le SMS de test. Play Console : envoyer **MotoRoute-114.aab** (au lieu de 113) ; textes v13 inchangés.

**Point du 24/11, 16 h — test-113 : présentation entièrement en arabe aussi (petits écrans dessinés, compteur, bouton, légendes).**
- `www/presentation.html` : MOCK_AR (écrans dessinés), CAPS_AR (légendes, de droite à gauche sans italique), textes animés en arabe (cnt « المشاركون: 12 », « أنت مسجّل، نلتقي يوم الأحد! ») ; textes traduits en `dir="auto"`, en-tête de l'alerte de chute en `dir="rtl"` ; ligne « فصيلة الدم O+ » avec marques RLM/LRM (sinon « +O »). « Station de Lakhdaria » = محطة الوقود بالأخضرية.
- Essais Chrome 412 px : parcours arabe des 9 scènes sans français, aucune erreur ; anglais 21/21 ; français inchangé. Relecture de l'arabe par un agent : 1 point moyen (ordre droite-gauche de la ligne groupe sanguin) + 4 retouches, tout corrigé et revu sur capture.
- **Pour Elaid** : envoyer **MotoRoute-113.aab** (au lieu de 111/112) ; « Accès à l'appli » : texte v13 (inchangé depuis 15 h 30).

**Point du 24/11, 15 h 30 — test-112 : présentation du premier lancement aussi en anglais (en plus de test-111 et sos-push v21 ci-dessous).**
- Présentation (`www/presentation.html`) : bouton « English » sur l'écran de départ (langue de l'appli proposée en premier, 3 boutons tiennent à 320 px), sous-titres + encadrés + boutons en anglais (TXT.en), petits écrans de téléphone dessinés et textes des animations traduits (MOCK_EN, tr(), CAPS_EN) ; musique et sous-titres comme l'arabe : **pas de voix anglaise** (le téléchargement du modèle Kokoro a été refusé dans la session du 24/11). L'arabe garde ses écrans dessinés en français, comme avant. `index.html` : la présentation s'ouvre au 1er lancement aussi en anglais (avant : jamais en anglais) ; les testeurs déjà installés en anglais la verront une fois (bouton « Later »).
- Essais Chrome (412 px) : 21/21 (en, fr, ar, parcours anglais des 9 scènes sans français, ouverture au 1er lancement en anglais) ; fr et ar inchangés ; relecture indépendante : « on peut publier », 3 points faibles corrigés (légendes TalkBack, « petrol station », « 3 h 10 min »).
- **Pour Elaid** : envoyer **MotoRoute-112.aab** (au lieu de la 111) ; « Accès à l'appli » : coller le texte **v13** mis à jour (présentation en anglais + écran « Terms of use »).

**Point du 24/11, 14 h 50 — sos-push v21 EN LIGNE (Supabase version 20) + test-111 PUBLIÉE (APK + AAB, commit a366d82) : sirène SOS plus sûre, âge minimum 18 ans.**
- **Pour Elaid** : Play Console → envoyer **MotoRoute-111.aab** (plus la 110) ; « Public cible et contenu » → **18 ans et plus** ; « Accès à l'appli » → textes **v13** (`play-store/montage-video/v11/textes-play-console-v13.txt`) : une phrase en plus, l'écran « Terms of use » à accepter une fois après la connexion (« I accept and I am 18 or older »). Installer test-111 sur les 2 téléphones (le mode dégradé de la sirène n'existe qu'à partir de test-111) puis : accepter les nouvelles conditions, « Tester la sirène sur ce téléphone », « Simuler une chute ». YouTube v11 : inchangé.
- **sos-push v21** (commit b7ad870, déployée le 24/11 à 14 h 40 ; 3 relectures indépendantes ; banc dans le dépôt : `node --experimental-strip-types --no-warnings essais/sos-push/banc.mjs supabase/functions/sos-push/index.ts` → 37/37 (v19 : 10/34) ; bancs des relecteurs avec les vrais sos.js/push.js : 10/10 et 7 cas, hors dépôt) : règle d'or « avant la 1re sirène partie, panne → 500 (le téléphone renvoie, même aid) ; après, jamais de 500 ». Lectures guardians/group_members/push_tokens/mr_sos_siren_groups réessayées puis 500 (avant : « ok » à 0 destinataire, ange gardien perdu sans trace) ; panne passagère de mr_sos_siren_groups ≠ ancien calcul (blocage 24 h gardé) ; Firebase : try/catch par téléphone, 3 passages (5xx/429/401/réseau, 3,5 s par envoi), nouveau jeton Google après 401 ; plafond par sorte (vraies 5/h, essais 3/h, sur son téléphone 6/10 min) ; mode dégradé si le téléphone a vu ≥ 2 pannes serveur (« try », test-111) ; anti-doublon abandonné seulement si la colonne manque ; journal final vérifié ; 503 + journal si FCM_SERVICE_ACCOUNT manque. Typage Deno : 2 erreurs sans effet (adminRef), comme en v19.
- **test-111** : push.js — sirène mise en file avec le compte enregistré hors ligne (avant : abandonnée), « nofcm » gardé en file, garde de compte (uid), « try » = pannes serveur seulement, envoi partiel → Sentry « sirene-partielle », nouveaux messages ; âge 18 ans (case d'inscription, écran d'acceptation, conditions, politique, FR/AR/EN), TERMS_V = 2026-11-24 (comptes existants : à accepter une fois). Chrome sans écran fr/en/ar : chargée sans erreur, case « 18 ».
- **Restes, non faits** : ANPDP (déclaration + autorisation de transfert) avant la sortie publique ; 2ᵉ contact sans SMS si le réseau est faible (plafond de 6 SMS rempli par les essais du 1er) ; réception des alertes chez les autres membres si leur session a expiré ; promesses de suppression (signalements, audio du talkie, tâche talkie-purge, trajets partagés) ; consentement AdMob ; message « (N sans l'app Android à jour) » affiché aussi pour un envoi partiel.

**Point du 24/11, 9 h 40 — test-110 PUBLIÉE (APK + AAB dans Releases, commit 03af959) + textes v12 pour YouTube et Play Console.**
- **Reste pour Elaid (navigateur, Claude ne peut pas cliquer dans Chrome depuis une conversation non reliée au PC)** : mettre `motoroute-demo-sms-v11.mp4` sur YouTube (non répertoriée, « pas pour enfants »), puis Play Console. Tout est prêt sur le PC dans `Documents\MotoRoute-video-Google-19-11\` : `textes-play-console-v12.txt` (titre, description, textes 1 et 3, texte « Accès à l'appli », case Contacts) et `demande-claude-chrome-youtube.txt` (demande toute prête à coller dans le panneau Claude de Chrome ; Elaid choisit seulement le fichier).
- **Vérification du 24/11 (3 agents)** contre test-109 : textes Play fidèles au code sur l'essentiel ; écarts corrigés dans les textes v12 (début réel du SMS d'essai « MotoRoute SOS: TEST not a real crash », autorisation aussi demandée par « Test the SMS », 2ᵉ règle de détection pendant un trajet enregistré, case « I told this contact » facultative, ne pas toucher 7 fois le titre sur le compte examinateur). L'appli s'ouvrait toujours en français : examinateur prévenu dans « Accès à l'appli », et corrigé en test-110.
- **test-110** (essais : 14 contrôles dans Chrome 412×915 réussis, script `t110.mjs` hors dépôt ; 9 des 11 premiers échouent sur test-109 ; relecture indépendante : « on peut publier », son point moyen corrigé avant publication) :
  - alerte de chute : 10 s au plus pour la position (avant : attente sans fin si Android redemandait l'autorisation → ni SMS ni alerte de groupe) ;
  - file SOS (`www/js/sos.js`) : la file en mémoire fait foi (avant : mémoire du téléphone pleine → alerte perdue sans bruit) ;
  - écran gardé allumé (KeepAwake, compteur commun `mrKeep`) : trajet, partage, détection tant qu'on roule (15 km/h dans les 5 dernières minutes), compte à rebours et envoi ; « Je vais bien » relâche l'écran ;
  - vrai premier lancement (aucune donnée ni langue enregistrée) dans la langue du téléphone (anglais/arabe, sinon français), puis enregistrée ; testeurs déjà installés inchangés ; présentation (FR/AR) pas ouverte d'office en anglais ;
  - liens WhatsApp SOS (bouton rouge, alerte de chute, fiche) : 0550… et 00213… deviennent 213… ; Sentry : coordonnées masquées dans le chemin des liens (OSRM) ;
  - politique de confidentialité (24/11, publiée par GitHub Pages) : Gmail au lieu de Brevo, GitHub Pages, Amazon S3 et Google Fonts ajoutés ; `play-store/securite-des-donnees.md` : cocher « Contacts ».
- **À faire par Elaid avec test-110** : installer l'APK sur un téléphone et vérifier l'alerte (« Simuler une chute ») et l'écran qui reste allumé pendant le compte à rebours ; pour Play Console, envoyer l'AAB **MotoRoute-110.aab**.
- **Restes trouvés par les agents, non faits** : âge minimal 16 ans alors que la loi 18-07 demande l'accord du représentant légal pour un enfant (moins de 18 ans) → décision d'Elaid (passer à 18+ partout) ; ANPDP (déclaration + autorisation de transfert) avant la sortie publique ; sos-push ne lit pas les erreurs de `guardians`, `group_members`, `push_tokens` (répond « ok » à 0 destinataire) ; 2ᵉ contact sans SMS possible si le réseau est faible (le plafond de 6 SMS se remplit avec les essais du 1er) ; réception des alertes chez les autres membres si leur session a expiré ; promesses de suppression (signalements, fichiers audio du talkie, tâche talkie-purge à planifier, trajets partagés gardés après décochage) ; consentement AdMob avant la mise en production.

**Point du 20/11, 20 h 20 — test-109 publiée + vidéo Google v11 prête à fabriquer (PC de la maison hors ligne).**
- Vidéo v10 (265 s, `C:\Users\Hp\Documents\MotoRoute-video-Google-19-11\` et OneDrive\MotoRoute) relue par 3 agents (juridique, avocat du diable, règles Google) : rien de bloquant, corrections faites en v11.
- **test-109** (commit 3158cc3, APK + AAB dans Releases, relue : « on peut publier ») : aide « Mode essai : tester toute l'alerte » (FR/AR/EN, le mode essai n'est plus une fonction cachée non documentée) ; consigne « Allow restricted settings » cachée quand l'appli vient de Google Play (méthode native `installSource`) ; bouton « C'était une fausse alerte – arrêter l'alerte » ; texte Détection de chute (support, appli ouverte) ; EN « Ads » → « Classifieds ». « Simuler une chute » reste caché par défaut (décision du 07/11).
- `play-store/declaration-sms.md` : textes 1 et 3 réécrits (plus de « hidden », exemple « Rider », bouton « I'm fine — cancel », SOS/WhatsApp/appel = applis du motard).
- **Plan v11** : `play-store/montage-video/v11/` (plan-v11.json, montage.py, LISEZMOI-v11.txt avec les 4 vérifications à faire AVANT le rendu, youtube-description.txt avec chapitres calculés, textes 1 et 3 prêts à coller). Durée prévue 4 min 41 s ; étape 9 portée à 10,5 s (règle YouTube des 10 s par chapitre).
- **Vidéo v11 rendue et livrée (20/11 soir)** : `motoroute-demo-sms-v11.mp4` (281,7 s, 14,6 Mo) + `youtube-description-v11.txt` (chapitres relevés) + `declaration-textes-1-et-3-v11.txt` dans Documents\MotoRoute-video-Google-19-11 et OneDrive\MotoRoute. Réglages vérifiés sur les sources avant rendu ; audit OCR 5 img/s + 30 img/s sur les passages à risque : 0 fuite (seule alerte = l'heure « 20:26 »). Planches regardées.
- **Reste** : Elaid met la v11 (pas la v10) sur YouTube en non répertoriée (« pas pour enfants »), puis colle le lien et les textes 1 et 3 dans Play Console. Réponses d'Elaid (20/11) : le O+ de la vidéo est fictif (sous-titres v11 : « test data ») ; seule vraie photo = son fils sur la Kawasaki à la plage (fond par défaut, base64 dans `www/index.html`) → **décision : la garder** ; toutes les autres images sont générées par IA (Veo). Rappel loi 18-07 : déclaration ANPDP + autorisation de transfert avant la sortie publique.

**Point du 18/11, 22 h 25 — expéditeur des e-mails passé à motoroute.club@gmail.com.**
- Constat : l'e-mail « mot de passe oublié » d'Alilo (alliloulepatron@gmail.com) arrivait en spam depuis elaidremilipro.
- Fait : validation en deux étapes activée sur motoroute.club, mot de passe d'application créé dessus (rangé dans « Secret ») ;
  secrets Supabase : `GMAIL_USER` = motoroute.club@gmail.com, `GMAIL_APP_PASSWORD` remplacé. Premiers essais (22 h 10 à 22 h 16) refusés
  par Gmail (535 BadCredentials : le 1er mot de passe ne correspondait pas à motoroute.club) ; réglé avec un 2ᵉ mot de passe à 22 h 23. send-email **v6** (commit e66f3df) : adresse nettoyée (trim) et journal
  d'échec détaillé (adresse, réglage brut, longueur du mot de passe). Vérifié : 22 h 24 « envoyé recovery depuis motoroute.club@gmail.com ».
- Reste : l'e-mail arrive encore en **spam** chez Alilo (adresse neuve, sans réputation) → « Non-spam » + contact ; alléger l'e-mail
  (un seul lien) ; vraie solution = « Continuer avec Google ». Retour arrière : supprimer `GMAIL_USER` + remettre le mot de passe
  d'elaidremilipro (dans « Secret »). Le SMTP de secours de Supabase (hook désactivé) est toujours sur elaidremilipro.
- Prévu le 19/11 : tournage des étapes 2 à 9 piloté par Claude via le PC de la maison (Desktop Commander + scrcpy, débogage USB sur les 2 téléphones).

**Point du 17/11, 20 h 25 — test-108 publiée + e-mails en 3 langues (sauvegarde demandée par Elaid).**
- **Prochaine étape d'Elaid** : installer test-108, vérifier la fenêtre SMS (Mes urgences défilée → Autoriser → Pas maintenant → Autoriser : fenêtre entière), remettre SMS sur « Ne pas autoriser » dans les réglages Android, puis **filmer les étapes 2 à 9 en anglais avec test-108** (plan : `play-store/declaration-sms.md`, fin de la section 3) et envoyer la vidéo → Claude fait le montage avec l'étape 1 (v8, 0 à 38,9 s).
- Puis : YouTube non répertoriée → Play Console (déclaration SMS, micro/musique, sécurité des données, 16+, 12 testeurs) → SHA-1 de la clé Google dans Google Cloud.
- Détails de la journée ci-dessous.

**Point du 17/11 matin — vidéo Google : on refilme les étapes 2 à 9.**
- Montage `motoroute-demo-sms-v8.mp4` (96,9 s, hors dépôt, envoyé à Elaid) : étape 1 refilmée en anglais avec test-105 (ouverture → Not now → I agree → Autoriser), fuites floutées (« Al… », avatars, étiquette « Travail »), relu par 2 agents.
- Verdict des relecteurs : **pas prête**. La suite vient de l'ancienne version : SMS avec groupe sanguin alors que l'écran dit « non envoyé » ; activation, fausse alerte et désactivation absentes. Risque : refus de la déclaration SMS.
- **Décision d'Elaid : refilmer les étapes 2 à 9 en une prise, appli en anglais, test-107.** Plan exact : `play-store/declaration-sms.md`, fin de la section 3. Garder l'étape 1 = v8 de 0 à 38,9 s. Scripts du montage : `play-store/montage-video/`.
- ✅ Corrigé en **test-108** (17/11 soir, APK + AAB dans Releases) : la 2ᵉ fenêtre d'explication SMS coupée en haut. Cause : « Mes urgences » a un flou d'arrière-plan (backdrop-filter) qui calait les fenêtres posées dedans sur elle et pas sur l'écran. Les fenêtres question / info / alerte reçue sont maintenant de vraies `<dialog>` du dessus (`www/js/sos.js`). Retour = « Pas maintenant » sur la question ; l'alerte d'un membre ne se ferme qu'avec « J'ai vu » et attend la fin de mon propre compte à rebours. Vérifié dans Chrome (412×915, faux module SMS) ; pas encore sur téléphone. **Filmer les étapes 2 à 9 avec test-108** (au lieu de test-107).
- **E-mails FR/AR/EN réglés (17/11, 19 h 36)** : Supabase ignorait les modèles du tableau de bord (modèle bien enregistré, e-mails toujours en anglais). Solution : fonction `supabase/functions/send-email` branchée en « Send Email hook » (HTTPS, activé) ; elle envoie elle-même par Gmail (port 465, elaidremilipro@gmail.com) avec nos textes en 3 langues. Secrets dans Supabase (pas dans le dépôt) : `GMAIL_APP_PASSWORD`, `SEND_EMAIL_HOOK_SECRET`. Vérifié : « Mot de passe oublié » → hook OK, e-mail reçu en boîte de réception avec le sujet « MotoRoute : nouveau mot de passe / كلمة مرور جديدة », lien vers nouveau-mot-de-passe.html. Pas encore essayé : e-mail d'inscription (même code) et clic sur le lien. Retour arrière : désactiver le hook.
- Compte de l'ami sofianejoker03 : confirmé (17/11 soir, dit par Elaid).

**Point précédent : 16/11 soir — test-107 + e-mails par Gmail (plus de spam).**
- E-mails d'authentification Supabase envoyés par **Gmail** (smtp.gmail.com, port 587, compte `elaidremilipro@gmail.com`, nom « MotoRoute », mot de passe d'application « Supabase » rangé dans « Secret »). Cause du spam : expéditeur @gmail.com relayé par Brevo (non authentifiable). Test du 16/11 21 h 22 : reçu en boîte de réception Gmail, SPF/DKIM/DMARC = pass. Hotmail pas encore testé. Limite Gmail : 500 e-mails / 24 h.
- test-107 : message « cette adresse a déjà un compte » (Supabase n'envoie rien pour une adresse déjà inscrite) + rappel Spam/Promotions.
- Piste suivante (essai fait, non publié, branche locale `essai-google`) : bouton « Continuer avec Google » (@capgo/capacitor-social-login + signInWithIdToken) ; demande ID clients Web + Android (SHA-1 clé APK + clé App Signing Play) et Google activé dans Supabase.
- À faire : modèles d'e-mails en français/arabe (Supabase → Emails → Templates) ; compte de l'ami (sofianejoker03) à confirmer par « Renvoyer l'e-mail ».

**Point précédent : 12/11 soir — test-105 publiée (consentements, Google Play, loi 18-07).**
- test-105 (commit 4440f1c, APK + AAB dans Releases) : fenêtre SMS « J'accepte / Pas maintenant » (Retour = non) ;
  case d'accord santé non cochée par défaut (sans elle : groupe sanguin absent du serveur, SMS, groupe, WhatsApp, QR) ;
  case « J'ai prévenu ce contact » ; « Fausse alerte » = plus aucun SMS automatique, lien sms: « je vais bien » pré-rempli ;
  synchro de fiche qui n'efface plus le local ; docs (confidentialité, conditions, suppression), déclaration SMS et sécurité des données à jour.
- Vidéo de démonstration v4 (hors dépôt) : noms, contact, coordonnées et carte floutés, traduction anglaise de l'explication.
- RESTE : installer test-105 + « Simuler une chute » ; refilmer l'étape 1 avec test-105 (appli en anglais : ouverture → Not now → I agree) ;
  YouTube non répertoriée + Play Console ; décider du SMS de test ; sos-push : titre de la sirène = prénom du profil (à aligner) ;
  pas de marquage « fausse alerte » côté groupe (sos_alerts sans UPDATE) ; ANPDP : déclaration + autorisation de transfert (art. 44).

**Point précédent : nuit du 07 au 08/11 — test-104 (audit des 6 relecteurs corrigé).**
- Bilan complet : https://claude.ai/artifact/6fp5xrMXHyunemKSmA2R2m (doc « MotoRoute — Bilan des 6 relecteurs »).
- test-104 (commit 25b6dfa) : compte à rebours SOS sur l'heure réelle + écran allumé + Retour bloqué ; plus de double déclenchement ;
  codes d'erreur SMS traduits (111 = refusé par le réseau : crédit insuffisant ou réseau instable) + 2 nouveaux essais à 20 s (le dernier sur la SIM par défaut) ;
  module Android : 2 numéros max, plafond 6 SMS/10 min compté en morceaux, SMS de test limité à 2 places, envoi refusé rendu ;
  position GPS rafraîchie si > 3 min sinon âge dans le SMS ; numéro mal écrit signalé ; explication SMS avec OK / Annuler (cite nom, moto, groupe sanguin, position) ;
  gSms() supprimé ; mention « détection seulement appli ouverte ». Testé dans Chrome avec un faux module SMS (Retour, décompte, réessai : OK).
- 08/11 matin, à la demande d'Elaid : supabase/securite-07-11.sql EXÉCUTÉ (06 h 45, délai de 24 h dans les groupes publics ; aucun membre actuel bloqué)
  et sos-push corrigée DÉPLOYÉE (06 h 50, version 14, code en ligne relu). Pas encore essayée par une vraie alerte : « Simuler une chute » ou
  « Tester la sirène chez eux » avec test-104.
- Vidéo de démonstration : Google exige l'ouverture de l'appli et le REFUS de l'autorisation (answer/11150561) → refilmer l'étape 1 avec test-104 ; le reste du montage est prêt (numéros floutés, relu image par image).
- Play Console : déclaration SMS corrigée (SMS de test vers le 1er numéro d'urgence), sécurité des données alignée (position précise + nom partagés, données AdMob), services de premier plan micro + lecture multimédia à déclarer (voir declaration-micro-talkie.md).

**Point précédent : 07/11, 16 h 30 — test-103 (Elaid fatigué, reprise plus tard).**
- test-102 : « Position partagée » n'est plus une pastille verte flottante : ligne discrète dans la page (Sorties, Route sous le SOS, Conduite), rouge si un motard décroche.
- test-103 : SOS de l'écran de connexion tout en bas, en contour rouge (« 🆘 SOS : besoin d'aide ? »).
- Compte examinateur Google prêt : remilielaid2026@gmail.com (« Google Review », groupe Essay + sortie, fiche d'urgence, `mr_dev` activé dans les données du compte). Doc de la déclaration : https://claude.ai/artifact/ET19t6jpugZsQhfDrYQPtz (copie `play-store/declaration-sms.md`).
- **Reste, dans l'ordre :** 1) installer test-103, se reconnecter au compte examinateur et vérifier « Simuler une chute » ; 2) filmer la vidéo (6 étapes du doc) ; 3) Play Console : déclaration SMS, micro/musique + 2 vidéos, accès examinateur, sécurité des données, classification 16+, 12 testeurs ; 4) après le 1er envoi : SHA-1 de la clé Google dans la clé Android (Google Cloud) ; 5) Supabase : supprimer fcm-check, protection des mots de passe, vérifier Brevo ; 6) essais sans rouler (6 séances) et casque Bluetooth du talkie ; 7) plus tard sur la moto : calibrage / inclinaison (test-97).
- Non vérifié : la version « sans SMS » n'a jamais été compilée pour de vrai ; rien de test-98 à test-103 essayé sur téléphone par Claude.

**Point précédent : 07/11, 15 h 30 — test-100 : décision d'Elaid, on garde le SMS automatique et on le déclare à Google ; appel automatique RETIRÉ.**
- L'appel ne transmettait pas la position (la voix sortait sur le haut-parleur du motard). Plus de `CALL_PHONE` (contrôle de fabrication : sa présence fait échouer), plus de case « appeler » ni de « tester l'appel ». Restent : SMS automatique, alerte de groupe, anges gardiens. Les liens « Appeler » (tel:) manuels restent.
- Déclaration SEND_SMS, justification des alternatives, script de la vidéo, fiche Play et accès examinateur : `play-store/declaration-sms.md`. Politique de confidentialité mise à jour (SMS seul, plus d'appel).
- Plan B si refus : fabrication à la main avec `sans_sms` (ni SEND_SMS ni CALL_PHONE).

**Point précédent : 07/11, après-midi — test-98 (audit à 6 agents du 07/11, 10 corrections).**
- **SOS sans compte** : bouton SOS rouge sur l'écran de connexion (appel, SMS, WhatsApp vers le numéro enregistré + 14 / 17) ; la fenêtre « Mes urgences » n'est plus fermée par l'écran de connexion.
- **Plan B SMS** : fabrication « sans SMS » (case `sans_sms` en lançant le workflow à la main, ou variable de dépôt `MR_NO_SMS=1`) : pas de SEND_SMS, appel automatique gardé, SMS prérempli à toucher. Par défaut rien ne change.
- **GPX** : KML (Google My Maps) accepté, KMZ expliqué, « & » et préfixe `gpx:` acceptés, encodages ISO-8859-1/UTF-16 lus, vrais messages d'erreur, refus envoyés à Sentry (« GPX : import refusé », sans coordonnées). Essayé avec 12 fichiers dans Chrome.
- **SOS** : 15 s au plus par essai d'envoi (`www/js/sos.js`). **Fiche d'urgence** vidée → effacée aussi du compte (`www/js/fiche-sync.js`).
- **Route** (`www/js/route-ordre.js`) : SOS en haut, puis Musique, Bonnes adresses, Premiers secours, Chute, Danger ; le reste dans « 🧰 Plus d'outils ». SOS de Route gardé discret (choix d'Elaid du 02/11) mais 48 px ; SOS du haut 40 px (zone 48), 🔑 48 px.
- Textes : message technique d'Annonces, textes « démo » des vitrines retirés, Carnet « ton premier trajet », textes SOS/musique à 14 px, commandes musique dans le bon sens en arabe.
- Icône 512 en RGBA ; politique de confidentialité : Cloudflare R2 (cartes) et envoi des mesures à Sentry.
- **test-99** : boutons « Simuler une chute » / « Simuler le moteur » cachés (décision d'Elaid). Mode essai : 7 touchers rapides sur le titre de la fenêtre du compte (🔑) les affichent ou les recachent (`mr_dev`, sur ce téléphone).

**➡️ Dernier point : 06/11, 21 h 30 — test-94 publiée.**
- **Inclinaison** (`www/js/lean.js`, `www/js/inclinaison.js`, `www/index.html`) : pic tenu 1,5 s ; référence « moto droite » réapprise en ligne droite (`Ur`) ; boîte noire 1 ligne/s + bouton « 📡 Envoyer les mesures » (Sentry MOTOROUTE-4, `captureMessage` car la lib Sentry n'a pas `withScope`) ; réglage tableau de bord séparé gauche/droite (`S.leanKL`/`S.leanKR`, inclinaison > 0 = gauche ; inversion corrigée en test-93) ; valeurs tapées gardées si l'écran se redessine.
- **Constats sur les mesures du 06/11** : tableau de bord 32/29 contre appli 27/17 (après-midi) ; le soir, la valeur vitesse × rotation (`lss`) saute de ±62° en 1 s (téléphone qui bouge/vibre ?) et `ref_apprise` reste à 0 (conditions d'apprentissage trop strictes). À faire : savoir où est fixé le téléphone, filtrer les sauts avec le GPS, revoir l'apprentissage, réglage moyen sur 2–3 trajets ; Elaid doit « Annuler le réglage » (×1,71 à droite trop fort).
- **Musique** : bouton « 🎶 Ouvrir Ground Music » (`openApp`, com.groundmusic.app) ; commandes ⏮ ⏯ ⏭ ⏹ toujours visibles en haut de Route, touches multimédia natives (`mediaKey`) quand MotoRoute ne joue rien — à essayer sur téléphone.
- **GPX** : sélecteur `accept="*/*"`, BOM/espaces en tête acceptés, message « Ce fichier n'est pas un GPX » ; symptôme exact chez Elaid pas encore connu.

**Point précédent : 06/11, 09 h 15 — test-84 publiée (APK + AAB) : téléchargement des cartes hors ligne fiabilisé (`www/js/cartes-hors-ligne.js`). Cause des 313 échecs de test-83 : pas confirmée (soupçons : limite de débit du lien public r2.dev de Cloudflare, écritures IndexedDB comptées deux fois). Correctif : 5 essais par tuile (pauses 1-2-4-8 s, délai max 25 s), attente du retour du réseau, 3 requêtes en parallèle, tuile « réussie » seulement une fois écrite, seconde passe sur les échecs, zone « prête » seulement à 100 %, reprise d'une zone incomplète identique, écran gardé allumé, cause de l'échec affichée entre parenthèses. docs/app (version iPhone) resynchronisée avec www (elle n'avait pas le bouton « Renvoyer l'e-mail »). Vérifié : essai simulé (0 % et 30 % de refus = 0 tuile perdue) et sur le téléphone d'Elaid : zone « mazouna » 50 km, 9 Mo, ✅ prête, sans échec. À faire : supprimer l'ancienne zone ⚠️ (8,1 Mo, test-83) ; essai en mode avion (carte + SOS hors ligne) ; essayer le bouton de renvoi d'e-mail ; avant Google Play : domaine personnalisé Cloudflare pour les cartes (désactiver r2.dev, CORS : ExposeHeaders etag/content-length/content-range, MaxAge élevé), pas encore fait.**

**➡️ Dernier point : 06/11, 00 h 15 — test-81 : bouton « Renvoyer l'e-mail de confirmation » sous « Mot de passe oublié ? » (FR/AR/EN, `sb.auth.resend`, `www/index.html`, commit f535ee1). Cause : le testeur Chakib (Hotmail) ne recevait pas le mail de confirmation (envoyé par Supabase/Brevo à 23 h 50) → e-mail confirmé à la main dans la base à 00 h 04 ; il ne s'était pas encore connecté à 00 h 10. test-81 ne contient pas encore les réglages des cartes R2 (mode hors ligne : voir le point du 05/11 22 h 50, la publication prévue devient test-82). À faire : installer test-81, essayer le bouton avec un compte non confirmé, vérifier que Chakib se connecte.**

**➡️ Dernier point : 29/10 — test-67 — lire d'abord POINT-29-10.md (corrections de l'audit : API 36, SOS en file d'attente, Mes urgences ; SQL supabase/test-67.sql à exécuter par Elaid ; talkie-walkie prévu plus tard).**

**➡️ Dernier point : 25/10 — test-66 — lire d'abord POINT-25-10.md (inclinaison anti-vibrations `www/js/lean.js` + banc d'essai `scripts/banc/`, musique en arrière-plan `MrMusicService`, chute moins sensible aux vibrations).**

**➡️ Dernier point : 24/10, 23 h 45 — test-65 — lire d'abord POINT-24-10.md (encadré « Point de reprise » en haut : publicité AdMob bannière + plein écran ; avant : Bonnes adresses, clé Google restreinte). Avant : 23/10, 10 h 50 — lire d'abord POINT-23-10.md (relecture de sécurité : sirène SOS, codes partenaires, fonctions serveur), puis POINT-22-10.md.**

**Point de reprise : 22 octobre 2026 — test-46 : VRAIE cause de la sirène muette trouvée dans les journaux : Firebase refusait tout envoi (« Invalid data payload key: from », mot réservé). sos-push v4 utilise « who » ; vérifié par envoi Firebase « validate_only » sur les 2 téléphones (from refusé, who accepté). L'app lit who (ou from). Avant : test-45 : sirène ange gardien – liens Elaid⇄Ali OK (table guardians), mais 3 essais à 0 envoi et table push_tokens VIDE : l'ancienne sos-push effaçait le jeton à toute erreur INVALID_ARGUMENT/NOT_FOUND. sos-push v3 déployée : n'efface que sur UNREGISTERED, renvoie l'erreur exacte (champ errors) ; l'app redemande un jeton neuf si le sien a été effacé et se réenregistre toutes les 30 min. Avant : test-44 : code « ange gardien » qui ne faisait rien (l'écran se redessinait et effaçait le code tapé : mr_guard_join jamais appelé, vu dans les journaux Supabase) → corrigé ; « MotoRoute Plus » devient une rubrique qui s'ouvre avec ses 10 outils ; SMS d'urgence confirmés reçus par Elaid (nécessite du crédit SMS). Avant : test-43 : présentation d'entrée qui ne marchait pas sur le 2ᵉ téléphone → les 9 vidéos étaient chargées d'un coup (trop pour les décodeurs d'un téléphone modeste) ; maintenant 2-3 à la fois, photo réaliste d'attente (video/sceneN.jpg), plus jamais de décor 3D ; vidéo illisible signalée à Sentry. Avant : test-42 : « Revoir mon trajet en 3D » et la simulation dessinée de l'Inclinaison colorée RETIRÉES (Elaid : pas de dessin animé dans l'app ; ne les remettre que sous forme de vraies vidéos réalistes, avec son accord). Avant : test-41 (inclinaison fiabilisée, SOS : vrais rapports SMS, boutons de test, sirène vérifiée côté serveur).**


### 04/12 vers 13 h 45 : vidéo YouTube en ligne
- Vidéo v11 mise en ligne par Elaid, **Non répertoriée** : **https://youtu.be/jsZCXQYPMCI** (lien vérifié par oEmbed depuis le PC : titre « MotoRoute - crash detection and emergency SMS (SEND_SMS permission demo) » ; la variante avec un l minuscule à la fin n'existe pas).
- Tous les textes Play Console à coller (lien, Texte 1, Texte 2, Texte 3, Accès à l'appli) sont réunis dans `play-store/montage-video/v11/play-console-a-coller-04-12.txt`, copié aussi sur le PC : `C:\Users\Hp\Documents\MotoRoute-video-Google-19-11\play-console-a-coller-04-12.txt`. AAB à envoyer : **MotoRoute-117.aab**.
- **Play Console (04/12, 14 h)** : l'appli n'existait pas encore dans le compte (compte personnel « Remili elaid », ID 6876478719556828364). **Créée** : nom MotoRoute, package **com.motoroute.app** (vérifié dans le manifeste de MotoRoute-117.aab), langue fr-FR, Appli, **Sans frais**, Signature d'application Play acceptée (clé générée par Google ; notre clé « motoroute » = clé d'importation → ajouter ensuite la SHA-1 de la clé Google dans Firebase / Google Cloud). ID de l'appli : 4975146141726476688.
- Tests internes : liste de diffusion **Club MotoRoute** = elaidremili@gmail.com, alliloulepatron@gmail.com, remilielaid2026@gmail.com (enregistrée et cochée, 3 utilisateurs, vu sur photo à 14 h 07). AAB téléchargé sur le PC : `Documents\MotoRoute-test-117\MotoRoute-117.aab` (34 259 882 octets, identique à GitHub).
- **Reste pour Elaid (clics dans Chrome, Claude ne peut pas cliquer : conversation non reliée au PC)** : 1) ~~enregistrer la liste et cocher Club MotoRoute~~ fait ; 2) Versions → Créer une release → clé générée par Google → importer MotoRoute-117.aab → noter de version → Suivant ; 3) remplir ce que Google réclame (déclaration SMS avec les textes de `play-console-a-coller-04-12.txt`, Accès à l'appli, Sécurité des données, public cible 18+, annonces) ; 4) Enregistrer et publier ; 5) ouvrir le lien d'invitation sur les téléphones.

## ✅ test-41 (22/10) — retours d'Elaid sur test-40
**Constats d'Elaid** : en voiture sur autoroute, inclinaison jusqu'à 71° sans pencher le téléphone ; SOS testé avec le 2ᵉ téléphone : l'appel part mais le contact n'entend pas la voix, le SMS n'arrive jamais, la sirène ne sonne pas.

**Diagnostic serveur (Claude, via les connecteurs Supabase)** :
- Clé Firebase OK, jeton Google OK, jetons des 2 téléphones (Elaid, Ali) **valides** (contrôle FCM « validate_only », aucune notification envoyée).
- La sirène n'a pas sonné car **personne n'était relié** : 0 ange gardien, et les comptes Elaid/Ali ne sont dans aucun groupe commun → la fonction `sos-push` a répondu « 0 destinataire » (journal du 20/10, 21 h 11).
- Fonction temporaire `fcm-check` désactivée (renvoie 410) → **à supprimer** dans Supabase → Edge Functions (le connecteur ne sait pas supprimer).

**Inclinaison** : 71° = plafond du calcul (asin 0,95). Causes : axe de calibrage resté celui du support moto alors que le téléphone était posé autrement dans la voiture, vibrations amplifiées par la vitesse. Corrections : axe vertical suivi en continu (plus besoin de recalibrer), gyroscope lissé et limité à 50°/s, contrôle par le virage mesuré au GPS (≤ angle GPS + 10° sauf virage franc et régulier au gyroscope), dérive du gyroscope apprise en ligne droite, plafond 62°, zone morte < 4°.
Simulation (avant → après) : voiture tout droit 120 km/h avec vibrations 44° → 4,5° max (0° affiché) ; courbe d'autoroute r = 800 m : 40° → 8° (angle physique 8°) ; moto virage 25,3° → 25,2° ; virage 34,3° → 34,3° ; entrée de virage : 25° atteint en ≈ 2 s comme avant.

**SOS** :
- Voix pendant l'appel GSM : impossible (Android). Textes corrigés : l'appel fait sonner le contact, la voix arrive chez lui par la **sirène ange gardien**.
- SMS : l'ancien « 📬 reçu » était faux (il ne lisait pas le rapport de l'opérateur, et Android 12+ retirait ce rapport à cause de FLAG_IMMUTABLE). Maintenant : vrai statut (remis / échec / en attente / pas de rapport → vérifier Spam ou Messages bloqués) et **nom de la SIM utilisée** (ex. « SIM 2 (Mobilis) »).
- Nouveau bouton **📩 Tester le SMS** (SMS simple sans GPS) et **🔔 Tester la sirène chez eux** (carte Anges gardiens).
- Écran SOS : message rouge clair quand personne n'a reçu la sirène.

**À tester par Elaid (2 téléphones)** :
1. Installer test-41 sur les deux.
2. Sur le 2ᵉ téléphone (compte Ali) : Route → Détection de chute → « Veiller sur un motard » → entrer le code d'Elaid.
3. Sur le téléphone d'Elaid : « 🔔 Tester la sirène chez eux » → le 2ᵉ téléphone doit sonner et lire le message.
4. « 📩 Tester le SMS » : noter la SIM affichée et le rapport de l'opérateur ; regarder aussi Spam / Bloqués sur le 2ᵉ téléphone.
5. Trajet en voiture puis à moto : inclinaison proche de 0° en ligne droite.

## 🚧 En cours (20/10, 17 h 55) — Alertes sonores gratuites + « anges gardiens »
Constats : SMS remis (accusé de réception) mais pas vu par le contact → filtré chez lui (Spam / Bloqués / Expéditeurs inconnus) ; voix pendant l'appel GSM impossible (Android interdit d'injecter du son, l'anti-écho efface le haut-parleur). Aucun service d'appel gratuit durable (essai Twilio : 30 jours, 5 numéros).
Solution choisie par Elaid : notification d'urgence gratuite (Firebase) → le téléphone du proche sonne (sirène) et lit l'alerte à voix haute.
- ✅ Projet Firebase « Motoroute » (motoroute-9f566), appli Android com.motoroute.app enregistrée.
- ✅ Clé de compte de service : Google Doc « Clé google base » (Drive, dossier Secret). ⚠️ Visible sur des captures du chat → la régénérer et supprimer l'ancienne une fois tout validé.
- ✅ Supabase : tables push_tokens, guardian_codes, guardians, sos_push_log + fonctions mr_my_guard_code, mr_guard_join, mr_guard_list (script supabase/alertes-sonores.sql exécuté par Elaid, vérifié).
- ✅ Fonction serveur `sos-push` en ligne (Supabase Edge Functions).
- ✅ Code app prêt sur la branche `alertes-sonores` : www/js/push.js (jeton, canal sirène, réception, lecture vocale, carte « Mes anges gardiens » avec code à 6 lettres), MrSms.speak (voix sur canal alarme), sirène android-res/sos_alarm.wav, plugin @capacitor/push-notifications, SOS qui appelle sos-push.
- ✅ Secret `FCM_SERVICE_ACCOUNT` enregistré dans Supabase par Elaid (20/10, 18 h 03).
- ✅ google-services.json reçu (texte collé par Elaid) → android-res/google-services.json ; branche fusionnée → test-40.
- ⏳ À FAIRE : (4) tester avec 2 comptes (code ange gardien, simulation de chute → sirène + voix) ; (5) le test « afficher la carte anges gardiens avec faux serveur » n'a pas été lancé.


## ✅ test-39 (20/10, 17 h 20)
- Essai test-38 d'Elaid : l'app affiche « SMS parti » mais le contact ne reçoit rien ; après le SMS, aucun appel ; avec « Tester l'appel vocal », l'appel passe mais le contact n'entend rien au décroché.
- SMS : un seul SMS court (≤ 160 caractères en FR/EN), **sans lien internet** (les liens Google Maps font souvent bloquer le SMS par l'opérateur ou le filtre anti-spam du téléphone qui reçoit) → coordonnées en clair « GPS 36.71234,4.04567 ».
- Simulation : le SMS TEST est maintenant **suivi de l'appel de test** (avant : appel seulement si le SMS échouait). Vraie chute : SMS puis appel (inchangé, selon la case).
- Voix pendant l'appel : non entendue par le contact → limite d'Android (une app ne peut pas injecter de son dans un appel GSM ; le filtre anti-écho efface le haut-parleur). Solution fiable = appel vocal lancé par un serveur (Bird) → décision d'Elaid à prendre.

## ✅ test-38 (20/10, 16 h 40)
- Demande d'Elaid : si le SMS ne passe pas, appeler le contact et lui annoncer la chute par un message vocal.
- Vraie chute : SMS puis appel (même si l'option d'appel est décochée quand aucun SMS n'est parti). Simulation : appel de test seulement si aucun SMS n'est parti.
- Pendant l'appel : haut-parleur activé + volume au maximum + message lu en boucle par la synthèse vocale du téléphone (FR / AR / EN) : nom, moto, « a fait une chute… », coordonnées GPS chiffre par chiffre. Le micro transmet la voix (Android n'autorise pas d'injecter du son directement dans un appel) → à valider sur le vrai téléphone : certains filtres anti-écho peuvent atténuer la voix.
- Bouton « 🔊 Tester l'appel vocal » dans la carte « Détection de chute » (avec confirmation).
- Plan B si la voix passe mal : appel vocal envoyé par un serveur (ex. Bird, payant, nécessite internet).

## ✅ test-37 (20/10, 16 h 20)
- Essai test-36 : l'app disait « SMS envoyé » mais le contact n'a rien reçu → l'ancien module ne vérifiait pas le vrai résultat.
- Module MrSms refait : choix de la carte SIM (SIM SMS par défaut, sinon 1re SIM active — utile sur double SIM), vrai résultat du réseau (pas de réseau / mode avion / refus opérateur-crédit / pas de réponse en 60 s), accusé de réception « 📬 reçu par le téléphone » quand l'opérateur le fournit. Autorisation READ_PHONE_STATE ajoutée (groupe Téléphone).
- SMS court sans émojis ni accents (≈ 185 caractères, 2 parties) : « MotoRoute SOS: … ».

## ✅ test-36 (20/10, 15 h 45)
- Essai d'Elaid en test-35 : « SMS non envoyé (autorisation SMS refusée) ». Cause : Android 15+ bloque l'autorisation SMS des apps installées par APK (hors Google Play) → il faut ⋮ → « Autoriser les paramètres restreints » dans les infos de l'app, puis Autorisations → SMS → Autoriser. Disparaît une fois l'app sur Google Play.
- Carte « Détection de chute » : état de l'autorisation (✅ / ❌), boutons « Autoriser les SMS » et « Ouvrir les réglages » (nouvelle méthode Android `openSettings`) + explication.
- Écran SOS : plus de « SMS envoyé » trompeur quand rien n'est parti ; en simulation, l'autorisation est redemandée avant l'envoi.

## ✅ test-35 (20/10, 15 h 15)
- Langue : un seul bouton 🌐 qui affiche la langue actuelle (FR / ع / EN) ; un appui ouvre un petit menu Français / العربية / English. Place gagnée dans la barre du haut.

## ✅ Fait le 20/10 (14 h 50) — test-34 : corrections après l'essai d'Elaid
- **SOS de chute vraiment automatique** (Android) : au bout des 2 min, le téléphone envoie **lui-même un SMS** (nom, moto, groupe sanguin, lien Google Maps) aux 1 ou 2 numéros de la fiche d'urgence, puis **appelle le premier**. Marche sans internet (le réseau mobile suffit). Le GPS est redemandé juste avant l'envoi s'il manquait. Module Android `MrSms` écrit par `scripts/patch-android.js` (autorisations SEND_SMS + CALL_PHONE).
- « Simuler une chute » : SMS et alerte aux groupes marqués **🧪 TEST — ce n'est PAS un vrai accident**, sans appel.
- Fiche d'urgence : **deuxième numéro** ; accès direct depuis 🪪 Mon espace (bouton « Fiche d'urgence et contact SOS ») et depuis la carte « Détection de chute » (contact en vert, ou en rouge s'il manque). Activer la détection demande les autorisations SMS/Téléphone puis ouvre la fiche si aucun numéro.
- iPhone / navigateur : un SMS ne peut pas partir seul (limite d'Apple) → le SMS s'ouvre prérempli, il faut appuyer sur Envoyer ; c'est écrit dans l'app.
- WhatsApp automatique : **impossible depuis le téléphone** (WhatsApp l'interdit) ; possible seulement via un serveur WhatsApp Business payant (ex. Bird) → à décider plus tard.
- **Boutons du haut** : le titre « MotoRoute » passait par-dessus et bloquait les appuis → corrigé ; boutons agrandis (44 px de haut).
- **Coupures d'image** : les vidéos de fond (8 s) sautaient d'un coup de la fin au début → maintenant fondu enchaîné avec le second lecteur, 1 s avant la fin.
- Politique de confidentialité FR/AR/EN : SMS et appel automatiques ajoutés.
- ⚠️ **Google Play** : l'autorisation SEND_SMS impose de remplir la **déclaration « Autorisations SMS et journal d'appels »** dans la Play Console → cas « Alertes de sécurité physique / d'urgence par SMS » (https://support.google.com/googleplay/android-developer/answer/10208820). Si Google refuse : plan B = SMS envoyés par un serveur.


## ✅ Fait le 20/10 (14 h) — suivi des plantages Sentry
- Projet Sentry **motoroute** (organisation remili-elaid, région Europe) créé par Claude via le connecteur Sentry.
- `www/lib/sentry.min.js` (Sentry 11.8.0, embarqué : marche aussi hors ligne) + `www/js/sentry-init.js` chargés en tête de `index.html`.
- Confidentialité : pas d'utilisateur, pas d'IP, liens coupés avant « ? » / « # », positions GPS, e-mails et téléphones masqués, ni la console ni ce qui est tapé.
- Version dans Sentry : `motoroute@test-NN` sur Android (écrit par `scripts/patch-android.js`), `motoroute@web` sur iPhone/navigateur.
- Pour voir les erreurs : demander à Claude « regarde Sentry » (connecteur) ou sentry.io → Issues.


## ✅ Fait le 20/10
- Analyse complète de l'app + corrections : SOS chute **réellement envoyé aux groupes** (alerte rouge + sirène chez les membres, app ouverte), bouton « 📣 Alerter mes groupes », sécurité des groupes, confidentialité FR/AR/EN à jour, QR et polices hors ligne, AdMob configurable, fenêtres MotoRoute à la place des alertes grises.
- **🎬 Revoir mon trajet en 3D** (onglet Conduite) : route 3D du vrai tracé, vitesse + inclinaison, caméras 360°/poursuite/drone/côté/cinéma, carte OSM, tronçon A→B, film à partager.
- Film réaliste IA (Haïzer → Tikjda) : fait puis **retiré de l'app** (« trop d'erreurs ») ; ne pas le remettre sans accord. ≈ 6 $ de clips sur le compte Composio.
- **Supabase : les 3 scripts exécutés** (sécurité groupes, alertes SOS, comparaison trajets).

## 🔜 Reste à faire

```mermaid
flowchart TD
  A[📱 Installer test-32] --> B[Tests sur le téléphone]
  B --> B1[Trajet Conduite → 🎬 Revoir en 3D + 📊 Comparer]
  B --> B2[Pub AdMob + bouton ＋ ne chevauchent plus la barre]
  B --> B3[Carte membre QR sans internet]
  A --> C[👥 Tests à 2 téléphones]
  C --> C1[Alerte SOS : simuler une chute sur l'un → alerte rouge sur l'autre]
  C --> C2[Groupe « Sur validation » : demander / accepter]
  C --> C3[Comparer → onglet Membres]
  D[🏍 Partenaires & utilisateurs] --> D1[Démo espace annonceur à Simou Cycle]
  D --> D2[Retour de l'ami iPhone]
  E[🛒 Google Play] --> E1[Justificatif d'adresse – BLOQUANT]
  E1 --> E2[12 testeurs Gmail – 14 jours]
  E --> E3[Compte AdMob → variables GitHub ADMOB_APP_ID + ADMOB_BANNER_ID]
  E --> E4[Play Console : compte de test + fiche d'urgence = donnée de santé]
  E2 --> F[🚀 Publication]
  E3 --> F
  E4 --> F
  G[💬 Décisions] --> G1[Studio IA : budget / vidéos / compte fal.ai]
  G --> G2[Voix arabe darija pour la présentation]
  G --> G3[Vérifier le solde Composio]
  G --> G4[Vrai film filmé + données du trajet ?]
```

1. **Installer test-32** (onglet Releases du dépôt).
2. **Tests seul** : trajet → Revoir en 3D + Comparer ; pub et bouton ＋ ; carte membre QR sans internet.
3. **Tests avec un 2ᵉ téléphone** (quand Elaid en a un) : alerte SOS de chute entre 2 comptes du même groupe (app ouverte sur le 2ᵉ, simuler la chute sur le 1er, attendre 2 min) ; groupe « Sur validation » ; Comparer → Membres.
4. **Simou Cycle** : montrer la démo de l'espace annonceur.
5. **Ami iPhone** : retour sur installation, connexion, GPS, musique.
6. **Google Play** : justificatif d'adresse (bloquant) → 12 testeurs Gmail ; compte AdMob ; compte de test + déclaration santé dans la Play Console.
7. **Décisions** : Studio IA, voix arabe, solde Composio, vrai film filmé.

⚠️ Règle : chaque changement de `www/` est aussi copié dans la version iPhone (`scripts/maj-version-web.sh`) dans le même envoi.
Pour reprendre, dis simplement à Claude : « On reprend MotoRoute, lis REPRISE.md dans mon dépôt Elaid ».

## Version du 20/10 (midi) — film d'exemple dans l'app (RETIRÉ à 12 h 55 : Elaid trouve « trop d'erreurs » ; ne plus le remettre sans son accord)

- **Film réaliste v3** (Haïzer → col de Tikjda, Elaid sur Z H2, 1 min 14) : 12 plans Veo, sans marche arrière (les passages où la caméra tournait plus vite que la moto ont été coupés après mesure du mouvement), plan « au ras de la caméra » demandé par Elaid (caméra fixe au bord du virage, la moto passe en frôlant l'objectif), 360° gardés seulement là où la moto avance clairement, compteur / inclinaison calés sur l'image, kilomètres dans l'ordre (2,2 → 23,8 km). Coût total des clips IA ce jour ≈ 6 $ (compte Composio d'Elaid).
- **Dans l'app** : `www/video/exemple-trajet.mp4` (540×960, 10 Mo) + affiche `exemple-trajet.jpg`. Carte « 🎥 Film de trajet – exemple » en tête de l'onglet Conduite (mention « images créées par IA, données GPS réelles ») et bandeau d'accroche en haut de Sorties (✕ pour le masquer) qui ouvre le film.
- Rappel honnête : un film pour chaque membre sur sa route = images IA « ressemblantes » (pas sa vraie route), ≈ 3–4 $ par film → à décider plus tard (option payante / limitée).

## Version du 20/10 (matin) — analyse complète de l'app, corrections + Revoir mon trajet en 3D

**Supabase : FAIT le 20/10 à 13 h 16 par Elaid** (sos-alertes + securite collés ensemble → règle members_insert_safe visible ; comparaison-trajets → « Success »). Astuce : coller le CONTENU des scripts, pas leur nom ; sur téléphone l'éditeur ajoute parfois une « ) » en trop à la fin, à effacer.

~~Ancienne consigne :~~ **À faire par Elaid dans Supabase (SQL Editor → coller → Run), dans cet ordre :**
1. `supabase/securite.sql` — ferme la porte des groupes : plus personne ne peut entrer dans un groupe « sur validation » ou privé sans l'accord du chef / le code, et un membre ne peut plus se mettre « actif » ou « chef » lui-même. Le résultat affiche la liste des règles restantes.
2. `supabase/sos-alertes.sql` — table `sos_alerts` pour les alertes SOS envoyées aux groupes (+ temps réel, effacement après 7 jours).
3. (toujours en attente) `supabase/comparaison-trajets.sql`.
Testés tous les deux sur une base Postgres d'essai : entrée directe refusée (groupe sur validation, privé, se faire chef), demande « en attente » acceptée, chef qui crée son groupe OK ; SOS envoyé seulement vers ses groupes actifs, lu seulement par les membres, impossible d'usurper un autre compte.

**Corrections :**
- **SOS chute (le plus important)** : avant, l'écran disait « alerte diffusée au groupe » mais rien ne partait. Maintenant, après les 2 minutes, l'alerte (prénom, moto, groupe sanguin, position) est vraiment envoyée aux membres actifs de tous ses groupes ; l'écran dit si c'est envoyé (« ✅ Alerte envoyée à N groupes ») ou pourquoi pas (pas connecté, aucun groupe, pas de réseau → 3 essais). Chez les autres membres, l'app ouverte affiche une alerte rouge plein écran avec sirène, vibration et « 📍 Voir sa position ». SOS manuel (onglet Route) : nouveau bouton « 📣 Alerter mes groupes ». Limite honnête affichée : les membres la reçoivent si MotoRoute est ouvert (les notifications app fermée demanderont Firebase plus tard).
- **Politique de confidentialité** (FR/AR/EN, 20/10) : trajets partagés, alertes SOS, playlists, Brevo, Radio Browser/Audius, caméra/micro, OpenStreetMap pour la 3D, fiche d'urgence = donnée de santé.
- **AdMob** : il suffira d'ajouter dans GitHub → Settings → Secrets and variables → Actions → **Variables** : `ADMOB_APP_ID` (ca-app-pub-…~…) et `ADMOB_BANNER_ID` (ca-app-pub-…/…). Sans elles, ce sont toujours les pubs de test.
- **Sans internet** : le QR de la carte membre et les polices sont maintenant dans l'app (`www/lib/qrcode.min.js`, `www/lib/fonts/`).
- **Fenêtres d'information** au style MotoRoute à la place des alertes grises du téléphone.
- Protection du texte renforcée (apostrophe).
- **Trajets** : chaque point du tracé enregistre maintenant aussi la vitesse, le temps, le côté du virage et l'altitude (sert à la 3D).

**Nouveau : 🎬 Revoir mon trajet en 3D** (onglet Conduite, carte « Revoir mon trajet en 3D » + bouton 🎬 3D sous chaque trajet avec tracé) — `www/js/replay3d.js` :
- route reconstruite en 3D à partir du tracé GPS (relief si le téléphone a donné l'altitude), paysage ou **🗺 Carte OpenStreetMap** drapée au sol, bordures colorées selon l'inclinaison, drapeaux A/B, mini-carte.
- le pilote roule à sa vraie vitesse et avec sa vraie inclinaison ; livrée selon la moto du profil (Kawasaki / Z H2 : gris métal, cadre et liserés verts).
- caméras : 🔄 360° (on tourne autour du pilote), poursuite, drone, côté, 🎞 cinéma (enchaîne les plans).
- ✂️ choix du tronçon A → B, vitesse Auto (film ≈ 45 s), ×1, ×5, ×10, ×30 ; ⏺ Vidéo → film MP4 avec compteur, inclinaison, temps, distance → 📤 Partager / enregistrer (WhatsApp, Galerie… via les modules Capacitor `@capacitor/filesystem` + `@capacitor/share` ajoutés).
- « 👀 Voir une démo » : col de montagne fictif.
- Les anciens trajets (avant test-28) n'ont pas de tracé ; ceux enregistrés avant cette version ont un tracé sans vitesse/altitude : la 3D estime alors la vitesse et l'inclinaison.
- Vérifié dans un vrai Chrome (branche `verif-3d`, captures) : toutes les caméras, tronçon A→B, enregistrement MP4, ancien format de trajet.
- 1er film (3D de l'app) jugé « dessin animé » par Elaid → refait en **vidéo réaliste** comme la présentation : 8 clips Veo 3.1 Lite (8 s, 9:16, ≈ 0,40 $ chacun, ≈ 3,20 $ en tout) sur le vrai trajet Haïzer → col de Tikjda (OSRM + altitude, 23,8 km, 592 → 1510 m, virages jusqu'à 38°), pilote type Elaid (Z H2 gris/vert, blouson kaki-noir liseré vert, jean), compteur / inclinaison / km / altitude / mini-carte du vrai trajet incrustés, intro carte + fin. Fichier : branche `verif-3d`, `verif/film/MotoRoute-Elaid-ZH2-Tikjda-realiste.mp4`.
- Idée à décider : proposer ce « film réaliste de mon trajet » dans l'app (option payante / Studio IA : ≈ 3 $ de clips IA par film, demande un serveur et un compte de génération vidéo).

## Où tout se trouve

| Quoi | Où |
| --- | --- |
| Code de l'application | dépôt GitHub `elaidremili-sudo/Elaid`, fichier `www/index.html` |
| Version Android à installer | onglet **Releases** du dépôt (dernière : **test-21**) |
| Fichier pour Google Play (.aab) | même release, `MotoRoute-21.aab` |
| Présentation animée | `www/presentation.html` (+ `www/lib/three.min.js`) |
| Scripts SQL Supabase | dossier `supabase/` (déjà exécutés : `suppression.sql`, `validation-groupes.sql`, `playlists.sql` le 19/10) |
| Pages web publiques | `elaidremili-sudo.github.io/Elaid/` → `confidentialite.html`, `suppression-compte.html`, `nouveau-mot-de-passe.html` |
| Images Play Store | dossier `play-store/` (icône 512, bannière 1024×500, 5 captures) |
| Textes Play Store | doc Claude « MotoRoute – Fiche Google Play » |
| Clé de signature | Google Drive, dossier « Secret » (`motoroute-upload.keystore` + `motoroute-cle-secrets.txt`) — ne jamais partager |
| Serveur | Supabase, projet « Motoroute » (`ixtqlxltwuktpdznbhnx`) |
| E-mails (mot de passe oublié, confirmation) | Brevo (offre gratuite, 300 e-mails/jour), branché dans Supabase → Authentication → Emails → SMTP Settings |

## Comment une nouvelle version est fabriquée

Chaque envoi de code sur GitHub fabrique automatiquement une APK **signée** (secrets `MR_KEYSTORE` + `MR_KEY_PASS`) et un `.aab`, publiés dans Releases sous `test-N`. Les versions s'installent **par-dessus** l'ancienne, sans désinstaller.

## E-mails via Brevo (18/10) — REMPLACÉ le 16/11 par Gmail (voir le haut du fichier) ; valeurs Brevo gardées pour revenir en arrière

- Réglages SMTP dans Supabase : hôte `smtp-relay.brevo.com`, port `587`, identifiant `bec204001@smtp-brevo.com`, mot de passe = clé SMTP Brevo « Supabase MotoRoute » (rangée dans le dossier « Secret », sans date d'expiration).
- **Testé** : « Mot de passe oublié » → e-mail reçu → page « Nouveau mot de passe » → reconnexion OK.
- ⚠️ La clé Brevo **expire après 90 jours sans aucun envoi**. Si les e-mails n'arrivent plus un jour : Brevo → SMTP & API → générer une nouvelle clé → la recoller dans Supabase (champ Password).
- Ne **pas** activer le blocage des IP dans Brevo (Supabase envoie depuis des adresses qui changent).

## Version web pour iPhone (19/10, 19 h 45)

- Adresse : **https://elaidremili-sudo.github.io/Elaid/app/** — même app que l'APK (dossier `docs/app` = copie de `www`). Sur iPhone : ouvrir dans **Safari** → bouton Partager → « Sur l'écran d'accueil ».
- Après chaque changement de `www/`, relancer `scripts/maj-version-web.sh` pour mettre la version web à jour.
- 20 h 05 : lien vérifié en ligne (même fichier que `www/index.html`) et transmis à Elaid pour son ami à iPhone ; à faire : retour de l'ami (installation, connexion, GPS, musique).
- Limites sur iPhone : pas de pub AdMob, l'écran peut se mettre en veille, GPS/capteurs seulement app ouverte, bouton « Quitter » sans effet. Vraie app iPhone = compte Apple Developer (99 $/an) + TestFlight, plus tard.

## Point de reprise 19/10, 21 h 50 — reste à faire

1. **Installer test-29** : le premier téléchargement sur le téléphone a donné « package non valide ». Le fichier publié a été vérifié (intact, signé v2/v3, même clé que test-28, version 1.0.29) → supprimer le fichier téléchargé, le retélécharger, attendre la fin, l'ouvrir depuis l'app Fichiers.
2. **Exécuter `supabase/comparaison-trajets.sql`** dans Supabase (SQL Editor → Run) pour l'onglet « Membres » de la comparaison.
3. Tester sur la moto : un trajet dans Conduite (Démarrer → Arrêter) puis Route → Inclinaison colorée (tracé en couleurs) et Conduite → 📊 Comparer.
4. Vérifier la bannière AdMob et le bouton ＋ (Annonces, Groupes, Carnet) : ils ne doivent plus chevaucher la barre du bas.
5. Toujours en attente : retour de l'ami à iPhone, tester « Sur validation » avec 2 comptes, montrer la démo à Simou, justificatif d'adresse Google Play, 12 testeurs, compte AdMob.

Règle : chaque changement de `www/` part aussi sur la version iPhone (`scripts/maj-version-web.sh`) dans le même envoi.

## Version test-29 (19/10, 21 h 35) — l'écran ne clignote plus dans la comparaison

- Vidéo d'Elaid : le tableau de comparaison disparaissait/réapparaissait chaque seconde. Cause : la carte « Ma position (GPS) » de Conduite continuait de suivre le GPS alors qu'elle n'était plus affichée (vue Comparaison) ; à chaque position elle redessinait tout l'écran (et le tableau revenait au début).
- Correctif : le suivi GPS de cette carte est coupé tant que la comparaison est ouverte, il repart au « Retour ». Mesuré dans le navigateur avec un faux GPS : 6 redessins en 6 s avant, 0 après.

## Version test-28 (19/10, 21 h 15) — Inclinaison colorée qui marche vraiment

- **Conduite enregistre maintenant le tracé GPS** du trajet : un point tous les ~25 m (ou 5 s), avec l'inclinaison max entre deux points (au-dessus de 15 km/h). Max 3000 points par trajet ; le tracé est gardé pour les 5 derniers trajets seulement (place sur le téléphone). Aussi sauvé dans l'enregistrement de secours si l'app se ferme.
- **Route → MotoRoute Plus → « 🏍 Inclinaison colorée »** : dessine le dernier trajet en couleurs (vert < 20°, jaune 20–35°, rouge > 35°), départ en vert, arrivée en noir. L'ancien texte « arrivera avec la version Android » est retiré.
- **« ▶ Voir une simulation »** : un col de montagne fictif se dessine en 9 s avec « En ce moment : 29° à gauche · 55 km/h », boutons Rejouer / Fermer.
- Défis & badges : la phrase « classement entre motards demandera un serveur » est remplacée par « Conduite → 📊 Comparer ».
- Testé dans un navigateur avec faux GPS + faux gyroscope : 40 s de trajet → 400 points enregistrés et dessinés.
- Pas de fond de carte sous le tracé (dessin seul) ; une vraie carte en fond pourra venir plus tard.

## Version test-27 (19/10, 21 h) — comparaison plus facile à trouver

- Elaid ne trouvait pas la comparaison : le bouton n'apparaissait que sur les trajets enregistrés à partir de test-26 (ses anciens n'ont pas de départ/arrivée).
- Onglet **Conduite**, sous la carte vitesse/inclinaison : nouvelle carte **« 📊 Comparaison du trajet »** qui explique où toucher, dit si aucun trajet n'est encore comparable, et propose **« 👀 Voir un exemple »** (données fictives marquées « Exemple », onglets Mon évolution et Membres).
- Le bouton « 📊 Comparer » est maintenant visible sous **tous** les trajets ; sur un ancien trajet il explique pourquoi la comparaison est impossible.

## Version test-26 (19/10, 20 h 40) — comparaison d'un même trajet + pub

- **Comparaison du trajet** (onglet Conduite → bouton « 📊 Comparer » sur un trajet de l'historique ou dans le résumé). Pas une course : un tableau, une colonne par passage ou par pilote.
  - « Mon évolution » : mes passages sur le même trajet (6 derniers), le plus récent visible en premier, + « Depuis ton premier passage : ⏱ x:xx plus rapide · 📐 +x° ».
  - « Membres » : les membres actifs de mes groupes qui ont fait le même trajet (leur dernier passage). Il faut cocher « Partager mes trajets avec mes groupes » (désactivé par défaut). Les autres ne voient que le prénom et les chiffres, jamais la position.
  - Badges seulement sur ⏱ meilleur temps et 📐 plus penché ; vitesses moyenne/max/en virage affichées simplement, sans badge (choix d'Elaid).
  - « Même trajet » = même départ et même arrivée à 500 m près + distance ± 20 % (min. 1 km), ou la même sortie du club (sortie du jour à laquelle on participe).
  - Les trajets enregistrés avant test-26 n'ont pas de départ/arrivée : pas de bouton Comparer pour eux.
- **Serveur : exécuter `supabase/comparaison-trajets.sql`** (table `trajets` + fonction `trajets_comparables`). Sans ça, l'onglet Membres affiche « pas encore activée sur le serveur » ; « Mon évolution » marche sans serveur. Testé sur une base d'essai : seul le dernier passage des membres actifs ressort (ni membres en attente, ni inconnus) et personne ne lit directement les lignes des autres.
- **Pub AdMob** : la bannière se calait sur la hauteur de la barre du bas sans compter qu'elle flotte (style Futuriste) → elle chevauchait la barre ; le bouton ＋ était à hauteur fixe. Maintenant la bannière se place au-dessus du bord haut de la barre et le ＋ au-dessus de la bannière (selon sa vraie hauteur). À vérifier sur le téléphone (Annonces, Groupes, Carnet).

## Version test-24 (19/10, 19 h 30)

- **Barre du haut complète** (langue, 🔑 compte, ?, 🎨, 🪪, 🎬) : elle était décalée de 14 px vers la gauche en style Futuriste, et trop large sur téléphone → « FR » coupé. Corrigé (marges égales, boutons un peu plus compacts sous 440 px de large), vérifié à 360 et 393 px.
- **Paysage plein écran** : l'app s'affiche aussi du côté de la caméra (plus de bande noire à gauche) — réglage Android `windowLayoutInDisplayCutoutMode = shortEdges` ajouté par `scripts/patch-android.js` ; marges de sécurité CSS (`safe-area-inset-left/right`) pour la barre du bas et le bouton ＋.
- **Pub AdMob masquée en paysage** (elle recouvrait la moitié de l'écran et la barre du bas) ; elle revient en portrait.

## Versions test-22 et test-23 (19/10, soir) — style Futuriste + vidéos dans les rubriques

- **Style « Futuriste » par défaut** (Apparence → Style : Futuriste / Classique) : cartes en verre avec contour lumineux aux couleurs du thème, boutons en dégradé avec reflet qui passe et effet d'onde au toucher, bouton ＋ lumineux qui pulse, barre du bas flottante en verre avec l'onglet actif qui brille, fenêtres et champs assortis, apparition animée des cartes au changement d'onglet. Respecte les couleurs, formes (rond/doux/carré), clair/sombre, FR/AR/EN et « mouvements réduits » du téléphone. « Classique » remet l'ancien look.
- **Bandeau vidéo en haut de chaque rubrique** (Sorties, Annonces, Groupes, Route, Conduite, Carnet) : clip réaliste en boucle, titre de la rubrique style HUD + phrase d'accroche (FR/AR/EN), coins lumineux. Fichiers `www/video/tab_1.mp4`… `tab_6.mp4` (640×360) + images d'attente `tab_N.jpg`. Numéros = onglets : 1 Sorties, 2 Annonces, 3 Groupes, 4 Route, 6 Conduite, 5 Carnet.
- **Fond vidéo plein écran au choix** (Apparence → Fond → Vidéo) : clip vertical derrière toute la rubrique (`tabv_N.mp4`, 540×960). Une seule vidéo joue à la fois, rien ne joue quand l'app est en arrière-plan.
- Poids ajouté : environ 10,5 Mo.
- **Fond d'écran assorti** (Fond → Photo, par défaut) : l'ancienne photo de moto rouge est remplacée, en style Futuriste, par l'image réaliste de chaque rubrique (`tabv_N.jpg`), avec un lent mouvement de caméra et un fondu au changement d'onglet. « Ma photo » et « Uni » inchangés.

## Version test-21 (19/10)

- **Présentation en vidéos réalistes** : chaque scène (9) a son clip vidéo réaliste en fond, généré par IA (Veo 3.1 Lite, 8 s, vertical) — col de Tikjda à l'aube avec une hyper naked type Z H2 (ouverture), groupe qui monte vers le Djurdjura, club à la station, photo de groupe au sommet, moto orange dans un virage, entraide au coucher du soleil, file de motos sur la crête au crépuscule, boutique moto de village la nuit, survol du Djurdjura au lever du soleil. Fichiers `www/video/scene1.mp4` à `scene9.mp4` (540×960, sans son, 8,4 Mo en tout). Textes, maquettes et voix inchangés ; le décor 3D reste en secours si une vidéo ne se charge pas (et ne tourne plus pendant les vidéos, économie de batterie).
- Les clips sont arrivés dans le dépôt par l'action GitHub « Récupérer les vidéos de la présentation » (`.github/workflows/videos.yml`, liste `www/video/sources.txt`). Pour remplacer un clip : changer son lien dans `sources.txt`.
- Correctif : « NaN » dans Vmax / Angle max de la scène Conduite.
- Vidéo bonus (hors app) : Z H2 en 360° glace → feu dans un garage, « variante A » validée par Elaid.

## Version test-19 (19/10)

- Éditeur 🎬 : le bouton « Caméra » ne proposait que la vidéo (Android choisit la vidéo quand on demande photo + vidéo à la fois). Remplacé par deux boutons : **📷 Photo** et **🎥 Vidéo**.

## Version test-18 (19/10)

- **Compte obligatoire** : sans connexion, l'app reste bloquée sur l'écran « Bienvenue sur MotoRoute » (connexion / création de compte / mot de passe oublié / confidentialité), fond opaque, impossible de le fermer (retour, Échap, autre fenêtre : il revient). Le bouton devient « Quitter » et ferme l'application (module `@capacitor/app`). La présentation passe avant, puis l'écran s'ouvre sur « Créer un compte ». Une déconnexion ou une suppression de compte ramène sur cet écran ; la musique s'arrête.
- Le module Supabase est maintenant dans l'app (`www/lib/supabase.js`, v2.45.4) au lieu d'être chargé depuis internet : un membre déjà connecté garde l'accès même sans réseau au démarrage.
- ⚠️ Google Play : comme l'app exige un compte, il faudra donner un compte de test à Google dans la Play Console (Contenu de l'application → Accès à l'application).

## Version test-17 (19/10)

- **Retouche IA dans l'éditeur 🎬** (tout se fait sur le téléphone, rien n'est envoyé) : « ✨ Améliorer » (lumière, contraste, couleurs automatiques), curseur Couleurs, « 🙂 Flouter les visages » (MediaPipe Face Detection, Apache 2.0, fichiers dans `www/lib/mp-face/`, analyse en plusieurs passes pour les visages lointains des photos de groupe), « ✋ Flouter une zone » (toucher la photo pour pixeliser une plaque ou un visage, toucher un flou pour le retirer), « ↺ Retirer les flous ». Pour une vidéo, les flous restent fixes.
- **Film souvenir** (page d'un groupe, au-dessus des photos) : jusqu'à 15 photos du groupe assemblées en vidéo verticale 720×1280 (titre, effet de zoom, légendes, fin MotoRoute) avec musique générée par l'app (libre de droits) → Télécharger (MP4 si le téléphone le permet) ou Ajouter aux souvenirs.
- Export vidéo de l'éditeur en MP4 quand c'est possible (plus simple pour WhatsApp).
- Pas de détourage (enlever le fond) : aucun modèle gratuit hors ligne ne garde la moto ; possible plus tard avec un service payant.
- `playlists.sql` exécuté par Elaid le 19/10 (« Success »).

## Version test-16 (19/10)

- **Bibliothèque musicale — playlists** (carte Musique, onglet « Playlists ») : bouton ＋ sur chaque radio, morceau ou lien → ajouter à une playlist perso (sur le téléphone, ex. « Route du dimanche ») ou à la **playlist partagée d'un groupe** (serveur, table `group_tracks` : seuls les membres actifs voient/ajoutent, chacun retire ses ajouts, le chef peut tout retirer). « ▶ Tout lire » enchaîne la playlist. Uniquement des liens (Audius, radios, MP3) : aucun fichier audio n'est stocké sur le serveur.
- Onglets de la carte Musique sur une seule ligne qui défile.

## Version test-15 (19/10)

- **Rallye / course retirés** à la demande d'Elaid (pas de mode compétition ni course dans l'app ; `rallye.sql` supprimé, ne pas l'exécuter).
- Conservé de test-14 : correctif des recherches Musique (radios, morceaux, liens) qui ne se perdent plus quand l'écran se redessine.

## Version test-13 (19/10)

- Carte Musique : nouvel onglet **« Morceaux »** = musique à la demande via le catalogue libre **Audius** (raccourcis Tendances, Raï, Chaabi, Rap, Électro, Rock + recherche titre/artiste ; enchaînement automatique ; ★ pour garder un morceau dans « Mon annuaire »). Appels avec `app_name=MotoRoute` ; si Audius exige une clé, la coller dans `AU_KEY` (clé gratuite sur https://api.audius.co/plans, la clé « API Key », jamais le « Bearer Token »).

## Version test-12 (19/10)

- Carte « Musique » repliée par défaut (une seule ligne avec les commandes, ▾ pour ouvrir), liste plus courte ; mini-lecteur plus fin, placé au-dessus de la bannière publicitaire quand elle est affichée.
- Annonces : les boutons (Contacter, ♡, Noter, Signaler, Supprimer) passent à la ligne au lieu de déborder.

## Version test-11 (19/10)

- **Présentation animée au premier lancement** (`www/presentation.html`) : 9 scènes en 3D (Djurdjura, col de Tikjda, motos), choix Français / العربية, musique générée sans droits, voix off française (Kokoro « siwis », Apache 2.0 / données SIWIS CC BY 4.0) en une seule piste continue, sous-titres. Arabe : sous-titres + musique, **pas de voix** (en attente d'un MP3 en darija, voix de jeune femme algéroise). Bouton « Plus tard », bouton final « Créer mon compte » qui ouvre 🔑. Revoir : aide « ? » → « ▶ Revoir la présentation ».
- **Lecteur musique intégré** (onglet Route, carte « Musique ») : radios en ligne gratuites sans compte (annuaire Radio Browser, raccourcis Algérie, Raï, Chaabi, Kabyle, Rock, Monde + recherche), ★ pour enregistrer dans « Mon annuaire », « Lien » pour lire ou enregistrer une adresse MP3/flux (https), mini-lecteur au-dessus de la barre du bas qui reste quand on change d'onglet, commandes du casque Bluetooth. Seuls les flux https sont proposés.
- Contient aussi le numéro de Simou Cycle (prévu pour test-11).
- À faire plus tard : clé gratuite Audius (morceaux à la demande), playlist du club sur Supabase, lecture écran éteint (module Capacitor de lecture en arrière-plan), voix arabe en darija.

## Version test-10 (18/10, soir)

- **Icônes de la barre du bas** redessinées, plus sobres : route, étiquette, blason (Groupes), boussole, compteur, carnet.
- **Vitrines partenaires** dans Annonces : bouton « Voir la vitrine » (promotions avec prix barré et date de fin, nouveautés, produits, bouton « Je suis intéressé » → WhatsApp avec message prêt), produits « à la une » affichés sur la carte du partenaire.
- **Espace annonceur (démo)** : lien « ⚙ Espace annonceur » sous chaque partenaire → statistiques (vues, clics WhatsApp, appels, itinéraires), « Ma vitrine » (présentation, téléphone, adresse, horaires), « Publier » (promo / produit / nouveauté avec photo), « Aperçu client ».
- Numéro de Simou Cycle (+213 550 31 83 68) inscrit dans l’app, sera inclus dans la prochaine version (test-11).
- Simou Cycle a 6 publications marquées « Exemple » pour la démonstration (bouton « Remettre la démo à zéro »).
- ⚠️ Démo : tout est enregistré sur le téléphone. Pour la vraie version : un compte partenaire sur Supabase (table des vitrines + photos) pour que Simou gère sa vitrine depuis son propre téléphone.

## Fait le 18 octobre 2026

- Supprimer une sortie, un groupe, son compte (serveur + app) ; sorties passées rangées dans un historique
- Clé de signature fixe ; numéro de version automatique
- Icône MotoRoute (route + montagne, or sur fond sombre)
- Écran toujours allumé pendant Conduite et Suivi en direct ; résumé de trajet récupéré si l'app se ferme
- QR de la carte membre correct en mode sombre
- Pages Confidentialité et Suppression de compte (FR / AR / EN), en ligne sur GitHub Pages
- Groupes « sur validation » : le chef accepte ou refuse les demandes
- Publicités AdMob **en mode test** (Annonces, Groupes, Carnet — jamais pendant la conduite) : vérifié sur le téléphone
- « Mot de passe oublié ? » + page pour choisir un nouveau mot de passe — **fonctionne avec Brevo**
- Supabase : Site URL = `https://elaidremili-sudo.github.io/Elaid/`, Redirect URL = `https://elaidremili-sudo.github.io/Elaid/**`
- Nom du partenaire corrigé : **Simou Cycle**
- Fiche Google Play préparée (textes FR/AR/EN, images, formulaire « Sécurité des données »)

## Comptes de test (Supabase)

`elaidremilipro@gmail.com` (compte principal dans l'app), `elaidremili@gmail.com` (chef du groupe « Fd »), `elaidremili@yahoo.fr` (débloqué le 18/10). Les deux comptes Zina appartiennent à quelqu'un d'autre.

## À faire ensuite (mis à jour le 19/10 à 15 h)

**Elaid, à tester sur le téléphone (test-19) :**
1. Éditeur 🎬 : **📷 Photo** ouvre bien l'appareil photo, **🎥 Vidéo** la caméra.
2. Sans compte : l'écran « Bienvenue » bloque l'app et **Quitter** ferme bien l'application.
3. Retouche IA : « Flouter les visages » sur une vraie photo de groupe, puis **Film souvenir** (vitesse de création, son, partage WhatsApp).
4. Playlists : ＋ sur un morceau → playlist perso, puis playlist d'un groupe (le SQL est exécuté).

**Studio IA en ligne (en attente des réponses d'Elaid) :** service fal.ai (paiement à l'usage, crédits prépayés), clé rangée seulement dans les secrets Supabase, crédits par membre (ex. 5/semaine, 1 image = 1, 1 vidéo = 5). Options proposées : détourage, nouveau décor, style, netteté, photo animée (vidéo 5 s), affiche de sortie. Prix indicatifs : ≈ 0,04 $ par image, ≈ 0,25–0,35 $ par vidéo de 5 s. Réponses attendues : (1) budget max par mois, (2) images seules ou aussi vidéos, (3) d'accord pour créer le compte fal.ai. Obligations Google Play : bouton « Signaler » sur les images IA + déclaration « Sécurité des données ».

**Publication Google Play (le plus long) :**
5. **Justificatif d'adresse** pour Google Play (facture ou relevé à son nom, même adresse que le compte) — c'est ce qui bloque tout le reste.
6. **12 testeurs** (adresses Gmail de motards) pour le test fermé obligatoire de 14 jours.
7. **AdMob** : créer le compte et l'app MotoRoute, puis donner à Claude l'ID d'application et l'ID de bannière.
8. Donner à Google un **compte de test** (Play Console → Accès à l'application), car l'app exige un compte.

**Plus tard :**
- Démo Simou Cycle (vitrine) puis vrai compte partenaire sur Supabase si il accepte.
- Clé Audius si les morceaux ne se chargent pas ; lecture écran éteint (module natif) ; voix arabe en darija si Elaid envoie un MP3.
- Feuille de route : lancement auto en Bluetooth, cartes hors ligne, défis et badges (pas de mode course : annulé).

Prochaine fabrication = **test-20**. Les envois qui ne changent que REPRISE.md portent `[skip ci]` pour ne pas fabriquer de version.
