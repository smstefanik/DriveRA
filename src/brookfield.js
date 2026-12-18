import {roadCars} from './vehicles.js'
import {elevations} from './neighbors.js'
import streets from '../data/brookfield-streets.json' with {type:'json'}
import homes from '../data/brookfield-homes.json' with {type:'json'}
import footprints from '../data/brookfield-buildings.json' with {type:'json'}
import heights from '../data/brookfield-heights.json' with {type:'json'}
import {random} from './graphics.js'
import {clamp} from './course.js'

// Keep county footprints separate so regenerating the OSM extract preserves them.
export const buildings=footprints.concat(homes.map(h=>h.footprint))
export {streets}
// Coordinates in metres, east and south of 43.085 N, 88.09 W.
// Camera positions in local metres, altitude above ground, then look target.
export const viewpoints={
 'Crestview Circle':[-338,91,49,-248,16],
 'Westwood Drive':[-303,139,56,-345,58],
 'Westview Court':[-159,73,65,-220,145],
 'Hyland Drive':[-502,-190,78,-310,-190],
 'Woodmount Drive':[-278,-174,68,-275,-280],
 'North 144th Street':[-171,-179,74,-173,-337],
 'Newell Drive':[-123,-350,79,60,-354],
 'Chesterwood Drive':[-49,245,66,-49,119],
 'Lindsay Drive':[212,234,59,68,225],
 'Emberwood Drive':[89,110,54,97,-38]
}
export const closures=[[-175,-477,16,1,0],[260,-354,16,1,Math.PI/2],
 [260,-195,16,1,Math.PI/2],[243,123,16,1,Math.PI/2]]
export const bulbs=[[-448,-338],[205,231],[-170,107],[-234,333],[-54,93],[96,-44]]
const segments=streets.flatMap(([,points])=>points.slice(1).map(([x,z],i)=>{
 const [a,b]=points[i],u=x-a,v=z-b
 return [a,b,u,v,u*u+v*v]
}))
export function nearest(x,z,lines=segments){
 let d=Infinity,px,pz
 for(const [a,b,u,v,l] of lines){
   const t=clamp(((x-a)*u+(z-b)*v)/l,0,1)
   const j=a+t*u,k=b+t*v,r=(x-j)**2+(z-k)**2
   if(r<d){d=r;px=j;pz=k}
 }
 return {x:px,z:pz,d:Math.sqrt(d)}
}
export const neighbors=elevations(buildings,streets,nearest,homes)

export function edge(x,z){
 let d=nearest(x,z).d-4.2
 for(const [a,b] of bulbs)d=Math.min(d,Math.hypot(a-x,b-z)-11)
 return d
}
function terrainHeight(x,z){
 const u=clamp((x+640)/16,0,64.9999),v=clamp((z+560)/16,0,59.9999)
 const i=Math.floor(u),j=Math.floor(v)
 const row=k=>heights[k][i]*(1-u+i)+heights[k][i+1]*(u-i)
 return (row(j)*(1-v+j)+row(j+1)*(v-j))/100-38
}

// Corner lot. The garage is at the south end, with a bend out to Westwood.
export const home=buildings.find(([x,z])=>Math.hypot(x+279,z-77.4)<2)
// Local u increases into the garage, t increases to the right from outside.
const [hx,hz,,,angle]=home,c=Math.cos(angle),s=Math.sin(angle)
const floor=terrainHeight(hx,hz)+.045
function local(x,z){
 return {u:(x-hx)*c-(z-hz)*s,t:(x-hx)*s+(z-hz)*c}
}
function world(u,t){
 return {x:hx+u*c+t*s,z:hz-u*s+t*c}
}
export const bays=['atlas','passat'].map((id,i)=>{
 const spec=roadCars.find(car=>car.id===id)
 const u=-8.39,t=i?1.49:-1.49,rotation=i?Math.PI/2:-Math.PI/2
 return {id,u,t,rotation,spec,spawn:{...world(u,t),yaw:-angle-rotation}}
})
function surface(x,z){
 const y=terrainHeight(x,z)
 if(Math.abs(x-hx)>19||Math.abs(z-hz)>19)return y
 const {u,t}=local(x,z)
 const blend=clamp(Math.min((u+15)/3.25,-4-u,4-Math.abs(t)),0,1)
 return y+(floor-y)*blend
}

export const apron=[[-283.3,88],[-284.8,92],[-287,94],[-290,95.5],[-308.4,102]]
const [startX,startZ]=apron.at(-2),[endX,endZ]=apron.at(-1)
const spawn={x:startX,z:startZ,yaw:Math.atan2(endX-startX,startZ-endZ)}

function roadsidePosts(drives,blocked){
 const result=[]
 for(const [x,z,u,v,l] of drives){
   const length=Math.sqrt(l)
   if(length<10)continue
   // Walk inland on either side of the driveway until clear of the full
   // paved union, including turning circles and intersecting streets.
   search:for(const side of [1,-1]){
     for(let i=4;i<length-2;i+=.25){
       const a=x+u-(i*u+side*3.5*v)/length,b=z+v-(i*v-side*3.5*u)/length
       const gap=edge(a,b)
       if(gap<.9)continue
       if(gap>1.6||blocked(a,b,1)||nearest(a,b,drives).d<3.1)continue
       if(result.some(p=>Math.hypot(p.x-a,p.z-b)<2))continue
       result.push({x:a,z:b,yaw:Math.atan2(u,v),kind:'mailbox',radius:.16,height:1.32})
       break search
     }
   }
 }
 return result
}

// Hold the door open inside either bay and while manoeuvring on the apron.
export function nearGarage(x,z,open){
 const {u,t}=local(x,z)
 return u<=-4.83&&u>-(open?21.75:19.25)&&Math.abs(t)<(u> -11.75?3:open?6:4.7)
}

function garageBlocked(x,z,r,driver,clear){
 const {u,t}=local(x,z)
 if(!clear&&Math.abs(u+11.85)<r+.06&&Math.abs(t)<3+r)return true
 return bays.some(b=>b.id!==driver&&
   Math.max(0,Math.abs(u-b.u)-b.spec.length/2)**2+
   Math.max(0,Math.abs(t-b.t)-b.spec.width/2)**2<r*r)
}

export function neighborhood(){
 const cells=new Map(),trees=[],drives=[],rng=random(53005)
 const key=(x,z)=>Math.floor(x/20)*1000+Math.floor(z/20)
 function add([x,z,w,d,angle]){
   const radius=Math.hypot(w,d)/2+2
   const obstacle=[x,z,w/2,d/2,Math.cos(angle),Math.sin(angle)]
   for(let i=x-radius;i<=x+radius+20;i+=20)for(let j=z-radius;j<=z+radius+20;j+=20){
     const k=key(i,j)
     if(!cells.has(k))cells.set(k,[])
     cells.get(k).push(obstacle)
   }
 }
 function blocked(x,z,r,driver,clear=false){
   if(Math.abs(x-hx)<16&&Math.abs(z-hz)<16&&garageBlocked(x,z,r,driver,clear))return true
   for(const [a,b,w,d,c,s] of cells.get(key(x,z))||[]){
     const u=Math.max(0,Math.abs((x-a)*c-(z-b)*s)-w)
     const v=Math.max(0,Math.abs((x-a)*s+(z-b)*c)-d)
     if(u*u+v*v<r*r)return true
   }
   return false
 }
 closures.forEach(add)
 for(const house of buildings){
   if(house===home){
     // Keep the back and side walls solid around the two playable bays.
     for(const [u,t,w,d] of [[3.46,0,16.58,10.2],[-8.29,-4.035,6.92,2.13],[-8.29,4.035,6.92,2.13]]){
       const {x,z}=world(u,t)
       add([x,z,w,d,angle])
     }
   }else add(house)
   const profile=neighbors.get(house)
   const drive=house===home?apron:profile?.path
   if(!drive)continue
   for(const path of [drive,profile?.loop??[]])for(let i=1;i<path.length;i++){
     const [x,z]=path[i-1],[a,b]=path[i]
     drives.push([x,z,a-x,b-z,(a-x)**2+(b-z)**2])
   }
 }
 for(const tree of [[-299,74,13,0x442635],[-304,86,12,0x522c38],[-296,91,11,0x557536]]){
   trees.push(tree)
 }
 // Keep the new lots’ central lawns and entry walks open to the street.
 const lawns=homes.map(({footprint})=>{
   const [x,z]=footprint,{angle,depth}=neighbors.get(footprint)
   const u=Math.sin(angle),v=Math.cos(angle)
   return [x+u*depth/2,z+v*depth/2,u*21,v*21,441]
 })
 for(let i=0;i<4550;i++){
   const x=-620+rng()*960,z=-530+rng()*910
   if(x>-470&&x<280&&z<300&&rng()<.28)continue
   if(Math.hypot(x+291,z-81)<21)continue
   if(edge(x,z)<3||blocked(x,z,2)||nearest(x,z,drives).d<4)continue
   if(nearest(x,z,lawns).d<5)continue
   if(trees.some(([a,b])=>(x-a)**2+(z-b)**2<5.3))continue
   trees.push([x,z,8+11*rng()])
 }
 return {
   viewpoints,spawn,bays,local,world,floor,terrainHeight,nearGarage,mailboxes:roadsidePosts(drives,blocked),trees,drives,surface,blocked,
   grass:(x,z)=>!nearGarage(x,z,false)&&edge(x,z)>0&&nearest(x,z,drives).d>2.5,
   // Close off the shoulders as well, including both branches at Chesterwood.
   outside:(x,z)=>x< -565||z>390||x>260||z< -477||(x>243&&Math.abs(z-123)<22)
 }
}
