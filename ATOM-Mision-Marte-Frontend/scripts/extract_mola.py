"""Reproducible extraction of the NASA PDS MOLA topography product (no invented heights)."""
from pathlib import Path
import urllib.request, hashlib, struct, json

root = Path(__file__).resolve().parents[1]
base = 'https://pds-geosciences.wustl.edu/mgs/urn-nasa-pds-mgs_mola_topography_derived/meg016/'
cache = root/'.cache/mola'
cache.mkdir(parents=True, exist_ok=True)
for local, remote in [('mola.img', 'megt90n000eb.img'), ('mola.lbl', 'megt90n000eb.lbl')]:
    if not (cache/local).exists():
        urllib.request.urlretrieve(base+remote, cache/local)
raw = (cache/'mola.img').read_bytes()
assert len(raw) == 2880*5760*2
# Pixel centres: latitude 90-(row+.5)/16; east longitude (column+.5)/16.
# Regional context around Jezero, not a rover-scale digital terrain model.
r0, r1, c0, c1 = 1120, 1160, 1200, 1280
rows = [[struct.unpack_from('>h', raw, 2*(r*5760+c))[0] for c in range(c0,c1+1)] for r in range(r0,r1+1)]
data = dict(dataset='MGS-M-MOLA-5-MEGDR-L3-V1.0', product='MEGT90N000EB.IMG',
    version='2.0', doi='10.17189/1519460', source=base+'megt90n000eb.img',
    label=base+'megt90n000eb.lbl', sha256=hashlib.sha256(raw).hexdigest(),
    unit='metres above the MOLA areoid', pixelsPerDegree=16,
    rowStart=r0, columnStart=c0, north=90-(r0+.5)/16, west=(c0+.5)/16,
    rows=len(rows), columns=len(rows[0]), minimum=min(map(min,rows)), maximum=max(map(max,rows)), heights=rows)
(root/'public/data').mkdir(parents=True,exist_ok=True)
(root/'public/data/mola-jezero.json').write_text(json.dumps(data), encoding='utf-8')
(root/'public/data/megt90n000eb.lbl').write_bytes((cache/'mola.lbl').read_bytes())
(root/'src/mola-data.ts').write_text('export const mola = '+json.dumps(data)+' as const;\n',encoding='utf-8')
print(json.dumps({k:v for k,v in data.items() if k!='heights'},indent=2))
