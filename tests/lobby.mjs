import {chromium} from 'playwright-core'
import {build} from 'esbuild'
const compiled=await build({stdin:{resolveDir:process.cwd(),contents:`
 import {createScene} from './src/scene.js'
 import {FreeDrive} from './src/free-drive.js'
 import {vehicles} from './src/vehicles.js'
 const session=new FreeDrive(vehicles[2])
 const render=createScene(document.querySelector('canvas'))
 window.hitPost=steps=>{
   Object.assign(session.player,{x:-10,z:39,v:9,yaw:0})
   for(let i=0;i<steps;i++)session.update(.01,{steer:0})
 }
 window.view=(x,z,yaw,t,seat)=>{
   Object.assign(session.player,{x,z,yaw})
   session.doors[0].age=t
   session.doors[2].age=x===46?.24:null
   render(session,seat,0)
 }
`},bundle:true,write:false})
const executablePath=process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser=await chromium.launch({executablePath,headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:960,height:540}})
 await page.setContent('<style>body{margin:0}</style><canvas></canvas>')
 await page.addScriptTag({content:compiled.outputFiles[0].text})
 for(const [name,...args] of [
   ['night',0,41,0,null,false],['night-seat',0,41,0,null,true],['lot',-164,-9,0,2,false],
   ['break',1,1,0,.25,false],['lobby',0,-12,0,2,false],
   ['left',-22,-17,-Math.PI/2,2,false],['right',18,-17,Math.PI/2,2,true],
   ['staff',0,-17,0,2,true],['usher',8,-17,0,2,true],['exit',46,-17,Math.PI/2,2,false],['reset',0,6,0,null,false]
 ]){
   await page.evaluate(args=>window.view(...args),args)
   await page.screenshot({path:'/tmp/cinema-'+name+'.jpg',quality:92})
 }
 for(const [name,steps] of [['lit',0],['falling',74],['down',220]]){
   await page.evaluate(n=>{window.hitPost(n);window.view(-23,31,Math.PI/2,null,false)},steps)
   await page.screenshot({path:'/tmp/cinema-post-'+name+'.jpg',quality:92})
 }
}finally{await browser.close()}
