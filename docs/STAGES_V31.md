# Décors V31 — trois cadres natifs distincts et limites de fidélité

## Base et périmètre

Recherche du 14 décembre 2026 à partir de
`f5eef3f032c5538277d1697c616ede0d7be0fc1d`, après V30.
Les trois cadres retenus sont le palier de la chaise électrique
d'Abandoned Park, le mur de l'entrée du Wossek et le toit de l'Ecliptic
Express sous la pluie. Chaque génération initiale utilise une seule
image maîtresse complète. Les caméras complémentaires servent à identifier
le lieu ou la phase ; elles ne sont pas fusionnées avec le master.

Cette documentation sépare la capture native ou promotionnelle, la plaque
générée à partir de cette capture et l'admission d'une arène dans le moteur.
Une composition reconnaissable ne certifie ni des pixels identiques, ni
des proportions exactes de chaque objet, ni une géométrie jouable.

Les guides `create-game-assets`, `camera-systems` et `level-design`, déjà
lus à la révision amont
`19d93f97c9c1ea0f8b306e77aa81e0d3e352d3e9`, sont réutilisés pour documenter
la caméra, les occultations, la lumière et les surfaces effectivement
visibles. Aucun moteur, contrat historique ou test de jeu n'est modifié
par cette recherche et cette revue.

## Inventaire et doublons

Le contrôle examine **56 entrées de neuf inventaires**, essais compris,
et les **52 identifiants** de [data/arenas.json](../data/arenas.json).

| Inventaire | Entrées de décors |
| --- | ---: |
| [Décors V21](../production-archives/rec-media/v21/reports/stages.json) | 13 |
| [Complément V21](../production-archives/rec-media/v21/reports/stages_b.json) | 5 |
| [Décors V22](../production-archives/rec-media/v22/reports/stages.json) | 20 |
| [Lieux supplémentaires V22](../production-archives/rec-media/v22/reports/stages_extra.json) | 5 |
| [Décors V24](../production-archives/rec-media/v24/stages/manifest.json) | 3 |
| [Manifeste V27](../modules/rec-content-v27/manifest.json) | 2 |
| [Manifeste V28](../modules/rec-content-v28/manifest.json) | 2 |
| [Manifeste V29](../modules/rec-content-v29/manifest.json) | 3 |
| [Manifeste V30](../modules/rec-content-v30/manifest.json) | 3 |

Les **dix plaques V27–V30** sont exclues de la sélection. Les quatre lots
antérieurs conservent leurs **8 + 6 + 9 + 9 = 32 assets**. Plusieurs rasters
V21/V22/V24 sont absents du checkout clairsemé : leur identité est contrôlée
dans les rapports publiés, sans prétendre avoir rouvert leurs pixels lors
de cette passe. Les archives initiales V3/V4 non résolues empêchent toujours
de certifier une absence absolue dans toutes les productions historiques.

| Proposition V31 | Distinction établie |
| --- | --- |
| Abandoned Park — palier de la chaise électrique | Autre espace que l'atelier V29 : statue monumentale, escalier, estrade, chaise et fenêtre ogivale remplacent la composition d'établis et de mannequins suspendus de l'atelier. Le fichier avait été collecté en recherche V29, mais n'avait jamais servi à une plaque livrée. |
| Wossek — mur de l'entrée depuis la salle du bar | Aucun Wossek dans les neuf inventaires. Les décors REV2 existants concernent les cellules, la carrière et l'usine alimentaire/abattoir. |
| Ecliptic Express — toit sous la pluie | Extérieur distinct de la voiture de voyageurs V22 et de la voiture-restaurant 2F V28. Aucun toit de train dans les inventaires examinés. |

## 1. Resistance — palier de la chaise électrique

### Provenance, édition et caméra

Le [dossier du 12 février 2020 repris par Gematsu](https://www.gematsu.com/2020/02/resident-evil-resistance-adds-abandoned-park-and-casino-maps-alex-wesker-and-ozwell-e-spencer-masterminds)
attribue les visuels à Capcom et présente les cartes Abandoned Park et
Casino de **Resident Evil Resistance**. Le
[master nº003](https://www.gematsu.com/wp-content/uploads/2020/02/zp-264614_Resident-Evil-Resistance_2020_02-12-20_003.jpg)
est un JPEG RGB complet de **1 920 × 1 080**, publié avant la sortie
commerciale. La plateforme et le build exacts ne sont pas établis.

L'[annonce officielle Capcom France](https://www.capcomfrance.fr/masterminds/)
corrobore la carte et son thème horrifique. Elle illustre une autre pièce,
l'atelier déjà livré en V29 ; elle ne révèle pas les surfaces cachées de
ce palier. Le libellé « palier de la chaise électrique » décrit la vue,
sans prétendre être un nom canonique de salle ou identifier une Area.

La caméra est oblique et surélevée. Elle sépare un escalier descendant au
centre, un passage proche et une estrade d'exposition à droite. Aucun
acteur actif ni HUD n'est visible : **aucune suppression n'est nécessaire**.

### Repères à conserver

| Zone | Contenu visible et contrainte |
| --- | --- |
| Gauche | Statue égyptienne noire et dorée, sceptre vertical, socle, colonnes et coffret technique Umbrella au pied. Conserver l'écran turquoise, ses touches et la coupe du coffret au bas du cadre. |
| Centre | Porte ouverte en contrebas, encadrement ouvragé, escalier et murets. Garder les ruptures de niveau et les surfaces masquées. |
| Estrade droite | Chaise électrique, consoles, bobine et électrodes, fenêtre ogivale fissurée. Le petit panneau porte les deux lignes « Please don't » et « touch! ». |
| Haut | Bannière HORROR NIGHTS / SCREAM PARK, lustre à bougies central, grand lustre rouillé en avant-plan droit coupé par le haut et le bord droit. Ne pas compléter ces objets hors champ. |
| Sol et bas droit | Tapis rouge, papiers, petits déchets colorés, traces rouges, empreintes, barils/petits récipients et formes enveloppées et ficelées sur supports. Ces accessoires inertes restent en place. |

Les tons froids du vitrail, les bougies et les rehauts sur la statue
coexistent avec de grandes zones sombres. Il ne faut ni éclairer
uniformément la pièce, ni retirer les ballots, ni combler l'escalier pour
former un sol de duel. Les détails derrière la statue, les murets, le
lustre et les ballots restent inconnus.

## 2. Revelations 2 — intérieur du Wossek

### Lieu, phase et source native

Le [guide GamesRadar, page 10](https://www.gamesradar.com/resident-evil-revelations-2-collectibles-guide/10/)
situe cette séquence au début de l'**épisode 2, Contemplation / Regard**,
parcours Claire et Moira. Le
[master intérieur](https://cdn.mos.cms.futurecdn.net/427ec517c04c6978ded242153182a5cc.jpg)
est un JPEG RGB complet de **1 280 × 720**. La plateforme de capture n'est
pas précisée.

Une [vue extérieure immédiatement suivante](https://cdn.mos.cms.futurecdn.net/c3bb0afd0dafb784a9564ce0017f7f0e.jpg),
également 1 280 × 720, montre l'enseigne Wossek et l'entrée ouverte.
Elle corrobore le bâtiment et la phase. Sa caméra ne sert ni à reconstruire
les surfaces derrière Moira, ni à transposer son dessin Kafka extérieur
dans le bar.

Le [parcours du Vossek](https://www.jeuxvideo.com/wikis-soluce-astuces/420011/le-vossek.htm)
distingue le début dans le bar, la recherche de batterie/carburant et
le siège ultérieur. La plaque conserve la phase du master, sans ajouter
les brèches, ennemis, barricades, flammes ou la mutation de Pedro des
événements ultérieurs. Le cadre ne prouve aucun point d'apparition de boss.

### Géométrie, petits objets et occultations

| Zone | Contenu visible et contrainte |
| --- | --- |
| Partie supérieure | Charpente sombre, poutres horizontales et diagonales, pan de bois supérieur et deux ampoules suspendues. L'ampoule droite éclaire davantage que celle de gauche. |
| Mur central | Revêtement usé, trophée à grands bois pâles, doubles portes ouvertes et bâtiment extérieur cadré par l'ouverture. Garder ces proportions et cette profondeur. |
| Côtés | Deux fenêtres sombres avec barreaux à dessin rayonnant, encadrements et appuis usés. |
| Bas du cadre | Tables, chaises et sol de planches ; ne pas déplacer les meubles pour ouvrir une voie de combat. |
| Droite | Petit élément noir près de l'appui de fenêtre et appareil à bande verte partiellement coupé par le bord. Leur fonction précise n'est pas certifiée ; leur forme visible et leur présence doivent rester. |

Moira masque une partie du mur, de l'encadrement, du mobilier et du sol.
La minimap en haut à droite et les indicateurs en bas à droite masquent
d'autres détails. Leur retrait reconstruit ces régions ; les continuités
plausibles ne deviennent pas des pixels attestés. L'extinction de la lampe
portée réinterprète aussi les valeurs lumineuses au seuil. Les ampoules
fixes doivent rester, ainsi que l'extérieur visible entre les portes.

Le master intérieur seul est fourni à la génération. La façade reste une
référence documentaire et ne fournit pas un deuxième plan à fusionner.

## 3. RE0 HD — toit de l'Ecliptic Express

### Source officielle de présentation

L'[annonce du 8 juin 2015 reprise par Gematsu](https://www.gematsu.com/2015/06/resident-evil-0-remaster-debut-trailer-screenshots)
identifie explicitement les captures publiées par Capcom pour le remaster
HD de Resident Evil 0. La
[galerie datée](https://www.gematsu.com/gallery/resident-evil-0/june-8-2015)
fournit le [master nº008](https://www.gematsu.com/wp-content/uploads/2015/06/zp-2820_Resident-Evil-0_2015_06-08-15_008.jpg),
JPEG RGB complet de **1 920 × 1 080**. L'édition HD est établie ; l'image
précède la commercialisation de 2016, sans certifier une plateforme ou un
build final. Elle n'est pas mélangée avec un fond GameCube.

La vue part d'une extrémité du toit vers le reste du train, qui fuit à
gauche. Rebecca et Billy sont agenouillés dos à la caméra. Le train, la
forêt sombre et les longues traînées de pluie fixent cette composition
extérieure. Le numéro précis de voiture, la progression électrique et
l'instant exact d'une animation ne sont pas certifiés par la publication.

### Géométrie et lumière

| Zone | Contenu visible et contrainte |
| --- | --- |
| Toit | Volume bombé noir, humide et granuleux, longue surélévation à petites baies vitrées latérales, panneaux, bandes et corniches. Conserver la courbure et les reflets. |
| Tubes et arceaux | Plusieurs profils courbes longent ou traversent les bords de la surélévation. Ne pas les effacer avec les silhouettes des personnages. |
| Premier plan droit | Échelle métallique à deux montants coupée en bas, morceau de garde-corps et de plateforme à l'extrême droite. Garder les coupes et les occultations exactes. |
| Gauche | Flanc rouge/brun, rangée de fenêtres, reliefs et silhouettes du train dans la profondeur. Ne pas inventer le sol ou la voie ferrée hors champ. |
| Fond | Forêt presque noire, voile gris à gauche et pluie oblique. Aucun éclair lumineux visible dans ce cliché ; ne pas en ajouter. |

Seuls Rebecca, Billy et leur équipement sont à retirer. Aucun HUD n'est
visible. Ils masquent du toit, de sa corniche et de la forêt : les pixels
révélés dans ces zones seront reconstruits. Les contours lointains se
fondent dans l'obscurité ; cette limite ne justifie pas une forêt plus
nette, un horizon ouvert ou de nouveaux bâtiments.

Le toit reste bombé, étroit et en perspective, avec des structures
saillantes. La plaque ne doit pas l'aplanir, l'élargir ou retirer les
obstacles pour fabriquer une ligne de pieds commune à deux combattants.

## Empreintes des références retenues

Les quatre fichiers ci-dessous ont été décodés, mesurés et inspectés
visuellement dans leur cadre complet. Les vignettes de découverte et la
cinématique d'introduction du Wossek écartée ne sont pas des entrées de
génération.

| Fichier | Dimensions | Octets | SHA-256 |
| --- | --- | ---: | --- |
| `resistance_abandoned_park_electric_chair_gematsu.jpg` | 1920 × 1080 | 387 906 | `d66ef09b5a263210300b0cc5839e14c60b60a9f66ee075bfd1e18d909311b5d6` |
| `rev2_wossek_bar_gr.jpg` | 1280 × 720 | 216 260 | `d00850d042ca87d048b36a603b7e9d114ce0fa5e7cbd74ade7f53c0adfec8560` |
| `rev2_wossek_exterior_gr.jpg` | 1280 × 720 | 240 928 | `e793afd867e1151e8acaf1df765c5f120fecbab1b2d693f00df1b171e8956a06` |
| `re0hd_ecliptic_express_roof_gematsu.jpg` | 1920 × 1080 | 101 541 | `3f2fc714896289aca35499635bd777ff054fc05709ccc15147043cbdaac45e1d` |

## Présentation et raccords encore ouverts

Le [lecteur partagé](../modules/rec-content-v27/reader.js) présente l'image
entière par une seule échelle positive de type `contain`, sans miroir.
Les marges nécessaires restent acceptables. Le rectangle réellement
mesuré du PNG prime sur un ratio supposé à partir de la demande au
générateur.

Le [renderer de combat](../src/re-renderer.js) utilise un cadrage de type
`cover`, du débord et un mouvement lié à la caméra. Aucun de ces trois
masters ne prouve à lui seul une ligne d'appui commune, des collisions,
des masques de premier plan ou une parallaxe. Les paliers d'Abandoned Park,
le mobilier du Wossek et la courbure du toit restent des limites concrètes.

Aucun stage n'est admis dans `RE_DATA.stages` par ce travail. Les quatre
raccords V26 restent ouverts : `re0-proto-tyrant`, `re0-mimicry-marcus`,
`rerev2-splasher` et `rerev2-ironhead`. Les sources insuffisantes de la
seconde salle du Proto-Tyrant et du couloir B6 de Mimicry Marcus restent
documentées dans [STAGES_V30](STAGES_V30.md), sans nouvelle qualification
ou fermeture de fallback.

## Revue des trois sorties retenues et de la version écartée

Quatre sorties ont été inspectées : les trois générations initiales, puis
la correction d'Abandoned Park. Le Wossek, le toit de l'Ecliptic Express et
la version corrigée d'Abandoned Park sont recevables comme plaques de
présentation guidées, avec les réserves ci-dessous. La première sortie
d'Abandoned Park reste **écartée pour typographie incorrecte d'un panneau
visible** et conservée pour traçabilité.

Les quatre PNG examinés sont RGB opaques de **1672 × 941**. Ce ratio est
proche du 16:9 des masters, sans lui être mathématiquement égal. Les trois
fichiers retenus dans le module ont été redécodés et comparés octet pour
octet à leurs originaux : ils sont identiques. Ce sont des fichiers
ordinaires liés physiquement aux originaux, sans lien symbolique.
Leur total est de **6 729 566 octets** ; l'essai écarté n'y entre pas.

### Abandoned Park — première sortie écartée

Original : `exec-fe146deb-fc79-4db8-96b8-6c64289cebce.png`,
**2 795 770 octets**.

SHA-256 :
`be332cf862a8e81d4c441b201f4deac7a85239ea5a1e6bd23e0d74eabb8df966`.

La composition conserve la statue et son sceptre, la porte et l'escalier,
la chaise, les consoles et la bobine, les lustres dont celui coupé à
droite, le coffret Umbrella, les barils et les ballots inertes. La bannière
HORROR NIGHTS / SCREAM PARK reste lisible. Aucun grand objet manifestement
omis n'est observé.

Le petit panneau devant la bobine est présent, mais ses lettres sont
déformées : il ne restitue pas fidèlement les deux lignes du master.
Ce défaut visible motive l'exclusion de cette première version. Elle est
conservée pour traçabilité et remplacée par la version corrigée dans le
module. La correction utilise la première plaque et le même master natif,
sans ajouter de seconde caméra.

Le rendu redessine aussi des zones déjà entièrement visibles : reliefs
de la statue, motifs du tapis, fissures du vitrail, papiers, petits débris,
textures et rehauts. Aucun acteur ni HUD ne masquait ces régions dans la
source. La correction d'un texte ne rend pas ces autres détails
identiques aux pixels natifs.

### Abandoned Park — correction recevable avec réserves

Fichier retenu :
[resistance_abandoned_park_electric_chair_v31.png](../modules/rec-content-v31/assets/resistance_abandoned_park_electric_chair_v31.png).

Original corrigé : `exec-48e5dd72-f74b-401b-80dd-f05247551370.png`,
**2 573 683 octets**.

SHA-256 :
`616d9b657ed5d74ad3986b1e9db63904b384ff58659a517e49e1dac252962400`.

Le panneau a été comparé en agrandissements séparés du master, de
l'initiale et de la correction. Les deux lignes sont maintenant lisibles :
« Please don't » et « touch! ». La statue, l'escalier, l'estrade, la chaise,
les consoles, la bobine, les lustres, le coffret, les barils et les ballots
restent présents dans le cadre entier, également relu après correction.

Le cartouche est devenu presque entièrement rouge brun, alors que le
master conserve des marges claires au-dessus et dessous de sa bande rouge.
Le contenu textuel est rétabli, mais sa mise en page, ses marges et sa
matière ne sont pas identiques. Cette différence reste explicitement
ouverte ; la correction n'est pas déclarée conforme 1:1.

La seconde génération redessine aussi des détails hors du panneau :
matériaux, usure, reflets, papiers et motifs. Une comparaison RGB en lecture
seule entre les deux PNG confirme **1 557 390 pixels différents hors de la
zone du panneau examinée**. Ce nombre démontre seulement que les pixels
extérieurs ne sont pas immuables ; il ne mesure pas la fidélité artistique
au master. Aucun fichier de production n'est modifié par ce contrôle.

### Wossek — sortie recevable avec réserves

Fichier retenu :
[rev2_wossek_entrance_interior_v31.png](../modules/rec-content-v31/assets/rev2_wossek_entrance_interior_v31.png).

Original : `exec-0929b388-1df4-4db3-9f05-d8aa594d75ba.png`,
**2 296 382 octets**.

SHA-256 :
`24d5cdbdbb337cb7bd98df12a8ff3c15951202acd9a444ec1be48b3046a900af`.

La porte ouverte, les deux fenêtres, le trophée, la charpente et les
ampoules conservent leur place générale. Le petit élément noir à droite
et l'appareil à bande verte sont présents ; ce dernier reste coupé par
le bord. Moira, son équipement et le HUD sont retirés. Aucune phase de
siège, aucun Pedro ni nouvel incendie n'est ajouté.

Mur, lambris, encadrement gauche, sol et mobilier derrière Moira sont
reconstruits. Les sièges maintenant visibles ne sont pas tous vérifiables
dans la source. Il en va de même du plafond sous la minimap et des détails
sous les jauges. L'extinction du faisceau portable réinterprète les valeurs
du seuil et de l'extérieur, tout en conservant les deux ampoules fixes.

Même dans les zones non masquées, motifs du revêtement, veines du bois,
toiture extérieure, contours fins des bois du trophée, petit élément noir
et détails de l'appareil à bande verte sont redessinés. Les halos et les
contrastes varient. La conservation des objets ne certifie pas leurs
dimensions ou leurs inscriptions au pixel.

### Toit de l'Ecliptic Express — sortie recevable avec réserves

Fichier retenu :
[re0hd_ecliptic_express_roof_v31.png](../modules/rec-content-v31/assets/re0hd_ecliptic_express_roof_v31.png).

Original : `exec-a8ace93e-2f03-4e83-bc06-54b8dc41ce62.png`,
**1 859 501 octets**.

SHA-256 :
`b3a1ce9041decfa42d7f3653f6245dc9441e540996715c8a72a5fcb446eed530`.

La vue oblique, le train fuyant vers la gauche, le toit bombé, la
surélévation à petites baies, les arceaux, le flanc rouge/brun, l'échelle
et les éléments coupés à droite restent présents. La forêt sombre, le
voile gris à gauche et la pluie conservent leur distribution générale.
Rebecca et Billy ont été retirés. Aucun nouveau feu, neige, éclair
lumineux, combattant ou passage artificiellement dégagé n'est observé.

Les parties de forêt, du toit et de sa corniche derrière les silhouettes
sont reconstruites ; leurs contours exacts restent inconnus. Les ombres
et reflets locaux liés aux personnages sont également réinterprétés.
Aucune autre caméra n'est utilisée pour révéler ces surfaces.

Le relief humide et granuleux, les panneaux, les coutures et les petites
fixations sont redessinés aussi dans les régions déjà visibles. Les
luisances sont souvent plus nettes et contrastées. Les traînées
individuelles de pluie et les silhouettes floues des arbres diffèrent,
et l'avant du toit devient localement plus lisible. Ce fond reste statique,
sans simulation de pluie ou de mouvement du train. La fidélité
photométrique et le relief exact ne sont pas certifiés.

Le rapport cumulatif `INDEPENDENT_STAGES.json` trace les quatre inspections,
les trois plaques retenues, l'initiale écartée, les agrandissements du
panneau et les comparaisons des fichiers définitifs. Les propositions
restent `engineAdmitted: false`, `canMirror: false` et non certifiées 1:1.
Aucun PNG de production n'est modifié par cette revue, qui n'exécute pas
de recette de navigateur ou de gameplay.
