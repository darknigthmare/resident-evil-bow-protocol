#!/usr/bin/env node
/** Additive V31 media delivery checks; no historical media, evidence, assembler, verifier or workflow is rewritten. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateManifest} from '../modules/rec-content-v27/reader.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baseline = 'f5eef3f032c5538277d1697c616ede0d7be0fc1d';
const modulePath = 'modules/rec-content-v31';
const atelierPath = 'modules/rec-content-v27';
const argument = name => process.argv.find(value => value.startsWith(name + '='))?.slice(name.length + 1);
const output = path.resolve(root, argument('--report') || 'qa-v31/content-source.json');
const distribution = argument('--dist') ? path.resolve(root, argument('--dist')) : null;
assert(output.startsWith(path.join(root, 'qa-v31') + path.sep), 'Fresh evidence belongs under qa-v31.');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const blobHash = bytes => createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
const read = file => fs.readFileSync(path.join(root, file));
const sourceFiles = new Map(), checks = [];
const preserved = [
  'src/operations.js', 'src/operation-vault-v061.js', 'src/runtime-contract.js',
  'src/catalog-replay-contract.js', 'src/context-contract.js',
  'src/combat-foundation-v060.js', 'src/unified-engine-v060.js',
  'src/combat-host-v060.js', 'src/re-renderer.js',
  'data/roster.json', 'data/catalog-expansion-v070.json',
  'scripts/verify-current-r32.mjs', 'scripts/verify-current-r33.mjs',
  'scripts/verify-current-r34.mjs', 'tests/verify-current-guard-r34.mjs',
  'package.json', '.github/workflows/ci.yml', '.github/workflows/source-fidelity-r34.yml'
];
const original = file => execFileSync('git', ['show', baseline + ':' + file], {cwd: root, maxBuffer: 64 * 1024 * 1024});
const publishedTree = execFileSync('git', ['ls-tree', '-r', '-z', baseline], {cwd: root, maxBuffer: 64 * 1024 * 1024})
  .toString('utf8').split('\0').filter(Boolean).map(row => {
    const [description, file] = row.split('\t'), [mode, type, sha] = description.split(' ');
    return {path: file, mode, type, sha};
  });
function record(file) {
  const bytes = read(file);
  sourceFiles.set(file, {path: file, bytes: bytes.length, sha256: hash(bytes)});
  return bytes;
}
function walk(directory) {
  return fs.readdirSync(path.join(root, directory), {withFileTypes: true}).flatMap(entry => {
    if (entry.name === '__pycache__' || entry.name.startsWith('.')) return [];
    const file = directory + '/' + entry.name;
    assert(!entry.isSymbolicLink(), 'Delivered resources cannot be symlinks: ' + file);
    return entry.isDirectory() ? walk(file) : entry.isFile() ? [file] : [];
  }).sort();
}
function check(name, run) {
  try {const detail = run(); checks.push({name, pass: true, detail}); console.log('PASS ' + name);}
  catch (error) {checks.push({name, pass: false, error: error.stack}); console.error('FAIL ' + name + ': ' + error.message);}
}

check('The eighteen published engine, save, replay, roster and guard files are preserved', () => {
  for (const file of preserved) assert.equal(hash(record(file)), hash(original(file)), 'Published file changed: ' + file);
  return {baseline, count: preserved.length, files: preserved};
});

check('Published V27, V28, V29 and V30 media, evidence, assemblers, verifiers and workflows retain their exact bytes', () => {
  const lots = [];
  for (const version of [27, 28, 29, 30]) {
    const directory = 'modules/rec-content-v' + version;
    const archive = 'production-archives/rec-media/v' + version + '/';
    const extra = ['docs/STAGES_V' + version + '.md', 'scripts/assemble-v' + version + '.py',
      'scripts/verify-v' + version + '-content.mjs', '.github/workflows/content-v' + version + '.yml'];
    // V27 recipes remain immutable. The two V28 recipes intentionally evolve:
    // V99 remains the unknown sentinel; the browser recipe gains an explicit V31 profile.
    if (version === 27) extra.push('tests/browser-v27-integration.mjs', 'tests/rec-content-v27.test.mjs');
    const files = publishedTree.filter(entry => entry.type === 'blob' &&
      (entry.path.startsWith(archive) || entry.path.startsWith(directory + '/assets/') ||
        entry.path === directory + '/manifest.json' || entry.path.startsWith('qa-v' + version + '/') || extra.includes(entry.path)))
      .map(entry => entry.path).sort();
    assert(files.includes(directory + '/manifest.json'), 'The published registry must be included: V' + version);
    for (const file of files) assert.equal(hash(record(file)), hash(original(file)), 'Published resource changed: ' + file);
    for (const folder of [archive.slice(0, -1), directory + '/assets']) {
      assert.deepEqual(walk(folder), files.filter(file => file.startsWith(folder + '/')),
        'No additions, removals or replacements are permitted inside published media/archive directories.');
    }
    lots.push({release: 'V' + version, count: files.length, files});
  }
  return {baseline, count: lots.reduce((total, lot) => total + lot.count, 0), lots,
    allowedEvolution: ['modules/rec-content-v27/index.html', 'modules/rec-content-v27/style.css',
      'modules/rec-content-v27/page.js', 'modules/rec-content-v27/reader.js',
      'tests/rec-content-v28.test.mjs', 'tests/browser-v28-integration.mjs'],
    sharedPresentationCode: 'The shared gallery and two V28 recipes deliberately support the new V31 release. Real V27 unchanged, V28 default, V29 explicit, V30 explicit and V31 explicit browser runs are required separately.'};
});

let manifest;
check('The V31 registry identifies source-specific candidates without asserting combat admission or native certification', () => {
  manifest = validateManifest(JSON.parse(record(modulePath + '/manifest.json')), 'V31');
  assert.equal(manifest.baseCommit, baseline, 'The V31 registry must identify its actual published starting point.');
  for (const flag of ['canonicalFidelityCertified', 'combatAdmission', 'originalGameFrames', 'nativeAnimationCertified']) {
    assert.equal(manifest[flag], false, 'Unsupported manifest claim: ' + flag);
  }
  const historicalIDs = new Map(), historicalRegistries = [];
  for (const version of [21, 22, 23, 24, 25, 26, 27, 28, 29, 30]) {
    const file = 'production-archives/rec-media/v' + version + '/ASSET_MANIFEST_V' + version + '.json';
    const bytes = original(file), registry = JSON.parse(bytes);
    for (const asset of registry.assets || []) {
      const id = asset.asset_id ?? asset.id;
      if (typeof id === 'string') historicalIDs.set(id, file);
    }
    historicalRegistries.push({path: file, sha256: hash(bytes), entries: registry.assets?.length || 0});
  }
  const identities = new Set(), paths = new Set();
  for (const asset of manifest.assets) {
    assert(!identities.has(asset.id), 'Duplicate identity: ' + asset.id); identities.add(asset.id);
    assert(!historicalIDs.has(asset.id), 'Asset ID already published in V21–V30: ' + asset.id + ' / ' + historicalIDs.get(asset.id));
    assert.equal(asset.path, modulePath + '/assets/' + asset.id + '.png', 'ID and PNG path must correspond exactly.');
    assert(!paths.has(asset.path), 'Duplicate path: ' + asset.path); paths.add(asset.path);
    assert.equal(asset.alpha, asset.kind !== 'stage', 'Sprites require transparency; stage images require a complete opaque canvas.');
    for (const flag of ['combatAdmission', 'engineAdmitted', 'canonicalFidelityCertified', 'originalGameFrame', 'originalGameFrames', 'nativeAnimationCertified']) {
      assert(asset[flag] === undefined || asset[flag] === false, 'Unsupported asset claim: ' + asset.id + ' / ' + flag);
    }
  }
  assert.equal(hash(record('src/re-data.js')), hash(original('src/re-data.js')), 'The main fighter/catalogue data changed.');
  return {assets: manifest.assets.length, kinds: Object.fromEntries(['character', 'costume', 'stage'].map(kind => [kind, manifest.assets.filter(asset => asset.kind === kind).length])),
    historicalIdentityAudit: {baseline, registries: historicalRegistries, exactIDCollisions: 0},
    canonicalFidelityCertified: false, combatAdmission: false, nativeAnimationCertified: false};
});

check('Every registered PNG decodes with the declared hash, dimensions and alpha, with no duplicate historical bytes', () => {
  assert(manifest, 'A valid manifest is required before checking resources.');
  const oldBlobs = new Map();
  for (const entry of publishedTree) {
    if (entry.type === 'blob' && /\.png$/i.test(entry.path)) oldBlobs.set(entry.sha, entry.path);
  }
  const digests = new Set();
  for (const asset of manifest.assets) {
    const bytes = record(asset.path);
    assert.equal(bytes.length, asset.bytes, 'File size differs: ' + asset.id);
    assert.equal(hash(bytes), asset.sha256, 'SHA-256 differs: ' + asset.id);
    assert(!digests.has(asset.sha256), 'Two IDs refer to identical PNG bytes: ' + asset.id); digests.add(asset.sha256);
    assert(!oldBlobs.has(blobHash(bytes)), 'New PNG is an unchanged historical file: ' + asset.id + ' / ' + oldBlobs.get(blobHash(bytes)));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'Invalid PNG signature: ' + asset.id);
    assert(bytes.length >= 33, 'The PNG must contain a complete IHDR: ' + asset.id);
    assert.equal(bytes.readUInt32BE(8), 13, 'Invalid IHDR chunk: ' + asset.id);
    assert.equal(bytes.subarray(12, 16).toString(), 'IHDR', 'Missing IHDR chunk: ' + asset.id);
    assert.equal(bytes.readUInt32BE(16), asset.width, 'Header width differs: ' + asset.id);
    assert.equal(bytes.readUInt32BE(20), asset.height, 'Header height differs: ' + asset.id);
  }
  const decoded = JSON.parse(execFileSync(process.env.V31_PYTHON || 'python3', ['-c', `
import json, sys
from PIL import Image
records = []
for path in json.load(sys.stdin):
    with Image.open(path) as image:
        image.load()
        if image.format != 'PNG' or image.mode not in ('RGB', 'RGBA'):
            raise ValueError('Expected an RGB or RGBA PNG: ' + path)
        width, height = image.size
        if image.mode == 'RGBA':
            alpha = image.getchannel('A')
            histogram = alpha.histogram()
            bounds = alpha.point(lambda value: 255 if value >= 128 else 0).getbbox()
            extent = list(alpha.getextrema())
        else:
            histogram = [0] * 255 + [width * height]
            bounds, extent = (0, 0, width, height), [255, 255]
        records.append(dict(path=path, width=width, height=height, mode=image.mode,
            alphaRange=extent, transparentPixels=histogram[0],
            lowAlphaPixels1To32=sum(histogram[1:33]), visiblePixels128To255=sum(histogram[128:]),
            visibleBounds=list(bounds) if bounds else None,
            visibleMargins=dict(left=bounds[0], top=bounds[1], right=width-bounds[2], bottom=height-bounds[3]) if bounds else None))
print(json.dumps(records))
`], {cwd: root, input: JSON.stringify(manifest.assets.map(asset => asset.path)), encoding: 'utf8', maxBuffer: 4 * 1024 * 1024}));
  assert.equal(decoded.length, manifest.assets.length);
  for (const [index, measured] of decoded.entries()) {
    const asset = manifest.assets[index];
    assert.equal(measured.width, asset.width, 'Decoded width differs: ' + asset.id);
    assert.equal(measured.height, asset.height, 'Decoded height differs: ' + asset.id);
    assert(measured.visiblePixels128To255 > 0, 'PNG has no visible subject: ' + asset.id);
    if (asset.alpha) {
      assert.equal(measured.mode, 'RGBA', 'Sprite lacks RGBA channels: ' + asset.id);
      assert.equal(measured.alphaRange[0], 0, 'Sprite lacks fully transparent pixels: ' + asset.id);
    } else assert.deepEqual(measured.alphaRange, [255, 255], 'Stage must be fully opaque: ' + asset.id);
  }
  const actual = fs.existsSync(path.join(root, modulePath, 'assets'))
    ? walk(modulePath + '/assets').filter(file => /\.png$/i.test(file)) : [];
  assert.deepEqual(actual, manifest.assets.map(asset => asset.path).sort(), 'An asset is missing or unregistered.');
  return {count: decoded.length, pngs: decoded, duplicateNewOrHistoricalBytes: 0,
    marginQualification: 'Actual alpha >=128 bounds reported in source pixels; no arbitrary fill ratio or artistic cropping certification is applied.'};
});

check('The visible DEV route and static build serve all V31 resources without archival image dependencies', () => {
  const dev = record('dev.html').toString('utf8');
  assert(dev.includes('href="' + atelierPath + '/index.html?lot=V31"'), 'The V31 profile must be visibly reachable from the DEV centre.');
  assert(dev.includes('href="' + atelierPath + '/index.html"'), 'The existing default V27 route must remain available.');
  assert(dev.includes('href="' + atelierPath + '/index.html?lot=V28"'), 'The existing explicit V28 route must remain available.');
  assert(dev.includes('href="' + atelierPath + '/index.html?lot=V29"'), 'The existing explicit V29 route must remain available.');
  assert(dev.includes('href="' + atelierPath + '/index.html?lot=V30"'), 'The existing explicit V30 route must remain available.');
  const build = record('scripts/build.mjs');
  assert.equal(hash(build), hash(original('scripts/build.mjs')), 'The current build must remain unchanged.');
  assert(build.toString().includes("'modules'") && build.toString().includes('recursive:true'), 'The existing module copy rule is required.');
  assert(manifest, 'A valid V31 manifest is required before checking the shared atelier routes.');
  assert.deepEqual(walk(modulePath), [modulePath + '/manifest.json', ...manifest.assets.map(asset => asset.path)].sort(),
    'V31 supplies data and PNGs only; its presentation must use the existing shared atelier.');
  const files = ['dev.html', ...walk(atelierPath), ...walk('modules/rec-content-v28'), ...walk('modules/rec-content-v29'), ...walk('modules/rec-content-v30'), ...walk(modulePath)];
  for (const file of files) {
    const bytes = record(file);
    if (/\.(?:html|js|css)$/.test(file)) {
      assert(!/(?:src\s*=|(?:fetch|loadImage)\s*\(|url\s*\()[^\n;]*production-archives\/rec-media/.test(bytes.toString('utf8')),
        'Runtime image dependency points into non-deployed archives: ' + file);
    }
    if (distribution) {
      const target = path.join(distribution, file);
      assert(fs.existsSync(target), 'The actual build omitted: ' + file);
      assert.equal(hash(fs.readFileSync(target)), hash(bytes), 'The actual build contains stale bytes: ' + file);
    }
  }
  // The extended atelier still reuses unchanged bounded bytes and image budget implementations.
  for (const file of ['modules/rec-animation-v26/reader.js', 'modules/fidelity-r31/performance/image-budget.js']) {
    const bytes = record(file);
    assert.equal(hash(bytes), hash(original(file)), 'A shared historical reader/budget was altered: ' + file);
    if (distribution) assert.equal(hash(fs.readFileSync(path.join(distribution, file))), hash(bytes), 'A runtime dependency was omitted or stale: ' + file);
  }
  return {files: files.length, distributionVerified: !!distribution,
    defaultRelease: 'V27', explicitReleaseRoute: atelierPath + '/index.html?lot=V31',
    distribution: distribution ? path.relative(root, distribution) : null,
    scope: distribution ? 'Actual build output compared byte for byte.' : 'Source route and build copy rule only; no build execution is claimed.'};
});

record('scripts/verify-v31-content.mjs');
const report = {schema: 'rec.v31.content-verification/1', createdAt: new Date().toISOString(), baseline,
  commit: execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim(),
  environment: {node: process.version, platform: process.platform, architecture: process.arch},
  passed: checks.filter(item => item.pass).length, failed: checks.filter(item => !item.pass).length,
  checks, sourceFiles: [...sourceFiles.values()].sort((a, b) => a.path.localeCompare(b.path)),
  scope: 'V31 source/build integrity and real image decoding, plus exact preservation of published V27/V28/V29/V30 media/evidence. Shared V27/V28/V29/V30/V31 UI behavior requires the separate actual browser regression recipes. This is not combat admission, native animation proof or artistic 1:1 certification.'};
fs.mkdirSync(path.dirname(output), {recursive: true});
fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({passed: report.passed, failed: report.failed, report: path.relative(root, output)}));
process.exitCode = report.failed ? 1 : 0;
