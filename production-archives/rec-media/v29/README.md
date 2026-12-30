# Resident Evil Combat — personnages, costumes et décors V29

Base : `d21fbcbd6d3860fd07c0cfddce0e26865ae1f2aa`, après la livraison V28. Lot du 14 décembre 2026, dans la même PR nº 31.

## Contenu livré

**Neuf nouveaux PNG indépendants, pour 16 994 222 octets** : trois personnages, trois costumes et trois décors. Les images, registres, archives, assembleurs, vérificateurs et workflows V27/V28 conservent leurs octets publiés. Le code de présentation partagé et deux recettes V28 évoluent explicitement pour accepter V29.

| Catégorie | Identité et édition | Portée du fichier |
| --- | --- | --- |
| Personnage | Becca Woollett — Resident Evil Resistance, 2020 | Pose du manuel Capcom, chemise nouée à carreaux roses, short, bracelets, ceinture et bottes |
| Personnage | Martin Sandwich — Resident Evil Resistance, 2020 | Pose du manuel Capcom, chemise bleue, écusson, sac avec attache sternale, jean et chaussures |
| Personnage | Samuel Jordan — Resident Evil Resistance, 2020 | Pose presque frontale du manuel Capcom, veste bordeaux/blanche avec chiffres « 19 / 96 », jean et baskets |
| Costume | Claire — Rodeo, Revelations 2, 2015 | Pose de la galerie Figurines PS4, chapeau blanc, chemise à carreaux, short, pistolet, étui et bottes claires |
| Costume | Barry — Commandant, Revelations 2, 2015 | Pose de visée à deux mains, manteau croisé bleu-gris, épaulettes, revolver, pantalon et chaussures |
| Costume | Jill — Pirate, Revelations HD, 2013, mode Raid | Pose officielle trois-quarts, chapeau, cache-œil et perroquet du côté gauche anatomique, costume bleu/rouge, sabre et pistolet |
| Décor | Resistance — Casino, Bar & Diner | Caméra officielle de présentation du 12 février 2020 ; mobilier et encombrement conservés |
| Décor | Resistance — Abandoned Park, atelier de mannequins | Caméra officielle en plongée du 12 février 2020 ; mannequins, pièces détachées, bâches et établi conservés |
| Décor | RE0 HD Remaster, 2016 — église du laboratoire, autel | Caméra officielle oblique ; Rebecca, son équipement et son ombre retirés, régions masquées reconstruites |

Cinq sprites sont des PNG RGBA 1024×1536 ; Samuel mesure réellement 836×1881. Les trois décors sont des PNG RGB 1672×941, proches de 16:9 sans avoir exactement ce ratio. Les dimensions demandées au générateur ne remplacent jamais les dimensions effectivement produites. Aucun fichier livré n’a été recadré, agrandi, rembourré, retourné ou retouché après sa génération.

Samuel possède une ancienne mention de douze frames V4 orientées vers la droite. Ces frames ne sont pas récupérées par cette livraison : **`ARCHIVE_RECOVERY_HOLD` reste ouvert**. La nouvelle pose presque frontale est qualifiée séparément, sans déclarer une nouvelle identité de roster ou une animation complète.

## Accès dans le projet

**Centre DEV → Image et animation → Personnages, costumes et décors — V29** ouvre l’[atelier partagé](../../../modules/rec-content-v27/index.html?lot=V29). Le sélecteur propose V27, V28 et V29 ; les anciennes URL sans paramètre `lot` restent V27.

L’atelier montre chaque image entière, son édition, ses sources et ses limites. Catégories, recherche, fonds clair/sombre/damier, téléchargement du PNG original et sélection partageable par URL utilisent la même interface. Le lecteur accepte uniquement les profils connus, vérifie les empreintes, tailles et dimensions, et libère l’ancienne image lors d’un changement de lot. Une seule image décodée est conservée à la fois.

V29 ajoute uniquement son registre et ses neuf PNG sous `modules/rec-content-v29/`. Les modifications de présentation sont le nouveau profil fermé du lecteur, l’option du sélecteur et le lien DEV. `page.js` et `style.css` n’ont pas besoin de modification.

## Références et revue visuelle

Les trois personnages suivent les rendus entiers du manuel officiel Capcom. La revue vérifie les grands repères de tenue, les accessoires, les poses, les pieds et la composition alpha réelle sur fond clair et sombre. Pour Samuel, une comparaison agrandie confirme les chiffres **19 à gauche de l’image et 96 à droite**. Les traits du visage, plis, inscriptions fines et textures restent reconstruits.

Becca possède huit pixels de marge sous la botte au seuil alpha ≥128. Martin n’en possède qu’un ; un contour adouci atteint le bord inférieur du fichier. Aucune semelle amputée n’a été confirmée visuellement, mais cette marge très serrée reste consignée. La présentation de l’atelier ajoute sa propre marge et conserve l’image entière, sans retoucher le PNG.

Dix générations ont produit dix sorties ; neuf sont retenues. La première sortie de Barry est écartée pour un mélange de vues : son visage et son revolver suivaient le gros plan secondaire. Une correction guidée par la figurine entière rétablit leur superposition dans la pose principale. Le PNG initial reste tracé dans le journal, mais il n’est pas livré. La correction conserve une arme légèrement plus basse sur le visage et une longueur apparente du canon différente : ces écarts restent documentés, sans certification de pose 1:1.

Pour Claire et Barry, les captures natives de la galerie Figurines PS4 déterminent la pose. Les portraits officiels Steam précisent l’identité et les matériaux. La figurine entière de Claire ne mesure qu’environ 400 pixels de haut dans sa capture ; son visage et ses broderies ne sont pas des textures natives haute définition. Le pied avant de Barry touche le bandeau de menu : son extrême bord inférieur est complété sans certifier la géométrie cachée.

Jill suit un rendu officiel Capcom entier de **193×450**, corroboré par le menu natif PC du mode Raid. Le lien officiel historique vers une version haute définition est inaccessible ; aucune source agrandie ou provenant de fans n’est présentée comme une référence officielle HD. La silhouette, les côtés des accessoires et les couleurs ont une source ; les minuscules broderies et détails du visage restent des reconstructions.

Les décors conservent leur caméra et leur encombrement. Les vues de Resistance sont des images promotionnelles publiées avant sortie : plateforme, build commercial et numéro d’Area ne sont pas établis. Les reprises de presse du même cadrage ne sont pas des vues indépendantes. Les mannequins de l’atelier sont des accessoires inertes, pas des acteurs à effacer. Dans RE0, les statues et les figures du tableau sont conservées ; les surfaces masquées par Rebecca sont reconstruites. Petits objets, reflets, ombres, textures et détails d’ornement ne sont pas certifiés pixel pour pixel.

## Portée et manquants conservés

Ces neuf fichiers sont des **candidats statiques guidés par source**. Ils ne constituent pas une certification artistique 1:1, des frames extraites du jeu, des animations natives, des movesets complets ou une admission au combat. Les décors ne prouvent pas un plan horizontal de duel, une collision ou une parallaxe.

January V28 reste exclue pour les écarts vérifiés de tatouage et de typographie ; ses deux anciennes sorties ne sont pas remises en circulation. Les refus historiques de génération de Leon et de Moira ne sont pas relancés sous un autre libellé. Jake Edonia garde sa réserve sur le badge de l’édition commerciale. Leon RE6 EX1 reste sans silhouette native entière qualifiée. Les variantes déjà présentes dans V22 ne sont pas comptées comme nouvelles.

Les quatre raccords de scène manquants des Opérations V26 restent ouverts : Proto-Tyrant, Mimicry Marcus, Splasher et Ironhead. L’absence absolue d’un visuel dans les archives historiques V3/V4 non résolues n’est pas certifiée. Les nouvelles recherches détaillent exactement les inventaires inspectés et les exclusions.

## Traçabilité

- [Manifeste complet et manquants](ASSET_MANIFEST_V29.json), [registre utilisé par l’atelier](../../../modules/rec-content-v29/manifest.json).
- [Prompts exacts, sorties et sélection](GENERATIONS.json) : `selected` détermine la livraison ; une génération réussie ne suffit pas à la valider.
- Recherches [personnages](research/CHARACTERS.json), [costumes](research/COSTUMES.json) et [décors](research/STAGES.json), avec sources, empreintes et réserves.
- Revues indépendantes [personnages](reports/INDEPENDENT_CHARACTERS.json), [costumes](reports/INDEPENDENT_COSTUMES.json) et [décors](reports/INDEPENDENT_STAGES.json).
- [Qualification détaillée des trois scènes](../../../docs/STAGES_V29.md).

Les images de référence ne sont pas redistribuées. Les compositions locales de comparaison mentionnées dans les revues sont des aides de contrôle, pas des ressources runtime ou des captures Chromium. Les recherches sont des instantanés chronologiques ; le journal de génération et le manifeste de livraison déterminent la sélection finale.

## Vérification reproductible

```sh
python3 scripts/assemble-v27.py --check
python3 scripts/assemble-v28.py --check
python3 scripts/assemble-v29.py --check
node --test tests/rec-content-v27.test.mjs tests/rec-content-v28.test.mjs
node scripts/verify-v29-content.mjs --report=qa-v29/content-source.json
npm run build
node scripts/verify-v27-content.mjs --dist=dist --report=qa-v27/v29-regression/content-build.json
node scripts/verify-v28-content.mjs --dist=dist --report=qa-v28/v29-regression/content-build.json
node scripts/verify-v29-content.mjs --dist=dist --report=qa-v29/content-build.json
node tests/browser-v27-integration.mjs --root=dist --report=qa-v27/v29-regression/browser.json
node tests/browser-v28-integration.mjs --root=dist --report=qa-v28/v29-regression/browser.json
node tests/browser-v28-integration.mjs --release=V29 --root=dist --report=qa-v29/browser.json
```

La recette V27 reste inchangée. Les deux recettes V28 sont explicitement étendues : V99 remplace V29 comme sentinelle de lot inconnu, le domaine contrôle les trois profils, et la recette navigateur accepte `--release=V29` en conservant V28 par défaut. Les assertions d’intégrité, de refus de profils étrangers, de budget d’image, de réponses tardives et de restauration BFCache sont conservées. Les anciennes preuves V28 ne sont pas présentées comme des résultats de cette nouvelle recette.

Le workflow dédié `.github/workflows/content-v29.yml` doit exécuter le build complet, comparer les ressources des trois lots octet pour octet et faire tourner Chromium sur V27, V28 et V29. Ses résultats et captures sont liés au SHA réellement testé dans la PR. Le checkout local clairsemé ne constitue pas une preuve de build ou de navigateur. Les nouvelles régressions sont rangées séparément des preuves historiques.

La garde globale R34 conserve son blocage préexistant sur `.agents/skills/3dviz-pro-max/SKILL.md`. Aucune empreinte attendue ni règle historique n’est assouplie pour rendre ce contrôle vert.
