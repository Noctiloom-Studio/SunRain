# SUNRAIN

**Prototype interactif v0.9.4 — pictogrammes détaillés de la maquette**

SUNRAIN est un jeu de restauration biologique et d'exploration scientifique se déroulant après une transformation profonde de la Terre. Depuis la station orbitale **ARCHE-07**, le joueur reconstitue des archives génétiques, étudie des cultures et communique avec le **Refuge 12**.

Le dépôt contient le prototype **v0.9.4**, cinq vues plein écran et une application Android hors ligne. Le Jardin T-01 a été recomposé d'après sa maquette de référence ; les quatre autres vues restent à harmoniser progressivement.

## Tester immédiatement dans un navigateur

1. Récupérer le dépôt complet (le fichier `index.html` utilise également les styles dans `assets/`).
2. Ouvrir ce fichier dans un navigateur moderne, de préférence sur smartphone **en mode portrait**.
3. Choisir **Commencer la mission** (ou **Mode découverte** pour parcourir les écrans).

Le jeu fonctionne hors connexion **lorsque l'ensemble du dépôt et ses assets sont disponibles localement**. Sur une origine HTTPS (ou `localhost`), un service worker met les éléments en cache pour un usage hors ligne.

Le dépôt est public pour consultation, mais le code et les visuels de ce jeu **restent protégés** : tous droits réservés, voir le fichier [LICENSE](LICENSE). Aucun site public n'est déployé automatiquement pour le moment.

## Interface plein écran et navigation

Depuis la v0.4.1, les cinq écrans tiennent dans la zone visible du téléphone, sans scrolling vertical. Les **onglets internes** donnent accès aux commandes et informations secondaires : Modules/Journal, Fréquences/Archives, Organismes/Climat/Analyses, Contrat/Mara/Exploration, Collection/Fiche BIO/Archives. La v0.4.2 agrandit les organismes en proposant **quatre vignettes par page** dans le Jardin et le Codex.

La WebView Android prend en charge les marges de sécurité des appareils à encoche. La refonte de certains assets graphiques n'est pas encore complète ; les maquettes artistiques validées restent notre référence.

## v0.9.4 — Icônes redessinées à la taille de la maquette

Les pictogrammes des cinq vues sont redessinés sur une grille transparente de 32 × 32 unités avec plusieurs tons, contours et détails propres à leur fonction : maison, antenne, plantule, globe, livre, ressources, modules, climat, scanner et catégories biologiques. Leur taille à l'écran augmente dans les en-têtes, boutons et navigation, sans agrandir les zones de commande ni réintroduire le défilement. Les silhouettes ne reprennent plus les petites formes monochromes du prototype.

## v0.9.3 — Ajustements à la maquette des cinq vues

- Icônes détourées en pixel art 2D HD pour la navigation, l'en-tête, les ressources et les commandes des cinq vues. Palette bleu nuit, cyan, vert biologique, bleu lavande et ambre selon leur fonction.
- Les cartes du Codex affichent les organismes détourés, sans les anciens fonds et textes incrustés. Les espèces inconnues restent masquées dans le Jardin.
- Le trait vert parasite en haut à droite de la fougère est exclu du masque visible.
- Escargot et collembole : quatre poses localisées à la tête et aux antennes, sans déplacement du corps ni sortie de la case. L'option « réduire les animations » conserve une pose fixe.
- Les interactions, la sauvegarde et la disposition sans défilement restent compatibles.

## v0.9.2 — Jardin pixel art 2D HD (écran Jardin exclusivement)

L'écran **Jardin T-01** est la seule interface modifiée. **Aucune refonte des quatre autres écrans** avant validation finale du Jardin.

- Icônes dessinées en mosaïques de pixels 2D (18 pictogrammes : climat, onglets, modes, analyse, en-tête, ressources, barre inférieure du Jardin). Palette inspirée des dernières maquettes : bleu glacé, cyan, vert botanique et ambre.
- Six illustrations biologiques existantes détournées par masques de luminance dédiés, sans réexport destructif des illustrations sources : mousse, fougère, mycélium, collembole, escargot, algue. Les fonds et les textes qui faisaient partie des anciennes images ne s'affichent plus sur les cartes et dans les cases.
- Microanimations CSS distinctes suivant l'espèce, avec pas d'animation si « réduire les animations » est activé.
- Aucun changement des mécaniques, du stockage, de la grille 3 × 4, du compteur hors cases, des réglages, du journal d'action ou de la hauteur de la navigation.
- Assets de finition regroupés dans `assets/jardin-pixelart-v092.js` et `assets/jardin-pixelart-v092.css`. Les sprites continuent de fonctionner hors ligne sur Android.
- Dans les portraits d'espèces non illustrées, afficher une silhouette inconnue plutôt qu'une fausse image de mousse.

**Passe suivante :** BIO-001 et BIO-002 disposent maintenant de quatre poses discrètes construites à partir des illustrations validées, avec pied fixe et cime animée. Les autres espèces conservent leurs microanimations. Une véritable planche de sprites dessinés image par image et les états jeune / mature / dormant restent à produire.

## v0.9.1 — Ergonomie et compte rendu du Jardin

Correctifs suite aux retours d'utilisation :
- L'indicateur **Température** utilise un véritable pictogramme de thermomètre distinct du soleil de **Lumière**.
- Le compteur **n/12 cases** est déplacé en haut à droite du caisson, en dehors des boutons de plantation.
- **Analyser** devient le troisième bouton permanent à côté de **Placer** et **Observer**, avec son gain explicite **+2 données**. Il est désactivé si aucune culture n'est plantée. L'analyse conserve exactement la même mécanique qu'avant.
- Une ligne **Journal d'actions** compacte et permanente affiche directement dans le Jardin les retours des plantations, retraits, réglages, analyses et découvertes. Les notifications flottantes continuent d'exister sur les autres écrans, mais plus sur le Jardin.
- Le bouton Analyse a été retiré de la fiche de conseils ouverte par « Infos », afin d'éviter les commandes en double.

La navigation basse, les trois onglets, le format des sauvegardes, la grille 3 × 4 et l'absence de scrolling sont inchangés.

## v0.9.0 — Refonte graphique qualitative du Jardin

Cette passe est **strictement visuelle** : le Jardin conserve son ergonomie, ses boutons, ses trois onglets, la grille de culture 3 × 4 et son fonctionnement sans défilement ni perte de sauvegarde.

- **Terrarium** : châssis métallique multicouche, quatre angles techniques, vitre et discret éclairage intérieur. Aucune illustration de scène n'est ajoutée ; le décor reste volontairement vide.
- **Ambiances** : légère différence lumineuse jour/nuit et selon l'humidité. Les effets sont non interactifs et la pulsation de la lampe disparaît si l'utilisateur demande la réduction des animations.
- **Organismes** : cartes avec états réels (placé, non placé, à découvrir, faune à venir), encadrements et contrastes harmonisés. Aucune jauge de croissance artificielle.
- **Climat** : quatre mini-cartes différenciées par leurs icônes et valeurs ; un toucher ouvre toujours l'onglet Conditions.
- **Contrôles** : boutons Placer / Observer à relief discret et états actifs mieux visibles. L'en-tête et la barre basse conservent leurs dimensions.

L'identité visuelle suit le modèle approuvé : bleu nuit, cyan, vert biologique et touches d'ambre. Les ressources artistiques finales seront ajoutées séparément après validation.

## v0.8.2 — Clarification des textes du Jardin

Le Jardin conserve exactement sa disposition épurée. Les explications tiennent dans les zones déjà prévues, sans ajouter de panneau, d'image ni de scrolling :

- **Placer / Observer** distinguent immédiatement les deux modes. Quand le placement est actif, le terrarium précise quelle espèce est sélectionnée ou invite à découvrir un organisme.
- **0/12 cases** explique clairement que le chiffre compte les emplacements occupés, et non le nombre d'animaux.
- **Non placé, 2 placés, À découvrir, Faune · à venir** distinguent les organismes identifiés, présents dans le terrarium, inconnus et les petites créatures non encore jouables.
- La **fausse jauge verte de croissance** est retirée : elle ne représentait aucune mécanique réelle.
- **Période : Jour/Nuit** remplace l'ambigu « Cycle » (l'éclairage suit le choix manuel). La commande d'observation scientifique est nommée **Analyser les cultures**, pour ne pas la confondre avec le mode Observer.
- Les textes provisoires de développement sont remplacés par des indications utiles pour le joueur : « Terrarium vide », « Découvrez des espèces au Scanner », etc.

Les règles du jeu et le format des sauvegardes restent inchangés.

## v0.8.0 — Les cinq vues épurées

Le Jardin v0.7.0 sert de référence artistique et reste fonctionnel. Les quatre autres vues adoptent à leur tour une composition très lisible, toujours sans scrolling ni grandes images :
- **Base** : un emplacement de vue de station, quatre modules accessibles et un journal condensé. Les améliorations s'ouvrent au toucher dans une fenêtre.
- **Scanner** : spectre dominant, fréquence lisible, balayage/syntonisation/analyse et une seule transmission active. Les archives sont en fenêtre secondaire.
- **Terre** : emplacement du Refuge 12, message de Mara Veyre et contrat principal. Les étapes du contrat et le protocole sont disponibles au toucher.
- **Codex** : catégories et filtres, quatre fiches visuelles à la fois, courte fiche de synthèse. Les détails scientifiques sont dans une fenêtre dédiée.

Les panneaux décoratifs, récompenses secondaires, compteurs répétés et longs textes ont été retirés des vues principales. Les **mécaniques existantes** sont conservées : balayage et décodage radio, sélection et amélioration des modules, culture, contrat et sauvegarde. Tous les nouveaux textes longs utilisent une police d'interface lisible ; la police pixel art reste réservée aux titres et accents.

Les cadres d'illustration sont toujours **vides**. Les organismes du Jardin et les icônes biologiques du Codex restent des visuels fonctionnels, pas des décors. À valider sur smartphone réel avant de généraliser la direction artistique à de nouveaux assets.

## v0.7.0 — Jardin T-01, maquette simplifiée

Le Jardin reprend la **nouvelle maquette épurée** validée : identité ARCHE-07, bouton Infos iconographique, un grand emplacement de terrarium vide (sans décor), quatre indicateurs climatiques permanents, onglets Organismes/Substrat/Conditions, quatre cartes biologiques et deux boutons Mode édition / Observer. Les cartes d'espèces sont simplifiées : une seule légende, vignette et indication de présence en culture/banque ; les petits traits lumineux distinguent les organismes archivés de ceux déjà cultivés, **sans créer de nouvelle mécanique de croissance**.

La grille 3 × 4 n'apparaît qu'en édition et les sprites plantés restent visibles en observation. Le marqueur central « Terrarium / Décor à venir » apparaît uniquement lorsque la biosphère est vide ; il ne se superpose pas aux organismes. Les scènes des autres écrans restent inchangées et sans grandes illustrations.

Tests d'ergonomie réalisés dans Chromium sur 320 × 570, 348 × 694 et 390 × 844 : pas de défilement ni débordement ; changements d'onglets, climat, cases, modes et navigation vérifiés. La validation finale reste à faire sur téléphone Android réel.

## v0.6.0 — Dispositions validées des cinq maquettes

Cette version reconstruit l'interface des **cinq sections** directement sur `main`, en privilégiant la densité et les proportions des maquettes approuvées :
- Base : contexte terrestre, modules de laboratoire intégrés au hub, sélection, amélioration et journal.
- Scanner : contexte du secteur et saisons, grande courbe de fréquences, réglage précis, balayage, syntonisation, décodage, transmission et résultats.
- Jardin : grand terrarium T-01, climat permanent, onglets biologiques, collection et modes de placement et observation.
- Terre : Refuge 12, conditions environnementales, transmission VEILLE-12, contrat *L'Eau des morts*, exploration et découvertes.
- Codex : progression scientifique, onglets et catégories, grille de huit organismes paginée, fiche sélectionnée et variantes.

**Aucune nouvelle image de scène n'est affichée.** Les endroits prévus pour les illustrations restent vides ; les icônes pixel art et les sprites nécessaires au gameplay du Jardin restent en place. La navigation du bas et les `WindowInsets` Android sont inchangés. Les écrans ne défilent pas verticalement. Les commandes déjà présentes restent reliées au jeu, y compris les sauvegardes locales.

La version n'est **pas** encore un rendu graphique pixel-perfect. La création des cadres et composants illustrés individuels viendra ensuite, sans casser les interactions existantes.

## v0.5.2 — Évaluation des zones illustrées

Les grandes images décoratives **Base, Scanner et Terre** ne sont plus rendues : leur emplacement reste vide et cadré, à hauteur constante entre les onglets, pour décider de leur utilité sur un smartphone. Le **terrarium** conserve sa place centrale mais son décor de fond a été masqué ; ses **12 cases de placement**, ses sprites biologiques, les commandes climatiques, la banque d'organismes et les deux modes restent actifs. Les images des fiches du Codex et les icônes utiles sont conservées, ainsi que l'écran titre.

Les ressources visuelles intégrées au projet ne sont pas supprimées définitivement : elles pourront être réutilisées ou remplacées lorsque la place sera définitivement arbitrée. Aucun nouveau scrolling n'est introduit.

La prochaine étape sera l'habillage graphique du Jardin (cadres, lisibilité des cartes, décor multicouche et animations progressives), après validation de l'espace réservé.

## v0.5.1 — Optimisation de la navigation basse

- Barre principale compacte sur les cinq écrans : **48 px** (46 px sur petit écran), icônes réduites à 19 px et positionnées légèrement plus bas.
- L'espace dégagé profite directement au terrarium, sans affecter les cinq grandes zones de navigation.
- La WebView Android applique déjà les marges système de l'encoche et des barres de navigation : la classe `sunrain-native-insets` supprime la **seconde** marge CSS, pour éviter les espaces vides en haut et en bas.
- Conservation du mode portrait, des cinq sections et du fonctionnement sans défilement.

## Jardin T-01 — structure v0.5.0

Le Jardin contient maintenant les mêmes zones permanentes que la maquette approuvée, sans scrolling vertical :

- **Terrarium** dominant ; mode Observer sans grille et mode Édition avec 12 emplacements (3 × 4).
- **Indicateurs** de température, humidité, lumière et cycle, toujours visibles sous la scène et ouvrant l'onglet Conditions au toucher.
- **Trois onglets** Organismes, Substrat et Conditions ; accès distinct aux observations scientifiques par le bouton Infos.
- **Collection** d'organismes sur une rangée paginée (quatre cartes visibles), sélection d'espèces et placement conservés.
- **Deux grands boutons** Mode édition / Observer avant la navigation principale.

La taille du terrarium **ne varie plus entre les onglets**. Les sprites individuels finaux, les animations vivantes et le décor multicouche sont des étapes graphiques à venir : la scène existante est une illustration temporaire validée pour les essais d'ergonomie. Le substrat reste informatif, sans inventer de nouvelle mécanique.

## Parcours d'essai

- **Base / ARCHE-07** : consulter et améliorer des modules expérimentaux.
- **Scanner orbital** : localiser la fréquence **63.00 MHz** pour débloquer **BIO-001 — Mousse terrestre**, puis **66.50 MHz** pour **BIO-002 — Fougère commune**.
- **Jardin T-01** : sélectionner les organismes découverts, placer des cultures et modifier les conditions.
- **Terre / Refuge 12** : suivre la transmission de Mara Veyre et un premier contrat scientifique.
- **Codex scientifique** : consulter les organismes, archives et découvertes. Les collections du Jardin et du Codex sont désormais paginées pour éviter les images minuscules.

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

## Licence

Le dépôt est public pour consultation, mais **SunRain n'est pas un logiciel libre** : le code, les visuels, les personnages et les textes restent la propriété de Noctiloom Studio et ne peuvent être copiés, redistribués ni réutilisés sans autorisation écrite. Voir le fichier [LICENSE](LICENSE).
