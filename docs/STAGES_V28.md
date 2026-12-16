# Décors V28 — lieux attestés, cadres conservés et limites

## Périmètre

Recherche du 14 décembre 2026 sur la base
`714d78156c9aac5898a10669642af50a4267df83`. Cette passe retient deux nouveaux
lieux : la voiture-restaurant 2F de **Resident Evil 0 HD Remaster (2016)** et
le couloir supérieur de l’usine alimentaire de **Revelations 2 (2015),
épisode 3, parcours Claire et Moira**. Chaque caméra maîtresse est une capture
du jeu complète en 16:9. Les images complémentaires servent à identifier le
lieu et ses repères ; leurs angles ne sont pas assemblés pour créer un autre
espace.

Le lot conserve le cadre dans l’atelier de contenu partagé. Il n’ajoute ni
arène au moteur, ni acteur à cet aperçu, ni nouvel écran de simulation.
Une plaque générée à partir d’une capture du jeu reste une création dérivée.
Le retrait d’un personnage ou du HUD exige de reconstruire les surfaces
cachées et ne peut pas certifier leurs pixels originaux.

Les quatre arènes d’épisode encore absentes des Opérations V26 restent
ouvertes : `re0-proto-tyrant`, `re0-mimicry-marcus`, `rerev2-splasher` et
`rerev2-ironhead`. L’existence d’une image référencée du lieu ne constitue
pas le raccord de son combat.

## Vérification des doublons

Les [inventaires V22](../production-archives/rec-media/v22/reports/stage_target_audit.md),
les [candidats supplémentaires V22](../production-archives/rec-media/v22/reports/stages_extra.json),
les [décors V24](../production-archives/rec-media/v24/stages/README.md) et les
[deux plaques V27](STAGES_V27.md) permettent de distinguer les lieux retenus.

| Cible V28 | Décor déjà produit le plus proche | Différence vérifiée |
| --- | --- | --- |
| Voiture-restaurant 2F, RE0 HD 2016 | Voiture de voyageurs V22 ; usine B4 V27 | La voiture-restaurant contient des tables nappées, des lustres et la fenêtre de secours de la première rencontre de Mimicry Marcus. Ce n’est ni la voiture à rangées de sièges ni la baie du Proto-Tyrant. |
| Couloir supérieur de l’usine alimentaire, REV2 épisode 3 Claire/Moira | Coursive des cellules V22 ; façade d’entrepôt de carrière V27 | Le couloir est un intérieur de l’usine de Claire et Moira. La carrière V27 appartient au parcours de Barry et Natalia, et le centre de détention est un autre lieu et épisode. |

Aucune entrée des 52 arènes runtime inspectées ne représente ces deux lieux
exacts. L’absence est établie dans les inventaires V21–V27 inspectés ; les
archives V3/V4 restent incomplètes. Le lot ne revendique donc pas une absence
dans toutes les productions historiques.

## 1. RE0 HD Remaster — voiture-restaurant 2F

### Édition et rencontre

La caméra maîtresse provient de la
[galerie officielle de Resident Evil 0 sur Steam](https://store.steampowered.com/app/339340/Resident_Evil_0/).
Le fichier complet mesure **1 920 × 1 080 pixels**. C’est une image
promotionnelle du **HD Remaster 2016**, et non un fond GameCube 2002. La
plateforme ayant servi à la capture n’est pas précisée ; sa publication dans
la boutique PC ne suffit pas à la déduire.

Mimicry Marcus et Rebecca sont visibles dans cette caméra. La
[fiche de la voiture-restaurant 2F](https://www.evilresource.com/resident-evil-zero/maps/train/train-2f/restaurant-car)
identifie le lieu de la première rencontre. La
[fiche de Mimicry Marcus](https://www.evilresource.com/resident-evil-zero/enemies/mimicry-marcus)
et le [parcours du train](https://www.faxagate.com/en/gaming/resident-evil-0-walkthrough-1-train)
corroborent cette séquence. La capture du parcours montre ensuite Billy et
Rebecca près de la fenêtre de secours : ce n’est pas exactement le même
instant ni le même cadrage que le master.

### Références inspectées

| Rôle | Fichier de référence | Taille réelle | Usage retenu |
| --- | --- | --- | --- |
| Caméra maîtresse | `re0_steam_3.jpg` | 1 920 × 1 080, JPEG RGB | Conserver tout le champ, la perspective, l’organisation des tables et l’éclairage. |
| Corroboration | `re0_train_faxagate_3.webp` | 1 280 × 879, WEBP RGB | Vérifier fenêtre de secours, bois, rideaux et mobilier de fin de voiture. Le fichier inclut une carte et une flèche ajoutées par le guide. |

Le [master officiel](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/339340/ss_118273fd3c8aec4e98fc90e257cc01e30a133687.1920x1080.jpg?t=1768953920)
est un cadre natif 16:9. Le
[corroborant Faxagate](https://www.faxagate.com/resources/-/gaming/resident-evil-0-walkthrough/1-train/3.webp)
est une composition éditoriale ; ses annotations ne font pas partie du jeu.
L’édition et la plateforme de ce second fichier ne sont pas précisées. Il
sert à reconnaître le lieu, sans remplacer la référence d’édition du master.

### Géométrie et lumière visibles

| Repère | Contrainte de fidélité |
| --- | --- |
| Allée longitudinale étroite, tapis brun-rouge | Conserver la fuite en profondeur et sa largeur apparente ; ne pas créer une piste latérale. |
| Tables nappées et chaises de part et d’autre | Conserver leur disposition, les grands meubles coupés par les bords du cadre et leurs occultations du sol. |
| Fenêtre de secours au fond sous une petite enseigne lumineuse | Maintenir la position de la fenêtre et son encadrement ; le texte peu lisible ne prouve pas une typographie précise. |
| Bois travaillé, rideaux et montant cannelé à droite | Conserver les volumes et leur distribution, sans emprunter des détails à un autre wagon. |
| Plafond cintré, moulures et deux lustres | Préserver le point de fuite et l’écartement apparent des luminaires. |
| Lumière chaude et forte zone orange sur la nappe avant gauche | Garder l’éclairage du master. Cette zone ne prouve pas un feu actif : aucune flamme ou fumée nouvelle n’est justifiée. |

Rebecca et Mimicry Marcus cachent des portions du sol, de l’allée et des
pieds de mobilier. Leur retrait reconstruit ces surfaces. Le corroborant
montre un angle plus rapproché, avec des objets occultés différemment ; il
ne révèle pas tous les pixels cachés du master. Ses tables ne doivent pas
être déplacées pour remplir librement les trous d’une autre perspective.

La galerie officielle contient aussi une vue de Rebecca sur un palier
boisé. L’identification précise de cette pièce n’a pas été établie : cette
image a été écartée, et n’a pas été fournie comme référence de génération.
Les fonds propres de 528 × 464 pixels diffusés par le miroir des Archives
ont également été écartés. Leur édition et leur mode d’extraction ne sont
pas établis ; ils ne doivent pas être étirés ou présentés comme des masters
HD 16:9.

## 2. Revelations 2 — couloir supérieur, porte bleue

### Épisode, parcours et apparition d’Ironhead

Le lieu retenu appartient à **Resident Evil Revelations 2 (2015), épisode 3,
Judgment / Le verdict, parcours Claire et Moira**. Il se situe à l’étage du
bâtiment principal de l’usine alimentaire, près de la salle du piège au
plafond et du bureau initialement fermé par une porte bleue. La plateforme
des captures n’est pas indiquée par le guide.

Le [guide GamesRadar, section Military Box #2](https://www.gamesradar.com/resident-evil-revelations-2-collectibles-guide/21/)
associe la caméra choisie au couloir de gauche et à la porte bleue ouverte
après l’embuscade. Le
[parcours Cheat Code Central](https://www.cheatcc.com/guides/resident-evil-revelations-2-guide-walkthrough/walkthrough-28/episode-3-judgment-part-1/)
précise qu’un Ironhead force cette porte lorsque le joueur s’en approche
après avoir obtenu la clé de l’usine. La pièce derrière la porte contient
le coffre militaire montré par le corroborant. La
[fiche d’Ironhead](https://www.evilresource.com/resident-evil-revelations-2/enemies/ironhead)
confirme sa présence dans le bâtiment principal de l’usine, dans le parcours
Claire/Moira.

La capture maîtresse montre **l’après-embuscade**, porte ouverte et Moira
au premier plan. Aucun Ironhead vivant identifiable n’est visible dans ce
cadre. Le lien avec la rencontre repose sur la localisation décrite par
les guides, pas sur l’ajout d’un monstre à l’image.

### Références inspectées

| Rôle | Fichier de référence | Taille réelle | Usage retenu |
| --- | --- | --- | --- |
| Caméra maîtresse | `rev2_processing_corridor_blue_gr.jpg` | 1 280 × 720, JPEG RGB | Conserver le couloir, la porte bleue reculée et la cloison vitrée à droite. |
| Corroboration | `rev2_processing_office_gr.jpg` | 1 280 × 720, JPEG RGB | Identifier le bureau derrière cette porte et son coffre militaire. Cet angle ne remplace pas celui du couloir. |
| Contexte examiné, hors références de génération | `rev2_processing_corridor_bathroom_gr.jpg` | 1 280 × 720, JPEG RGB | Vérifier l’autre partie de l’étage, avec escalier et cartons. Ces objets ne sont pas à importer dans le master. |

Le [master du couloir](https://cdn.mos.cms.futurecdn.net/39e3fae9d90bd5468d1028ada5dd7c23.jpg)
et la [vue intérieure du bureau](https://cdn.mos.cms.futurecdn.net/ddd7ddcc8b5675c8906a0b70f7202e8c.jpg)
sont des captures natives complètes en 16:9. Ils contiennent Moira et le HUD.
Leur présence atteste le contexte de prise de vue ; leur retrait produit des
surfaces reconstituées.

### Géométrie et lumière visibles

| Repère | Contrainte de fidélité |
| --- | --- |
| Distributeur au bord gauche et mur à soubassement vert | Conserver leur position et leur perspective ; ne pas remplacer ce bord par une sortie libre. |
| Deux bouteilles industrielles bleues et porte bleue reculée | Garder ces repères dans le passage décentré vers la gauche. |
| Cloison de petits carreaux gris-vert et pilier | Maintenir la séparation entre le passage et la fenêtre de droite. |
| Fenêtre à encadrement brun, divisions et parties sombres | Conserver ses asymétries, son emplacement et sa relation au néon. |
| Grand tube fluorescent et petite horloge ronde oblique | Garder l’éclairage froid et leurs positions ; aucune signalétique nouvelle. |
| Plafond bas sombre, conduit et second luminaire dans la profondeur | Préserver les ombres et la hauteur apparente ; ne pas créer une grande halle. |
| Sol cassé, papiers, gravats et mobilier sombre à droite | Conserver le désordre visible sans le transformer en sol de combat dégagé. |

Moira masque le bas gauche, une partie du distributeur et du passage. Le
HUD orange occulte le sol et le mobilier en bas à droite. La lumière de sa
lampe participe à l’éclairage visible ; retirer la silhouette ne justifie
pas de redistribuer librement la lumière ou d’éclaircir toutes les ombres.

Une forme au sol derrière Moira est trop ambiguë pour établir une anatomie
ou une identité d’ennemi. Elle ne doit pas devenir un nouvel Ironhead
visible. La vue intérieure du bureau confirme le contexte, mais ne révèle
pas les surfaces du couloir sous Moira. Le coffre, la vitrine, les tuyaux
et le bureau du corroborant restent dans cette autre pièce.

### Pistes écartées

Les premières captures examinées dans la section du broyeur à viande de
l’abattoir ne suffisaient pas à localiser une apparition d’Ironhead dans
leur cadre précis. Les guides distinguent ce broyeur, l’abattoir et les
couloirs de retour. Le lot retient donc la porte bleue dont l’apparition
est explicitement documentée.

Des images candidates chez Noelshack ont retourné un document HTML avec
un code HTTP 200 au lieu d’un bitmap. Elles n’ont pas été traitées comme des
captures récupérées. Les images inaccessibles ou non identifiées ne servent
pas à reconstruire les parties masquées des deux décors.

## Atelier partagé et compatibilité de combat

Le [lecteur de contenu partagé](../modules/rec-content-v27/reader.js) présente
les images entières avec une transformation uniforme de type `contain`.
Le [canvas de l’atelier](../modules/rec-content-v27/index.html) mesure
960 × 640 pixels : un fond exactement au ratio 16:9 occupe 960 × 540 pixels,
avec des marges de 50 pixels en haut et en bas. Le résultat conserve son cadre
et ses proportions ; ce montage de présentation ne prouve aucun appui
d’acteur dans le décor.

Le moteur emploie d’autres conventions. La
[fondation du combat](../src/combat-foundation-v060.js) fixe une ligne de sol
à `y = 568`, dans un cadre de 1 280 × 720, avec des limites latérales à
`x = 65` et `x = 1215`. La
[caméra](../src/combat-camera-v060.js) utilise une échelle d’acteur de `1.12`.
Le [rendu des stages](../src/re-renderer.js) dessine normalement le fond en
`cover`, dans un rectangle de 1 344 × 756 à `(-32, -18)`, avec un décalage
lié à la caméra, une atmosphère et une vignette. Ce chemin recadre l’image
et ne conserve donc pas automatiquement le cadre du master.

Dans la voiture-restaurant, l’allée se développe dans la profondeur. Une
ligne horizontale à `y = 568` traverse aussi des tables et des chaises de
premier plan : la capture ne prouve pas une largeur latérale utilisable par
deux combattants. Le couloir de l’usine présente également une profondeur
étroite ; le distributeur, la cloison, la fenêtre et les débris limitent la
surface apparente. Élargir ces espaces ou supprimer leur mobilier pour
faire tenir un duel modifierait la géométrie attestée.

Une future prévisualisation de compatibilité pourrait conserver l’image
en `contain` dans un cadre de 1 280 × 720, puis afficher les acteurs du
renderer existant et la ligne de sol pour mesurer leurs appuis. Elle devrait
laisser visibles les incompatibilités de perspective. Cette proposition
n’est pas livrée dans V28 : aucun écran de combat, acteur superposé ou
nouvel identifiant d’arène n’est ajouté par ce travail documentaire.

Les identifiants de `RE_DATA.stages`, les contrats de replay et les valeurs
du moteur restent inchangés. Un futur raccord devra établir le cadrage,
les appuis, les masques de premier plan et le parcours de sélection avant
de pouvoir clôturer les arènes manquantes des Opérations. Une simulation
sur l’arène de secours NEST ne doit pas être présentée comme une rencontre
originale dans le train ou l’usine.

## Revue des sorties

Les deux sorties ont été inspectées visuellement le 14 décembre 2026 face
aux quatre références sélectionnées. Les fichiers ci-dessous sont identiques
octet pour octet aux sorties de génération ; aucune retouche ou conversion
du bitmap n’a été effectuée pendant cette revue.

| Plaque livrée | Dimensions réelles | Format | Octets | SHA-256 |
| --- | --- | --- | --- | --- |
| [Voiture-restaurant 2F](../modules/rec-content-v28/assets/re0hd_restaurant_car_2f_v28.png) | 1 672 × 941 | PNG RGB opaque, sans alpha | 2 413 951 | `9ef7e2d876d0ef1e12bf13519016ad46ec7558f7ae192b6d74156daf8165da9a` |
| [Couloir de l’usine, porte bleue](../modules/rec-content-v28/assets/rev2_food_factory_blue_door_corridor_v28.png) | 1 672 × 941 | PNG RGB opaque, sans alpha | 2 271 181 | `d292f163969104e6e2ee5bfaa132376b57348f0f7c4f87ea3e21bd56ff928928` |

Le ratio obtenu est très proche de 16:9, avec un écart relatif d’environ
0,0531 %. Il n’est pas mathématiquement égal au ratio des masters. Le lecteur
utilise les dimensions réelles sans forcer une déformation vers 16:9. Ces
fichiers ne sont ni des images 4K ni des captures natives du jeu.

### Voiture-restaurant — résultat observé

Le cadre conserve les éléments structurants du master : plafond cintré,
deux lustres, fenêtre de secours décentrée vers la gauche, rideaux, tables
nappées de part et d’autre et grands meubles coupés au premier plan. La
position de la bouteille debout près de la table gauche, des assiettes au
sol et des meubles de droite reste cohérente avec cette perspective. Aucun
élargissement manifeste de la voiture ni fusion avec le cadrage rapproché
du corroborant n’est observé. La nappe avant gauche garde sa forte lueur
orange ; aucune nouvelle flamme ou fumée n’apparaît.

Rebecca et Mimicry Marcus sont retirés. Les surfaces désormais visibles
dans l’allée et autour du mobilier de droite sont reconstruites ; leur
texture originale n’est pas prouvée par les références. La disparition des
personnages rend l’allée plus lisible, mais n’en établit pas une largeur de
combat latérale.

Le résultat est plus net et plus contrasté que la capture promotionnelle.
Les ornements du bois, les plis et motifs des nappes, les moulures, le tapis,
les objets et leurs ombres contiennent des microdétails redessinés. La
diffusion de la lumière chaude et du voile atmosphérique n’est pas identique.
L’enseigne de secours reste approximative : la génération n’atteste ni son
lettrage exact ni les étiquettes des bouteilles. Ces différences concernent
aussi des régions qui n’étaient pas masquées par les personnages.

La composition reconnaissable justifie son accès comme **candidat de
présentation guidé par source**. Les zones reconstituées, l’éclairage, les
textures et les inscriptions empêchent une certification pixel pour pixel.

### Couloir de l’usine — résultat observé

La disposition du master est conservée : distributeur au bord gauche,
passage étroit décentré, deux bouteilles bleues, porte reculée, cloison
carrelée, fenêtre à droite, néon et horloge oblique. Les deux directions du
plafond et la profondeur du passage restent reconnaissables. Aucun coffre
militaire, escalier ou meuble issu de l’autre angle n’a été ajouté au
couloir. Le résultat ne le transforme pas en grande halle ouverte.

Moira et le HUD orange ont disparu. Le mur et le sol du bas gauche, la base
des bouteilles et une partie du mobilier sombre à droite sont donc
reconstitués. Le corroborant intérieur ne certifie pas ces surfaces. Une
petite forme brunâtre déjà présente au sol dans le fond reste ambiguë ; la
revue ne lui attribue pas une identité d’ennemi et ne la compte pas comme
une preuve visuelle d’Ironhead.

L’ambiance froide et les ombres profondes sont conservées dans leur ensemble,
avec des différences locales. Le tube fluorescent, les joints des carreaux,
les éclats de peinture, les gravats, les papiers et les reflets sont plus
nets et redessinés. L’éclairage du sol reste visible après retrait de Moira ;
cette plaque aplatie ne permet pas de dissocier le néon de l’effet de sa
lampe. Les inscriptions du distributeur et les petits marquages des
bouteilles ne sont pas certifiés.

Le cadre convient comme **candidat de présentation guidé par source**,
avec les surfaces cachées et les détails redessinés explicitement ouverts.
Il ne valide ni une collision de couloir ni un duel joué dans cette scène.

### Vérifications et limites conservées

Les deux PNG ont été décodés et leurs dimensions, mode RGB, absence d’alpha,
taille en octets et SHA-256 vérifiés. Les quatre rasters de référence ont
également été contrôlés contre leurs reçus. Les liens locaux du document,
les chemins et les fins de ligne ont été vérifiés. Cette revue visuelle et
documentaire n’exécute pas de test de gameplay ; la recette de l’atelier
relève du contrôle d’intégration du lot.

Les deux plaques restent `engineAdmitted: false` et `canMirror: false`.
Elles sont opaques et aplaties : aucun calque de parallaxe, masque de
premier plan, volume, collision, animation, apparition d’ennemi ou appui
d’acteur n’est livré avec elles. Les quatre absences d’arène des Opérations
V26 restent ouvertes. Le statut de source guidée demeure distinct d’une
certification 1:1.
