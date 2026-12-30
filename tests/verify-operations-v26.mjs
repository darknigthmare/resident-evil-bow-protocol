/* Actual delivered operations controller + published engine in the controlled
 * DOM/native Canvas harness. Browser and artwork validation are separate. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const require = createRequire(import.meta.url), {loadGame} = require('./engine-vm.cjs');
const data = JSON.parse(read('data/roster.json')), checks = [];
const clone = value => JSON.parse(JSON.stringify(value));
const files = ['modules/operations-v26/controller.js', 'modules/operations-v26/scenes.js',
  'modules/operations-v26/presentation.css', 'operations.html', 'tests/verify-operations-v26.mjs'];
async function test(name, fn) {
  try { const detail = await fn(); checks.push({name, pass: true, detail}); console.log('PASS ' + name); }
  catch (error) { checks.push({name, pass: false, error: error.stack}); console.error('FAIL ' + name + ': ' + error.message); }
}
async function operations({html = 'operations.html', storage = new Map(), mode = 'boss'} = {}) {
  const env = await loadGame(path.join(root, html), {search: '?mode=' + mode + '&uid=re5-gatling-gun-majini', storage});
  const packets = [], iframe = {postMessage: packet => packets.push(clone(packet))};
  env.document.getElementById('combatFrame').contentWindow = iframe;
  const api = env.window.RE_OPERATIONS;
  const message = packet => env.message(packet, iframe);
  const ready = () => message({type: 'cqc-versus-ready', version: '0.53'});
  const acknowledge = () => message({type: 'cqc-versus-started', requestId: api.getState().requestId});
  return {env, api, packets, iframe, storage, message, ready, acknowledge,
    start() { env.document.getElementById('runFinishers').value = 'off'; env.document.getElementById('runForm').dispatchEvent({type: 'submit'}); ready(); acknowledge(); },
    dispose() { env.dispose(); }};
}
function result(instance, changes = {}) {
  const state = instance.api.getState(), cfg = instance.packets.filter(p => p.type === 'cqc-versus-start').at(-1).config;
  const stage = data.stages.find(s => s.id === cfg.stage);
  return {type: 'cqc-versus-result', version: '0.53', requestId: state.requestId,
    winnerSlot: 0, winner: cfg.p1, loser: cfg.p2, life: 7000, maxLife: 10000,
    rounds: [1, 0], stage: stage.name, timer: 32, ...changes};
}

await test('Published controller, vault and runtime contract remain byte-identical to the base', () => {
  const protectedPaths = ['src/operations.js', 'src/operation-vault-v061.js', 'src/runtime-contract.js',
    'src/unified-engine-v060.js', 'src/combat-foundation-v060.js'];
  for (const file of protectedPaths) {
    const base = execFileSync('git', ['show', '9c41502be58b534d18ec66071106dd3083e01cc1:' + file], {cwd: root});
    assert.deepEqual(fs.readFileSync(path.join(root, file)), base, file);
  }
  return {protectedFiles: protectedPaths.length};
});

await test('Before: an unrelated arena result really advanced the published controller', async () => {
  const filename = '.operations-v26-baseline-' + process.pid + '.html';
  fs.writeFileSync(path.join(root, filename), execFileSync('git', ['show', '9c41502be58b534d18ec66071106dd3083e01cc1:operations.html'], {cwd: root}));
  let op;
  try {
    op = await operations({html: filename}); op.start();
    const packet = result(op, {stage: 'UNRELATED ARENA'});
    op.message(packet);
    assert.equal(op.api.getState().wins, 1, 'The specific baseline defect must be reproduced');
    return {baseline: '9c41502', defect: 'wrong arena accepted', wins: 1};
  } finally { op?.dispose(); fs.unlinkSync(path.join(root, filename)); }
});

await test('All authored fixed routes keep their full order, including mirror duels', async () => {
  const op = await operations();
  try {
    for (const fighter of data.fighters) {
      for (const [mode, ids] of [['family', op.api.familyIds], ['apex', op.api.apexIds], ['uroboros', op.api.uroborosIds]]) {
        assert.deepEqual(clone(op.api.routeFor(mode, fighter.uid)), clone(ids));
      }
    }
    return {selections: data.fighters.length, routesPerSelection: 3};
  } finally { op.dispose(); }
});

await test('Boss routes contain ten distinct existing bosses and keep the player out', async () => {
  const op = await operations();
  try {
    for (const fighter of data.fighters) {
      const route = op.api.routeFor('boss', fighter.uid);
      assert.equal(route.length, 10); assert.equal(new Set(route).size, 10); assert(!route.includes(fighter.uid));
      assert(route.every(uid => data.fighters.find(f => f.uid === uid)?.boss));
    }
    return {selections: data.fighters.length};
  } finally { op.dispose(); }
});

await test('Boss arenas follow existing authored subjects independently of route position', async () => {
  const op = await operations();
  try {
    const mapping = {...op.api.apexStages, ...op.api.familyStages, ...op.api.uroborosStages};
    for (const [uid, stage] of Object.entries(mapping)) {
      for (const index of [0, 5, 9]) {
        const scene = op.api.sceneFor('boss', uid, index);
        assert.equal(scene.id, stage); assert.equal(scene.kind, 'scenario');
      }
    }
    const known = data.fighters.filter(f => f.boss).map(f => op.api.sceneFor('boss', f.uid, 0));
    assert(known.every(s => data.stages.some(stage => stage.id === s.id)));
    return {subjectMappings: Object.keys(mapping).length,
      bosses: known.length, explicitScenes: known.filter(s => s.kind === 'scenario').length,
      episodeAdaptations: known.filter(s => s.kind === 'episode').length,
      missingEpisodeScenes: known.filter(s => s.kind === 'unresolved').length};
  } finally { op.dispose(); }
});

await test('Missing RE0 and Revelations 2 stages are explicitly labelled, never certified as source scenes', async () => {
  const op = await operations();
  try {
    for (const uid of ['re0-proto-tyrant', 're0-mimicry-marcus', 'rerev2-splasher', 'rerev2-ironhead']) {
      const scene = op.api.sceneFor('boss', uid, 0);
      assert.equal(scene.kind, 'unresolved'); assert.match(scene.note, /inter-épisodes/);
    }
    assert.throws(() => op.api.sceneFor('boss', 'unknown', 0));
    assert.throws(() => op.api.sceneFor('apex', 're1r-tyrant', 0), /manquante/);
  } finally { op.dispose(); }
});

await test('Wrong stage, forged rounds, wrong identities, old requests and pre-start packets do not advance progress', async () => {
  const op = await operations();
  try {
    op.start(); const before = clone(op.api.getState());
    for (const changes of [{stage: 'UNRELATED ARENA'}, {rounds: [2, 0]}, {rounds: [0, 1]},
      {requestId: 'stale-session'}, {winner: 're1r-tyrant'}, {winnerSlot: 1}, {life: 0},
      {life: Infinity}, {maxLife: NaN}, {version: 'unknown'}, {rounds: undefined}]) op.message(result(op, changes));
    assert.deepEqual(clone(op.api.getState()), before);
    const valid = result(op);
    op.env.message(valid, {}); // Wrong source window.
    op.env.window.dispatchEvent({type: 'message', data: valid, source: op.iframe, origin: 'https://unrelated.invalid'});
    assert.deepEqual(clone(op.api.getState()), before);
    op.env.document.getElementById('leaveRun').click();
    op.env.document.getElementById('runForm').dispatchEvent({type: 'submit'});
    const fresh = result(op); op.message(fresh); // The controller has sent a start but received no acknowledgement.
    assert.equal(op.api.getState().wins, 0); assert.equal(op.api.getState().started, false);
    op.acknowledge(); op.message(fresh); assert.equal(op.api.getState().wins, 1);
  } finally { op.dispose(); }
});

await test('A result is committed once, including after advancing to the next encounter', async () => {
  const op = await operations();
  try {
    op.start(); const packet = result(op); op.message(packet);
    assert.equal(op.api.getState().wins, 1); assert.equal(op.api.peekCheckpoint().value.index, 1);
    const revision = op.api.peekCheckpoint().revision;
    op.message(packet); op.message(packet); assert.equal(op.api.peekCheckpoint().revision, revision);
    op.env.document.getElementById('nextFight').click(); op.acknowledge();
    const next = clone(op.api.getState()); op.message(packet);
    assert.deepEqual(clone(op.api.getState()), next); assert.equal(next.index, 1);
  } finally { op.dispose(); }
});

await test('Reported startup error allows a new request with the same opponent, seed and checkpoint', async () => {
  const op = await operations();
  try {
    op.start(); const first = clone(op.api.getState());
    op.message({type: 'cqc-versus-error', requestId: first.requestId, message: 'Controlled engine failure'});
    assert.equal(op.api.getState().sessionStatus, 'recoverable');
    assert.equal(op.env.document.getElementById('recoverFightV26').hidden, false);
    op.env.document.getElementById('recoverFightV26').click();
    const next = op.api.getState(); assert.notEqual(next.requestId, first.requestId);
    for (const field of ['index', 'wins', 'health', 'seed', 'stage']) assert.equal(next[field], first[field]);
    assert.deepEqual(clone(next.route), first.route);
    op.message({type: 'cqc-versus-started', requestId: first.requestId}); assert.equal(op.api.getState().started, false);
    op.acknowledge(); assert.equal(op.api.getState().sessionStatus, 'active');
  } finally { op.dispose(); }
});

await test('Startup timeout is recoverable while a valid active fight is never timed out by the loader', async () => {
  const op = await operations();
  try {
    op.env.document.getElementById('runForm').dispatchEvent({type: 'submit'}); op.ready();
    op.env.tick(12001); assert.equal(op.api.getState().sessionStatus, 'recoverable');
    assert(op.api.recoverMatch()); op.acknowledge();
    op.env.tick(24002); assert.equal(op.api.getState().sessionStatus, 'active');
  } finally { op.dispose(); }
});

await test('A missing initial readiness message exposes a reload action without an infinite handshake', async () => {
  const op = await operations();
  try {
    op.env.document.getElementById('runForm').dispatchEvent({type: 'submit'});
    assert.equal(op.api.getState().sessionStatus, 'loading');
    op.env.tick(12001);
    assert.equal(op.api.getState().sessionStatus, 'recoverable');
    assert.equal(op.api.diagnostics().handshakePending, false);
    op.env.document.getElementById('combatFrame').dispatchEvent({type: 'load'});
    assert.equal(op.api.diagnostics().handshakePending, false, 'A late load must not revive endless polling');
    assert.equal(op.env.document.getElementById('recoverFightV26').hidden, false);
    const cp = clone(op.api.peekCheckpoint().value);
    op.env.document.getElementById('recoverFightV26').click();
    assert.match(op.env.document.getElementById('combatFrame').src, /operationReload=1/);
    op.ready(); op.acknowledge(); assert.equal(op.api.getState().sessionStatus, 'active');
    assert.equal(op.api.getState().seed, cp.seed);
  } finally { op.dispose(); }
});

await test('Reloading the iframe invalidates the old match until the player explicitly relaunches it', async () => {
  const op = await operations();
  try {
    const frame = op.env.document.getElementById('combatFrame'); frame.contentDocument = {document: 1};
    op.start(); const old = result(op), original = clone(op.api.getState());
    frame.dispatchEvent({type: 'load'}); assert.equal(op.api.getState().sessionStatus, 'active', 'Initial load after ready is not a reload');
    frame.contentDocument = {document: 2}; frame.dispatchEvent({type: 'load'});
    assert.equal(op.api.getState().sessionStatus, 'recoverable');
    op.ready(); op.message(old); assert.equal(op.api.getState().wins, 0);
    assert(op.api.recoverMatch()); op.acknowledge();
    assert.notEqual(op.api.getState().requestId, original.requestId);
    assert.deepEqual(clone(op.api.getState().route), original.route);
    assert.equal(op.api.getState().seed, original.seed);
  } finally { op.dispose(); }
});

await test('Returning from a page-cache interruption preserves the checkpoint and requires deliberate resume', async () => {
  const op = await operations();
  try {
    op.start(); const old = result(op), before = clone(op.api.peekCheckpoint().value);
    op.env.window.dispatchEvent({type: 'pagehide', persisted: true}); op.message(old);
    assert.equal(op.api.getState().wins, 0); assert.equal(op.api.diagnostics().parked, true);
    op.env.window.dispatchEvent({type: 'pageshow', persisted: true}); assert.equal(op.api.getState(), null);
    assert.deepEqual(clone(op.api.peekCheckpoint().value), before);
    assert(op.api.resumeCheckpoint()); op.ready(); op.acknowledge();
    assert.equal(op.api.getState().index, 0); assert.equal(op.api.getState().seed, before.seed);
    assert.notEqual(op.api.getState().requestId, old.requestId);
  } finally { op.dispose(); }
});

await test('Reload after a victory resumes the following boss without granting that victory again', async () => {
  const storage = new Map([['re.bow.chronicles055.a', 'PRESERVED']]);
  let op = await operations({storage});
  try {
    op.start(); op.message(result(op)); const cp = clone(op.api.peekCheckpoint().value); op.dispose();
    op = await operations({storage}); assert(op.api.resumeCheckpoint()); op.ready(); op.acknowledge();
    assert.equal(op.api.getState().index, 1); assert.equal(op.api.getState().wins, 1);
    assert.deepEqual(clone(op.api.getState().route), cp.route);
    assert.equal(storage.get('re.bow.chronicles055.a'), 'PRESERVED');
    assert.equal(op.env.document.getElementById('runRouteV26').children.length, 10);
    assert.equal(op.env.document.getElementById('runRouteV26').children[0].dataset.state, 'complete');
  } finally { op.dispose(); }
});

await test('Completion and defeat keep the existing tombstone rule, with no silent retry or reward', async () => {
  const op = await operations();
  try {
    op.start();
    for (let count = 0; count < 10; count++) {
      op.message(result(op));
      assert.equal(op.api.getState().wins, count + 1);
      if (count < 9) { op.env.document.getElementById('nextFight').click(); op.acknowledge(); }
    }
    assert.equal(op.api.getState().finished, true); assert.equal(op.api.peekCheckpoint().value, null);
    assert.equal(op.api.recoverMatch(), false);
    op.env.document.getElementById('restartRun').click(); op.start();
    const packet = result(op), loss = {...packet, winnerSlot: 1, winner: packet.loser, loser: packet.winner, rounds: [0, 1]};
    op.message(loss); assert.equal(op.api.getState().finished, true);
    assert.equal(op.api.getState().wins, 0); assert.equal(op.api.peekCheckpoint().value, null);
  } finally { op.dispose(); }
});

await test('A genuine engine result advances a real operation and its replay still validates', async () => {
  const op = await operations({mode: 'uroboros'}), queue = [];
  const parent = {postMessage: packet => queue.push(['operations', clone(packet)])};
  const iframe = {postMessage: packet => queue.push(['engine', clone(packet)])};
  op.env.document.getElementById('combatFrame').contentWindow = iframe;
  const engine = await loadGame(path.join(root, 'modules/versus.html'), {search: '?embed=battle', parent});
  const flush = () => {
    let turns = 0;
    while (queue.length) {
      assert(++turns < 200, 'Protocol loop');
      const [to, packet] = queue.shift();
      if (to === 'engine') engine.message(packet, parent); else op.env.message(packet, iframe);
    }
  };
  try {
    await engine.images();
    op.env.document.getElementById('runFinishers').value = 'off';
    op.env.document.getElementById('runForm').dispatchEvent({type: 'submit'});
    engine.tick(120); flush();
    const api = engine.api(), state = api.getState();
    assert.equal(op.api.getState().started, true);
    assert.equal(state.stage.id, op.api.getState().stage);
    // Let the actual AI/move/contact logic play the player against an idle
    // opponent. No health, winner or result packet is injected here.
    state.a.ai = true; state.b.ai = false;
    for (let step = 0; step < 700 && op.api.getState().pending; step++) { api.advance(250); flush(); }
    assert.equal(state.finished, true); assert.equal(state.winner, 0);
    assert.equal(op.api.getState().wins, 1); assert.equal(op.api.peekCheckpoint().value.index, 1);
    const replay = clone(api.getLastReplay());
    assert.equal(replay.meta.runtimeContract, op.env.window.RE_RUNTIME_CONTRACT.digest);
    api.startReplay(replay);
    for (let step = 0; step < 700 && !api.getState().finished; step++) api.advance(250);
    assert.equal(api.getState().finished, true); assert.equal(api.getState().winner, replay.result.winnerSlot);
    return {winner: state.a.f.uid, opponent: state.b.f.uid, stage: state.stage.id, frames: state.frame,
      replayContract: replay.meta.runtimeContract, missingRasterAssets: engine.imageErrors.length,
      noHealthOrWinnerInjection: true};
  } finally { op.dispose(); engine.dispose(); }
});

const output = path.resolve(root, process.argv.find(arg => arg.startsWith('--report='))?.slice(9) || 'qa-v26/operations-domain.json');
const report = {schema: 're.bow.operations-v26-tests/1', base: '9c41502be58b534d18ec66071106dd3083e01cc1',
  passed: checks.filter(check => check.pass).length, failed: checks.filter(check => !check.pass).length, checks,
  inputs: files.map(file => ({path: file, sha256: createHash('sha256').update(read(file)).digest('hex')})),
  scope: 'Delivered HTML and real controller in controlled DOM/native Canvas; actual engine, contacts and replay in the last case. Protocol-rejection cases intentionally inject synthetic packets. Page-cache events are synthetic. Raster completeness, canonical geometry, animation fidelity and physical devices are not certified.'};
fs.mkdirSync(path.dirname(output), {recursive: true}); fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({passed: report.passed, failed: report.failed, report: path.relative(root, output)}));
if (report.failed) process.exitCode = 1;
