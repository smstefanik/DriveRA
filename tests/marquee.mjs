import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import assert from 'node:assert/strict'

const compiled=await build({stdin:{resolveDir:process.cwd(),contents:`
 import * as T from 'three'
 import {cinema} from './src/cinema.js'
 const scene=new T.Scene(),renderer=new T.WebGLRenderer({antialias:true})
 cinema(scene)
 renderer.setSize(1400,640)
 document.body.style.margin=0
 document.body.append(renderer.domElement)
 const camera=new T.PerspectiveCamera(41,1400/320,.1,5800)
 renderer.setScissorTest(true)
 for(const side of [-1,1]){
   const y=side<0?320:0
   renderer.setScissor(0,y,1400,320)
   renderer.setViewport(0,y,1400,320)
   camera.position.set(side*24,2.2,4.14)
   renderer.render(scene,camera)
 }
 const titles=[]
 scene.traverse(m=>{if(m.material?.map?.image?.width===400&&m.material.map.image.height===600)titles.push(m.material.map.name)})
 document.title=JSON.stringify(titles)
`},bundle:true,write:false})
const executablePath=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1400,height:640}})
 await page.addScriptTag({content:compiled.outputFiles[0].text})
 assert.equal(new Set(JSON.parse(await page.title())).size,14)
 await page.screenshot({path:'/tmp/south-shore-posters.png'})
}finally{await browser.close()}
