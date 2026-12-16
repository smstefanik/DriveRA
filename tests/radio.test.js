import test from 'node:test'
import assert from 'node:assert/strict'
import {length} from '../src/course.js'
import {raceRadio} from '../src/radio.js'

test('each position gets a short rank and two distinct radio messages',()=>{
 const messages=new Set()
 for(const roll of [0,.99])for(let rank=1;rank<=8;rank++){
   const report=raceRadio(()=>roll)({race:true,time:20,lapStart:0,lap:1,rank,player:{s:length*.25}})
   assert.equal(report.text,'P'+rank+'.')
   assert.ok(report.detail)
   messages.add(report.detail)
   if(rank===4&&roll>.5)assert.equal(report.detail,'You’re fighting for podium here. Get after it.')
   if(rank===8&&roll===0)assert.match(report.detail,/retire the car/)
 }
 assert.equal(messages.size,16)
})

test('five reports capture telemetry once and do not repeat after reversing',()=>{
 const call=raceRadio()
 const s={race:true,time:20,lapStart:0,rank:4,player:{wear:.31,damage:.12}}
 for(const [i,laps] of [.25,.7,1.4,2.3,2.8].entries()){
   s.player.s=length*laps
   s.lap=Math.floor(laps)+1
   const report=call(s)
   assert.equal(report.id,i)
   assert.match(report.detail,[/podium/,/69%/,/12%/,/12%/,/Push/][i])
   s.time+=4
   assert.equal(call(s),report)
   s.time+=5
   s.player.s-=length*.1
   assert.equal(call(s),null)
   s.player.s+=length*.1
   assert.equal(call(s),null)
 }
})
test('pit calls take priority and routine reports wait until pit exit',()=>{
 const call=raceRadio()
 const s={race:false,lap:2,time:102,lapStart:100,rank:4,player:{s:length}}
 assert.equal(call(s),null)
 s.race=true
 assert.equal(call(s).id,'box')
 s.time+=10
 s.inPit=true
 assert.equal(call(s),null)
 s.inPit=false
 assert.equal(call(s).id,0)
})
