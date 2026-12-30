/* Operation presentation and result boundary V26. No combat rules or roster mutation. */
(function (root) {
  'use strict';

  // These are episode-level choices from the existing adapted arenas. They do
  // not establish that a specific encounter happened in the original game.
  const EPISODE_ARENAS = Object.freeze({
    'resident-evil': 'spencer_hall',
    'resident-evil-remake': 'spencer_hall',
    'resident-evil-2': 'rpd_hall',
    'resident-evil-2-remake': 'rpd_hall',
    'resident-evil-3-nemesis': 'raccoon_street',
    'resident-evil-3-remake': 'raccoon_street',
    'resident-evil-4': 'village_square',
    'resident-evil-4-remake': 'village_square',
    'resident-evil-5': 'kijuju',
    'resident-evil-6': 'edonia',
    'resident-evil-7': 'baker_house',
    'resident-evil-code-veronica': 'rockfort',
    'resident-evil-revelations': 'queen_zenobia',
    'resident-evil-village': 'dimitrescu'
  });
  const SUBJECT_ARENAS = Object.freeze({
    're1r-tyrant': 'spencer_lab',
    'recv-alexia': 'antarctic',
    're4-osmund-saddler-enemy': 'salazar_castle',
    're4r-ramon-salazar': 'salazar_castle',
    'revillage-karl-heisenberg': 'heisenberg'
  });
  const NOTES = Object.freeze({
    scenario: 'Arène du dossier existant ; combat et décor adaptés en 2D.',
    episode: 'Arène du même épisode ; rencontre de simulation.',
    unresolved: 'Arène de simulation inter-épisodes : le lieu de ce sujet reste à compléter.',
    free: 'Parcours de simulation : les épisodes peuvent se croiser.'
  });

  function create(data, mappings = {}) {
    const fighters = new Map(data.fighters.map(fighter => [fighter.uid, fighter]));
    const stages = new Map(data.stages.map(stage => [stage.id, stage]));
    const fixed = {
      apex: {...mappings.apex},
      family: {...mappings.family},
      uroboros: {...mappings.uroboros}
    };
    const documented = {...fixed.apex, ...fixed.family, ...fixed.uroboros};

    function select(mode, uid, index = 0) {
      const fighter = fighters.get(uid);
      if (!fighter || !Number.isInteger(index) || index < 0) throw Error('Rencontre inconnue');
      let id, kind = 'free';
      if (mode === 'apex' || mode === 'uroboros') {
        id = fixed[mode][uid];
        if (!id) throw Error('Arène du protocole fixe manquante');
        kind = 'scenario';
      } else if (mode === 'family') {
        id = fixed.family[uid] || 'baker_house';
        kind = fixed.family[uid] ? 'scenario' : 'episode';
      } else if (mode === 'boss') {
        id = documented[uid];
        if (id) kind = 'scenario';
        else {
          id = SUBJECT_ARENAS[uid] || EPISODE_ARENAS[fighter.game];
          kind = id ? 'episode' : 'unresolved';
          // A single, explicitly labelled training scene is preferable to an
          // unrelated stage silently selected by the encounter's array index.
          if (!id) id = 'nest';
        }
      } else if (mode === 'arcade' || mode === 'survival') {
        id = data.stages[index % data.stages.length]?.id;
      } else throw Error('Protocole inconnu');
      const stage = stages.get(id);
      if (!stage) throw Error('Arène requise indisponible : ' + id);
      return Object.freeze({id, name: stage.name, kind, note: NOTES[kind],
        opponent: uid, episode: fighter.ep, stage});
    }

    function describe(route, mode) {
      return route.map((uid, index) => {
        const scene = select(mode, uid, index);
        return {uid, name: fighters.get(uid).name, episode: scene.episode,
          stage: scene.id, stageName: scene.name, kind: scene.kind, note: scene.note};
      });
    }
    return Object.freeze({select, describe});
  }

  function acceptsResult(packet, expected) {
    if (!packet || typeof packet !== 'object' || Array.isArray(packet) || !expected?.started
        || packet.type !== 'cqc-versus-result' || packet.version !== '0.53'
        || packet.requestId !== expected.requestId || packet.stage !== expected.stageName
        || ![0, 1].includes(packet.winnerSlot)) return false;
    const winner = packet.winnerSlot === 0 ? expected.player : expected.opponent;
    const loser = packet.winnerSlot === 0 ? expected.opponent : expected.player;
    if (packet.winner !== winner || packet.loser !== loser
        || !Number.isFinite(packet.life) || !Number.isFinite(packet.maxLife)
        || packet.maxLife <= 0 || packet.maxLife > 10000
        || packet.life <= 0 || packet.life > packet.maxLife) return false;
    // Operations always request a single winning round. A stale multi-round
    // duel must not advance this checkpoint even when the pair is identical.
    if (!Array.isArray(packet.rounds) || packet.rounds.length !== 2
        || packet.rounds[packet.winnerSlot] !== 1 || packet.rounds[1 - packet.winnerSlot] !== 0) return false;
    return true;
  }

  root.RE_OPERATION_SCENES_V26 = Object.freeze({version: '26.1', create, acceptsResult});
})(typeof window === 'undefined' ? globalThis : window);
