// Export DriveRA's full-detail car without the game-only ground shadow.
// Run in Chromium for CanvasTexture support. Round-trip before writing.
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {writeFileSync} from 'node:fs'
const code=await build({stdin:{resolveDir:process.cwd(),contents:`
 import {passat} from './src/passat/body.js'
 import {vehicles} from './src/vehicles.js'
 import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
 import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
 import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
 import {Box3,Vector3} from 'three'
 window.exportCar=async()=>{
   const {root}=passat(vehicles.find(v=>v.id==='passat'))
   root.remove(root.getObjectByName('Ground shadow'))
   root.traverse(node=>{
     if(node.material?.map?.name==='Wisconsin Road America HURYDW'){
       window.plate=node.material.map.image.toDataURL('image/png').split(',')[1]
     }
     if(node.isMesh&&!node.geometry.index)node.geometry=mergeVertices(node.geometry,.00001)
   })
   const buffer=await new GLTFExporter().parseAsync(root,{binary:true})
   const {scene}=await new GLTFLoader().parseAsync(buffer,'')
   const size=new Box3().setFromObject(scene,true).getSize(new Vector3())
   if(Math.abs(size.z-4.87)>.12||Math.abs(size.y-1.49)>.04||size.x<2)throw Error('Unexpected body bounds '+size.toArray())
   for(const part of ['Steering wheel','Speedometer','Left front','Right rear','Cockpit']){
     if(!scene.getObjectByName(part.replaceAll(' ','_')))throw Error('Missing '+part)
   }
   const bytes=new Uint8Array(buffer)
   let data=''
   for(let i=0;i<bytes.length;i+=32768)data+=String.fromCharCode(...bytes.subarray(i,i+32768))
   return btoa(data)
 }
`},bundle:true,write:false})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
try{
 const page=await browser.newPage()
 await page.addScriptTag({content:code.outputFiles[0].text})
 const glb=Buffer.from(await page.evaluate(()=>window.exportCar()),'base64')
 writeFileSync('assets/passat.glb',glb)
 writeFileSync('assets/passat-plate.png',Buffer.from(await page.evaluate(()=>window.plate),'base64'))
 console.log('Verified Passat GLB',glb.length,'bytes')
}finally{await browser.close()}
