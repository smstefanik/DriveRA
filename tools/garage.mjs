// Render the menu still from the playable car and pit crew.
import {vehicles} from '../src/vehicles.js'
import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import {writeFileSync} from 'node:fs'
const code=await build({entryPoints:['tools/garage-scene.js'],bundle:true,write:false})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader']})
try{
 for(const {id} of vehicles){
   if(process.argv.length>2&&!process.argv.slice(2).includes(id))continue
   const page=await browser.newPage()
   let failure
   page.on('pageerror',err=>failure=err)
   await page.evaluate(id=>window.choice=id,id)
   await page.addScriptTag({content:code.outputFiles[0].text})
   if(id==='atlas')await page.evaluate(()=>window.atlasRender)
   const jpeg=await page.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',window.choice==='formula'?.947:.89))
   if(failure)throw failure
   const file=id==='formula'?'garage':id
   writeFileSync('assets/'+file+'.jpg',Buffer.from(jpeg.split(',')[1],'base64'))
   console.log('Rendered',id)
   await page.close()
 }
}finally{await browser.close()}
