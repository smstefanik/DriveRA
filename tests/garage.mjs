import {chromium} from 'playwright-core'
import {vehicles} from '../src/vehicles.js'
import {readFileSync} from 'node:fs'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const errors=[]
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:393,height:852},isMobile:true,hasTouch:true})
 page.on('pageerror',e=>errors.push(e.message))
 const snap=name=>page.screenshot({path:'/tmp/ra-'+name+'.jpg',quality:88})
 await page.goto(new URL('../DriveRA.html',import.meta.url).href)
 await page.evaluate(()=>localStorage.setItem('ra-car','escort'))
 await page.reload()
 assert.equal(await page.getAttribute('#menu','data-car'),'tempo')
 await page.tap('#garageBtn')
 assert.equal(await page.locator('#carOptions [data-id]').count(),vehicles.length)
 assert.equal(await page.locator('[data-id=escort]').count(),0)
 await page.tap('[data-id=crown]')
 await snap('garage-phone')
 await page.tap('#chooseCar')
 await page.reload()
 assert.equal(await page.getAttribute('#menu','data-car'),'crown')
 await page.setViewportSize({width:844,height:390})
 await page.tap('#garageBtn')
 await snap('garage-wide')
 await page.tap('#closeGarage')
 // Exercise the running HUD at separated lap distances, including an off-track driver.
 const code=readFileSync('src/game.js','utf8').replace("count=free()?-1:session.race?4.5+delay:3.2;phase='running'",`
 count=-1;phase='running'
 window.nextCar=menu;window.gridView=(seat,speed=0)=>{
   session.player.v=speed
   phase='testing'
   settings.view=seat?'Cockpit':'Low chase'
   ;[session.player,...session.bots].forEach((d,i)=>{d.s=[2659,700,1164,2000,2905,3520,4340,5180][i];d.x=i===2?20:2})
   updateHUD()
   render(session,seat,0)
 }
 `)
 const result=await build({stdin:{contents:code,resolveDir:process.cwd()+'/src'},bundle:true,write:false})
 await page.route('**/drive.js',r=>r.fulfill({body:result.outputFiles[0].text,contentType:'application/javascript'}))
 await page.setViewportSize({width:1100,height:680})
 await page.goto('http://127.0.0.1:8181')
 for(const car of vehicles){
   await page.click('#garageBtn')
   await page.click('[data-id='+car.id+']')
   if(car.id==='tempo')await snap('garage')
   await page.click('#chooseCar')
   assert.equal(await page.textContent('#driverName'),car.driver||car.name)
   await page.click('#start')
   await page.waitForSelector('#hud')
   await page.evaluate(()=>window.gridView(false))
   await snap(car.id)
   if(car.id==='atlas'){
     const zoom=await page.addStyleTag({content:'#map svg{width:480px!important}'})
     await page.locator('#map').screenshot({path:'/tmp/ra-mapcheck.png'})
     assert.equal(await page.evaluate(()=>{
       const path=document.querySelector('#map use').href.baseVal
       const track=document.querySelector(path)
       const map=document.querySelector('#map svg')
       const markers=map.querySelectorAll('circle')
       if(track.tagName!=='path')return 0
       const probe=track.cloneNode()
       probe.removeAttribute('id')
       probe.style.strokeWidth='1'
       map.append(probe)
       const hits=[...markers].filter(dot=>probe.isPointInStroke(new DOMPoint(dot.cx.baseVal.value,dot.cy.baseVal.value)))
       probe.remove()
       return hits.length
     }),8)
     await zoom.evaluate(el=>el.remove())
   }
   await page.evaluate(()=>window.gridView(true))
   await snap(car.id+'-seat')
   if(car.year){
     await page.evaluate(()=>window.gridView(true,24.587))
     assert.equal(await page.textContent('#speed'),'55')
     await snap(car.id+'-moving')
   }
   await page.setViewportSize({width:393,height:852})
   await page.evaluate(()=>window.gridView(true))
   await snap(car.id+'-portrait')
   await page.setViewportSize({width:1100,height:680})
   await page.evaluate(()=>window.nextCar())
 }
 assert.deepEqual(errors,[])
 console.log('Garage, persistence, vehicle switching, both views and map passed')
}finally{await browser.close()}
