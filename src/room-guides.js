import {rooms,byId,groups,clamp,altitude} from './data'
import {project,view,mobile,scale} from './world'
import {placeName,roomLabel,roomNumber} from './language'
const guides=[]
export function overview(initial){
  const flat=initial.mode==='2d',angle=initial.yaw
  const s=scale()/view.zoom,tilt=flat?1:Math.sin(initial.pitch)
  const x=flat?54:mobile()?39:35,z=mobile()?-103:-82
  const roofY=p=>{
    const depth=(p.x-x)*Math.sin(angle)+(p.z-z)*Math.cos(angle)
    const height=flat?0:(altitude(p.x,p.z)-55+p.roof-12)*Math.cos(initial.pitch)
    return innerHeight/2+s*(depth*tilt-height)
  }
  const y=Math.min(roofY(byId.moon),roofY(byId.college))
  const top=document.getElementById('top').getBoundingClientRect().bottom
  const minY=innerWidth<600?top+107:top+20
  const shift=Math.max(0,minY-y)/s/tilt
  return {x:x-shift*Math.sin(angle),z:z-shift*Math.cos(angle)}
}
export function initGuides(container,select,badge,elevation){
  for(const guide of guides)guide.box.remove()
  guides.length=0
  for(const id of ['college','moon']){
    const place=byId[id],room=rooms[id][0],box=document.createElement('section')
    box.className='room-guide';box.dataset.building=id;box.hidden=true
    box.style.setProperty('--tag',groups[place.group][2])
    box.innerHTML='<i class="guide-line"></i><button class="guide-title">'+badge(place)+placeName(place)+'<small>'+elevation(place)+'</small></button>'+
      '<button class="guide-room"><b>'+roomNumber(room)+'</b><span>'+roomLabel(room)+'</span></button>'
    box.querySelector('.guide-title').onclick=()=>select(id)
    box.querySelector('.guide-room').onclick=()=>select(id,room)
    container.append(box);guides.push({place,box,line:box.firstChild})
  }
}
function candidates(key,x,y,w,h){
  const right=key==='moon',top=document.getElementById('top').getBoundingClientRect().bottom+12
  const edge=right?innerWidth-w-10:10
  const side=right?x+86:x-w-86
  const searchBottom=document.getElementById('searchbox').getBoundingClientRect().bottom
  const above=[x-w/2,y-h-35]
  if(innerWidth<600)return [[edge,Math.max(top,y-h-45)],above,[edge,y+32]]
  return [[side,y-h*.62],[side,y+13],above,[edge,top],[edge,searchBottom+11],[x-w/2,y+28]]
}
function positionBox(box,x,y,rects){
  const w=box.offsetWidth,h=box.offsetHeight
  for(const [u,v] of candidates(box.dataset.building,x,y,w,h)){
    const left=clamp(u,9,innerWidth-w-9),top=clamp(v,9,innerHeight-h-9)
    const r={left,top,right:left+w,bottom:top+h}
    if(x>left-10&&x<r.right+10&&y>top-10&&y<r.bottom+10)continue
    if(!rects.some(q=>q.left<r.right+6&&q.right>r.left-6&&q.top<r.bottom+6&&q.bottom>r.top-6))return r
  }
}
function connect({box,line},r,x,y){
  box.style.left=Math.round(r.left)+'px';box.style.top=Math.round(r.top)+'px'
  const side=x<r.left||x>r.right
  const u=side?clamp(x,r.left,r.right):clamp(x,r.left+14,r.right-14)
  const v=side?clamp(y,r.top+16,r.bottom-16):clamp(y,r.top,r.bottom)
  line.style.left=(u-r.left)+'px';line.style.top=(v-r.top)+'px'
  line.style.width=Math.hypot(x-u,y-v)+'px'
  line.style.transform='rotate('+Math.atan2(y-v,x-u)+'rad)'
}
function placeGuide(guide,rects,alt){
  const {place:anchor,box}=guide
  const [x,y]=project(anchor.x,anchor.z,view.mode==='3d'?anchor.roof:1)
  if(x<5||x>innerWidth-5||y<5||y>innerHeight-5)return false
  box.hidden=false;box.querySelector('small').hidden=!alt
  const rect=positionBox(box,x,y,rects)
  if(!rect){box.hidden=true;return false}
  connect(guide,rect,x,y)
  rects.push(rect,{left:x-7,right:x+7,top:y-7,bottom:y+7})
  return true
}
export function layoutGuides(rects,active,category,alt){
  const shown=new Set()
  for(const guide of guides){
    guide.box.hidden=true
    if(!active||category&&category!==guide.place.group)continue
    if(placeGuide(guide,rects,alt))shown.add(guide.place.id)
  }
  return shown
}
