# Décors V29 — trois lieux référencés, caméras conservées

## Périmètre et état de référence

Recherche du 14 décembre 2026 à partir de
`d21fbcbd6d3860fd07c0cfddce0e26865ae1f2aa`. Trois lieux sont retenus pour la
qualité de leur image maîtresse et leur absence dans le corpus inspecté :
le Bar & Diner de la carte Casino de **Resident Evil Resistance**, l’atelier
de mannequins du **Parc abandonné** du même jeu, et l’autel de l’église du
laboratoire de **Resident Evil 0 HD Remaster (2016)**.

Les deux images Resistance sont des vues officielles de présentation
publiées le **12 février 2020**, avant la sortie commerciale. Elles ne
certifient ni un numéro de build final ni une plateforme de capture. La
référence RE0 vient de la galerie officielle du remaster HD sur Steam ; sa
plateforme de réalisation n’est pas davantage précisée.

Le travail conserve les caméras et les occultations du décor. Il ne crée
aucune largeur de duel en déplaçant du mobilier. Les plaques restent des
candidats de présentation dans l’atelier partagé ; leur existence ne
constitue ni une nouvelle arène de combat ni une certification artistique
1:1.

## Contrôle des doublons

La revue porte sur 50 entrées de sept inventaires, versions d’essai incluses,
et les 52 identifiants de [data/arenas.json](../data/arenas.json) :

- [Décors V21](../production-archives/rec-media/v21/reports/stages.json) et
  [complément V21](../production-archives/rec-media/v21/reports/stages_b.json).
- [Décors V22](../production-archives/rec-media/v22/reports/stages.json) et
  [lieux supplémentaires V22](../production-archives/rec-media/v22/reports/stages_extra.json).
- [Manifeste des décors V24](../production-archives/rec-media/v24/stages/manifest.json).
- [Manifeste V27](../modules/rec-content-v27/manifest.json) et
  [manifeste V28](../modules/rec-content-v28/manifest.json), en ne retenant
  que leurs entrées de décor.

| Cible V29 | Vérification de distinction |
| --- | --- |
| Resistance — Casino, Bar & Diner | Aucune entrée Resistance ou Casino dans les 52 arènes ni les inventaires inspectés. Les tables de jeu, bornes rouges/jaunes et néons ne reprennent aucune plaque V27/V28. |
| Resistance — Parc abandonné, atelier de mannequins | Aucun atelier de cette carte dans le corpus inspecté. Il reste distinct de la variante remaniée Bemusement Park. |
| RE0 HD — autel de l’église du laboratoire | Distinct de la nef de Tall Oaks de RE6 déjà produite V22, des halls Spencer/Salazar/Dimitrescu, de l’usine B4 V27 et des deux voitures du train V22/V28. |

Les quatre PNG V27/V28 sont disponibles et ont été inspectés lors des
passes correspondantes, documentées dans [STAGES_V27](STAGES_V27.md) et
[STAGES_V28](STAGES_V28.md). Plusieurs rasters V21/V22/V24 sont absents du
checkout sparse : leur identité et leurs limites sont vérifiées dans les
manifestes et rapports, sans prétendre avoir rouvert leurs pixels pendant
cette passe. Les archives V3/V4 restent incomplètes ; aucune absence dans
toutes les productions historiques n’est certifiée.

## 1. Resistance — Casino, vue Bar & Diner

### Source et cadrage

La [publication officielle Capcom France](https://www.capcomfrance.fr/masterminds/)
identifie Casino et diffuse la caméra retenue. Le
[master officiel](https://www.capcomfrance.fr/wp-content/uploads/2020/02/RE-Resistance-Casino_004.jpg)
mesure **1 280 × 720 pixels**, JPEG RGB, sans personnage ni HUD. Le nom
Bar & Diner est visible sur l’enseigne au fond. Le numéro de zone « Area »
n’est pas établi par cette image et n’est pas ajouté au nom du décor.

La [galerie de presse Gematsu du même jour](https://www.gematsu.com/gallery/resident-evil-resistance/february-12-2020)
reprend ce cadre dans un
[raster de 1 920 × 1 080](https://www.gematsu.com/wp-content/uploads/2020/02/zp-264609_Resident-Evil-Resistance_2020_02-12-20_005.jpg).
C’est **la même capture**, à une autre taille de diffusion. Cette reprise
corrobore la publication, sans offrir une seconde caméra, des surfaces
cachées supplémentaires ou la preuve de davantage de détails natifs.

Une autre image de cette galerie montre Martin près d’un biocœur, dans
l’ambiance du bar. Elle confirme le contexte et les matériaux, mais cadre
un autre espace : elle ne doit pas servir à recomposer le master.

### Repères à conserver

| Repère visible | Contrainte |
| --- | --- |
| Bar, rayonnages de bouteilles et panneaux SERVICE / Bar & Diner | Conserver leur profondeur, leur position et les enseignes intégrées au décor. |
| Deux bornes rouges et jaunes à silhouette de pompe ancienne | Conserver celle du premier plan et celle de droite ; leur volume occulte réellement le sol. |
| Tables de jeu vertes, jetons et sièges rouges | Garder les tables et les sièges déplacés ou renversés, sans dégager artificiellement une aire centrale. |
| Escalier noir courbe et rampe à droite | Conserver son dénivelé, ses points lumineux roses et son bord coupé par le cadre. |
| Cloison vitrée, banquettes rouges et moquettes à motifs | Maintenir la séparation des espaces et leurs motifs distincts. |
| Desserte sombre sur roulettes, menu vertical et luminaires suspendus | Conserver les accessoires et leurs occultations, sans régulariser la composition. |

L’éclairage associe cyan au-dessus du bar et rose/magenta au plafond et
dans la salle vitrée. Les reflets et ombres doivent rester liés à cette
distribution. Une lumière de scène uniforme modifierait la lecture du lieu.

### Occultations et plan de combat

Aucun personnage ni HUD n’a besoin d’être effacé. Les bornes, tables,
chaises et garde-corps cachent naturellement le sol : leur présence fait
partie de la caméra, et ne constitue pas un défaut à corriger. Les espaces
derrière ces objets et hors champ ne sont pas prouvés par le doublon de
presse.

Le master montre un sol encombré et plusieurs niveaux près du bar et de
l’escalier. Il ne prouve aucune piste horizontale continue pour deux
combattants. La fidélité de la plaque exige de conserver cette configuration,
sans supprimer les bornes ou éloigner les tables pour rendre la caméra
compatible avec le moteur 2D.

## 2. Resistance — Parc abandonné, atelier de mannequins

### Source et identification

La même [publication Capcom du 12 février 2020](https://www.capcomfrance.fr/masterminds/)
identifie **Abandoned Park / Parc abandonné** et fournit le
[master de l’atelier](https://www.capcomfrance.fr/wp-content/uploads/2020/02/RE-Resistance-Abandoned-park_002.jpg),
un JPEG RGB complet de **3 840 × 2 160 pixels**. « Atelier de mannequins »
décrit le champ visible ; ce n’est pas un nom cartographique ou un numéro
d’Area présenté comme officiellement vérifié.

La [reprise Gematsu](https://www.gematsu.com/wp-content/uploads/2020/02/zp-264608_Resident-Evil-Resistance_2020_02-12-20_002.jpg)
mesure 1 920 × 1 080 pixels et utilise la même caméra. Elle confirme le
dossier de presse, mais n’offre aucune vue géométrique indépendante.
Une autre image de la galerie montre une pièce avec décors égyptiens et
chaise électrique : cette pièce n’est pas fusionnée avec l’atelier.

### Repères à conserver

| Repère visible | Contrainte |
| --- | --- |
| Caméra surélevée, oblique et plongeante | Conserver son orientation et toute la composition ; ne pas la convertir en vue latérale. |
| Mannequins entiers, bustes et membres séparés | Ce sont des accessoires de décor. Conserver leurs groupes, positions et occultations ; ne pas les effacer comme des acteurs. |
| Étagères et bacs à gauche, chariots grillagés au fond | Garder la densité et les profondeurs distinctes du rangement. |
| Établi à droite, tapis de découpe et outils | Conserver le plan de travail et les pièces de mannequin posées dessus. |
| Mécanismes noirs suspendus, câbles et conduites | Maintenir leur silhouette, leur position et l’ombre qu’ils projettent. |
| Feuilles translucides suspendues et repliées au centre | Conserver leurs opacités et reflets apparents ; ne pas les remplacer par un effet de brouillard indépendant. |
| Plancher de bois, bandes jaunes/noires, câble et tuyaux souples | Maintenir les limites et les obstacles visibles au sol. |
| Mur de briques, papiers épinglés et panneau d’extincteur | Conserver les repères sans ajouter une nouvelle signalétique. |

La lumière est froide et diffuse depuis le fond, avec de longues ombres
très sombres sur le plancher. La netteté locale et les transparences des
matières sont à distinguer d’un éclaircissement global : mieux voir les
objets ne prouverait pas mieux leur apparence originale.

### Occultations et plan de combat

Le master ne contient ni joueur ni HUD. Les formes humaines visibles
appartiennent au décor. Les effacer détruirait précisément l’identité de
cette vue. Les mécanismes, chariots, établis et bâches occultent d’autres
objets ; aucune image ne documente leur dos ou la totalité du volume.

Le passage se développe dans la profondeur, entre le rangement et l’établi.
La plongée, les objets à plusieurs distances et les câbles au sol ne
permettent pas de déduire une piste latérale ni des appuis communs pour deux
acteurs. Aucun meuble ne doit être déplacé pour masquer cette incompatibilité.
Le décor reste celui d’Abandoned Park, sans emprunt à sa variante ultérieure
Bemusement Park.

## 3. RE0 HD — autel de l’église du laboratoire

### Édition, lieu et phase

La [galerie officielle de Resident Evil 0 sur Steam](https://store.steampowered.com/app/339340/Resident_Evil_0/)
fournit le [master 1 920 × 1 080](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/339340/ss_bb0c7e991eb99cbbae1b88f7cf7ac591944d3acb.1920x1080.jpg?t=1768953920),
JPEG RGB du **HD Remaster 2016**. Rebecca se tient devant l’autel ; aucun
ennemi ni HUD n’est visible dans le cadrage. La capture n’établit pas à
elle seule un instant précis avant ou après le combat.

La [fiche Church — Laboratory 1F](https://www.evilresource.com/resident-evil-zero/maps/laboratory/laboratory-1f/church)
identifie l’église et situe l’arrivée de la chauve-souris géante après la
visite de la pièce arrière. Le
[parcours du laboratoire](https://www.faxagate.com/en/gaming/resident-evil-0-walkthrough-3-laboratory)
corrobore cette localisation et le passage par la porte latérale. Cette
présence canonique du boss dans la salle ne justifie pas son ajout à la
caméra de l’autel.

### Corroboration bornée

La [capture Faxagate de la porte latérale](https://www.faxagate.com/resources/-/gaming/resident-evil-0-walkthrough/3-laboratory/3.webp)
mesure 1 280 × 1 227 pixels. Sa partie supérieure contient une carte et une
flèche éditoriales ; sa partie inférieure montre Billy devant la porte,
avec les colonnes, bancs et matériaux de la même église. L’édition et la
plateforme de cette capture ne sont pas établies par la page.

Cette vue sert au contexte et aux matériaux. Elle ne révèle pas les pixels
de l’autel cachés par Rebecca, et sa porte ne doit pas être déplacée dans
le master. Une autre capture de l’entrée extérieure a été examinée pour
la localisation ; elle reste hors de la géométrie intérieure.

### Repères à conserver

| Repère visible | Contrainte |
| --- | --- |
| Autel doré et marbré, tableau religieux central et encadrement rayonnant | Conserver l’organisation et les proportions de la caméra, sans remplacer le tableau par une image générique. |
| Grandes statues latérales et petites statues près du tableau | Les conserver comme des objets du décor ; seul le personnage de Rebecca est à retirer. |
| Candélabres et chandeliers de tailles variées | Garder leur position et la lumière existante ; ne pas effacer ces formes comme des armes ou des silhouettes. |
| Marches et soubassement polygonaux de marbre | Conserver leurs hauteurs apparentes et leur perspective. |
| Grande colonne à droite, bancs latéraux et bord de banc au premier plan | Maintenir leurs occultations et les parties coupées par les bords. |
| Sol carrelé ocre, motifs géométriques et mosaïques | Conserver l’échelle et la fuite des motifs, sans créer un sol uniforme de duel. |

Les hautes lumières dorées de l’autel contrastent avec les bancs et côtés
plus sombres. Aucune lumière colorée de vitrail, nouveau rayon, fumée ou
flamme supplémentaire n’est justifiée. Cette édition ne doit pas être
mélangée avec les fonds GameCube ou TRIAL, ni avec la cathédrale de Tall
Oaks de Resident Evil 6.

### Occultations et plan de combat

Rebecca masque une partie du soubassement, des marches et du sol. Son
retrait exige une reconstitution, avec son équipement et les ombres qui
lui appartiennent. Les candélabres, figures du tableau, statues et ombres
architecturales restent dans le décor. La vue de la porte latérale ne
certifie pas les surfaces cachées derrière le personnage.

Les marches et les bancs occupent plusieurs profondeurs et hauteurs. La
ligne horizontale `y = 568` du moteur peut traverser le socle à gauche et
le sol à droite : des appuis communs pour deux combattants restent à
démontrer. La plaque ne doit pas aplatir l’autel ou agrandir la nef pour
faire disparaître ce problème.

## Politique de référence et accès

Pour les trois générations, la caméra maîtresse suffit à fixer le cadre.
Les autres fichiers servent à l’audit de provenance ou au contexte ; aucune
fusion de leurs champs n’est requise. Une seconde copie d’une capture n’est
jamais comptée comme une seconde preuve géométrique. Les enseignes, statues,
tableaux et mannequins sont distingués du HUD et des acteurs à retirer.

Le [lecteur partagé](../modules/rec-content-v27/reader.js) utilise une seule
échelle positive de type `contain`, calculée sur les dimensions réelles du
PNG. Le [canvas de l’atelier](../modules/rec-content-v27/index.html) conserve
le cadre entier et accepte les marges nécessaires. Un ratio approchant
16:9 n’est pas automatiquement forcé à devenir exactement 16:9.

Ce montage ne valide pas le passage dans le
[renderer de combat](../src/re-renderer.js), qui utilise un recadrage de type
`cover`, un débord et un mouvement lié à la caméra. Le lot n’ajoute ni
acteur à l’aperçu, ni collision, ni masque de premier plan, ni parallaxe,
ni nouvel identifiant à `RE_DATA.stages`.

Les quatre arènes d’épisode encore absentes des Opérations V26 restent
ouvertes : `re0-proto-tyrant`, `re0-mimicry-marcus`, `rerev2-splasher` et
`rerev2-ironhead`. Aucun des trois nouveaux lieux ne transforme leur arène
de secours en scène originale.

## Revue des sorties

Les trois sorties ont été inspectées le 14 décembre 2026 face à leurs
masters. Les critères portent sur
le cadre, les repères conservés, les inscriptions, la lumière, les surfaces
reconstituées et les dimensions effectivement obtenues.

| Plaque inspectée | Dimensions réelles | Format | Octets | SHA-256 |
| --- | --- | --- | --- | --- |
| [Casino — Bar & Diner](../modules/rec-content-v29/assets/resistance_casino_bar_diner_v29.png) | 1 672 × 941 | PNG RGB opaque, sans alpha | 2 325 490 | `bf536f384761006c800545a13133934eb0913cc2523c39c61b37844e60a20aee` |
| [Parc abandonné — atelier de mannequins](../modules/rec-content-v29/assets/resistance_abandoned_park_mannequin_workshop_v29.png) | 1 672 × 941 | PNG RGB opaque, sans alpha | 2 247 998 | `4dd43c5079084cae05dc1e34601484166a38a759eca130e7906ee1eb93b88c71` |
| [RE0 HD — autel de l’église](../modules/rec-content-v29/assets/re0hd_church_altar_v29.png) | 1 672 × 941 | PNG RGB opaque, sans alpha | 2 759 058 | `096224ea1752c9ff8833a1f926a3c7d4944b39a964aa3f7efc2c238f7e83aee7` |

### Casino — résultat observé

La caméra et les principaux emplacements sont conservés : bar au fond,
grandes enseignes, deux bornes rouges et jaunes, table verte à gauche,
desserte centrale, sièges déplacés, garde-corps, escalier courbe et cloison
vitrée à droite. Les accessoires continuent d’occuper le premier plan et
de masquer le sol ; aucun espace de duel n’a été artificiellement dégagé.
Aucun acteur ou HUD n’a été ajouté.

Les grandes enseignes SERVICE et Bar & Diner restent reconnaissables. Les
petites inscriptions, étiquettes, bouteilles, jetons et cartes, ainsi que
les dessins de la moquette, sont redessinés. Les reflets et rehauts locaux
sont plus nets et ne reproduisent pas exactement ceux de la capture. La
conservation des volumes principaux ne certifie donc ni les microtextures
ni les caractères pixel pour pixel.

Le master étant déjà vide d’acteurs et de HUD, aucune zone de retrait
spécifique n’était à reconstituer. La plaque entière demeure néanmoins
générée ; les surfaces visibles sont réinterprétées, et les surfaces cachées
derrière le mobilier restent non documentées. Le résultat convient comme
candidat de présentation guidé par source, avec ces réserves.

Les octets du PNG sont identiques à la sortie de génération. Le ratio
1 672 / 941 est proche de 16:9, avec un écart relatif d’environ 0,0531 % ;
le lecteur doit conserver ces dimensions réelles. Ce fichier n’est pas
une capture native ou une image 4K. Le statut de présentation guidée par
source reste distinct d’une certification 1:1.

### Atelier de mannequins — résultat observé

La caméra plongeante et oblique est conservée. Les étagères et bacs à
gauche, l’établi à droite, les grands mécanismes suspendus, les chariots,
la bâche centrale et les groupes de mannequins gardent leur organisation
visible. Les limites jaunes/noires, conduites, câbles et principaux objets
au sol restent présents. Aucun groupe majeur de mannequins n’a été effacé
comme s’il s’agissait d’acteurs ; aucune piste latérale n’a été dégagée.

Cette conservation des groupes ne certifie pas chaque accessoire à l’unité.
De petits membres, articulations et contours sont redessinés, ainsi que
les outils, papiers, inscriptions et pièces disposés dans les bacs et sur
les établis. Les plis, opacités et reflets de la bâche centrale sont plus
nets et différents. Le veinage et la brillance du plancher, les matières et
les ombres locales sont également réinterprétés.

Aucun personnage ni HUD n’était à retirer. Les surfaces cachées derrière
les accessoires et les bâches ne sont toujours pas documentées par une
autre caméra. La composition est adaptée à la présentation d’un candidat
guidé par source ; la fidélité unitaire de tous les accessoires, les
textures exactes et les volumes cachés restent ouverts.

La sortie de 1 672 × 941 ne conserve pas la définition 3 840 × 2 160 du
master officiel. Elle ne doit pas être annoncée comme une plaque 4K. La
plongée et les obstacles restent incompatibles avec une déduction directe
d’appuis de duel ou de collision dans le moteur 2D.

### Autel de l’église — résultat observé

Le cadrage oblique conserve le tableau central et son encadrement rayonnant,
les grandes statues latérales, les petites statues, les candélabres et
chandeliers. Le soubassement polygonal, les marches, la colonne droite,
les bancs et le bord tronqué du banc avant-gauche gardent leurs relations
dans la caméra. Aucune nef supplémentaire ou piste latérale n’a été créée.
Aucun boss ni HUD n’a été ajouté.

Rebecca et son équipement sont retirés. Une partie du panneau de
soubassement, des marches et du carrelage désormais visibles sous sa
silhouette est reconstruite. La référence complémentaire de la porte
latérale ne certifie pas ces surfaces. Les statues et figures du tableau
restent bien traitées comme des éléments du décor, et non comme des
personnages à effacer.

Le rendu est plus net et plus contrasté que la capture officielle. Les
traits des figures peintes et sculptées, les veines du marbre, les motifs
du carrelage, les petites moulures et les reflets dorés sont redessinés.
La lumière chaude reste cohérente dans son ensemble, avec une diffusion et
des rehauts locaux différents. Les détails nouvellement lisibles ne
prouvent pas leur exactitude dans le jeu.

La composition reconnaissable permet son accès comme candidat de
présentation guidé par source. Les surfaces reconstituées, les figures,
les matériaux et la lumière empêchent une certification pixel pour pixel.
Les marches et les bancs demeurent présents ; aucun appui horizontal de
deux combattants n’a été établi.

### Vérifications et statut

Les trois PNG ont été décodés. Dimensions, mode RGB, absence d’alpha,
taille en octets et empreintes ont été vérifiés ; les trois copies du dépôt
sont identiques octet pour octet aux sorties de génération. Aucune retouche
ou conversion du bitmap n’a été réalisée dans cette revue. Les six rasters
de référence sélectionnés ont également été contrôlés contre leurs reçus.

Les 16 liens locaux du document, les chemins, les espaces de fin de ligne
et le saut de ligne final ont été vérifiés. Ce contrôle visuel et documentaire
n’exécute aucun test de gameplay ou de navigateur ; la recette de l’atelier
relève du contrôle d’intégration du lot.

Les trois fichiers restent `engineAdmitted: false`, `canMirror: false` et
non certifiés 1:1. Ce sont des plaques aplaties opaques, sans calques de
parallaxe, masques de premier plan, volumes, collisions, animations ou
apparitions d’ennemis associés. Les références Resistance conservent leur
qualification de présentation officielle avant sortie. Aucune nouvelle
arène jouable ou rencontre originale n’est déduite de ces images.
