#!/usr/bin/env node
/** Targeted V26 delivery checks. This neither replaces nor relaxes the R34 guard. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baseline = '9c41502be58b534d18ec66071106dd3083e01cc1';
const argument = name => process.argv.find(value => value.startsWith(name + '='))?.slice(name.length + 1);
const output = path.resolve(root, argument('--report') || 'qa-v26/integration-source.json');
const distribution = argument('--dist') ? path.resolve(root, argument('--dist')) : null;
assert(output.startsWith(path.join(root, 'qa-v26') + path.sep), 'Write fresh V26 evidence under qa-v26; historical reports are protected.');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const read = file => fs.readFileSync(path.join(root, file));
const checks = [];
const sourceFiles = new Map();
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
function original(file) {
  return execFileSync('git', ['show', baseline + ':' + file], {cwd: root, maxBuffer: 64 * 1024 * 1024});
}
function record(file) {
  const bytes = read(file);
  sourceFiles.set(file, {path: file, bytes: bytes.length, sha256: hash(bytes)});
  return bytes;
}
function walk(directory) {
  const result = [];
  for (const entry of fs.readdirSync(path.join(root, directory), {withFileTypes: true})) {
    if (entry.name === '__pycache__' || entry.name.startsWith('.')) continue;
    const file = directory + '/' + entry.name;
    assert(!entry.isSymbolicLink(), 'A delivered V26 resource must not be a symlink: ' + file);
    if (entry.isDirectory()) result.push(...walk(file));
    else if (entry.isFile()) result.push(file);
  }
  return result.sort();
}
function check(name, run) {
  try {
    const detail = run();
    checks.push({name, pass: true, detail});
    console.log('PASS ' + name);
  } catch (error) {
    checks.push({name, pass: false, error: error.stack});
    console.error('FAIL ' + name + ': ' + error.message);
  }
}

check('Published engine, vault, data, replay contracts and historical guards are byte-identical to the V26 starting commit', () => {
  for (const file of preserved) {
    const current = record(file), before = original(file);
    assert.equal(hash(current), hash(before), 'Published file changed: ' + file);
  }
  return {baseline, files: preserved, count: preserved.length};
});

check('Operations loads its versioned controller and retains the original vault and contract mounts', () => {
  const before = original('operations.html').toString('utf8');
  const current = record('operations.html').toString('utf8');
  const oldMount = '<script src="src/operations.js"></script>';
  const added = current.match(/<script\b[^>]*\bsrc="modules\/operations-v26\/[^"?#]+\.js"[^>]*><\/script>/g) || [];
  assert.equal(before.split(oldMount).length, 2, 'The previous controller must have one known mount.');
  assert(added.some(tag => tag.includes('/controller.js"')), 'The V26 controller is not mounted.');
  assert.equal(current.includes(oldMount), false, 'Two operations controllers must never own the same page.');
  const additions = [
    /<link rel="stylesheet" href="modules\/operations-v26\/presentation\.css">/g,
    /<section class="operation-encounter-v26"[^>]*>[\s\S]*?<\/section>/g,
    /<button id="recoverFightV26"[^>]*>[\s\S]*?<\/button>/g,
    /<details class="operation-route-v26"[^>]*>[\s\S]*?<\/details>/g
  ];
  let projected = current.replace(added.join(''), oldMount);
  for (const expression of additions) {
    const matches = projected.match(expression) || [];
    assert.equal(matches.length, 1, 'Each V26 presentation mount must be present exactly once: ' + expression);
    projected = projected.replace(matches[0], '');
  }
  assert.equal(projected, before, 'Published operations markup must remain byte-identical outside the versioned presentation additions.');
  for (const id of ['encounterNameV26', 'encounterArenaV26', 'encounterScopeV26', 'recoverFightV26', 'runRouteV26']) {
    assert.equal(current.split('id="' + id + '"').length, 2, 'The V26 control must have a single DOM owner: ' + id);
  }
  for (const tag of added) {
    const file = tag.match(/\bsrc="([^"]+)"/)[1];
    record(file);
  }
  const vault = '<script src="src/operation-vault-v061.js"></script>';
  assert(current.indexOf(vault) < current.indexOf(added[0]), 'The existing vault must be ready before the new controller.');
  return {mounts: added, presentationBlocks: additions.length, originalControllerAndMarkupPreserved: true};
});

check('Animation delivery contains twelve independent PNG resources at build-owned paths', () => {
  const manifestPath = 'modules/rec-animation-v26/manifest.json';
  const manifest = JSON.parse(record(manifestPath));
  assert.equal(manifest.schema, 'rec.animation-review.v26/1');
  assert.equal(manifest.families.length, 3);
  const assets = [...new Set(manifest.families.flatMap(family => family.frames.map(frame => frame.path)))].sort();
  assert.equal(assets.length, 12, 'The V26 animation reader must refer to twelve independent PNG files.');
  const records = [];
  for (const file of assets) {
    assert(/^modules\/rec-animation-v26\/assets\/[a-zA-Z0-9_-]+\.png$/.test(file), 'A runtime image must belong to the distributed V26 module.');
    assert.equal(path.posix.normalize(file), file, 'Asset paths must not traverse directories.');
    const bytes = record(file);
    assert(bytes.length > 33 && bytes.length < 100 * 1024 * 1024, 'Invalid PNG resource size: ' + file);
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'Invalid PNG signature: ' + file);
    records.push({path: file, bytes: bytes.length, width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20), sha256: hash(bytes)});
  }
  assert.equal(new Set(records.map(item => item.sha256)).size, 12, 'The twelve frames must not be duplicated files.');
  return {count: records.length, assets: records, scope: 'File signatures and unique bytes; detailed alpha and provenance are checked by finalize_manifest.py --check.'};
});

check('Both V26 modules are included by the existing static build and contain no archival image dependency', () => {
  const build = record('scripts/build.mjs').toString('utf8');
  assert.equal(hash(read('scripts/build.mjs')), hash(original('scripts/build.mjs')), 'The existing build must remain unchanged for this additive module delivery.');
  assert(build.includes("'modules'") && build.includes("await cp(path.join(root,name),path.join(output,name),{recursive:true})"), 'The current build must copy modules recursively.');
  const delivered = ['operations.html', ...walk('modules/operations-v26'), ...walk('modules/rec-animation-v26')];
  for (const file of delivered) {
    const bytes = record(file);
    if (/\.(?:html|js)$/.test(file)) {
      assert(!/(?:src\s*=|(?:fetch|loadImage)\s*\()[^\n;]*production-archives\/rec-media/.test(bytes.toString('utf8')),
        'Runtime assets must be served from the distributed module: ' + file);
    }
    if (distribution) {
      const target = path.join(distribution, file);
      assert(fs.existsSync(target), 'The actual static build omitted: ' + file);
      assert.equal(hash(fs.readFileSync(target)), hash(bytes), 'The actual static build contains stale bytes: ' + file);
    }
  }
  return {files: delivered.length, distributionVerified: !!distribution, distribution: distribution ? path.relative(root, distribution) : null,
    scope: distribution ? 'Actual npm build output compared byte for byte.' : 'Source mount and current build copy rule checked; no build execution is claimed.'};
});

record('scripts/verify-v26-integration.mjs');
const report = {
  schema: 're.bow.v26-integration/1', createdAt: new Date().toISOString(), baseline,
  commit: execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim(),
  environment: {node: process.version, platform: process.platform, architecture: process.arch},
  passed: checks.filter(item => item.pass).length, failed: checks.filter(item => !item.pass).length,
  checks, sourceFiles: [...sourceFiles.values()].sort((a, b) => a.path.localeCompare(b.path)),
  scope: 'Targeted V26 source/build integration. Original combat, save and replay code is preserved; this report is not a global R34 pass or artistic 1:1 certification.',
  knownPreexistingGate: {
    baseline, workflow: 'B.O.W. Protocol QA',
    url: 'https://github.com/darknigthmare/resident-evil-bow-protocol/actions/runs/47719236411/job/146302723914',
    error: 'Unknown R34 addition: .agents/skills/3dviz-pro-max/SKILL.md',
    changedOrBypassed: false
  }
};
fs.mkdirSync(path.dirname(output), {recursive: true});
fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({passed: report.passed, failed: report.failed, report: path.relative(root, output)}));
process.exitCode = report.failed ? 1 : 0;
