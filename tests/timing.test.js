import test from 'node:test'
import assert from 'node:assert/strict'
import {Session} from '../src/racing.js'
import {vehicles} from '../src/vehicles.js'
import {raceOrder,defaultInitials} from '../src/timing.js'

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
