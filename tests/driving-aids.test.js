import test from 'node:test'
import assert from 'node:assert/strict'
import {Session} from '../src/racing.js'
import {drivingView} from '../src/camera.js'
import {presets,assistedInput,steeringResponse,straightCorrection} from '../src/driving-aids.js'
import {turns,sample} from '../src/course.js'
import {formula,roadCars} from '../src/vehicles.js'

const neutral={steer:0,gas:false,brake:false}
test('straight assist settles drift without changing lanes or steering the bends',()=>{
 const game=new Session(false)
 game.aids=presets.Casual
 const p=game.player
 Object.assign(p,{x:2,v:60,heading:.03,side:1.8})
 for(let i=0;i<120;i++)game.update(.01,neutral)
 assert.ok(Math.abs(p.side)<.01)
 assert.ok(p.x>2&&p.x<2.5)
 const straight=()=>straightCorrection(p,0,2,0,40)
 p.side=2
 assert.ok(straight()<0)
 assert.equal(straightCorrection(p,sample(turns[0].s).k,2,10,40)+0,0)
 for(const change of [{steer:.25},{reverse:true},{crash:1},{surface:'Grass'}]){
   assert.equal(straightCorrection({...p,...change},0,2,0,40)+0,0)
 }
})
test('automatic throttle waits for GO and yields to manual braking, reverse and pits',()=>{
 const game=new Session(true)
 game.aids=presets.Casual
 assert.equal(assistedInput(game,neutral,false).gas,false)
 assert.equal(assistedInput(game,neutral,true).gas,true)
 assert.equal(assistedInput(game,{...neutral,brake:true},true).gas,false)
 game.inPit=true
 assert.equal(assistedInput(game,neutral,true).gas,false)
 game.inPit=false
 game.player.reverse=true
 assert.equal(assistedInput(game,neutral,true).gas,false)
})
test('braking follows track curvature and vehicle grip, leaving the main straight open',()=>{
 for(const car of [formula,...roadCars]){
   const game=new Session(false,car)
   game.aids=presets.Casual
   const p=game.player
   p.v=car.top*.93
   assert.equal(assistedInput(game,neutral,true).gas,true,car.name)
   p.s=turns[4].s-p.v*.22
   assert.equal(assistedInput(game,neutral,true).pressure,1)
   game.aids=presets.Sport
   assert.equal(assistedInput(game,neutral,true).pressure,.42)
   game.aids=presets.Simulation
   assert.deepEqual(assistedInput(game,neutral,true),neutral)
 }
})
test('steering softens with speed while keeping full lock and adjustable sensitivity',()=>{
 assert.ok(steeringResponse(.5,80,100)<steeringResponse(.5,10,100))
 assert.ok(steeringResponse(.5,80,70)<steeringResponse(.5,80,130))
 assert.equal(steeringResponse(-1,90,70),-1)
})
test('higher chase keeps both the original chase and cockpit available',()=>{
 const game=new Session(false)
 const view=(seat,high)=>drivingView(game,seat,2,high)
 assert.ok(view(false,true).pos.y>view(false,false).pos.y+2)
 assert.deepEqual(view(true,true),view(true,false))
})
test('full and partial braking slow the same Turn One approach progressively',()=>{
 function apexSpeed(aids){
   const game=new Session(false)
   game.aids=aids
   const p=game.player
   p.s=turns[0].s-300
   p.v=85
   while(p.s<turns[0].s&&game.time<12){
     // Keep the test rig aligned to isolate braking from driver steering.
     p.heading=p.side=p.x=0
     const input=assistedInput(game,{...neutral,gas:true},true)
     game.update(.01,input)
     assert.ok(!p.reverse)
   }
   assert.ok(p.s>=turns[0].s)
   return p.v
 }
 const full=apexSpeed(presets.Casual),partial=apexSpeed(presets.Sport)
 assert.ok(full>30&&full<partial)
 assert.ok(partial<apexSpeed(presets.Simulation))
})
