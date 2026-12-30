import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateManifest, localPath, filterAssets, drawRectangle, boundedBytes} from '../modules/rec-content-v27/reader.js';

const manifest = JSON.parse(await readFile(new URL('../modules/rec-content-v27/manifest.json', import.meta.url), 'utf8'));
const copy = () => structuredClone(manifest);
test('real registry retains identity, edition and explicit candidate scope', () => {
  assert.equal(validateManifest(copy()).schema, 'rec.content-v27/1');
  for (const flag of ['canonicalFidelityCertified', 'combatAdmission', 'originalGameFrames', 'nativeAnimationCertified']) assert.equal(manifest[flag], false);
  for (const asset of manifest.assets) {
    assert.equal(asset.path, 'modules/rec-content-v27/assets/' + asset.id + '.png');
    assert.equal(asset.alpha, asset.kind !== 'stage');
    assert(asset.edition.trim()); assert(asset.sources.length > 0);
  }
});
test('an empty result set is supported without claiming a completed asset', () => {
  const empty = copy(); empty.assets = [];
  assert.doesNotThrow(() => validateManifest(empty));
  assert.deepEqual(filterAssets([], 'all', ''), []);
  assert.deepEqual(filterAssets(manifest.assets, 'all', 'no-such-v27-character-927401'), []);
});
test('traversal, external PNGs, path-ID disagreement and duplicate identity are rejected', () => {
  for (const value of ['../asset.png', 'modules/rec-content-v27/assets/../x.png', 'https://other.invalid/x.png',
    'modules/rec-content-v27/assets/x.png?x=1', 'production-archives/rec-media/v27/assets/x.png']) assert.throws(() => localPath(value));
  if (!manifest.assets.length) return;
  const mismatch = copy(); mismatch.assets[0].path = 'modules/rec-content-v27/assets/different.png';
  assert.throws(() => validateManifest(mismatch));
  const duplicate = copy(); duplicate.assets.push(structuredClone(duplicate.assets[0]));
  assert.throws(() => validateManifest(duplicate));
});
test('unsupported admission and certification claims are rejected', () => {
  for (const flag of ['canonicalFidelityCertified', 'combatAdmission', 'originalGameFrames', 'nativeAnimationCertified']) {
    const changed = copy(); changed[flag] = true; assert.throws(() => validateManifest(changed), flag);
  }
});
test('invalid resource metadata and unsafe references cannot enter the reader', () => {
  if (!manifest.assets.length) return;
  for (const mutate of [
    asset => {asset.id = 123; asset.path = 'modules/rec-content-v27/assets/123.png';},
    asset => {asset.sha256 = 123;},
    asset => {asset.width = 0;}, asset => {asset.width = 4097;},
    asset => {asset.width = 4096; asset.height = 4096;}, asset => {asset.bytes = 12 * 1024 * 1024 + 1;},
    asset => {asset.sha256 = 'not-a-digest';}, asset => {asset.sources[0].page = 'javascript:alert(1)';},
    asset => {asset.kind = 'fighter';}
  ]) {const changed = copy(); mutate(changed.assets[0]); assert.throws(() => validateManifest(changed));}
});
test('category and accent-insensitive search compose without changing the source array', () => {
  const assets = [
    {id: 'one', kind: 'character', label: 'Créature première', person: 'Élodie', edition: 'Édition 2012', costume: 'Manteau'},
    {id: 'two', kind: 'costume', label: 'Tenue hivernale', person: 'Elodie', edition: 'Édition 2015', costume: 'Bleu'},
    {id: 'three', kind: 'stage', label: 'Cité', person: '', edition: 'Édition 2012', costume: ''}
  ];
  const before = structuredClone(assets);
  assert.deepEqual(filterAssets(assets, 'all', 'ELODIE').map(asset => asset.id), ['one', 'two']);
  assert.deepEqual(filterAssets(assets, 'character', 'elodie').map(asset => asset.id), ['one']);
  assert.deepEqual(filterAssets(assets, 'stage', 'cite').map(asset => asset.id), ['three']);
  assert.deepEqual(filterAssets(assets, 'costume', 'bleu').map(asset => asset.id), ['two']);
  assert.deepEqual(filterAssets(assets, 'all', '2012').map(asset => asset.id), ['one', 'three']);
  assert.deepEqual(assets, before);
});
test('portrait sprites and wide stages retain every source border and their proportions', () => {
  const shapes = [...manifest.assets,
    {kind: 'character', width: 1024, height: 1536}, {kind: 'stage', width: 1536, height: 1024},
    {kind: 'stage', width: 2048, height: 768}];
  for (const asset of shapes) for (const [width, height] of [[960, 640], [320, 213]]) {
    const rect = drawRectangle(asset, width, height);
    assert(rect.x >= -1e-8 && rect.y >= -1e-8 && rect.x + rect.width <= width + 1e-8 && rect.y + rect.height <= height + 1e-8);
    assert(Math.abs(rect.width / rect.height - asset.width / asset.height) < 1e-10);
    assert(Math.abs(rect.width / asset.width - rect.height / asset.height) < 1e-10);
    assert(rect.scale > 0);
  }
});
test('bounded resource reads reject truncation, oversize responses and failed HTTP status', async () => {
  assert.deepEqual([...await boundedBytes(new Response(new Uint8Array([1, 2, 3])), 3, 3)], [1, 2, 3]);
  await assert.rejects(boundedBytes(new Response(new Uint8Array([1, 2])), 3, 3));
  await assert.rejects(boundedBytes(new Response(new Uint8Array([1, 2, 3, 4])), 3, 3));
  await assert.rejects(boundedBytes(new Response('x', {status: 404}), 3));
});
