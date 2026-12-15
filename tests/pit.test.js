import test from 'node:test'
import assert from 'node:assert/strict'
import {Session} from '../src/racing.js'
import {length} from '../src/course.js'
import {boxAt,serviceTime,crewTime} from '../src/pit.js'
import {pitDistance} from '../src/terrain.js'

const gas={steer:0,gas:true},brake={steer:0,brake:true},lift={steer:0}
function approach(random=()=>.5,lap=2){
 const g=new Session(true,undefined,'normal',random)
 g.splits=Array(lap-1).fill(100)
 g.time=g.lapStart=100*(lap-1)
 Object.assign(g.player,{s:lap*length-620,v:45})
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
 until(g,gas,()=>distance(g)<-6&&!g.player.v)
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
     g.player.s=3*length-620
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
   assert.equal(g.player.burnout,0)
   until(g,brake,()=>!g.player.v)
   g.update(.01,gas)
   assert.equal(g.player.burnout,0)
 }
})
