# Resident Evil Combat — continuation V26

Base : `main`, commit `9c41502be58b534d18ec66071106dd3083e01cc1`. Lot du 14 décembre 2026, après fusion de la PR #24.

## Médias et raccordement

Six nouveaux PNG individuels complètent six clés V24 réutilisées octet pour octet : deux transitions de vol pour Kipepeo RE5 (2009), deux transitions de vol pour Novistador RE4 remake (2023), un pas opposé et une récupération basse pour Giant Whip Spider de Revelations 2 (2015). Aucun nouvel UID n’est créé.

Les douze images consommées sont dans `modules/rec-animation-v26/assets/`, chemin distribué par le build statique existant. L’atelier `modules/rec-animation-v26/index.html` est accessible depuis le centre DEV. Il propose trois fonds, trois vitesses, lecture volontaire, parcours image par image, repères du corps et liens vers le dossier et le duel prototype correspondant. Le chargement contrôle les empreintes des fichiers. Les pixels, orientations et alpha sont conservés sans miroir ni interpolation.

Le [manifeste](ASSET_MANIFEST_V26.json), les [prompts complets](creatures/prompts/GENERATIONS.json) et le [registre du lecteur](../../../../modules/rec-animation-v26/manifest.json) conservent références, dimensions, hashes et limites. Les références natives tierces téléchargées pour comparaison ne sont pas redistribuées.

## Gameplay existant complété

Le contrôleur `modules/operations-v26/controller.js` est monté dans le parcours Opérations déjà présent. Le Boss Rush choisit désormais les arènes selon les dossiers ou l’épisode du sujet. L’adversaire, l’arène et le parcours sont visibles. Un résultat est lié à la requête active, aux participants, à l’arène et à la manche, puis consommé une seule fois. Une interruption de chargement, de navigation ou du cadre de combat propose la relance depuis le point de reprise.

Le [rapport gameplay](../../../../docs/BOSS_RUSH_V26.md) détaille les cas vérifiés. Les sources historiques du moteur, du coffre, des données et des contrats de replay restent inchangées. Parmi les 67 profils marqués boss, 28 ont une arène déjà associée, 35 une arène adaptée du même épisode et 4 un lieu encore absent, explicitement signalé.

## Vérification reproductible

```sh
python3 modules/rec-animation-v26/finalize_manifest.py --check
node --test modules/rec-animation-v26/tests/reader.test.mjs
node tests/verify-operations-v26.mjs
node scripts/contract.mjs
node scripts/catalog-replay-contract.mjs
node scripts/verify-v26-integration.mjs
npm run build
node scripts/verify-v26-integration.mjs --dist=dist --report=qa-v26/integration-build.json
node tests/browser-v26-integration.mjs --root=dist --report=qa-v26/browser.json
```

Le workflow `.github/workflows/content-v26.yml` recueille les résultats du commit publié et les captures dans les artefacts `v26-targeted`. Aucun succès navigateur n’est déduit des seuls tests Node. La recette navigateur emploie les pages et PNG du build réel et le moteur de duel existant.

## Limites conservées

Les poses sont générées d’après les modèles natifs et les paires V24 ; elles ne sont pas extraites des animations Capcom. L’ordre, le rythme et les ancrages de présentation sont des propositions de l’adaptation 2D. Les pivots de combat, les phases d’attaque, les vues opposées et la fidélité exacte du matériau ou de l’éclairage restent à qualifier. Les sprites sont notamment plus éclairés que les captures de référence. Un halo RGB sous alpha nul n’est pas un fond visible ; les contours s’examinent sur les fonds clair et sombre de l’atelier.

Aucune admission automatique au roster principal, animation de combat complète ou certification globale 1:1 n’est comptée. Les 105 attentes de références de la file V24 restent ouvertes. Les quatre lieux d’épisode manquants concernent Proto-Tyrant, Mimicry Marcus, Splasher et Ironhead.

La QA générale de la base échouait déjà sur les ajouts postérieurs refusés par la garde R34, notamment `.agents/skills/3dviz-pro-max/SKILL.md`. Cette garde et ses preuves restent inchangées. Le workflow V26 vérifie la nouvelle livraison et ne transforme pas ce blocage global en succès.
