/* Shared production-image reader. Presentation only: no fighter, save or replay state. */
import {boundedBytes} from '../rec-animation-v26/reader.js';
export {boundedBytes};

const root = new URL('../../', import.meta.url);
const profiles = Object.freeze(Object.fromEntries(['V27', 'V28', 'V29', 'V30', 'V31'].map(release => {
  const suffix = release.toLowerCase(), prefix = 'modules/rec-content-' + suffix + '/';
  return [release, Object.freeze({release, schema: 'rec.content-' + suffix + '/1',
    prefix, manifestPath: prefix + 'manifest.json', owner: 'rec-' + suffix})];
})));
/** A caller selects a known lot. Untrusted manifest contents never select their own profile. */
export function releaseProfile(release = 'V27') {
  if (typeof release !== 'string' || !Object.hasOwn(profiles, release)) throw Error('Lot inconnu. Choisissez V27, V28, V29, V30 ou V31.');
  return profiles[release];
}
const kinds = ['character', 'costume', 'stage'];
const idPattern = /^[A-Za-z0-9][A-Za-z0-9_-]{0,95}$/;
export const limits = Object.freeze({manifestBytes: 256 * 1024, imageBytes: 12 * 1024 * 1024,
  imagePixels: 8 * 1024 * 1024, cachedImages: 1});

export function localPath(path, extension = 'png', release = 'V27') {
  const profile = releaseProfile(release);
  const relative = typeof path === 'string' && path.startsWith(profile.prefix) ? path.slice(profile.prefix.length) : null;
  const allowed = extension === 'json' ? relative === 'manifest.json'
    : extension === 'png' && typeof relative === 'string' && /^assets\/[A-Za-z0-9][A-Za-z0-9_-]{0,95}\.png$/.test(relative);
  if (!allowed) throw Error('Chemin de média ' + profile.release + ' invalide.');
  return new URL(path, root).href;
}

function text(value, maximum = 240) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maximum;
}
function sourceURL(value) {
  if (typeof value !== 'string' || value.length > 3000) return false;
  try {const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password;}
  catch {return false;}
}
function validateAsset(asset, profile) {
  if (!asset || typeof asset.id !== 'string' || !idPattern.test(asset.id) || !kinds.includes(asset.kind)
      || !text(asset.label) || !text(asset.edition)
      || asset.path !== profile.prefix + 'assets/' + asset.id + '.png'
      || !Number.isSafeInteger(asset.bytes) || asset.bytes < 1 || asset.bytes > limits.imageBytes
      || !Number.isInteger(asset.width) || !Number.isInteger(asset.height)
      || asset.width < 1 || asset.height < 1 || asset.width > 4096 || asset.height > 4096
      || asset.width * asset.height > limits.imagePixels || typeof asset.alpha !== 'boolean'
      || typeof asset.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(asset.sha256)
      || !Array.isArray(asset.sources) || !asset.sources.length
      || !Array.isArray(asset.notes) || asset.notes.some(note => !text(note, 2000))) {
    throw Error('Fiche de média ' + profile.release + ' invalide ou non vérifiée.');
  }
  localPath(asset.path, 'png', profile.release);
  for (const field of ['person', 'costume']) {
    if (asset[field] != null && typeof asset[field] !== 'string') throw Error('Identité de média ' + profile.release + ' invalide.');
    if (typeof asset[field] === 'string' && asset[field].length > 240) throw Error('Identité de média ' + profile.release + ' trop longue.');
  }
  if (asset.kind === 'costume' && (!text(asset.person) || !text(asset.costume))) throw Error('Personnage ou costume non précisé.');
  for (const source of asset.sources) {
    if (!source || !sourceURL(source.page) || !text(source.role)
        || source.image != null && source.image !== '' && !sourceURL(source.image)) throw Error('Référence de média ' + profile.release + ' invalide.');
  }
  return asset;
}

export function validateManifest(manifest, release = 'V27') {
  const profile = releaseProfile(release);
  if (!manifest || manifest.schema !== profile.schema || manifest.release !== profile.release
      || !Array.isArray(manifest.assets)
      || ['canonicalFidelityCertified', 'combatAdmission', 'originalGameFrames', 'nativeAnimationCertified']
        .some(flag => manifest[flag] !== false)) throw Error('Registre ' + profile.release + ' invalide.');
  const ids = new Set(), paths = new Set();
  for (const asset of manifest.assets) {
    validateAsset(asset, profile);
    if (ids.has(asset.id) || paths.has(asset.path)) throw Error('Média ' + profile.release + ' dupliqué.');
    ids.add(asset.id); paths.add(asset.path);
  }
  return manifest;
}

const normalized = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/œ/g, 'oe');
export function filterAssets(assets, kind = 'all', query = '') {
  const words = normalized(query).trim().split(/\s+/).filter(Boolean);
  return assets.filter(asset => (kind === 'all' || asset.kind === kind)
    && words.every(word => normalized([asset.label, asset.person, asset.edition, asset.costume].join(' ')).includes(word)));
}

/** Contain the complete source rectangle with one positive scale: no crop, stretch or mirror. */
export function drawRectangle(asset, width, height) {
  if (![asset.width, asset.height, width, height].every(value => Number.isFinite(value) && value > 0)) throw Error('Cadre de présentation invalide.');
  const margin = asset.kind === 'stage' ? 0 : 0.04;
  const scale = Math.min(width * (1 - 2 * margin) / asset.width, height * (1 - 2 * margin) / asset.height);
  return {x: (width - asset.width * scale) / 2, y: (height - asset.height * scale) / 2,
    width: asset.width * scale, height: asset.height * scale, scale};
}

export async function loadManifest(signal, release = 'V27') {
  const profile = releaseProfile(release);
  const bytes = await boundedBytes(await fetch(localPath(profile.manifestPath, 'json', release), {signal}),
    limits.manifestBytes, undefined, signal);
  return validateManifest(JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(bytes)), release);
}

function verifyPNG(bytes, asset) {
  const signature = [137, 80, 78, 71, 13, 10, 26, 10];
  if (bytes.length < 33 || signature.some((value, index) => bytes[index] !== value)) throw Error('Signature PNG invalide.');
  const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (header.getUint32(8) !== 13 || ![73, 72, 68, 82].every((value, index) => bytes[12 + index] === value)
      || header.getUint32(16) !== asset.width || header.getUint32(20) !== asset.height) {
    throw Error('Dimensions du PNG divergentes.');
  }
}

export class AssetImage {
  constructor({onEvict = () => {}, release = 'V27'} = {}) {
    this.profile = releaseProfile(release);
    this.item = null; this.generation = 0; this.active = true; this.onEvict = onEvict;
  }
  state() {
    return {cached: this.item?.image ? 1 : 0, loading: this.item && !this.item.image ? 1 : 0,
      decodedPixels: this.item?.image ? this.item.asset.width * this.item.asset.height : 0};
  }
  dispose(item) {
    item.controller.abort(); item.image?.close(); item.image = null;
    item.lease?.release(); item.lease = null;
  }
  clear() {
    this.generation++; const item = this.item; this.item = null;
    if (item) this.dispose(item);
  }
  suspend() {this.active = false; this.clear();}
  resume() {this.active = true;}
  load(asset) {
    if (!this.active) return Promise.reject(Error('Lecteur suspendu.'));
    try {validateAsset(asset, this.profile);} catch (reason) {return Promise.reject(reason);}
    const key = asset.path + ':' + asset.sha256;
    if (this.item?.key === key) return this.item.promise;
    this.clear();
    const item = {key, asset, image: null, lease: null, controller: new AbortController()};
    const generation = this.generation;
    const current = () => this.active && this.item === item && generation === this.generation && !item.controller.signal.aborted;
    this.item = item;
    item.promise = (async () => {
      const bytes = await boundedBytes(await fetch(localPath(asset.path, 'png', this.profile.release), {signal: item.controller.signal}),
        limits.imageBytes, asset.bytes, item.controller.signal);
      verifyPNG(bytes, asset);
      if (!current()) throw Error('Chargement annulé.');
      if (!globalThis.crypto?.subtle) throw Error('Vérification des fichiers indisponible sur cette adresse.');
      const actual = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))]
        .map(value => value.toString(16).padStart(2, '0')).join('');
      if (actual !== asset.sha256) throw Error('Empreinte du PNG divergente.');
      if (!current()) throw Error('Chargement annulé.');
      const budget = globalThis.RE_IMAGE_BUDGET_R31;
      if (!budget?.reserve) throw Error('Gestionnaire d’images indisponible. Rechargez la page.');
      item.lease = budget.reserve(this.profile.owner, key, asset.width * asset.height, reason => {
        const selected = this.item === item;
        if (selected) {this.item = null; this.generation++;}
        this.dispose(item);
        if (selected) this.onEvict(asset, reason);
      });
      if (!item.lease) throw Error('Budget d’images occupé. Relancez le chargement.');
      const image = await createImageBitmap(new Blob([bytes], {type: 'image/png'}));
      if (!current() || image.width !== asset.width || image.height !== asset.height) {
        image.close(); throw Error('Décodage annulé ou dimensions divergentes.');
      }
      item.image = image;
      if (!item.lease.ready()) throw Error('Réservation d’image expirée.');
      return item;
    })().catch(reason => {
      if (this.item === item) this.item = null;
      this.dispose(item); throw reason;
    });
    return item.promise;
  }
}
