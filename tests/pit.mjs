import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const errors=[]
 const page=await browser.newPage({viewport:{width:1080,height:608}})
 page.on('pageerror',e=>errors.push(e.message))
 const snap=name=>page.screenshot({path:'/tmp/drive-'+name+'.jpg',quality:90})
 const source=readFileSync('src/game.js','utf8').replace('phase=\'running\'\n     render(session',`phase='running'
     window.seek=(s,x,v,braking=false)=>{
       count=-2
       Object.assign(session.player,{s,x,v,braking})
       phase='checking'
       updateHUD();render(session,cockpit,0)
     }
     window.pitView=(time)=>{
       if(!session.inPit){
         phase='checking';count=-2
         session.player.s=length-620;session.player.x=0;session.player.v=65
         session.togglePit()
       }
       for(let i=0;i<4500;i++){
         session.update(.01,{gas:true,steer:0})
         if(time<0?session.player.s>=length+time:session.serviced||session.service>=time)break
       }
       updateHUD();render(session,cockpit,0)
       return session.stops
     }
     render(session`)
 const bundle=await build({stdin:{contents:source,resolveDir:process.cwd()+'/src'},bundle:true,write:false})
 await page.route('**/drive.js',r=>r.fulfill({body:bundle.outputFiles[0].text,contentType:'application/javascript'}))
 await page.goto('http://127.0.0.1:8181')
 await snap('menu')
 await page.click('#trial');await page.click('#start')
 await page.waitForSelector('#hud')
 await page.evaluate(()=>window.seek(2500,0,42,true))
 await snap('brake')
 await page.evaluate(()=>window.seek(2500,0,42))
 await snap('coast')
 for(const t of [-135,-114,.3,1.7,2.9,4.25]){
   const stops=await page.evaluate(t=>window.pitView(t),t)
   assert.equal(stops,t>4.2?1:0)
   await snap('pit'+t)
 }
 assert.deepEqual(errors,[])
 console.log('Brake, pit entry, tire service and release rendered')
}finally{await browser.close()}
