// Review the actual player meshes with identical lighting from both ends and inside.
import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import {mkdirSync,writeFileSync} from 'node:fs'
import {vehicles} from '../src/vehicles.js'
const code=await build({bundle:true,write:false,stdin:{resolveDir:process.cwd(),contents:`
 import * as T from 'three'
 import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
 import {prepareSkins} from './src/road/skins.js'
 import {streetCar} from './src/street.js'
 import {buildCar,cockpitWheel} from './src/car.js'
 const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
 const w=900,h=540
 renderer.setSize(w,h)
 renderer.toneMapping=T.NeutralToneMapping
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene()
 scene.environment=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment()).texture
 scene.environmentIntensity=.62
 scene.background=new T.Color(0xb4c1cb)
 const camera=new T.PerspectiveCamera(24,w/h,.04,120)
 const floor=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshStandardMaterial({color:0x90979c,roughness:.9}))
 floor.rotation.x=-Math.PI/2;floor.position.y=-.005;floor.receiveShadow=true
 const light=new T.DirectionalLight(0xfff3e2,2.04)
 light.castShadow=true;light.shadow.mapSize.set(2048,2048);light.shadow.normalBias=.014
 scene.add(floor,light)
 window.review=async specs=>{
   const canvas=document.createElement('canvas')
   canvas.width=w*3;canvas.height=h*specs.length
   const ctx=canvas.getContext('2d')
   for(const [i,spec] of specs.entries()){
     await prepareSkins(spec)
     const road=!!spec.year,car=road?streetCar(spec):buildCar(spec,true)
     const dash=road?car.dash:cockpitWheel(spec)
     if(!road)car.root.add(dash.group)
     scene.add(car.root)
     car.root.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=m.receiveShadow=true})
     for(let j=0;j<3;j++){
       const sign=j===0?-1:1,scale=spec.length/5
       light.position.set(-4,7,sign*5)
       camera.fov=24
       camera.position.set(-5.9*scale,road?2.33:2.7,sign*6.41*scale)
       camera.lookAt(0,spec.height*.48,0)
       if(j===2){
         for(const obj of car.hide)obj.visible=false
         const {x,y,z}=dash.eye
         camera.fov=road?76:66
         camera.position.set(road?x*.47:x,y,z+(road?.24:.09))
         camera.lookAt(road?0:x,y-.299,z-.66)
         dash.update(4,road?55:134,.65,0,w/h)
       }
       camera.updateProjectionMatrix()
       renderer.render(scene,camera)
       ctx.drawImage(renderer.domElement,w*j,h*i)
     }
     scene.remove(car.root)
     ctx.fillStyle='#16232e';ctx.font='bold 23px Arial'
     ctx.fillText((spec.year||'')+' '+spec.name,25,h*i+40)
   }
   return canvas.toDataURL('image/jpeg',.92).split(',')[1]
 }
`}})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader']})
try{
 mkdirSync('preview',{recursive:true})
 for(const [name,ids] of Object.entries({touring:['passat','odyssey','element'],classic:['camry','tempo','prizm','crown'],formula:['formula','redbull']})){
   if(process.argv.length>2&&!process.argv.slice(2).includes(name))continue
   const page=await browser.newPage()
   await page.addScriptTag({content:code.outputFiles[0].text})
   const data=await page.evaluate(specs=>window.review(specs),ids.map(id=>vehicles.find(v=>v.id===id)))
   writeFileSync('preview/fleet-'+name+'.jpg',Buffer.from(data,'base64'))
   await page.close()
 }
}finally{await browser.close()}
