# V26 — Boss Rush : lieux, progression et reprise

## Point de départ vérifié

Base examinée : `9c41502be58b534d18ec66071106dd3083e01cc1` du dépôt `darknigthmare/resident-evil-bow-protocol`. Le Boss Rush existait déjà dans [Opérations](../operations.html?mode=boss) : dix boss, un vrai duel par rencontre, records et points de reprise. V26 améliore ce parcours ; aucun second mode Boss Rush n’est créé.

L’ancien contrôleur choisissait l’arène du Boss Rush avec `stages[(index + 5) % stages.length]`, indépendamment de l’adversaire. Il acceptait aussi un résultat portant la bonne requête et les bons personnages sans vérifier son arène. La recette V26 exécute les octets de la page publiée dans un fichier temporaire et reproduit précisément ce second défaut : un résultat d’une autre arène accordait une victoire.

## Résultat joueur

- Le Boss Rush privilégie maintenant le lieu déjà associé à l’identité dans les parcours Apex, Family et Uroboros.
- Les autres boss utilisent une arène du même épisode lorsque le jeu en possède une. L’écran indique qu’il s’agit d’une rencontre adaptée.
- L’adversaire, son épisode, l’arène et le statut de la scène apparaissent au-dessus du combat. Le parcours complet reste consultable et distingue les adversaires vaincus de la rencontre en cours.
- Un départ sans réponse, une erreur du moteur ou un rechargement du cadre propose **Relancer le duel**. La nouvelle requête garde l’adversaire, l’étape, la graine et les ressources de départ ; elle invalide les réponses de l’ancienne session.
- Après un retour depuis le cache de navigation, la page revient à la sélection avec le point de reprise conservé. La reprise reste volontaire ; un duel interrompu recommence depuis son début.
- Le résultat est consommé une seule fois après confirmation du départ. Le contrôleur vérifie la fenêtre émettrice, l’origine, la requête, la version du protocole, l’arène, les deux identités, le côté gagnant, la vie et le score d’une seule manche.

Le comportement de défaite reste celui du parcours publié : l’essai se termine. La relance technique n’accorde ni nouvelle vie après une défaite, ni victoire, ni progression supplémentaire.

## Portée de la correspondance des lieux

Le roster courant marque **67 profils comme boss**. Leur classification V26 est la suivante :

| Correspondance | Profils | Qualification |
| --- | ---: | --- |
| Lieu déjà associé au sujet dans un parcours existant | 28 | Réutilisation de l’association existante, sans nouvelle certification graphique. |
| Arène adaptée du même épisode | 35 | Correspondance d’épisode ; pas de certification d’une rencontre canonique à cet endroit. |
| Aucun lieu de l’épisode disponible | 4 | Simulation inter-épisodes explicitement annoncée. |

Les quatre cas restants sont Proto-Tyrant et Mimicry Marcus de RE0, Splasher et Ironhead de Revelations 2. Ils restent jouables ; une scène d’entraînement existante est signalée comme substitution. Le code ne prétend pas avoir créé leurs lieux d’origine.

Les **34 associations** issues des trois parcours fixes comprennent également six sujets que le roster actuel ne marque pas comme boss. Leur présence dans la table ne les ajoute pas au pool Boss Rush. La sélection conserve dix boss distincts et exclut le personnage contrôlé. Les trois parcours fixes gardent exactement leur ordre, y compris les duels miroirs.

Les champs `scope`, `representation` et `credit` des [arènes existantes](../data/roster.json) décrivent des adaptations générées. Cette correction améliore la cohérence du choix de lieu ; elle ne livre pas de nouvelle géométrie, de parallaxe supplémentaire ni de fidélité artistique globale 1:1.

## Frontière technique et compatibilité

Le [nouveau contrôleur](../modules/operations-v26/controller.js) est monté dans la page Opérations avec le [sélecteur de scènes et validateur de résultats](../modules/operations-v26/scenes.js) et une [feuille de présentation dédiée](../modules/operations-v26/presentation.css).

Les fichiers suivants restent **octet pour octet identiques** à la base :

- `src/operations.js` : contrôleur publié conservé.
- `src/operation-vault-v061.js` : schéma, contrôles d’import et protection du point de reprise.
- `src/unified-engine-v060.js` et `src/combat-foundation-v060.js` : règles, pas de simulation et combat.
- `src/runtime-contract.js` : contrat des duels et replays publiés.

L’iframe continue d’utiliser `modules/versus.html?embed=battle` et le protocole `cqc-versus-*`. Le champ `stage` du résultat publié contient le **nom de l’arène**, tandis que la configuration de départ contient son identifiant ; le validateur tient compte de cette distinction.

Les anciens points de reprise restent importables avec le même schéma. Identité, route, étape, graine, difficulté, conclusions et vie sont conservées. Les points de reprise publiés ne stockent pas une liste d’arènes : lors de la reprise d’un ancien Boss Rush, V26 recalcule donc le lieu selon la nouvelle correspondance. Cela corrige aussi les anciennes associations arbitraires ; cela ne prétend pas conserver le mauvais décor d’un ancien duel interrompu.

La vie est toujours restaurée entre les boss. Survie conserve sa règle existante de soin de 12 % après victoire. La fin et la défaite écrivent toujours le marqueur terminal qui empêche la résurrection du point de reprise précédent. Les sauvegardes Dossiers ne sont pas modifiées par ce parcours.

## Recette exécutée

```sh
node tests/verify-operations-v26.mjs
```

La recette [V26](../tests/verify-operations-v26.mjs) écrit son rapport courant dans `qa-v26/operations-domain.json`, sans réécrire les preuves historiques. **16 groupes réussis, zéro échec** sur le contrôleur livré lors de cette validation.

Elle comprend la reproduction du défaut antérieur, la conservation de cinq fichiers protégés, les trois routes fixes pour les 115 sélections, l’unicité des dix boss, les correspondances d’arènes, les scènes non disponibles, les résultats invalides, la consommation unique, les erreurs et deux types de délais de chargement, le rechargement du cadre, la reprise après interruption, les marqueurs de fin/défaite et un duel réellement résolu par le moteur.

Dans ce dernier scénario, Gatling Gun Majini affronte Adjule dans `re5_060_adjule`. L’IA du joueur est activée face à un adversaire immobile pour terminer le scénario par les vraies décisions, attaques et collisions ; aucune vie, aucun vainqueur et aucun résultat de combat n’est injecté. Le résultat fait avancer Opérations, puis le replay produit est relu par le moteur inchangé avec la même issue.

Les tests de rejet utilisent volontairement des messages synthétiques. Les événements de cache de navigation sont simulés dans cette recette. Le harnais utilise un DOM contrôlé et Canvas natif : il ne remplace pas une recette navigateur. Le checkout de travail omet des images volumineuses ; cette exécution de logique ne certifie pas le chargement complet des médias ou leur fidélité visuelle. La recette navigateur d’intégration V26 fournit sa propre preuve et ses limites.

## Guides et sources de travail

Les guides `game-ui-ux`, `input-systems` et `save-systems` ont été lus intégralement à la révision gamedev indiquée dans [le guide du projet](GAMEDEV_GUIDANCE.md). Leur application porte ici sur la navigation, la fin des attentes, les frontières de session et la conservation des données. Aucune API d’un autre moteur n’a été introduite.

Sources primaires de cette évolution : [contrôleur publié](../src/operations.js), [vault publié](../src/operation-vault-v061.js), [protocole réel du duel](../src/unified-engine-v060.js), [roster et arènes](../data/roster.json), [bible appliquée](combat-bible/README.md) et [extension 01](combat-bible/EXTENSION_01_APPLICATION.md). Les assertions artistiques non démontrées de ces documents restent ouvertes.
