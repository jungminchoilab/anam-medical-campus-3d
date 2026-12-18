const {buildSync}=require('esbuild'),m={exports:{}}
new Function('module',buildSync({entryPoints:['data.js'],bundle:true,write:false,format:'cjs',platform:'node'}).outputFiles[0].text)(m)
const {nodes,streets,samplePath}=m.exports,geo=require('./footprints.json')
function inside(x,z,path){
  let active=false
  path.forEach(([u,v],i)=>{
    const [a,b]=path[(i+1)%path.length]
    if((v>z)!==(b>z)&&x<(a-u)*(z-v)/(b-v)+u)active=!active
  })
  return active
}
function checkSegment(a,b){
  const points=samplePath([nodes[a],nodes[b]])
  for(const [id,path] of Object.entries(geo.campus)){
    if(!isNaN(id))continue
    const hits=points.filter(p=>inside(p.x,p.z,path))
    if(hits.length)throw new Error(a+' → '+b+' 경로와 '+id+' 건물 윤곽이 겹칩니다.')
  }
}
for(const route of streets){
  const list=route.split(' ')
  for(let i=1;i<list.length;i++)checkSegment(list[i-1],list[i])
}
console.log('주요 건물 윤곽과 경로 교차 검사 통과')
