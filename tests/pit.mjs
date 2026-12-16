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
     window.radioView=()=>{
       session.splits=[93]
       session.time=95
       session.lapStart=93
       window.seek(length+130,0,72)
     }
     window.miss=()=>{
       session=new Session(true,selected)
       session.splits=[93]
       session.lapStart=93
       session.time=188
       Object.assign(session.player,{s:2*length-.1,v:55})
       session.update(.01,{steer:0,gas:true})
       updateHUD();render(session,cockpit,0)
     }
     window.overshoot=()=>{
       session=new Session(true,selected,'normal',()=>.1)
       session.splits=[93]
       session.lapStart=session.time=93
       Object.assign(session.player,{s:length*2-240,x:boxX})
       session.togglePit()
       for(let i=0;i<3500;i++){
         const brake=pitDistance(session.player.s)>boxAt+5
         session.update(.01,{gas:!brake,brake,steer:0})
         if(brake&&!session.player.v)break
       }
       updateHUD();render(session,cockpit,0)
     }
     window.recover=()=>{
       for(let i=0;i<1000&&session.service<3;i++){
         session.update(.01,{brake:pitDistance(session.player.s)>boxAt+.7,steer:0})
       }
       updateHUD();render(session,cockpit,0)
     }
     window.launch=()=>{
       for(let i=0;i<16;i++){
         for(let j=0;j<5;j++)session.update(.01,{gas:true,steer:0})
         render(session,cockpit,.05)
       }
       updateHUD()
       return session.player.burnout
     }
     window.pitView=(time)=>{
       if(!session.inPit){
         phase='checking';count=-2
         session.random=()=>.5;Object.assign(session.player,{s:2*length-240,x:boxX,v:30})
         session.togglePit()
       }
       for(let i=0;i<4500;i++){
         const brake=boxAt-pitDistance(session.player.s)<2.4
         session.update(.01,{gas:!brake,brake,steer:0})
         if(time<0?session.player.s>=2*length+time:session.serviced||session.service>=time)break
       }
       updateHUD();render(session,cockpit,0)
       return session.stops
     }
     render(session`)
 const bundle=await build({stdin:{contents:source,resolveDir:process.cwd()+'/src'},bundle:true,write:false})
 await page.route('**/drive.js',r=>r.fulfill({body:bundle.outputFiles[0].text,contentType:'application/javascript'}))
 await page.goto('http://127.0.0.1:8181')
 await snap('menu')
 await page.click('#race');await page.click('#start')
 await page.waitForSelector('#hud')
 await page.evaluate(()=>window.seek(2500,0,42,true))
 await snap('brake')
 await page.evaluate(()=>window.seek(2500,0,42))
 await snap('coast')
 await page.evaluate(()=>window.radioView())
 assert.equal(await page.innerText('#radio strong'),'BOX, BOX.')
 assert.equal(await page.textContent('#radio b'),'Piastri')
 await snap('radio')
 for(const t of [-135,-114,-108.8,.3,1.7,2.9,4.25]){
   const stops=await page.evaluate(t=>window.pitView(t),t)
   assert.equal(stops,t>4.2?1:0)
   await snap('pit'+t)
 }
 assert.equal(await page.innerText('#task'),'GO')
 assert.equal(await page.innerText('#stopTime'),'4.20 S')
 assert.ok(await page.evaluate(()=>window.launch())>0)
 await snap('burnout')
 await page.evaluate(()=>window.miss())
 assert.equal(await page.innerText('#radio strong'),'+60 S PENALTY')
 await page.emulateMedia({reducedMotion:'reduce'})
 const cdp=await page.context().newCDPSession(page)
 await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true})
 await page.setViewportSize({width:844,height:390})
 await page.evaluate(()=>window.overshoot())
 assert.equal(await page.innerText('#task'),'HOLD BRAKE TO REVERSE')
 assert.equal(await page.innerText('[data-key="ArrowDown"]'),'BRAKE / R')
 await snap('overshoot')
 await page.evaluate(()=>window.recover())
 assert.equal(await page.innerText('#task'),'TIRE STUCK')
 await snap('delay')
 await page.evaluate(()=>window.pitView(6))
 assert.equal(await page.innerText('#task'),'GO')
 assert.equal(await page.innerText('#stopTime'),'5.40 S')
 await page.evaluate(()=>localStorage.setItem('ra-car','passat'))
 await page.reload()
 await page.click('#race');await page.click('#start')
 await page.waitForSelector('#hud')
 await page.evaluate(()=>window.radioView())
 assert.equal(await page.textContent('#radio b'),'Stefanik')
 assert.deepEqual(errors,[])
 console.log('Brake, pit entry, tire service and release rendered')
}finally{await browser.close()}
