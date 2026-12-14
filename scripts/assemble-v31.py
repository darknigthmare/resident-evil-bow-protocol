"""Reproduce the V31 registry from recorded generation jobs and unmodified PNG bytes."""
from pathlib import Path
import argparse
import hashlib
import json
import re

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / 'production-archives/rec-media/v31'
DESTINATION = ROOT / 'modules/rec-content-v31/manifest.json'
BASE = 'f5eef3f032c5538277d1697c616ede0d7be0fc1d'
PREFIX = 'modules/rec-content-v31/assets/'


def assemble():
    recorded = json.loads((ARCHIVE / 'GENERATIONS.json').read_text())
    assert recorded['baseCommit'] == BASE
    assets = []
    seen_ids = set()
    for job in recorded['jobs']:
        if not job['generated'] or job.get('selected') is not True:
            continue
        identifier = job['id']
        assert re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_-]{0,95}', identifier)
        assert identifier not in seen_ids, 'Multiple selected outputs for ' + identifier
        seen_ids.add(identifier)
        assert job['assetPath'] == PREFIX + identifier + '.png'
        assert job['sources'], identifier
        data = (ROOT / job['assetPath']).read_bytes()
        with Image.open(ROOT / job['assetPath']) as image:
            image.load()
            assert image.format == 'PNG', identifier
            alpha = image.convert('RGBA').getchannel('A')
            bounds = alpha.point(lambda value: 255 if value >= 128 else 0).getbbox()
            metadata = dict(width=image.width, height=image.height, mode=image.mode,
                            alpha=alpha.getextrema()[0] < 255,
                            alphaRange=list(alpha.getextrema()),
                            visibleBounds=list(bounds) if bounds else None)
        assets.append(dict(
            id=identifier, identityId=job['identityId'], kind=job['kind'], label=job['label'],
            person=job.get('person'), costume=job.get('costume'), edition=job['edition'],
            view=job.get('observedView', job['view']), path=job['assetPath'], bytes=len(data),
            sha256=hashlib.sha256(data).hexdigest(),
            gitBlobSha=hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest(),
            **metadata, sources=job['sources'], notes=job['notes'],
            status='source_guided_generated_candidate', canMirror=False,
            engineAdmitted=False, postGenerationPixelEdits=False))
    return dict(schema='rec.content-v31/1', release='V31', date='2026-12-14', baseCommit=BASE,
                canonicalFidelityCertified=False, combatAdmission=False,
                originalGameFrames=False, nativeAnimationCertified=False, assets=assets)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    result = assemble()
    encoded = json.dumps(result, ensure_ascii=False, indent=2) + '\n'
    if args.check:
        if not DESTINATION.exists() or DESTINATION.read_text() != encoded:
            raise SystemExit('V31 registry differs from its recorded sources or current PNG bytes.')
    else:
        DESTINATION.parent.mkdir(parents=True, exist_ok=True)
        DESTINATION.write_text(encoded)
    print(json.dumps(dict(assets=len(result['assets']),
                          kinds={kind: sum(item['kind'] == kind for item in result['assets'])
                                 for kind in ['character', 'costume', 'stage']},
                          bytes=sum(item['bytes'] for item in result['assets']), checked=args.check)))

