import grid from './heights.json'
export const groups=[
  ['전체','all','#991337','All'],['의대·연구','cap','#a3103d','Medicine'],
  ['병원','hospital','#395ea4','Hospital'],['교통·주차','bus','#097c94','Transport'],['야외 공간','tree','#23805a','Outdoors']
]
export const nodes={
  station:[199.6,68.7],walk:[149,70],turn:[105,68],gate:[86,65],stop:[10,69],cross:[39,69],
  drive:[91,38],bend:[95,28],parking:[127,1],fork:[111,9],ramp:[134,-21],corner:[146,-35],
  east:[105,-10],new:[97,-12],front:[58,40],hospital:[38,48],rise:[113,-44],
  lawn:[93,-64],garden:[57,-89],junction:[36,-99],first:[71,-122],south:[26,-106],
  library:[20,-110],link:[3,-124],college:[-3,-140],elbow:[-17,-152],north:[-20,-161],hill:[-16,-190],path:[-5,-209],
  back:[12,-221],ridge:[42,-218],moon:[60,-198],hwajung:[-13,-136],faculty:[6,-109],funeral:[-43,-222],
  branch:[-15,-215],west:[-34,-216],gardenPath:[80,-81],approach:[74,-109],lane:[52,-122]
}
export const streets=[
  'station walk turn gate cross stop','gate drive bend fork ramp corner','fork parking','fork east new',
  'gate front hospital','cross hospital','corner rise lawn gardenPath garden junction south link college',
  'garden approach first','approach lane junction','south library','link faculty','link hwajung',
  'college elbow north hill path back ridge moon','path branch west funeral'
]
const school='https://medicine.korea.ac.kr/'
const hospital='https://anam.kumc.or.kr/kr/service-guide/floor-guide.do'
const orientation='https://phealth.korea.ac.kr/phealth/community/notice.do?articleNo=342026&attachNo=246529&mode=download#page=16'
export const places=[
 ['college','의과대학 본관','College of Medicine',1,18,-179,25,'cap','의대본관 의과대학본관 의대 의대본부 Main Building',
  '의과대학의 행정과 강의 시설이 있는 건물입니다. 유광사홀과 학사지원부는 2층에 있습니다.','The medical school’s main building houses lecture rooms, Yoo Kwang Sa Hall and the academic affairs office.',school],
 ['moon','문숙의학관','Munsuk Medical Hall',1,82,-186,32,'flask','문숙 제2의학관 제2의학과 2의학관 Moonsook Munsook',
  '제1의학관 북쪽의 교육·연구동입니다. 윤병주홀은 1층에 있습니다.','This teaching and research building north of Medical Hall 1 houses Yoon Byung-ju Hall on the first floor.',school],
 ['first','제1의학관','Medical Hall 1',1,97,-129,25,'cap','제일의학관 1의학관 제1의학과 제1의학관 First Medical Building',
  '의대 정원을 감싸는 ㄱ자형 건물입니다. 3층에서 정원으로 이어집니다.','This L-shaped building faces the medical school garden. The third floor opens onto the garden.',orientation],
 ['hospital','안암병원 B관 · 본관','Anam Hospital B · Main',2,-20,11,31,'hospital','고려대학교안암병원 본관 병동 고대병원 구관 KUMC main hospital',
  'A관 뒤편의 흰 외벽과 긴 가로 창이 있는 건물입니다. 진료과와 층은 병원 공식 층별안내에서 확인하세요.','The white main building behind A has long horizontal windows. See the hospital floor guide for departments and floors.',hospital],
 ['new','안암병원 A관 · 신관','Anam Hospital A · New',2,71,-26,44,'hospital','고려대학교안암병원 신관 메디컴플렉스 1번게이트 2번게이트 고대병원 new medical complex',
  '병원 정문에서 보이는 긴 유리 외벽과 높은 병동이 A관입니다. 1번·2번 게이트와 연결됩니다.','Look for the long glass frontage and tall inpatient wing by Gates 1 and 2.',hospital],
 ['station','안암역 1번 출구','Anam Station Exit 1',3,200,69,3,'train','안암역 지하철 6호선 전철 subway metro line 6',
  '지하철 6호선 안암역의 병원 방향 출구입니다. 고려대로를 따라 서쪽으로 가면 병원 정문이 나옵니다.','Take Exit 1 on Line 6 and follow Goryeodae-ro west to the hospital gate.'],
 ['library','의학도서관','Medical Library',1,29,-131,20,'book','의대도서관 도서관 열람실 library',
  '의과대학 본관과 의대 정원 사이에 있습니다. 방문 전 이용 시간과 출입 자격을 확인하세요.','Between the main building and garden. Check visitor access and opening hours before visiting.','https://medlib.korea.ac.kr/'],
 ['gate','안암병원 정문','Hospital Gate',3,86,65,2,'door','병원정문 출입구 고려대로 entrance main gate',
  '고려대로에서 안암병원으로 들어가는 진입 지점입니다.','The main approach to Anam Hospital from Goryeodae-ro.',hospital],
 ['garden','의대 정원','Medical Garden',4,61,-97,1,'tree','중정 의대정원 광장 courtyard garden',
  '제1의학관과 의학도서관 사이의 야외 공간입니다.','The courtyard between Medical Hall 1 and the Medical Library.',orientation],
 ['hwajung','화정교수연구동','Hwajeong Research Hall',1,-27,-99,34,'flask','화정 교수연구동 연구실 Hwa Jung',
  '교수연구동 서쪽에 있는 연구동입니다. 방문할 부서와 출입 방법을 미리 확인하세요.','West of the Faculty Research Building. Confirm access with your host.',orientation],
 ['faculty','교수연구동','Faculty Research Hall',1,2,-89,31,'flask','교수연구실 연구동 research building',
  '화정교수연구동과 의대 정원 사이에 있습니다.','Between Hwajeong Research Hall and the medical school garden.',orientation],
 ['stop','고대병원 정류장','Hospital Bus Stop',3,10,69,3,'bus','버스 고대병원 대중교통 bus stop',
  '고려대로의 안암병원 쪽 버스 정류장입니다.','Bus stop on the hospital side of Goryeodae-ro.'],
 ['parking','병원 주차장','Hospital Parking',3,143,8,10,'park','주차 주차동 parking car park',
  '병원 정문 동쪽의 주차 구역입니다. 상부에는 녹지와 안암역 방향의 연결 통로가 있습니다.','Parking east of the main gate, with landscaped areas and a covered walkway above.','https://anam.kumc.or.kr/'],
 ['funeral','안암병원 장례식장','Funeral Hall',2,-46,-256,16,'office','장례식장 빈소 funeral',
  '의과대학 본관 북서쪽의 별도 건물입니다.','A separate building northwest of the main medical school building.','https://anam.kumc.or.kr/']
].map(([id,name,en,group,x,z,roof,icon,alias,desc,descEn,url])=>({id,name,en,group,x,z,roof,icon,alias,desc,descEn,url}))
export const byId=Object.fromEntries(places.map(p=>[p.id,p]))
const room=(floor,name,en,alias='')=>({floor,name,en,alias})
export const rooms={
 college:[room(2,'유광사홀','Yoo Kwang Sa Hall','유광사 유광사강당 Yoo Kwangsa'),room(2,'학사지원부','Academic Affairs'),room(2,'학생식당','Student Cafeteria')],
 moon:[room(1,'윤병주홀','Yoon Byung-ju Hall','원형강의실 윤병주 Yunbyeongju YoonByungJoo')],
 first:[room(3,'정원 출입구','Garden entrance'),room(3,'카페','Café','cafe')]
}
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const mix=(a,b,t)=>a+(b-a)*clamp(t,0,1)
export function altitude(x,z){
  const u=clamp((x+360)/5,0,159.99),v=clamp((z+480)/5,0,159.99)
  const i=Math.floor(u),j=Math.floor(v)
  const row=r=>mix(grid[r][i],grid[r][i+1],u-i)
  return mix(row(j),row(j+1),v-j)
}
export function pathBetween(start,end){
  const costs={[start]:0},prev={},remaining=new Set(Object.keys(nodes))
  while(remaining.size){
    const a=[...remaining].sort((a,b)=>(costs[a]??Infinity)-(costs[b]??Infinity))[0]
    if(a===end)break
    remaining.delete(a)
    for(const line of streets){
      const ids=line.split(' '),i=ids.indexOf(a)
      if(i<0)continue
      for(const b of [ids[i-1],ids[i+1]].filter(Boolean)){
        const cost=costs[a]+distance(nodes[a],nodes[b])
        if(cost<(costs[b]??Infinity)){costs[b]=cost;prev[b]=a}
      }
    }
  }
  const path=[end]
  while(prev[path[0]])path.unshift(prev[path[0]])
  return path.map(id=>nodes[id])
}
export const distance=([x,z],[u,v])=>Math.hypot(u-x,v-z)
export function samplePath(path){
  let length=0
  const points=[]
  path.slice(1).forEach(([u,v],i)=>{
    const [x,z]=path[i],d=distance(path[i],path[i+1]),n=Math.ceil(d)
    for(let k=i?1:0;k<=n;k++){
      const a=mix(x,u,k/n),b=mix(z,v,k/n)
      points.push({x:a,z:b,h:altitude(a,b),s:length+d*k/n})
    }
    length+=d
  })
  return points
}
