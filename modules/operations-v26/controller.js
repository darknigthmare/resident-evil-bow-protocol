/* Operations V26: existing duel protocol, checkpoint schema and combat rules.
 * Derived from src/operations.js at 9c41502; that published controller is retained.
 */
(() => {
  'use strict';
  const D = window.RE_DATA, $ = selector => document.querySelector(selector);
  const F = D.fighters, S = D.stages, UROBOROS = D.protocols.uroboros;
  const APEX_IDS = ['re2r-super-tyrant', 're3r-stage-2-nemesis', 're3r-stage-3-nemesis', 're4r-del-lago', 're4r-garrador', 're4r-iron-maiden', 're4r-ramon-salazar-mutated', 're4r-osmund-saddler-mutated', 'revillage-mutated-dimitrescu', 'revillage-mutated-moreau', 'revillage-mutated-heisenberg', 're6-ustanak'];
  const FAMILY_IDS = ['re7-mia-winters-infected', 're7-jack-baker', 're7-jack-baker-scissor', 're7-marguerite-baker', 're7-lucas-baker', 're7-eveline', 're7-jack-baker-mutated', 're7-jack-baker-swamp-man', 're7-marguerite-baker-mutated', 're7-lucas-baker-mutated', 're7-eveline-final', 're7-fumer', 're7-mama-mold', 're7-little-crawler'];
  const FAMILY_STAGES = {'re7-mia-winters-infected': 'guest_house_attic_2017', 're7-jack-baker': 'baker_garage_2017', 're7-jack-baker-scissor': 'processing_area_morgue_2017', 're7-marguerite-baker': 'old_house_lantern_2017', 're7-lucas-baker': 'testing_area_2017', 're7-eveline': 'eveline_corridor_2017'};
  const APEX_STAGES = {'re2r-super-tyrant': 'nest_escape_2019', 're3r-stage-2-nemesis': 'clock_tower_plaza_2020', 're3r-stage-3-nemesis': 'nest2_weapon_test_2020', 're4r-del-lago': 'village_lake_2023', 're4r-garrador': 'castle_dungeon_2023', 're4r-iron-maiden': 'specimen_storage_2023', 're4r-ramon-salazar-mutated': 'ancient_chantry_2023', 're4r-osmund-saddler-mutated': 'island_docks_2023', 'revillage-mutated-dimitrescu': 'dimitrescu_battlements_2021', 'revillage-mutated-moreau': 'moreau_reservoir_2021', 'revillage-mutated-heisenberg': 'heisenberg_yard_2021', 're6-ustanak': 'edonia_crash_2012'};
  const scenes = RE_OPERATION_SCENES_V26.create(D, {apex: APEX_STAGES, family: FAMILY_STAGES, uroboros: UROBOROS.stages});
  const modes = {
    arcade: {title: 'ARCADE', description: 'Huit rencontres successives. Une réserve de vie complète à chaque duel ; une seule manche pour passer au suivant.'},
    survival: {title: 'SURVIE', description: 'Enchaînez les spécimens avec la vie conservée entre les duels. Chaque victoire restaure 12 % de votre réserve maximale. Le record reste enregistré sur cet appareil.'},
    boss: {title: 'BOSS RUSH', description: 'Dix confrontations contre les boss disponibles, avec les arènes de leurs dossiers lorsqu’elles existent. Une seule manche et une vie complète à chaque rencontre.'},
    apex: {title: 'APEX MUTATION', description: 'Douze formes terminales dans un parcours fixe. Chaque adversaire ouvre sa chambre d’origine et conserve sa phase, son agent et ses techniques propres.'},
    family: {title: 'E-001 FAMILY PROTOCOL', description: 'Quatorze sujets de Dulvey, séparés par incarnation.'},
    uroboros: {title: UROBOROS.title, description: UROBOROS.description}
  };
  const recordKey = 're.bow.operations.records/1';
  let records = {}, storagePort;
  try { storagePort = localStorage; }
  catch { storagePort = {getItem() { throw Error('Stockage inaccessible'); }, setItem() { throw Error('Stockage inaccessible'); }}; }
  try {
    const raw = JSON.parse(storagePort.getItem(recordKey) || '{}');
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      for (const [key, record] of Object.entries(raw)) {
        if (/^(arcade|survival|boss|family|apex|uroboros)\|(recruit|normal|veteran|legend)$/.test(key)
            && record && Number.isInteger(record.wins) && record.wins >= 0 && record.wins <= 1000000
            && typeof record.name === 'string' && record.name.length < 160 && F.some(f => f.uid === record.uid)) records[key] = record;
      }
    }
  } catch {}

  const vault = RE_OPERATION_VAULT.create(storagePort, D, RE_RUNTIME_CONTRACT.digest,
    {family: FAMILY_IDS, apex: APEX_IDS, uroboros: UROBOROS.ids});
  const modeSelect = $('#runMode'), fighterSelect = $('#runFighter'), frame = $('#combatFrame');
  let vaultHead = vault.getHead(), savingError = '', importEpoch = 0, volatileCheckpoint = null;
  let run = null, ready = false, parked = false, pingTimer = null, handshakeTimer = null, waitingTimer = null, frameDocument = null;
  let rejectedResults = 0, recoveries = 0, heldConfirm = false, focusWhenReleased = false;
  const targetOrigin = location.origin && location.origin !== 'null' ? location.origin : '*';

  function storageNotice(message) { $('#checkpointStatus').textContent = message; }
  function showCheckpoint() {
    const cp = vaultHead.value;
    $('#resumeRun').hidden = !cp;
    $('#resumeRun').disabled = !!run;
    $('#reloadCheckpoint').disabled = !!run;
    $('#importRun').disabled = !!run;
    $('#exportRun').disabled = !cp && !volatileCheckpoint;
    $('#savedRun').textContent = cp ? modes[cp.mode].title + ' / ' + F.find(f => f.uid === cp.uid).name
      + ' · RENCONTRE ' + (cp.index + 1) + ' · ' + Math.round(cp.health * 100) + ' %' : 'AUCUN PARCOURS SUSPENDU';
    $('#launchRunLabel').textContent = cp ? 'NOUVEAU PARCOURS — REMPLACER LA REPRISE' : 'LANCER LE PROTOCOLE';
    storageNotice(savingError || (vaultHead.recovered ? 'Copie de secours récupérée.'
      : vaultHead.unavailable ? 'Stockage indisponible : utilisez l’export pour conserver votre parcours.'
      : vaultHead.errors.length ? vaultHead.errors.join(' / ')
      : cp ? 'Dernière étape validée conservée. Un combat interrompu reprend depuis son début.'
      : 'Les étapes validées sont enregistrées automatiquement.'));
  }
  function persistCheckpoint() {
    if (!run) return;
    const value = run.finished ? null : {contract: RE_RUNTIME_CONTRACT.digest, mode: run.mode, uid: run.fighter.uid,
      difficulty: run.difficulty, finishers: run.finishers, route: run.route.slice(), index: run.wins,
      wins: run.wins, health: run.health, seed: run.seed, savedAt: new Date().toISOString()};
    const result = vault.save(value);
    if (result.ok) { vaultHead = vault.getHead(); volatileCheckpoint = null; savingError = ''; }
    else { savingError = result.message; if (value) volatileCheckpoint = value; }
    showCheckpoint();
  }
  function exportCheckpoint() {
    if (volatileCheckpoint) {
      const payload = volatileCheckpoint;
      return JSON.stringify({format: RE_OPERATION_VAULT.FORMAT, revision: 0,
        checksum: RE_OPERATION_VAULT.checksum(JSON.stringify(payload)), payload}, null, 2);
    }
    return vault.exportText();
  }
  function importCheckpoint(text) {
    const result = vault.importText(text);
    if (!result.ok) throw Error(result.message);
    importEpoch++; vaultHead = vault.getHead(); volatileCheckpoint = null; savingError = '';
    if (run) leave();
    showCheckpoint();
    return vaultHead.value;
  }
  function resumeCheckpoint() {
    if (run) return false;
    vaultHead = vault.adopt();
    const cp = vaultHead.value;
    if (!cp) { showCheckpoint(); return false; }
    savingError = '';
    run = {...cp, fighter: F.find(f => f.uid === cp.uid), pending: false, finished: false,
      started: false, sessionStatus: 'loading', requestId: null};
    openRun();
    return true;
  }

  for (const fighter of F) {
    const option = document.createElement('option'); option.value = fighter.uid;
    option.textContent = `${fighter.name} · ${fighter.source}`; fighterSelect.append(option);
  }
  const params = new URLSearchParams(location.search);
  modeSelect.value = modes[params.get('mode')] ? params.get('mode') : 'arcade';
  if (F.some(f => f.uid === params.get('uid'))) fighterSelect.value = params.get('uid');
  function showSetup() {
    const mode = modeSelect.value, info = modes[mode], fighter = F.find(f => f.uid === fighterSelect.value) || F[0];
    $('#operationTitle').textContent = info.title; $('#operationDescription').textContent = info.description;
    $('#selectedSprite').src = fighter.sprite; $('#selectedSprite').alt = fighter.name + ' — ' + fighter.ep;
    $('#selectedName').textContent = fighter.name; $('#selectedEpisode').textContent = fighter.ep;
    const canonical = Object.values(fighter.combat?.moves || {}).filter(move => move.evidence === 'canonical').length;
    $('#selectedRole').textContent = (fighter.combat?.role || fighter.role) + ' / ' + fighter.bioAgent
      + '\nLORE AUDITÉ · 10 TECHNIQUES · ' + canonical + ' CANONIQUES';
    const fixed = ['family', 'apex', 'uroboros'].includes(mode), preview = $('#routePreview');
    if (fixed) {
      const route = routeFor(mode, fighter.uid);
      preview.textContent = route.length + ' RENCONTRES · ORDRE FIXE (duel miroir conservé)\n'
        + route.map(uid => F.find(f => f.uid === uid).name).join(' → ');
    } else preview.textContent = mode === 'boss'
      ? 'Dix boss distincts. L’ordre complet et les arènes sont affichés dès le lancement. Les lieux encore manquants sont signalés comme simulations.'
      : 'Parcours aléatoire ; les résultats proviennent du moteur de combat.';
    const record = records[mode + '|' + $('#runDifficulty').value];
    $('#record').textContent = record ? `MEILLEUR RÉSULTAT · ${record.wins} victoire${record.wins > 1 ? 's' : ''} · ${record.name}` : 'AUCUN RÉSULTAT ENREGISTRÉ';
  }
  for (const selector of ['#runMode', '#runFighter', '#runDifficulty']) $(selector).addEventListener('change', showSetup);
  function shuffle(values) {
    const copy = values.slice();
    for (let index = copy.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1)); [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
  }
  function routeFor(mode, uid) {
    const fixed = mode === 'uroboros' ? UROBOROS.ids : mode === 'family' ? FAMILY_IDS : mode === 'apex' ? APEX_IDS : null;
    if (fixed) {
      if (fixed.some(id => !F.some(fighter => fighter.uid === id))) throw Error('Dossier requis manquant');
      return fixed.slice();
    }
    const pool = F.filter(fighter => fighter.uid !== uid && (mode !== 'boss' || fighter.boss));
    if (!pool.length) throw Error('Aucun adversaire disponible');
    const count = mode === 'boss' ? Math.min(10, pool.length) : mode === 'arcade' ? 8 : Math.max(pool.length, 8);
    const entries = shuffle(pool);
    return Array.from({length: count}, (_, index) => entries[index % entries.length].uid);
  }

  function post(type, data = {}) { frame.contentWindow?.postMessage({type, ...data}, targetOrigin); }
  function stopWaiting() { clearTimeout(waitingTimer); waitingTimer = null; }
  function stopPinging() {
    clearInterval(pingTimer); clearTimeout(handshakeTimer); pingTimer = null; handshakeTimer = null;
  }
  function beginHandshake() {
    stopPinging();
    if (!run || parked || run.sessionStatus !== 'loading') return;
    post('cqc-versus-ping'); pingTimer = setInterval(() => post('cqc-versus-ping'), 500);
    const waitingRun = run;
    handshakeTimer = setTimeout(() => {
      if (!ready && run === waitingRun && run.sessionStatus === 'loading') {
        stopPinging();
        interruptSession('La chambre de combat ne répond pas. Relancez son chargement ; votre parcours est conservé.');
      }
    }, 12000);
  }
  function interruptSession(message) {
    if (!run || run.finished || run.sessionStatus === 'between') return;
    stopWaiting(); focusWhenReleased = false;
    run.pending = false; run.started = false; run.requestId = null; run.sessionStatus = 'recoverable';
    post('cqc-versus-abort');
    $('#runStatus').textContent = message;
    $('#recoverFightV26').hidden = false;
    $('#recoverFightV26').disabled = false;
    $('#recoverFightV26').focus();
  }
  function observeFrameDocument() {
    let current;
    try { current = frame.contentDocument; } catch { current = null; }
    if (current && frameDocument && current !== frameDocument) {
      ready = false;
      if (run?.pending || run?.started) {
        interruptSession('La chambre a été rechargée. Relancez le duel depuis son début ; les victoires précédentes sont conservées.');
      }
    }
    if (current) frameDocument = current;
  }
  frame.addEventListener('load', () => {
    if (!frame.getAttribute('src') || parked) return;
    observeFrameDocument();
    if (!ready) beginHandshake();
  });
  function openRun() {
    importEpoch++; parked = false;
    $('#setup').hidden = true; $('#run').hidden = false; $('#runResult').hidden = true;
    $('#recoverFightV26').hidden = true; frame.hidden = false;
    updateRun(); showCheckpoint();
    if (!heldConfirm) $('#leaveRun').focus();
    if (!frame.getAttribute('src')) {
      ready = false; frameDocument = null; frame.src = 'modules/versus.html?embed=battle'; beginHandshake();
    } else if (ready) startMatch();
    else beginHandshake();
    $('#run').scrollIntoView({behavior: 'auto'});
  }
  function updateRun() {
    if (!run) return;
    $('#runLabel').textContent = modes[run.mode].title + ' / ' + run.fighter.name;
    $('#runProgress').textContent = run.mode === 'survival'
      ? `SÉRIE ${run.wins} · RENCONTRE ${run.wins + 1}`
      : `RENCONTRE ${Math.min(run.index + 1, run.route.length)} / ${run.route.length}`;
    $('#runHealth').value = run.health; $('#runHealthText').textContent = Math.round(run.health * 100) + ' %';
    document.querySelector('.run-health').dataset.state = run.health > .60 ? 'FINE' : run.health > .35 ? 'CAUTION' : 'DANGER';
    const uid = run.route[run.index % run.route.length], opponent = F.find(fighter => fighter.uid === uid);
    const scene = scenes.select(run.mode, uid, run.index);
    $('#encounterNameV26').textContent = opponent.name + ' · ' + opponent.ep;
    $('#encounterArenaV26').textContent = scene.name;
    $('#encounterScopeV26').textContent = scene.note;
    const list = $('#runRouteV26'); list.replaceChildren();
    for (const [index, item] of scenes.describe(run.route, run.mode).entries()) {
      const row = document.createElement('li');
      const completed = run.mode === 'survival' ? index < run.wins % run.route.length : index < run.wins;
      if (completed) row.dataset.state = 'complete';
      else if (index === run.index % run.route.length && !run.finished) row.setAttribute('aria-current', 'step');
      row.textContent = (completed ? 'VALIDÉ · ' : '') + item.name + ' · ' + item.episode + '\n' + item.stageName;
      if (item.kind === 'unresolved') row.textContent += ' · lieu d’origine à compléter';
      list.append(row);
    }
  }
  function requestFocus() {
    if (heldConfirm) { focusWhenReleased = true; return; }
    if (!parked && run?.started && run.pending) frame.focus();
  }
  function startMatch() {
    if (!run || !ready || parked || run.pending || run.finished || run.sessionStatus === 'between') return;
    const uid = run.route[run.index % run.route.length], opponent = F.find(fighter => fighter.uid === uid);
    let scene;
    try { scene = scenes.select(run.mode, uid, run.index); }
    catch (error) { interruptSession(error.message); return; }
    run.requestId = 're-v26-' + (window.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2));
    run.pending = true; run.started = false; run.finished = false; run.sessionStatus = 'starting'; run.encounter = scene;
    const requestId = run.requestId;
    $('#runResult').hidden = true; $('#recoverFightV26').hidden = true; frame.hidden = false;
    $('#runStatus').textContent = `Préparation : ${run.fighter.name} / ${opponent.name}`;
    updateRun(); persistCheckpoint();
    post('cqc-versus-start', {config: {p1: run.fighter.uid, p2: uid, stage: scene.id, mode: 'cpu', rounds: 1, seconds: 99,
      difficulty: run.difficulty, aiProfile: ['boss', 'apex', 'family', 'uroboros'].includes(run.mode) ? 'boss' : 'balanced',
      finishers: run.finishers, source: 're-operations', seed: (run.seed + Math.imul(run.index, 2654435761)) >>> 0,
      requestId, match: run.index + 1, route: run.mode, startHealthRatio: run.health}});
    stopWaiting();
    waitingTimer = setTimeout(() => {
      if (run?.requestId === requestId && run.pending && !run.started) {
        interruptSession('Le moteur n’a pas confirmé le départ. Vous pouvez relancer ce duel sans perdre votre parcours.');
      }
    }, 12000);
  }
  function recoverMatch() {
    if (!run || run.finished || run.pending || run.sessionStatus !== 'recoverable') return false;
    recoveries++; run.sessionStatus = 'loading'; $('#recoverFightV26').disabled = true;
    if (ready) startMatch();
    else {
      frame.src = 'modules/versus.html?embed=battle&operationReload=' + recoveries;
      beginHandshake();
    }
    return true;
  }
  function startRun(event) {
    event?.preventDefault();
    if (run) return;
    const mode = modeSelect.value, fighter = F.find(value => value.uid === fighterSelect.value);
    if (!modes[mode] || !fighter) return;
    run = {mode, fighter, difficulty: $('#runDifficulty').value, finishers: $('#runFinishers').value,
      route: routeFor(mode, fighter.uid), index: 0, wins: 0, health: 1,
      seed: Math.floor(Math.random() * 4294967296) >>> 0, pending: false, finished: false,
      started: false, requestId: null, sessionStatus: 'loading'};
    volatileCheckpoint = null; persistCheckpoint(); openRun();
  }
  function saveRecord() {
    const key = run.mode + '|' + run.difficulty, old = records[key];
    if (!old || run.wins > old.wins) {
      records[key] = {wins: run.wins, name: run.fighter.name, uid: run.fighter.uid, date: new Date().toISOString()};
      try { storagePort.setItem(recordKey, JSON.stringify(records)); }
      catch { savingError = 'Record non enregistré : stockage indisponible.'; storageNotice(savingError); }
    }
  }
  function finishResult(packet) {
    if (!run || !run.pending || !RE_OPERATION_SCENES_V26.acceptsResult(packet, {
      started: run.started, requestId: run.requestId, player: run.fighter.uid,
      opponent: run.route[run.index % run.route.length], stageName: run.encounter?.name
    })) { rejectedResults++; return; }
    // Close the request before updating progress. Repeated messages and stale
    // iframe callbacks cannot commit the same victory a second time.
    run.pending = false; run.started = false; stopWaiting(); focusWhenReleased = false;
    const won = packet.winnerSlot === 0;
    if (won) {
      run.wins++;
      run.health = run.mode === 'survival' ? Math.min(1, Math.max(.001, packet.life / packet.maxLife) + .12) : 1;
      saveRecord();
    }
    const complete = run.mode !== 'survival' && run.index + 1 >= run.route.length;
    run.finished = !won || complete; run.sessionStatus = run.finished ? 'finished' : 'between';
    persistCheckpoint(); frame.hidden = true; $('#runResult').hidden = false; $('#recoverFightV26').hidden = true;
    $('#runStatus').textContent = 'Résultat enregistré par le moteur de combat.';
    $('#resultEyebrow').textContent = won ? 'SPÉCIMEN ADVERSE NEUTRALISÉ' : 'RUPTURE DU PROTOCOLE';
    $('#resultTitle').textContent = !won ? 'CONFINEMENT ÉCHOUÉ' : complete ? 'PROTOCOLE ACHEVÉ' : 'ESSAI VALIDÉ';
    $('#resultDescription').textContent = !won
      ? `${run.wins} victoire${run.wins > 1 ? 's' : ''} dans ce parcours. Un nouvel essai peut être lancé depuis la sélection.`
      : complete ? `${run.wins} victoires avec ${run.fighter.name}. Résultat sauvegardé pour la difficulté ${run.difficulty}.`
      : run.mode === 'survival' ? `Vie récupérée après traitement : ${Math.round(run.health * 100)} %. La série continue.`
      : `Rencontre ${run.index + 1} terminée. La prochaine chambre est prête.`;
    $('#nextFight').hidden = run.finished;
    $('#restartRun').textContent = run.finished ? 'NOUVEAU PARCOURS' : 'RETOUR À LA SÉLECTION';
    updateRun(); (run.finished ? $('#restartRun') : $('#nextFight')).focus();
  }
  addEventListener('message', event => {
    if (parked || event.source !== frame.contentWindow || (event.origin && event.origin !== location.origin)) return;
    const packet = event.data;
    if (!packet || typeof packet !== 'object' || Array.isArray(packet)) return;
    if (packet.type === 'cqc-versus-ready' && packet.version === '0.53') {
      observeFrameDocument(); ready = true; stopPinging();
      if (run?.sessionStatus === 'loading' && !run.pending && !run.finished) startMatch();
    }
    if (packet.type === 'cqc-versus-started' && run?.pending && packet.requestId === run.requestId) {
      stopWaiting(); run.started = true; run.sessionStatus = 'active';
      $('#runStatus').textContent = 'Combat actif · cliquez dans l’arène pour le clavier. F1 : techniques. Échap : pause.';
      requestFocus();
    }
    if (packet.type === 'cqc-versus-result') finishResult(packet);
    if (packet.type === 'cqc-admin-close' && run) leave();
    if (packet.type === 'cqc-versus-error' && run?.pending && packet.requestId === run.requestId) {
      interruptSession('Le combat n’a pas pu démarrer : ' + String(packet.message || 'Erreur du moteur').slice(0, 300));
    }
  });
  function leave() {
    importEpoch++; post('cqc-versus-abort'); stopWaiting(); stopPinging(); focusWhenReleased = false;
    run = null; $('#recoverFightV26').hidden = true; showCheckpoint();
    $('#run').hidden = true; $('#setup').hidden = false; showSetup();
    $('#setup').scrollIntoView({behavior: 'auto'});
    (vaultHead.value ? $('#resumeRun') : $('#runMode')).focus();
  }
  $('#runForm').addEventListener('submit', startRun);
  $('#leaveRun').addEventListener('click', leave); $('#restartRun').addEventListener('click', leave);
  $('#recoverFightV26').addEventListener('click', recoverMatch);
  $('#nextFight').addEventListener('click', () => {
    if (!run || run.finished || run.pending || run.sessionStatus !== 'between' || run.wins !== run.index + 1) return;
    run.index++; run.sessionStatus = 'loading';
    if (ready) startMatch(); else beginHandshake();
  });
  $('#resumeRun').addEventListener('click', resumeCheckpoint);
  $('#reloadCheckpoint').addEventListener('click', () => {
    if (run) return;
    vaultHead = vault.adopt(); savingError = ''; volatileCheckpoint = null; showCheckpoint();
  });
  $('#exportRun').addEventListener('click', () => {
    try {
      const blob = new Blob([exportCheckpoint()], {type: 'application/json'}), url = URL.createObjectURL(blob);
      const link = document.createElement('a'); link.href = url; link.download = 'BOW_Protocol_Reprise.json'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) { storageNotice(error.message); }
  });
  $('#importRun').addEventListener('change', async event => {
    const token = ++importEpoch, file = event.target.files?.[0]; if (!file) return;
    try {
      if (file.size > RE_OPERATION_VAULT.MAX_BYTES) throw Error('Fichier trop volumineux (256 Ko maximum)');
      const text = await file.text(); if (token !== importEpoch) return; importCheckpoint(text);
    } catch (error) { storageNotice(error.message); }
    finally { event.target.value = ''; }
  });
  // Keep the initiating confirmation out of the newly focused combat frame.
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.defaultPrevented) return;
    if (['Enter', 'NumpadEnter', 'Space'].includes(event.code)) {
      heldConfirm = true;
      if (event.repeat && event.target?.closest?.('button,a[href]')) event.preventDefault();
    }
  });
  document.addEventListener('keyup', event => {
    if (!['Enter', 'NumpadEnter', 'Space'].includes(event.code)) return;
    heldConfirm = false;
    if (focusWhenReleased) { focusWhenReleased = false; requestFocus(); }
    else if (run?.sessionStatus === 'loading' || run?.sessionStatus === 'starting') $('#leaveRun').focus();
  });
  addEventListener('blur', () => { heldConfirm = false; });
  addEventListener('pagehide', () => {
    parked = true; importEpoch++; heldConfirm = false; focusWhenReleased = false;
    stopPinging(); stopWaiting(); post('cqc-versus-pause');
  });
  addEventListener('pageshow', event => {
    if (!event.persisted || !parked) return;
    parked = false; ready = false; frameDocument = null;
    if (run) {
      leave();
      storageNotice('Parcours suspendu au retour. Reprendre relance le duel interrompu depuis son début.');
    }
  });
  addEventListener('storage', event => {
    if (event.key === null || event.key?.startsWith(RE_OPERATION_VAULT.KEY + '.')) {
      savingError = 'Une reprise a changé dans un autre onglet. Rechargez-la avant de remplacer le parcours.';
      storageNotice(savingError);
    }
  });
  window.RE_OPERATIONS = Object.freeze({
    version: '26.1', exportCheckpoint, importCheckpoint, resumeCheckpoint, recoverMatch,
    peekCheckpoint: () => vault.read(), routeFor,
    describeRoute: (route, mode) => scenes.describe(route, mode),
    sceneFor: (mode, uid, index) => { const {stage, ...scene} = scenes.select(mode, uid, index); return scene; },
    uroborosIds: UROBOROS.ids.slice(), uroborosStages: {...UROBOROS.stages},
    apexIds: APEX_IDS.slice(), apexStages: {...APEX_STAGES}, familyIds: FAMILY_IDS.slice(), familyStages: {...FAMILY_STAGES},
    getState: () => run ? {mode: run.mode, index: run.index, wins: run.wins, health: run.health,
      seed: run.seed, difficulty: run.difficulty, finishers: run.finishers, pending: run.pending,
      route: run.route.slice(), requestId: run.requestId, started: run.started, finished: run.finished,
      sessionStatus: run.sessionStatus, stage: run.encounter?.id || null} : null,
    diagnostics: () => ({ready, parked, rejectedResults, recoveries, handshakePending: !!pingTimer})
  });
  showSetup(); showCheckpoint();
})();
