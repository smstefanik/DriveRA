import * as T from 'three'
import {paint,oval,box,bake,object,random} from '../graphics.js'
import {finish,grain,group,line,emblem,chrome,round,seal,alloy,disc,ring,sides,black,sheet} from '../passat/parts.js'

export const cladding=finish('Textured graphite',0x454951,.62,.09)
export const tempoVinyl=grain('Burgundy vinyl',0x74212c,.62)
export const crownVinyl=finish('Light gray vinyl',0xaba8a2,.64)
export const blue=finish('Slate blue',0x30465a,.65)
export const wood=finish('Walnut',0xffffff,.32,.07,{clearcoat:.75,map:paint(512,128,c=>{
 const rnd=random(66)
 c.fillStyle='#733d22';c.fillRect(0,0,512,128)
 for(let i=0;i<500;i++){
   const y=rnd()*148-10
   c.beginPath();c.moveTo(0,y)
   c.bezierCurveTo(143,y-9,328,y+17,512,y-2)
   c.strokeStyle=i%3?'#32160533':'#f4994d42';c.stroke()
 }
})})
export function badge(parent,id,x,y,z,r,front=false){
 const angle=front?Math.PI:0
 if(id==='atlas')return emblem(parent,x,y,z,r,angle)
 const g=group(parent,'Emblem')
 g.position.set(x,y,z);g.rotation.y=angle;g.scale.setScalar(r)
 if(id==='prizm'){
   const map=paint(320,132,c=>{
     c.fillStyle='#e2e5ed';c.font='italic bold 128px Arial';c.textAlign='center'
     c.fillText('Ge',107,111,182)
     c.strokeStyle=c.fillStyle;c.lineWidth=8
     c.beginPath();c.arc(246,71,45,0,Math.PI*2);c.stroke()
     c.lineWidth=4
     c.beginPath();c.ellipse(246,71,20,45,0,0,Math.PI*2);c.stroke()
     c.fillRect(203,68,86,6);c.fillRect(208,49,76,4);c.fillRect(208,90,76,4)
   })
   object(g,new T.PlaneGeometry(2,.825),new T.MeshBasicMaterial({map,transparent:true}),0,0,.1)
 }else if(id==='camry'){
   oval(g,seal,0,0,0,1,.666,.093)
   for(const [rx,ry,cy] of [[.944,.61,0],[.32,.56,-.018],[.804,.293,.238]]){
     ring(g,chrome,0,cy,.097,1,.081).scale.set(rx,ry,1)
   }
 }else if(id==='crown'||id==='tempo'){
   oval(g,chrome,0,0,0,1,.441,.132)
   oval(g,0x072557,0,0,.049,.919,.373,.11)
   const map=paint(256,108,c=>{
     c.font='italic bold 83px Georgia';c.textAlign='center';c.fillStyle='white';c.fillText('Ford',128,83,203)
   })
   object(g,new T.PlaneGeometry(1.66,.68),new T.MeshBasicMaterial({map,transparent:true}),0,0,.17)
 }else{
   round(g,chrome,0,0,0,2,1.645,.19,.09)
   round(g,seal,0,0,.084,1.78,1.45,.094,.045)
   for(const s of sides)line(g,chrome,[[s*.607,.736,.143],[s*.48,.54,.143],[s*.332,-.016,.143],[s*.443,-.695,.143]],.129)
   box(g,chrome,0,0,.137,.713,.258,.229)
 }
 return g
}
const tire=finish('Touring tire',0x17171a,.83)
const steel=finish('Turned steel',0x84868b,.39,.69)
export function roadWheel(root,s,z,spec){
 const {id,radius:r,width}=spec,classic=id==='crown',atlas=id==='atlas'
 const wheel=group(root,(s<0?'Left':'Right')+(z<0?' front':' rear'))
 const prizm=id==='prizm',vented=prizm||id==='tempo',camry=id==='camry'
 const half=atlas?.123:vented?.091:camry?.098:.106,x=width/2-half-.018,lip=atlas?.241:prizm?.17:vented?.178:classic||camry?.191:.203
 wheel.position.set(s*x,r,z)
 const face=group(wheel,'Rim and tire')
 face.rotation.y=s*Math.PI/2
 const profile=[[lip,-half],[r*.84,-half],[r*.973,-half*.86],[r,-half*.7]]
 for(const t of [-.5,-.18,.18,.5])profile.push([r,t*half-.004],[r-.007,t*half-.002],[r-.007,t*half+.002],[r,t*half+.004])
 profile.push([r,half*.7],[r*.98,half*.863],[r*.921,half],[r*.81,half+.005],[lip,half],[lip,-half])
 object(face,new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a,b)),64),tire).rotation.x=Math.PI/2
 for(const ratio of [.76,.79,.879])ring(face,seal,0,0,half+.004,r*ratio,.0016)
 disc(face,seal,0,0,0,lip,.064)
 disc(face,steel,0,0,.041,lip*.753,.014)
 for(const radius of [.53,.64,.72])ring(face,black,0,0,.049,lip*radius,.0011)
 ring(face,alloy,0,0,half-.012,lip-.01,.014)
 ring(face,chrome,0,0,half+.001,lip,.004)
 const count=classic?30:prizm?16:vented?12:camry?8:atlas?5:id==='odyssey'?7:5
 if(vented){
   disc(face,alloy,0,0,half-.009,lip-.014,.013)
   ring(face,chrome,0,0,half,.089,.004)
 }
 disc(face,classic?chrome:alloy,0,0,half-.019,classic?.106:.072,.029)
 for(let i=0;i<count;i++){
   const a=i*Math.PI*2/count
   const p=(rad,t,h)=>[rad*Math.sin(a)+t*Math.cos(a),rad*Math.cos(a)-t*Math.sin(a),h]
   if(vented){
     const [x,y]=p(prizm?.128:.145,0,0)
     oval(face,black,x,y,half-.002,prizm?.019:.025,prizm?.026:.009,.006).rotation.z=-a
     if(i%(count/4)===0){
       const [u,v]=p(.054,0,0)
       disc(face,steel,u,v,half,.009,.009)
     }
   }else if(classic){
     for(const t of sides)line(face,chrome,[p(.065,0,half),p(.129,t*.024,half-.021),p(.179,t*.039,half-.006)],.003,4)
   }else{
     for(const k of atlas?sides:[0]){
       const spoke=atlas?[[.056,.019],[.095,.018],[.138,.013],[.191,.015],[lip-.011,.022]]:
         [[.058,.021],[.102,.03],[lip*.84,.023],[lip-.009,.028]]
       sheet(face,alloy,spoke.map(([rad,w])=>{
         const mid=k*(rad-.043)*.31,h=half+.014*Math.sin(Math.PI*rad/lip)
         return [p(rad,mid-w,h-.036),p(rad,mid-w,h-.005),p(rad,mid-w*.75,h),p(rad,mid+w*.75,h),p(rad,mid+w,h-.005),p(rad,mid+w,h-.036)]
       }))
     }
     if(atlas){
       sheet(face,steel,[[.066,.008],[.148,.013],[.218,.018]].map(([rad,w])=>
         [p(rad,-w,half-.013),p(rad,w,half-.013)]))
     }
     const [x,y]=p(.052,0,0)
     disc(face,seal,x,y,half,.01,.006);disc(face,steel,x,y,half+.005,.006,.005)
   }
 }
 if(camry)for(let j=0;j<5;j++){
   const angle=j*2*Math.PI/5
   disc(face,steel,.052*Math.sin(angle),.052*Math.cos(angle),half,.008,.011)
 }
 if(classic)ring(face,chrome,0,0,half+.002,.097,.008)
 bake(face)
 bake(badge(face,id,0,0,half+.007,classic?.061:.032))
 round(root,steel,s*(x+.056),r,z+.127,.035,.117,.055,.012)
 return wheel
}
