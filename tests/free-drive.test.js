import test from 'node:test'
import assert from 'node:assert/strict'
import {FreeDrive,lotFrame} from '../src/free-drive.js'
import {vehicles} from '../src/vehicles.js'

function drive(session,input,steps){
 for(let i=0;i<steps;i++)session.update(.01,{steer:0,...input})
}
test('every car crosses the sidewalk and stops at the entrance, backs out and turns freely',()=>{
 for(const car of vehicles){
   const game=new FreeDrive(car),p=game.player
   drive(game,{gas:true},600)
   assert.ok(p.z>=.5+car.length/2-.001&&p.z<3.6)
   assert.ok(lotFrame(p,car).p.y>.12)
   assert.equal(p.v,0)
   drive(game,{brake:true},300)
   assert.ok(p.reverse&&p.z>15)
   drive(game,{gas:true,steer:1},200)
   assert.ok(p.x>0&&p.yaw>0)
   assert.deepEqual(game.bots,[])
   assert.equal(game.lap,undefined)
 }
})
test('parked cars stay solid and reversing clears the perimeter curb',()=>{
 const game=new FreeDrive(vehicles[2]),p=game.player
 Object.assign(p,{x:21,z:23})
 drive(game,{gas:true},300)
 assert.ok(p.z>12&&p.z<14)
 drive(game,{brake:true},1200)
 assert.ok(p.z>76&&p.z<81)
 assert.equal(p.v,0)
})
test('the front axle climbs a raised island before the rear, then returns to pavement',()=>{
 const game=new FreeDrive(vehicles[2]),p=game.player
 Object.assign(p,{x:30,z:27})
 const frame=lotFrame(p,game.spec)
 assert.ok(frame.dir.y>0&&frame.p.y>0&&frame.p.y<.17)
 drive(game,{gas:true},180)
 assert.ok(p.z<19&&p.v>0)
 assert.equal(lotFrame(p,game.spec).p.y,0)
})
