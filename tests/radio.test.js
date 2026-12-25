import test from 'node:test'
import assert from 'node:assert/strict'
import {length} from '../src/course.js'
import {raceRadio} from '../src/radio.js'

test('each position gets a short rank and two distinct radio messages',()=>{
 const messages=new Set()
 for(const roll of [0,.99])for(let rank=1;rank<=8;rank++){
   const report=raceRadio(()=>roll)({race:true,time:20,lapStart:0,lap:1,rank,player:{s:length*.25}})
   assert.ok(report.text.startsWith('You’re P'+rank+'. '))
   messages.add(report.text.split('. ').slice(1).join('. '))
   if(rank===4&&roll>.5)assert.equal(report.text,'You’re P4. You’re fighting for podium here. Get after it.')
   if(rank===8&&roll===0)assert.match(report.text,/retire the car/)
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
   assert.match(report.text,[/podium/,/69%/,/12%/,/12%/,/Push/][i])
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
 assert.equal(call(s).text,'Box, box. Press B or tap Pit to confirm.')
 s.pitRequested=true
 assert.equal(call(s).text,'Box, box. Keep right after Turn 14.')
 s.time+=10
 s.inPit=true
 assert.equal(call(s),null)
 s.inPit=false
 assert.equal(call(s),null)
 s.last=100
 s.player.s=1.12*length
 assert.equal(call(s).text,'You did lap one in 100.00 seconds. Let’s beat that.')
})

for(const missed of [false,true])test('five calls per lap with a '+(missed?'missed':'completed')+' stop',()=>{
 const call=raceRadio()
 const messages=new Set()
 const calls=[new Set(),new Set(),new Set()]
 for(let time=0;time<300;time++){
   const lap=Math.floor(time/100)+1
   const report=call({race:true,time,lap,lapStart:(lap-1)*100,last:100,rank:2,
     player:{s:time/100*length,wear:.1,damage:0},inPit:!missed&&time>=193&&time<204,
     requiredStop:!missed&&time>=198,penalty:missed&&lap===3?60:0})
   if(report){
     calls[lap-1].add(report.id)
     messages.add(report.text)
   }
 }
 assert.ok(messages.has('Push this lap!'))
 assert.ok(messages.has('Push, push!'))
 assert.deepEqual(calls.map(set=>set.size),[5,5,5])
 assert.equal(calls[2].has('penalty'),missed)
 assert.ok(calls[1].has('box')&&calls[1].has('entry'))
})

test('a crash interrupts chatter once and takes priority over lost positions',()=>{
 const call=raceRadio(()=>0)
 const s={race:true,lap:1,lapStart:0,time:10,rank:1,player:{s:length*.1}}
 call(s)
 s.player.crash=1.35
 const check=call(s)
 assert.equal(check.text,'Are you okay? Can you hear me?')
 s.rank=3
 s.time++
 assert.equal(call(s),check)
 s.player.crash=0
 s.time+=3
 assert.equal(call(s),null)
 s.player.crash=1
 assert.notEqual(call(s).id,check.id)
})

test('radio reacts to on-track passes in both directions, excluding pits and jumps',()=>{
 const call=raceRadio(()=>0),bot={s:5}
 const s={race:true,lap:1,lapStart:0,time:1,rank:2,player:{s:0},bots:[bot]}
 assert.equal(call(s),null)
 s.player.s=10
 s.rank=1
 assert.equal(call(s),null)
 s.time+=8
 assert.equal(call(s).text,'Nice pass! You’re P1 now.')
 s.time+=37
 bot.s=20
 s.rank=2
 assert.equal(call(s),null)
 s.time+=8
 assert.equal(call(s).text,'We’ve been passed. You’re P2 now.')
 s.time+=5
 bot.inPit=true
 s.player.s=30
 s.rank=1
 assert.equal(call(s),null)
 bot.inPit=false
 assert.equal(call(s),null)
 s.player={s:0}
 s.rank=2
 assert.equal(call(s),null)
 s.inPit=true
 s.rank=1
 s.player.s=40
 assert.equal(call(s),null)
 s.inPit=false
 assert.equal(call(s),null)
})

test('each event cycles through four lines without consecutive repeats',()=>{
 const call=raceRadio(()=>.99)
 const s={race:true,lap:1,lapStart:0,time:1,rank:2,player:{s:0}}
 const lines={crash:[],pass:[],passed:[]}
 call(s)
 for(let i=0;i<8;i++){
   s.player.crash=1
   lines.crash.push(call(s).text)
   s.player.crash=0
   s.time+=37
   s.rank=1
   assert.equal(call(s),null)
   s.time+=8
   lines.pass.push(call(s).text)
   s.time+=37
   s.rank=2
   assert.equal(call(s),null)
   s.time+=8
   lines.passed.push(call(s).text)
 }
 for(const group of Object.values(lines)){
   assert.equal(new Set(group.slice(0,4)).size,4)
   assert.equal(new Set(group.slice(4)).size,4)
   assert.notEqual(group[3],group[4])
 }
 for(const line of lines.crash)assert.match(line,/okay|all right/)
 for(const line of lines.pass)assert.match(line,/P1/)
 for(const line of lines.passed)assert.match(line,/P2/)
})

test('rapid position changes produce one settled update and a trade back stays quiet',()=>{
 const call=raceRadio(()=>0)
 const s={race:true,lap:1,lapStart:0,player:{s:0}}
 const at=(time,rank)=>call(Object.assign(s,{time,rank}))
 assert.equal(at(0,5),null)
 assert.equal(at(1,4),null)
 assert.equal(at(3,3),null)
 assert.equal(at(5,2),null)
 assert.equal(at(7,3),null)
 assert.equal(at(14.99,3),null)
 const update=at(15,3)
 assert.equal(update.text,'Nice pass! You’re P3 now.')
 assert.equal(at(16,3),update)
 assert.equal(at(17,4),null)
 assert.equal(at(27,4),null)
 assert.equal(at(28,3),null)
 assert.equal(at(60,3),null)
 assert.equal(at(61,4),null)
 assert.equal(at(63,5),null)
 assert.equal(at(70,5),null)
 assert.equal(at(71,5).text,'We’ve been passed. You’re P5 now.')
})

test('only sustained major gains carry over from the shared cooldown',()=>{
 for(const rank of [1,2,3,5]){
   const start=rank===1?2:4
   const call=raceRadio(()=>0)
   const s={race:true,lap:1,lapStart:0,player:{s:0}}
   const at=(time,rank)=>call(Object.assign(s,{time,rank}))
   at(0,start-1)
   at(1,start)
   assert.equal(at(9,start).kind,'passed')
   assert.equal(at(12,rank),null)
   assert.equal(at(20,rank),null)
   assert.equal(at(53.99,rank),null)
   if(rank<=2)assert.equal(at(54,rank).kind,'pass')
   else assert.equal(at(54,rank),null)
 }
})
