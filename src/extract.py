"""Reduce a local OSM map.json extract to geometry, in metres about the Anam campus."""
import json,sys
data=json.load(open(sys.argv[1]))['elements']
nodes={i['id']:[round((i['lon']-127.0265)*88200,1),round((37.587-i['lat'])*111000,1)] for i in data if i['type']=='node'}
features={'roads':[],'nearby':[],'parks':[],'campus':{}}
ids={26628714:'hospital',26628715:'first',393236094:'parking',448208837:'funeral',448709663:'west',448710668:'faculty',448710669:'hwajung',1342060850:'ward',1342060851:'new',1342060853:'moon',1342060854:'college',1342060857:'library'}
for i in data:
    if i['type']!='way':continue
    t=i.get('tags',{});path=[nodes[k] for k in i['nodes']]
    if not any(-350<x<430 and -470<z<310 for x,z in path):continue
    if i['id'] in ids:features['campus'][ids[i['id']]]=path[:-1]
    elif 1342060855<=i['id']<=1342060861:features['campus'][str(i['id'])]=path[:-1]
    elif t.get('highway') and not t.get('tunnel'):
        width={'primary':17,'secondary':15,'tertiary':11,'residential':5,'service':5,'unclassified':6}.get(t['highway'],2.4)
        features['roads'].append([width,path])
    elif t.get('building') and len(path)>3 and path[0]==path[-1]:
        features['nearby'].append([min(65,3.2*float(t.get('building:levels','4').split(';')[0])),path[:-1]])
    elif t.get('natural')=='wood' or t.get('landuse') in ('grass','forest') or t.get('leisure') in ('park','pitch'):
        features['parks'].append(path)
json.dump(features,open('footprints.json','w'),separators=(',',':'))
print({k:len(v) for k,v in features.items()})
