import * as T from 'three'
import {world} from './world.js'
import {gear,revs} from './racing.js'
import {buildCar,cockpitWheel} from './car.js'
import {place} from './graphics.js'
import {sample,clamp,length,wrap} from './course.js'
export function createScene(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(63,1,.045,940)
 const sky=world(scene)
 const cars=[0xff7700,0xde1824,0x1c479f,0x00a98f,0xededf3,0x6f36c9,0x168ad1,0xd42439].map((c,i)=>buildCar(c,!i))
 for(let car of cars)scene.add(car.root)
 const player=cars[0],wheel=cockpitWheel()
 player.root.add(wheel.group)
 // Hide sections well beyond the fog to save draw calls on long straights.
 const sections=scene.children.filter(child=>child.isGroup||child.isMesh&&!child.isInstancedMesh&&child!==sky).filter(child=>!cars.some(c=>c.root===child)).map(child=>{
   const center=child.position.clone()
   if(child.isMesh){
     child.geometry.computeBoundingSphere()
     center.copy(child.geometry.boundingSphere.center)
   }
   return {child,center}
 })
 let w,h
 return (session,cockpit,dt)=>{
   if(w!==innerWidth||h!==innerHeight){
     w=innerWidth;h=innerHeight
     renderer.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((matchMedia("(pointer:coarse)").matches?1050000:2100000)/w/h)))
     renderer.setSize(w,h,false);camera.aspect=w/h
   }
   const p=session.player
   cars.forEach(({root,wheels},i)=>{
     const d=i?session.bots[i-1]:p
     root.visible=!!d&&Math.abs(wrap(d.s-p.s+length/2)-length/2)<450
     if(!root.visible)return
     const frame=sample(d.s,d.x)
     place(root,frame)
     if(i||!cockpit)root.rotateY(-clamp(d.side/(d.v+10),-.16,.16))
     root.rotateZ(-clamp(frame.k*d.v*d.v*.00062,-.055,.055))
     for(const t of wheels){
       t.rotation.order='YXZ'
       t.rotation.x-=dt*d.v/.37
       if(t.position.z<0)t.rotation.y=-d.steer*.2-frame.k*2.8
     }
   })
   wheel.group.visible=cockpit
   if(cockpit)wheel.update(gear(p.v),Math.round(p.v*2.23694),revs(p.v),p.steer)
   player.hide.forEach(m=>m.visible=!cockpit)
   const f=sample(p.s,p.x),narrow=camera.aspect<1.17
   const back=narrow?8.6:6.85
   const pos=cockpit?f.p.clone().addScaledVector(f.dir,.035):sample(p.s-back,p.x*.95).p
   pos.y+=cockpit?1.098:2.81
   camera.position.copy(pos)
   for(const section of sections)section.child.visible=section.center.distanceToSquared(pos)<660**2
   const aim=sample(p.s+(cockpit?13:7.8),p.x*.91).p
   aim.y+=cockpit?.29:.81
   aim.addScaledVector(f.right,p.side*.058)
   camera.lookAt(aim)
   camera.fov=(cockpit?74:56)+(narrow?10:0)+p.v*.066
   camera.updateProjectionMatrix()
   sky.position.copy(pos)
   renderer.render(scene,camera)
 }
}
