import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1000,height:570}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto(new URL('../DriveRA.html',import.meta.url).href)
 await page.click('#controls')
 await page.locator('#graphics select').nth(1).selectOption('Rain')
 await page.reload()
 await page.click('#controls')
 assert.equal(await page.locator('#graphics select').nth(1).inputValue(),'Rain')
 const code=await build({bundle:true,write:false,stdin:{resolveDir:process.cwd(),contents:`
 import {createScene} from './src/scene.js'
 import {Session} from './src/racing.js'
 import {visuals} from './src/visuals.js'
 import {vehicles} from './src/vehicles.js'
 const canvas=document.body.appendChild(document.createElement('canvas'))
 canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:900'
 const render=createScene(canvas)
 window.preview=([s,id,q,season,weather,seat])=>{
   Object.assign(visuals,{quality:q,season,weather})
   const session=new Session(false,vehicles.find(v=>v.id===id))
   Object.assign(session.player,{s,x:0,v:45})
   render(session,seat,.016)
 }
 `}})
 await page.evaluate(()=>document.querySelector('dialog[open]').close())
 await page.addScriptTag({content:code.outputFiles[0].text})
 for(const args of [[2400,'formula',2,0,0,false],[4600,'atlas',3,1,0,false],[4900,'camry',2,1,1,false],[580,'passat',1,0,0,true],[3020,'redbull',0,0,0,false]]){
   await page.evaluate(args=>window.preview(args),args)
   await page.screenshot({path:'/tmp/drive-'+args[1]+'.jpg',quality:94})
   console.log(args[1],errors.slice(0,1))
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
