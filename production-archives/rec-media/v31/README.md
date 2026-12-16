# Resident Evil Combat — personnages, costumes et décors V31

Base : `f5eef3f032c5538277d1697c616ede0d7be0fc1d`, après la livraison V30. Lot du 14 décembre 2026 dans la même PR nº 31.

## Contenu livré

**Onze nouveaux PNG indépendants, pour 19 225 816 octets** : cinq personnages, trois costumes et trois décors. Douze générations ont produit douze sorties ; la première image d’Abandoned Park est écartée pour son petit panneau mal transcrit, et sa correction est retenue.

| Catégorie | Identité et édition | Portée du fichier |
| --- | --- | --- |
| Personnage | Alyssa Ashcroft — Outbreak, PS2, 2003/2004 | Costume bordeaux, main droite vide levée, montre gauche et badge 813 |
| Personnage | Cindy Lennox — Outbreak, PS2, 2003/2004 | Tenue de serveuse, bras et jambes croisés, deux talons avec leur occlusion |
| Personnage | George Hamilton — Outbreak, PS2, 2003/2004 | Veste grise, gilet brun, chemise ouverte, deux mains cachées derrière le dos |
| Personnage | Jim Chapman — Outbreak, PS2, 2003/2004 | Veste de transport, casquette dans la main droite, main gauche ouverte et levée |
| Personnage | Yoko Suzuki — Outbreak, PS2, 2003/2004 | Surchemise verte, main sur la bretelle, jean à revers et pieds décalés |
| Costume | Keith Lumley — Home Base, Revelations HD, PC 2013 | Bonnet vert, passes suspendues, pantalon camouflage court, tibias tatoués |
| Costume | Keith Lumley — Snowy Mountain, Revelations HD, PC 2013 | Capuche, col haut, gilet et poches, attaches claires et gants |
| Costume | Jessica Sherawat — tenue d’hiver, Revelations HD, PC 2013 | Chapeau et garnitures de fourrure, manteau ceinturé, holster à droite anatomique |
| Décor | Resistance — Abandoned Park | Palier de la chaise électrique, statue, escalier, consoles et deux lustres |
| Décor | Revelations 2, épisode 2 — Wossek | Intérieur du bar vers ses portes ouvertes, avant le siège |
| Décor | RE0 HD Remaster — Ecliptic Express | Toit du train sous la pluie, vue oblique avec échelle et petites baies |

Les huit sprites mesurent **1024 × 1536** en RGBA. Les trois décors mesurent **1672 × 941** en RGB, proches de 16:9 sans avoir exactement ce ratio. Ces dimensions sont mesurées sur les PNG réels. Les onze fichiers runtime contiennent les octets complets des sorties finales, sans réencodage, retouche de pixels ni suppression de métadonnées après leur sélection.

Les cinq poses du premier Outbreak complètent les trois poses Kevin, David et Mark de V30 dans cet atelier. Cela ne ferme pas les anciennes fiches File #2 ou les archives V3/V4 encore à récupérer et ne crée pas huit nouveaux combattants dans le moteur.

## Accès dans le projet

**Centre DEV → Image et animation → Atelier personnages, costumes et décors — V31** ouvre l’[atelier partagé](../../../modules/rec-content-v27/index.html?lot=V31). Le sélecteur propose V27, V28, V29, V30 et V31. L’ancienne URL sans paramètre reste V27.

Chaque image est présentée entière avec son édition, ses sources et ses réserves. Les filtres, la recherche, les fonds clair/sombre/damier, le téléchargement du PNG original et la sélection partageable par URL utilisent l’interface existante. Les cinq profils ont des chemins distincts et un budget partagé d’une seule image décodée à la fois.

V31 apporte son registre et ses onze PNG sous `modules/rec-content-v31/`. Le lecteur partagé, le sélecteur et le lien DEV sont étendus. `page.js` et `style.css` restent inchangés. Les deux recettes partagées V28 évoluent explicitement pour le cinquième profil ; les médias, registres, archives, assembleurs, vérificateurs, workflows et preuves historiques V27–V30 conservent leurs octets publiés. Les deux recettes V27 demeurent inchangées.

## Références et revue des personnages

Chaque personnage suit un seul rendu CG entier, reproduit par un guide communautaire du premier Outbreak. Un portrait natif et une capture de ce jeu corroborent son identité et sa tenue. **La provenance amont exacte des PNG du guide n’est pas démontrée** : ils ne sont pas attribués directement à Capcom ou à un disque presse E3 sans preuve. Les autres poses des captures ne sont pas fusionnées avec le master.

Les revues indépendantes et root examinent les sorties entières, leurs asymétries, les accessoires et leurs compositions alpha réelles sur fonds clair et sombre. Le badge d’Alyssa garde le nombre **813**, son portrait à droite et les barres inférieures ; ses petits textes ne sont pas certifiés. La main levée reste vide. Cindy conserve les deux talons visibles et leur occlusion naturelle. George garde les mains derrière le dos. Jim tient sa casquette et n’acquiert pas de pièce dans l’autre main. Yoko ne reçoit pas une extension imaginaire du sac caché derrière son corps.

Les visages, cheveux, doigts, textures et microdétails sont redessinés. Aucun panneau opaque ni halo massif n’est observé sur les compositions inspectées. Les marges ne sont pas celles demandées dans le prompt :

| Personnage | Marge basse réelle, alpha ≥128 | Maximum alpha sur les quatre bords |
| --- | ---: | ---: |
| Alyssa | 16 px | 0 |
| Cindy | 31 px | 0 |
| George | 27 px | 1 |
| Jim | 8 px | 6 |
| Yoko | 13 px | 1 |

L’objectif de 6 % de marge n’est pas atteint. Jim reste particulièrement serré, mais les semelles visibles ne sont pas coupées dans la revue. Les faibles traces alpha mesurées sur George, Jim et Yoko empêchent de décrire leurs quatre bords comme strictement transparents. Les mesures servent à décrire les fichiers ; elles ne certifient pas la fidélité artistique.

## Références et revue des costumes

Les trois poses proviennent de captures natives du menu Raid Mode **PC 2013**. Capcom confirme les noms **Home Base** et **Snowy Mountain** pour Keith. Pour Jessica, **tenue d’hiver** reste un libellé descriptif conforme au texte officiel consacré à ses vêtements d’hiver, sans prétendre reproduire un titre exact du menu de 2013. La vue Capcom 2011 de Jessica est partielle et d’une autre édition : elle corrobore la tenue, sans servir de pose ou de visage à la génération. Son Scuba V21 et le Ninja de Keith V30 restent distincts.

La barre de niveau traverse le bas des chaussures dans chaque master. Les surfaces occultées sont reconstruites dans les contours visibles. Les tatouages de Home Base, les petits badges, les détails de gants/poignets, les visages et les matières ne sont pas certifiés à la résolution de ces captures. Jessica conserve le holster sur sa cuisse droite — à gauche dans l’image — et les mains du bon côté.

Les trois silhouettes sont entières dans la revue clair/sombre, sans chaussure visiblement coupée. Au seuil alpha ≥16, les marges haut/bas sont respectivement **28/14 px** pour Home Base, **45/29 px** pour Snowy Mountain et **25/16 px** pour Jessica. Les trois échouent à l’objectif de 6 % du prompt. Aucun pixel alpha ≥16 n’atteint un bord. Des traces alpha 1 sont néanmoins présentes au bord inférieur de Home Base et sur trois bords de Snowy Mountain ; seule Jessica a ses quatre bords strictement à alpha zéro.

## Références et correction des décors

Chaque décor conserve une seule caméra maîtresse et les obstacles visibles. Les autres vues servent uniquement à identifier le lieu ou la phase. Aucun plan horizontal de duel, aucune collision et aucune parallaxe ne sont déduits d’une image.

**Abandoned Park** suit la capture du dossier de presse Capcom diffusé le 12 février 2020. Elle ne contient ni acteur actif ni HUD à retirer. La statue, le sceptre, la malle Umbrella, les escaliers, la chaise, les consoles, les deux lustres dont celui coupé à droite, les ballots, les barils et le tapis sont conservés. Les reliefs, les fissures, les motifs et les petits débris sont néanmoins redessinés, même dans les zones visibles du master.

La première sortie déforme le petit panneau **« Please don’t touch! »**. La correction rétablit ces mots sur deux lignes et reste dans le même cadre. Elle change aussi des textures hors du panneau : **ce n’est pas une retouche aux autres pixels identiques**. Le cartouche corrigé est presque entièrement rouge brun, alors que le master garde des marges claires au-dessus et dessous de sa bande rouge. Cette réserve est conservée. Le nom du palier est descriptif ; plateforme, build final et preset commercial ne sont pas certifiés.

**Le Wossek** suit une capture native du début de l’épisode 2 de Revelations 2, parcours Claire/Moira, avant le siège. Moira, son équipement, sa lampe portée et le HUD sont retirés. Les deux ampoules fixes, les portes ouvertes, le trophée à bois, les fenêtres, le petit objet noir à droite et l’appareil à bande verte partiellement coupé restent présents. Les zones de mobilier, mur, plafond et sol occultées sont reconstruites. La suppression du faisceau portable réinterprète la lumière ; le bois, les motifs muraux et le toit extérieur sont aussi redessinés. La scène reste antérieure à l’assaut et à la mutation de Pedro ; les obstacles de la salle sont conservés.

**Le toit de l’Ecliptic Express** suit une capture du remaster HD diffusée par Capcom le 8 juin 2015, avant commercialisation. Rebecca et Billy sont retirés. La forêt et le toit qu’ils masquent sont reconstruits. L’échelle coupée, les arceaux, la surélévation à petites baies, la courbure, le flanc rouge du train et la pluie oblique restent visibles. Le relief humide, les reflets, les coutures et les traînées de pluie sont également redessinés hors des occultations, parfois plus nets ou contrastés. Aucun nouvel éclair lumineux, feu, neige ou élargissement en piste de combat n’est observé.

Les trois scènes et leurs sources sont détaillées dans [STAGES_V31.md](../../../docs/STAGES_V31.md).

## Portée et manquants conservés

Ces onze fichiers sont des **images statiques guidées par source**. Ils ne constituent pas une certification 1:1, des frames originales extraites, des animations natives, des movesets complets ou une admission au combat. Les écarts de source, de marge et de reconstruction restent explicites dans les fiches.

January V28 reste exclue pour ses tatouages et sa typographie. Samuel conserve son `ARCHIVE_RECOVERY_HOLD` pour les douze frames V4 orientées vers la droite. Les refus historiques des mêmes incarnations ne sont pas relancés. Jake Edonia conserve sa réserve sur le badge commercial ; Leon RE6 EX1 reste sans silhouette native entière qualifiée.

Les quatre fallbacks de scène V26 restent ouverts : Proto-Tyrant, Mimicry Marcus, Splasher et Ironhead. L’absence absolue d’un visuel dans les archives compressées V3/V4 non résolues n’est pas certifiée. Les réserves propres aux lots antérieurs restent dans leurs manifestes inchangés.

## Traçabilité

- [Manifeste complet et manquants](ASSET_MANIFEST_V31.json) et [registre de l’atelier](../../../modules/rec-content-v31/manifest.json).
- [Prompts exacts, douze sorties et sélection](GENERATIONS.json) : onze retenues et une écartée ; les originaux sont conservés.
- Recherches [personnages](research/CHARACTERS.json), [costumes](research/COSTUMES.json) et [décors](research/STAGES.json).
- Revues indépendantes [personnages](reports/INDEPENDENT_CHARACTERS.json), [costumes](reports/INDEPENDENT_COSTUMES.json) et [décors](reports/INDEPENDENT_STAGES.json).

Les références originales et les composites diagnostiques ne sont pas redistribués ici. Leurs chemins locaux identifient les aides réellement inspectées, sans créer de dépendance runtime ou de preuve Chromium. Les recherches sont des instantanés chronologiques ; le journal de génération et le manifeste de livraison déterminent la sélection finale.

## Vérification reproductible

Le workflow neuf `.github/workflows/content-v31.yml` exécute les cinq assembleurs, les domaines partagés, les cinq vérificateurs source, un build complet, les cinq vérificateurs du build et les cinq recettes Chromium. La recette V27 demeure inchangée ; la recette partagée V28 conserve V28 par défaut, V29/V30 explicites, ajoute V31 explicite et laisse V99 inconnu. Les contrôles d’intégrité, de refus des profils étrangers, du budget d’une image, des réponses tardives et de restauration BFCache sont conservés.

```sh
python3 scripts/assemble-v31.py --check
node --test tests/rec-content-v27.test.mjs tests/rec-content-v28.test.mjs
node scripts/verify-v31-content.mjs --report=qa-v31/content-source.json
npm run build
node scripts/verify-v31-content.mjs --dist=dist --report=qa-v31/content-build.json
node tests/browser-v28-integration.mjs --release=V31 --root=dist --report=qa-v31/browser.json
```

Les commandes des quatre régressions figurent dans le workflow et le manifeste complet. Leurs nouveaux rapports sont rangés sous `qa-v27/v31-regression/`, `qa-v28/v31-regression/`, `qa-v29/v31-regression/` et `qa-v30/v31-regression/`. Les preuves historiques ne sont pas réécrites. Le checkout local clairsemé ne constitue pas une preuve de build ou de navigateur ; les résultats complets et captures sont liés au SHA réellement testé dans la PR.

La garde globale R34 conserve son blocage préexistant sur `.agents/skills/3dviz-pro-max/SKILL.md`. Aucune empreinte attendue ni règle historique n’est assouplie pour rendre ce contrôle vert.
