// Export DriveRA's full-detail car without the game-only ground shadow.
// Run in Chromium for CanvasTexture support. Round-trip before writing.
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {writeFileSync} from 'node:fs'
const code=await build({stdin:{resolveDir:process.cwd(),contents:`
 import {prepareSkins} from './src/road/skins.js'
 import {atlasReady} from './src/atlas/materials.js'
 import {streetCar} from './src/street.js'
 import {buildCar,cockpitWheel} from './src/car.js'
 import {vehicles} from './src/vehicles.js'
 import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
 import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
 import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
 import {Box3,Vector3} from 'three'
 window.exportCar=async id=>{
   if(id==='atlas')await atlasReady()
   const spec=vehicles.find(v=>v.id===id)
   await prepareSkins(spec)
   const car=spec.year?streetCar(spec):buildCar(spec,true)
   const {root}=car
   if(spec.year){
     if(!car.dash?.screen||car.wheels.length!==4)throw Error('Incomplete road car '+id)
     if(id!=='atlas'){
       let fascia
       root.traverse(node=>{if(node.material?.emissiveMap&&node.material.normalMap)fascia=node.material})
       if(!fascia?.map?.image.width||!fascia.roughnessMap)throw Error('Missing body maps for '+id)
       car.brake(false)
       const off=fascia.emissive.getHex()
       car.brake(true)
       if(fascia.emissive.getHex()===off)throw Error('Brake lamps did not change for '+id)
       car.brake(false)
     }
     const speed=root.getObjectByName('Speedometer')
     const read=()=>[speed.position.x,speed.rotation.z,speed.parent.rotation.z].join(',')
     const parked=read()
     car.dash.update(3,55,.51,.2,1.6)
     if(read()===parked)throw Error('Speedometer did not move for '+id)
     car.dash.update(1,0,0,0,1.6)
   }
   if(!spec.year){
     root.remove(root.getObjectByName('Brake glow'))
     root.add(cockpitWheel(spec).group)
   }
   const wheel=root.getObjectByName(spec.year?'Steering wheel':'Formula steering wheel')
   if(!wheel.children.some(n=>n.material?.alphaTest&&n.material.map?.image.width))throw Error('Missing steering texture for '+id)
   root.remove(root.getObjectByName('Ground shadow'))
   if(car.plate)window.plate=car.plate.image.toDataURL('image/png').split(',')[1]
   root.traverse(node=>{
     if(node.isMesh&&!node.geometry.index)node.geometry=mergeVertices(node.geometry,.00001)
   })
   const buffer=await new GLTFExporter().parseAsync(root,{binary:true})
   const {scene}=await new GLTFLoader().parseAsync(buffer,'')
   const size=new Box3().setFromObject(scene,true).getSize(new Vector3())
   if(Math.abs(size.z-spec.length)>.12||Math.abs(size.y-spec.height)>.04||size.x<2)throw Error('Unexpected body bounds '+size.toArray())
   const required=spec.year?['Steering wheel','Speedometer','Cockpit']:['Formula steering wheel','Halo post','Aero and chassis']
   for(const part of [...required,'Left front','Right rear']){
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
 const ids=process.argv.length>2?process.argv.slice(2):['passat']
 for(const id of ids){
   if(!['passat','formula','redbull','atlas','odyssey','element','crown','camry','tempo','prizm'].includes(id))throw Error('Unsupported vehicle '+id)
   const glb=Buffer.from(await page.evaluate(id=>window.exportCar(id),id),'base64')
   const file=id==='formula'?'mclaren':id
   writeFileSync('assets/'+file+'.glb',glb)
   if(['passat','crown','element','prizm','tempo'].includes(id))writeFileSync('assets/'+id+'-plate.png',Buffer.from(await page.evaluate(()=>window.plate),'base64'))
   console.log('Verified',file,glb.length,'bytes')
 }
}finally{await browser.close()}
