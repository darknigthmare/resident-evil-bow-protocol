/** V26 on actual pages and PNGs. Explicit message fixtures are labelled separately from real engine results. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const checkout = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argument = name => process.argv.find(value => value.startsWith(name + '='))?.slice(name.length + 1);
const root = path.resolve(checkout, argument('--root') || '.');
const output = path.resolve(checkout, argument('--report') || 'qa-v26/browser.json');
assert(output.startsWith(path.join(checkout, 'qa-v26') + path.sep), 'Keep new evidence under qa-v26.');
const require = createRequire(import.meta.url);
let playwright, playwrightVersion;
try { playwright = require('playwright'); playwrightVersion = require('playwright/package.json').version; }
catch (error) {
  if (!process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES) throw error;
  playwright = require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright'));
  playwrightVersion = require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright/package.json')).version;
}
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'modules/rec-animation-v26/manifest.json')));
const checks = [], pageErrors = [], unavailable = new Set(), changedWhileServing = new Set(), served = new Map();
const delays = new Map(), screenshots = path.join(path.dirname(output), 'screenshots');
const mime = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.woff2': 'font/woff2'};
fs.mkdirSync(screenshots, {recursive: true});

function delayResource(file) {
  let release, seen;
  const entry = {waiting: new Promise(resolve => { release = resolve; }), requested: new Promise(resolve => { seen = resolve; }),
    release: () => { release(); delays.delete(file); }, seen};
  delays.set(file, entry);
  return entry;
}
const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    let relative = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    if (relative === 'favicon.ico') { response.writeHead(204); response.end(); return; }
    if (relative === 'qa-v26-away.html') {
      response.writeHead(200, {'Content-Type': mime['.html']});
      response.end('<!doctype html><meta charset="utf-8"><title>V26 history navigation fixture</title><p>Temporary navigation target for browser history checks.</p>');
      return;
    }
    if (relative.endsWith('/') || !relative) relative += 'index.html';
    const file = path.resolve(root, relative);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      unavailable.add(relative); response.writeHead(404); response.end('Missing actual checkout resource'); return;
    }
    const delay = delays.get(relative);
    if (delay) { delay.seen(); await delay.waiting; }
    if (response.destroyed) return;
    const bytes = fs.readFileSync(file), digest = hash(bytes);
    if (served.has(relative) && served.get(relative).sha256 !== digest) changedWhileServing.add(relative);
    else served.set(relative, {path: relative, bytes: bytes.length, sha256: digest});
    response.writeHead(200, {'Content-Type': mime[path.extname(file)] || 'application/octet-stream',
      'Content-Length': bytes.length, 'Cache-Control': 'no-cache'});
    response.end(bytes);
  } catch (error) { response.writeHead(500); response.end(String(error.message)); }
});
await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
const origin = 'http://127.0.0.1:' + server.address().port;
let browser, browserVersion = null;

async function check(name, run) {
  try { const detail = await run(); checks.push({name, pass: true, detail}); console.log('PASS ' + name); }
  catch (error) { checks.push({name, pass: false, error: error.stack}); console.error('FAIL ' + name + ': ' + error.message); }
}
async function open(route, viewport = {width: 1280, height: 900}) {
  const context = await browser.newContext({viewport, reducedMotion: 'reduce'});
  await context.addInitScript(() => {
    window.__v26DocumentId = Math.random().toString(36);
    window.__v26History = []; window.__v26Keys = []; window.__v26Results = [];
    for (const type of ['pagehide', 'pageshow', 'blur', 'focus']) addEventListener(type, event => {
      __v26History.push({type, persisted: event.persisted, trusted: event.isTrusted});
    });
    addEventListener('keydown', event => { __v26Keys.push({code: event.code, repeat: event.repeat, trusted: event.isTrusted}); }, true);
    addEventListener('message', event => {
      if (event.data?.type === 'cqc-versus-result') __v26Results.push(event.data);
    });
  });
  const page = await context.newPage();
  page.on('pageerror', error => pageErrors.push({route, message: error.message}));
  const cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setFocusEmulationEnabled', {enabled: false});
  await page.goto(origin + route); await page.bringToFront();
  return {context, page};
}
const animation = page => page.evaluate(() => RE_REC_ANIMATION_V26.state());
async function readyAnimation(page, uid) {
  await page.waitForFunction(uid => {
    const state = globalThis.RE_REC_ANIMATION_V26?.state();
    return state?.ready && !state.loading && !state.error && state.paintedUid === (uid || state.selectedUid);
  }, uid, {timeout: 20000});
}
const storage = page => page.evaluate(() => JSON.stringify(Object.fromEntries(Object.entries(localStorage))));
async function pixels(page) {
  return page.locator('#canvas').evaluate(canvas => {
    const raw = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    let digest = 2166136261, different = 0, left = canvas.width, right = -1, top = canvas.height, bottom = -1;
    for (let offset = 0; offset < raw.length; offset += 4) {
      digest = Math.imul(digest ^ raw[offset], 16777619);
      digest = Math.imul(digest ^ raw[offset + 1], 16777619);
      digest = Math.imul(digest ^ raw[offset + 2], 16777619);
      if (raw[offset] !== 16 || raw[offset + 1] !== 23 || raw[offset + 2] !== 25) {
        different++; const pixel = offset / 4, x = pixel % canvas.width, y = Math.floor(pixel / canvas.width);
        left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
      }
    }
    return {width: canvas.width, height: canvas.height, digest: (digest >>> 0).toString(16), different, left, right, top, bottom};
  });
}
async function startOperation(page, mode = 'boss') {
  await page.waitForFunction(() => globalThis.RE_OPERATIONS?.version === '26.1');
  await page.selectOption('#runMode', mode); await page.selectOption('#runFinishers', 'off');
  await page.locator('#runForm button[type=submit]').click();
  await page.waitForFunction(() => RE_OPERATIONS.getState()?.started === true, null, {timeout: 25000});
  const frame = page.frames().find(item => item.url().includes('/modules/versus.html?embed=battle'));
  assert(frame, 'The actual combat iframe must be present.');
  return frame;
}
async function pauseCombat(page) {
  await page.evaluate(() => document.getElementById('combatFrame').contentWindow.postMessage({type: 'cqc-versus-pause'}, location.origin));
  const frame = page.frames().find(item => item.url().includes('/modules/versus.html?embed=battle'));
  await frame.waitForFunction(() => RE_COMBAT.diagnostics().paused);
  return frame;
}
const operation = page => page.evaluate(() => ({state: RE_OPERATIONS.getState(), diagnostics: RE_OPERATIONS.diagnostics(), checkpoint: RE_OPERATIONS.peekCheckpoint()}));
async function resultFixture(page) {
  return page.evaluate(() => {
    const state = RE_OPERATIONS.getState();
    return {type: 'cqc-versus-result', version: '0.53', requestId: state.requestId,
      winner: document.getElementById('runFighter').value, loser: state.route[state.index], winnerSlot: 0,
      life: 75, maxLife: 100, rounds: [1, 0], stage: RE_DATA.stages.find(stage => stage.id === state.stage).name};
  });
}

try {
  browser = await playwright.chromium.launch({headless: true,
    ...(process.env.CHROME_BIN ? {executablePath: process.env.CHROME_BIN} : {}),
    ignoreDefaultArgs: ['--disable-back-forward-cache'], args: ['--no-sandbox', '--disable-dev-shm-usage']});
  browserVersion = browser.version();

  await check('All twelve actual PNG keys render independently with margins and no save writes', async () => {
    const {context, page} = await open('/modules/rec-animation-v26/');
    try {
      await readyAnimation(page); const before = await storage(page), renders = [];
      assert.equal(await page.locator('#subject option').count(), 3);
      assert.equal((await animation(page)).playing, false);
      for (const family of manifest.families) {
        await page.selectOption('#subject', family.uid); await readyAnimation(page, family.uid);
        const familyRenders = [];
        for (let index = 0; index < 4; index++) {
          if (index) await page.locator('#next').click();
          const state = await animation(page), painted = await pixels(page);
          assert.equal(state.frame, index); assert.equal(state.paintedFrame, index); assert.equal(state.paintedUid, family.uid);
          assert.equal(await page.locator('#assetLink').getAttribute('href'), origin + '/' + family.frames[index].path);
          assert(painted.different > 500, 'The canvas must contain a real visible creature.');
          assert(painted.left > 0 && painted.right < painted.width - 1 && painted.top > 0 && painted.bottom < painted.height - 1, 'The whole key must fit within visible canvas margins.');
          familyRenders.push(painted);
          if (family.uid.includes('novistador') && index === 0 || family.uid.includes('whip-spider') && index === 2) {
            const name = family.uid + '-key' + index;
            await page.locator('#canvas').screenshot({path: path.join(screenshots, name + '-dark.png')});
            await page.selectOption('#background', 'light');
            await page.locator('#canvas').screenshot({path: path.join(screenshots, name + '-light.png')});
            await page.selectOption('#background', 'dark');
          }
        }
        assert.equal(new Set(familyRenders.map(item => item.digest)).size, 4, 'Changing the frame must change the actual rendered pixels.');
        renders.push({uid: family.uid, frames: familyRenders});
      }
      assert.equal(await storage(page), before);
      await page.screenshot({path: path.join(screenshots, 'animation-desktop.png'), fullPage: true});
      return {renders, storageWrites: 0, canonicalFidelityCertified: false};
    } finally { await context.close(); }
  });

  await check('Native keyboard playback is single-activation, advances keys and pauses on real focus loss', async () => {
    const {context, page} = await open('/modules/rec-animation-v26/');
    try {
      const other = await context.newPage(); await other.goto(origin + '/qa-v26-away.html');
      await page.bringToFront();
      await readyAnimation(page); await page.locator('#play').focus();
      await page.keyboard.down('Enter'); await page.keyboard.down('Enter'); await page.keyboard.up('Enter');
      assert.equal((await animation(page)).playing, true);
      await page.waitForFunction(() => RE_REC_ANIMATION_V26.state().frame > 0);
      assert.equal(await page.locator('#play').getAttribute('aria-pressed'), 'true');
      // Playwright may restore focus emulation during navigation or input. Match the
      // established R32/R34 recipe at the actual boundary, on both live documents.
      for (const target of [page, other]) {
        const cdp = await context.newCDPSession(target);
        await cdp.send('Emulation.setFocusEmulationEnabled', {enabled: false});
      }
      await page.bringToFront();
      await page.waitForFunction(() => document.hasFocus(), null, {polling: 50});
      assert.equal((await animation(page)).playing, true, 'Playback must still be active before the real focus transition.');
      const previous = await page.evaluate(() => __v26History.length);
      await other.bringToFront();
      // A background document can stop RAF; wall-clock polling must still observe
      // the trusted browser event and the production pause handler's result.
      await page.waitForFunction(index => __v26History.slice(index).some(event => event.type === 'blur' && event.trusted)
        && !document.hasFocus() && !RE_REC_ANIMATION_V26.state().playing, previous, {polling: 50});
      const focusTransition = await page.evaluate(index => ({events: __v26History.slice(index),
        focused: document.hasFocus(), hidden: document.hidden, playing: RE_REC_ANIMATION_V26.state().playing}), previous);
      await page.bringToFront(); await other.close();
      const paused = (await animation(page)).frame; await page.waitForTimeout(300);
      assert.equal((await animation(page)).frame, paused); assert.equal((await animation(page)).playing, false);
      await page.locator('#canvas').focus(); await page.keyboard.press('Home'); await page.keyboard.press('ArrowRight');
      assert.equal((await animation(page)).paintedFrame, 1);
      await page.keyboard.press('End'); assert.equal((await animation(page)).paintedFrame, 3);
      assert(await page.evaluate(() => __v26Keys.some(event => event.trusted && event.repeat && event.code === 'Enter')));
      return {nativeRepeatObserved: true, manualReducedMotionPlayback: true, pausedFrame: paused,
        realBlurObserved: true, focusTransition};
    } catch (error) {
      const observed = await page.evaluate(() => ({state: RE_REC_ANIMATION_V26?.state(),
        focused: document.hasFocus(), hidden: document.hidden, events: __v26History, keys: __v26Keys})).catch(() => null);
      throw new Error(error.message + '\nObserved real browser state: ' + JSON.stringify(observed), {cause: error});
    } finally { await context.close(); }
  });

  await check('A late previous-family image cannot replace the last chosen creature or link', async () => {
    const {context, page} = await open('/modules/rec-animation-v26/');
    let delay;
    try {
      await readyAnimation(page); const old = manifest.families[1], latest = manifest.families[2];
      delay = delayResource(old.frames[0].path);
      await page.selectOption('#subject', old.uid);
      let timeout;
      try { await Promise.race([delay.requested, new Promise((_, reject) => { timeout = setTimeout(() => reject(Error('The delayed real PNG was not requested.')), 10000); })]); }
      finally { clearTimeout(timeout); }
      await page.selectOption('#subject', latest.uid); await readyAnimation(page, latest.uid);
      delay.release(); await page.waitForTimeout(200);
      const state = await animation(page);
      assert.equal(state.selectedUid, latest.uid); assert.equal(state.paintedUid, latest.uid); assert.equal(state.error, '');
      assert.equal(new URL(page.url()).searchParams.get('id'), latest.uid);
      assert.equal(await page.locator('#assetLink').getAttribute('href'), origin + '/' + latest.frames[0].path);
      assert.equal(state.cache.cached, 4); assert.equal(state.cache.loading, 0);
      return {delayedRealResource: old.frames[0].path, finalCreature: latest.uid, cachedImages: state.cache.cached, unchangedImageBytes: true};
    } finally { delay?.release(); await context.close(); }
  });

  await check('History return reloads the same review without autoplay; mobile canvas keeps 16:9', async () => {
    const {context, page} = await open('/modules/rec-animation-v26/', {width: 390, height: 844});
    try {
      const family = manifest.families[1]; await readyAnimation(page);
      await page.selectOption('#subject', family.uid); await readyAnimation(page, family.uid);
      await page.locator('#play').click(); const documentId = await page.evaluate(() => __v26DocumentId);
      await page.goto(origin + '/qa-v26-away.html'); await page.goBack(); await readyAnimation(page, family.uid);
      assert.equal((await animation(page)).playing, false);
      const layout = await page.locator('#canvas').evaluate(canvas => {
        const box = canvas.getBoundingClientRect(); return {width: box.width, height: box.height,
          pageWidth: document.documentElement.scrollWidth, viewport: innerWidth};
      });
      assert(Math.abs(layout.width / layout.height - 16 / 9) < .02);
      assert(layout.pageWidth <= layout.viewport + 2, 'The actual mobile page must not overflow horizontally.');
      const restored = await page.evaluate(id => ({sameDocument: id === __v26DocumentId,
        persisted: __v26History.some(event => event.type === 'pageshow' && event.persisted && event.trusted)}), documentId);
      await page.screenshot({path: path.join(screenshots, 'animation-mobile.png'), fullPage: true});
      return {layout, history: restored, automaticPlaybackAfterReturn: false,
        scope: restored.persisted ? 'Actual BFCache restoration observed.' : 'Actual history return observed; this run did not demonstrate BFCache eligibility.'};
    } finally { await context.close(); }
  });

  await check('Boss Rush starts the actual combat scene selected for its opponent and displays the route', async () => {
    const {context, page} = await open('/operations.html?mode=boss');
    try {
      const frame = await startOperation(page), snapshot = await operation(page);
      assert.equal(snapshot.state.route.length, 10); assert.equal(new Set(snapshot.state.route).size, 10);
      const expected = await page.evaluate(() => { const s = RE_OPERATIONS.getState(); return RE_OPERATIONS.sceneFor(s.mode, s.route[s.index], s.index); });
      const actual = await frame.evaluate(() => ({stage: RE_COMBAT.getState().stage.id, name: RE_COMBAT.getState().stage.name,
        opponent: RE_COMBAT.getState().b.f.uid, requestId: RE_COMBAT.getState().options.reRequestId}));
      assert.equal(actual.stage, expected.id); assert.equal(actual.opponent, snapshot.state.route[0]);
      assert.equal(actual.requestId, snapshot.state.requestId);
      assert.equal(await page.locator('#encounterArenaV26').innerText(), actual.name);
      assert.equal(await page.locator('#runRouteV26 li').count(), 10);
      assert.equal(await page.locator('#runRouteV26 li[aria-current=step]').count(), 1);
      await pauseCombat(page); await page.screenshot({path: path.join(screenshots, 'operations-actual-duel.png'), fullPage: true});
      return {expected, actual, actualEngineStarted: true, simulatedResult: false};
    } finally { await context.close(); }
  });

  await check('Wrong-source, stale, wrong-scene and duplicate result fixtures cannot corrupt the real checkpoint', async () => {
    const {context, page} = await open('/operations.html?mode=family');
    try {
      const frame = await startOperation(page, 'family'); await pauseCombat(page);
      const before = await operation(page), packet = await resultFixture(page);
      await page.evaluate(packet => window.postMessage(packet, location.origin), packet);
      await page.waitForTimeout(50); assert.deepEqual((await operation(page)).checkpoint, before.checkpoint);
      const faults = [{...packet, stage: 'unrelated scene'}, {...packet, requestId: 'stale-request'}, {...packet, version: 'unknown'}, {...packet, rounds: [2, 0]}];
      for (const fault of faults) await frame.evaluate(packet => parent.postMessage(packet, location.origin), fault);
      await page.waitForFunction(count => RE_OPERATIONS.diagnostics().rejectedResults >= count, before.diagnostics.rejectedResults + faults.length);
      assert.deepEqual((await operation(page)).checkpoint, before.checkpoint);
      await frame.evaluate(packet => parent.postMessage(packet, location.origin), packet);
      await page.waitForFunction(() => RE_OPERATIONS.getState()?.wins === 1);
      const accepted = await operation(page);
      assert.equal(accepted.checkpoint.value.index, 1); assert.equal(accepted.checkpoint.value.wins, 1);
      await frame.evaluate(packet => { parent.postMessage(packet, location.origin); parent.postMessage(packet, location.origin); }, packet);
      await page.waitForTimeout(100);
      assert.deepEqual((await operation(page)).checkpoint, accepted.checkpoint);
      await page.reload(); await page.waitForFunction(() => globalThis.RE_OPERATIONS?.version === '26.1');
      assert.equal((await operation(page)).state, null);
      await page.locator('#resumeRun').click(); await page.waitForFunction(() => RE_OPERATIONS.getState()?.started);
      const resumed = await operation(page);
      assert.equal(resumed.state.index, 1); assert.equal(resumed.state.wins, 1);
      assert.deepEqual(resumed.state.route, before.state.route); assert.equal(resumed.state.seed, before.state.seed);
      return {explicitBoundaryFixtures: 7, acceptedFixtureOnce: true, savedWins: resumed.state.wins,
        actualReloadAndVoluntaryResume: true, scope: 'Result-envelope fixtures exercise messaging and persistence, not a played victory. A separate case checks the actual engine result.'};
    } finally { await context.close(); }
  });

  await check('Reloading the real iframe exposes voluntary recovery and retains the encounter seed', async () => {
    const {context, page} = await open('/operations.html?mode=family');
    try {
      const frame = await startOperation(page, 'family'); await pauseCombat(page); const before = await operation(page);
      await frame.evaluate(() => location.reload());
      await page.waitForFunction(() => RE_OPERATIONS.getState()?.sessionStatus === 'recoverable');
      assert.equal(await page.locator('#recoverFightV26').isVisible(), true);
      assert.equal((await operation(page)).state.started, false);
      await page.locator('#recoverFightV26').click();
      await page.waitForFunction(() => RE_OPERATIONS.getState()?.started);
      const after = await operation(page);
      assert.equal(after.state.seed, before.state.seed); assert.equal(after.state.index, before.state.index);
      assert.equal(after.state.stage, before.state.stage); assert.equal(after.state.wins, before.state.wins);
      assert.notEqual(after.state.requestId, before.state.requestId); assert.equal(after.diagnostics.recoveries, 1);
      return {before: before.state, after: after.state, implicitVictories: 0, implicitRestarts: 0};
    } finally { await context.close(); }
  });

  await check('A completed actual engine duel sends its original result to the V26 controller', async () => {
    const {context, page} = await open('/operations.html?mode=family');
    try {
      const frame = await startOperation(page, 'family');
      const result = await frame.evaluate(() => {
        const api = RE_COMBAT, initial = api.getState().frame;
        api.pause(false);
        let calls = 0;
        while (!api.getState().finished && calls < 2000) { api.advance(250); calls++; }
        const state = api.getState();
        return {initialFrame: initial, finalFrame: state.frame, calls, finished: state.finished,
          winner: state.winner, stage: state.stage.name, resultSent: state._resultSent55 === true,
          rounds: [state.a.wins, state.b.wins]};
      });
      assert.equal(result.finished, true, 'Actual simulation must reach its own terminal state.');
      assert.equal(result.resultSent, true);
      await page.waitForFunction(() => ['between', 'finished'].includes(RE_OPERATIONS.getState()?.sessionStatus));
      const after = await operation(page);
      const emitted = await page.evaluate(() => __v26Results.filter(packet => packet.type === 'cqc-versus-result'));
      assert.equal(emitted.length, 1); assert.equal(emitted[0].stage, result.stage);
      assert.equal(after.state.wins, result.winner === 0 ? 1 : 0);
      assert.equal(after.diagnostics.rejectedResults, 0);
      return {engine: result, acceptedResult: {winnerSlot: emitted[0].winnerSlot, stage: emitted[0].stage, rounds: emitted[0].rounds},
        controller: after.state, scope: 'Existing fixed-step advance API accelerates time. No life, winner, round, stage or result fields were injected or modified.'};
    } finally { await context.close(); }
  });

  await check('Actual page resources are complete and stayed unchanged throughout browser verification', async () => {
    assert.deepEqual([...unavailable], [], 'Missing actual resources: ' + [...unavailable].join(', '));
    assert.deepEqual([...changedWhileServing], [], 'A source changed during this browser run.');
    assert.deepEqual(pageErrors, [], 'The real pages emitted uncaught errors.');
    for (const family of manifest.families) for (const frame of family.frames) {
      assert.equal(served.get(frame.path)?.sha256, frame.sha256, 'The inspected PNG must match its actual manifest checksum.');
    }
    return {filesServed: served.size, missing: 0, pageErrors: 0, inspectedRealPNG: 12};
  });
} catch (error) {
  checks.push({name: 'Browser setup and execution', pass: false, error: error.stack});
  console.error(error.stack);
} finally {
  for (const delay of delays.values()) delay.release();
  await browser?.close();
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
  const testBytes = fs.readFileSync(fileURLToPath(import.meta.url));
  served.set('tests/browser-v26-integration.mjs', {path: 'tests/browser-v26-integration.mjs', bytes: testBytes.length, sha256: hash(testBytes)});
  const report = {schema: 're.bow.v26-browser/1', createdAt: new Date().toISOString(),
    environment: {node: process.version, playwright: playwrightVersion, chromium: browserVersion, platform: process.platform},
    root: path.relative(checkout, root) || '.', passed: checks.filter(item => item.pass).length,
    failed: checks.filter(item => !item.pass).length, skipped: 0, checks, pageErrors,
    missingResources: [...unavailable], changedWhileServing: [...changedWhileServing],
    sourceFiles: [...served.values()].sort((a, b) => a.path.localeCompare(b.path)),
    limits: ['Generated keyframes remain review assets; these checks do not certify visual 1:1 fidelity or complete combat animations.',
      'Keyboard and browser focus are real Chromium events. Gamepads, physical displays and touch hardware are not certified.',
      'Result-boundary fixtures are identified separately from the actual accelerated engine duel.'],
    globalR34GateReplaced: false};
  fs.mkdirSync(path.dirname(output), {recursive: true}); fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({passed: report.passed, failed: report.failed, report: path.relative(checkout, output)}));
  process.exitCode = report.failed ? 1 : 0;
}
