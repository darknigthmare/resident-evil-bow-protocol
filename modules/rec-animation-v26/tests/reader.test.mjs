import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateManifest, localPath, frameAt, drawRectangle, boundedBytes} from '../reader.js';

const draft = JSON.parse(await readFile(new URL('../manifest.json', import.meta.url), 'utf8'));
const complete = () => {
  const copy = structuredClone(draft);
  for (const family of copy.families) for (const frame of family.frames) if (frame.pending) {
    Object.assign(frame, {pending: false, sha256: 'a'.repeat(64), width: 1536, height: 1024, bytes: 1000});
  }
  return copy;
};
test('registry distinguishes three editions and preserves non-native, non-combat scope', () => {
  assert.equal(validateManifest(complete()).families.length, 3);
  assert.deepEqual(draft.families.map(x => x.uid), ['re5-kipepeo', 're4r-novistador', 'rerev2-giant-whip-spider']);
  for (const family of draft.families) {
    assert.equal(family.frames.filter(x => x.sourceLot === 'V24').length, 2);
    assert.equal(family.frames.filter(x => x.sourceLot === 'V26').length, 2);
  }
});
test('pending media are never silently presented as ready', () => {
  const pending = complete(); pending.families[0].frames[1].pending = true;
  assert.throws(() => validateManifest(pending), /non disponible/);
  assert.doesNotThrow(() => validateManifest(pending, {allowPending: true}));
});
test('unsafe paths, duplicate keys, mixed editions and mirroring are rejected', () => {
  for (const value of ['../asset.png', 'modules/rec-animation-v26/assets/../x.png', 'https://other.invalid/x.png', 'modules/rec-animation-v26/assets/x.png?x=1']) {
    assert.throws(() => localPath(value));
  }
  for (const corrupt of [
    manifest => {manifest.families[0].canMirror = true;},
    manifest => {manifest.combatAdmission = true;},
    manifest => {manifest.originalGameFrames = true;},
    manifest => {manifest.families[0].frames[1].sourceEdition = 'Resident Evil 4 (2005)';},
    manifest => {manifest.families[0].frames[1].id = manifest.families[0].frames[0].id;},
    manifest => {manifest.families[0].frames[1].path = manifest.families[0].frames[0].path;}
  ]) {const manifest = complete(); corrupt(manifest); assert.throws(() => validateManifest(manifest));}
});
test('playback uses declared durations and wraps at the exact boundary', () => {
  for (const family of draft.families) {
    const dt = family.frameDurationMs;
    assert.equal(frameAt(family, 0), 0);
    assert.equal(frameAt(family, dt - 0.001), 0);
    assert.equal(frameAt(family, dt), 1);
    assert.equal(frameAt(family, 3 * dt), 3);
    assert.equal(frameAt(family, 4 * dt), 0);
    assert.equal(frameAt(family, dt / 2, 2), 1);
    assert.equal(frameAt(family, 2 * dt, 0.5), 1);
    assert.equal(frameAt(family, -100), 0);
  }
  assert.throws(() => frameAt(draft.families[0], NaN));
  assert.throws(() => frameAt(draft.families[0], 1, 0));
});
test('source rectangle preserves proportions and includes all four image borders', () => {
  for (const frame of complete().families.flatMap(x => x.frames)) {
    const rect = drawRectangle(frame, 960, 540);
    assert(rect.x >= 0 && rect.y >= 0 && rect.x + rect.width <= 960 && rect.y + rect.height <= 540);
    assert(Math.abs(rect.width / rect.height - frame.width / frame.height) < 1e-10);
    assert.equal(rect.registered, false);
  }
});
test('registered keys share an anchor and a body scale without clipping any source rectangle', () => {
  const family = {frames: [
    {width: 1000, height: 700, registration: {x: 400, y: 350, bodyPixels: 200}},
    {width: 1500, height: 1000, registration: {x: 700, y: 500, bodyPixels: 300}}
  ]};
  const rects = family.frames.map(frame => drawRectangle(frame, 960, 540, family));
  assert.equal(rects[0].anchorX, rects[1].anchorX); assert.equal(rects[0].anchorY, rects[1].anchorY);
  assert(Math.abs(rects[0].width / 1000 * 200 - rects[1].width / 1500 * 300) < 1e-10);
  for (const rect of rects) assert(rect.x >= 0 && rect.y >= 0 && rect.x + rect.width <= 960 && rect.y + rect.height <= 540);
});
test('bounded downloads reject truncation, oversize responses and failed HTTP status', async () => {
  assert.deepEqual([...await boundedBytes(new Response(new Uint8Array([1, 2, 3])), 3, 3)], [1, 2, 3]);
  await assert.rejects(boundedBytes(new Response(new Uint8Array([1, 2])), 3, 3), /tronqué/);
  await assert.rejects(boundedBytes(new Response(new Uint8Array([1, 2, 3, 4])), 3, 3), /volumineux/);
  await assert.rejects(boundedBytes(new Response('x', {status: 404}), 3), /indisponible/);
});
