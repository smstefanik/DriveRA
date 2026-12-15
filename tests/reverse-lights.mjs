import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import {writeFileSync} from 'node:fs'

const code=await build({bundle:true,write:false,stdin:{resolveDir:process.cwd(),contents:`
 import * as T from 'three'
 import {roadCars} from './src/vehicles.js'
 import {streetCar} from './src/street.js'
 import {atlasReady} from './src/atlas/materials.js'
 import {prepareSkins} from './src/road/skins.js'
 window.check=async()=>{
   await Promise.all([atlasReady(),...roadCars.map(prepareSkins)])
   const w=400,h=204,renderer=new T.WebGLRenderer({antialias:true})
   renderer.setSize(w,h)
   const scene=new T.Scene(),camera=new T.PerspectiveCamera(23,w/h,.1,20)
   scene.add(new T.HemisphereLight(0xffffff,0x888888,1))
   scene.background=new T.Color(0x303841)
   const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
   canvas.width=3*w;canvas.height=h*roadCars.length
   for(const [i,spec] of roadCars.entries()){
     const car=streetCar(spec)
     scene.add(car.root)
     const y=spec.height*.47
     camera.position.set(0,y,spec.length/2+3.15)
     camera.lookAt(0,y,0)
     function render(column,braking,reverse){
       car.brake(braking,reverse)
       renderer.render(scene,camera)
       c.drawImage(renderer.domElement,w*column,h*i)
       return c.getImageData(w*column,h*i,w,h).data
     }
     const off=render(0,false,false),on=render(1,false,true),both=render(2,true,true)
     const reset=render(0,false,false)
     let left=0,right=0,red=0
     for(let k=0;k<off.length;k+=4){
       if(on[k+1]>off[k+1]+50&&on[k]>off[k]+50&&on[k+2]>off[k+2]+50){
         if((k/4)%w<w/2)left++
         else right++
         if(both[k+1]<on[k+1]-5)throw Error(spec.id+' reverse lamp went dark under braking')
       }
       if(both[k]>on[k]+40)red++
       if(reset[k+1]!==off[k+1])throw Error(spec.id+' reverse lamp did not turn off')
     }
     if(Math.min(left,right,red)<10)throw Error(spec.id+' insufficient light change '+[left,right,red])
     scene.remove(car.root)
   }
   return canvas.toDataURL('image/jpeg',.95).split(',')[1]
 }
`}})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 await page.addScriptTag({content:code.outputFiles[0].text})
 const jpeg=await page.evaluate(()=>window.check())
 writeFileSync('/tmp/ra-reverse-lights.jpg',Buffer.from(jpeg,'base64'))
 console.log('Both white lamps, simultaneous braking and return to off passed on all road cars')
}finally{await browser.close()}
