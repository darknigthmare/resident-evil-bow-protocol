# Atelier des créatures V26

Le [lecteur](index.html) donne un parcours réel aux clés de Kipepeo (RE5 2009), Novistador (RE4 remake 2023) et Giant Whip Spider (Revelations 2 2015). Il propose une lecture volontaire à quatre clés, une inspection image par image, trois fonds de composition, un contrôle de vitesse et les références propres à chaque incarnation.

Le [registre](manifest.json) distingue les six clés V24 réutilisées, dont les octets et empreintes sont conservés, des six nouvelles clés V26. Les deux essais V24 remplacés restent exclus de la lecture. Les PNG consommés se trouvent dans `assets/` : le build statique existant copie donc leurs fichiers avec ce module, sans dépendance de rendu aux archives non déployées.

## Nature des images et de la lecture

Les formes et couleurs se réfèrent aux modèles documentés. Les poses intermédiaires sont générées et leurs durées sont des choix de présentation pour notre adaptation 2D. La lecture bouclée de quatre clés ne démontre ni une animation native complète, ni la fidélité exacte du mouvement, ni une nouvelle admission au roster de combat.

La vue demeure le trois-quarts documenté de chaque famille. Le lecteur ne retourne jamais les images. Il ne substitue pas ces clés aux bases latérales R34 et ne modifie aucun état de combat, replay ou sauvegarde. Ces trois identités restent des entrées du catalogue dans la base `9c41502be58b534d18ec66071106dd3083e01cc1`.

La mise en page conserve l’image entière, sans retouche des pixels. Un ancrage visuel peut être renseigné pour chaque clé dans `registration` (`x`, `y`, `bodyPixels`). Il s’agit d’un repère de présentation proposé, distinct d’un pivot de combat validé. Sans ces mesures sur toutes les clés d’une famille, le lecteur centre les cadres sources ; il ne prétend pas normaliser leurs volumes anatomiques.

Les données d’alpha distinguent les pixels transparents de leurs couleurs RGB invisibles. Un halo coloré dans une prévisualisation RGB n’est pas automatiquement un halo visible en composition alpha. La comparaison sur fonds clair, sombre et damier sert à contrôler le rendu effectif.

## Intégration et comportement

- Entrée visible depuis le [centre DEV](../../dev.html), section Image et animation.
- Accès direct par UID : `index.html?id=re5-kipepeo`, `index.html?id=re4r-novistador` ou `index.html?id=rerev2-giant-whip-spider`.
- Pas de démarrage automatique, y compris avec la préférence de mouvement réduit ; lecture possible à la demande.
- Suspension à la perte de focus, au masquage et à la sortie de page. Le retour charge la famille sans relancer la lecture.
- Les chargements d’une sélection abandonnée sont annulés et ne remplacent pas la sélection courante. Une erreur laisse la sélection disponible et propose Recharger.
- Les PNG sont bornés, vérifiés par SHA-256 puis décodés. Les quatre images de la famille sont libérées au changement de sujet ; le lecteur participe au budget d’images R31.

## Vérifier cette livraison

```sh
node --test modules/rec-animation-v26/tests/reader.test.mjs
python3 modules/rec-animation-v26/finalize_manifest.py --check
```

La seconde commande mesure les fichiers réellement présents et compare leurs octets et données d’alpha au registre, sans écrire. La commande sans `--check` actualise uniquement les métadonnées des PNG présents ; `--allow-pending` sert seulement à la préparation d’un brouillon. Elle ne modifie jamais de PNG ni de manifeste historique.

Les tests de domaine contrôlent les éditions, identités, durées, limites de chemin et de téléchargement, proportions et repères communs. La recette navigateur du lot V26 doit vérifier le chargement des médias réels, la sélection, la lecture, les interruptions, la reprise et les petits écrans. Un succès technique ne clôt pas les critères artistiques.

## Références de production

- [Manifeste historique V24](../../production-archives/rec-media/v24/creatures/manifest.json), conservé dans le dépôt.
- [Livraison V26](../../production-archives/rec-media/v26/ASSET_MANIFEST_V26.json) et [prompts exécutés](../../production-archives/rec-media/v26/creatures/prompts/GENERATIONS.json), conservés dans le dépôt.
- Guides du dépôt : [create-game-assets](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/19d93f97c9c1ea0f8b306e77aa81e0d3e352d3e9/skills/disciplines/create-game-assets/SKILL.md) et [game-ui-ux](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/19d93f97c9c1ea0f8b306e77aa81e0d3e352d3e9/skills/disciplines/game-ui-ux/SKILL.md), appliqués aux contrats JavaScript/Canvas existants.

Les images de référence tierces ne sont pas redistribuées dans ce module. Leurs pages et URLs restent consignées dans le registre.
