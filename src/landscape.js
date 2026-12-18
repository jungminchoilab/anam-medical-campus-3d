import map from './footprints.json'
import {nodes,streets} from './data'
import * as T from 'three'
import {altitude,clamp} from './data'
let seed=9
export function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
export function canvas(w,h){
  const el=document.createElement('canvas')
  el.width=w;el.height=h
  return el.getContext('2d')
}
export function texture(ctx){
  const tex=new T.CanvasTexture(ctx.canvas)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  return tex
}
const c=canvas(4096,4096)
const white='#fffcf4'
function rect(x,z,w,d,color){c.fillStyle=color;c.fillRect(x,z,w,d)}
function stroke(points,width,color,dash=[]){
  c.beginPath();points.forEach(p=>c.lineTo(...p))
  c.lineWidth=width;c.strokeStyle=color;c.setLineDash(dash);c.stroke()
}
function polygon(color,...points){
  c.beginPath();points.forEach(p=>c.lineTo(...p));c.fillStyle=color;c.fill()
}
function road(points,width){
  stroke(points,width+3.8,'#edf0ea');stroke(points,width,'#a8b1b6')
  if(width>5)stroke(points,.2,white,[2,2])
}

function neighborhood(){
  rect(-360,-480,800,800,'#e1e7e4')
  polygon('#d1e1bf',[-219,-480],[135,-480],[214,-270],[211,-25],[124,78],[-102,70],[-128,-140])
  polygon('#e6e4da',[-81,-48],[-26,-127],[-28,-207],[31,-231],[114,-172],[172,-109],[193,37],[147,70],[-85,60])
  polygon('#c6dbac',[13,-110],[56,-143],[117,-91],[83,-44],[40,-72])
  for(const path of map.parks)polygon('#b8d29f',...path)
  for(const [w,path] of map.roads)if(w>3)road(path,w)
  for(const [w,path] of map.roads)if(w<=3)stroke(path,w,'#fcfaf1')
  for(const route of streets)stroke(route.split(' ').map(k=>nodes[k]),2.3,'#fff9ec')
}
function campus(){
  c.save();c.translate(60,-96);c.rotate(.69)
  rect(-24,-17,47,32,'#e8dcca')
  for(let i=-22;i<23;i+=2)rect(i,-17,.15,32,'#f1ebdf')
  for(let i=-6;i<=6;i+=12)for(let j=-11;j<=11;j+=22)rect(j-9,i-4,18,8,'#96c16f')
  c.restore()
  for(let i=0;i<10;i++)rect(96+i*1.3,72,.62,16,'#fffced')
  for(let i=0;i<10;i++)rect(75+i*1.3,64,.65,3.4,'#fffced')
  for(const [k,path] of Object.entries(map.campus)){
    if(!isNaN(Number(k)))continue
    for(let i=10;i>0;i--)stroke([...path,path[0]],i*.8,'#34493308')
    polygon('#e8e6dc',...path)
  }
}
function finish(){
  for(let i=0;i<90000;i++)rect(rand()*555-220,rand()*540-380,.38,.38,rand()>.5?'#ffffff35':'#50604025')
  const g=c.createRadialGradient(36,-83,135,36,-83,305)
  g.addColorStop(0,'#ffffff00');g.addColorStop(1,'#e4edf3ec')
  rect(-360,-480,800,800,g)
}
export function land(){
  c.scale(4096/800,4096/800);c.translate(360,480);c.lineJoin='round'
  neighborhood();campus();finish()
  const geo=new T.PlaneGeometry(800,800,400,400)
  geo.rotateX(-Math.PI/2);geo.translate(40,0,-80)
  const pos=geo.attributes.position
  for(let i=0;i<pos.count;i++)pos.setY(i,altitude(pos.getX(i),pos.getZ(i))-55)
  geo.computeVertexNormals()
  const mat=new T.MeshLambertMaterial({map:texture(c)})
  const mesh=new T.Mesh(geo,mat);mesh.receiveShadow=true
  return mesh
}
export function relief(geo){
  const colors=['#82c9d7','#9fd4bf','#c2dc92','#f4d397','#d98e63'].map(s=>new T.Color(s))
  const pos=geo.attributes.position,values=[]
  for(let i=0;i<pos.count;i++){
    const t=clamp((pos.getY(i)+25)/12.5,0,3.999),j=Math.floor(t)
    values.push(...colors[j].clone().lerp(colors[j+1],t-j).toArray())
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(values,3))
  return new T.MeshLambertMaterial({vertexColors:true})
}
export function contours(geo){
  const v=[],p=geo.attributes.position,idx=geo.index.array
  for(let i=0;i<idx.length;i+=3){
    const ids=[idx[i],idx[i+1],idx[i+2]]
    const low=Math.min(...ids.map(k=>p.getY(k))),high=Math.max(...ids.map(k=>p.getY(k)))
    for(let y=Math.ceil((low+55)/5)*5-55;y<=high;y+=5){
      ids.forEach((a,j)=>{
        const b=ids[(j+1)%3],u=p.getY(a),w=p.getY(b)
        if((y>u)===(y>w))return
        const t=(y-u)/(w-u)
        v.push(p.getX(a)*(1-t)+p.getX(b)*t,y+.13,p.getZ(a)*(1-t)+p.getZ(b)*t)
      })
    }
  }
  const lines=new T.BufferGeometry()
  lines.setAttribute('position',new T.Float32BufferAttribute(v,3))
  return new T.LineSegments(lines,new T.LineBasicMaterial({color:0x406364,transparent:true,opacity:.52}))
}
