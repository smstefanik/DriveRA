import test from 'node:test'
import assert from 'node:assert/strict'
import {Session} from '../src/racing.js'
import {length} from '../src/course.js'
import {boxAt,boxX,pitLimit,serviceTime,crewTime} from '../src/pit.js'
import {pitDistance,pitWall,pitOuter} from '../src/terrain.js'

const gas={steer:0,gas:true},brake={steer:0,brake:true},lift={steer:0}
function approach(random=()=>.5,lap=2){
 const g=new Session(true,undefined,'normal',random)
 g.splits=Array(lap-1).fill(100)
 g.time=g.lapStart=100*(lap-1)
 Object.assign(g.player,{s:lap*length-240,x:boxX,v:30})
 g.togglePit()
 g.update(.01,gas)
 assert.ok(g.inPit)
 return g
}
function until(g,input,done){
 for(let i=0;i<6000&&!done();i++)g.update(.01,input)
 assert.ok(done())
}
const distance=g=>boxAt-pitDistance(g.player.s)

test('a drive-through cannot start service and reversing back onto the marks counts',()=>{
 const g=approach()
 until(g,gas,()=>distance(g)<-5)
 until(g,brake,()=>!g.player.v)
 assert.equal(g.service,0)
 assert.equal(g.stops,0)
 until(g,brake,()=>distance(g)>-.7)
 assert.ok(g.player.reverse)
 assert.equal(g.service,0)
 until(g,lift,()=>g.service>0)
 assert.ok(!g.player.reverse)
 assert.equal(g.player.v,0)
 until(g,gas,()=>g.serviced)
 assert.equal(g.lastStop,4.2)
 assert.ok(g.requiredStop)
 until(g,gas,()=>g.lap===3)
 assert.equal(g.penalty,0)
})

test('stopping short needs a second approach and a stuck wheel holds the release',()=>{
 const draws=[.10,.53,.5]
 const g=approach(()=>draws.shift())
 until(g,gas,()=>distance(g)<7)
 until(g,brake,()=>!g.player.v)
 assert.equal(g.service,0)
 assert.ok(distance(g)>3)
 until(g,gas,()=>distance(g)<2)
 until(g,brake,()=>g.service>0)
 assert.equal(g.troubleWheel,2)
 until(g,gas,()=>g.service>=serviceTime)
 assert.equal(crewTime(g),2.6)
 assert.equal(g.stops,0)
 assert.equal(g.player.v,0)
 until(g,gas,()=>g.serviced)
 assert.equal(g.lastStop,6.2)
 assert.equal(draws.length,0)
})

test('a first-lap stop cannot substitute for lap two and the penalty changes classification',()=>{
 const g=approach(()=>.5,1)
 until(g,gas,()=>distance(g)<2)
 until(g,brake,()=>g.serviced)
 until(g,gas,()=>!g.inPit)
 assert.equal(g.stops,1)
 assert.equal(g.requiredStop,false)
 g.player.s=2*length-.01
 g.update(.01,gas)
 assert.equal(g.penalty,60)
 g.player.s=3*length-.01
 Object.assign(g.bots[0],{s:3*length-250,v:60})
 g.update(.01,gas)
 assert.ok(g.ended)
 assert.equal(g.rank,2)
 assert.ok(Math.abs(g.player.finish-g.splits.reduce((a,b)=>a+b)-60)<.001)
})

test('time trials have no compulsory stop',()=>{
 const g=new Session(false)
 for(let i=1;i<=3;i++){
   Object.assign(g.player,{s:i*length-.01,v:30})
   g.update(.01,gas)
 }
 assert.equal(g.penalty,0)
 assert.ok(!g.ended)
})

test('every green release waits for gas and triggers exactly one burnout',()=>{
 const g=approach()
 for(let lap=2;lap<=3;lap++){
   if(lap===3){
     until(g,gas,()=>!g.inPit)
     Object.assign(g.player,{s:3*length-240,x:boxX,heading:0,steer:0})
     g.togglePit()
   }
   until(g,gas,()=>g.inPit&&distance(g)<2)
   until(g,brake,()=>g.serviced)
   for(let i=0;i<200;i++)g.update(.01,lift)
   assert.equal(g.player.burnout,0)
   assert.equal(g.player.v,0)
   g.update(.01,gas)
   assert.equal(g.player.burnout,1)
   assert.equal(g.player.skid,1)
   for(let i=0;i<130;i++)g.update(.01,gas)
   assert.ok(g.player.burnout>0 && g.player.burnout<1)
   for(let i=0;i<120;i++)g.update(.01,gas)
   assert.equal(g.player.burnout,0)
   until(g,brake,()=>!g.player.v)
   g.update(.01,gas)
   assert.equal(g.player.burnout,0)
 }
})

test('booking does not move the car, and driving past the crew does not pull it into the box',()=>{
 const booked=new Session(false),plain=new Session(false)
 booked.togglePit()
 for(const game of [booked,plain]){
   Object.assign(game.player,{s:-530,v:35})
   for(let i=0;i<225;i++)game.update(.01,gas)
   assert.equal(game.inPit,false)
 }
 assert.deepEqual(booked.player,plain.player)
 const g=new Session(false),p=g.player
 Object.assign(p,{s:boxAt-60,x:11,v:50})
 until(g,gas,()=>distance(g)<-10)
 assert.ok(g.inPit)
 assert.ok(Math.abs(p.x-11)<.25)
 assert.equal(g.stops,0)
 assert.equal(p.v,pitLimit)
 Object.assign(p,{s:boxAt,v:0})
 g.update(.01,lift)
 assert.equal(g.service,0)
})

test('manual pit steering works both ways and the wall separates traffic',()=>{
 for(const steer of [-1,1]){
   const g=new Session(false),p=g.player
   Object.assign(p,{s:-300,x:12,v:24})
   for(let i=0;i<40;i++)g.update(.01,{steer,gas:true})
   assert.ok((p.x-12)*steer>.5)
   until(g,{steer,gas:true},()=>p.damage>0)
   assert.ok(g.inPit&&p.x>pitWall+.44&&p.x<pitOuter(pitDistance(p.s)))
 }
})

test('hold brake to stop, reverse and steer, then accelerate forward on track or in the pits',()=>{
 for(const pit of [false,true]){
   const g=new Session(false),p=g.player
   Object.assign(p,{s:-250,x:pit?12:0,v:8})
   until(g,brake,()=>!p.v)
   const stopped=p.s
   until(g,brake,()=>p.v>2)
   assert.ok(p.reverse&&p.s<stopped&&!g.wrongWay)
   for(let i=0;i<45;i++)g.update(.01,{steer:1,brake:true})
   assert.ok(p.heading<-.1&&p.x>(pit?12:0))
   until(g,gas,()=>!p.reverse)
   const backed=p.s
   for(let i=0;i<50;i++)g.update(.01,gas)
   assert.ok(p.s>backed&&!p.reverse)
 }
})

test('reverse caps at 50 mph on track and 3 m/s in pit lane',()=>{
 for(const pit of [false,true]){
   const g=new Session(false)
   Object.assign(g.player,{s:-250,x:pit?12:0,reverse:true,v:pit?2.95:22.3})
   for(let i=0;i<10;i++)g.update(.01,brake)
   assert.ok(Math.abs(g.player.v-(pit?3:22.352))<1e-6)
 }
})
