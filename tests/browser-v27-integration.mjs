/** Actual V27 delivery in Chromium. Invalid-resource fixtures remain explicit, temporary HTTP responses. */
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
const output = path.resolve(checkout, argument('--report') || 'qa-v27/browser.json');
assert(output.startsWith(path.join(checkout, 'qa-v27') + path.sep), 'Keep new evidence under qa-v27.');
const require = createRequire(import.meta.url);
let playwright, playwrightVersion;
try {playwright = require('playwright'); playwrightVersion = require('playwright/package.json').version;}
catch (error) {
  if (!process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES) throw error;
  playwright = require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright'));
  playwrightVersion = require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright/package.json')).version;
}
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const modulePath = 'modules/rec-content-v27', manifestPath = modulePath + '/manifest.json';
const manifest = JSON.parse(fs.readFileSync(path.join(root, manifestPath)));
const route = '/' + modulePath + '/index.html';
const checks = [], pageErrors = [], serverErrors = [], fixtureResponses = [];
const unavailable = new Set(), changedWhileServing = new Set(), served = new Map(), requests = new Map();
const delays = new Map(), overrides = new Map(), screenshots = path.join(path.dirname(output), 'screenshots');
const mime = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2'};
fs.mkdirSync(screenshots, {recursive: true});

function delayResource(file) {
  let release, seen;
  const entry = {waiting: new Promise(resolve => {release = resolve;}), requested: new Promise(resolve => {seen = resolve;}),
    release: () => {release(); delays.delete(file);}, seen, disconnected: false};
  delays.set(file, entry); return entry;
}
function fixture(file, bytes, label, status = 200) {overrides.set(file, {bytes: Buffer.from(bytes), label, status});}
function registryFixture(value, label) {fixture(manifestPath, JSON.stringify(value), label);}
const server = http.createServer(async (request, response) => {
  try {
    let relative = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).replace(/^\/+/, '');
    if (relative === 'favicon.ico') {response.writeHead(204); response.end(); return;}
    if (relative === 'qa-v27-away.html') {
      response.writeHead(200, {'Content-Type': mime['.html']});
      response.end('<!doctype html><meta charset="utf-8"><title>V27 history fixture</title><p>Temporary target for actual browser history navigation.</p>'); return;
    }
    if (!relative || relative.endsWith('/')) relative += 'index.html';
    requests.set(relative, (requests.get(relative) || 0) + 1);
    const file = path.resolve(root, relative);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      unavailable.add(relative); response.writeHead(404); response.end('Missing actual checkout resource'); return;
    }
    const delay = delays.get(relative);
    if (delay) {
      response.once('close', () => {if (!response.writableEnded) delay.disconnected = true;});
      delay.seen(); await delay.waiting;
    }
    if (response.destroyed) return;
    const replacement = overrides.get(relative), bytes = replacement?.bytes || fs.readFileSync(file), digest = hash(bytes);
    if (replacement) fixtureResponses.push({path: relative, label: replacement.label, status: replacement.status, bytes: bytes.length, sha256: digest});
    else {
      if (served.has(relative) && served.get(relative).sha256 !== digest) changedWhileServing.add(relative);
      served.set(relative, {path: relative, bytes: bytes.length, sha256: digest});
    }
    response.writeHead(replacement?.status || 200, {'Content-Type': mime[path.extname(file)] || 'application/octet-stream',
      'Content-Length': bytes.length, 'Cache-Control': 'no-cache'});
    response.end(bytes);
  } catch (error) {serverErrors.push(error.message); response.writeHead(500); response.end(error.message);}
});
await new Promise((resolve, reject) => {server.once('error', reject); server.listen(0, '127.0.0.1', resolve);});
const origin = 'http://127.0.0.1:' + server.address().port;
let browser, browserVersion = null;

async function check(name, run) {
  try {const detail = await run(); checks.push({name, pass: true, detail}); console.log('PASS ' + name);}
  catch (error) {checks.push({name, pass: false, error: error.stack}); console.error('FAIL ' + name + ': ' + error.message);}
  finally {overrides.clear(); for (const delay of delays.values()) delay.release();}
}
async function open(url = route, viewport = {width: 1360, height: 980}) {
  const context = await browser.newContext({viewport, reducedMotion: 'reduce'});
  await context.addInitScript(() => {
    window.__v27DocumentId = Math.random().toString(36); window.__v27History = []; window.__v27Keys = []; window.__v27Draws = [];
    for (const type of ['pagehide', 'pageshow']) addEventListener(type, event => {
      __v27History.push({type, persisted: event.persisted, trusted: event.isTrusted});
    });
    addEventListener('keydown', event => {__v27Keys.push({code: event.code, repeat: event.repeat, trusted: event.isTrusted});}, true);
    const draw = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (source, ...args) {
      if (this.canvas.id === 'canvas') {
        __v27Draws.push({sourceWidth: source.width, sourceHeight: source.height, args});
        if (__v27Draws.length > 32) __v27Draws.shift();
      }
      return draw.call(this, source, ...args);
    };
  });
  const page = await context.newPage();
  page.on('pageerror', error => pageErrors.push({route: url, message: error.message}));
  await page.goto(origin + url); return {context, page};
}
const state = page => page.evaluate(() => RE_REC_CONTENT_V27.state());
async function ready(page, id) {
  await page.waitForFunction(id => {
    const s = globalThis.RE_REC_CONTENT_V27?.state();
    return s?.ready && !s.loading && !s.error && s.paintedId === (id || s.selectedId) && !!s.paintedId;
  }, id, {timeout: 20000, polling: 50});
}
async function failedImage(page) {
  await page.waitForFunction(() => {
    const s = globalThis.RE_REC_CONTENT_V27?.state(); return s?.ready && !s.loading && s.error && !s.paintedId;
  }, null, {timeout: 15000, polling: 50});
  assert.equal(await page.locator('#assetLink').getAttribute('href'), null);
  assert.equal(await page.locator('#downloadLink').getAttribute('href'), null);
  assert.equal(await page.locator('#retry').isVisible(), true);
  const result = await page.evaluate(() => ({state: RE_REC_CONTENT_V27.state(), budget: RE_IMAGE_BUDGET_R31.state()}));
  assert.equal(result.state.cache.cached, 0); assert.equal(result.budget.reservedPixels, 0); return result;
}
const storage = page => page.evaluate(() => JSON.stringify(Object.fromEntries(Object.entries(localStorage))));
async function pixels(page) {
  return page.locator('#canvas').evaluate(canvas => {
    const raw = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    let digest = 2166136261, different = 0;
    for (let offset = 0; offset < raw.length; offset += 4) {
      digest = Math.imul(digest ^ raw[offset], 16777619);
      digest = Math.imul(digest ^ raw[offset + 1], 16777619);
      digest = Math.imul(digest ^ raw[offset + 2], 16777619);
      if (raw[offset] !== 16 || raw[offset + 1] !== 23 || raw[offset + 2] !== 25) different++;
    }
    return {width: canvas.width, height: canvas.height, digest: (digest >>> 0).toString(16), different};
  });
}
async function requestSeen(delay) {
  let timer;
  try {await Promise.race([delay.requested, new Promise((_, reject) => {timer = setTimeout(() => reject(Error('The delayed real PNG was not requested.')), 10000);})]);}
  finally {clearTimeout(timer);}
}

try {
  browser = await playwright.chromium.launch({headless: true,
    ...(process.env.CHROME_BIN ? {executablePath: process.env.CHROME_BIN} : {}),
    ignoreDefaultArgs: ['--disable-back-forward-cache'], args: ['--no-sandbox', '--disable-dev-shm-usage']});
  browserVersion = browser.version();

  await check('The DEV route renders every actual registered PNG whole, with references and one decoded image', async () => {
    assert(manifest.assets.length > 0, 'This delivery must contain actual files; the reader separately supports empty registries.');
    const {context, page} = await open('/dev.html');
    try {
      await page.locator('a[href="' + modulePath + '/index.html"]').click(); await ready(page);
      const before = await storage(page), renders = [];
      assert.equal(await page.locator('#assetList button').count(), manifest.assets.length);
      for (const asset of manifest.assets) {
        await page.locator('[data-asset-id="' + asset.id + '"]').click(); await ready(page, asset.id);
        const observed = await page.evaluate(() => ({state: RE_REC_CONTENT_V27.state(), budget: RE_IMAGE_BUDGET_R31.state(), draw: __v27Draws.at(-1)}));
        assert.equal(observed.state.cache.cached, 1); assert.equal(observed.state.cache.loading, 0);
        assert.equal(observed.budget.owners['rec-v27'].assets, 1); assert.equal(observed.budget.assets, 1);
        assert.equal(observed.draw.sourceWidth, asset.width); assert.equal(observed.draw.sourceHeight, asset.height);
        assert.equal(observed.draw.args.length, 4, 'drawImage must use the whole source image.');
        const [x, y, width, height] = observed.draw.args;
        assert(x >= 0 && y >= 0 && width > 0 && height > 0 && x + width <= 960 + 1e-8 && y + height <= 640 + 1e-8);
        assert(Math.abs(width / asset.width - height / asset.height) < 1e-10, 'One positive scale must preserve source proportions and handedness.');
        assert.equal(await page.locator('#edition').innerText(), asset.edition);
        assert.equal(await page.locator('#assetLink').getAttribute('href'), origin + '/' + asset.path);
        assert.equal(await page.locator('#downloadLink').getAttribute('download'), asset.id + '.png');
        assert.deepEqual(await page.locator('#sourceList a').evaluateAll(links => links.map(a => a.href)),
          asset.sources.flatMap(source => source.image ? [source.page, source.image] : [source.page]));
        const dark = await pixels(page); assert(dark.different > 500, 'The actual canvas must contain a visible image.');
        await page.locator('#canvas').screenshot({path: path.join(screenshots, asset.id + '-dark.png')});
        let light = null;
        if (asset.alpha) {
          await page.selectOption('#background', 'light'); light = await pixels(page);
          assert.notEqual(light.digest, dark.digest, 'The background must visibly change behind the real alpha channel.');
          await page.locator('#canvas').screenshot({path: path.join(screenshots, asset.id + '-light.png')});
          await page.selectOption('#background', 'dark');
        }
        renders.push({id: asset.id, kind: asset.kind, sha256: asset.sha256, draw: observed.draw, dark, light, cachedImages: 1});
      }
      assert.equal(await storage(page), before);
      await page.screenshot({path: path.join(screenshots, 'atelier-desktop.png'), fullPage: true});
      return {renders, storageWrites: 0, referenceLinks: 'Actual manifest URLs', canonicalFidelityCertified: false};
    } finally {await context.close();}
  });

  await check('Filters, native keyboard activation and shared URLs keep selection, identity and empty states consistent', async () => {
    const costume = manifest.assets.find(asset => asset.kind === 'costume'); assert(costume);
    const {context, page} = await open(route + '?id=' + costume.id + '&kind=costume&bg=checker');
    let shared;
    try {
      await ready(page, costume.id);
      assert.deepEqual((await state(page)).visible, manifest.assets.filter(asset => asset.kind === 'costume').map(asset => asset.id));
      const query = costume.label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
      await page.locator('#search').fill(query); await ready(page, costume.id);
      assert((await state(page)).visible.includes(costume.id));
      await page.locator('#search').fill('NO SUCH V27 FILE 927401');
      await page.waitForFunction(() => RE_REC_CONTENT_V27.state().selectedId === null);
      assert.equal(await page.locator('#assetList button').count(), 0);
      assert.equal(await page.locator('#empty').isVisible(), true);
      assert.equal(await page.locator('#assetLink').getAttribute('href'), null);
      assert.equal((await state(page)).cache.cached, 0);
      await page.locator('#clearFilters').click(); await ready(page);
      assert.equal(await page.evaluate(() => document.activeElement.id), 'search');
      const other = manifest.assets.find(asset => asset.id !== (manifest.assets[0].id)); assert(other);
      const button = page.locator('[data-asset-id="' + other.id + '"]'); await button.focus();
      const historyBefore = await page.evaluate(() => history.length);
      await page.keyboard.down('Enter'); await page.keyboard.down('Enter'); await page.keyboard.up('Enter'); await ready(page, other.id);
      assert.equal(await page.evaluate(() => history.length), historyBefore + 1);
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      assert.equal(await button.evaluate(button => button === document.activeElement), true);
      assert(await page.evaluate(() => __v27Keys.some(event => event.trusted && event.repeat && event.code === 'Enter')));
      const url = page.url(); shared = await open(new URL(url).pathname + new URL(url).search); await ready(shared.page, other.id);
      assert.equal((await state(shared.page)).background, 'checker');
      await page.locator('[data-asset-id="' + manifest.assets[0].id + '"]').click(); await ready(page, manifest.assets[0].id);
      await page.goBack(); await ready(page, other.id); assert.equal(page.url(), url);
      await page.goto(origin + route + '?id=missing-v27-identity');
      await page.waitForFunction(() => RE_REC_CONTENT_V27?.state().ready && !RE_REC_CONTENT_V27.state().loading);
      assert.equal((await state(page)).selectedId, null); assert.equal((await state(page)).paintedId, null);
      assert.match(await page.locator('#status').innerText(), /ne figure pas dans le registre/);
      return {accentInsensitiveSearch: true, emptyPreviewReleased: true, nativeRepeatObserved: true,
        sharedId: other.id, invalidIdUsesFallback: false, historySelectionRestored: true};
    } finally {await shared?.context.close(); await context.close();}
  });

  await check('A late previous PNG cannot overwrite the latest selected pixels, link or single-image budget', async () => {
    assert(manifest.assets.length >= 3);
    const {context, page} = await open(); let delay;
    try {
      await ready(page); const old = manifest.assets[1], latest = manifest.assets[2];
      delay = delayResource(old.path); await page.locator('[data-asset-id="' + old.id + '"]').click(); await requestSeen(delay);
      assert.equal(await page.locator('#assetLink').getAttribute('href'), null);
      await page.locator('[data-asset-id="' + latest.id + '"]').click(); await ready(page, latest.id);
      const before = await pixels(page); delay.release(); await page.waitForTimeout(200);
      const after = await state(page); assert.equal(after.selectedId, latest.id); assert.equal(after.paintedId, latest.id);
      assert.equal(after.error, ''); assert.equal(after.cache.cached, 1); assert.equal(after.cache.loading, 0);
      assert.deepEqual(await pixels(page), before);
      assert.equal(await page.locator('#assetLink').getAttribute('href'), origin + '/' + latest.path);
      assert.equal(new URL(page.url()).searchParams.get('id'), latest.id);
      return {delayedResource: old.path, finalId: latest.id, cancelledHTTPResponseObserved: delay.disconnected, cachedImages: 1};
    } finally {delay?.release(); await context.close();}
  });

  await check('Invalid and empty registry responses show recoverable states without invented assets', async () => {
    const invalid = structuredClone(manifest); invalid.combatAdmission = true;
    registryFixture(invalid, 'Unsupported admission claim in a temporary registry response');
    const {context, page} = await open();
    try {
      await page.waitForFunction(() => globalThis.RE_REC_CONTENT_V27?.state().error);
      assert.equal((await state(page)).ready, false); assert.equal(await page.locator('#assetList button').count(), 0);
      assert.equal(await page.locator('#assetLink').getAttribute('href'), null);
      overrides.delete(manifestPath); await page.locator('#retry').click(); await ready(page);
      const empty = structuredClone(manifest); empty.assets = []; registryFixture(empty, 'Temporary valid empty registry');
      await page.reload(); await page.waitForFunction(() => RE_REC_CONTENT_V27?.state().ready);
      const result = await state(page); assert.equal(result.available, 0); assert.equal(result.selectedId, null); assert.equal(result.cache.cached, 0);
      assert.equal(await page.locator('#assetList button').count(), 0); assert.equal(await page.locator('#assetLink').getAttribute('href'), null);
      return {invalidAdmissionRejected: true, realRegistryRetryPassed: true, emptyRegistryCards: 0, fixtureOnly: true};
    } finally {await context.close();}
  });

  await check('Integrity and decoder failures clear the preview and reservations; retry restores the real PNG', async () => {
    const asset = manifest.assets[0], actual = fs.readFileSync(path.join(root, asset.path));
    const altered = Buffer.from(actual); altered[altered.length - 1] ^= 1;
    fixture(asset.path, altered, 'Same-size PNG with deliberately changed SHA-256');
    const {context, page} = await open(route + '?id=' + asset.id);
    try {
      const checksumFailure = await failedImage(page); assert.match(checksumFailure.state.error, /Empreinte/);
      assert.equal((await pixels(page)).different, 0);
      overrides.delete(asset.path); await page.locator('#retry').click(); await ready(page, asset.id);
      const invalid = structuredClone(manifest), headerOnly = actual.subarray(0, 33);
      const entry = invalid.assets.find(item => item.id === asset.id); entry.bytes = headerOnly.length; entry.sha256 = hash(headerOnly);
      registryFixture(invalid, 'Registry describing the explicit invalid-decode fixture');
      fixture(asset.path, headerOnly, 'Valid PNG signature and IHDR, missing image data');
      await page.reload(); const decodeFailure = await failedImage(page);
      assert(decodeFailure.state.error); assert.equal((await pixels(page)).different, 0);
      assert(!/Empreinte|Dimensions du PNG|Signature PNG/.test(decodeFailure.state.error), 'This fixture must reach the actual bitmap decoder.');
      overrides.clear(); await page.reload(); await ready(page, asset.id);
      return {checksumFailure: checksumFailure.state.error, decodeFailure: decodeFailure.state.error,
        failureReservations: 0, realPNGRetryPassed: true, temporaryResponseFixturesOnly: true};
    } finally {await context.close();}
  });

  await check('Actual R31 budget eviction clears stale pixels and exposes a working reload control', async () => {
    const {context, page} = await open();
    try {
      await ready(page); const selectedId = (await state(page)).selectedId;
      await page.evaluate(() => RE_IMAGE_BUDGET_R31.clear('qa-v27-budget-fixture'));
      const evicted = await failedImage(page); assert.match(evicted.state.error, /libéré/);
      assert.equal((await pixels(page)).different, 0);
      await page.locator('#retry').click(); await ready(page, selectedId);
      const budget = await page.evaluate(() => RE_IMAGE_BUDGET_R31.state()); assert.equal(budget.owners['rec-v27'].assets, 1);
      return {selectedId, stalePixelsCleared: true, releasedReservations: 0, restoredReservations: 1,
        fixture: 'Explicit clear on the unchanged production budget manager'};
    } finally {await context.close();}
  });

  await check('Real mobile history navigation restores selection and full-image proportions after pagehide', async () => {
    const asset = manifest.assets.find(item => item.kind === 'stage') || manifest.assets.at(-1);
    const {context, page} = await open(route + '?id=' + asset.id + '&bg=light', {width: 390, height: 844});
    let cdp, observed = null;
    try {
      await ready(page, asset.id); const documentId = await page.evaluate(() => __v27DocumentId);
      const expectedURL = page.url(), beforePixels = await pixels(page);
      // Register after the real module and budget handlers. A microtask from an
      // init-script listener can run before later native listeners complete.
      await page.evaluate(() => {
        addEventListener('pagehide', event => {
          window.__v27Released = {trusted: event.isTrusted, persisted: event.persisted,
            state: RE_REC_CONTENT_V27.state(), budget: RE_IMAGE_BUDGET_R31.state()};
        });
      });
      // Playwright explicitly does not support BFCache lifecycle tracking:
      // https://playwright.dev/docs/navigations#backforward-cache-bfcache
      // Keep BFCache enabled and inspect the real Chromium document directly.
      cdp = await context.newCDPSession(page);
      await cdp.send('Page.enable'); await cdp.send('Runtime.enable');
      cdp.on('Runtime.exceptionThrown', event => pageErrors.push({route: expectedURL, observer: 'CDP BFCache return',
        message: event.exceptionDetails.exception?.description || event.exceptionDetails.text}));
      const initialHistory = await cdp.send('Page.getNavigationHistory');
      const target = initialHistory.entries[initialHistory.currentIndex]; assert.equal(target.url, expectedURL);
      await page.goto(origin + '/qa-v27-away.html');
      assert.equal(await page.evaluate(() => location.href), origin + '/qa-v27-away.html');
      const awayHistory = await cdp.send('Page.getNavigationHistory');
      assert.equal(awayHistory.currentIndex, initialHistory.currentIndex + 1);
      await cdp.send('Page.navigateToHistoryEntry', {entryId: target.id});
      const expression = `(() => {
        const state = globalThis.RE_REC_CONTENT_V27?.state();
        const canvas = document.getElementById('canvas'), box = canvas?.getBoundingClientRect();
        let pixels = null;
        if (canvas && state?.paintedId === ${JSON.stringify(asset.id)}) {
          const raw = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
          let digest = 2166136261, different = 0;
          for (let offset = 0; offset < raw.length; offset += 4) {
            digest = Math.imul(digest ^ raw[offset], 16777619);
            digest = Math.imul(digest ^ raw[offset + 1], 16777619);
            digest = Math.imul(digest ^ raw[offset + 2], 16777619);
            if (raw[offset] !== 16 || raw[offset + 1] !== 23 || raw[offset + 2] !== 25) different++;
          }
          pixels = {width: canvas.width, height: canvas.height, digest: (digest >>> 0).toString(16), different};
        }
        return {href: location.href, documentId: window.__v27DocumentId, history: window.__v27History,
          released: window.__v27Released, state, budget: globalThis.RE_IMAGE_BUDGET_R31?.state(), pixels,
          assetLink: document.getElementById('assetLink')?.href,
          downloadLink: document.getElementById('downloadLink')?.href,
          downloadName: document.getElementById('downloadLink')?.download,
          layout: box ? {width: box.width, height: box.height,
            pageWidth: document.documentElement.scrollWidth, viewport: innerWidth} : null};
      })()`;
      const deadline = Date.now() + 20000;
      for (;;) {
        try {
          const result = await cdp.send('Runtime.evaluate', {expression, returnByValue: true});
          if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
          observed = result.result.value;
        } catch (error) {
          if (!/Cannot find (?:default execution )?context|Execution context was destroyed/i.test(error.message)) throw error;
        }
        const s = observed?.state;
        if (observed?.href === expectedURL && s?.ready && s.pageActive && !s.loading && !s.error
          && s.selectedId === asset.id && s.paintedId === asset.id) break;
        if (Date.now() >= deadline) throw Error('Native Chromium history return did not restore the expected ready PNG.');
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      const currentHistory = await cdp.send('Page.getNavigationHistory');
      assert.equal(currentHistory.currentIndex, initialHistory.currentIndex);
      assert.equal(currentHistory.entries[currentHistory.currentIndex].id, target.id);
      assert.equal(observed.href, expectedURL);
      const restored = {...observed, sameDocument: observed.documentId === documentId,
        persisted: observed.history.some(event => event.type === 'pageshow' && event.persisted && event.trusted)};
      assert.equal(restored.state.background, 'light'); assert.equal(restored.state.cache.cached, 1);
      assert.equal(restored.state.cache.loading, 0); assert.equal(restored.budget.assets, 1);
      assert.equal(restored.budget.owners['rec-v27'].assets, 1);
      assert.equal(restored.state.cache.decodedPixels, asset.width * asset.height);
      assert.equal(restored.budget.reservedPixels, asset.width * asset.height);
      assert.equal(restored.assetLink, origin + '/' + asset.path); assert.equal(restored.downloadLink, restored.assetLink);
      assert.equal(restored.downloadName, asset.id + '.png'); assert.deepEqual(restored.pixels, beforePixels);
      if (restored.sameDocument) {
        const hiddenIndex = restored.history.findIndex(event => event.type === 'pagehide' && event.trusted);
        const shownIndex = restored.history.findIndex(event => event.type === 'pageshow' && event.persisted && event.trusted);
        assert(hiddenIndex >= 0 && shownIndex > hiddenIndex, 'A trusted persisted pageshow must follow the actual pagehide.');
        assert.equal(restored.released.trusted, true); assert.equal(restored.released.state.pageActive, false);
        assert.equal(restored.released.state.cache.cached, 0); assert.equal(restored.released.budget.reservedPixels, 0);
      }
      const layout = restored.layout;
      assert(Math.abs(layout.width / layout.height - 1.5) < .02);
      assert(layout.pageWidth <= layout.viewport + 2, 'The actual mobile page must not overflow horizontally.');
      const metrics = await cdp.send('Page.getLayoutMetrics');
      const shot = await cdp.send('Page.captureScreenshot', {format: 'png', fromSurface: true, captureBeyondViewport: true,
        clip: {x: 0, y: 0, width: Math.ceil(metrics.cssContentSize.width), height: Math.ceil(metrics.cssContentSize.height), scale: 1}});
      fs.writeFileSync(path.join(screenshots, 'atelier-mobile.png'), Buffer.from(shot.data, 'base64'));
      return {layout, restored, nativeHistoryEntry: target.id, canvasBefore: beforePixels,
        scope: restored.sameDocument && restored.persisted ? 'Actual BFCache restoration observed through native Chromium history and Runtime inspection.'
          : 'Actual history return observed; this run did not demonstrate same-document BFCache restoration.'};
    } catch (error) {
      throw new Error(error.message + '\nLast direct Chromium state: ' + JSON.stringify(observed), {cause: error});
    } finally {await cdp?.detach().catch(() => {}); await context.close();}
  });

  await check('Normal requests use unchanged delivered files and every registered PNG is served without uncaught errors', async () => {
    assert.deepEqual([...unavailable], [], 'Missing actual resources: ' + [...unavailable].join(', '));
    assert.deepEqual([...changedWhileServing], [], 'A source changed during this browser run.');
    assert.deepEqual(pageErrors, [], 'Actual pages emitted uncaught errors.'); assert.deepEqual(serverErrors, []);
    for (const asset of manifest.assets) assert.equal(served.get(asset.path)?.sha256, asset.sha256, 'The normal PNG response must match the real manifest.');
    return {filesServed: served.size, actualPNG: manifest.assets.length, intentionalFixtureResponses: fixtureResponses.length,
      missingResources: 0, pageErrors: 0, changedSourceFiles: 0};
  });
} catch (error) {
  checks.push({name: 'Browser setup and execution', pass: false, error: error.stack}); console.error(error.stack);
} finally {
  for (const delay of delays.values()) delay.release(); await browser?.close();
  server.closeAllConnections(); await new Promise(resolve => server.close(resolve));
  const testBytes = fs.readFileSync(fileURLToPath(import.meta.url));
  served.set('tests/browser-v27-integration.mjs', {path: 'tests/browser-v27-integration.mjs', bytes: testBytes.length, sha256: hash(testBytes)});
  const report = {schema: 'rec.v27.browser/1', createdAt: new Date().toISOString(),
    environment: {node: process.version, playwright: playwrightVersion, chromium: browserVersion, platform: process.platform},
    root: path.relative(checkout, root) || '.', passed: checks.filter(item => item.pass).length,
    failed: checks.filter(item => !item.pass).length, skipped: 0, checks, pageErrors, serverErrors,
    fixtureResponses, missingResources: [...unavailable], changedWhileServing: [...changedWhileServing],
    sourceFiles: [...served.values()].sort((a, b) => a.path.localeCompare(b.path)),
    limits: ['Generated static PNGs remain production candidates; these checks do not certify artistic 1:1 fidelity, native game frames, animation or combat admission.',
      'Keyboard and history navigation use actual Chromium events. Physical displays, touch hardware and gamepads are not certified.',
      'Invalid registry, checksum, decoder and eviction cases are explicit temporary HTTP/budget fixtures. Source files remain unchanged.'],
    globalR34GateReplaced: false};
  fs.mkdirSync(path.dirname(output), {recursive: true}); fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({passed: report.passed, failed: report.failed, report: path.relative(checkout, output)}));
  process.exitCode = report.failed ? 1 : 0;
}
