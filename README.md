# SUNRAIN

**Prototype interactif v0.3.1 — phase 1 : ergonomie mobile**

SUNRAIN est un jeu de restauration biologique et d'exploration scientifique se déroulant après une transformation profonde de la Terre. Depuis la station orbitale **ARCHE-07**, le joueur reconstitue des archives génétiques, étudie des cultures et communique avec le **Refuge 12**.

Ce dépôt reprend le **prototype d'ergonomie v0.3** (illustrations embarquées), avec une entrée Web unique, un mode d'utilisation hors ligne, et une base de projet Android.

## Tester immédiatement dans un navigateur

1. Récupérer `index.html` depuis le dépôt.
2. Ouvrir ce fichier dans un navigateur moderne, de préférence sur smartphone **en mode portrait**.
3. Choisir **Commencer la mission** (ou **Mode découverte** pour parcourir les écrans).

Le fichier HTML fonctionne seul et sans connexion. Sur une origine HTTPS (ou `localhost`), l'application peut également fonctionner comme une web app hors ligne grâce à son service worker.

Le code et les visuels de ce prototype **restent privés dans ce dépôt**. Aucun site public n'est déployé automatiquement.

## Parcours d'essai

- **Base / ARCHE-07** : consulter et améliorer des modules expérimentaux.
- **Scanner orbital** : localiser la fréquence **63.00 MHz** pour débloquer **BIO-001 — Mousse terrestre**, puis **66.50 MHz** pour **BIO-002 — Fougère commune**.
- **Jardin T-01** : sélectionner les organismes découverts, placer des cultures et modifier les conditions.
- **Terre / Refuge 12** : suivre la transmission de Mara Veyre et un premier contrat scientifique.
- **Codex scientifique** : consulter les organismes, archives et découvertes.

Le jeu enregistre la progression dans le stockage local du navigateur. Les données restent propres à chaque appareil et à chaque origine Web.

## Version Android (APK de test)

Le dossier `android/` contient une enveloppe **WebView hors ligne** qui charge le **même** `index.html`. Elle ne nécessite pas de connexion à Internet.

Pour générer une **APK de débogage** dans GitHub : ouvrir **Actions → Compiler APK SunRain → Run workflow**. Après une compilation réussie, télécharger l'artefact **SUNRAIN-Android-debug** depuis la page d'exécution. Il s'agit d'une version de test non signée pour diffusion officielle (la signature de débogage est gérée par Android).

Le dépôt comprend aussi **Actions → Vérifier le prototype Web** pour vérifier la structure et la syntaxe JavaScript.

### Compilation Android en local (facultatif)

Nécessite **JDK 17**, **Android SDK 35** et **Gradle 8.9**. Depuis le dossier `android` :

```sh
gradle :app:assembleDebug
```

L'APK se trouve dans `android/app/build/outputs/apk/debug/`.

## Direction artistique et état de production

- Écran **smartphone portrait**, pixel art HD, camaïeu bleu nuit et accents turquoise / ambre.
- Les cinq vues correspondent aux maquettes de référence : **Base**, **Scanner**, **Jardin**, **Terre / Refuge 12**, **Codex**.
- **BIO-001 — Mousse terrestre** et **BIO-002 — Fougère commune** sont jouables dans le prototype.
- Les illustrations actuelles servent à tester l'ergonomie. Les **sprites finaux individuels**, leurs animations et leurs états **jeune / mature / dormant** devront encore être intégrés à partir des planches de production validées.
- Coûts, production de ressources, découvertes secondaires et paramètres d'équilibrage restent **provisoires**.

## Vérification

```sh
node tests/verification.cjs
```

Pas de dépendances npm. Le prototype est volontairement autonome pour faciliter les essais.

## Organisation

```
index.html                 Jeu Web autonome, images intégrées
assets/sunrain-icon.svg    Icône de la web app
manifest.webmanifest       Configuration d'installation Web
service-worker.js          Cache hors ligne sur HTTPS
android/                   Application Android WebView
tests/                     Vérifications statiques
.github/workflows/         Vérification Web et compilation APK
```
