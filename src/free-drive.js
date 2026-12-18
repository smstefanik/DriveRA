import {rearSlip,reverseLimit} from './handling.js'
import {Vector3} from 'three'
import {clamp} from './course.js'

// Metres from the entrance, facing south. Positive x points west, z north.
export const perimeter=[[64,-63],[64,34],[57,39],[30,39],[30,65],[-70,121],[-74,48],[-77,49],[-77,119],[-91,141],[-128,141],[-135,130],[-135,78],[-113,73],[-113,54],[-230,54],[-230,37],[-222,37],[-222,-46],[-230,-46],[-230,-65],[-78,-65]]
export const islands=[
 [-158,35,114,5],[-181,-49,70,4],[-73,80,4,66],
 [42,17,10,25],[30,24,6,6],[-64,13,7,3]
]
export const parked=[
 [21,8,0,0x283344],[-18,8,2,0xe4e3de],[11,34,4,0x783028],
 [-31,52,1,0x344151],[-102.5,-24.75,3,0xb9c2cb],[-180.5,-1.25,5,0x27435b]
]
const lamps=[]
for(const x of [-10,-46])for(const z of [34,70])if(x!==-10||z<65)lamps.push([x,z])
for(const x of [-106,-151,-198])for(const z of [-37,14])lamps.push([x,z])
export const posts=[
 ...lamps.map(([x,z])=>({kind:'lot',x,z,height:11,radius:.33})),
 ...[-1,1].flatMap(side=>[
   {kind:'globe',x:side*5.6,z:5,height:6.13,radius:.19},
   ...[9,13,17,21,25,29].map(u=>({kind:'sign',x:side*u,z:3.7,height:3.1,radius:.055}))
 ])
]
// Each doorway has its own glass and outward-facing normal.
export const portals=[
 {x:0,z:.65,nx:0,nz:1,panels:4},
 {x:-72.3,z:-17,nx:-1,nz:0,panels:10},
 {x:45.8,z:-17,nx:1,nz:0,panels:10}
]
// Solid portions of the theater, shared by the renderer and collision checks.
// The cross hall runs from z=-10 to -24, with a glass exit at either end.
export const shell=[
 [-11,-38,114,28],[-61,-39,23,30],[-61,-5,23,10],
 [-31.25,-7,36.5,6],[29.5,-7,33,6],
 ...[-1,1].flatMap(side=>[[side*9,-4.25,8,.5],[side*3.82,-2,2.36,5]])
]
const obstacles=[
 ...shell,[0,-22,16,4],
 ...portals.slice(1).flatMap(({x})=>[[x,-10.2,.4,.4],[x,-23.8,.4,.4]]),
 [24,-3,20,4],[-24,-3,20,4],...[-1,1].flatMap(side=>[
   [side*24,-.25,13,.8],[side*4,1.6,1.1,1.1]
 ]),
 ...parked.map(([x,z])=>[x,z,1.95,5,z>20?-.31:0])
]
const edges=perimeter.map(([x,z],i)=>{
 const [a,b]=perimeter[(i+1)%perimeter.length]
 return [x,z,a-x,b-z]
})
function blocked(x,z,r){
 for(const [a,b,w,h,angle=0] of obstacles){
   const c=Math.cos(angle),s=Math.sin(angle)
   const dx=Math.max(0,Math.abs((x-a)*c-(z-b)*s)-w/2)
   const dz=Math.max(0,Math.abs((z-b)*c+(x-a)*s)-h/2)
   if(dx*dx+dz*dz<r*r)return true
 }
 return false
}

// Keep the chase camera on the same side of walls as the car.
export function chaseDistance(p,dir,back){
 for(let d=.5;d<=back;d+=.2){
   if((p.blocked??blocked)(p.x-dir.x*d,p.z-dir.z*d,.38))return Math.max(.45,d-.25)
 }
 return back
}

// Signed distance to the asphalt. Leave a drivable grass verge beyond the curb.
export function lotDistance(x,z){
 let inside=false,nearest=Infinity
 for(const [a,b,u,v] of edges){
   const t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v),0,1)
   nearest=Math.min(nearest,(x-a-u*t)**2+(z-b-v*t)**2)
   if((b>z)!==(b+v>z)&&x<a+u*(z-b)/v)inside=!inside
 }
 return Math.sqrt(nearest)*(inside?-1:1)
}
export function surface(x,z){
 if((z>=-24&&z<=-10&&x>=-72.5&&x<=46)||
    (z>=-10&&z<=-4&&Math.abs(x)<13)||(Math.abs(x)<2.65&&z>=-4&&z<=1))return .13
 const dist=lotDistance(x,z)
 // Ease each tire over the step, including the drop onto the grass.
 let y=.15*clamp(1-Math.abs(dist)/.49,0,1)-.075*clamp(dist/.49,0,1)
 for(const [cx,cz,w,d] of raised){
   const inset=Math.min(w/2-Math.abs(cx-x),d/2-Math.abs(cz-z))
   y=Math.max(y,.17*clamp(.5+inset/.64,0,1))
 }
 return y
}
const raised=[...islands,[0,3,16,6],[-21,1.7,26,5],[21,1.7,26,5]]
export function lotFrame({x,z,yaw,map},spec){
 const dx=Math.sin(yaw),dz=-Math.cos(yaw)
 const base=spec.base,track=spec.width*.84
 const tire=(i,j)=> (map?.surface??surface)(x+(i*dx*base-j*dz*track)/2,z+(i*dz*base+j*dx*track)/2)
 const fl=tire(1,-1),fr=tire(1,1),rl=tire(-1,-1),rr=tire(-1,1)
 const dir=new Vector3(dx,(fl+fr-rl-rr)/(2*base),dz).normalize()
 const right=new Vector3(-dz,(fr+rr-fl-rl)/(2*track),dx)
 right.addScaledVector(dir,-dir.dot(right)).normalize()
 return {p:new Vector3(x,(fl+fr+rl+rr)/4,z),dir,right,k:0}
}
// Resolve each strike once, even when several points along the chassis overlap.
function strikePosts(posts,states,p,s,x,z,dx,dz){
 const half=(s.length-s.width)/2
 for(let i=0;i<posts.length;i++){
   if(states[i])continue
   const {x:a,z:b,radius,height,kind}=posts[i]
   const d=clamp((a-x)*dx+(b-z)*dz,-half,half)
   const nx=a-x-d*dx,nz=b-z-d*dz
   const dist=Math.hypot(nx,nz)
   if(dist>radius+s.width/2)continue
   const angle=Math.atan2(nx,nz)
   states[i]={angle,tilt:0,omega:Math.min(7,(6+p.v*1.4)/height)}
   p.v*=kind==='mailbox'?.97:kind==='sign'?.94:kind==='globe'?.8:.65
   p.cooldown=1
 }
}

function fallPosts(posts,states,dt){
 for(let i=0;i<states.length;i++){
   const post=states[i]
   if(!post||post.omega===0)continue
   // Gravity accelerates a pole around its base. A small rebound settles it flat.
   post.omega+=dt*14.715*Math.sin(post.tilt)/posts[i].height
   post.tilt+=dt*post.omega
   if(post.tilt>=Math.PI/2){
     post.tilt=Math.PI/2
     post.omega=post.omega>.7?-post.omega*.13:0
   }
 }
}

export class FreeDrive{
 free=true
 doors=portals.map(()=>({age:null,direction:1}))
 garageLift=0
 garageOpen=false
 brokenCount=0
 bots=[]
 player={x:0,z:41,yaw:0,slip:0,skid:0,v:0,steer:0,cooldown:0,reverse:false}
 constructor(spec,map){
   this.spec=spec
   this.posts=map?.mailboxes??posts
   this.fallen=this.posts.map(()=>null)
   if(map){
     const bay=map.bays.find(b=>b.id===spec.id)
     this.garageOpen=!!bay
     this.waitForDoor=!!bay
     // The scene and map are cached across restarts. Occupancy and clearance
     // belong to this drive, including when returning to the vacated bay.
     const collision=(x,z,r)=>map.blocked(x,z,r,spec.id,this.garageLift*2.88>spec.height+.12)
     Object.assign(this.player,bay?.spawn??map.spawn,{map,blocked:collision})
   }
 }
 update(dt,{gas,brake,steer}){
   const p=this.player,s=this.spec
   if(p.map){
     this.garageOpen=p.map.nearGarage(p.x,p.z,this.garageOpen)
     this.garageLift=clamp(this.garageLift+dt*(this.garageOpen?.59:-.44),0,1)
   }
   fallPosts(this.posts,this.fallen,dt)
   for(const door of this.doors)if(door.age!==null)door.age=Math.min(2,door.age+dt)
   p.cooldown=Math.max(0,p.cooldown-dt)
   p.steer+=(steer-p.steer)*(1-Math.exp(-dt*8))
   if(!p.v)p.reverse=brake&&!gas
   p.braking=p.reverse?gas:brake
   const power=p.reverse?brake:gas
   if(this.waitForDoor){
     // A held pedal can pull away as soon as the roof clears the door.
     if(this.garageLift*2.88<s.height+.15&&this.garageOpen)return
     this.waitForDoor=false
   }
   const accel=p.braking?-12*s.braking:power?(p.reverse?3:s.power):-1.1-.03*p.v
   p.v=clamp(p.v+dt*accel,0,p.reverse?reverseLimit:s.top)
   const heading=p.yaw-p.slip
   const load=p.reverse?0:p.steer*Math.min(1,p.v*p.v*.59/(s.base*11*s.grip))
   rearSlip(p,load,power,p.braking,this.difficulty==='easy'?.23:this.difficulty==='hard'?1:.8,dt)
   p.v*=1-dt*Math.abs(p.slip)*.35
   const travel=dt*p.v*(p.reverse?-1:1)
   const direction=heading+travel*p.steer*Math.min(.59/s.base,11*s.grip/Math.max(1,p.v*p.v))
   const yaw=direction+p.slip
   const dx=Math.sin(yaw),dz=-Math.cos(yaw)
   const x=p.x+Math.sin(direction)*travel,z=p.z-Math.cos(direction)*travel
   if(p.map?p.map.outside(x,z):lotDistance(x,z)>8){p.v=0;return}
   // Overlapping circles along the chassis allow turning in a parking bay.
   let hit=-1
   for(let i=-2;i<=2;i++){
     const d=i*(s.length-s.width)/4
     const cx=x+d*dx,cz=z+d*dz
     for(let j=0;!p.map&&j<portals.length;j++){
       if(this.doors[j].age!==null)continue
       const {x:a,z:b,nx,nz,panels}=portals[j]
       const normal=(cx-a)*nx+(cz-b)*nz
       const across=(cx-a)*nz-(cz-b)*nx
       if(Math.abs(across)<panels*.66&&Math.abs(normal)<s.width/2)hit=j
     }
     if((p.blocked??blocked)(cx,cz,s.width/2)){
       if(p.v>2)p.cooldown=1
       p.v=0
       return
     }
   }
   if(travel)strikePosts(this.posts,this.fallen,p,s,x,z,dx,dz)
   if(hit!==-1){
     const portal=portals[hit]
     const distance=(p.x-portal.x)*portal.nx+(p.z-portal.z)*portal.nz
     this.doors[hit]={age:0,direction:distance>0?-1:1}
     this.brokenCount++
     p.v=Math.min(7,p.v*.72)
   }
   Object.assign(p,{x,z,yaw})
 }
}
