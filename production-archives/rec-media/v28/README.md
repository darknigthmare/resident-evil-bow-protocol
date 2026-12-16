# Resident Evil Combat — personnages, costumes et décors V28

Base : `714d78156c9aac5898a10669642af50a4267df83`, après la livraison V27 et sa preuve Chromium. Lot du 14 décembre 2026, dans la même PR nº 31.

## Contenu livré

**Six nouveaux PNG indépendants, pour 11 135 004 octets** : deux personnages, deux costumes et deux décors. Les huit PNG V27 et leurs registres, preuves et recettes restent inchangés.

| Catégorie | Identité et édition | Portée du fichier |
| --- | --- | --- |
| Personnage | Valerie Harmon — Resident Evil Resistance, 2020 | Pose entière du manuel Capcom : sweat jaune, lunettes, sac, tresse, jean retroussé et chaussures |
| Personnage | Tyrone Henry — Resident Evil Resistance, 2020 | Pose entière du manuel Capcom : chemise à carreaux bleu-vert, pantalon à bande latérale et baskets |
| Costume | Leon — 98′, DLC du remake RE2 de 2019 | Modèle anguleux et textures volontairement peu détaillées, visée à deux mains et chaussures entières |
| Costume | Ashley — Armor, remake RE4 de 2023 | Visière relevée, visage visible, petit plumet rouge, armure gravée, mains aux hanches, sabatons et éperons |
| Décor | RE0 HD Remaster, 2016 — Ecliptic Express, voiture-restaurant 2F | Caméra de la première rencontre Mimicry Marcus ; Rebecca et Mimicry retirés, régions cachées reconstruites |
| Décor | Revelations 2, épisode 3 Claire/Moira — couloir supérieur de l’usine, porte bleue | État après l’embuscade ; Moira et HUD retirés, régions cachées reconstruites |

Les quatre sprites sont des PNG RGBA 1024×1536. Les deux décors sont des PNG RGB 1672×941 ; ce ratio est proche de 16:9, sans être mathématiquement identique. Les six fichiers livrés conservent les octets issus du générateur, sans recadrage, redimensionnement, miroir ni retouche après génération.

## Accès dans le projet

**Centre DEV → Image et animation → Personnages, costumes et décors — V28** ouvre l’[atelier partagé](../../../modules/rec-content-v27/index.html?lot=V28). Le sélecteur permet de retrouver V27 dans la même interface. Les anciennes URL sans paramètre `lot` restent V27.

L’atelier présente l’image entière, ses références, son édition et ses limites. Il propose les catégories, la recherche, les fonds clair/sombre/damier, le PNG original et une sélection partageable par URL. Le changement de lot libère l’ancienne image et invalide ses réponses en attente. Seuls les deux profils connus sont acceptés ; le registre choisi doit correspondre au profil. L’empreinte, la taille et les dimensions sont contrôlées avant affichage.

V28 apporte uniquement son registre et ses six PNG dans `modules/rec-content-v28/`. Il réutilise la présentation V27. Le budget reste limité à une image décodée dans l’atelier ; aucune duplication complète de l’application n’est introduite.

## Sélection, références et défauts conservés au suivi

Neuf tentatives ont produit huit PNG ; six sont retenus. Les deux sorties de January sont écartées, et Leon Classic Police n’a produit aucun fichier.

**January Van Sant reste manquante.** Son tatouage d’avant-bras doit porter « Dreams are wild creatures. ». La première sortie et sa correction changent les mots ou les glyphes ; la petite typographie du tee-shirt reste également altérée. Les deux tentatives et leurs empreintes sont conservées dans le journal, mais aucun PNG de January n’est enregistré, déployé ou compté comme livré. Le rejet porte sur ces écarts vérifiés ; la transparence réelle des fichiers ne présentait pas de fond opaque massif.

**Leon RE2R Classic Police reste manquant.** L’outil a refusé la génération en sortie (`moderation_blocked`, catégorie `other`, requête `95f9a9db-340b-46b6-b3bb-cf3b78bab266`). Aucun PNG ni seconde tentative n’est présenté comme un résultat. Le blocage V27 de Leon Arklay Sheriff et la vérification du badge commercial de Jake Edonia restent ouverts.

Les références de Valerie et Tyrone proviennent du manuel officiel Capcom. Pour les costumes, les captures de galerie ou du menu Extras déterminent la pose et le modèle ; la capture Steam de Leon 98′ corrobore l’édition. Le manuel Capcom de RE4 décrit le système de costumes mais ne nomme pas Armor : ce nom est attesté par le menu Extras photographié.

Les deux décors gardent leur caméra native de référence. L’allée de RE0 et le couloir de REV2 reculent en profondeur ; ils ne prouvent pas la largeur latérale nécessaire à un combat 2D. Le mobilier n’est pas retiré pour simuler cette largeur. Les quatre raccords de scène manquants des Opérations V26 restent ouverts : Proto-Tyrant, Mimicry Marcus, Splasher et Ironhead.

## Portée de la fidélité

La revue indépendante confirme les silhouettes, poses, équipements et grands repères conservés, avec des limites explicitement consignées. Les visages, petites inscriptions, gravures, textures et lumières restent reconstruits. Les régions de décor auparavant masquées par les personnages ou le HUD sont des complétions générées. Les fichiers restent des **candidats statiques guidés par source**, sans certificat artistique 1:1, frame native, animation ou admission au combat.

Aucun nouveau combattant jouable, stageID, moveset, masque de premier plan, collision ou parallaxe n’est déclaré achevé par ces PNG. L’absence de ces variantes est établie dans les inventaires et fichiers nominatifs inspectés ; l’absence absolue dans les packs historiques V3/V4 n’est pas certifiée.

## Traçabilité

- [Manifeste complet et manquants](ASSET_MANIFEST_V28.json), [registre utilisé par l’atelier](../../../modules/rec-content-v28/manifest.json).
- [Prompts exacts, tentatives et sélection](GENERATIONS.json) : `selected` détermine la livraison, indépendamment de la réussite de génération.
- Recherches [personnages](research/CHARACTERS.json), [costumes](research/COSTUMES.json) et [décors](research/STAGES.json), avec sources, empreintes et réserves chronologiques.
- Revues indépendantes [personnages](reports/INDEPENDENT_CHARACTERS.json), [costumes](reports/INDEPENDENT_COSTUMES.json) et [décors](reports/INDEPENDENT_STAGES.json).
- [Qualification détaillée des deux scènes](../../../docs/STAGES_V28.md).

Les images natives de référence ne sont pas redistribuées. Les compositions de comparaison citées dans les rapports sont des aides de revue locales ; elles ne sont ni des assets runtime ni des captures Chromium. Les rapports distinguent le décodage Pillow, l’inspection de composition et la preuve navigateur attendue sur les octets originaux.

## Validation reproductible

```sh
python3 scripts/assemble-v28.py --check
node --test tests/rec-content-v27.test.mjs tests/rec-content-v28.test.mjs
node scripts/verify-v27-content.mjs --report=qa-v27/v28-regression/content-source.json
node scripts/verify-v28-content.mjs --report=qa-v28/content-source.json
npm run build
node scripts/verify-v27-content.mjs --dist=dist --report=qa-v27/v28-regression/content-build.json
node scripts/verify-v28-content.mjs --dist=dist --report=qa-v28/content-build.json
node tests/browser-v27-integration.mjs --root=dist --report=qa-v27/v28-regression/browser.json
node tests/browser-v28-integration.mjs --root=dist --report=qa-v28/browser.json
```

Le workflow dédié `.github/workflows/content-v28.yml` utilise un checkout complet et exécute les recettes originales V27 ainsi que les nouvelles vérifications V28. Les preuves appartiennent au SHA testé : huit groupes Chromium V27 et treize V28, dont sélection, transparence, erreurs, changement de lot, réponses tardives et retour réel d’historique.

Le checkout local clairsemé ne permet pas de revendiquer le build ou Chromium ; ces preuves doivent venir de la CI complète. Les rapports de régression V27 vont dans `qa-v27/v28-regression/`, sans réécriture des preuves historiques. Les dix-huit fichiers scellés moteur/sauvegarde/replay/roster/gardes et les ressources publiées V27 sont comparés à la base. La garde globale R34 conserve son blocage préexistant : aucune empreinte attendue ni règle historique n’est assouplie.

