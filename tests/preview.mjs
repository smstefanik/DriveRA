import {chromium} from 'playwright-core'
import {build} from 'esbuild'
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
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
document.querySelector('#menu').hidden=true
const game = new Session(false),render=createScene(document.querySelector('canvas'))
window.demo=(s,c)=>{game.player.s=s;game.player.v=56;render(game,c,0)}
`,resolveDir:process.cwd()},write:false,bundle:true})
await page.addScriptTag({content:compiled.outputFiles[0].text})
await page.setViewportSize({width:960,height:540})
for (const s of [580,2320,2630,3620,4910,5690,6120]){
 await page.evaluate((s)=>window.demo(s,s===580||s===4910),s)
 await snap('road'+s)
}
}finally{await browser.close()}
