# Resident Evil Combat — personnages, costumes et décors V27

Base : `8d947856716af3bf7e87b3c01fbc5479d8880ed9`, après la livraison V26 de la PR nº31. Lot du 14 décembre 2026.

## Contenu livré

Huit PNG nouveaux et indépendants, pour **14 263 008 octets**. Aucun fichier existant n’est recompté comme nouveau.

| Catégorie | Identité et édition | Fichier / portée |
| --- | --- | --- |
| Personnage | HUNK — RE2 remake 2019, The 4th Survivor | Corps entier, pose radio frontale, équipement U.S.S. |
| Personnage | Piers Nivans — RE6, tenue Edonia du rendu promotionnel de juin 2012 | Corps entier, humain, geste radio et fusil |
| Personnage | Sherry Birkin adulte — RE6, tenue Edonia du rendu promotionnel de juin 2012 | Corps entier, parka, pose debout et arme abaissée |
| Costume | Leon — RE2 remake 2019, DLC Noir | Corps entier, tenue et pose de visée de la galerie native |
| Costume | Ashley — RE4 remake 2023, DLC Romantic | Corps entier, blouse à jabot, pantalon damassé et bottines |
| Costume | Ashley — RE4 remake 2023, DLC Casual | Corps entier, silhouette du rendu promotionnel et détails de la capture Steam individuelle |
| Décor | RE0 HD Remaster 2016 — usine B4, baie de l’ascenseur est | Plaque opaque 1672×941 ; état fermé du premier affrontement Proto-Tyrant |
| Décor | Revelations 2, épisode 3 Barry/Natalia — façade du grand entrepôt de la carrière | Plaque opaque 1672×941 ; façade, escalier, conteneur et sol continu |

Les six sprites sont des PNG RGBA 1024×1536. Les deux décors sont des PNG RGB 1672×941. Les pixels sortis du générateur sont conservés sans redimensionnement, découpe, miroir ou retouche.

## Accès et usage

**Centre DEV → Image et animation → Personnages, costumes et décors — V27** ouvre le [nouveau module](../../../modules/rec-content-v27/index.html). Les fichiers consommés sont dans `modules/rec-content-v27/assets/` et sont copiés par le build statique existant.

La vue propose les trois catégories, une recherche insensible aux accents, le choix individuel d’un fichier, la comparaison des sprites sur fond clair/sombre/damier, l’ouverture du PNG et une URL de sélection partageable. L’image entière conserve ses proportions. Le lecteur vérifie les octets, l’empreinte et les dimensions avant affichage ; un seul fichier décodé occupe le budget d’images R31. Les réponses périmées, erreurs, évictions et retours de navigation sont traités sans changer les sauvegardes ni la simulation.

Cette livraison expose les assets de production. Elle ne crée ni personnage jouable supplémentaire, ni lien fictif vers un duel Leon/Ashley, ni nouvelle arène de combat. Les 52 identifiants de scènes, les contrats et les données de combat historiques sont conservés.

## Références, provenance et revue

- [Manifeste complet du lot](ASSET_MANIFEST_V27.json) et [registre consommé par l’interface](../../../modules/rec-content-v27/manifest.json).
- [Prompts exacts et résultats](GENERATIONS.json), y compris la demande refusée.
- Recherches [personnages](research/CHARACTERS.json), [costumes](research/COSTUMES.json) et [décors](research/STAGES.json), avec URLs, empreintes et sources écartées. Ces documents conservent les observations du stade de recherche ; le manifeste du lot indique les sorties réellement livrées.
- [Revue indépendante des six sprites](reports/INDEPENDENT_SPRITES.json) et [qualification des deux décors](../../../docs/STAGES_V27.md).

Les images natives de référence ne sont pas redistribuées. Les vues des DLC sont distinguées des rendus promotionnels et des captures de galerie. Les fonds de Biohazard 0 TRIAL EDITION ont été exclus de la preuve HD 2016. La carrière de Barry n’est pas renommée en lieu original d’Ironhead.

La revue des compositions Canvas sur fonds clair/sombre n’a trouvé ni plaque opaque, ni halo massif, ni tête/main/arme/chaussure coupée. Elle ne constitue pas un certificat artistique 1:1. Les petites formes, visages, motifs, matériaux et éclairages restent des rendus dérivés. Les deux décors sont plus clairs et plus nets que leurs captures maîtresses et les zones occultées par personnages/HUD ont été reconstruites ; parallaxe, collisions et largeur de combat restent à produire.

## Manquants conservés explicitement

**Leon Arklay Sheriff** : la génération a été refusée en sortie par l’outil (`moderation_blocked`, catégorie `other`). Aucun PNG n’est livré et aucune relance n’a été effectuée.

**Jake RE6 Edonia** : les vues complètes acquises montrent un écusson précommercial. Le badge du modèle commercial reste à vérifier ; aucun sprite n’a été généré à partir d’une correction inventée.

Les trois héros avaient déjà des fiches de finition : trois sprites nouveaux ne signifient pas trois nouvelles identités de roster. Les variantes sont absentes des inventaires nominatifs et sprites individuels inspectés ; l’absence absolue dans toutes les archives compressées V3/V4 n’est pas démontrée. Les quatre raccords de scène manquants d’Opérations V26 restent ouverts.

## Validation reproductible

```sh
python3 scripts/assemble-v27.py --check
node --test tests/rec-content-v27.test.mjs
node scripts/verify-v27-content.mjs --report=qa-v27/content-source.json
npm run build
node scripts/verify-v27-content.mjs --dist=dist --report=qa-v27/content-build.json
node tests/browser-v27-integration.mjs --root=dist --report=qa-v27/browser.json
```

Le workflow dédié `.github/workflows/content-v27.yml` exige un checkout complet, le build réel, la comparaison source/distribution et la recette Chromium. Ses rapports et captures appartiennent au commit testé ; les vérifications Node ne sont pas présentées comme des essais navigateur.

Le build local du checkout sparse s’arrête sur les assets historiques non matérialisés. Cette limite locale ne supprime pas l’exigence de build en CI. La garde générale R34 conserve son blocage préexistant sur les ajouts postérieurs ; aucune garde historique ni empreinte attendue n’est modifiée pour masquer ce résultat.
