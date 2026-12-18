import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'

// Change builds under an open tab without modifying the game's generated files.
let version=1
const server=createServer(async(req,res)=>{
 const file=req.url==='/'?'index.html':req.url.slice(1)
 if(!/^(index.html|drive.js|offline.js|style.css|manifest.webmanifest|assets\/[\w.-]+)$/.test(file))return res.writeHead(404).end()
 let body=await readFile(file)
 if(file==='index.html')body=body.toString().replace('<html ','<html data-version="'+version+'" ')
 if(file==='offline.js')body=body.toString().replace('const cacheName=prefix+', "const cacheName=prefix+'v"+version+"-'+")
 const mime={js:'application/javascript',html:'text/html',css:'text/css'}
 res.writeHead(200,{'Content-Type':mime[file.split('.').pop()]||'application/octet-stream','Cache-Control':'max-age=3600'})
 res.end(body)
})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader']})
try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 const context=await browser.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,reducedMotion:'no-preference'})
 const page=await context.newPage()
 page.setDefaultTimeout(12000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto('http://127.0.0.1:'+server.address().port)
 await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
 await page.reload()
 await page.waitForSelector('#turntable')
 const first=await page.locator('#turntable').screenshot()
 await page.waitForTimeout(400)
 assert.ok(!first.equals(await page.locator('#turntable').screenshot()),'Car should rotate')
 await page.tap('#spin')
 for(const [width,height] of [[320,568],[393,852],[568,320],[844,390],[1024,768],[1440,640],[1920,1080]]){
   await page.setViewportSize({width,height})
   for(const venue of ['cinema','brookfield','road']){
     await page.selectOption('#venue',venue)
     for(const selector of ['#venue','#garageBtn','#refresh','#turntable','#spin','#start',...(venue==='road'?['#trial']:[])]){
       const ok=await page.locator(selector).evaluate(el=>{
         const {x,y,width:w,height:h}=el.getBoundingClientRect()
         return w>0&&h>0&&x>=0&&y>=0&&x+w<=innerWidth+1&&y+h<=innerHeight+1&&el.contains(document.elementFromPoint(x+w/2,y+h/2))
       })
       assert.ok(ok,[width,height,venue,selector].join(' '))
     }
   }
 }
 await page.setViewportSize({width:393,height:852})
 await page.tap('#garageBtn')
 await page.tap('[data-id=crown]')
 await page.tap('#chooseCar')
 await page.waitForSelector('#stage:not([hidden])')
 const other=await page.context().newPage()
 await other.goto(page.url())
 version=2
 await page.tap('#refresh')
 await page.waitForSelector('html[data-version="2"] #turntable')
 assert.equal(await page.getAttribute('#menu','data-car'),'crown')
 await page.context().setOffline(true)
 await page.reload()
 await page.waitForSelector('html[data-version="2"] #turntable')
 assert.deepEqual(errors,[])
 console.log('Menu controls, rotation, build update with open tab and offline reload passed')
}finally{
 await browser.close()
 server.close()
}
