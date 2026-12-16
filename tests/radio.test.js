import test from 'node:test'
import assert from 'node:assert/strict'
import {length} from '../src/course.js'
import {raceRadio} from '../src/radio.js'

test('five reports capture telemetry once and do not repeat after reversing',()=>{
 const call=raceRadio()
 const s={race:true,time:20,lapStart:0,rank:4,player:{wear:.31,damage:.12}}
 for(const [i,laps] of [.25,.7,1.4,2.3,2.8].entries()){
   s.player.s=length*laps
   s.lap=Math.floor(laps)+1
   const report=call(s)
   assert.equal(report.id,i)
   assert.match(report.detail,[/P4/,/69%/,/12%/,/12%/,/Push/][i])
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
 const s={race:false,lap:2,time:102,lapStart:100,player:{s:length}}
 assert.equal(call(s),null)
 s.race=true
 assert.equal(call(s).id,'box')
 s.time+=10
 s.inPit=true
 assert.equal(call(s),null)
 s.inPit=false
 assert.equal(call(s).id,0)
})
