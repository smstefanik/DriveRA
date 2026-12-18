import {lotFrame,chaseDistance} from './free-drive.js'
import {driverEye} from './vehicles.js'
import {sample} from './course.js'

export function chassisHeading(p){
 return (p.heading??0)+(p.slip??0)
}

export function drivingView({player:p,spec,free},cockpit,aspect,high=false){
 high=high&&!cockpit
 if(free){
   const {p:origin,dir}=lotFrame(p,spec)
   // Keep chase views below the door tracks until the Passat clears
   // the opening. The nose-in Atlas is viewed from out on the apron.
   if(!cockpit&&p.map?.bays.some(b=>b.id===spec.id)){
     const {u,t}=p.map.local(p.x,p.z)
     if(u< -4.8&&u> -21&&Math.abs(t)<3.1){
       const atlas=spec.id==='atlas'
       const cameraU=atlas?u-8:Math.min(-5.2,u+7.5)
       const eye=p.map.world(cameraU,atlas?t*.55:t*.42)
       const pos=origin.clone().set(eye.x,p.map.floor+(atlas?2.28:2.08),eye.z)
       const target=p.map.world(u+(atlas?1:-2),t*.76)
       const aim=origin.clone().set(target.x,origin.y+.94,target.z)
       return {pos,aim,fov:(atlas?50:69)+(aspect<1?15:0)}
     }
   }
   const back=cockpit?0:chaseDistance(p,dir,high?10:aspect<1?9:7.5)
   const pos=origin.clone().addScaledVector(dir,-back)
   pos.y=origin.y+(cockpit?1.15:high?5.4:Math.min(2.56,spec.height+1.25))
   const aim=origin.addScaledVector(dir,12)
   aim.y=pos.y-(cockpit?1.15-6*dir.y:(high?5:1.65)+Math.max(0,6-back)*1.25)
   return {pos,aim,fov:(cockpit?69:55)+(aspect<1?12:0)}
 }
 const f=sample(p.s,p.x),narrow=aspect<1.17
 const street=!!spec?.year
 // Move the driver's head with the chassis, keeping the wheel at the
 // same distance from the eye on both sides of a crest.
 const heading=chassisHeading(p)
 const forward=f.dir.clone().multiplyScalar(Math.cos(heading)).addScaledVector(f.right,Math.sin(heading))
 const right=f.right.clone().multiplyScalar(Math.cos(heading)).addScaledVector(f.dir,-Math.sin(heading))
 let pos
 if(cockpit){
   const up=f.right.clone().cross(f.dir)
   const [x,y,z]=street?driverEye(spec):[0,1.098,-.035]
   pos=f.p.clone().addScaledVector(up,y).addScaledVector(forward,-z).addScaledVector(right,x)
 }else{
   const back=(high?(narrow?11:9.5):narrow?8.6:6.85)+(street?spec.height-.76:0)
   pos=f.p.clone().addScaledVector(forward,-back)
   pos.y+=high?5.6:street?spec.height+1.05:1.92
 }
 const aim=(cockpit?pos:f.p).clone().addScaledVector(forward,13)
 // Stabilize pitch against the horizon. Average the grade over a fixed
 // distance so crests roll into view smoothly even at low frame rates.
 const grade=(sample(p.s+21).p.y-sample(p.s-15).p.y)/36
 const pitch=(cockpit?-.095:high?-.29:street?-.163:-.113)+grade*Math.cos(heading)*(cockpit?.45:.32)
 aim.y=pos.y+Math.hypot(aim.x-pos.x,aim.z-pos.z)*pitch
 const fov=(cockpit?69:51)+(narrow?10:0)+p.v*.052
 return {pos,aim,fov}
}
