import test from 'node:test'
import assert from 'node:assert/strict'
import { Session, target, format } from '../src/racing.js'
import { length, turns, sample } from '../src/course.js'
import { buildings } from '../src/facilities.js'
import { margin, pitApron, pitDistance, pitOuter } from '../src/terrain.js'
import { drivingView } from '../src/camera.js'

function grade(s){
 const {dir}=sample(s)
 return dir.y/Math.hypot(dir.x,dir.z)
}
test('course closes smoothly with 14 apexes and the lidar-derived drop to Kettle Bottoms',()=>{
 assert.equal(turns.length,14)
 assert.ok(sample(length-.001).p.distanceTo(sample(0).p)<.002)
 let low=0
 for(let s=0;s<length;s++){
   if(sample(s).p.y<sample(low).p.y)low=s
   assert.ok(Math.abs(grade(s)-grade(s-1))<.002)
 }
 assert.ok(low>turns[10].s&&low<turns[11].s)
 assert.ok(Math.abs(sample(0).p.y-sample(low).p.y-171.88*.3048)<.02)
 assert.equal(turns.map(t=>Math.sign(sample(t.s).k)).join(','),'1,1,1,1,-1,-1,1,-1,1,1,1,1,-1,1')
})
test('the major climbs and descents occur in the correct parts of the lap',()=>{
 const [one,,three,,five,six,seven,eight,,ten,,twelve,thirteen,fourteen]=turns.map(t=>t.s)
 const rise=(a,b)=>sample(b).p.y-sample(a).p.y
 assert.ok(rise(one,three)<-12)
 assert.ok(grade(five-150)<-.04)
 // The valley floor is just past the apex. The climb peaks before the bridge.
 assert.ok(grade(five)<0&&Math.abs(grade(five+30))<.003)
 assert.ok(rise(five,six)>12&&rise(five,six)<14)
 assert.ok(Math.abs(grade(five+187)-.103)<.002)
 assert.ok(Math.abs(grade(six))<.01)
 assert.ok(rise(seven,eight)<-12&&rise(eight,ten)<-7)
 assert.ok(rise(twelve,thirteen)>10)
 assert.ok(Math.abs(grade(fourteen+324)-.123)<.002)
})
test('building footprints including roofs stay outside the circuit and pit apron',()=>{
 for(let s=0;s<length;s++){
   const {p,right}=sample(s)
   const d=pitDistance(s)
   const left=-margin(s,-1),limit=Math.max(margin(s,1),pitApron(d)?pitOuter(d):0)
   for(const [x,z,w,l] of buildings){
     // Separating axes for the road cross-section and the roof rectangle.
     const dx=x-p.x,dz=z-p.z,hx=(w+1)/2+1,hz=(l+1)/2+1
     if(Math.abs(dx*right.z-dz*right.x)>hx*Math.abs(right.z)+hz*Math.abs(right.x))continue
     const outside=(a,b,r)=>a-b>Math.max(left*r,limit*r)||a+b<Math.min(left*r,limit*r)
     assert.ok(outside(dx,hx,right.x)||outside(dz,hz,right.z),`Building ${x},${z} at ${s} m`)
   }
 }
})
test('both cameras track part of the slope and stay continuous over the stripe',()=>{
 for(const cockpit of [true,false])for(const aspect of [16/9,9/16]){
   const view=s=>drivingView({player:{s,x:0,side:0,v:55}},cockpit,aspect)
   function pitch(s){
     const {pos,aim}=view(s)
     const d=aim.sub(pos)
     return d.y/Math.hypot(d.x,d.z)
   }
   const difference=pitch(2520)-pitch(926)
   const slopeChange=grade(2520)-grade(926)
   assert.ok(difference>slopeChange*.25&&difference<slopeChange*.6)
   assert.ok(view(length-.001).pos.distanceTo(view(0).pos)<.002)
   assert.ok(Math.abs(pitch(length-.001)-pitch(0))<.00001)
 }
})
test('time trial continues across the line and keeps last lap',()=>{
 const s=new Session(false)
 assert.equal(s.bots.length,0)
 for(let i=0;i<25000;i++)s.update(.01,{gas:true,steer:0})
 assert.equal(s.lap,3)
 assert.equal(s.last,s.splits[1])
 assert.equal(format(102.456),'1:42.456')
})
for(const skilled of [false,true])test(skilled?'steering and braking can win':'full throttle alone loses',()=>{
 const game=new Session(true)
 let steer=0,brake=false
 for(let i=0;i<50000&&!game.ended;i++){
   const p=game.player
   if(i%19===0&&skilled){
     const correction=sample(p.s+14).k*p.v*p.v*.091-p.x*.9
     steer=Math.abs(correction)>1.6?Math.sign(correction):0
     brake=p.v>target(p.s+12)+1
   }
   game.update(.01,{steer,gas:true,brake})
 }
 assert.equal(game.splits.length,3)
 assert.equal(game.rank,skilled?1:8)
 assert.ok(game.splits.every(lap=>lap>70&&lap<140))
})

test('pit request guides the car past the wall and over the timing line exactly once',()=>{
 for(const race of [false,true]){
   const game=new Session(race),p=game.player
   game.togglePit()
   for(let i=0;i<18000&&p.s<length+580;i++){
     game.update(.01,{gas:true,steer:game.inPit?-1:0})
     const d=p.s-length
     if(d>=-398&&d<348){
       assert.ok(game.inPit)
       assert.ok(p.x>9.4&&p.x<19.4)
       assert.ok(p.v<=22.6)
     }
   }
   assert.ok(p.s>=length+580)
   assert.equal(game.lap,2)
   assert.equal(game.inPit,false)
   assert.equal(game.pitRequested,false)
   assert.ok(Math.abs(p.x)<6)
 }
})
test('a cancelled pit request leaves the car on the racing surface',()=>{
 const game=new Session(false)
 game.player.s=length-650
 game.togglePit();game.togglePit()
 for(let i=0;i<1200;i++)game.update(.01,{gas:true,steer:0})
 assert.equal(game.inPit,false)
 assert.ok(game.player.s>length)
})
