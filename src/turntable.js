import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {buildCar} from './car.js'
import {streetCar} from './street.js'
import {paint} from './graphics.js'
import {atlasReady} from './atlas/materials.js'
import {prepareSkins} from './road/skins.js'

function studio(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.1,50)
 const generator=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
 scene.environment=generator.fromScene(room).texture
 scene.environmentIntensity=.65
 generator.dispose()
 room.dispose()
 for(const [x,z,power,color] of [[-3,-4,75,0xeaf4ff],[3,1,60,0xffeedc],[-1,4,55,0xb3dfff]]){
   const light=new T.PointLight(color,power)
   light.position.set(x,3.5,z)
   scene.add(light)
 }
 const platform=new T.Group()
 scene.add(platform)
 const shade=paint(256,256,c=>{
   const g=c.createRadialGradient(128,128,0,128,128,128)
   g.addColorStop(0,'#000')
   g.addColorStop(.6,'#000e')
   g.addColorStop(1,'#0000')
   c.fillStyle=g
   c.fillRect(0,0,256,256)
 })
 const shadow=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2
 platform.add(shadow)
 for(const [radius,width,color,arc,start] of [[3,.012,0x9099a6,Math.PI*2,0],[3.08,.025,0xff820f,1.1,.22],[3.08,.025,0xff820f,1.1,Math.PI+.22]]){
   const ring=new T.Mesh(new T.RingGeometry(radius,radius+width,180,1,start,arc),new T.MeshBasicMaterial({color,toneMapped:false}))
   ring.rotation.x=-Math.PI/2
   scene.add(ring)
 }
 return {renderer,scene,camera,platform,shadow}
}

export function turntable(){
 const stage=document.getElementById('stage'),canvas=document.getElementById('turntable')
 const spin=document.getElementById('spin')
 let active=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const models=new Map()
 let view,car,requested,last=0,dirty=true
 let pointer=null,previousX,turned=false,resumeAt=0
 function toggle(on){
   active=on
   resumeAt=0
   last=performance.now()
   spin.title=active?'Pause rotation':'Start rotation'
   spin.setAttribute('aria-label',spin.title)
   spin.innerHTML='<svg viewBox="0 0 24 24">'+(active?'<use href="#pause"/>':'<path fill="currentColor" d="M6 4v16l14-8z"/>')+'</svg>360°'
 }
 toggle(active)
 spin.onclick=()=>toggle(!active)
 canvas.title='Drag left or right to rotate'
 canvas.onpointerdown=e=>{
   if(pointer!==null||e.button!==0)return
   canvas.setPointerCapture(e.pointerId)
   pointer=e.pointerId
   previousX=e.clientX
 }
 canvas.onpointermove=e=>{
   if(e.pointerId!==pointer)return
   view.platform.rotation.y+=(e.clientX-previousX)*2*Math.PI/canvas.clientWidth
   previousX=e.clientX
   turned=true
 }
 // Capture ends on release or cancellation, even outside the preview.
 canvas.onlostpointercapture=e=>{
   if(e.pointerId!==pointer)return
   pointer=null
   resumeAt=performance.now()+2000
 }
 new ResizeObserver(()=>dirty=true).observe(canvas)
 async function select(spec){
   requested=spec
   document.getElementById('modelName').textContent=spec.name
   stage.hidden=true
   try{
     await (spec.id==='atlas'?atlasReady():prepareSkins(spec))
     if(requested!==spec)return
     view??=studio(canvas)
     const {platform,shadow}=view
     if(car)platform.remove(car)
     if(!models.has(spec))models.set(spec,(spec.year?streetCar(spec):buildCar(spec,true)).root)
     car=models.get(spec)
     platform.add(car)
     shadow.scale.set(spec.width*1.65,spec.length*1.28,1)
     platform.rotation.y=.84
     resumeAt=0
     dirty=true
     stage.hidden=false
   }catch(error){console.warn('Using garage photo',error)}
 }
 function draw(now){
   const spinning=active&&pointer===null&&now>=resumeAt
   if(stage.hidden||(!spinning&&!dirty&&!turned))return
   const {renderer,camera,platform,scene}=view
   if(dirty){
     const w=canvas.clientWidth,h=canvas.clientHeight
     if(!w||!h)return
     renderer.setSize(w,h,false)
     camera.aspect=w/h
     const distance=Math.max(8.4,13/camera.aspect)
     camera.position.set(0,.57+distance*.235,-distance)
     camera.lookAt(0,.57,0)
     camera.setViewOffset(w,h,0,h*.09,w,h)
     dirty=false
   }
   if(spinning)platform.rotation.y+=Math.max(0,Math.min(now-Math.max(last,resumeAt),250))*Math.PI*2/18000
   turned=false
   last=now
   renderer.render(scene,camera)
 }
 return {select,draw}
}
