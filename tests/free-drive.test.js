import test from 'node:test'
import assert from 'node:assert/strict'
import {FreeDrive,lotFrame} from '../src/free-drive.js'
import {vehicles} from '../src/vehicles.js'

function drive(session,input,steps){
 for(let i=0;i<steps;i++)session.update(.01,{steer:0,...input})
}
test('every car crosses the sidewalk and breaks the doors and stops at concessions, backs out and turns freely',()=>{
 for(const car of vehicles){
   const game=new FreeDrive(car),p=game.player
   drive(game,{gas:true},800)
   assert.ok(game.doors[0].age>0)
   assert.ok(Math.abs(p.z-(-20+car.length/2))<.04)
   assert.ok(lotFrame(p,car).p.y>.12)
   assert.equal(p.v,0)
   drive(game,{brake:true},480)
   assert.ok(p.reverse&&p.z>15)
   drive(game,{gas:true},150)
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

test('each car can break through, turn down either hall and exit to the parking lot',()=>{
 for(const car of vehicles)for(const side of [-1,1]){
   const game=new FreeDrive(car),p=game.player
   const goal=side<0?77:51
   for(let i=0;i<2600&&side*p.x<goal;i++){
     const steer=p.z>-10?0:Math.max(-1,Math.min(1,(side*Math.PI/2-p.yaw)*6))
     game.update(.01,{gas:game.doors[0].age===null||p.v<5,steer})
   }
   assert.ok(side*p.x>=goal,car.id+' exit '+side)
   assert.ok(p.z< -10&&p.z> -24)
   assert.equal(game.doors[0].age,2)
   assert.equal(game.brokenCount,2)
   const exit=game.doors[side<0?1:2]
   assert.ok(exit.age>0)
   assert.equal(exit.direction,1)
   assert.equal(game.doors[side<0?2:1].age,null)
   assert.equal(new FreeDrive(car).doors[0].age,null)
 }
})

test('either side can be entered from outdoors without breaking the front doors',()=>{
 for(const side of [-1,1]){
   const game=new FreeDrive(vehicles[2])
   Object.assign(game.player,{x:side<0?-79:53,z:-17,yaw:-side*Math.PI/2})
   drive(game,{gas:true},185)
   assert.equal(game.brokenCount,1)
   assert.equal(game.doors[0].age,null)
   assert.equal(game.doors[side<0?1:2].direction,-1)
   drive(game,{brake:true},500)
   assert.equal(game.brokenCount,1)
   assert.ok(new FreeDrive(game.spec).doors.every(d=>d.age===null))
 }
})

for(const [kind,x,z] of [['sign',13,3.7],['globe',5.6,5],['lot',-10,34]]){
 test(kind+' falls on impact, settles, stays down on a second pass and resets',()=>{
   const game=new FreeDrive(vehicles[2]),p=game.player
   Object.assign(p,{x,z:z+5,v:9})
   drive(game,{},40)
   const down=game.fallen.filter(Boolean)
   assert.equal(down.length,1)
   const post=down[0]
   assert.ok(Math.cos(post.angle)<-.99&&post.tilt>0&&post.tilt<Math.PI/2)
   assert.ok(p.v>0&&p.cooldown>0)
   drive(game,{},350)
   assert.equal(post.tilt,Math.PI/2)
   assert.equal(post.omega,0)
   Object.assign(p,{x,z:z+5,v:9,cooldown:0})
   drive(game,{},65)
   assert.ok(p.z<z&&p.v>8&&p.cooldown===0)
   assert.ok(new FreeDrive(game.spec).fallen.every(v=>v===null))
 })
}
test('reversing topples the light away from the rear bumper',()=>{
 const game=new FreeDrive(vehicles[2])
 Object.assign(game.player,{x:-10,z:29,reverse:true,v:6})
 drive(game,{brake:true},65)
 const [lamp]=game.fallen.filter(Boolean)
 assert.ok(Math.cos(lamp.angle)>.99)
})

test('free drive caps reverse at 50 mph',()=>{
 const game=new FreeDrive(vehicles[0])
 Object.assign(game.player,{z:12,reverse:true,v:22.3})
 drive(game,{brake:true},10)
 assert.ok(Math.abs(game.player.v-22.352)<1e-6)
})
