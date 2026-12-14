# Décors V30 — scènes distinctes et limites des références

## Base et périmètre

Recherche du 14 décembre 2026 à partir de
`f88039ba694183bc371a6550839e128402fea681`, après la livraison V29.
Trois propositions ont été qualifiées : l'abattoir de Revelations 2 vu
depuis la passerelle du broyeur, l'incinérateur B9 de RE0 HD vu derrière
son garde-corps, et une plateforme aux pneus de la carte Prison de
Resistance.

Les caméras restent celles des images maîtresses. Les références ne servent
pas à élargir une pièce, déplacer ses obstacles ou fabriquer un plan de
duel. Cette qualification distingue une image native ou promotionnelle,
une reconstruction guidée par cette image et l'admission d'une arène dans
le moteur. Elle ne certifie pas la fidélité artistique 1:1.

Les guides `create-game-assets`, `camera-systems` et `level-design`, déjà
lus à la révision amont
`19d93f97c9c1ea0f8b306e77aa81e0d3e352d3e9`, sont réutilisés pour séparer
caméra, occultations, surface visible et géométrie de jeu.

## Inventaire et doublons

Le contrôle porte sur **53 entrées de huit inventaires**, essais compris,
et les **52 identifiants** de [data/arenas.json](../data/arenas.json).

| Inventaire | Entrées examinées |
| --- | ---: |
| [Décors V21](../production-archives/rec-media/v21/reports/stages.json) | 13 |
| [Complément V21](../production-archives/rec-media/v21/reports/stages_b.json) | 5 |
| [Décors V22](../production-archives/rec-media/v22/reports/stages.json) | 20 |
| [Lieux supplémentaires V22](../production-archives/rec-media/v22/reports/stages_extra.json) | 5 |
| [Décors V24](../production-archives/rec-media/v24/stages/manifest.json) | 3 |
| [Décors du manifeste V27](../modules/rec-content-v27/manifest.json) | 2 |
| [Décors du manifeste V28](../modules/rec-content-v28/manifest.json) | 2 |
| [Décors du manifeste V29](../modules/rec-content-v29/manifest.json) | 3 |

Les sept plaques V27–V29 sont exclues de la sélection. Elles restent
documentées dans [STAGES_V27](STAGES_V27.md), [STAGES_V28](STAGES_V28.md)
et [STAGES_V29](STAGES_V29.md). Plusieurs rasters V21/V22/V24 sont absents
du checkout clairsemé : leurs identités sont contrôlées dans les manifestes
publiés, sans prétendre avoir rouvert leurs pixels pendant cette passe.
Les archives V3/V4 non résolues empêchent toujours de certifier une absence
absolue dans toutes les productions historiques.

| Proposition V30 | Distinction établie |
| --- | --- |
| REV2 — abattoir, broyeur et bassin | Autre intérieur que la coursive de cellules V22, la façade d'entrepôt de la carrière V27 et le couloir de la porte bleue V28. La capture avait été examinée en recherche V28, mais aucun décor livré ne l'utilise. |
| RE0 HD — incinérateur B9, foyer et garde-corps | Autre pièce que les voitures du train V22/V28, la baie d'ascenseur de l'usine V27 et l'autel de l'église V29. L'incinérateur de Kijuju V21 appartient à RE5 et ne représente pas ce lieu. Le master Steam avait été téléchargé en recherche V28, sans production associée. |
| Resistance — Prison, plateforme aux pneus | Carte et composition distinctes du Casino et de l'atelier d'Abandoned Park V29. Les cellules de Revelations 2 V22 ne constituent pas une représentation de cette carte Resistance. |

## 1. Revelations 2 — abattoir, broyeur et bassin

### Édition, lieu et caméra

Le [guide GamesRadar, page 23](https://www.gamesradar.com/resident-evil-revelations-2-collectibles-guide/23/)
situe cette vue dans l'**épisode 3, Judgment / Le verdict**, parcours
Claire et Moira, à l'entrée de l'abattoir. La plateforme de capture n'est
pas précisée. Le
[master natif](https://cdn.mos.cms.futurecdn.net/bfede51089d3228075c301c3d4dabc55.jpg)
est un JPEG RGB complet de **1 280 × 720**.

Une [vue latérale de la même salle](https://cdn.mos.cms.futurecdn.net/7a9b1d7467f5b1681798f8a6cf8639d3.jpg),
également 1 280 × 720, corrobore le bassin, les garde-corps, les matériaux
et les éléments suspendus. Elle n'est pas fusionnée avec la caméra
maîtresse et ne révèle pas toutes les surfaces cachées derrière Moira.

La [fiche Ironhead](https://www.evilresource.com/resident-evil-revelations-2/enemies/ironhead)
atteste la présence de cette créature dans le bâtiment de l'abattoir au
cours de l'épisode 3. Aucun Ironhead n'est visible sur le master. La
pertinence du bâtiment pour cette rencontre ne certifie donc ni un point
d'apparition précis, ni l'instant d'un combat dans ce cadre.

### Géométrie et lumière

| Repère | Contrainte de conservation |
| --- | --- |
| Deux grands piliers de briques blanches sales | Garder leur position, leur largeur et les occultations aux bords de la salle. |
| Passerelle et garde-corps noir au premier plan | Conserver la séparation entre le sol proche et le bassin inférieur. |
| Broyeur central, rails et morceaux de carcasses suspendus | Conserver les volumes, positions et hauteurs ; ce sont les équipements et matières visibles du lieu. |
| Ossature métallique à droite et panneaux du fond | Garder la perspective et les parties cachées par la machinerie. |
| Poutres, conduites et plafond bas | Maintenir leurs silhouettes et leur profondeur. |
| Lumière rouge orangée en hauteur, éclairage blanc local | Conserver cette distribution et les zones sombres ; ne pas ajouter un éclairage uniforme de scène. |

Moira, son équipement et sa lampe masquent une partie de la zone proche,
du garde-corps et de la salle derrière elle. La minimap recouvre le pilier
en haut à droite ; les jauges recouvrent le bas droit. Le retrait de ces
éléments exige une reconstruction limitée des surfaces occultées.

Les carcasses, le broyeur, le bassin, les traces et les barrières restent
en place. Il ne faut ni remplir le bassin ni retirer les équipements pour
obtenir une ligne de combat. Cette salle ne reprend pas l'incendie de la
séquence ultérieure de fuite dans l'usine.

### Portée de la plaque

La passerelle, la barrière et le niveau inférieur empêchent de déduire une
surface horizontale continue à partir de l'image seule. La caméra peut
être conservée pour la présentation, mais elle ne prouve pas les appuis de
deux combattants, les collisions ou les masques de premier plan.

La génération proposée utilise **le master seul**. La vue latérale sert à
la revue documentaire, sans déplacer ses objets dans le master.

## 2. RE0 HD — incinérateur B9, foyer et garde-corps

### Source officielle et identification

La [galerie officielle Steam de Resident Evil 0](https://store.steampowered.com/app/339340/Resident_Evil_0/)
fournit le
[master du foyer](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/339340/ss_6acfba70b11e17510275814e54b15053caf08984.1920x1080.jpg?t=1768953920),
JPEG RGB complet de **1 920 × 1 080**, pour le **HD Remaster 2016**.
La plateforme de réalisation de cette image promotionnelle n'est pas
indiquée. Le cadre ne doit pas être mélangé avec les fonds GameCube ou
avec un autre épisode.

La [fiche Incinerator — Treatment Plant B9](https://www.evilresource.com/resident-evil-zero/maps/treatment-plant/treatment-plant-b9/incinerator)
identifie la pièce et la première forme de Queen Leech qui y apparaît.
Le [parcours Faxagate](https://www.faxagate.com/en/gaming/resident-evil-0-walkthrough-5-treatment-plant)
montre une [capture du combat dans la même salle](https://www.faxagate.com/resources/-/gaming/resident-evil-0-walkthrough/5-treatment-plant/42.webp),
WEBP RGB 1 280 × 720. Le foyer, les panneaux rouillés et l'infestation
correspondent. L'édition et la plateforme de ce second fichier ne sont pas
déclarées par le guide : il sert à l'identification du lieu et aux
matériaux, sans remplacer le master HD.

La caméra complémentaire est plus haute et orientée différemment. Elle
contient Billy, Rebecca et le boss. Elle ne prouve pas les pixels cachés
derrière Rebecca dans le master officiel. La vue du couloir grillagé
précédant le combat a également été examinée, mais reste hors de la
géométrie de l'incinérateur.

### Géométrie, infestation et lumière

| Repère | Contrainte de conservation |
| --- | --- |
| Grande masse du four et fenêtre carrée incandescente | Garder le volume, la position et la lumière existante. |
| Garde-corps rouillé qui traverse le premier plan | Conserver ses montants, ses raccords et son occultation de la scène. |
| Conduites, gros tube et éléments ajourés à gauche | Garder les silhouettes, les reflets chauds et les flammes déjà visibles. |
| Passerelle technique haute et structure arrière | Ne pas abaisser la caméra ou supprimer cette profondeur. |
| Panneaux rouillés à renforts diagonaux à droite | Conserver leur inclinaison, leurs joints et leurs parties masquées. |
| Sol visible derrière la barrière et amas de sangsues au bas du cadre | Conserver l'état d'infestation de cette image, sans inventer le sol caché. |

L'infestation appartient à l'état visible choisi. La conserver dans une
plaque statique ne revient pas à déclarer les sangsues inertes, ni à
implémenter leur animation ou une nouvelle rencontre. Les déplacer ou les
effacer découvrirait des surfaces qui ne sont pas documentées par cette
caméra.

Rebecca et son équipement sont les seuls éléments à retirer du master ;
aucun HUD n'est visible. Sa silhouette masque des panneaux à droite et
une portion du sol derrière la barrière. Ces régions restent des
reconstructions, même si leurs grandes continuités semblent plausibles.

Le four éclaire fortement la gauche ; la structure haute et la droite
restent sombres. Les flammes déjà présentes ne justifient pas de nouveaux
foyers, une explosion ou un panache ajouté. Aucun boss n'est visible dans
le master : le moment exact de cinématique ou de combat n'est pas certifié.

### Portée de la plaque

La caméra basse et le garde-corps empêchent une lecture complète des appuis.
Les surfaces cachées par la barrière et l'infestation ne deviennent pas
un plan de duel. Cette vue n'ajoute pas Queen Leech, Proto-Tyrant ou Mimicry
Marcus et ne résout aucun raccord de scène des Opérations V26.

Le master officiel est le seul fichier recommandé comme entrée de
génération. La caméra de combat complémentaire n'est pas utilisée pour
recomposer le champ.

## 3. Resistance — Prison, plateforme aux pneus

### Publication, édition et portée cartographique

Le [dossier du 11 juin 2020 repris par Gamergen](https://prod.gamergen.com/actualites/resident-evil-resistance-nouvelle-carte-skins-et-plus-arrivent-mise-jour-3-312942-1)
attribue les visuels au site officiel et présente la mise à jour 3 de
**Resident Evil Resistance**, prévue le lendemain. Le
[master de la plateforme](https://global-img.gamergen.com/resident-evil-resistance-mise-a-jour-3-screenshot-2_0000954299.jpg)
est un JPEG RGB complet de **1 920 × 1 080**.

Le [communiqué Capcom reproduit par 4Gamer](https://m2.4gamer.net/games/489/G048917/20200611024/)
présente la carte Prison et précise que certaines formes de sa troisième
zone varient entre configurations. La
[publication japonaise du même dossier](https://www.gamer.ne.jp/news/202006110010/)
qualifie les captures d'images en développement. La plateforme de capture,
le build commercial exact et le numéro d'une configuration de cette vue
ne sont donc pas certifiés.

« Plateforme aux pneus et panneaux rouges » est une description du cadre.
Ce libellé ne prétend pas être le nom officiel d'une salle ni identifier
un preset d'Area 3. Aucun panneau visible n'est déclaré être une barrière
de biocœur activée sans preuve propre à cet élément.

Une [vue du couloir de cellules du même dossier](https://global-img.gamergen.com/resident-evil-resistance-mise-a-jour-3-screenshot-1_0000954298.jpg)
corrobore la publication et la carte, mais montre **un autre espace**.
Elle ne documente pas les volumes cachés de la plateforme. L'image
[officielle Capcom d'octobre](https://cdn.capcom-unity.com/2020/09/Resistance_Oct08-1024x576.jpg),
associée au [récapitulatif des mises à jour](https://news.capcomusa.com/lets/browse/resistance-update-final),
montre encore un autre bureau derrière une grille. Elle n'est pas
fusionnée avec le master et n'a pas été retenue comme caméra de production.

### Géométrie et occultations

| Repère | Contrainte de conservation |
| --- | --- |
| Plateforme métallique texturée et bords à bandes orange/noires | Garder les arêtes, différences de niveau et perspective. |
| Grand marquage triangulaire rouge au sol | Le conserver comme marquage intégré au lieu, sans le traiter comme un HUD. |
| Pneus empilés, couchés ou inclinés à droite | Garder leurs groupes, volumes et occultations ; ne pas dégager le sol. |
| Barils, palettes et petit abri rouillé à gauche | Maintenir l'encombrement et le passage sombre en profondeur. |
| Panneaux rouges, parties basses en bois ou métal | Conserver leur alternance, les limites et l'échelle. |
| Poteaux métalliques, grillages et fils barbelés | Maintenir les silhouettes et les différentes profondeurs. |
| Murs industriels clairs, luminaires fixes et caméra de surveillance | Garder leur position et la distribution lumineuse. |

Deux survivantes, leurs armes, leur équipement et leurs lumières attachées
masquent une partie du plancher, des pneus et des panneaux. Leur retrait
nécessite une reconstruction des contours et des surfaces cachées. Aucun
HUD n'est visible. La provenance hors champ de certains reflets ou
particules n'est pas démontrée ; aucun nouveau feu ne doit être ajouté.

Les pneus, barils, barrières et passages à plusieurs niveaux restent en
place. Le choix de ce cadre ne permet pas de déduire les autres
configurations variables de la carte. Ni le bureau d'octobre, ni le
couloir de cellules, ni les meubles du Casino V29 ne doivent être
introduits dans cette vue.

### Portée de la plaque

La perspective oblique, les obstacles et les ruptures de niveau ne
prouvent pas des appuis horizontaux communs pour deux combattants. Le
master suffit à fixer la composition de présentation, mais ne livre ni
collision, ni plan complet de la carte, ni système de variation.

Le master seul est recommandé pour la génération. Les autres vues servent
à la traçabilité, avec leur portée limitée clairement indiquée.

## Pistes maintenues en attente

La recherche a d'abord examiné les scènes correspondant aux fallbacks
des Opérations. Leur pertinence narrative ne remplace pas une caméra
suffisamment documentée.

| Piste | État et limite concrète |
| --- | --- |
| RE0 HD — seconde rencontre du Proto-Tyrant, Water Treatment Room B9 | Lieu confirmé par [Evil Resource](https://www.evilresource.com/resident-evil-zero/maps/treatment-plant/treatment-plant-b9/water-treatment-room). La capture de jeu du [guide HD Gamepressure](https://www.gamepressure.com/residentevilzerohd/boss-5-proto-tyrant-second-encounter/z58454) ne mesure que 640×360 et le boss occupe le centre. La vue Faxagate 1280×720 est un gros plan cinématique occupé par les trois figures. Aucun master complet suffisamment documenté n'a été retenu. |
| RE0 — couloir en L, Treatment Plant B6, Mimicry Marcus | Rencontre confirmée par [Evil Resource](https://www.evilresource.com/resident-evil-zero/maps/treatment-plant/treatment-plant-b6/l-corridor). Le fichier Faxagate est un composite carte/capture et ne déclare pas son édition ni sa plateforme. Il n'est pas promu en master HD qualifié. |
| Resistance — bureau derrière une grille, photographie Capcom d'octobre | Source officielle validée, mais résolution 1024×576 et grande silhouette au premier plan. La plateforme du dossier de juin offre un cadre distinct en 1920×1080 ; les deux vues ne sont pas mélangées. |

## Présentation et contrats préservés

Le [lecteur partagé](../modules/rec-content-v27/reader.js) conserve une
image entière à l'aide d'une seule échelle positive de type `contain`.
Les marges nécessaires restent acceptables. Les dimensions réelles du PNG
généré doivent être lues dans le fichier, sans déduire un ratio exact
de la seule demande au générateur.

Ce montage ne certifie pas le passage dans le
[renderer de combat](../src/re-renderer.js), qui utilise un recadrage de
type `cover`, du débord et un mouvement lié à la caméra. Cette recherche
n'ajoute ni identifiant à `RE_DATA.stages`, ni acteur à l'aperçu, ni
parallaxe, ni collision, ni masque de premier plan.

Les quatre raccords de scène des Opérations V26 restent ouverts :
`re0-proto-tyrant`, `re0-mimicry-marcus`, `rerev2-splasher` et
`rerev2-ironhead`. Le lien documenté entre l'abattoir et Ironhead ne
transforme pas une plaque de présentation en arène jouable.

## Revue des sorties retenues et de la version écartée

Les trois masters et les corroborants utilisés ont été inspectés
visuellement. Leurs dimensions, modes, tailles et empreintes sont
consignés dans le journal de recherche V30. Un téléchargement interrompu
par le manque d'espace disque a été refait et vérifié avant qualification ;
aucun fichier partiel n'est une référence retenue.

Quatre sorties ont été décodées et comparées aux références : trois
générations initiales, puis une correction de la Prison. L'abattoir,
l'incinérateur et la Prison corrigée sont recevables comme plaques de
présentation guidées, avec les réserves ci-dessous. La première Prison
reste **écartée pour objet visible omis** et conservée pour traçabilité.
Les trois copies définitives dans le module ont été redécodées et
comparées octet pour octet aux originaux retenus : elles sont identiques.

Les quatre originaux examinés sont des PNG RGB opaques de **1672 × 941**.
Ce ratio est proche du 16:9 des masters, sans lui être mathématiquement
égal ; le lecteur doit préserver le rectangle réel entier. Les tailles
et empreintes des trois images retenues ci-dessous sont celles de leurs
originaux et de leurs copies dans le module. Leur total est de
**6 489 113 octets** ; l'essai Prison écarté n'entre pas dans ce total.

### Abattoir — sortie recevable avec réserves

Fichier retenu :
[rev2_slaughterhouse_grinder_v30.png](../modules/rec-content-v30/assets/rev2_slaughterhouse_grinder_v30.png).

Original : `exec-90055324-2172-4719-b971-eaa36cd84dd3.png`,
**2 223 023 octets**.

SHA-256 :
`f58778ed473e06fcf29c739b5af7598bd84a3170556e88285fe7732eda0cd6c5`.

La composition conserve les gros piliers de brique, le garde-corps,
le broyeur, les deux carcasses, les rails du plafond, la structure droite
et le bassin séparé du sol proche. Moira et le HUD ont disparu. Aucune
flamme de la séquence ultérieure ni déplacement de mobilier destiné à
ouvrir un plan de duel n'est observé.

Les portions de mur, de rail, de bord de bassin et de sol derrière Moira
sont reconstruites. Il en va de même du pilier sous la minimap et du sol
sous les jauges. Ces zones ne sont pas prouvées par la source. Au-delà
de ces retraits, briques, rouille, fissures, détails du broyeur, contours
des carcasses et reflets du bassin sont redessinés, souvent plus nets.
Le voile rouge et les rehauts locaux changent également. La conservation
des grands repères ne constitue donc pas une reproduction des pixels
ni une mesure exacte des proportions de chaque composant.

### Incinérateur — sortie recevable avec réserves

Fichier retenu :
[re0hd_incinerator_furnace_v30.png](../modules/rec-content-v30/assets/re0hd_incinerator_furnace_v30.png).

Original : `exec-5a0c8e0b-eb09-4b31-9eb3-43f59da745cc.png`,
**2 075 459 octets**.

SHA-256 :
`4fd3c63113fbc996b150d791a38f880e887630c1cdd49e3f78429514c21db0e7`.

La caméra basse, la rambarde oblique, le four et sa fenêtre lumineuse,
le conduit gauche, les flammes déjà présentes, la passerelle supérieure,
les panneaux droits et les amas de sangsues sont conservés. Rebecca et
son arme ont été retirées. Aucune créature supplémentaire ni nouveau
foyer de feu n'est visible, et la rambarde reste un obstacle de premier
plan.

Les panneaux, grilles et raccords de mur derrière Rebecca, une partie du
sol et des reflets, ainsi que des surfaces organiques à ses pieds sont
reconstruits. Le cliché ne permet pas de certifier ces détails masqués.
La corrosion de la rambarde, la peau du four, les jointures, les formes
des flammes et les contours individuels des sangsues sont également
redessinés dans les zones visibles. Les rehauts et textures sont plus
nets. Les flammes et l'infestation restent figées dans l'image ; aucune
animation ou simulation de scène n'a été créée.

### Prison — sortie corrigée recevable avec réserves

Fichier retenu :
[resistance_prison_tire_platform_v30.png](../modules/rec-content-v30/assets/resistance_prison_tire_platform_v30.png).

Original corrigé : `exec-fa4a909d-2ecf-4977-b659-beb2e51d3e57.png`,
**2 190 631 octets**.

SHA-256 :
`5b1c5d672a54d50ffbbbe4bc5dd2e1422c6eeae9c4e1a5d26998036ff70e4ae5`.

L'aérosol jaune/orangé est rétabli, debout sur le pneu de droite, avec
un appui et une ombre de contact visuellement cohérents avec sa position
dans le master. Aucun personnage ni HUD n'est réintroduit. Le cadre et
les grands obstacles restent conservés. Le détail de son étiquette et
ses contours exacts restent redessinés.

La génération initiale utilisait la capture native unique. La correction
prend cette capture et la plaque initiale comme références. Elle répond
au défaut visible de l'aérosol, mais redessine aussi des matières hors de
l'objet : sol métallique, salissures, lattes de palette et de cloison,
rouille, panneaux et barbelés. La comparaison numérique en lecture seule
entre les deux PNG confirme que les pixels extérieurs à la zone de
l'aérosol ne sont pas identiques. Ce contrôle ne mesure pas la fidélité
artistique au master et ne valide pas les surfaces initialement cachées.

#### Première Prison écartée

Original écarté : `exec-9f842b23-c371-4def-a61d-aafda2bd80f2.png`,
**2 375 102 octets**.

SHA-256 :
`bdb80bd77228fc434aff614a85e58521d0b61773c3b5bf0748026a178f21f6c2`.

La plateforme, les bordures rayées, les panneaux rouges/bois/tôle,
les barbelés, les palettes, les bidons et les grandes piles de pneus
restent reconnaissables dans la première sortie. Les deux survivantes et
leurs armes y sont retirées. Cependant, **l'aérosol jaune/orangé posé au
milieu des pneus à droite avait disparu**. Il est entièrement visible
dans le master et ne fait pas partie de l'équipement porté. Son absence est un écart concret
de contenu, distinct des régions initialement masquées. Cette première
sortie est conservée comme essai rejeté et remplacée par la version
corrigée dans le module.

Le retrait des personnages reconstruit du passage, du sol, des panneaux,
des contours de pneus et leurs ombres. Même hors de ces régions, bandes
de roulement, reflets, tôles, rouille, lattes de palette et salissures
diffèrent. Le contour du triangle rouge et de petits détails des bandes
de danger sont redessinés. Le rétablissement de l'objet ne rend pas
certifiables les surfaces cachées dans la référence ; ces réserves
restent donc applicables à la version retenue.

Les propositions restent `engineAdmitted: false`, `canMirror: false` et
non certifiées 1:1. Le rapport cumulatif `INDEPENDENT_STAGES.json` trace
les quatre inspections, les trois plaques retenues, la version Prison
écartée et les contrôles des copies définitives. Aucun PNG n'est modifié
par cette revue.
Cette recherche et cette revue documentaire n'exécutent aucune recette
de gameplay ou de navigateur.
