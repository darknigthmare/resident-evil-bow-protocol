/* V26 generated-key review. Image timing and layout never write combat or save state. */
const root = new URL('../../', import.meta.url);
const prefix = 'modules/rec-animation-v26/';
export const limits = Object.freeze({manifestBytes: 128 * 1024, imageBytes: 12 * 1024 * 1024,
  imagePixels: 8 * 1024 * 1024, familyFrames: 4, cachedImages: 4});

export function localPath(path, extension = 'png') {
  const allowed = extension === 'json' ? /^modules\/rec-animation-v26\/manifest\.json$/
    : /^modules\/rec-animation-v26\/assets\/[a-zA-Z0-9_-]+\.png$/;
  if (typeof path !== 'string' || !allowed.test(path)) throw Error('Chemin de média V26 invalide.');
  return new URL(path, root).href;
}

export function validateManifest(manifest, {allowPending = false} = {}) {
  if (!manifest || manifest.schema !== 'rec.animation-review.v26/1' || manifest.release !== 'V26'
      || manifest.canonicalFidelityCertified !== false || manifest.originalGameFrames !== false
      || manifest.combatAdmission !== false || !Array.isArray(manifest.families)
      || manifest.families.length !== 3) throw Error('Registre V26 invalide.');
  const ids = new Set(), frameIds = new Set(), paths = new Set();
  for (const family of manifest.families) {
    if (!/^[a-z0-9-]+$/.test(family.uid || '') || ids.has(family.uid)
        || typeof family.label !== 'string' || typeof family.edition !== 'string'
        || family.canMirror !== false || family.timingOrigin !== 'combat-adaptation-preview'
        || !Number.isInteger(family.frameDurationMs) || family.frameDurationMs < 80 || family.frameDurationMs > 1000
        || !Array.isArray(family.frames) || family.frames.length !== limits.familyFrames
        || !Array.isArray(family.references) || !family.references.length) throw Error('Famille V26 invalide.');
    ids.add(family.uid);
    for (const reference of family.references) {
      if (typeof reference.page !== 'string' || new URL(reference.page).protocol !== 'https:') throw Error('Référence V26 invalide.');
    }
    for (const frame of family.frames) {
      localPath(frame.path);
      if (!/^[a-z0-9_]+$/.test(frame.id || '') || frameIds.has(frame.id) || paths.has(frame.path)
          || !['V24', 'V26'].includes(frame.sourceLot) || frame.sourceEdition !== family.edition
          || frame.view !== family.view || typeof frame.label !== 'string'
          || frame.originalGameFrame !== false || frame.canMirror !== false) throw Error('Identité de clé V26 invalide.');
      frameIds.add(frame.id); paths.add(frame.path);
      if (frame.pending === true && allowPending) continue;
      if (frame.pending !== false || !/^[a-f0-9]{64}$/.test(frame.sha256 || '')
          || !Number.isSafeInteger(frame.bytes) || frame.bytes < 1 || frame.bytes > limits.imageBytes
          || !Number.isInteger(frame.width) || !Number.isInteger(frame.height)
          || frame.width < 1 || frame.height < 1 || frame.width > 4096 || frame.height > 4096
          || frame.width * frame.height > limits.imagePixels) throw Error('Clé V26 non disponible ou non vérifiée.');
      if (frame.registration !== null) {
        const r = frame.registration;
        if (!r || ![r.x, r.y, r.bodyPixels].every(Number.isFinite)
            || r.x < 0 || r.x > frame.width || r.y < 0 || r.y > frame.height || r.bodyPixels <= 0
            || r.bodyPixels > Math.max(frame.width, frame.height)) throw Error('Ancrage de présentation invalide.');
      }
    }
  }
  return manifest;
}

export function frameAt(family, elapsedMs, speed = 1) {
  if (!Number.isFinite(elapsedMs) || !Number.isFinite(speed) || speed <= 0) throw Error('Temps de lecture invalide.');
  return Math.floor(Math.max(0, elapsedMs) * speed / family.frameDurationMs) % family.frames.length;
}

/** Fit a complete source image, without cropping, stretching, mirroring or generated inbetweens. */
export function drawRectangle(frame, width, height, family = null) {
  const pad = 0.06, availableW = width * (1 - 2 * pad), availableH = height * (1 - 2 * pad);
  if (family && family.frames.every(item => item.registration)) {
    // One biological measurement per key; the common extents keep the entire family within view.
    let left = 0, right = 0, top = 0, bottom = 0;
    for (const item of family.frames) {
      const {x, y, bodyPixels} = item.registration;
      left = Math.max(left, x / bodyPixels); right = Math.max(right, (item.width - x) / bodyPixels);
      top = Math.max(top, y / bodyPixels); bottom = Math.max(bottom, (item.height - y) / bodyPixels);
    }
    const unit = Math.min(availableW / (left + right), availableH / (top + bottom));
    const anchorX = (width - (left + right) * unit) / 2 + left * unit;
    const anchorY = (height - (top + bottom) * unit) / 2 + top * unit;
    const scale = unit / frame.registration.bodyPixels;
    return {x: anchorX - frame.registration.x * scale, y: anchorY - frame.registration.y * scale,
      width: frame.width * scale, height: frame.height * scale, anchorX, anchorY, registered: true};
  }
  const scale = Math.min(availableW / frame.width, availableH / frame.height);
  return {x: (width - frame.width * scale) / 2, y: (height - frame.height * scale) / 2,
    width: frame.width * scale, height: frame.height * scale, anchorX: width / 2, anchorY: height / 2, registered: false};
}

export async function boundedBytes(response, maximum, expectedBytes, signal) {
  if (!response.ok || response.type === 'opaque') throw Error('Média indisponible (' + response.status + ').');
  const declared = response.headers.get('content-length');
  if (declared !== null && (!Number.isSafeInteger(Number(declared)) || Number(declared) < 0 || Number(declared) > maximum)) throw Error('Taille de média refusée.');
  const stream = response.body?.getReader();
  if (!stream) throw Error('Lecture des médias indisponible.');
  const chunks = []; let size = 0;
  try {
    for (;;) {
      if (signal?.aborted) throw Error('Chargement annulé.');
      const {done, value} = await stream.read(); if (done) break;
      size += value.byteLength;
      if (size > maximum || expectedBytes !== undefined && size > expectedBytes) throw Error('Média trop volumineux.');
      chunks.push(value);
    }
  } catch (reason) {await stream.cancel().catch(() => {}); throw reason;}
  finally {stream.releaseLock();}
  if (expectedBytes !== undefined && size !== expectedBytes) throw Error('Média tronqué.');
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) {bytes.set(chunk, offset); offset += chunk.byteLength;}
  return bytes;
}

export async function loadManifest(signal) {
  const bytes = await boundedBytes(await fetch(localPath(prefix + 'manifest.json', 'json'), {signal}), limits.manifestBytes, undefined, signal);
  return validateManifest(JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(bytes)));
}

export class FrameImages {
  constructor() {this.cache = new Map(); this.generation = 0; this.active = true;}
  state() {return {cached: [...this.cache.values()].filter(item => item.image).length,
    loading: [...this.cache.values()].filter(item => !item.image).length,
    decodedPixels: [...this.cache.values()].reduce((sum, item) => sum + (item.image ? item.frame.width * item.frame.height : 0), 0)};}
  dispose(item) {item.controller.abort(); item.image?.close(); item.image = null; item.lease?.release(); item.lease = null;}
  clear() {this.generation++; for (const item of this.cache.values()) this.dispose(item); this.cache.clear();}
  suspend() {this.active = false; this.clear();}
  resume() {this.active = true;}
  load(frame) {
    if (!this.active) return Promise.reject(Error('Lecteur suspendu.'));
    const key = frame.path + ':' + frame.sha256, old = this.cache.get(key);
    if (old) return old.promise;
    if (this.cache.size >= limits.cachedImages) return Promise.reject(Error('La famille précédente doit être libérée.'));
    const item = {frame, controller: new AbortController(), image: null, lease: null};
    const generation = this.generation;
    const current = () => this.active && generation === this.generation && !item.controller.signal.aborted;
    item.promise = (async () => {
      const bytes = await boundedBytes(await fetch(localPath(frame.path), {signal: item.controller.signal}), limits.imageBytes, frame.bytes, item.controller.signal);
      const actual = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(value => value.toString(16).padStart(2, '0')).join('');
      if (actual !== frame.sha256) throw Error('Empreinte du PNG divergente.');
      if (!current()) throw Error('Chargement annulé.');
      const budget = globalThis.RE_IMAGE_BUDGET_R31;
      if (budget) {
        item.lease = budget.reserve('rec-v26', key, frame.width * frame.height, () => {
          if (this.cache.get(key) === item) this.cache.delete(key);
          this.dispose(item);
        });
        if (!item.lease) throw Error('Budget d’images occupé. Relancez le chargement.');
      }
      const image = await createImageBitmap(new Blob([bytes], {type: 'image/png'}));
      if (!current() || image.width !== frame.width || image.height !== frame.height) {image.close(); throw Error('Décodage annulé ou dimensions divergentes.');}
      item.image = image;
      if (item.lease && !item.lease.ready()) throw Error('Réservation d’image expirée.');
      return item;
    })().catch(reason => {
      if (this.cache.get(key) === item) this.cache.delete(key);
      this.dispose(item); throw reason;
    });
    this.cache.set(key, item); return item.promise;
  }
}
