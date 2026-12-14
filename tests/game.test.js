import test from 'node:test'
import assert from 'node:assert/strict'
import { Session, target, format } from '../src/racing.js'
import { length, turns, sample } from '../src/course.js'
test('course closes smoothly with 14 apexes and 160 feet of relief',()=>{
 assert.equal(turns.length,14)
 assert.ok(sample(length-.001).p.distanceTo(sample(0).p)<.002)
 assert.ok(Math.abs(sample(0).p.y-sample(turns[11].s).p.y-48.768)<.01)
 assert.equal(turns.map(t=>Math.sign(sample(t.s).k)).join(','),'1,1,1,1,-1,-1,1,-1,1,1,1,1,-1,1')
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
