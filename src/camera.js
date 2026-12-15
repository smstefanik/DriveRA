import {lotFrame,chaseDistance} from './free-drive.js'
import {driverEye} from './vehicles.js'
import {sample} from './course.js'

export function chassisHeading(p){
 return (p.heading??0)+(p.slip??0)
}

export function drivingView({player:p,inPit,spec,free},cockpit,aspect){
 if(free){
   const {p:origin,dir}=lotFrame(p,spec)
   const back=cockpit?0:chaseDistance(p,dir,aspect<1?9:7.5)
   const pos=origin.clone().addScaledVector(dir,-back)
   pos.y=origin.y+(cockpit?1.15:Math.min(3.16,spec.height+1.85))
   const aim=origin.addScaledVector(dir,12)
   aim.y=pos.y-(cockpit?1.15-6*dir.y:2.25+Math.max(0,6-back)*1.25)
   return {pos,aim,fov:(cockpit?69:55)+(aspect<1?12:0)}
 }
 const f=sample(p.s,p.x),narrow=aspect<1.17
 const street=!!spec?.year
 // Move the driver's head with the chassis, keeping the wheel at the
 // same distance from the eye on both sides of a crest.
 const heading=inPit?0:chassisHeading(p)
 const forward=f.dir.clone().multiplyScalar(Math.cos(heading)).addScaledVector(f.right,Math.sin(heading))
 const right=f.right.clone().multiplyScalar(Math.cos(heading)).addScaledVector(f.dir,-Math.sin(heading))
 let pos
 if(cockpit){
   const up=f.right.clone().cross(f.dir)
   const [x,y,z]=street?driverEye(spec):[0,1.098,-.035]
   pos=f.p.clone().addScaledVector(up,y).addScaledVector(forward,-z).addScaledVector(right,x)
 }else{
   const back=(narrow?8.6:6.85)+(street?spec.height-.76:0)
   pos=inPit?sample(p.s-back,p.x).p:f.p.clone().addScaledVector(forward,-back)
   pos.y+=street?spec.height+1.65:2.52
 }
 const aim=inPit?sample(p.s+(cockpit?13:7.8),p.x).p:(cockpit?pos:f.p).clone().addScaledVector(forward,13)
 if(inPit)aim.addScaledVector(f.right,p.side*.058+(street&&cockpit?driverEye(spec)[0]:0))
 // Stabilize pitch against the horizon. Average the grade over a fixed
 // distance so crests roll into view smoothly even at low frame rates.
 const grade=(sample(p.s+21).p.y-sample(p.s-15).p.y)/36
 const pitch=(cockpit?-.095:street?-.193:-.143)+grade*Math.cos(heading)*(cockpit?.45:.32)
 aim.y=pos.y+Math.hypot(aim.x-pos.x,aim.z-pos.z)*pitch
 const fov=(cockpit?69:51)+(narrow?10:0)+p.v*.052
 return {pos,aim,fov}
}
