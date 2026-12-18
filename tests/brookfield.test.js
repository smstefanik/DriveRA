import test from 'node:test'
import assert from 'node:assert/strict'
import {FreeDrive,lotFrame} from '../src/free-drive.js'
import {vehicles} from '../src/vehicles.js'
import homes from '../data/brookfield-homes.json' with {type:'json'}
import {neighborHouse} from '../src/neighbors.js'
import {neighborhood,streets,closures,edge,nearest,neighbors,buildings,home} from '../src/brookfield.js'

const map=neighborhood()
test('Crestview starts in the driveway facing Westwood on sampled terrain',()=>{
 const game=new FreeDrive(vehicles[0],map),p=game.player
 assert.equal(map.grass(p.x,p.z),false)
 assert.equal(map.blocked(p.x,p.z,2),false)
 const start=lotFrame(p,game.spec)
 assert.ok(Math.abs(start.p.y-map.surface(p.x,p.z))<.1)
 for(let i=0;i<180;i++)game.update(.01,{gas:true,steer:0})
 assert.ok(edge(map.spawn.x,map.spawn.z)>12)
 assert.ok(p.x<map.spawn.x-15&&p.v>0)
 assert.ok(!game.fallen.some(Boolean))
 assert.ok(Math.abs(start.p.y-lotFrame(p,game.spec).p.y)>.001)
})
test('all road centrelines are open up to the signed closures',()=>{
 for(const [name,points] of streets)for(let i=1;i<points.length;i++){
   const [a,b]=points[i-1],[u,v]=points[i]
   const count=Math.ceil(Math.hypot(u-a,v-b))
   for(let j=0;j<=count;j++){
     const x=a+(u-a)*j/count,z=b+(v-b)*j/count
     if(closures.some(([cx,cz,,,angle])=>angle?x>cx-4&&Math.abs(cz-z)<12:z<cz+4))continue
     assert.ok(!map.outside(x,z)&&!map.blocked(x,z,1.25),name+' '+[x,z])
   }
 }
})
test('all four exits stop cars at speed and close both shoulders',()=>{
 assert.equal(closures.length,4)
 for(const [x,z,,,angle] of closures){
   const dx=Math.sin(angle),dz=-Math.cos(angle)
   for(const offset of [-15,-9,0,9,15]){
     assert.ok(map.outside(x+dx-offset*dz,z+dz+offset*dx))
   }
   for(const spec of vehicles){
     const game=new FreeDrive(spec,map),p=game.player
     Object.assign(p,{x:x-12*dx,z:z-12*dz,yaw:angle,v:spec.top})
     for(let i=0;i<100&&p.v;i++)game.update(.01,{gas:true,steer:0})
     assert.equal(p.v,0)
     const distance=(x-p.x)*dx+(z-p.z)*dz
     assert.ok(distance>=spec.length/2&&distance<spec.length/2+2)
     assert.equal(game.brokenCount,0)
   }
 }
})

test('displayed 60 mph covers 88 feet each second on Hyland',()=>{
 const speed=60*.44704
 const game=new FreeDrive({...vehicles[0],top:speed},map)
 const p=game.player
 Object.assign(p,{x:0,z:-192.3,yaw:Math.PI/2,v:speed})
 for(let i=0;i<500;i++)game.update(.01,{gas:true,steer:0})
 assert.equal(Math.round(p.v*2.23694),60)
 assert.ok(Math.abs(p.x/.3048-440)<.01)
})
test('mailboxes clear intersections, turning circles and driveways',()=>{
 assert.ok(map.mailboxes.length>150)
 for(const {x,z} of map.mailboxes){
   assert.ok(edge(x,z)>.89&&nearest(x,z,map.drives).d>=3.1)
   assert.ok(!map.blocked(x,z,1))
 }
})
test('mailbox impacts work in either direction, settle and reset',()=>{
 const index=map.mailboxes.findIndex(p=>Math.hypot(p.x+305,p.z-97)<2)
 const {x,z,yaw}=map.mailboxes[index]
 for(const reverse of [false,true]){
   const game=new FreeDrive(vehicles[0],map),p=game.player
   assert.equal(game.fallen[index],null)
   Object.assign(p,{x:x-5*Math.sin(yaw),z:z-5*Math.cos(yaw),yaw:Math.PI-yaw+(reverse?Math.PI:0),reverse,v:9})
   for(let i=0;i<55;i++)game.update(.01,{steer:0})
   assert.ok(game.fallen[index]?.tilt>0&&p.cooldown>0&&p.v>0)
   const hit=game.fallen[index]
   p.v=0
   for(let i=0;i<180;i++)game.update(.01,{steer:0})
   assert.equal(hit.tilt,Math.PI/2)
   assert.equal(hit.omega,0)
   assert.equal(game.fallen[index],hit)
 }
})

test('residential footprints have detailed street and backyard elevations',()=>{
 const pieces=Object.fromEntries(['roof','hip','gable','brick','clapboard','stone','knob','leaves','arch'].map(k=>[k,k]))
 let houses=0,garages=0
 for(const building of buildings){
   if(building===home)continue
   const profile=neighbors.get(building)
   if(!profile){
     assert.ok(building[1]< -415,'only the Capitol commercial strip may use storefronts')
     continue
   }
   const parts=[]
   neighborHouse((color,x,y,z,w,h,d,shape)=>{
     assert.ok([x,y,z,w,h,d].every(Number.isFinite)&&Math.min(w,h,d)>0)
     parts.push({x,y,z,shape})
   },profile,pieces)
   if(profile.style==='shed'){garages++;continue}
   houses++
   assert.ok(parts.some(p=>p.shape==='knob'))
   assert.ok(parts.some(p=>p.z< -profile.depth/2&&p.y>1))
   assert.ok(parts.some(p=>['roof','gable','hip'].includes(p.shape)))
 }
 assert.equal(houses,185)
 assert.equal(garages,6)
})

test('county additions have solid footprints and clear, paved approaches',()=>{
 assert.equal(homes.length,9)
 for(const {footprint,street,loop} of homes){
   const [x,z]=footprint,profile=neighbors.get(footprint)
   assert.equal(profile.street,street)
   assert.ok(profile.walk.length&&profile.path.length)
   assert.ok(map.blocked(x,z,1))
   assert.equal(buildings.filter(([a,b])=>Math.hypot(x-a,z-b)<5).length,1)
   if(!loop)continue
   assert.deepEqual(loop[0],profile.path.at(-2))
   assert.ok(edge(...loop.at(-1))<0)
   for(let i=1;i<loop.length;i++){
     const [a,b]=loop[i-1],[u,v]=loop[i]
     for(let j=0;j<=20;j++){
       const point=[a+(u-a)*j/20,b+(v-b)*j/20]
       assert.ok(!map.grass(...point)&&!map.blocked(...point,1.25))
     }
   }
 }
})

test('driveways connect to their assigned streets without crossing solid buildings',()=>{
 for(const {path,street,style} of neighbors.values()){
   if(!path.length){
     assert.ok(style==='cottage'||style==='shed')
     continue
   }
   if(street==='Lilly Road')assert.ok(path.at(-1)[0]>270)
   else assert.ok(edge(...path.at(-1))<0)
   for(let i=1;i<path.length;i++){
     const [x,z]=path[i-1],[a,b]=path[i],length=Math.hypot(a-x,b-z)
     assert.ok(length>0)
     assert.ok(nearest(x,z,map.drives).d<.01)
     for(let j=i===1?2:0;j<length;j+=.5){
       assert.equal(map.blocked(x+(a-x)*j/length,z+(b-z)*j/length,1),false,street)
     }
   }
 }
})

test('approaching the occupied garage opens the door, leaving closes it',()=>{
 const game=new FreeDrive(vehicles[0],map)
 const advance=(n,input)=>{for(let i=0;i<n;i++)game.update(.01,{steer:0,...input})}
 advance(200,{})
 assert.equal(game.garageLift,0)
 // Approach straight down the Atlas bay instead of crossing the lawn.
 const atlas=map.bays.find(b=>b.id==='atlas')
 Object.assign(game.player,map.world(-20,atlas.t),{yaw:atlas.spawn.yaw})
 advance(100,{gas:true})
 assert.ok(game.garageLift>0&&game.garageLift<1)
 advance(230,{gas:true})
 assert.equal(game.garageLift,1)
 assert.equal(game.player.v,0)
 assert.equal(new FreeDrive(vehicles[0],map).garageLift,0)
 advance(300,{brake:true})
 assert.ok(game.garageLift<1)
 advance(250,{})
 assert.equal(game.garageLift,0)
})

for(const {id,spec,t} of map.bays)test(id+' starts alone in its bay, exits and can park again',()=>{
 const game=new FreeDrive(spec,map),p=game.player
 const local=()=>map.local(p.x,p.z)
 assert.ok(Math.abs(local().u+8.39)<.001&&Math.abs(local().t-t)<.001)
 assert.equal(game.garageLift,0)
 assert.equal(p.blocked(p.x,p.z,spec.width/2),false)
 const other=map.bays.find(b=>b.id!==id)
 assert.ok(p.blocked(other.spawn.x,other.spawn.z,.5))
 assert.ok(Math.abs(lotFrame(p,spec).p.y-map.floor)<.001)
 const drive=out=>game.update(.01,{steer:0,gas:out===(id==='passat'),brake:out===(id==='atlas')})
 for(let i=0;i<50;i++)drive(true)
 assert.ok(game.garageLift>0&&game.garageLift<1)
 assert.equal(p.v,0)
 for(let i=0;i<500&&local().u> -17;i++)drive(true)
 assert.ok(local().u< -17&&p.cooldown===0)
 assert.equal(game.garageLift,1)
 for(let i=0;i<600&&local().u< -8.5;i++)drive(false)
 assert.ok(local().u>=-8.5&&Math.abs(local().t-t)<.01)
 assert.equal(p.cooldown,0)
})

test('trees and yards are traversable while the outer perimeter stays closed',()=>{
 const game=new FreeDrive(vehicles[0],map),p=game.player
 const tree=map.trees.find(([x,z])=>edge(x,z)>35&&x> -490&&x<200&&z> -390&&z<300&&
   Array.from({length:31},(_,i)=>!map.blocked(x+i-15,z,2)&&map.grass(x+i-15,z)).every(Boolean))
 const [x,z]=tree
 Object.assign(p,{x:x-10,z,yaw:Math.PI/2,v:10})
 for(let i=0;i<120;i++)game.update(.01,{steer:0,gas:true})
 assert.ok(p.x>x+10&&p.cooldown===0)
 for(const point of [[-566,0],[0,391],[0,-478],[261,0]])assert.ok(map.outside(...point))
})
