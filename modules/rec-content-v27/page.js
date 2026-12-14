import {AssetImage, loadManifest, localPath, filterAssets, drawRectangle, releaseProfile} from './reader.js';

const $ = id => document.getElementById(id);
const canvas = $('canvas'), ctx = canvas.getContext('2d');
const kindNames = {character: 'Personnage', costume: 'Costume', stage: 'Décor'};
const sourceNames = {
  native_model_gallery_capture_republished_by_third_party: 'Capture du modèle natif, reproduite par un site tiers',
  native_promotional_pair_render_republished_by_third_party: 'Rendu promotionnel des modèles natifs, reproduit par un site tiers',
  publisher_native_game_screenshot: 'Capture du jeu publiée par l’éditeur',
  publisher_native_character_render: 'Rendu du personnage publié par Capcom',
  publisher_manual_french_identity_corroboration: 'Manuel officiel français : identité du personnage',
  native_costume_menu_screenshot: 'Capture du menu des costumes du jeu',
  native_model_gallery_screenshot: 'Capture de la galerie des modèles du jeu',
  publisher_costume_name_and_edition: 'Publication officielle : nom du costume et édition',
  publisher_manual_explains_costume_system_only_not_Armor_name: 'Manuel officiel : fonctionnement des costumes, sans identification du modèle Armor',
  publisher_native_screenshot: 'Capture du jeu publiée par l’éditeur',
  secondary_hosted_native_render: 'Rendu du modèle reproduit par un site tiers'
};
const state = {release: null, ready: false, loading: false, selectedId: null, paintedId: null,
  category: 'all', query: '', background: 'dark', error: '', pageActive: true};
let manifest = null, selected = null, displayed = null, visible = [];
let selection = 0, initialization = 0, manifestController = null, images = null;

function imageReader(release) {
  return new AssetImage({release, onEvict(asset, reason) {
    if (!state.pageActive || state.release !== release || state.selectedId !== asset.id || reason === 'pagehide') return;
    state.loading = false;
    state.error = 'L’aperçu a été libéré. Rechargez ce fichier pour le revoir.';
    clearPaint(); disableAssetLinks(); $('retry').hidden = false;
    $('status').textContent = state.error; $('verification').textContent = 'Aperçu libéré';
  }});
}

function backdrop() {
  ctx.fillStyle = state.background === 'light' ? '#e4e6e3' : '#101719';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (state.background !== 'checker') return;
  const tile = 24;
  for (let y = 0; y < canvas.height; y += tile) for (let x = 0; x < canvas.width; x += tile) {
    ctx.fillStyle = (x / tile + y / tile) % 2 ? '#354046' : '#242e32';
    ctx.fillRect(x, y, tile, tile);
  }
}
function clearPaint() {
  displayed = null; state.paintedId = null; backdrop();
  canvas.setAttribute('aria-label', selected ? selected.label + ' — aperçu non chargé' : 'Aucun aperçu chargé');
}
function disableAssetLinks() {
  for (const id of ['assetLink', 'downloadLink']) {
    $(id).removeAttribute('href'); $(id).setAttribute('aria-disabled', 'true');
  }
  $('downloadLink').removeAttribute('download');
}
function markSelection() {
  for (const button of $('assetList').querySelectorAll('button[data-asset-id]')) {
    button.setAttribute('aria-pressed', String(button.dataset.assetId === state.selectedId));
  }
}
function writeURL(mode = 'replace') {
  if (!state.release) return;
  const url = new URL(location.href);
  for (const [key, value] of Object.entries({lot: state.release === 'V27' ? null : state.release,
    id: manifest ? state.selectedId : url.searchParams.get('id'),
    kind: state.category === 'all' ? null : state.category, q: state.query || null,
    bg: state.background === 'dark' ? null : state.background})) {
    if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
  }
  if (url.href !== location.href) history[mode === 'push' ? 'pushState' : 'replaceState'](null, '', url);
}
function readURL() {
  const params = new URL(location.href).searchParams;
  state.category = Object.hasOwn(kindNames, params.get('kind')) ? params.get('kind') : 'all';
  state.query = (params.get('q') || '').slice(0, 120);
  state.background = ['light', 'checker'].includes(params.get('bg')) ? params.get('bg') : 'dark';
  $('category').value = state.category; $('search').value = state.query; $('background').value = state.background;
  const releases = params.getAll('lot');
  // An absent lot preserves old V27 URLs. Empty, duplicate or unknown values fail closed.
  const release = releases.length === 0 ? 'V27' : releases.length === 1 ? releases[0] : null;
  return {release, id: params.get('id')};
}
function showRelease(release) {
  $('lot').value = release || '';
  $('releaseName').textContent = 'PRODUCTION' + (release ? ' / ' + release : ' / LOT INCONNU');
  document.title = 'Atelier personnages, costumes et décors' + (release ? ' ' + release : '') + ' — B.O.W. Protocol';
  const link = $('manifestLink');
  if (release) {
    const profile = releaseProfile(release);
    link.href = localPath(profile.manifestPath, 'json', release); link.removeAttribute('aria-disabled');
    link.textContent = 'Ouvrir le registre ' + release;
  } else {
    link.removeAttribute('href'); link.setAttribute('aria-disabled', 'true'); link.textContent = 'Registre indisponible';
  }
}
function referenceLink(label, url) {
  const a = document.createElement('a'); a.textContent = label; a.href = url;
  a.target = '_blank'; a.rel = 'noopener noreferrer'; return a;
}
function details(asset) {
  $('assetKind').textContent = kindNames[asset.kind].toUpperCase() + ' / APERÇU DE PRODUCTION';
  $('assetName').textContent = asset.label; $('edition').textContent = asset.edition;
  $('person').textContent = asset.person || '—'; $('personRow').hidden = !asset.person;
  $('costume').textContent = asset.costume || '—'; $('costumeRow').hidden = !asset.costume;
  const megabytes = (asset.bytes / 1024 / 1024).toLocaleString('fr-FR', {maximumFractionDigits: 2});
  $('dimensions').textContent = `${asset.width} × ${asset.height} · PNG · ${megabytes} Mo`;
  $('presentation').textContent = asset.kind === 'stage' ? 'Décor entier · proportions conservées'
    : 'Image entière · transparence déclarée dans le registre';
  $('assetId').textContent = asset.id; $('checksum').textContent = asset.sha256;
  $('verification').textContent = 'Chargement et contrôle du PNG…';
  $('scope').textContent = asset.kind === 'stage'
    ? 'Décor 2D généré pour le projet. La fidélité de la scène et son emploi comme arène restent à qualifier.'
    : 'Pose statique générée pour le projet. La fidélité exacte, l’animation et l’admission en combat restent à qualifier.';
  $('sourceList').replaceChildren(...asset.sources.map(source => {
    const li = document.createElement('li'), role = document.createElement('span');
    role.textContent = sourceNames[source.role] || source.role; li.append(role, referenceLink('Source publiée', source.page));
    if (source.image) li.append(referenceLink('Image de référence', source.image));
    return li;
  }));
  $('notes').replaceChildren(...asset.notes.map(note => {
    const li = document.createElement('li'); li.textContent = note; return li;
  }));
}
function paint() {
  backdrop();
  if (!selected || !displayed || displayed.asset !== selected || !state.pageActive) return;
  if (!displayed.image) {
    state.error = 'L’aperçu a été libéré. Rechargez ce fichier pour le revoir.';
    clearPaint(); disableAssetLinks(); $('retry').hidden = false; $('status').textContent = state.error; return;
  }
  displayed.lease.touch();
  const rectangle = drawRectangle(selected, canvas.width, canvas.height);
  ctx.drawImage(displayed.image, rectangle.x, rectangle.y, rectangle.width, rectangle.height);
  state.paintedId = selected.id;
  canvas.setAttribute('aria-label', selected.label + ' — ' + selected.edition + ' — image entière');
}
function clearSelection(message) {
  selection++; images?.clear(); selected = null;
  state.loading = false; state.selectedId = null; state.error = '';
  clearPaint(); disableAssetLinks(); markSelection(); $('retry').hidden = true;
  $('assetKind').textContent = 'APERÇU DE PRODUCTION'; $('assetName').textContent = 'Choisissez un fichier';
  $('edition').textContent = ''; $('personRow').hidden = true; $('costumeRow').hidden = true;
  for (const id of ['dimensions', 'assetId', 'checksum']) $(id).textContent = '—';
  $('presentation').textContent = 'Image entière, proportions conservées';
  $('verification').textContent = 'Aucun fichier chargé';
  $('sourceList').replaceChildren(); $('notes').replaceChildren();
  $('scope').textContent = 'Les images générées sont des propositions statiques pour le projet. La fidélité exacte et leur emploi en combat restent à qualifier.';
  $('status').textContent = message;
}
async function choose(id, {historyMode = 'replace', force = false} = {}) {
  if (!state.pageActive || !manifest) return;
  const asset = manifest.assets.find(item => item.id === id); if (!asset) return;
  if (!force && selected === asset && displayed?.image && !state.error) {paint(); writeURL(historyMode); return;}
  const token = ++selection; images.clear(); images.resume(); selected = asset;
  state.selectedId = asset.id; state.loading = true; state.error = '';
  clearPaint(); disableAssetLinks(); $('retry').hidden = true;
  details(asset); markSelection(); writeURL(historyMode);
  $('status').textContent = 'Chargement et vérification de ' + asset.label + '…';
  try {
    const item = await images.load(asset);
    if (!state.pageActive || token !== selection) return;
    if (!item.image) throw Error('Aperçu libéré pendant le chargement.');
    displayed = item; state.loading = false; paint();
    if (state.error || state.paintedId !== asset.id) return;
    const address = localPath(asset.path, 'png', state.release);
    for (const link of [$('assetLink'), $('downloadLink')]) {link.href = address; link.removeAttribute('aria-disabled');}
    $('downloadLink').download = asset.id + '.png';
    $('verification').textContent = 'Octets, empreinte et dimensions vérifiés à l’ouverture';
    $('status').textContent = asset.label + ' — aperçu prêt.';
  } catch (reason) {
    if (!state.pageActive || token !== selection) return;
    state.loading = false; state.error = reason.message;
    images.clear(); clearPaint(); disableAssetLinks(); $('retry').hidden = false;
    $('verification').textContent = 'Fichier non validé'; $('status').textContent = 'Aperçu indisponible : ' + reason.message;
  }
}
function renderList() {
  visible = filterAssets(manifest.assets, state.category, state.query);
  $('assetList').replaceChildren(...visible.map(asset => {
    const li = document.createElement('li'), button = document.createElement('button');
    button.type = 'button'; button.dataset.assetId = asset.id;
    button.setAttribute('aria-controls', 'preview'); button.setAttribute('aria-pressed', String(state.selectedId === asset.id));
    const label = document.createElement('strong'), edition = document.createElement('small');
    label.textContent = asset.label; edition.textContent = kindNames[asset.kind] + ' · ' + asset.edition;
    button.append(label, edition); button.addEventListener('click', () => choose(asset.id, {historyMode: 'push'}));
    button.addEventListener('keydown', event => {if (event.repeat && [' ', 'Enter'].includes(event.key)) event.preventDefault();});
    li.append(button); return li;
  }));
  $('empty').hidden = visible.length > 0;
  $('resultCount').textContent = visible.length + (visible.length === 1 ? ' fichier' : ' fichiers') + ' / ' + manifest.assets.length;
}
function applyLocation() {
  if (!state.pageActive) return;
  const locationState = readURL();
  try {releaseProfile(locationState.release);} catch (reason) {registryError(reason); return;}
  if (state.release !== locationState.release || !manifest) {
    if (state.release === locationState.release && state.loading) return;
    initialize(locationState.release); return;
  }
  const requested = locationState.id; showRelease(state.release); renderList();
  if (requested && !manifest.assets.some(asset => asset.id === requested)) {
    clearSelection('Ce fichier ne figure pas dans le registre. Choisissez une entrée dans la liste.'); writeURL(); return;
  }
  if (requested && !visible.some(asset => asset.id === requested)) {
    clearSelection('Le fichier demandé est masqué par ces filtres. Modifiez la recherche pour le retrouver.'); writeURL(); return;
  }
  const target = requested || visible[0]?.id;
  if (target) choose(target); else {
    clearSelection(manifest.assets.length ? 'Aucun fichier ne correspond à ces filtres.' : 'Le registre ne contient aucun fichier disponible.');
    writeURL();
  }
}
function filterChanged() {
  if (!manifest || !state.pageActive) return;
  state.category = $('category').value; state.query = $('search').value.slice(0, 120); renderList();
  if (selected && visible.some(asset => asset.id === selected.id)) {writeURL(); return;}
  if (visible[0]) choose(visible[0].id); else {clearSelection('Aucun fichier ne correspond à ces filtres.'); writeURL();}
}
function resetRegistry() {
  initialization++; manifestController?.abort(); manifestController = null;
  images?.suspend(); images = null; manifest = null; visible = [];
  state.ready = false; clearSelection('');
  $('assetList').replaceChildren(); $('empty').hidden = true;
  for (const id of ['category', 'search', 'clearFilters']) $(id).disabled = true;
}
function registryError(reason) {
  resetRegistry(); state.release = null; showRelease(null);
  state.error = reason.message; $('retry').hidden = false;
  $('resultCount').textContent = 'Registre indisponible'; $('status').textContent = reason.message;
}
async function initialize(release) {
  if (!state.pageActive) return;
  try {releaseProfile(release);} catch (reason) {registryError(reason); return;}
  resetRegistry(); state.release = release; images = imageReader(release); showRelease(release);
  const token = initialization, controller = new AbortController(); manifestController = controller;
  state.loading = true; state.error = ''; $('retry').hidden = true;
  $('resultCount').textContent = 'Chargement…'; $('status').textContent = 'Chargement du registre ' + release + '…';
  try {
    const loaded = await loadManifest(controller.signal, release);
    if (!state.pageActive || token !== initialization) return;
    manifest = loaded; state.ready = true; state.loading = false;
    for (const id of ['category', 'search', 'clearFilters']) $(id).disabled = false;
    applyLocation();
  } catch (reason) {
    if (!state.pageActive || token !== initialization) return;
    state.loading = false; state.error = reason.message; $('retry').hidden = false;
    $('resultCount').textContent = 'Registre indisponible'; $('status').textContent = 'Chargement du registre impossible : ' + reason.message;
  }
}

$('category').addEventListener('change', filterChanged);
$('lot').addEventListener('change', () => {
  if (!state.pageActive) return;
  const release = $('lot').value;
  try {releaseProfile(release);} catch (reason) {registryError(reason); return;}
  const url = new URL(location.href);
  if (release === 'V27') url.searchParams.delete('lot'); else url.searchParams.set('lot', release);
  for (const key of ['id', 'kind', 'q']) url.searchParams.delete(key);
  if (url.href !== location.href) history.pushState(null, '', url);
  applyLocation();
});
$('search').addEventListener('input', filterChanged);
$('clearFilters').addEventListener('click', () => {
  if (!state.pageActive) return;
  $('category').value = 'all'; $('search').value = ''; filterChanged(); $('search').focus();
});
$('background').addEventListener('change', () => {
  if (!state.pageActive) return;
  state.background = $('background').value; paint(); writeURL();
});
$('retry').addEventListener('click', () => {
  if (!state.pageActive) return;
  if (manifest && selected) choose(selected.id, {force: true}); else initialize(readURL().release);
});
addEventListener('popstate', applyLocation);
addEventListener('pagehide', () => {
  state.pageActive = false; initialization++; selection++; state.loading = false;
  manifestController?.abort(); images?.suspend(); clearPaint(); disableAssetLinks();
});
addEventListener('pageshow', () => {
  if (state.pageActive) return;
  state.pageActive = true; images?.resume(); applyLocation();
});
const inspection = Object.freeze({state: () => ({...state, cache: images?.state() || {cached: 0, loading: 0, decodedPixels: 0},
  available: manifest?.assets.length || 0, visible: visible.map(asset => asset.id)})});
globalThis.RE_REC_CONTENT = inspection;
// Existing V27 tools retain their entry point; the state explicitly identifies the active release.
globalThis.RE_REC_CONTENT_V27 = inspection;
readURL(); backdrop(); applyLocation();
