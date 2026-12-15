import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:900,height:500}})
 const compiled=await build({stdin:{contents:`
 import {createScene} from './src/scene.js'
 import {Session} from './src/racing.js'
 import {markers} from './src/markers.js'
 document.querySelector('#menu').hidden=true
 const render=createScene(document.querySelector('canvas'))
 window.demo=(steps)=>{
   const game=new Session(false),board=markers[4]
   Object.assign(game.player,{s:board.s-10,x:board.x,v:55})
   for(let i=0;i<steps;i++)game.update(.01,{steer:0,gas:true})
   render(game,false,.01)
   return game.brokenMarkers.size
 }
 `,resolveDir:process.cwd()},write:false,bundle:true})
 await page.route('**/drive.js',route=>route.fulfill({body:compiled.outputFiles[0].text,contentType:'application/javascript'}))
 await page.goto('http://127.0.0.1:8181')
 for(const [name,steps] of [['before',0],['impact',26],['after',43],['reset',0]]){
   assert.equal(await page.evaluate(n=>window.demo(n),steps),steps?1:0)
   await page.screenshot({path:'/tmp/ra-marker-'+name+'.jpg'})
 }
}finally{await browser.close()}
