import {sample} from './course.js'

export function drivingView({player:p,inPit},cockpit,aspect){
 const f=sample(p.s,p.x),narrow=aspect<1.17
 // Move the driver's head with the chassis, keeping the wheel at the
 // same distance from the eye on both sides of a crest.
 let pos
 if(cockpit){
   const up=f.right.clone().cross(f.dir)
   pos=f.p.addScaledVector(up,1.098).addScaledVector(f.dir,.035)
 }else{
   pos=sample(p.s-(narrow?8.6:6.85),p.x*(inPit?1:.95)).p
   pos.y+=2.52
 }
 const aim=sample(p.s+(cockpit?13:7.8),p.x*(inPit?1:.91)).p
 aim.addScaledVector(f.right,p.side*.058)
 // Stabilize pitch against the horizon. Average the grade over a fixed
 // distance so crests roll into view smoothly even at low frame rates.
 const grade=(sample(p.s+21).p.y-sample(p.s-15).p.y)/36
 const pitch=(cockpit?-.095:-.143)+grade*(cockpit?.45:.32)
 aim.y=pos.y+Math.hypot(aim.x-pos.x,aim.z-pos.z)*pitch
 const fov=(cockpit?69:51)+(narrow?10:0)+p.v*.052
 return {pos,aim,fov}
}
