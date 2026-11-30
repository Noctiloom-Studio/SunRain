# Consignes pour Claude — SunRain

Jeu de restauration biologique et d'exploration scientifique (station ARCHE-07, Refuge 12), pensé pour smartphone en **portrait**. **Non finalisé : la publication attend l'ordre du propriétaire.** Lire d'abord `AGENTS.md` puis `docs/TRAVAUX.md`.

## Règles
- Le propriétaire est le donneur d'ordre : **ne rien publier** ni ajouter le jeu à la boutique sans son ordre explicite.
- **Sauvegarde** : accord préalable du propriétaire pour tout changement de format, clés, migration, import/export.
- Contrôle automatique : `.github/workflows/verifier-web.yml` → `tests/verification.cjs`. Il doit passer sans erreur avant toute publication ; ne jamais l'affaiblir.
- Tout en français ; « Noctiloom Studio » seul auteur ; aucun numéro de version affiché (le README mentionne une version : à ne pas reprendre dans le jeu) ; interface sobre ; aucun secret.

## Particularités
- Le service worker supprime tous les caches (tâche T-054) : **à corriger avant publication**, sinon il efface les caches des autres jeux de la même origine.
- Chemins relatifs, `id` du manifeste absolu `/SunRain/`.
- Cinq vues plein écran ; seul le Jardin T-01 est recomposé d'après sa maquette, les autres sont à harmoniser.

## À la fin de chaque travail
Mettre à jour `docs/TRAVAUX.md` dans le même envoi (vérifié / non vérifié).
