import {Vector3} from 'three'
import {clamp,sample,turns} from './course.js'
import {groundAt} from './terrain.js'

export class Flight {
 constructor(map=null){
   this.map=map
   this.free=!!map
   this.flight=true
   this.position=new Vector3()
   this.jump(map?'Crestview Circle':'pits')
 }
 jump(where){
   this.overview=where==='overview'
   if(this.map){
     if(this.overview){
       this.position.set(-120,825,-75)
       this.yaw=0;this.pitch=-1.565
     }else{
       const [x,z,height,tx,tz]=this.map.viewpoints[where]
       this.position.set(x,this.map.surface(x,z)+height,z)
       this.yaw=Math.atan2(x-tx,z-tz)
       this.pitch=Math.atan2(this.map.surface(tx,tz)-this.position.y,Math.hypot(tx-x,tz-z))
     }
   }else if(this.overview){
     this.position.set(0,1210,-543)
     this.yaw=0;this.pitch=-1.565
   }else{
     const pit=where==='pits'
     const s=pit?0:turns[Number(where)-1].s
     const frame=sample(s-(pit?144:90),pit?68:-29)
     this.position.copy(frame.p)
     this.position.y+=pit?75:54
     const look=sample(s+(pit?40:16)).p.sub(this.position)
     this.yaw=Math.atan2(-look.x,-look.z)
     this.pitch=Math.atan2(look.y,Math.hypot(look.x,look.z))
   }
 }
 look(dx,dy){
   this.yaw-=dx;this.pitch=clamp(this.pitch-dy,-1.565,1.55)
 }
 update(dt,held,stick,boost){
   const axis=(plus,minus)=>Number(held.has(plus))-Number(held.has(minus))
   this.look(axis('ArrowRight','ArrowLeft')*dt*1.6,axis('ArrowDown','ArrowUp')*dt*1.25)
   const side=clamp(axis('KeyD','KeyA')+stick.x,-1,1),forward=clamp(axis('KeyW','KeyS')-stick.y,-1,1)
   const distance=dt*((boost||held.has('ShiftLeft')||held.has('ShiftRight'))?165:40)
   const {position:p,yaw,map}=this
   const sin=Math.sin(yaw),cos=Math.cos(yaw)
   p.x=clamp(p.x+(side*cos-forward*sin)*distance,map?-565:-1060,map?280:1060)
   p.z=clamp(p.z-(forward*cos+side*sin)*distance,map?-490:-1440,map?390:435)
   const floor=(map?map.surface:groundAt)(p.x,p.z)+1.75
   p.y=clamp(p.y+axis('KeyE','KeyQ')*distance*.8,floor,1250)
   this.altitude=p.y-floor+1.75
 }
}
