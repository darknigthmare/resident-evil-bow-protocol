"""Build the V27 presentation manifest from unchanged generated PNGs and recorded sources."""
from pathlib import Path
import argparse, hashlib, json
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / 'production-archives/rec-media/v27'
MANIFEST = ROOT / 'modules/rec-content-v27/manifest.json'
BASE = '8d947856716af3bf7e87b3c01fbc5479d8880ed9'
def read(path):
    return json.loads(path.read_text())
def sources_for(job, research):
    records = []
    char, costume, stage = research
    if job['kind'] == 'character':
        candidate = next(item for item in char['candidates'] if item['heroId'] == job['identity'])
        records = [dict(local=item['localPath'], page=item['page'], image=item['image'],
                        role=item['kind'], sha256=item['sha256']) for item in candidate['sources']]
    elif job['kind'] == 'costume':
        candidate = next(item for item in costume['candidates']
                         if item['character'] == job['person'] and item['costume'] == job['costume'])
        records = [dict(local=item['local_path'], page=item['source_page'], image=item['url'],
                        role=item['source_kind'], sha256=item['sha256'])
                   for item in costume['reference_images'].values()]
    else:
        candidate = next(item for item in stage['candidates']
                         if item['recommended_primary_reference'] == job['references'][0])
        pages = [item['url'] for item in candidate['source_pages']]
        for item in stage['reference_files']:
            if not item.get('path') or not item.get('url'):
                continue
            index = job['references'].index(item['path']) if item['path'] in job['references'] else 0
            page = pages[1] if job['id'].startswith('re0') and index == 1 else pages[0]
            records.append(dict(local=item['path'], page=page, image=item['url'],
                                role=('Capture native, caméra maîtresse' if index == 0
                                      else 'Capture native, corroboration géométrique seulement'),
                                sha256=item['sha256']))
    result = []
    for reference in job['references']:
        item = next(item for item in records if item['local'] == reference)
        result.append({k: item[k] for k in ['page', 'image', 'role', 'sha256']})
    if job['kind'] == 'costume':
        for page in candidate['primary_name_sources']:
            result.append(dict(page=page, image=None, role='Éditeur ou plateforme officielle : nom du costume et édition'))
    return result

def assemble():
    generation = read(ARCHIVE / 'GENERATIONS.json')
    research = tuple(read(ARCHIVE / 'research' / filename)
                     for filename in ['CHARACTERS.json', 'COSTUMES.json', 'STAGES.json'])
    assets = []
    for job in generation['jobs']:
        if not job['generated']:
            continue
        path = ROOT / job['assetPath']
        data = path.read_bytes()
        with Image.open(path) as im:
            im.load()
            alpha = im.convert('RGBA').getchannel('A')
            bounds = alpha.point(lambda a: 255 if a >= 128 else 0).getbbox()
            metadata = dict(width=im.width, height=im.height, mode=im.mode,
                            alpha=alpha.getextrema()[0] < 255, alphaRange=list(alpha.getextrema()),
                            visibleBounds=list(bounds) if bounds else None)
        notes = [
            'Image générée à partir des références indiquées ; une seule pose ou vue fixe est livrée.',
            'La fidélité exacte des détails et des raccords reste à qualifier. Aucune animation complète ni admission au combat.',
        ]
        if job['kind'] == 'character' and 're6' in job['id']:
            notes.append('Apparence du rendu promotionnel Edonia publié en juin 2012 ; le modèle commercial complet n’est pas recertifié.')
        if job['kind'] == 'costume':
            notes.append('Tenue officielle sourcée. Ce sprite de présentation ne crée pas de personnage jouable ni de lien de duel fictif.')
        if job.get('observedPoseNote'):
            notes.append(job['observedPoseNote'])
        if job['kind'] == 'stage':
            candidate = next(item for item in research[2]['candidates']
                             if item['recommended_primary_reference'] == job['references'][0])
            notes += candidate['remaining_limits'][:3]
            notes.append('Plaque opaque aplatie ; les zones occultées par les personnages/HUD ont été reconstruites. Aucun calque parallaxe ou collision livré.')
        assets.append(dict(
            id=job['id'], identityId=job['identity'], kind=job['kind'], label=job['label'],
            person=job.get('person', job.get('label')) if job['kind'] != 'stage' else None,
            costume=job.get('costume'), edition=job['edition'], view=job.get('observedView', job['view']),
            path=job['assetPath'], bytes=len(data), sha256=hashlib.sha256(data).hexdigest(),
            gitBlobSha=hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest(),
            **metadata, sources=sources_for(job, research), notes=notes,
            status='source_guided_generated_candidate', canMirror=False, engineAdmitted=False,
            postGenerationPixelEdits=False))
    return dict(schema='rec.content-v27/1', release='V27', date='2026-12-14', baseCommit=BASE,
                canonicalFidelityCertified=False, combatAdmission=False, originalGameFrames=False,
                nativeAnimationCertified=False, assets=assets)

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    result = assemble()
    text = json.dumps(result, ensure_ascii=False, indent=2) + '\n'
    if args.check:
        if not MANIFEST.exists() or MANIFEST.read_text() != text:
            raise SystemExit('V27 manifest differs from the current PNGs/source records.')
    else:
        MANIFEST.parent.mkdir(parents=True, exist_ok=True)
        MANIFEST.write_text(text)
    counts = {kind: sum(item['kind'] == kind for item in result['assets'])
              for kind in ['character', 'costume', 'stage']}
    print(json.dumps(dict(assets=len(result['assets']), counts=counts,
                          bytes=sum(item['bytes'] for item in result['assets']), checked=args.check)))
