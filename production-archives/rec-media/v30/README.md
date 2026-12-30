# Resident Evil Combat — personnages, costumes et décors V30

Base : `f88039ba694183bc371a6550839e128402fea681`, après la livraison V29. Lot du 14 décembre 2026 dans la même PR nº 31.

## Contenu livré

**Neuf nouveaux PNG indépendants, pour 15 806 934 octets** : trois personnages, trois costumes et trois décors. Onze générations ont produit onze sorties ; les premières versions de Parker et de la Prison sont écartées, leurs corrections sont retenues.

| Catégorie | Identité et édition | Portée du fichier |
| --- | --- | --- |
| Personnage | Kevin Ryman — Outbreak, PS2, 2003/2004 | Pose du rendu CG entier, gant ajusté, uniforme et inscription R.P.D. |
| Personnage | David King — Outbreak, PS2, 2003/2004 | Bras croisés, combinaison, pendentif et porte-outils à droite anatomique |
| Personnage | Mark Wilkins — Outbreak, PS2, 2003/2004 | Blouson de sécurité, col de fourrure, clés à gauche anatomique, SCUTUM et SECURITY |
| Costume | Chris Redfield — Sailor, Revelations HD, PC 2013 | Pose native debout, pipe, lunettes, gants blancs et pistolet abaissé |
| Costume | Keith Lumley — Ninja, Revelations HD, console/PC 2013 | Pose promotionnelle, katana levé, fourreau, corde et pantalon ample |
| Costume | Parker Luciani — uniforme FBC, Revelations HD, PC 2013 | Pose native, fusil à garnitures en bois, gilet et brassard ; cadrage corrigé |
| Décor | Revelations 2, épisode 3 — abattoir | Vue vers le broyeur, piliers, garde-corps, carcasses suspendues et bassin inférieur |
| Décor | RE0 HD Remaster, 2016 — incinérateur B9 | Caméra basse, four, flammes déjà présentes, rambarde et infestation visible |
| Décor | Resistance — Prison, présentation du 11 juin 2020 | Plateforme aux pneus et panneaux rouges ; aérosol visible rétabli |

Cinq sprites sont en RGBA **1024 × 1536**. Keith mesure réellement **1026 × 1533**. Les trois décors sont en RGB **1672 × 941**, proches de 16:9 sans avoir exactement ce ratio. Les dimensions effectives sont mesurées sur les PNG ; les intentions du prompt ne les remplacent pas. Les fichiers finaux sont copiés sans modification de leurs pixels ni suppression de leurs métadonnées.

## Accès dans le projet

**Centre DEV → Image et animation → Atelier personnages, costumes et décors — V30** ouvre l’[atelier partagé](../../../modules/rec-content-v27/index.html?lot=V30). Le sélecteur propose V27, V28, V29 et V30. L’ancienne URL sans paramètre reste V27.

Chaque image est présentée entière, avec son édition, ses sources et ses réserves. Les filtres, la recherche, les fonds clair/sombre/damier, le téléchargement du PNG original et la sélection partageable par URL utilisent l’interface existante. Les quatre profils sont fermés et possèdent des chemins distincts ; le budget partagé conserve une seule image décodée à la fois.

V30 apporte son registre et ses neuf PNG sous `modules/rec-content-v30/`. Le lecteur partagé, le sélecteur et le lien DEV sont étendus. `page.js` et `style.css` n’ont pas besoin de modification. Les deux recettes partagées V28 évoluent explicitement ; les médias, registres, archives, assembleurs, vérificateurs, workflows et preuves historiques V27–V29 conservent leurs octets publiés. La recette V27 demeure inchangée.

## Références et revue des personnages

Les rendus entiers de Kevin, David et Mark proviennent d’un guide communautaire du premier Outbreak. Des portraits natifs et des captures de ce jeu corroborent les identités et tenues. **La provenance amont exacte des PNG du guide n’est pas démontrée** : ils ne sont pas présentés comme des fichiers directement fournis par Capcom ou récupérés d’un disque presse E3.

La revue indépendante contrôle les poses, les côtés des accessoires, les chaussures et la composition alpha réelle sur fonds clair et sombre. Les grandes inscriptions **R.P.D.**, **SCUTUM** et **SECURITY** sont vérifiées. Les visages, cheveux, petites marques, gravures d’outils, dents des clés et textures sont reconstruits. Les marges sous les silhouettes au seuil alpha ≥128 sont de 37 pixels pour Kevin, 33 pour David et 19 pour Mark. Aucun rectangle opaque ni halo massif n’est observé dans les compositions inspectées.

Ces poses concernent le premier Outbreak. Les anciennes fiches File #2 et les réserves de récupération des archives V3/V4 restent ouvertes. Leur publication ne prouve ni une nouvelle identité de roster, ni une animation complète.

## Références et corrections des costumes

Chris Sailor et Keith Ninja sont des variantes officielles de Revelations HD. Chris suit uniquement la pose debout de la capture native du menu Raid Mode PC. Le rendu promotionnel où il pose un pied sur un Ooze sert à corroborer sa tenue ; cette pose différente n’est pas fusionnée avec le master. La barre du menu recouvre une partie de ses chevilles et chaussures, ce qui impose une reconstruction de ces petites surfaces. La pipe, les gants blancs, le pistolet et les deux chaussures sont présents. Les marges haut/bas sont de 12/10 pixels au seuil alpha ≥128.

Keith suit uniquement le rendu promotionnel Capcom entier de **301 × 450**. Le katana, le fourreau, les doigts, les cordes et les deux chaussures sont présents. Le bord droit du pantalon n’est pas coupé : la marge y est de 21 pixels au seuil alpha ≥128, contre 10 en bas, sans pixel alpha ≥16 sur les quatre bords. La résolution du master ne permet pas de certifier les tatouages, l’insigne ou les minuscules ornements de la sortie.

Parker suit la capture native de sa tenue FBC ; **« Vintage » est un alias communautaire**. Sa première sortie garde visuellement les chaussures complètes, mais n’offre aucune marge inférieure au seuil alpha ≥128 et seulement deux pixels au-dessus du canon. Elle est écartée pour ce cadrage insuffisant, sans allégation de semelle amputée. La correction générative conserve les grands repères de pose et d’équipement et fournit **131 pixels au-dessus du canon et 134 sous les chaussures**. Le visage, la peau, le badge, les plis et les matières varient légèrement : ce n’est pas un simple ajout de toile aux pixels identiques. Le PNG corrigé est ensuite copié sans retouche supplémentaire.

## Références et correction des décors

Chaque scène conserve une seule caméra maîtresse. Les autres vues servent à identifier le lieu ou ses matériaux, sans fusion de perspectives. Les personnages et leurs équipements sont retirés ; les surfaces qu’ils masquaient sont reconstruites. La profondeur, les marches, les garde-corps et l’encombrement natifs restent présents.

Dans l’abattoir, Moira et le HUD sont retirés. Le broyeur, les deux carcasses suspendues, les piliers et le bassin inférieur sont conservés ; la pièce ne devient pas un couloir de duel. Ironhead est documenté dans le bâtiment, mais aucune apparition précise n’est établie par cette vue. Les textures de briques, de rouille et de reflets ainsi que les détails du broyeur sont redessinés.

Dans l’incinérateur, Rebecca et son équipement sont retirés. La rambarde, le four, les flammes déjà présentes et l’infestation de sangsues au premier plan restent visibles. Cela ne transforme pas les sangsues en accessoires inertes et ne constitue pas une implémentation d’ennemi animé. Les panneaux, le sol et les amas masqués sont reconstruits ; la corrosion et d’autres détails visibles sont également redessinés.

La première Prison omet un petit **aérosol jaune/orangé posé sur un pneu**, entièrement visible dans la source et indépendant des survivantes. Cette sortie est écartée. La correction le rétablit à droite, avec appui et ombre cohérents, sans réintroduire les personnages. Le sol, le bois, les panneaux, la rouille, les barbelés et les pneus sont aussi redessinés : la correction ne concerne pas seulement les pixels de l’objet. La capture est antérieure à la sortie de la mise à jour ; plateforme, build final et preset de la zone variable restent non établis.

Les trois scènes et leurs limites sont détaillées dans [STAGES_V30.md](../../../docs/STAGES_V30.md).

## Portée et manquants conservés

Ces neuf fichiers sont des **images statiques guidées par source**. Ils ne constituent pas une certification artistique 1:1, des frames originales extraites, des animations natives, des movesets complets ou une admission au combat. Les décors ne prouvent ni collision, ni parallaxe, ni plan horizontal continu de duel. Les détails reconstruits ne sont pas présentés comme des pixels retrouvés.

January V28 reste exclue pour ses écarts de tatouage et de typographie. Samuel conserve son `ARCHIVE_RECOVERY_HOLD` pour les douze frames V4 orientées vers la droite. Les refus historiques de génération ne sont pas relancés sous un autre libellé. Chris Sailor est l’incarnation Revelations HD qualifiée ici, distincte des anciennes tentatives RE5.

Jake Edonia conserve sa réserve sur le badge commercial ; Leon RE6 EX1 reste sans silhouette native entière qualifiée. Les quatre fallbacks de scène V26 restent ouverts : Proto-Tyrant, Mimicry Marcus, Splasher et Ironhead. L’absence absolue d’un visuel dans les archives compressées V3/V4 non résolues n’est pas certifiée. Les réserves propres aux lots antérieurs restent dans leurs manifestes inchangés.

## Traçabilité

- [Manifeste complet et manquants](ASSET_MANIFEST_V30.json) et [registre de l’atelier](../../../modules/rec-content-v30/manifest.json).
- [Prompts exacts, sorties et sélection](GENERATIONS.json) : onze sorties, neuf retenues, deux écartées. Les originaux des tentatives restent conservés ; `selected` détermine la livraison.
- Recherches [personnages](research/CHARACTERS.json), [costumes](research/COSTUMES.json) et [décors](research/STAGES.json).
- Revues indépendantes [personnages](reports/INDEPENDENT_CHARACTERS.json), [costumes](reports/INDEPENDENT_COSTUMES.json) et [décors](reports/INDEPENDENT_STAGES.json).

Les références originales et les compositions de contrôle ne sont pas redistribuées ici. Les chemins locaux mentionnés dans les rapports décrivent les aides réellement inspectées ; ce ne sont ni des dépendances runtime ni des captures Chromium. Les recherches sont des instantanés chronologiques. Le journal de génération et le manifeste de livraison déterminent la sélection finale.

## Vérification reproductible

```sh
python3 scripts/assemble-v27.py --check
python3 scripts/assemble-v28.py --check
python3 scripts/assemble-v29.py --check
python3 scripts/assemble-v30.py --check
node --test tests/rec-content-v27.test.mjs tests/rec-content-v28.test.mjs
node scripts/verify-v30-content.mjs --report=qa-v30/content-source.json
npm run build
node scripts/verify-v27-content.mjs --dist=dist --report=qa-v27/v30-regression/content-build.json
node scripts/verify-v28-content.mjs --dist=dist --report=qa-v28/v30-regression/content-build.json
node scripts/verify-v29-content.mjs --dist=dist --report=qa-v29/v30-regression/content-build.json
node scripts/verify-v30-content.mjs --dist=dist --report=qa-v30/content-build.json
node tests/browser-v27-integration.mjs --root=dist --report=qa-v27/v30-regression/browser.json
node tests/browser-v28-integration.mjs --root=dist --report=qa-v28/v30-regression/browser.json
node tests/browser-v28-integration.mjs --release=V29 --root=dist --report=qa-v29/v30-regression/browser.json
node tests/browser-v28-integration.mjs --release=V30 --root=dist --report=qa-v30/browser.json
```

Le workflow dédié `.github/workflows/content-v30.yml` doit effectuer le build complet, comparer les quatre lots octet pour octet et exécuter Chromium sur V27, V28, V29 et V30. Ses résultats et captures sont liés au SHA réellement testé dans la PR. Le checkout local clairsemé ne constitue pas une preuve de build ou de navigateur.

La recette V27 demeure inchangée. Les recettes partagées V28 acceptent explicitement V29 et V30 en conservant V28 par défaut et V99 comme lot inconnu. Elles conservent les assertions d’intégrité, de refus de profils étrangers, de budget d’image, de réponses tardives et de restauration BFCache. Les nouvelles régressions sont rangées séparément des preuves historiques.

La garde globale R34 conserve son blocage préexistant sur `.agents/skills/3dviz-pro-max/SKILL.md`. Aucune empreinte attendue ni règle historique n’est assouplie pour rendre ce contrôle vert.
