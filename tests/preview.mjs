import {chromium} from 'playwright-core'
import {build} from 'esbuild'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:393,height:852},hasTouch:true,isMobile:true})
page.on('console',m=>console.log(m.type(),m.text().slice(0,1000)))
page.on('pageerror',e=>console.error(e.message))
await page.goto('http://127.0.0.1:8181')
const snap=async name=>page.screenshot({path:'/tmp/'+name+'.jpg',quality:90})
await page.evaluate(()=>document.fonts.ready)
await page.waitForTimeout(400)
console.log(await page.locator('footer').innerText())
await snap('phone')
await page.setViewportSize({width:844,height:390})
await page.waitForTimeout(250)
await snap('land')
const compiled = await build({stdin:{contents:`
import {createScene} from './src/scene.js'
import {Session} from './src/racing.js'
import {pitCenter} from './src/terrain.js'
document.querySelector('#menu').hidden=true
const game = new Session(false),render=createScene(document.querySelector('canvas'))
window.demo=(s,c,pit=false)=>{game.inPit=pit;game.player.x=pit?pitCenter(s):0;game.player.s=s;game.player.v=56;render(game,c,0)}
`,resolveDir:process.cwd()},write:false,bundle:true})
await page.route('**/drive.js',route=>route.fulfill({body:compiled.outputFiles[0].text,contentType:'application/javascript'}))
await page.reload()
await page.evaluate(()=>document.fonts.ready)
await page.setViewportSize({width:960,height:540})
for (const s of [-68,580,1460,2290,2400,2630,3620,4910,5690,5920,6120]){
 await page.evaluate((s)=>window.demo(s,s===580||s===4910),s)
 await snap('road'+s)
}
for(const s of [926,2415,2520,2600,3050,5510,5625,5690,5770,6120,6215,6300]){
 for(const cockpit of [true,false]){
   await page.evaluate(([s,c])=>window.demo(s,c),[s,cockpit])
   await snap((cockpit?'cockpit':'chase')+s)
 }
}
for(const d of [-430,-337,-106,85,326,465]){
 await page.evaluate(d=>window.demo(d,false,true),d)
 await snap('lane'+d)
}
}finally{await browser.close()}
