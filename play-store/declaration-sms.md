# Google Play : déclaration de l'autorisation SMS (SEND_SMS)

> **⚠️ 02/12/2026 : NE PAS COLLER les Textes 1 et 3 ni « Accès à l'appli » de ce fichier** (seul le **Texte 2** reste à coller d'ici,
> il n'a pas changé). Ils sont plus anciens que la version v13. Pour la Play Console,
> utiliser `play-store/montage-video/v11/textes-play-console-v13.txt` (Texte 1, Texte 3 et « Accès à l'appli » à jour :
> alerte pendant l'enregistrement d'un trajet, demande d'autorisation depuis « Tester le SMS » et « Simuler une chute »,
> présentation du premier lancement et écran des conditions 18 ans). Ce fichier reste comme historique et explication.

Préparé le 07/11/2026 pour test-100, corrigé après une relecture critique (agent « examinateur sévère ») confrontée au code.
**Mis à jour le 12/11/2026 pour test-105** (relectures Google Play et conformité) : boutons « J'accepte / Pas maintenant »,
demande depuis « Mes urgences → Autoriser les SMS », accord exprès pour le groupe sanguin, plus de SMS automatique après une
fausse alerte, description de la vidéo réelle. Où : **Play Console → MotoRoute → Contenu de l'appli (App content) →
Autorisations sensibles / Permissions declaration form → SMS et journal d'appels**.
La déclaration est demandée au premier envoi d'une version qui contient `SEND_SMS`, y compris en test fermé.

> À relire avant d'envoyer : les intitulés exacts du formulaire changent souvent. Les textes à coller sont en anglais
> (Google examine en anglais) ; la traduction française de chaque texte est juste en dessous.

---

## 1. Ce que fait l'appli (faits vérifiés dans le code de test-100)

| Point | Réalité dans MotoRoute |
|---|---|
| Autorisations SMS / journal d'appels demandées | **`SEND_SMS` seulement.** La fabrication échoue si l'une de ces autorisations apparaît : READ_SMS, RECEIVE_SMS, WRITE_SMS, RECEIVE_MMS, RECEIVE_WAP_PUSH, READ_CALL_LOG, WRITE_CALL_LOG, PROCESS_OUTGOING_CALLS, CALL_PHONE, READ_PHONE_STATE, READ_CONTACTS (`.github/workflows/android.yml`). |
| Quand l'autorisation est demandée | Seulement sur un geste du motard, et toujours après une fenêtre d'explication avec deux boutons **« J'accepte » / « Pas maintenant »** (« Pas maintenant » n'ouvre pas la fenêtre d'Android) : **Mes urgences → « Autoriser les SMS »**, ou quand il **active lui-même** « Détection de chute » (désactivée par défaut), ou quand il touche « Tester le SMS » sans avoir encore donné l'autorisation (vérifié dans `www/index.html` le 12/11 : fonctions `smsPerm`, `urgChange`, `urgClick`). |
| Quand un SMS part tout seul | Détection de chute activée, **appli ouverte** (détection faite par l'appli elle-même, pas en tâche de fond) **et** moto qui roulait (GPS ≥ 15 km/h dans les 90 s avant) **et** choc > 4 g avec téléphone basculé de plus de 35° (ou choc > 6 g) **et** téléphone immobile ensuite ; sans vitesse GPS récente (tunnel) : seulement choc > 8 g et bascule > 35°. Puis **2 minutes** de fenêtre d'alerte avec bip toutes les 2 s et gros bouton « Je vais bien — annuler ». |
| À qui | **Uniquement** aux numéros que le motard a saisis lui-même dans sa fiche d'urgence (**2 au plus**). Le module Android refuse tout autre numéro ; la liste ne peut être changée que quand l'appli est à l'écran. |
| Combien | **1 SMS** par numéro et par alerte (2 nouveaux essais seulement si le réseau le refuse) ; plafond codé dans le module Android : **6 SMS par 10 minutes**, en comptant chaque morceau d'un long SMS ; le SMS de test ne peut en utiliser que 2. |
| Contenu | Texte fixe : nom, moto, groupe sanguin (**seulement si le motard a coché l'accord exprès pour ses données de santé**, case non cochée par défaut), coordonnées GPS à 5 décimales. Français/anglais : 1 SMS de 160 caractères max, ex. `MotoRoute SOS: CHUTE Elaid (Z H2) sang O+. GPS 36.12345,4.12345. Pas de reponse 2 min`. En arabe, le message peut partir en 2 ou 3 morceaux (caractères arabes). |
| Envois déclenchés par le motard | **Un seul** utilise SEND_SMS : le **SMS de test** (« Tester le SMS » dans Mes urgences, ou « Simuler une chute » en mode essai), lancé et confirmé par le motard, **étiqueté test** (« MotoRoute test SMS… », ou « TEST pas un vrai accident… » en mode essai), vers le premier numéro d'urgence enregistré (pour vérifier que l'alerte partira). Tous les autres SMS manuels (bouton SOS, écran de connexion, version sans SMS) ouvrent l'appli SMS du téléphone avec le message prérempli (lien `sms:`), le motard appuie lui-même sur Envoyer. |
| Après une fausse alerte | **Aucun SMS automatique** (test-105). Le bouton « C’était une fausse alerte – arrêter l’alerte » (EN « It was a false alarm – stop the alert » ; avant test-109 et dans la vidéo : « False alarm – cancel sending ») propose seulement un SMS prérempli (lien `sms:`, sans SEND_SMS) que le motard envoie lui-même pour rassurer ses proches. Il n'existe aucun SMS automatique « je vais bien ». |
| Contact d'urgence | Case **« J'ai prévenu ce contact »** à cocher en enregistrant le numéro (test-105). |
| Ce qui n'est jamais fait | Lire, recevoir, stocker ou envoyer au serveur des SMS ; SMS publicitaire ; SMS vers un contact du carnet ; SMS payant. |

---

## 2. Formulaire : réponses

**Core functionality / Fonction principale :** cocher **« Physical safety / emergency alert apps (send SMS) »**
(« Applications de sécurité physique / d'alerte d'urgence »). Ne rien cocher d'autre.

**Is SEND_SMS required for the core functionality? / Indispensable ?** Oui.

### Texte 1 — Description of the feature (à coller) — version du 20/11 (vidéo v11, test-109)

> MotoRoute is a safety app for motorcycle riders in Algeria. Its core safety feature is automatic crash detection with an
> emergency SMS. The rider turns crash detection on (it is off by default) and saves one or two emergency phone numbers on
> their emergency card. While crash detection is on and the app is open on screen (typically on the handlebar mount), a
> crash is detected when the motorcycle was moving at 15 km/h or more in the previous 90 seconds, then an impact above 4 g
> with the phone tilting over 35° (or above 6 g), then no movement. Without recent GPS speed (e.g. in a tunnel), only an
> impact above 8 g with tilt counts. The app then shows an alert dialog with a repeating beep and a large
> "I'm fine — cancel" button for 2 minutes. If the rider does not respond, the app sends one short alert message to those
> saved numbers only: the rider's name, motorcycle (if it fits in one SMS), GPS coordinates and, only if the rider gave
> explicit consent for their health data, blood type, for example
> "MotoRoute SOS: CRASH Rider (bike) blood O+. GPS 36.12345,4.12345. No answer 2 min".
> SEND_SMS is the only SMS-related permission in the app and it is used for two things only: (1) this automatic alert;
> (2) a test SMS that the rider starts and confirms, sent to the first saved emergency number
> ("MotoRoute test SMS. If you read this, your friend's emergency SMS works.").
> Test mode: the in-app help ("How does it work?" → "Test mode: try the full alert") tells every rider how to show a
> "Simulate a crash" button (7 quick taps on the "My account" title) to check the whole alert without crashing. It runs the
> same flow (2-minute countdown, cancel button, one SMS) and that SMS starts with "TEST not a real crash". Test mode is
> already turned on for the review account, so the reviewer does not need the 7 taps.
> Everything else opens another app and never uses SEND_SMS: the red SOS button, the WhatsApp and call buttons open the
> rider's own SMS, WhatsApp or phone app, pre-filled; after a false alarm the app only offers a pre-filled SMS (sms: link)
> that the rider sends from their own SMS app. Club features (rides, groups, classifieds) never use SMS. The app never
> reads, receives or stores SMS, never sends SMS to any number the rider did not enter, and is limited in code to 6 SMS per
> 10 minutes.

*Traduction :* MotoRoute est une appli de sécurité pour motards en Algérie. Sa fonction de sécurité principale est la
détection automatique de chute avec SMS d'urgence. Le motard active la détection (désactivée par défaut) et enregistre un
ou deux numéros d'urgence. Tant que la détection est activée et l'appli ouverte à l'écran (en général sur le support du
guidon), une chute est retenue si la moto roulait à 15 km/h ou plus dans les 90 s précédentes, puis choc de plus de 4 g
avec téléphone basculé de plus de 35° (ou plus de 6 g), puis plus aucun mouvement ; sans vitesse GPS récente (tunnel),
seulement un choc de plus de 8 g avec bascule. L'appli affiche alors une fenêtre d'alerte avec bip répété et gros bouton
« Je vais bien — annuler » pendant 2 minutes. Sans réponse, elle envoie un message d'alerte court à ces numéros
seulement : nom, moto (si elle tient dans un SMS), coordonnées GPS et, seulement avec l'accord exprès du motard, groupe
sanguin. SEND_SMS est la seule autorisation SMS de l'appli et ne sert qu'à deux choses : (1) cette alerte automatique ;
(2) un SMS de test lancé et confirmé par le motard, vers le premier numéro d'urgence. Mode essai : l'aide de l'appli
(« Comment ça marche ? » → « Mode essai : tester toute l'alerte ») explique à tout motard comment faire apparaître le
bouton « Simuler une chute » (7 touchers rapides sur le titre « Mon compte ») pour vérifier toute l'alerte sans tomber.
Il lance le même déroulé (2 minutes, bouton annuler, un SMS) et ce SMS commence par « TEST pas un vrai accident ». Le mode
essai est déjà activé sur le compte d'examen. Tout le reste ouvre une autre appli et n'utilise jamais SEND_SMS : le
bouton rouge SOS, WhatsApp et l'appel ouvrent l'appli SMS, WhatsApp ou téléphone du motard, message prérempli ; après une
fausse alerte, l'appli propose seulement un SMS prérempli que le motard envoie lui-même. Les fonctions du club (sorties,
groupes, annonces) n'utilisent jamais les SMS. L'appli ne lit, ne reçoit ni ne garde aucun SMS, n'écrit à aucun numéro
que le motard n'a pas saisi, et est limitée dans le code à 6 SMS par 10 minutes.

### Texte 2 — Why alternatives are not enough (à coller)

> We considered every alternative; none can reach help in the situation this feature is built for, an unconscious or
> injured rider alone on a road:
> 1. Pre-filled SMS (ACTION_SENDTO intent): the rider must tap "Send". An unconscious rider cannot. We use this intent for
>    every manual SOS (SOS button, sign-in screen): it opens the user's SMS app pre-filled. SEND_SMS is used only for the
>    automatic crash alert, plus a test SMS the rider starts to check that the alert will work.
> 2. Internet alerts (push notifications to the rider's club group, which MotoRoute also sends): they need mobile data.
>    Mountain and desert roads in Algeria very often have GSM voice/SMS coverage but no usable data. In that case the push
>    alert never leaves the phone, while an SMS still goes through.
> 3. Server-sent SMS (SMS gateway): the phone would first have to reach the server over the internet, so it fails in the
>    same places as option 2.
> 4. Automatic phone call: a call cannot transmit exact GPS coordinates to the person called (Android gives a regular app
>    no way to play a voice message into a phone call), and the person may not answer. We removed automatic calls for
>    this reason; the app has no CALL_PHONE permission.
> Only an SMS sent by the phone itself delivers the exact position, in writing, without internet and without any action
> from the injured rider.

*Traduction :* Nous avons étudié chaque solution ; aucune ne peut prévenir les secours dans la situation visée, un motard
inconscient ou blessé, seul sur la route :
1. SMS prérempli : il faut toucher « Envoyer », impossible pour un motard inconscient. Nous l'utilisons pour tous les cas
   SOS manuels (bouton SOS, écran de connexion) : l'appli SMS s'ouvre avec le message prérempli. SEND_SMS ne sert qu'à
   l'alerte automatique de chute, plus le SMS de test que le motard lance pour vérifier que l'alerte partira.
2. Alertes par internet (notifications au groupe du club, que MotoRoute envoie aussi) : il faut des données mobiles. Les
   routes de montagne et du Sud algérien ont très souvent du réseau GSM (voix/SMS) mais pas de données utilisables :
   l'alerte internet ne part pas, le SMS passe.
3. SMS envoyé par un serveur : le téléphone doit d'abord joindre le serveur par internet, donc même problème.
4. Appel automatique : un appel ne transmet pas les coordonnées GPS exactes (Android ne donne à une appli ordinaire aucun
   moyen de faire entendre un message vocal dans l'appel), et la personne peut ne pas répondre. Nous avons retiré l'appel
   automatique pour cette raison ; l'appli n'a pas l'autorisation CALL_PHONE.
Seul un SMS envoyé par le téléphone lui-même transmet la position exacte, par écrit, sans internet et sans action du blessé.

### Texte 3 — User disclosure and control (à coller)

> Crash detection and the emergency SMS are off by default. The SMS permission is only requested after a user action:
> "My emergencies" → "Allow SMS", or when the rider turns on crash detection. Before Android's permission screen, a
> dialog explains that the SMS permission is used only to send one alert SMS to the emergency numbers the rider saved, if
> they crash and do not answer for 2 minutes (and for the test SMS "MotoRoute test SMS..." that they start themselves), what the SMS
> contains, and that the app never reads SMS. The dialog has two buttons, "I agree" and "Not now"; "Not now" does not
> open Android's permission screen and the rider can ask again later from "My emergencies". The blood type is included
> only if the rider ticks a separate health-data consent box (unticked by default). When saving an emergency number, the
> rider ticks "I told this contact". The rider sees on screen exactly which numbers will be alerted, can cancel
> during the 2-minute countdown, and can turn the feature off in one tap. After a false alarm, no SMS is sent
> automatically; the app only offers a pre-filled SMS that the rider sends from their own SMS app. The privacy policy
> describes the emergency SMS: https://elaidremili-sudo.github.io/Elaid/confidentialite.html

*Traduction :* Détection de chute et SMS d'urgence désactivés par défaut. L'autorisation SMS n'est demandée qu'après un
geste du motard : « Mes urgences » → « Autoriser les SMS », ou à l'activation de la détection de chute. Avant l'écran
d'Android, une fenêtre explique que l'autorisation sert seulement à envoyer UN SMS d'alerte aux numéros enregistrés en cas
de chute sans réponse pendant 2 minutes (et au SMS de test « MotoRoute test SMS… » lancé par le motard), ce que contient le SMS, et que
l'appli ne lit jamais les SMS. Deux boutons : « J'accepte » et « Pas maintenant » ; « Pas maintenant » n'ouvre pas l'écran
d'Android, le motard peut redemander plus tard depuis « Mes urgences ». Le groupe sanguin n'est inclus que si le motard coche
une case d'accord séparée pour ses données de santé (non cochée par défaut). En enregistrant un numéro d'urgence, il coche
« J'ai prévenu ce contact ». Il voit à l'écran les numéros prévenus, peut annuler pendant les 2 minutes et désactiver la
fonction d'un toucher. Après une fausse alerte, aucun SMS automatique : l'appli propose seulement un SMS prérempli que le
motard envoie lui-même. La politique de confidentialité décrit le SMS d'urgence.

---

## 3. Vidéo de démonstration (1 à 2 min, YouTube « non répertoriée ») — description de la vidéo actuelle

Google demande une vidéo qui montre l'ouverture de l'appli, l'explication, le refus puis l'acceptation de l'autorisation
(https://support.google.com/googleplay/android-developer/answer/11150561). Filmé à l'écran du téléphone (enregistreur
d'écran Android) et, pour la réception, sur le second téléphone. Mode essai activé (7 touchers sur le titre de la fenêtre
🔑) pour « Simuler une chute ». Tout est filmé **appli ouverte** : la détection ne tourne pas écran éteint. Numéros floutés.

> À vérifier par Elaid avant l'envoi : que les images de la vidéo montée correspondent bien à ces 9 étapes et aux boutons de
> test-105 (« J'accepte / Pas maintenant », case d'accord santé, case « J'ai prévenu ce contact »). Refilmer ce qui diffère.

1. **Autorisation** : ouverture de MotoRoute depuis l'écran d'accueil du téléphone → Route → 🆘 **Mes urgences** →
   **« Autoriser les SMS »** → fenêtre d'explication → **« Pas maintenant »** (refus : rien ne s'ouvre, l'écran indique
   « SMS d'urgence NON autorisés ») → nouvelle demande par « Autoriser les SMS » → **« J'accepte »** → écran d'autorisation
   d'Android → Autoriser → « ✅ SMS d'urgence autorisés ».
2. **Contact d'urgence** : Mes urgences, un seul numéro (le second téléphone), case **« J'ai prévenu ce contact »** cochée ;
   case d'accord pour le groupe sanguin (non cochée par défaut) cochée par le motard.
3. **SMS de test** : « Tester le SMS » → confirmation → SMS marqué **TEST** reçu sur le second téléphone.
4. **Activation** : Route → Détection de chute → l'activer (désactivée par défaut).
5. **Chute simulée** : « Simuler une chute » → fenêtre d'alerte, bip, compte à rebours de 2 minutes, bouton
   « Je vais bien — annuler » (attente coupée au montage).
6. **Envoi** : fin du compte à rebours → écran « SMS parti vers … ».
7. **Réception** : second téléphone, SMS reçu (marqué TEST en mode essai) avec les coordonnées GPS, ouvertes dans Google Maps.
8. **Fausse alerte** : bouton « C’était une fausse alerte – arrêter l’alerte » (dans la vidéo, filmée avant test-109 : « False alarm – cancel sending ») → **aucun SMS automatique** ; l'appli propose un SMS
   prérempli qui s'ouvre dans l'appli SMS du téléphone, le motard appuie lui-même sur Envoyer.
9. **Désactivation** : Route → Détection de chute désactivée d'un toucher.

Sous-titres anglais simples (ex. « Crash detected – 2-minute countdown – the rider can cancel »).

### État au 17/11 et plan de tournage (étapes 2 à 9)

Montage v8 relu par 2 agents : étape 1 (anglais, test-105, 0 à 38,9 s) **bonne, à garder**. La suite (ancienne version, en
français) n'est **pas envoyable** : SMS avec « sang A+ » alors que l'écran dit « non envoyé (accord non donné) », et les étapes 4
(activation), 8 (fausse alerte) et 9 (désactivation) absentes. Décision d'Elaid (17/11) : **refilmer les étapes 2 à 9 en une prise,
appli en anglais, avec test-107**.

Préparation : profil au nom neutre (« Rider »), contact nommé « Test contact » (seul le numéro sera flouté) ; ancienne conversation
SMS supprimée sur le 2ᵉ téléphone ; mode essai (7 touchers 🔑) ; détection désactivée et les deux cases décochées au départ ;
de préférence ailleurs qu'au domicile ou au travail (position visible) ; 2 à 3 s sur chaque écran.

Téléphone A (une prise) :
1. My emergencies : numéro ; cocher « I told this contact they may receive my MotoRoute alerts » ; groupe sanguin ; cocher
   « I agree that my blood type is sent… » (la ligne 🔒 « not sent » disparaît).
2. 📩 Test the SMS → confirmer (SMS TEST reçu sur B).
3. Route → Crash detection → Turn on automatic detection.
4. Simulate a crash → 5 s → I'm fine — cancel (rien ne part).
5. Simulate a crash → laisser les 2 minutes → « SOS triggered », « SMS sent to… ».
6. ❌ It was a false alarm – stop the alert (vidéo : False alarm – cancel sending) → « Tell my contact I'm OK » → SMS prérempli → le motard appuie sur Envoyer.
7. Route → désactiver la détection.

Téléphone B (filmé pendant 5–6) : SOS reçu (avec groupe sanguin, accord donné) → lien ouvert dans Google Maps ; puis SMS « je vais bien ».

Au montage (corrections des relecteurs) : changer les titres sans fondu ; confirmation du SMS de test et écran final ≥ 3–6 s ;
remplacer « Countdown shortened » par « Real 2-minute countdown, waiting time cut in editing » ; flouter le numéro, l'avatar Google
de Maps et toute étiquette « Travail/Domicile ». Scripts : `play-store/montage-video/`.

---

## 4. Fiche Play : mettre la sécurité en avant (sinon risque « ne correspond pas à la fonction principale »)

**Description courte (80 caractères max) :**
`Sécurité moto : détection de chute, SOS par SMS, sorties et talkie de club` (FR)
`Motorcycle safety: crash detection, SOS by SMS, club rides and walkie-talkie` (EN)

**Début de la description longue (les 3 premières lignes sont lues en premier) :**

> 🆘 **MotoRoute veille sur toi à moto.** Si tu chutes et ne réponds plus pendant 2 minutes, ton téléphone envoie tout
> seul un SMS avec ta position GPS exacte à tes proches, même sans internet, et alerte ton groupe de motards.
>
> 🛟 Détection de chute · SOS en un toucher · fiche d'urgence (groupe sanguin, allergies) · anges gardiens · premiers secours
>
> 🏍 Et pour rouler ensemble : sorties de club, groupes, talkie-walkie, carnet de route, bonnes adresses, cartes hors ligne.

**Captures d'écran :** la **1re** doit montrer le SOS / la détection de chute (Route avec SOS en haut ou l'alarme de
chute), la **2e** Mes urgences. Les sorties et annonces viennent après.

---

## 5. Accès pour l'équipe d'examen (Contenu de l'appli → Accès à l'appli)

Créer un compte réservé à Google (e-mail confirmé), membre d'un groupe avec une sortie, fiche d'urgence remplie avec un
numéro d'essai. **Puis demander à Claude d'activer le mode essai sur ce compte** (champ `mr_dev` des données du compte,
mis côté serveur) : le bouton « Simuler une chute » sera visible sans les 7 touchers. Texte à coller :

> Login: [e-mail du compte de test] / Password: [mot de passe]. The app requires an account. To see the crash SMS feature:
> open the "Route" tab → "My emergencies" → "Allow SMS" → "I agree" (or turn on "Crash detection"). "My emergencies"
> shows the saved test number.
> Test mode is already turned on for this account, so the "Simulate a crash" button is visible in Route → "Crash detection"
> (once detection is turned on). Any user can turn test mode on as explained in the in-app help ("How does it work?" →
> "Test mode: try the full alert"). It starts the real alert flow: 2-minute countdown with the "I'm fine — cancel" button,
> then one SMS starting with "TEST not a real crash" to the saved test number.

---

## 6. Si Google refuse

1. Lire le motif exact (e-mail et Play Console → Boîte de réception des règles).
2. Plan B immédiat : relancer la fabrication à la main avec la case **`sans_sms`** (Actions → « Fabriquer l'appli Android »
   → Run workflow). Cette version n'a ni SEND_SMS ni CALL_PHONE : SMS prérempli à toucher + alertes de groupe et anges
   gardiens par internet. L'envoyer pour ne pas bloquer les 14 jours de test.
3. Faire appel avec les textes ci-dessus et la vidéo, puis remettre le SMS automatique dans une version suivante si
   l'exception est accordée.

## Sources consultées le 07/11/2026

- Aide Play Console, exceptions SMS / journal d'appels (catégorie « Physical safety/emergency alerts to send SMS ») :
  https://support.google.com/googleplay/android-developer/answer/17225965 et
  https://support.google.com/googleplay/android-developer/answer/10208820
- Critères d'examen annoncés par Google (2019) : https://android-developers.googleblog.com/2019/01/reminder-smscall-log-policy-changes.html

## 7. Points sensibles relevés par la relecture (à garder en tête)

- **La détection ne marche qu'appli ouverte.** Ne jamais écrire le contraire dans la fiche ni filmer écran éteint.
- **Fonction principale** : un examinateur voit aussi les sorties, annonces, talkie et pubs. D'où la fiche, la 1re capture
  et la vidéo centrées sur la sécurité.
- **Groupe sanguin** : depuis test-105, il n'est enregistré sur le serveur et ne part dans le SMS, l'alerte aux groupes et
  le message WhatsApp qu'avec l'**accord exprès** du motard (case non cochée par défaut, retrait à tout moment). C'est écrit
  dans la politique (sections SMS d'urgence, Fiche d'urgence) ; dans « Sécurité des données », garder **Infos de santé →
  partagées, facultative** pour la fonction SOS.
- Si l'exception est refusée pour « alternative disponible », proposer en appel de ne garder SEND_SMS que pour l'alerte
  automatique (retirer « Tester le SMS »).
