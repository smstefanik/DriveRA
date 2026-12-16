import {length} from '../src/course.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {Session} from '../src/racing.js'
import {vehicles} from '../src/vehicles.js'
import {raceOrder,defaultInitials,classification} from '../src/timing.js'

test('tower follows passes, first crossings and pit stops',()=>{
 const race=new Session(true),order=raceOrder(race)
 const rival=race.bots[0]
 assert.equal(order().at(-1).car,race.player)
 rival.s=0
 race.time=1
 order()
 rival.s=100
 race.player.s=55
 race.time=3
 assert.equal(order()[1].gap,'+0.900')
 race.player.s=120
 race.time=4
 assert.equal(order()[0].car,race.player)
 assert.equal(order()[1].gap,'+1.000')
 race.inPit=true
 assert.equal(order()[0].gap,'PIT')
})

test('adjusted finish time takes precedence over track position',()=>{
 const race=new Session(true)
 race.player.finish=380
 race.bots[0].finish=357.5
 const rows=raceOrder(race)()
 assert.equal(rows[race.rank-1].car,race.player)
 assert.equal(rows[1].gap,'+22.500')
})

test('leaderboard defaults follow the selected car',()=>{
 for(const spec of vehicles){
   assert.equal(defaultInitials(spec),({formula:'PIA',redbull:'VER'})[spec.id]||'STE')
 }
})

test('victory music follows the winning entry regardless of custom initials',()=>{
 for(const [i,max] of [false,true,false].entries()){
   const race=new Session(true,vehicles[i])
   race.player.finish=300
   assert.equal(classification(race,max?'ABC':'VER')[0].max,max)
   race.bots[0].finish=299
   assert.equal(classification(race)[0].max,i===0)
 }
})

test('coasting preserves results and shows rivals before the penalty time jump',()=>{
 const race=new Session(true)
 race.splits=[100,100]
 race.time=301
 race.penalty=60
 race.player.s=3*length-.1
 race.player.v=60
 race.bots[0].s=race.player.s-30
 race.bots[0].v=50
 race.update(.01,{steer:0})
 const order=classification(race),finish=race.player.finish
 assert.equal(order[0].max,true)
 assert.ok(race.runout.bots[0].s<race.runout.player.s)
 const scene=race.coast(4)
 assert.equal(scene.donutCenter,undefined)
 assert.ok(scene.coastComplete)
 assert.ok(scene.player.s>race.player.s&&scene.player.v<race.player.v)
 assert.equal(race.player.finish,finish)
 assert.deepEqual(classification(race),order)
})

test('only the classified winner does two donuts beyond the line before the podium',()=>{
 const race=new Session(true)
 race.splits=[100,100]
 race.time=301
 race.player.s=3*length-.1
 race.player.v=60
 race.bots[0].s=race.player.s-8
 race.bots[0].v=60
 race.update(.01,{steer:0})
 const finish={...race.player},order=classification(race)
 const scene=race.coast(3)
 assert.ok(scene.donutCenter>3*length)
 for(let i=1;i<=104;i++){
   race.coast(.05)
   const p=scene.player
   assert.ok(Math.abs(Math.hypot(p.s-scene.donutCenter,p.x)-2.6)<1e-6)
   assert.ok(p.s>3*length&&p.burnout>0)
   assert.ok(scene.bots[0].s<scene.donutCenter-6)
   if(i<104)assert.equal(scene.coastComplete,false)
 }
 assert.ok(Math.abs(scene.player.heading-4*Math.PI)<1e-6)
 assert.ok(race.coast(.01).coastComplete)
 assert.deepEqual(race.player,finish)
 assert.deepEqual(classification(race),order)
})
