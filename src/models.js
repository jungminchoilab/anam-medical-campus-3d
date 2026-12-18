import {buildHospital} from './hospital'
import * as T from 'three'
import map from './footprints.json'
import {altitude} from './data'
import {rand,canvas,texture} from './landscape'
const city=new T.Group(),blocks=new Map(),cube=new T.BoxGeometry(),leaf=new T.DodecahedronGeometry(1,0)
const ground=(x,z)=>altitude(x,z)-55
const palette=['#689450','#89b361','#aec975','#73a868','#5b946b','#9bc680']
const pick=values=>values[Math.floor(rand()*values.length)]
function block(id,x,z,y,w,d,h,color,angle=0){
  if(!blocks.has(id))blocks.set(id,[])
  const obj=new T.Object3D()
  obj.position.set(x,y+h/2,z);obj.rotation.y=-angle;obj.scale.set(w,h,d);obj.updateMatrix()
  blocks.get(id).push([obj.matrix,color])
}
function bake(){
  for(const [id,items] of blocks){
    const material=new T.MeshLambertMaterial({flatShading:true})
    const mesh=new T.InstancedMesh(id==='leaf'?leaf:cube,material,items.length)
    items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(color))})
    mesh.castShadow=mesh.receiveShadow=true;mesh.name=id;city.add(mesh)
  }
  blocks.clear()
}
function solid(id,path,base,top,color){
  const shape=new T.Shape(path.map(([x,z])=>new T.Vector2(x,-z)))
  const geo=new T.ExtrudeGeometry(shape,{depth:top-base,bevelEnabled:false})
  geo.rotateX(-Math.PI/2);geo.translate(0,base,0)
  const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({color}))
  mesh.name=id;mesh.userData.path=path;mesh.castShadow=mesh.receiveShadow=true;city.add(mesh)
}
function edge(id,a,b){
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
  const bar=(s,y,w,d,h,color)=>block(id,a[0]+dx*s,a[1]+dz*s,y,w,d,h,color,Math.atan2(dz,dx))
  return {length,bar}
}
function facade(id,a,b,top,floors,wall,glass,type){
  const {length,bar}=edge(id,a,b)
  if(length<.1)return
  const floor=4.15,base=top-floors*floor
  bar(.5,top-.58,length+.3,.82,1.3,wall)
  if(length<2)return
  for(let i=0;i<floors;i++){
    const y=base+i*floor
    bar(.5,y+.2,length-.15,.46,type==='glass'?3.75:2.45,i%3?glass:'#466579')
    bar(.5,y,length+.3,.66,.3,'#c9d0cf')
  }
  const n=Math.max(1,Math.round(length/(type==='glass'?2.9:3.95)))
  for(let j=0;j<=n;j++)bar(j/n,base,type==='glass'?.19:.63,.7,floors*floor,wall)
}
function plant(id,x,z,top,a,n){
  block(id,x,z,top,10,6,2.4,'#bec7c9',a)
  block(id,x,z,top+2.4,10.4,6.3,.3,'#eef1ec',a)
  for(let i=0;i<n;i++){
    const u=(i-(n-1)/2)*2.4
    block(id,x+u*Math.cos(a),z+u*Math.sin(a),top+2.7,1.9,3,.7,'#8c9aa3',a)
  }
}
function building(key,id,top,floors,style='stone',base=-13){
  const path=map.campus[key]
  const wall=style==='glass'?'#d7e2e3':style==='brick'?'#bb907a':'#f1eee6'
  const glass=style==='glass'?'#59859a':'#607786'
  solid(id,path,base,top,wall)
  solid(id,path,top,top+.18,'#c8d0cf')
  path.forEach((a,i)=>facade(id,a,path[(i+1)%path.length],top,floors,wall,glass,style))
}
function academics(){
  building('college','college',35,6,'glass')
  building('moon','moon',38,7,'brick')
  building('first','first',34,6)
  building('library','library',29,4,'stone')
  building('faculty','faculty',37,8)
  building('hwajung','hwajung',39,8)
  building('funeral','funeral',18,4)
  building('west','',19,3)
  for(const item of [['college',19,-179,35,-.91],['first',80,-147,34,.7],['first',111,-104,34,-.87],
    ['moon',83,-187,38,.69],['library',27,-128,29,-.88],['faculty',2,-90,37,-.86],['hwajung',-29,-98,39,-.86]]){
    plant(...item,3)
  }
  plant('college',31,-194,35,-.91,2)
  plant('first',58,-166,34,.7,2)
  plant('moon',69,-199,38,.69,2)
}
function medical(){
  buildHospital({city,solid,block,edge,plant,sign})
  for(const k of ['1342060855','1342060856','1342060858','1342060859','1342060860','1342060861']){
    if(map.campus[k])building(k,'',k==='1342060860'?28:23,1,'glass',k==='1342060860'?22:17)
  }
}
function tree(x,z,r){
  const y=ground(x,z)
  block('',x,z,y,.34,.34,2.6,'#806c54')
  block('leaf',x,z,y+2,r,r,r*1.3,pick(palette),rand()*Math.PI)
}
function inside(x,z,path){
  let active=false
  path.forEach(([u,v],i)=>{
    const [a,b]=path[(i+1)%path.length]
    if((v>z)!==(b>z)&&x<(a-u)*(z-v)/(b-v)+u)active=!active
  })
  return active
}
function vegetation(){
  for(const area of map.parks){
    const xs=area.map(p=>p[0]),zs=area.map(p=>p[1])
    const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...zs),bottom=Math.max(...zs)
    for(let i=0;i<Math.min(300,(right-left)*(bottom-top)/30);i++){
      const x=left+rand()*(right-left),z=top+rand()*(bottom-top)
      if(inside(x,z,area)&&Math.hypot(x-34,z+83)<320)tree(x,z,1.6+rand()*2.6)
    }
  }
  for(let i=0;i<15;i++)tree(95+i*7,66,1.9+rand())
  for(let i=0;i<8;i++)tree(-61+i*9,56,2.3+rand())
  for(let i=0;i<6;i++)tree(35+i*5,-101+i*4,1.6)
  for(let i=0;i<12;i++)tree(105+i*4,-182+i*3,2.1+rand())
}
function surroundings(){
  for(const [height,path] of map.nearby){
    const [x,z]=path[0]
    if(Math.hypot(x-35,z+84)>340)continue
    const y=ground(x,z)
    solid('',path,y-15,y+height*.78,pick(['#d9e0e2','#e0e4e3','#e6e7e3']))
  }
}
function sign(id,x,z,y,w,text,angle,bg='#991337',fg='#fff'){
  const ctx=canvas(1024,128)
  ctx.fillStyle=bg;ctx.fillRect(0,0,1024,128);ctx.fillStyle=fg
  ctx.textAlign='center';ctx.font='bold 78px sans-serif';ctx.fillText(text,512,91,950)
  const mesh=new T.Mesh(new T.PlaneGeometry(w,w/8),new T.MeshBasicMaterial({map:texture(ctx),side:T.DoubleSide}))
  mesh.position.set(x,y,z);mesh.rotation.y=-angle;mesh.name=id;city.add(mesh)
}
export function models(){
  surroundings();academics();medical();vegetation()
  sign('first',74,-131.8,31,20,'KU   제1의학관',.70)
  for(const [id,x,z] of [['station',200,69],['stop',10,69]]){
    block(id,x,z,ground(x,z),9,3.5,2.7,'#547e92')
    block(id,x,z,ground(x,z)+2.7,9.6,4,.4,'#eef5f7')
  }
  bake();return city
}
