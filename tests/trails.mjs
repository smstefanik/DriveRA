import {chromium} from 'playwright-core'
import {build} from 'esbuild'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:850,height:480}})
 const compiled=await build({stdin:{contents:`
 import {createScene} from './src/scene.js'
 import {Session} from './src/racing.js'
 document.querySelector('#menu').hidden=true
 const render=createScene(document.querySelector('canvas'))
 window.demo=(s,x)=>{
   const game=new Session(false)
   for(let i=0;i<10;i++){
     Object.assign(game.player,{s:s+i*1.1,x,v:30,skid:.85})
     render(game,false,.037)
   }
 }
 `,resolveDir:process.cwd()},write:false,bundle:true})
 await page.route('**/drive.js',route=>route.fulfill({body:compiled.outputFiles[0].text,contentType:'application/javascript'}))
 await page.goto('http://127.0.0.1:8181')
 for(const [name,s,x] of [['skid',450,0],['grass',450,-8],['sand',710,-15]]){
   await page.evaluate(([s,x])=>window.demo(s,x),[s,x])
   await page.screenshot({path:'/tmp/ra-'+name+'.jpg'})
 }
}finally{await browser.close()}
