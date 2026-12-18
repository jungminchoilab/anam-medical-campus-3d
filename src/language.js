import {groups} from './data'

export let english=new URLSearchParams(location.search).get('lang')==='en'
export const t=(ko,en)=>english?en:ko
export const categoryName=i=>t(groups[i][0],groups[i][3])
export const placeName=p=>t(p.name,p.en)
export const shortName=p=>placeName(p).split(' · ')[0]
export const description=p=>t(p.desc,p.descEn)
export const placeAliases=p=>[p.name,p.en,p.alias,...p.alias.split(' '),groups[p.group][0],groups[p.group][3]]
export const roomLabel=room=>t(room.name,room.en)
export const roomNumber=room=>room.floor+t('층','F')
export const roomAddress=roomNumber
export const roomAliases=room=>[room.name,room.en,room.floor+'층',room.floor+'F',...room.alias.split(' ')].filter(Boolean)
const originals=new WeakMap()
function localize(el,attribute){
  const key=attribute==='textContent'?'en':'en'+attribute[0].toUpperCase()+attribute.slice(1)
  if(!originals.has(el))originals.set(el,{})
  const saved=originals.get(el)
  saved[attribute]??=el[attribute]
  el[attribute]=t(saved[attribute],el.dataset[key])
}
export function applyLanguage(en){
  english=en
  document.documentElement.lang=en?'en':'ko'
  document.querySelectorAll('[data-en]').forEach(el=>localize(el,'textContent'))
  document.querySelectorAll('[data-en-title]').forEach(el=>{
    localize(el,'title')
    el.setAttribute('aria-label',el.title)
  })
  document.querySelectorAll('[data-lang]').forEach(el=>{
    const active=el.dataset.lang===document.documentElement.lang
    el.classList.toggle('active',active);el.setAttribute('aria-pressed',active)
  })
  const search=document.getElementById('query')
  search.placeholder=t('건물, 강의실, 교통편 검색','Search places or rooms')
  search.setAttribute('aria-label',t('장소 검색','Search places'))
  document.getElementById('map').setAttribute('aria-label',document.title)
  document.getElementById('filters').setAttribute('aria-label',t('장소 분류','Place categories'))
  document.getElementById('tilt').setAttribute('aria-label',t('지도 기울기','Map tilt'))
}
