import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import { build } from 'esbuild'

const executablePath=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
const errors=[]
try{
 const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true})
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const screenshot=async name=>page.screenshot({path:'/tmp/ra-'+name+'.jpg',quality:85})
 await page.goto(pathToFileURL('DriveRA.html').href)
 await page.tap('#controls')
 await page.getByText('Back',{exact:true}).tap()
 await page.tap('#fly')
 await screenshot('phone-menu')
 await page.tap('#start')
 await page.waitForSelector('#flight')
 const old=await page.getAttribute('#pointer','transform')
 const flyCDP=await page.context().newCDPSession(page)
 const pole=await page.locator('#stick').boundingBox(),up=await page.locator('[aria-label="Fly up"]').boundingBox()
 const inputs=[{id:0,x:pole.x+54,y:pole.y+13},{id:1,x:up.x+22,y:up.y+24}]
 await flyCDP.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:inputs})
 await page.waitForFunction(prev=>document.getElementById('pointer').getAttribute('transform')!==prev,old)
 await screenshot('phone-air')
 await flyCDP.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 await page.tap('#exitFly')
 await page.tap('#trial')
 await page.tap('#start')
 await page.waitForSelector('#hud')
 await page.waitForFunction(()=>document.getElementById('center').textContent==='GO!')
 const cdp=await page.context().newCDPSession(page)
 const pts=await page.locator('[data-key="ArrowRight"],[data-key="ArrowUp"]').evaluateAll(els=>els.map((el,id)=>{
   const b=el.getBoundingClientRect();return {id,x:b.x+b.width/2,y:b.y+b.height/2}
 }))
 const touch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
 await touch('touchStart',pts)
 await page.waitForFunction(()=>Number(document.getElementById('speed').textContent)>15)
 assert.equal(await page.locator('.pressed').count(),2)
 await screenshot('touch')
 await touch('touchEnd',[])
 await page.tap('#cam')
 await page.tap('#pauseBtn')
 await page.getByText('Restart',{exact:true}).tap()
 await page.waitForFunction(()=>document.getElementById('center').textContent==='3')
 await page.tap('#pauseBtn')
 await page.getByText('Main menu').tap()
 await page.tap('#race')
 await page.tap('#start')
 await page.waitForSelector('#hud')
 await page.keyboard.press('c')
 await page.keyboard.down('ArrowUp')
 await page.waitForFunction(()=>Number(document.getElementById('speed').textContent)>12)
 await page.keyboard.up('ArrowUp')
 await page.keyboard.press('Escape')
 await page.waitForSelector('dialog[open]')
 await page.getByText('Resume').tap()
 await page.keyboard.press('p')
 await page.getByText('Main menu').tap()
 console.log('Offline launch, steering + gas, cameras, restart, AI launch, pause and resume passed')
 // Shorten only the approach to the timing stripe to check persistence and results.
 const code=readFileSync('src/game.js','utf8').replace('count=3.2;',`
   session.player.s=(session.race?3:1)*length-3;session.player.v=60
   if(session.race) session.splits=[102,103]
   session.time=101;count=0;`)
 const bundle=await build({stdin:{contents:code,resolveDir:process.cwd()+'/src'},bundle:true,write:false,minify:true})
 await page.route('**/drive.js',route=>route.fulfill({body:bundle.outputFiles[0].text,contentType:'application/javascript'}))
 await page.goto('http://127.0.0.1:8181')
 await page.click('#trial')
 await page.click('#start')
 await page.waitForFunction(()=>Number(localStorage.getItem('ra-best'))>100)
 await page.reload()
 assert.match(await page.textContent('#pb'),/Best 1:41/)
 await page.click('#start')
 await page.waitForSelector('dialog[open]')
 assert.match(await page.innerText('dialog'),/Lap 3/)
 assert.deepEqual(errors,[])
 console.log('Best lap saved across reload and race results displayed')
} finally {await browser.close()}
