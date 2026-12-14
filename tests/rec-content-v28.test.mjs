import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {releaseProfile, validateManifest, localPath, loadManifest, AssetImage, filterAssets, drawRectangle}
  from '../modules/rec-content-v27/reader.js';

const v27 = JSON.parse(await readFile(new URL('../modules/rec-content-v27/manifest.json', import.meta.url), 'utf8'));
// Explicit test fixture only. It never writes a replacement registry or claims a generated V28 asset.
const fixture = release => {
  const manifest = structuredClone(v27), profile = releaseProfile(release);
  manifest.release = profile.release; manifest.schema = profile.schema;
  for (const asset of manifest.assets) asset.path = profile.prefix + 'assets/' + asset.id + '.png';
  return manifest;
};

test('known immutable profiles preserve the V27 defaults and separate V28 schema, paths and budget owner', () => {
  assert.equal(releaseProfile(), releaseProfile('V27'));
  for (const release of ['V27', 'V28']) {
    const profile = releaseProfile(release);
    assert(Object.isFrozen(profile)); assert.equal(profile.release, release);
    assert.equal(profile.schema, 'rec.content-' + release.toLowerCase() + '/1');
    assert.equal(profile.manifestPath, profile.prefix + 'manifest.json');
    assert.equal(profile.owner, 'rec-' + release.toLowerCase());
    assert.throws(() => {profile.prefix = 'https://other.invalid/';});
  }
  for (const unknown of ['', null, 28, {}, ['V28'], 'v28', 'V29', '__proto__', 'constructor',
    'https://other.invalid/manifest.json', '../rec-content-v28']) assert.throws(() => releaseProfile(unknown));
});

test('a manifest cannot choose its own release or mix an asset path from another lot', () => {
  const v28 = fixture('V28');
  assert.doesNotThrow(() => validateManifest(v27));
  assert.doesNotThrow(() => validateManifest(v28, 'V28'));
  assert.throws(() => validateManifest(v28));
  assert.throws(() => validateManifest(v27, 'V28'));
  for (const release of ['V27', 'V28']) {
    const other = release === 'V27' ? 'V28' : 'V27';
    const schema = fixture(release); schema.schema = releaseProfile(other).schema;
    assert.throws(() => validateManifest(schema, release));
    const path = fixture(release); path.assets[0].path = releaseProfile(other).prefix + 'assets/' + path.assets[0].id + '.png';
    assert.throws(() => validateManifest(path, release));
  }
});

test('only the exact local manifest and PNG paths of the selected lot can be requested', () => {
  for (const release of ['V27', 'V28']) {
    const profile = releaseProfile(release), other = releaseProfile(release === 'V27' ? 'V28' : 'V27');
    assert(localPath(profile.manifestPath, 'json', release).endsWith('/' + profile.manifestPath));
    assert(localPath(profile.prefix + 'assets/a_valid-1.png', 'png', release).endsWith('/assets/a_valid-1.png'));
    for (const path of [other.manifestPath, profile.manifestPath + '?lot=' + release, profile.prefix + '../manifest.json']) {
      assert.throws(() => localPath(path, 'json', release));
    }
    for (const path of [other.prefix + 'assets/a.png', profile.prefix + 'assets/a.png?x=1',
      profile.prefix + 'assets/../a.png', profile.prefix + 'assets/%2e%2e/a.png',
      profile.prefix + 'assets/a.png#x', 'https://other.invalid/a.png']) assert.throws(() => localPath(path, 'png', release));
    assert.throws(() => localPath(profile.prefix + 'assets/a.png', 'svg', release));
  }
});

test('manifest fetches use the explicitly requested profile and validate the returned release', async () => {
  const original = globalThis.fetch, requested = [], controller = new AbortController();
  let response = fixture('V28');
  globalThis.fetch = async (url, options) => {
    requested.push({url, signal: options.signal}); return new Response(JSON.stringify(response));
  };
  try {
    assert.equal((await loadManifest(controller.signal, 'V28')).release, 'V28');
    assert(requested[0].url.endsWith('/modules/rec-content-v28/manifest.json'));
    assert.equal(requested[0].signal, controller.signal);
    await assert.rejects(loadManifest(controller.signal), /Registre V27 invalide/);
    assert(requested[1].url.endsWith('/modules/rec-content-v27/manifest.json'));
    response = structuredClone(v27);
    assert.equal((await loadManifest(controller.signal)).release, 'V27');
    const before = requested.length;
    await assert.rejects(loadManifest(controller.signal, 'https://other.invalid/manifest.json'));
    assert.equal(requested.length, before, 'Unknown profiles must fail before network access.');
  } finally {globalThis.fetch = original;}
});

test('an image reader refuses another lot before fetch or decode, and unknown constructors fail closed', async () => {
  const original = globalThis.fetch; let requests = 0;
  globalThis.fetch = async () => {requests++; throw Error('Unexpected image request');};
  try {
    const reader27 = new AssetImage(), reader28 = new AssetImage({release: 'V28'});
    assert.equal(reader27.profile.owner, 'rec-v27'); assert.equal(reader28.profile.owner, 'rec-v28');
    await assert.rejects(reader27.load(fixture('V28').assets[0]));
    await assert.rejects(reader28.load(v27.assets[0]));
    reader28.suspend(); await assert.rejects(reader28.load(fixture('V28').assets[0]), /suspendu/);
    assert.equal(requests, 0); assert.throws(() => new AssetImage({release: 'unknown'}));
    assert.deepEqual(reader27.state(), {cached: 0, loading: 0, decodedPixels: 0});
    assert.deepEqual(reader28.state(), reader27.state());
  } finally {globalThis.fetch = original;}
});

test('V28 retains the same explicit certification, identity, integrity and source restrictions', () => {
  const mutations = [
    manifest => {manifest.assets[0].id = 123;},
    manifest => {manifest.assets[0].sha256 = 123;},
    manifest => {manifest.assets[0].sources[0].page = 'javascript:alert(1)';},
    manifest => {manifest.assets[0].sources[0].image = 'https://user:password@other.invalid/x.png';},
    manifest => {manifest.assets[0].width = 4097;},
    manifest => {manifest.assets[0].bytes = 12 * 1024 * 1024 + 1;},
    manifest => {manifest.assets.push(structuredClone(manifest.assets[0]));}
  ];
  for (const flag of ['combatAdmission', 'canonicalFidelityCertified', 'originalGameFrames', 'nativeAnimationCertified']) {
    mutations.push(manifest => {manifest[flag] = true;});
  }
  for (const mutate of mutations) {const manifest = fixture('V28'); mutate(manifest); assert.throws(() => validateManifest(manifest, 'V28'));}
  const empty = fixture('V28'); empty.assets = [];
  assert.doesNotThrow(() => validateManifest(empty, 'V28')); assert.deepEqual(filterAssets(empty.assets), []);
});

test('the actual V28 registry is separate from unchanged V27 and contains complete proportion-preserving assets', async () => {
  const actual = JSON.parse(await readFile(new URL('../modules/rec-content-v28/manifest.json', import.meta.url), 'utf8'));
  validateManifest(actual, 'V28'); assert(actual.assets.length > 0);
  assert.throws(() => validateManifest(actual));
  assert(actual.assets.every(asset => !v27.assets.some(old => old.id === asset.id || old.path === asset.path)));
  for (const asset of actual.assets) {
    assert.equal(asset.alpha, asset.kind !== 'stage');
    const rectangle = drawRectangle(asset, 960, 640);
    assert(rectangle.scale > 0 && rectangle.x >= 0 && rectangle.y >= 0);
    assert(rectangle.x + rectangle.width <= 960 + 1e-8 && rectangle.y + rectangle.height <= 640 + 1e-8);
    assert(Math.abs(rectangle.width / rectangle.height - asset.width / asset.height) < 1e-10);
    assert(filterAssets(actual.assets, asset.kind, asset.label).some(match => match.id === asset.id));
  }
});
