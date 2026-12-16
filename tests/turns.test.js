import test from 'node:test'
import assert from 'node:assert/strict'
import {Session} from '../src/racing.js'
import {length,turns} from '../src/course.js'

test('race jumps leave the grid and preserve lap timing and opponents',()=>{
 const race=new Session(true)
 race.jumpToTurn(turns[0],200,80)
 assert.equal(race.player.s,turns[0].s-200)
 assert.ok(race.started)
 race.time=100
 race.splits.push(90)
 race.lapStart=90
 const positions=race.bots.map(b=>b.s)
 race.jumpToTurn(turns[13],50,80)
 assert.equal(race.player.s,length+turns[13].s-50)
 assert.deepEqual(race.bots.map(b=>b.s),positions)
 assert.equal(race.lapStart,90)
 race.player.s=2*length-.1
 race.update(.01,{steer:0})
 assert.equal(race.lap,3)
 assert.ok(race.penalty>0)
 assert.ok(Math.abs(race.last-10)<.01)
})

test('turn approaches reset the car and pit state in Time Trial',()=>{
 const trial=new Session(false)
 for(const turn of turns){
   trial.player.damage=1
   trial.inPit=trial.pitRequested=true
   trial.jumpToTurn(turn,400,80)
   assert.equal(trial.player.s,turn.s-400)
   assert.equal(trial.player.v,80*.44704)
   assert.equal(trial.player.x,0)
   assert.equal(trial.player.damage,0)
   assert.ok(!trial.inPit&&!trial.pitRequested)
   trial.update(.01,{steer:0})
   assert.ok(trial.player.s>turn.s-400)
 }
})

test('retries discard partial laps and timing resumes on the next full lap',()=>{
 const trial=new Session(false)
 function cross(){
   trial.player.s=trial.lap*length-.1
   trial.player.v=30
   trial.time+=100
   trial.update(.01,{steer:0})
 }
 cross()
 const first=trial.last
 trial.jumpToTurn(turns[13],50,120)
 trial.jumpToTurn(turns[2],200,0)
 assert.equal(trial.player.v,0)
 cross()
 assert.deepEqual(trial.splits,[first])
 assert.equal(trial.last,first)
 assert.equal(trial.practice,false)
 assert.ok(Math.abs(trial.player.s-length)<1)
 cross()
 assert.equal(trial.lap,3)
 assert.ok(Math.abs(trial.last-100.01)<.001)
})
