import * as T from 'three'
import map from './footprints.json'

const axis=Math.acos(.75)
const point=([u,v])=>[u*Math.cos(axis)-v*Math.sin(axis),u*Math.sin(axis)+v*Math.cos(axis)]
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]]
const stone='#e6e2d9',white='#f7f6ef',slate='#506774',silver='#b8c5cc',blue='#568296'
const A='new',B='hospital'

export function buildHospital(api){
  const box=(id,u,v,y,w,d,h,color)=>api.block(id,...point([u,v]),y,w,d,h,color,axis)
  const mass=(id,path,lo,hi,color)=>api.solid(id,path.map(point),lo,hi,color)
  const frame=(id,path,fn)=>path.forEach((a,i)=>fn(api.edge(id,point(a),point(path[(i+1)%path.length]))))
  const kit={...api,box,mass,frame}
  mainHospital(kit)
  atrium(kit)
  patientTower(kit)
  greenDeck(kit)
}

function ribbon({length,bar},top,floors){
  const step=3.94
  bar(.5,top-.4,length+.15,.68,.92,white)
  if(length<2)return
  for(let i=1;i<=floors;i++){
    const y=top-step*i
    bar(.5,y+.14,length-.5,.38,1.62,i%2?'#465964':'#536471')
    bar(.5,y+.02,length+.1,.68,.24,'#acb2b2')
    bar(.5,y+1.8,length+.1,.65,.23,white)
  }
  const n=Math.ceil(length/2.35)
  for(let i=1;i<n;i++)bar(i/n,top-step*floors,.11,.44,step*floors,'#b0b7b7')
}
function mainWing(kit,path,base,top,floors){
  kit.mass(B,path,base,top,stone)
  kit.mass(B,path,top,top+.12,'#c5ccca')
  kit.frame(B,path,e=>ribbon(e,top,floors))
}
function mainHospital(kit){
  const {box,plant,sign}=kit
  const base=[[-75,33],[-62,33],[-62,53],[-37,53],[-37,68],[-34,71],[-42,79],[-30,91],[8,51],[15,51],[15,-78],[-17,-78],[-17,-26],[-75,-26]]
  mainWing(kit,base,-21,10.8,5)
  const ward=[[-75,-26],[-17,-26],[-17,-78],[13,-78],[13,51],[-14,51],[-16,6],[-75,6]]
  mainWing(kit,ward,10.8,29.6,5)
  box(B,-34,-52,12.5,35,5,3.8,'#89a4ae')
  box(B,1,-9,29.75,20,18,4.8,'#d8d6ce')
  box(B,2,-10,34.55,20.5,18.5,.42,white)
  for(const [u,v] of [[0,32],[0,-54],[-51,-11],[-30,-11]])plant(B,...point([u,v]),29.8,axis,4)
  for(const [u,v] of [[-35,18],[-48,41],[-26,51]])plant(B,...point([u,v]),11,axis,3)
  sign(B,...point([13.48,23]),28.5,18,'고려대학교 안암병원',axis-Math.PI/2,white,'#81223d')
}
function glassEdge({length,bar},lo,hi,step){
  const h=hi-lo
  bar(.5,lo,length+.05,.28,h,blue)
  for(let y=lo+.18;y<hi-.25;y+=step){
    bar(.5,y,length+.13,.5,.36,'#375462')
    bar(.5,y+.46,length+.14,.61,.16,'#bbd2d8')
  }
  const n=Math.ceil(length/2.28)
  for(let i=0;i<n;i++)bar(i/n,lo,.105,.48,h,'#263f50')
  bar(.5,hi-.22,length+.32,.75,.58,silver)
}
function atrium(kit){
  const {mass,frame,box}=kit
  const podium=[[13,-78],[63,-78],[63,-4],[62.7,-1],[61.6,1.5],[59.7,4],[20,48],[17,50],[13,51]]
  mass(A,podium,-18,9,'#527480')
  frame(A,podium,e=>glassEdge(e,-8.5,9,2.17))
  mass(A,podium,9,9.2,'#d8dad5')
  frame(A,podium,({bar,length})=>bar(.5,-4.2,length+.32,1.1,.86,white))
  const lounge=[[18,3],[54,-3],[54,7],[25,38],[18,38]]
  mass(A,lounge,9.2,13.4,slate)
  frame(A,lounge,e=>glassEdge(e,9.3,13.5,3.7))
  mass(A,lounge,13.5,13.68,'#edf0ef')
  for(let i=0;i<8;i++)box(A,25+i*2.9,8,13.75,2.68,5,.38,'#506f85')
  roofGarden(kit)
  gates(kit)
}
function roofGarden({box}){
  for(let i=0;i<4;i++){
    box(A,20+i*5,-10,9.25,4.85,13,.38,'#8da9b4')
    box(A,20+i*5,-10,9.64,.17,13,.12,silver)
    box(A,20+i*5,-10,9.65,4.98,.28,.14,silver)
  }
  for(let u=22;u<58;u+=9){
    box(A,u,-26,9.26,7.5,7,.45,'#b7b2a4')
    box(A,u,-26,9.72,7.1,6.6,.2,'#89a267')
    for(let i=0;i<2;i++){
      box(A,u-2+i*4,-26,9.9,.22,.22,1.8,'#7c6752')
      box('leaf',u-2+i*4,-26,11,1.35,1.35,2.05,'#7eaa63')
    }
  }
}
function gates({block,sign}){
  for(const [u,v,a,n] of [[40,28,-.84,1],[64,-65,-Math.PI/2,2]]){
    const [x,z]=point([u,v])
    block(A,x,z,-2.65,15,5,.55,'#afc5cb',axis+a)
    block(A,x,z,-8.6,12,.6,6,'#243c45',axis+a)
    for(const side of [-1,1])block(A,x+side*6*Math.cos(axis+a),z+side*6*Math.sin(axis+a),-12,.45,.45,9.35,silver)
    sign(A,x-2.6*Math.sin(axis+a),z+2.6*Math.cos(axis+a),-2.35,9,'GATE '+n,axis+a,slate)
  }
}
function curvedFin({city},u,width,color,radius){
  const profile=new T.Shape()
  profile.moveTo(-49.2,9.2);profile.lineTo(-39,18.2-radius)
  profile.absarc(-39,18.2,radius,-Math.PI/2,-Math.PI,true)
  profile.lineTo(-39-radius,42);profile.lineTo(-49.2,42)
  profile.lineTo(-49.2,9.2)
  const geo=new T.ExtrudeGeometry(profile,{depth:width,bevelEnabled:false,curveSegments:14})
  const [x,z]=point([u+width/2,0]),c=Math.cos(axis),s=Math.sin(axis)
  geo.applyMatrix4(new T.Matrix4().set(-s,0,-c,x, 0,1,0,0, c,0,-s,z, 0,0,0,1))
  const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({color}))
  mesh.name=A;mesh.castShadow=mesh.receiveShadow=true
  city.add(mesh)
}
function glassReturn({city,box}){
  const vertices=[]
  for(let i=0;i<=16;i++){
    const theta=Math.PI*i/32
    const v=-39-9.8*Math.sin(theta),y=19-9.8*Math.cos(theta)
    for(const u of [13.05,62.85]){
      const [x,z]=point([u,v]);vertices.push(x,y,z)
    }
    if(i%3===0)box(A,38,v,y,49.8,.16,.16,silver)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  const faces=[]
  for(let i=0;i<32;i+=2)faces.push(i,i+1,i+2,i+1,i+3,i+2)
  geo.setIndex(faces);geo.computeVertexNormals()
  const skin=new T.Mesh(geo,new T.MeshLambertMaterial({color:'#527a8d',side:T.DoubleSide}))
  skin.name=A;skin.receiveShadow=true;city.add(skin)
}
function towerFins(kit){
  const {box}=kit
  for(let i=0;i<=12;i++){
    const u=13.2+i*4.08
    const width=i===0||i===12?1.14:.61
    curvedFin(kit,u,width,'#8998a7',9)
    box(A,u,-78.4,9.2,width,1.22,32.8,'#96a7b1')
  }
  for(let i=0;i<=9;i++){
    const v=-77.8+i*3.24
    box(A,63.5,v,9.2,1.15,.42,32.8,'#a4b4bc')
  }
}
function patientTower(kit){
  const {mass,frame,box,plant,sign}=kit
  const tower=rect(13,-78,63,-49)
  mass(A,tower,9.2,41.6,slate)
  frame(A,tower,e=>glassEdge(e,9.2,41.6,2.72))
  mass(A,tower,41.6,41.72,'#c3ced1')
  glassReturn(kit)
  towerFins(kit)
  box(A,38,-48.5,41.2,51,1.4,1.18,silver)
  box(A,38,-78.2,41.2,51,1.3,1.18,silver)
  box(A,33,-64,41.72,18,12,3.7,'#aebdc6')
  box(A,33,-64,45.42,18.5,12.5,.4,white)
  plant(A,...point([53,-64]),41.73,axis,4)
  sign(A,...point([64.2,-63.2]),39.55,21,'고려대학교 안암병원',axis-Math.PI/2,'#d9e1e5','#77102c')
}
function greenDeck({solid,edge,block}){
  const path=map.campus.parking
  solid('parking',path,-26,-5.4,'#b9bfbd')
  solid('parking',path,-5.4,-5.05,'#a2c17e')
  path.forEach((a,i)=>{
    const {bar,length}=edge('parking',a,path[(i+1)%path.length])
    bar(.5,-5.8,length,.65,1.1,'#eeeee6')
  })
  for(let i=0;i<4;i++){
    block('parking',147+i*5,27-i*6,-5,43,3,.25,'#ddd5c5',.65)
    block('parking',133+i*5,18-i*6,-4.7,9,2,.7,'#74a060',.65)
  }
  walkway(block)
}
function walkway(block){
  block('parking',140,7,-5,31,12,4.7,'#456477',-.8)
  block('parking',140,7,-.3,32,13,.6,'#46545e',-.8)
  for(let i=-5;i<=5;i++)block('parking',136+1.86*i,2-1.92*i,-5,.28,1,4.7,silver,-.8)
  for(let i=0;i<8;i++){
    const x=143+i*3.7,z=11+i*4.6,y=-.8-i*.38
    block('parking',x,z,y-5.3,6.24,6.5,5.3,'#78949b',.89)
    block('parking',x,z,y,6.24,6.9,.5,'#475867',.89)
    if(i%2===0)block('parking',x,z,-23,1.6,3.1,21+y,'#b3bdbb',.89)
  }
  for(let j=0;j<5;j++){
    block('parking',136+j*4,43-j*3,-5,14,1,.7,'#e1e6d8',.89)
    block('parking',130+j*4,36-j*3,-4.94,9,2.1,1.1,'#7b9a5c',.89)
    block('leaf',125+5*j,28-4*j,-4,1.7,1.7,2.7,'#6c9b5d')
  }
}
