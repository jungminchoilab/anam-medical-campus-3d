const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const url=pathToFileURL('../docs/index.html').href
async function overview(p){
  await p.waitForSelector('.room-guide')
  assert.deepEqual(await p.locator('.guide-room:visible span').allInnerTexts(),['유광사홀','윤병주홀'])
  await p.click('[data-building=college] .guide-room')
  assert.equal(await p.innerText('.match dd'),'유광사홀')
  await p.click('[data-room="1"]')
  assert.match(await p.innerText('.room-pin'),/학사지원부/)
  await p.click('[data-lang=en]')
  assert.match(await p.innerText('.room-pin'),/Academic Affairs/)
  await p.click('#close')
  await p.click('[data-building=moon] .guide-title')
  assert.match(await p.innerText('#panel'),/Yoon Byung-ju Hall/)
  await p.click('[data-lang=ko]')
  assert.match(await p.innerText('#panel'),/윤병주홀/)
  await p.click('#close')
}
async function search(p){
  await p.click('#menu')
  assert.equal(await p.locator('#results button').count(),14)
  for(const term of ['문숙의학관','의대본관','의학도서관','윤병주홀','Yoon Byung-ju Hall','문숙의학관 1층 윤병주홀','Anam Station','유광사홀']){
    await p.fill('#query',term)
    assert.equal(await p.locator('#results button').count(),1,term)
  }
  await p.keyboard.press('Enter')
  assert.match(await p.innerText('#panel h2'),/의과대학 본관/)
  assert(await p.locator('#panel').evaluate(e=>e.scrollWidth===e.clientWidth))
}
async function hospitals(p){
  for(const [id,query] of [['new','신관'],['hospital','안암병원 B관']]){
    await p.fill('#query',query)
    await p.keyboard.press('Enter')
    await p.waitForSelector('.pin.chosen[data-place='+id+']')
    const title=await p.innerText('#panel h2')
    assert(title.includes(id==='new'?'A관 · 신관':'B관 · 본관'))
    await p.click('#route')
    assert.equal(await p.inputValue('#end'),id)
    await p.click('#fit')
    if(!await p.isDisabled('[data-mode="3d"]'))await p.click('[data-mode="3d"]')
  }
}
async function route(p){
  await p.click('#route')
  assert.equal(await p.inputValue('#start'),'station')
  assert.equal(await p.inputValue('#end'),'college')
  await p.waitForTimeout(180)
  assert.equal(await p.locator('.endpoint:visible').count(),2)
  await p.locator('#graph').hover()
  assert.match(await p.innerText('#height'),/지점/)
  await p.click('#swap')
  await p.click('[data-lang=en]')
  assert.equal(await p.inputValue('#start'),'college')
  assert.equal(await p.inputValue('#end'),'station')
  await p.selectOption('#end','hospital')
  assert.match(await p.innerText('#panel'),/Walking route/)
  await p.click('#fit')
}
async function controls(p,webgl){
  await p.click('#settings')
  await p.click('#names')
  await p.click('#hideOptions')
  await p.waitForTimeout(130)
  assert.equal(await p.locator('.pin:visible,.room-guide:visible').count(),0)
  await p.click('nav button:nth-child(4)')
  await p.click('nav button:first-child')
  if(webgl){
    await p.click('[data-mode=terrain]')
    await p.click('[data-factor="2"]')
    await p.click('[data-mode="3d"]')
  }else assert(await p.isDisabled('[data-mode="3d"]'))
  await p.click('#help')
  await p.click('#tabs button:last-child')
  assert.match(await p.innerText('#guide'),/Anam/)
  await p.click('#dismiss')
}
async function scenario(browser,width,height,webgl){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',offline:true})
  const errors=[]
  page.setDefaultTimeout(5000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url)
  await overview(page)
  await hospitals(page)
  await search(page)
  await route(page)
  await controls(page,webgl)
  assert.deepEqual(errors,[])
  console.log(width,height,webgl?'3D':'2D','오프라인 검색, 경로, 한영 전환, 조작 통과')
  await page.close()
}
;(async()=>{
  for(const webgl of [true,false]){
    const browser=await chromium.launch({channel:'chrome',args:[webgl?'--enable-unsafe-swiftshader':'--disable-webgl']})
    try{for(const [w,h] of [[1400,860],[390,844],[360,670],[320,568]])await scenario(browser,w,h,webgl)}
    finally{await browser.close()}
  }
})().catch(e=>{console.error(e);process.exitCode=1})
