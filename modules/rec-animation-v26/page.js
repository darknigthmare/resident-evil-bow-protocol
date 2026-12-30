import {FrameImages, loadManifest, localPath, frameAt, drawRectangle} from './reader.js';
const $ = id => document.getElementById(id), canvas = $('canvas'), ctx = canvas.getContext('2d');
const images = new FrameImages();
const state = {ready: false, loading: false, playing: false, frame: 0, paintedFrame: -1,
  selectedUid: null, paintedUid: null, error: '', pageActive: true};
let manifest = null, selected = null, selection = 0, initialization = 0, animation = 0;
let manifestController = null, started = 0, elapsed = 0, painted = null;
const transport = ['play', 'previous', 'next', 'position'].map($);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function stop(message) {
  if (state.playing) elapsed += (performance.now() - started) * Number($('speed').value);
  state.playing = false; cancelAnimationFrame(animation);
  $('play').setAttribute('aria-pressed', 'false'); $('play').textContent = 'Lire';
  if (message) $('status').textContent = message;
}
function backdrop() {
  const type = $('background').value;
  ctx.fillStyle = type === 'light' ? '#e4e6e3' : '#101719'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (type === 'checker') for (let y = 0; y < canvas.height; y += 24) for (let x = 0; x < canvas.width; x += 24) {
    ctx.fillStyle = (x / 24 + y / 24) % 2 ? '#354046' : '#242e32'; ctx.fillRect(x, y, 24, 24);
  }
}
function clearPaint() {painted = null; state.paintedFrame = -1; state.paintedUid = null; backdrop();}
function paint() {
  backdrop(); if (!painted || !selected || painted.family !== selected) return;
  const frame = selected.frames[state.frame], item = painted.items[state.frame];
  if (!item?.image) {
    state.error = 'Une image a été libérée. Rechargez la séquence pour la revoir.';
    stop(state.error); transport.forEach(button => {button.disabled = true;}); clearPaint(); $('retry').hidden = false; return;
  }
  item.lease?.touch();
  const rect = drawRectangle(frame, canvas.width, canvas.height, selected);
  ctx.drawImage(item.image, rect.x, rect.y, rect.width, rect.height);
  if ($('guides').checked) {
    ctx.save(); ctx.strokeStyle = $('background').value === 'light' ? '#39714b' : '#b4d7a2'; ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(0, rect.anchorY); ctx.lineTo(canvas.width, rect.anchorY);
    ctx.moveTo(rect.anchorX, 0); ctx.lineTo(rect.anchorX, canvas.height); ctx.stroke(); ctx.restore();
  }
  state.paintedFrame = state.frame; state.paintedUid = selected.uid;
  $('position').value = String(state.frame); $('caption').textContent = (state.frame + 1) + ' / ' + selected.frames.length;
  $('frameName').textContent = frame.label; $('frameOrigin').textContent = frame.sourceLot === 'V24' ? 'Clé V24 conservée, mêmes octets' : 'Nouvelle clé V26 générée';
  $('dimensions').textContent = frame.width + ' × ' + frame.height + ' · PNG RGBA';
  $('registration').textContent = rect.registered ? 'Ancrage visuel proposé, distinct du pivot de combat' : 'Image entière centrée ; ancrage de combat non qualifié';
  $('assetLink').href = localPath(frame.path); $('assetLink').removeAttribute('aria-disabled');
  canvas.setAttribute('aria-label', selected.label + ', ' + frame.label + ', image ' + (state.frame + 1) + ' sur ' + selected.frames.length);
}
function step(index) {
  if (!selected || !painted || state.loading || state.error || !state.pageActive) return;
  stop(); state.frame = Math.max(0, Math.min(selected.frames.length - 1, index));
  elapsed = state.frame * selected.frameDurationMs; paint();
  $('status').textContent = 'Image ' + (state.frame + 1) + ' : ' + selected.frames[state.frame].label + '.';
}
function tick(now) {
  if (!state.playing || !selected || !state.pageActive) return;
  const next = frameAt(selected, elapsed + (now - started) * Number($('speed').value));
  if (next !== state.frame) {state.frame = next; paint();}
  if (state.playing) animation = requestAnimationFrame(tick);
}
function play() {
  if (state.playing) {stop('Lecture suspendue.'); return;}
  if (!selected || !painted || state.loading || state.error || !state.pageActive) return;
  state.playing = true; started = performance.now(); $('play').setAttribute('aria-pressed', 'true'); $('play').textContent = 'Suspendre';
  $('status').textContent = 'Lecture des quatre clés à ' + selected.frameDurationMs + ' ms par clé (× ' + $('speed').value + ').';
  animation = requestAnimationFrame(tick);
}
async function choose(uid) {
  const family = manifest?.families.find(entry => entry.uid === uid); if (!family || !state.pageActive) return;
  const token = ++selection; stop(); images.clear(); images.resume(); selected = family; elapsed = 0;
  Object.assign(state, {loading: true, frame: 0, selectedUid: uid, error: ''}); clearPaint();
  transport.forEach(button => {button.disabled = true;}); $('retry').hidden = true;
  $('subject').value = uid; $('name').textContent = family.label; $('edition').textContent = family.edition;
  $('view').textContent = family.viewLabel; $('limits').textContent = family.limitations.join(' ');
  $('frameName').textContent = 'Chargement…'; $('frameOrigin').textContent = '—'; $('dimensions').textContent = '—'; $('caption').textContent = '—';
  $('assetLink').removeAttribute('href'); $('assetLink').setAttribute('aria-disabled', 'true');
  $('sourceLink').href = family.references[0].page; $('sourceLink').removeAttribute('aria-disabled');
  $('catalogLink').href = '../../catalog.html?dev=1&id=' + encodeURIComponent(uid); $('catalogLink').removeAttribute('aria-disabled');
  $('trialLink').href = '../../catalog-duel.html?dev=1&uid=' + encodeURIComponent(uid); $('trialLink').removeAttribute('aria-disabled');
  $('status').textContent = 'Chargement et vérification des quatre PNG…';
  const address = new URL(location.href); address.searchParams.set('id', uid); history.replaceState(null, '', address);
  try {
    const items = await Promise.all(family.frames.map(frame => images.load(frame)));
    if (!state.pageActive || token !== selection) return;
    painted = {family, items}; state.loading = false; transport.forEach(button => {button.disabled = false;}); paint();
    $('status').textContent = reduced.matches ? 'Séquence prête. Mouvement réduit respecté : lecture manuelle, sans démarrage automatique.' : 'Séquence prête. Choisissez Lire ou parcourez image par image.';
  } catch (reason) {
    if (!state.pageActive || token !== selection) return;
    state.loading = false; state.error = reason.message; images.clear(); clearPaint(); $('retry').hidden = false;
    $('status').textContent = 'Séquence indisponible : ' + reason.message;
  }
}
async function initialize() {
  const token = ++initialization; manifestController?.abort(); manifestController = new AbortController();
  state.loading = true; state.error = ''; $('retry').hidden = true;
  try {
    const loaded = await loadManifest(manifestController.signal);
    if (!state.pageActive || token !== initialization) return;
    manifest = loaded; state.ready = true; state.loading = false;
    $('subject').replaceChildren(...manifest.families.map(family => {
      const option = document.createElement('option'); option.value = family.uid; option.textContent = family.label; return option;
    }));
    $('subject').disabled = false;
    const requested = new URL(location.href).searchParams.get('id');
    await choose(manifest.families.some(family => family.uid === requested) ? requested : manifest.families[0].uid);
  } catch (reason) {
    if (!state.pageActive || token !== initialization) return;
    state.loading = false; state.error = reason.message; $('retry').hidden = false;
    $('status').textContent = 'Chargement du registre impossible : ' + reason.message;
  }
}
$('subject').addEventListener('change', () => choose($('subject').value));
$('play').addEventListener('click', play); $('previous').addEventListener('click', () => step(state.frame - 1));
$('next').addEventListener('click', () => step(state.frame + 1)); $('position').addEventListener('input', () => step(Number($('position').value)));
$('retry').addEventListener('click', () => manifest && selected ? choose(selected.uid) : initialize());
$('background').addEventListener('change', paint); $('guides').addEventListener('change', paint);
$('speed').addEventListener('change', () => {stop(); if (selected) elapsed = state.frame * selected.frameDurationMs;});
$('play').addEventListener('keydown', event => {if (event.repeat && [' ', 'Enter'].includes(event.key)) event.preventDefault();});
canvas.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || !selected || state.loading) return;
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', ' '].includes(event.key)) return;
  event.preventDefault(); if (event.key === ' ') {if (!event.repeat) play(); return;}
  step(event.key === 'Home' ? 0 : event.key === 'End' ? selected.frames.length - 1 : state.frame + (event.key === 'ArrowLeft' ? -1 : 1));
});
addEventListener('blur', () => stop(state.playing ? 'Lecture suspendue à la perte de focus.' : undefined));
document.addEventListener('visibilitychange', () => {if (document.hidden) stop(state.playing ? 'Lecture suspendue pendant le masquage de la page.' : undefined);});
reduced.addEventListener('change', () => {if (reduced.matches) stop('Mouvement réduit activé. La lecture reste volontaire.');});
addEventListener('pagehide', () => {state.pageActive = false; initialization++; selection++; stop(); manifestController?.abort(); images.suspend(); clearPaint();});
addEventListener('pageshow', () => {if (!state.pageActive) {state.pageActive = true; images.resume(); if (manifest && selected) choose(selected.uid); else initialize();}});
globalThis.RE_REC_ANIMATION_V26 = Object.freeze({state: () => ({...state, cache: images.state()}), choose});
backdrop(); await initialize();
