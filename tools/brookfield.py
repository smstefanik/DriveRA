"""Run from project root with a directory containing brook.osm and X-Y.png tiles.
OSM API 0.6 map bbox=-88.098,43.079,-88.082,43.092 (ODbL).
https://s3.amazonaws.com/elevation-tiles-prod/terrarium/15/X/Y.png
"""
import json, math, subprocess, sys
from pathlib import Path
import xml.etree.ElementTree as ET

folder = Path(sys.argv[1])
root = ET.parse(folder/'brook.osm')
nodes = {i.get('id'): (round((float(i.get('lon'))+88.09)*81400, 1),
                       round((43.085-float(i.get('lat')))*111100, 1)) for i in root.findall('node')}
roads, houses = [], []
for way in root.findall('way'):
    tags = {i.get('k'): i.get('v') for i in way.findall('tag')}
    points = [nodes[i.get('ref')] for i in way.findall('nd')]
    if tags.get('highway') == 'residential' and any(-530<x<278 and -485<z<350 for x,z in points):
        roads.append([tags.get('name',''), points])
    if 'building' not in tags: continue
    # Fit a rotated rectangle along the longest wall. Discard all address tags.
    a,b = max(zip(points,points[1:]),key=lambda pair: math.dist(*pair))
    angle = math.atan2(b[1]-a[1],b[0]-a[0])
    c,s = math.cos(angle), math.sin(angle)
    u,v = zip(*[(x*c+z*s,z*c-x*s) for x,z in points])
    w,d = max(u)-min(u), max(v)-min(v)
    i,j = (max(u)+min(u))/2,(max(v)+min(v))/2
    x,z = i*c-j*s,i*s+j*c
    if -550<x<272 and (-484<z<350 or tags.get('addr:street')=='Westwood Drive') and min(w,d)>3:
        houses.append([round(k,1) for k in (x,z,w,d)]+[round(-angle,4)])

tiles = {}
for x in (8365,8366):
    for y in (12029,12030):
        tiles[x,y] = subprocess.check_output(['node','-e',"""
        const {PNG}=require('./node_modules/playwright-core/lib/utilsBundle.js')
        process.stdout.write(PNG.sync.read(require('fs').readFileSync(process.argv[1])).data)
        """, folder/f'{x}-{y}.png'])

def height(x,z):
    lat = math.radians(43.085-z/111100)
    u = (180-88.09+x/81400)/360*2**23-.5
    v = (1-math.asinh(math.tan(lat))/math.pi)*2**22-.5
    def pixel(i,j):
        k = 4*((j%256)*256+i%256)
        r,g,b = tiles[i//256,j//256][k:k+3]
        return r*256+g+b/256-32768
    return sum(pixel(i,j)*(1-abs(i-u))*(1-abs(j-v))
               for i in (int(u),int(u)+1) for j in (int(v),int(v)+1))

# Centimetres above 200 m, lightly filter pixel noise before wheel sampling.
grid = [[round(100*(sum(height(x+i,z+j) for i in (-5,5) for j in (-5,5))/4-200))
         for x in range(-640,401,16)] for z in range(-560,401,16)]
for name,data in [('streets',roads),('buildings',houses),('heights',grid)]:
    print(name,len(data))
    Path('data/brookfield-'+name+'.json').write_text('[\n'+',\n'.join(json.dumps(row,separators=(',',':')) for row in data)+'\n]\n')
