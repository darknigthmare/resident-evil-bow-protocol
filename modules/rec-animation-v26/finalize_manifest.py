#!/usr/bin/env python3
"""Measure actual V26 delivery bytes. Never edit PNGs or historical V24 records."""
import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
MANIFEST = Path(__file__).with_name('manifest.json')


def measured(path):
    raw = path.read_bytes()
    with Image.open(path) as image:
        image.load()
        if image.format != 'PNG' or image.mode != 'RGBA':
            raise ValueError(f'RGBA PNG required: {path.name}')
        alpha = image.getchannel('A')
        hist = alpha.histogram()
        if not hist[0] or not sum(hist[128:]):
            raise ValueError(f'Usable alpha and visible subject required: {path.name}')
        return dict(width=image.width, height=image.height, bytes=len(raw),
                    sha256=hashlib.sha256(raw).hexdigest(),
                    gitBlobSha=hashlib.sha1(b'blob ' + str(len(raw)).encode() + b'\0' + raw).hexdigest(),
                    alpha=dict(range=list(alpha.getextrema()),
                               transparentPixels=hist[0],
                               lowAlphaPixels1To32=sum(hist[1:33]),
                               midAlphaPixels33To127=sum(hist[33:128]),
                               visiblePixels128To255=sum(hist[128:]),
                               nonzeroBounds=list(alpha.getbbox()),
                               boundsAt128=list(alpha.point(lambda n: 255 if n >= 128 else 0).getbbox())))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Compare existing records with files, without rewriting anything')
    parser.add_argument('--allow-pending', action='store_true', help='Permit explicitly missing V26 outputs while preparing a draft')
    args = parser.parse_args()
    manifest = json.loads(MANIFEST.read_text())
    seen = set()
    verified = 0
    pending = []
    for family in manifest['families']:
        for frame in family['frames']:
            path = ROOT / frame['path']
            if path.parent != MANIFEST.parent / 'assets' or path.suffix != '.png' or path.name in seen:
                raise ValueError(f'Unexpected path: {frame["path"]}')
            seen.add(path.name)
            if not path.is_file():
                if args.allow_pending and frame['sourceLot'] == 'V26' and frame.get('pending'):
                    pending.append(frame['id'])
                    continue
                raise FileNotFoundError(f'Missing real PNG: {frame["path"]}')
            values = measured(path)
            if frame['sourceLot'] == 'V24':
                if values['sha256'] != frame['historicalSourceSha256']:
                    raise ValueError(f'Historical V24 bytes changed: {path.name}')
                archive = ROOT / frame['sourceArchivePath']
                if archive.exists() and hashlib.sha256(archive.read_bytes()).hexdigest() != values['sha256']:
                    raise ValueError(f'Archive / runtime copy differs: {path.name}')
            if args.check:
                for key, value in values.items():
                    if frame.get(key) != value:
                        raise ValueError(f'Metadata differs: {path.name} / {key}')
                if frame.get('pending') is not False:
                    raise ValueError(f'Existing PNG still marked pending: {path.name}')
            else:
                frame.update(values)
                frame['pending'] = False
            verified += 1
    extra = {path.name for path in (MANIFEST.parent / 'assets').glob('*.png')} - seen
    if extra:
        raise ValueError(f'Unregistered PNG files: {sorted(extra)}')
    summary = dict(pngFiles=verified, pendingPngFiles=len(pending), historicalV24Files=6,
                   newV26Files=verified - 6, families=3, proposedKeysPerFamily=4,
                   originalAnimationsCertified=0, combatAdmissions=0)
    if args.check:
        if manifest.get('summary') != summary:
            raise ValueError('Summary differs from real files')
    else:
        manifest['summary'] = summary
        MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(dict(status='draft' if pending else 'pass', checked=verified, pending=pending,
                          pixelsModified=False, historicalMetadataModified=False), ensure_ascii=False))


if __name__ == '__main__':
    main()
