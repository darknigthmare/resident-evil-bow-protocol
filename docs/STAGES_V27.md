# Décors V27 — sources, géométrie et admission future

## Périmètre

Recherche du 14 décembre 2026 sur `8d947856716af3bf7e87b3c01fbc5479d8880ed9`.
Cette passe retient deux lieux absents des 52 entrées d’arène du runtime et des
masters de décors V21–V25 inspectés. Elle documente deux plaques générées à partir
de captures du jeu. **Une capture native utilisée comme référence ne transforme
pas une plaque générée en image native ni en décor certifié 1:1.**

Les archives V3/V4 restent incomplètement récupérées : l’absence est établie dans
le corpus inspecté, pas dans toutes les productions historiques. Les quatre
boss sans arène de leur épisode dans les Opérations V26 restent ouverts :
`re0-proto-tyrant`, `re0-mimicry-marcus`, `rerev2-splasher` et `rerev2-ironhead`.
L’accès aux plaques dans le module de contenu V27 ne vaut pas un raccord de
leurs combats.

## Vérification des doublons

Le [bilan des décors V22](../production-archives/rec-media/v22/reports/stage_target_audit.md)
et les [candidats supplémentaires V22](../production-archives/rec-media/v22/reports/stages_extra.json)
recensent déjà ces deux assets, qui ne sont pas régénérés par ce lot :

| Candidat existant | Édition et vue | Limite conservée |
| --- | --- | --- |
| `REC_STAGE_RE0HD_ECLIPTIC_EXPRESS_MASTER_V22_01` | RE0 HD Remaster, 2016, voiture de voyageurs | Les sièges ont été redisposés dans la composition V22. Ce n’est pas la voiture-restaurant de la première apparition de Mimicry Marcus. |
| `REC_STAGE_REV2_DETENTION_CENTER_MASTER_V22_01` | Revelations 2, 2015, épisode 1, coursive des cellules ; référence PS4 | La revue V22 relève une composition devenue plus symétrique que la capture. Aucun import moteur établi. |

Les [trois décors V24](../production-archives/rec-media/v24/stages/README.md)
concernent Tyrant Room de RE HD 2015, Moon’s Donuts de RE3 Remake et le lac
Del Lago de RE4 Remake. Aucun n’est la baie du Proto-Tyrant de RE0 ni la
carrière de Revelations 2. V26 n’ajoute pas de décor.

## 1. RE0 HD Remaster — usine B4, baie de l’ascenseur est

**Édition retenue : Resident Evil 0 HD Remaster (2016).** La plateforme de la
capture principale n’est pas établie. Le roster actuel identifie son
Proto-Tyrant comme RE0 (2002) : la référence HD 2016 doit rester une variante
explicitement désignée ; elle ne certifie pas la présentation GameCube 2002.

La scène correspond à la première rencontre du Proto-Tyrant après utilisation
de la clé de l’ascenseur, dans la zone B4 du plateau pivotant. La
[fiche de la plateforme](https://www.evilresource.com/resident-evil-zero/maps/factory/factory-b4/turntable-platform)
et le [parcours HD 2016](https://www.supersoluce.com/soluce/resident-evil-zero-hd-remaster/enrico-et-le-proto-tyrant)
permettent de distinguer ce lieu de la seconde rencontre, dans le traitement
des eaux B9.

### Références et caméra

La [capture du guide TechTudo](https://www.techtudo.com.br/noticias/2016/02/saiba-como-vencer-chefe-proto-tyrant-em-resident-evil-0-hd-remaster.ghtml)
est la caméra maîtresse : elle cadre la baie pendant le combat, porte
d’ascenseur à droite et fermeture du passage arrière. Le bitmap inspecté est
un JPEG de 1 000 × 563 pixels servi par un transformateur d’images, malgré son
URL terminant en `.png`. Le cadrage de ce service mentionne 695 × 391 pixels ;
il ne s’agit pas d’un original UHD. La récupération de l’image originale non
transformée a retourné HTTP 503.

La [vue préalable du parcours Faxagate](https://www.faxagate.com/en/gaming/resident-evil-0-walkthrough-4-factory)
montre la même zone avant activation. Cette image de 1 280 × 957 contient une
carte, une flèche et une illustration de clé ajoutées par le guide. Elle aide à
vérifier le sol et les structures, sans certifier sa plateforme ou son édition,
non précisées par cette page. Ses annotations ne font pas partie du décor.

| Repère visible | Contrainte de fidélité |
| --- | --- |
| Grande porte métallique à droite | Conserver ses panneaux, son emplacement et le seuil ; pas de porte générique NEST substituée. |
| Panneau lumineux à gauche de la porte, tube rose au-dessus | Conserver leur séparation et leur position relative. |
| Portique vertical à croisillons et conduite près de la porte | Conserver la structure ; ne pas créer une passerelle supplémentaire. |
| Deux rails au sol, câble et gravats au seuil | Garder leur direction en perspective, leur position et les matériaux brun-gris corrodés. |
| Fûts du bord gauche et fermeture arrière pendant le duel | Maintenir l’état du combat de la référence principale ; ne pas recomposer librement le plateau ouvert et la baie fermée. |

### Ce qui reste à prouver

Le Proto-Tyrant masque une partie du mur et du sol arrière-gauche. Retirer le
personnage exige une reconstitution de ces pixels ; la vue préalable ne
prouve pas tous les détails de la fermeture pendant le combat. Une plaque
doit donc distinguer les repères reproduits et ces zones reconstruites.

La largeur utilisable, le cadrage de deux combattants et leur appui au sol
restent à vérifier dans le moteur. Aucune largeur de combat latérale, collision,
animation de porte ou parallaxe n’est attestée par ces deux images. Aucun
élargissement invisible du tunnel ne doit être présenté comme géométrie
originale.

### Références écartées

Le [miroir des Archives](https://les-archives-resident-evil-biohazard.fr/lieu-plateforme-de-la-plaque-pivotante-re0/)
diffuse 17 fonds propres attribués à RE Wiki. La
[galerie source](https://residentevil.fandom.com/wiki/B4F_turntable_room)
qualifie sa série RE0 de fonds extraits de **Biohazard 0 TRIAL EDITION**.
Les fichiers téléchargés mesurent 512 × 448 pixels. Leur propreté ne justifie
pas de les qualifier de fonds de la version commerciale 2002 ou du remaster
2016. Ils sont exclus des références de production de cette plaque.

## 2. Revelations 2 — carrière, façade du grand entrepôt

**Édition retenue : Resident Evil Revelations 2 (2015), épisode 3,
Judgment / Le verdict, parcours Barry et Natalia.** La plateforme de capture
du guide n’est pas précisée. La vue cible est la façade du grand entrepôt
contenant la source d’alimentation, avant la sortie du premier Dhurlga.

Les [captures natives du guide GamesRadar](https://www.gamesradar.com/resident-evil-revelations-2-collectibles-guide/27/)
documentent la façade et le passage latéral. La séquence est également décrite
dans le [parcours de la carrière](https://www.gamepressure.com/residentevilrevelations2/find-alex-judgement-barry/z274e2)
et la [fiche du Dhurlga](https://www.evilresource.com/resident-evil-revelations-2/enemies/dhurlga).
Le combat ultérieur sur la plateforme supérieure de sortie est un autre
segment, qui ne doit pas être fusionné avec cette vue.

### Références et géométrie

La caméra maîtresse est la capture frontale de 1 280 × 720 pixels où Natalia
fait face au bâtiment. Une vue latérale de même taille vérifie le passage
contre la roche et la clôture ; elle n’autorise pas à déplacer ces éléments
devant la façade.

| Repère visible | Contrainte de fidélité |
| --- | --- |
| Façade vert-gris en panneaux rectangulaires altérés | Préserver le découpage des panneaux et les niveaux horizontaux. |
| Toit bas en tôle ondulée rouillée | Conserver sa pente, son débord et la silhouette du bâtiment. |
| Grand vitrage à gauche du centre | Garder l’ouverture à sa place ; ne pas la remplacer par une porte. |
| Porte surélevée à droite et escalier métallique montant vers la droite | Conserver la pente, le palier et son support inférieur. |
| Conteneur haut au bord gauche | Conserver son occultation du bord de scène sans dupliquer l’objet. |
| Sol terreux continu devant la façade | Conserver ce support ; ne pas ajouter pont, rails, falaise ouverte ou contrebas. |
| Alcôve latérale entre roche et bâtiment, avec grillage | Utiliser l’angle complémentaire pour la vérification des matériaux et de la clôture, sans inventer une autre topologie. |

### Ce qui reste à prouver

Natalia masque la partie gauche basse de la façade et du terrain. Le HUD,
la mini-carte et la silhouette visible derrière la fenêtre doivent être
distingués du décor. Leur retrait crée des zones reconstruites ; les prises
de vue latérales ne révèlent pas nécessairement chacun de ces pixels.

Les images établissent une vue extérieure, pas tout le volume du bâtiment,
une géométrie de collision ni une scène en couches séparées. La plateforme
supérieure de sortie, initialement envisagée, reste hors du lot : aucune vue
large locale suffisante n’a été obtenue. Les captures Cheat Code Central
correspondantes ont retourné HTTP 403 ; elles n’ont pas été utilisées.

### Raccord des ennemis

La [fiche Splasher](https://www.evilresource.com/resident-evil-revelations-2/enemies/splasher)
situe cette variante de Revenant dans le parcours Barry, notamment dans la
carrière de l’épisode 3. Elle n’établit pas une apparition sur ce point précis
devant l’entrepôt. Le raccord à ce combattant resterait une **rencontre de
simulation dans une zone de son épisode**, tant qu’une preuve plus précise
n’est pas acquise.

L’[Ironhead](https://www.evilresource.com/resident-evil-revelations-2/enemies/ironhead)
appartient aux parcours Claire et Moira. Le candidat V22 de centre de
détention peut être réexaminé pour cet ennemi ; il ne faut pas transformer le
décor de la carrière de Barry en prétendue rencontre originale d’Ironhead.
Splasher, Sploder et Slinger restent des identités distinctes : le mot
« cracheur » d’un guide ne suffit pas à choisir entre elles.

De même, la [première apparition de Mimicry Marcus](https://www.evilresource.com/resident-evil-zero/enemies/mimicry-marcus)
se situe dans la voiture-restaurant du train. Ni la voiture de voyageurs V22
ni la baie du Proto-Tyrant ne clôt ce lieu de rencontre.

## Revue des plaques

Les deux sorties ont été inspectées visuellement le 14 décembre 2026 contre
leur capture principale, après vérification des quatre fichiers de référence.
Le [manifeste de contenu V27](../modules/rec-content-v27/manifest.json) conserve
les sources, les empreintes et le statut `source_guided_generated_candidate`.
Les prompts et reçus de génération sont archivés dans
[GENERATIONS.json](../production-archives/rec-media/v27/GENERATIONS.json).

| Plaque livrée | Dimensions réellement obtenues | Format | Octets | SHA-256 |
| --- | --- | --- | --- | --- |
| [Usine B4 — baie est](../modules/rec-content-v27/assets/re0hd_factory_b4_elevator_bay_v27.png) | 1 672 × 941 | PNG RGB opaque, sans canal alpha | 2 723 430 | `de869de0621faf39777226bd544502bec379c43ca1e245b356dfabab62fe9e39` |
| [Carrière — grand entrepôt](../modules/rec-content-v27/assets/rev2_quarry_storehouse_forecourt_v27.png) | 1 672 × 941 | PNG RGB opaque, sans canal alpha | 2 593 577 | `c2f23aebfae23895baba69f18e601e011c4d356840f52003b3cd5cee81ec7bdd` |

### RE0 HD — résultat observé

L’organisation visible de la caméra oblique est conservée : grande porte à
droite, panneau d’appel près du montant, tube rose au-dessus, croisillons,
conduite verticale, deux rails au sol, câble, fûts à gauche et gravats près du
seuil. Le fond reste fermé comme dans la capture du duel ; la génération
n’a pas remplacé cette fermeture par le passage ouvert de la vue Faxagate.

La lumière présente un écart visible. Le mur et le sol sont plus uniformément
lisibles ; l’ombre du portique en croisillons sur le mur arrière est fortement
atténuée, indépendamment de l’ombre du boss retiré. Le tube garde sa teinte
rose, avec un halo et un noyau lumineux redessinés. La corrosion et le grain
du béton sont plus détaillés que dans la référence compressée, mais ces
microdétails proviennent de la génération. Les marques de porte, les fûts,
la courbure du câble et les gravats ne sont pas reproduits pixel pour pixel.

Le Proto-Tyrant et la petite portion de personnage au bord inférieur droit
ont disparu. Les portions de mur et de sol qu’ils occultaient sont
reconstituées. Aucun examen de cette plaque ne permet de certifier la texture
originale située derrière le boss, les inscriptions de la porte ou les détails
que la résolution de la source ne révèle pas. La baie est reconnaissable et
la composition guidée par la source est conservée ; le résultat reste un
candidat de présentation, avec un écart d’éclairage documenté.

### Revelations 2 — résultat observé

La disposition du bâtiment est conservée : toit bas, façade en panneaux,
deux parties du grand vitrage à gauche, porte surélevée à droite, escalier
montant vers la droite, palier et supports, conteneur au bord gauche. Le pied
de l’escalier, la porte et les lignes du bâtiment gardent leurs relations
dans le cadrage. Le premier plan reste un sol terreux continu ; aucun pont,
rail ou vide de carrière n’a été ajouté. Le grillage du passage latéral n’a
pas été déplacé devant la façade.

Les matières et ombres restent brun-gris dans une lumière de fin de journée,
mais la façade, l’escalier et le terrain sont plus clairs et nettement plus
détaillés que dans la capture. Les ondulations du toit, coulures, montants de
fenêtre, plis de la toile de garde-corps et touffes d’herbe sont redessinés.
La lisibilité accrue ne prouve pas l’exactitude de ces détails.

Natalia, la créature visible derrière le vitrage, la mini-carte et le HUD sont
retirés. La façade et le sol derrière Natalia, l’intérieur sombre des fenêtres,
le terrain sous le HUD et une partie du ciel et du relief sous la mini-carte
sont donc reconstruits. Ces zones ne sont pas validées pixel pour pixel par
la vue latérale. La topologie visible de la façade est préservée ; les zones
masquées et la modification de lumière empêchent une certification 1:1.

### Statut de livraison

Les fichiers sont des plaques aplaties opaques. Aucun calque séparé de
parallaxe, masque de premier plan, volume, collision, animation de porte ou
test d’appui des combattants n’est livré avec eux. Leurs dimensions réelles
ne doivent pas être annoncées comme 4K. L’accès dans le
[module de contenu V27](../modules/rec-content-v27/index.html) est un accès de
présentation, sans nouveau stage sélectionnable dans un combat.

Les deux plaques restent `engineAdmitted: false` et `canMirror: false`.
Les quatre absences d’arène d’Opérations V26 restent ouvertes. Ni les sorties
générées ni cette revue n’autorisent à qualifier un fallback NEST de scène
originale, à transférer une scène Barry à Ironhead, ou à assimiler la variante
HD 2016 à une certification des images GameCube 2002.

## Proposition d’admission ultérieure : entrée et contrat V27

Le contrat actuel de [scripts/contract.mjs](../scripts/contract.mjs) inclut
les 52 identifiants d’arène. Le
[contrôleur de combat](../src/unified-engine-v060.js) capture le tableau
`RE_DATA.stages` au montage et vérifie l’arène ainsi que le digest lors de
l’import de replay. Ajouter des IDs au tableau tout en conservant le digest
historique présenterait une fausse compatibilité.

Pour de nouveaux IDs jouables, la voie proposée est une entrée versionnée
qui réutilise les scripts historiques intacts et possède son propre catalogue
additionnel ainsi que son contrat de pack. Elle ne fait pas partie de cette
passe de plaques et n’est pas annoncée comme implémentée.

1. Monter le catalogue V27 avant le contrôleur et le sélecteur d’arènes de
   cette nouvelle entrée. Conserver les sources de simulation, valeurs de
   combat et anciens fichiers de données à leurs octets publiés.
2. Calculer un contrat V27 à partir du digest moteur historique, des nouvelles
   données d’arènes et des composants V27 concernés. Vérifier ce contrat dans
   une recette dédiée ; ne pas réécrire une empreinte historique.
3. Conserver l’entrée actuelle pour les replays historiques. Le choix du
   lecteur doit suivre le contrat du replay, avec refus explicite d’un
   contrat inconnu. Un export V27 ne doit pas se présenter comme V26.
4. Proposer le choix réel des nouvelles arènes dans le parcours joueur, puis
   observer un duel complet utilisant leur décor. Les appuis et le cadrage
   doivent correspondre à la bande de sol validée.
5. Pour les Opérations, router les scènes V27 vers cette entrée et conserver
   les contrôles de fenêtre, origine, requête, accusé de départ, nom d’arène,
   identités, score et consommation unique du résultat. Les anciens
   checkpoints ne stockent pas d’arène : leur route, étape, graine et vie
   doivent rester intactes ; le recalcul du décor doit être documenté.
6. Vérifier rechargement, reprise, export/import de replay, refus d’un
   résultat d’une autre scène, erreurs de chargement, navigation clavier et
   manette, petit écran et texte agrandi. Une galerie de PNG ne remplace pas
   cette recette de jeu.
7. Ajouter une garde V27 séparée qui contrôle les nouveaux montages et les
   octets historiques protégés. Conserver les gardes et preuves R31–R34.
   Les images utilisées par le jeu devront être sous un dossier copié par le
   build, par exemple `modules/stages-v27/assets/`, et non uniquement dans
   `production-archives/rec-media/`.

Une variante visuelle explicite pourrait réutiliser le stage de simulation
historique avec un adaptateur de présentation réversible. Cette solution
serait plus réduite, mais n’ajouterait aucun ID d’arène canonique et ne
clôturerait pas les quatre absences d’Opérations V26. Le présent lot conserve
cette distinction.
