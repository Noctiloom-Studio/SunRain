# SUNRAIN — Plan de refonte ergonomique v0.4

> État : refonte v0.4 en cours, désormais directement sur `main`. La première correction Android des encoches est intégrée ; la refonte graphique reste à faire.

## Objectif

Transformer le prototype Web/Android en interface fidèle aux **cinq maquettes validées** (Base, Scan, Jardin, Terre et Codex) et corriger définitivement les recouvrements par l'encoche, la barre d'état et la navigation Android. Ne pas modifier les règles du jeu ni effacer les sauvegardes.

## Phase 0 — Protection de l'existant

- Conformément au choix du créateur, travailler et pousser **directement sur `main`**, avec des commits en français. Ne créer de branche que sur demande explicite.
- Conserver les clés de sauvegarde locales et les formats de données.
- Garder les cinq destinations Base / Scan / Jardin / Terre / Codex et les actions existantes.
- Générer l'APK automatiquement après les commits sur `main`, vérifier les workflows et tester les mises à jour sans effacer les sauvegardes.

## Phase 1 — Support mobile et écran entier (priorité absolue)

- **Android natif** : appliquer les `WindowInsets` des barres système et du `displayCutout` au conteneur WebView sur Android 15+ (targetSdk 35) ; ne pas se fier exclusivement à `env(safe-area-inset-top)` dans le HTML local.
- **Web/PWA** : gérer les marges CSS `env(safe-area-inset-top)`, `env(safe-area-inset-bottom)` dans les cas edge-to-edge.
- Panneau supérieur : marque, `ARCHE-07`, trois ressources et titre d'écran, sans troncature.
- Navigation inférieure : cinq cibles tactiles, jamais sous les contrôles système.
- Défilement : **seul le contenu central défile** ; titres, boutons et fiches restent entiers ; pas de `overflow:hidden` qui coupe le texte.
- Tests : formats Android compacts 360 × 800, 390 × 844, 430 × 932 ; portrait à encoche ; zoom/tailles de police ; capture après ouverture depuis une APK et non seulement Chrome.

### Critère d'acceptation

**Aucune ressource ni commande sous l'encoche, la barre d'état ou la barre de navigation Android. Aucune carte coupée verticalement ou horizontalement.**

## Phase 2 — Kit graphique commun

- Dériver les éléments d'interface du style **pixel art HD bleu nuit / turquoise / ambre** déjà validé.
- Remplacer progressivement les bandes d'illustrations recadrées par des **assets dédiés sans texte intégré** : scène principale, éléments du décor, sprites et panneaux UI.
- Conserver la netteté du pixel art (`image-rendering:pixelated` sur les sprites, pas systématiquement sur les images de composition).
- Créer des composants réutilisables : HUD ressources, encadrés scientifiques, onglets, vignettes d'organismes, badges, fenêtres de transmission, boutons tactiles.
- Priorité au rendu portrait : illustration principale visible, fiches secondaires scrollables, textes dimensionnés pour un vrai téléphone.
- Les cinq visuels validés sont des **références artistiques** ; ils ne sont pas des captures exploitables comme une UI interactive intégrale.

## Phase 3 — Écran par écran

| Écran | Modifications attendues | Vérification |
|---|---|---|
| **Base** | Grande coupe d'ARCHE-07 ; vue terrestre ; modules illustrés ; journal moins encombrant | Accès Scanner, sélection module et amélioration fonctionnent |
| **Scanner** | Spectre et fréquence au centre ; commandes accessibles ; transmission VEILLE-12 et archives en panneaux cohérents | Syntonisation, balayage et décodage à 63.00 MHz fonctionnent |
| **Jardin T-01** | Grand Berceau vivant ; observation sans grille ; édition 3 × 4 ; barre d'organismes et contrôles climatiques tactiles | Placer/retirer mousse, changer humidité, sauvegarder |
| **Terre** | Refuge 12 illustré ; portrait de Mara ; transmission ; contrat `L'Eau des morts` ; progression lisible | Suivi du contrat sans introduire de drone jouable prématuré |
| **Codex** | Grille de collection compacte ; détails scientifiques et variantes ; silhouette `???` ; filtres accessibles | Filtres, sélection, verrouillage et déverrouillage corrects |

## Phase 4 — Validation

1. Contrôles de syntaxe JS et compilation Gradle (via GitHub Actions).
2. Vérifier les cinq écrans en smartphone réel, dont l'encoche.
3. Vérifier le premier scan, la plantation, la sauvegarde/reprise et le contrat.
4. Comparer chaque écran à la maquette correspondante avant de déclarer la v0.4 validée.
5. Produire l'APK debug ; fusionner dans `main` **après** validation.

## Hors périmètre v0.4

Aucun drone jouable, aucune capsule, aucune mécanique multijoueur, aucun changement de biologie de fond. Les sprites finaux transparents et animations complètes pourront être intégrés par lots sans compromettre la correction mobile.

## État de la branche

- [x] Correction native Android des marges d'encoche/barres sur API 35+, compilée sur GitHub et fusionnée dans `main` (validation sur appareil réel encore nécessaire)
- [ ] Ajustement des safe areas du client Web/PWA
- [ ] Recomposition graphique des cinq écrans
- [ ] Tests d'ergonomie sur le téléphone réel et captures de contrôle
- [ ] APK v0.4 avec la refonte graphique, testé sur appareil réel et validé
