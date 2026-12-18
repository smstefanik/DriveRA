import {suburb} from './suburb.js'
import {racingLine} from './racing-line.js'
import {lens} from './lens.js'
import {suspension,spray} from './driving-effects.js'
import {visuals} from './visuals.js'
import {daylightEffects,reflections,shadowCaster} from './lighting.js'
import {tireTrails} from './trails.js'
import {cinema} from './cinema.js'
import {lotFrame} from './free-drive.js'
import {gridColors as colors,roadRival,formula,redBull} from './vehicles.js'
import {streetCar} from './street.js'
import {pitCrew} from './crew.js'
import {smooth} from './terrain.js'
import * as T from 'three'
import {drivingView,chassisHeading} from './camera.js'
import {world} from './world.js'
import {gear,revs,rearLight} from './racing.js'
import {buildCar,cockpitWheel} from './car.js'
import {place} from './graphics.js'
import {sample,clamp,length,wrap} from './course.js'
export function createScene(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 let track,lot,brook
 return (session,cockpit,dt,high)=>{
   renderer.toneMapping=session.free?T.NoToneMapping:T.NeutralToneMapping
   renderer.toneMappingExposure=1.05
   if(session.free)renderer.shadowMap.enabled=false
   const map=session.player?.map??session.map
   const draw=map?(brook??=buildScene(renderer,true,map)):session.free?(lot??=buildScene(renderer,true)):(track??=buildScene(renderer,false))
   draw(session,cockpit,dt,high)
 }
}
function buildScene(renderer,free,map){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(63,1,.08,5800)
 const sky=map?suburb(scene,map):free?cinema(scene):world(scene)
 const players=new Map(),fields=new Map()
 let cars=[],player,wheel,crew,active
 function selectCar(spec){
   if(active===spec)return
   for(const car of cars)car.root.visible=false
   if(crew)crew({flight:true})
   active=spec
   const street=!!spec.year
   if(!free){
     const board=scene.userData.pitBoard
     const ctx=board.image.getContext('2d'),rb=spec===redBull
     const {width,height}=board.image
     ctx.fillStyle=rb?'#1032a0':'#ff7800';ctx.fillRect(0,0,width,height)
     ctx.fillStyle=rb?'white':'#151515'
     ctx.fillText(street?'DRIVERA   /   PIT':spec.number+'   /   '+spec.driver.split(' ')[1].toUpperCase(),width/2,height*.54,width*.92)
     board.needsUpdate=true
   }
   if(!players.has(spec)){
     const car=street?streetCar(spec):buildCar(spec,true)
     const dash=street?car.dash:cockpitWheel(spec)
     if(!street)car.root.add(dash.group)
     scene.add(car.root)
     players.set(spec,{car,dash,team:!free&&pitCrew(scene,car,spec)})
   }
   const entry=players.get(spec)
   player=entry.car;wheel=entry.dash;crew=entry.team
   if(free){cars=[player];return}
   if(street){
     const rivals=colors.map((color,i)=>{
       const model=roadRival(i,spec)
       if(!fields.has(model)){
         const rival=streetCar({...model,color:model.id==='prizm'?model.color:color},false)
         scene.add(rival.root)
         fields.set(model,rival)
       }
       return fields.get(model)
     })
     cars=[player,...rivals]
     return
   }
   if(!fields.has(colors)){
     const rivals=colors.slice(1).map(color=>buildCar({color}))
     rivals.forEach(car=>scene.add(car.root))
     fields.set(colors,rivals)
   }
   // Keep the other numbered car on the grid when the player switches teams.
   const opponent=spec===formula?redBull:formula
   if(!fields.has(opponent)){
     const rival=buildCar(opponent,true)
     scene.add(rival.root);fields.set(opponent,rival)
   }
   cars=[player,fields.get(opponent),...fields.get(colors)]
 }
 // Hide sections well beyond the fog to save draw calls on long straights.
 const sections=free?[]:scene.children.filter(child=>child.isGroup||child.isMesh&&!child.isInstancedMesh&&child!==sky).filter(child=>!child.userData.ground).map(child=>{
   const center=child.position.clone()
   if(child.isMesh){
     if(!child.geometry.boundingSphere)child.geometry.computeBoundingSphere()
     center.copy(child.geometry.boundingSphere.center)
   }
   return {child,center}
 })
 // Dynamic tracks span the circuit and must stay outside static section culling.
 const trails=tireTrails(scene)
 const sparks=new T.Group()
 scene.add(sparks)
 for(let i=0;i<24;i++){
   const spark=new T.Mesh(new T.BoxGeometry(.033,.033,.19),new T.MeshBasicMaterial({color:i%3?0xffc14e:0xfffadb}))
   sparks.add(spark)
 }
 const passLighting=reflections(renderer,scene,free)
 const finish=free?null:lens(renderer,scene,camera)
 const particles=free?null:spray(scene)
 const daylight=free?null:daylightEffects(renderer,scene,sky)
 let mirror,mirrorTime=-1
 function rearView(){
   if(!mirror){
     const rt=new T.WebGLRenderTarget(384,104)
     rt.texture.repeat.x=-1;rt.texture.offset.x=1

     mirror={rt,cam:new T.PerspectiveCamera(19,384/104,.22,5800)}
   }
   if(!wheel.mirrorBound){
     const screens=wheel.screen?[wheel.screen]:player.screens
     for(const screen of screens){
       screen.material=new T.MeshBasicMaterial({map:mirror.rt.texture})
       if(screens.length===2){
         const uv=screen.geometry.attributes.uv
         for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*.61+(screen.position.x>0?.39:0))
         uv.needsUpdate=true
       }
     }
     wheel.mirrorBound=true
   }
   const now=performance.now()
   if(now-mirrorTime<67&&mirrorTime>=0)return
   mirrorTime=now
   const {rt,cam}=mirror
   cam.aspect=wheel.screen?384/104:5.55;cam.updateProjectionMatrix()
   cam.position.copy(player.root.localToWorld(new T.Vector3(0,wheel.screen?wheel.eye.y+.06:.91,.1)))
   cam.lookAt(player.root.localToWorld(new T.Vector3(0,.77,11)))
   player.root.visible=false
   renderer.setRenderTarget(rt);renderer.render(scene,cam);renderer.setRenderTarget(null)
   player.root.visible=true
 }
 const guide=!free&&racingLine(scene)
 let w,h,quality,scale=1,seconds=0,frames=0,adaptive

 return (session,cockpit,dt,high)=>{
   if(guide)guide(session)
   let resize=w!==innerWidth||h!==innerHeight||quality!==visuals.quality||adaptive!==visuals.mobile
   if(resize){
     adaptive=visuals.mobile
     scale=1;seconds=frames=0
   }else if(adaptive&&dt>0){
     seconds+=dt;frames++
     if(seconds>=1.5){
       const fps=frames/seconds
       const next=clamp(scale+(fps<52?-.12:fps>58?.04:0),.55,1)
       resize=next!==scale
       scale=next;seconds=frames=0
     }
   }
   if(resize){
     quality=visuals.quality
     w=innerWidth;h=innerHeight
     const pixels=[680000,1050000,2100000,4200000][quality]
     renderer.setPixelRatio(Math.min(devicePixelRatio,quality===3?2:1.55,Math.sqrt(pixels/w/h))*scale)
     renderer.setSize(w,h,false);camera.aspect=w/h
   }
   const flying=!!session.flight
   trails(session,dt)
   if(flying){
     if(map){
       const altitude=session.altitude
       scene.fog.density=Math.min(.004,.26/altitude)
       scene.userData.updateMailboxes(session)
       scene.userData.updateGarage(session)
     }else scene.userData.updateMarkers(session,camera)
     if(crew)crew(session)
     sparks.visible=false
     for(const car of cars)car.root.visible=false
     camera.position.copy(session.position)
     camera.rotation.set(session.pitch,session.yaw,0,'YXZ')
     camera.fov=Math.max(62,session.overview?2*Math.atan(.78/camera.aspect)*180/Math.PI:62);camera.near=.36
     camera.updateProjectionMatrix()
     particles?.(session,null,dt)
     daylight?.(camera,dt,true)
     for(const section of sections)section.child.visible=true
     sky.position.copy(camera.position)
     renderer.render(scene,camera)
     return
   }
   if(map){
     scene.fog.density=.004
     scene.userData.updateMailboxes(session)
     scene.userData.updateGarage(session)
   }
   if(free&&!map){
     scene.userData.updateDoors(session)
     scene.userData.updateLights(session)
     scene.userData.updatePosts(session)
   }
   selectCar(session.spec)

   camera.near=cockpit?.08:.22
   const p=session.player
   const seat=cockpit&&!session.service&&!p.crash&&!session.donutCenter
   let bump=0
   cars.forEach(({root,wheels,brake},i)=>{
     const d=i?session.bots[i-1]:p
     root.visible=free||!!d&&Math.abs(wrap(d.s-p.s+length/2)-length/2)<450
     if(!root.visible)return
     if(!free&&!root.userData.casters){
       root.traverse(shadowCaster)
       root.userData.casters=true
     }
     const frame=free?lotFrame(d,session.spec):sample(d.s,d.x)
     place(root,frame)
     brake(rearLight(session,d),d.reverse&&d.v>0)
     if(i)root.rotateY(-clamp(d.side/(d.v+10),-.16,.16))
     else if(!free)root.rotateY(-chassisHeading(d))
     if(d.crash)root.rotateY(d.impactSide*Math.PI*2*smooth(d.crash/1.35))
     const roll=-clamp(frame.k*d.v*d.v*.00062,-.055,.055)
     root.rotateZ(roll)
     if(!free){
       const bounce=suspension(cars[i],d,session.spec,dt,!i,roll)
       if(!i)bump=bounce
     }
     for(const t of wheels){
       t.rotation.order='YXZ'
       const spin=t.position.z>0&&d.burnout?24*d.burnout:0
       t.rotation.x-=dt*((d.reverse?-1:1)*d.v+spin)/(t.userData.radius||t.position.y)
       if(t.position.z<0)t.rotation.y=i?-frame.k*2.8:-d.steer*Math.min(.42,65*session.spec.base/Math.max(1,d.v*d.v))
     }
   })
   if(crew)crew(session)
   sparks.visible=p.cooldown>1.02
   if(sparks.visible){
     place(sparks,sample(p.s,p.x))
     const t=1.6-p.cooldown
     sparks.children.forEach((m,j)=>{
       m.position.set(p.impactSide*(.95-t*(j%7)),.23+t*(1+j%5)-5*t*t,t*(4+j*.47)+Math.sin(j))
       m.rotation.x=.14*(j%5)-t
       m.scale.setScalar(1-t/.59)
     })
   }
   wheel.group.visible=seat
   if(cockpit||wheel.screen){
     const speed=wheel.screen?p.v*formula.top/session.spec.top:p.v
     wheel.update(p.reverse?"R":gear(speed),Math.round(p.v*2.23694),Math.max(revs(speed),session.startRevs||0),p.steer,seat?camera.aspect:2)
   }
   player.hide.forEach(m=>m.visible=!seat)
   let {pos,aim,fov}=drivingView(session,seat,camera.aspect,high)
   if(seat){
     // Keep the eye attached to the rolling chassis while the horizon stays level.
     const delta=player.root.localToWorld(wheel.eye.clone()).sub(pos)
     pos.add(delta);aim.add(delta)
   }
   if(session.donutCenter){
     // Keep the camera steady while the car rotates beneath it.
     const f=sample(session.donutCenter,0)
     pos=f.p.clone().addScaledVector(f.dir,10).addScaledVector(f.right,-4)
     pos.y+=6.5
     aim=f.p.clone().lerp(sample(p.s,p.x).p,.3)
     aim.y+=.45
     fov=Math.max(48,2*Math.atan(.48/camera.aspect)*180/Math.PI)
   }else if(session.service){
     const f=sample(p.s,p.x)
     pos=f.p.clone().addScaledVector(f.right,-6.55).addScaledVector(f.dir,-3.85)
     pos.y+=3.75
     aim=f.p;aim.y+=.65
     fov=Math.max(49,2*Math.atan(.56/camera.aspect)*180/Math.PI)
   }else if(p.cooldown>1.2){
     pos.y+=.12*(p.cooldown-1.2)*Math.sin(p.cooldown*78)
   }
   if(!seat&&!session.service)pos.y+=bump*.45
   camera.position.copy(pos)
   if(!free)scene.userData.updateMarkers(session,camera)
   for(const section of sections)section.child.visible=section.center.distanceToSquared(pos)<660**2
   camera.lookAt(aim)
   camera.fov=fov
   camera.updateProjectionMatrix()
   sky.position.copy(pos)
   if(!free)daylight(camera,dt,false)
   if(!session.spec.year||wheel.screen)passLighting(player.root)
   if(seat&&(wheel.screen||player.screens))rearView()
   if(!free){
     particles(session,player.root,dt)
     renderer.shadowMap.needsUpdate=renderer.shadowMap.enabled
   }
   if(free)renderer.render(scene,camera)
   else finish(dt,p,seat)
 }
}
