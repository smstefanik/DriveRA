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

test('reports capture telemetry once and do not repeat after reversing',()=>{
 const call=raceRadio()
 const s={race:true,time:20,lapStart:0,rank:4,player:{wear:.31,damage:.12}}
 for(const [i,laps] of [.25,.7,1.43,2.3,2.8].entries()){
   s.player.s=length*laps
   s.lap=Math.floor(laps)+1
   const report=call(s)
   assert.ok(Number.isInteger(report.id))
   assert.match(report.detail,[/podium/,/69%/,/12%/,/12%/,/Push/][i])
   s.time+=3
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
 assert.equal(call(s),null)
 s.last=100
 s.player.s=1.12*length
 assert.equal(call(s).text,'Lap one')
})

test('a three-lap race gets frequent calls, including both pit reminders',()=>{
 const call=raceRadio()
 const messages=new Set()
 const calls=[new Set(),new Set(),new Set()]
 for(let time=0;time<300;time++){
   const lap=Math.floor(time/100)+1
   const report=call({race:true,time,lap,lapStart:(lap-1)*100,last:100,rank:2,
     player:{s:time/100*length,wear:.1,damage:0},inPit:time>=193&&time<204,requiredStop:time>=198})
   if(report){
     calls[lap-1].add(report.id)
     messages.add(report.detail)
   }
 }
 assert.ok(messages.has('Push this lap!'))
 assert.ok(messages.has('Push, push!'))
 assert.deepEqual(calls.map(set=>set.size),[12,12,12])
 assert.ok(calls[1].has('box')&&calls[1].has('entry'))
})
