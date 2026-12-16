import test from 'node:test'
import assert from 'node:assert/strict'
import { Session, format, rearLight } from '../src/racing.js'
import { vehicles } from '../src/vehicles.js'
import { length, turns, sample, roadEdge, lineOffset, gridOffset } from '../src/course.js'
import { boxAt,boxX,serviceTime,pitLimit } from '../src/pit.js'
import { buildings } from '../src/facilities.js'
import { margin, pitApron, pitDistance, pitOuter, smooth } from '../src/terrain.js'
import { drivingView } from '../src/camera.js'

// Test driver requests the required stop and brakes on the HUD cue.
function driveInput(game){
 if(game.race&&game.lap===2&&!game.inPit&&!game.pitRequested&&game.player.s>2*length-1100)game.togglePit()
 const {s,v,x,side,steer}=game.player
 const d=pitDistance(s)
 const pit=game.inPit||game.pitRequested&&d<0
 const aim=pit?boxX*smooth((d+565)/195)*smooth((510-d)/156):0
 const turn=sample(s+.13*v).k*v*v-5*side+7*(aim-x)
 const lock=game.spec.year?15:40+.009*v*v
 const error=turn/lock-steer
 const brake=game.inPit?!game.serviced&&boxAt-d<2.5:v>game.target(s+12)+1
 return {gas:!brake,brake,steer:Math.abs(error)<.05?0:Math.sign(error)}
}

function grade(s){
 const {dir}=sample(s)
 return dir.y/Math.hypot(dir.x,dir.z)
}
test('course closes smoothly with 14 apexes and the lidar-derived drop to Kettle Bottoms',()=>{
 assert.equal(turns.length,14)
 assert.ok(sample(length-.001).p.distanceTo(sample(0).p)<.002)
 let low=0
 for(let s=0;s<length;s++){
   if(sample(s).p.y<sample(low).p.y)low=s
   assert.ok(Math.abs(grade(s)-grade(s-1))<.002)
 }
 assert.ok(low>turns[10].s&&low<turns[11].s)
 assert.ok(Math.abs(sample(0).p.y-sample(low).p.y-171.88*.3048)<.02)
 assert.equal(turns.map(t=>Math.sign(sample(t.s).k)).join(','),'1,1,1,1,-1,-1,1,-1,1,1,1,1,-1,1')
})
test('the major climbs and descents occur in the correct parts of the lap',()=>{
 const [one,,three,,five,six,seven,eight,,ten,,twelve,thirteen,fourteen]=turns.map(t=>t.s)
 const rise=(a,b)=>sample(b).p.y-sample(a).p.y
 assert.ok(rise(one,three)<-12)
 assert.ok(grade(five-150)<-.04)
 // The valley floor is just past the apex. The climb peaks before the bridge.
 assert.ok(grade(five)<0&&Math.abs(grade(five+30))<.003)
 assert.ok(rise(five,six)>12&&rise(five,six)<14)
 assert.ok(Math.abs(grade(five+187)-.103)<.002)
 assert.ok(Math.abs(grade(six))<.01)
 assert.ok(rise(seven,eight)<-12&&rise(eight,ten)<-7)
 assert.ok(rise(twelve,thirteen)>10)
 assert.ok(Math.abs(grade(fourteen+324)-.123)<.002)
})
test('building footprints including roofs stay outside the circuit and pit apron',()=>{
 for(let s=0;s<length;s++){
   const {p,right}=sample(s)
   const d=pitDistance(s)
   const left=-margin(s,-1),limit=Math.max(margin(s,1),pitApron(d)?pitOuter(d):0)
   for(const [x,z,w,l] of buildings){
     // Separating axes for the road cross-section and the roof rectangle.
     const dx=x-p.x,dz=z-p.z,hx=(w+1)/2+1,hz=(l+1)/2+1
     if(Math.abs(dx*right.z-dz*right.x)>hx*Math.abs(right.z)+hz*Math.abs(right.x))continue
     const outside=(a,b,r)=>a-b>Math.max(left*r,limit*r)||a+b<Math.min(left*r,limit*r)
     assert.ok(outside(dx,hx,right.x)||outside(dz,hz,right.z),`Building ${x},${z} at ${s} m`)
   }
 }
})
test('both cameras track part of the slope and stay continuous over the stripe',()=>{
 for(const cockpit of [true,false])for(const aspect of [16/9,9/16]){
   const view=s=>drivingView({player:{s,x:0,side:0,v:55}},cockpit,aspect)
   function pitch(s){
     const {pos,aim}=view(s)
     const d=aim.sub(pos)
     return d.y/Math.hypot(d.x,d.z)
   }
   const difference=pitch(2520)-pitch(926)
   const slopeChange=grade(2520)-grade(926)
   assert.ok(difference>slopeChange*.25&&difference<slopeChange*.6)
   assert.ok(view(length-.001).pos.distanceTo(view(0).pos)<.002)
   assert.ok(Math.abs(pitch(length-.001)-pitch(0))<.00001)
 }
})
test('time trial continues across the line and keeps last lap',()=>{
 const s=new Session(false)
 assert.equal(s.bots.length,0)
 for(let i=0;i<70000&&s.lap<3;i++)s.update(.01,driveInput(s))
 assert.equal(s.lap,3)
 assert.equal(s.last,s.splits[1])
 assert.equal(format(102.456),'1:42.456')
})
test('grid revs rise without moving the car or triggering an early start',()=>{
 const game=new Session(true)
 const grid=game.player.s
 game.revOnGrid(.1)
 const initial=game.startRevs
 assert.ok(initial>0&&initial<1)
 for(const elapsed of [.45,1,2.5,4,5]){
   game.revOnGrid(elapsed)
   assert.equal(game.startRevs,1)
 }
 assert.equal(game.player.s,grid)
 assert.equal(game.player.v,0)
 assert.equal(game.falseStart,false)
 for(let i=0;i<60;i++)game.update(.01,{steer:0,gas:true})
 assert.equal(game.startRevs,0)
 assert.ok(game.player.v>0)
})
test('early throttle lurches, stalls only the player, then power ramps up automatically',()=>{
 const early=new Session(true),clean=new Session(true)
 const gas={gas:true,steer:0}
 early.falseStart=true
 const grid=early.player.s
 early.revOnGrid(5)
 for(let i=0;i<40;i++){
   early.update(.01,{steer:0})
   if(i===19)assert.ok(early.player.v>2&&!early.stalled)
 }
 const stopped=early.player.s
 assert.ok(stopped>grid+.5&&stopped<grid+1)
 assert.ok(early.stalled)
 assert.equal(early.startRevs,0)
 for(let i=0;i<119;i++){
   early.update(.01,gas)
   clean.update(.01,gas)
 }
 assert.equal(early.player.s,stopped)
 assert.equal(early.player.v,0)
 assert.ok(clean.player.s>grid)
 assert.equal(clean.launchPower,1)
 assert.ok(early.bots[0].v>0)
 for(let i=0;i<41;i++)early.update(.01,gas)
 assert.ok(Math.abs(early.launchPower-.5)<.001)
 assert.ok(early.player.v>0&&early.player.v<early.spec.power*.2)
 for(let i=0;i<41;i++)early.update(.01,gas)
 assert.equal(early.launchPower,1)
})

test('full throttle alone runs off the course',()=>{
 const game=new Session(true)
 for(let i=0;i<3000&&!game.player.damage;i++)game.update(.01,{gas:true,steer:0})
 assert.ok(game.player.damage>0)
 assert.equal(game.lap,1)
})
test('steering and braking can win',()=>{
 const game=new Session(true,vehicles[0],'normal',()=>.5)
 for(let i=0;i<100000&&!game.ended;i++)game.update(.01,driveInput(game))
 assert.equal(game.splits.length,3)
 assert.equal(game.penalty,0)
 assert.equal(game.rank,1)
 assert.ok(game.splits.every(lap=>lap>70&&lap<140))
})

test('manual pit steering takes the car past the wall and over the timing line exactly once',()=>{
 for(const race of [false,true]){
   const game=new Session(race),p=game.player
   game.togglePit()
   for(let i=0;i<36000&&p.s<length+580;i++){
     game.update(.01,driveInput(game))
     const d=p.s-length
     if(d>=-398&&d<348){
       assert.ok(game.inPit)
       assert.ok(p.x>9.4&&p.x<19.4)
       assert.ok(p.v<=pitLimit+.25)
     }
   }
   assert.equal(game.stops,1)
   assert.ok(p.s>=length+580)
   assert.equal(game.lap,2)
   assert.equal(game.inPit,false)
   assert.equal(game.pitRequested,false)
   assert.ok(Math.abs(p.x)<6)
 }
})
test('a cancelled pit request leaves the car on the racing surface',()=>{
 const game=new Session(false)
 game.player.s=length-650
 game.togglePit();game.togglePit()
 for(let i=0;i<1200;i++)game.update(.01,driveInput(game))
 assert.equal(game.inPit,false)
 assert.ok(game.player.s>length)
})

test('manual entry and late requests get a full stationary tire change and repair',()=>{
 for(const manual of [true,false]){
   const game=new Session(false,vehicles[0],'normal',()=>.5),p=game.player
   Object.assign(p,{s:length-518,v:41,x:6,steer:0,wear:.7,damage:.4})
   if(!manual)game.togglePit()
   game.update(.01,{gas:true,steer:0})
   assert.ok(game.inPit)
   let held=0,parked
   for(let i=0;i<3000&&!game.stops;i++){
     game.update(.01,driveInput(game))
     if(game.service){
       held+=.01
       assert.equal(p.v,0)
       assert.ok(Math.abs(p.s-length-boxAt)<=1.25&&Math.abs(p.x-boxX)<=1.25)
       parked??=[p.s,p.x,p.wear]
       assert.deepEqual([p.s,p.x,p.wear],parked)
       assert.equal(p.damage,.4)
       assert.ok(p.wear>=.7)
       assert.ok(p.braking)
     }
   }
   assert.ok(Math.abs(held-serviceTime)<.02)
   assert.equal(game.stops,1)
   assert.equal(p.damage,0)
   assert.equal(p.wear,0)
   game.update(.01,{gas:true,steer:0})
   assert.ok(p.v>0)
 }
})
test('runoff reaches the actual gravel trap, a hard impact spins the car then returns control',()=>{
 const game=new Session(false),p=game.player
 Object.assign(p,{s:2358,x:17,v:56,side:10})
 game.update(.01,{gas:true,steer:0})
 assert.equal(p.surface,'Gravel')
 assert.ok(p.x>17&&p.v<56&&!p.damage)
 p.x=margin(p.s,1)-1.15
 game.update(.01,{gas:true,steer:0})
 assert.ok(p.crash>0&&p.damage>0&&p.v<30)
 for(let i=0;i<160;i++)game.update(.01,{gas:true,steer:-1})
 assert.equal(p.crash,0)
 assert.ok(p.steer<0&&p.v>0)
})
test('brake lights follow pedal input and opponents braking independently',()=>{
 const game=new Session(true),p=game.player,b=game.bots[0]
 Object.assign(b,{s:2320,v:83})
 game.update(.01,{gas:true,steer:0})
 assert.ok(b.braking&&!p.braking)
 game.update(.01,{brake:true,steer:0})
 assert.ok(p.braking)
 game.update(.01,{steer:0})
 assert.ok(!p.braking)
})

test('the painted width varies smoothly and the driving surface follows the pavement',()=>{
 const game=new Session(false)
 assert.ok(Math.abs(2*lineOffset(0)-9.4)<.01)
 assert.ok(Math.abs(2*lineOffset(1950)-8.8)<.05)
 assert.ok(gridOffset+1.5<lineOffset(0))
 for(let s=0;s<length;s+=2){
   const r=roadEdge(s)
   assert.ok(r>4.5&&r<4.95)
   assert.ok(Math.abs(r-roadEdge(s-2))<.02)
   assert.ok(r<margin(s,-1)&&r<margin(s,1))
 }
 for(const [s,verge] of [[120,"Grass"],[1950,"Grass"],[3800,""],[5200,""]]){
   for(const distance of [-.02,.02]){
     Object.assign(game.player,{s,x:-(roadEdge(s)+distance)})
     game.update(.01,{steer:0})
     assert.equal(game.player.surface,distance>0?verge:'')
   }
 }
})
for(const spec of vehicles.filter(v=>v.year))test(spec.name+' can race, brake and pit on the narrower course',()=>{
 const race=new Session(true,spec,'normal',()=>.5),p=race.player
 for(let i=0;i<90000&&!race.ended;i++){
   race.update(.01,driveInput(race))
   assert.ok(p.v<=spec.top)
 }
 assert.equal(race.splits.length,3)
 assert.ok(race.rank<=3)
 const trial=new Session(false,spec)
 Object.assign(trial.player,{s:length-630,v:40,wear:.5})
 trial.togglePit()
 for(let i=0;i<8000&&trial.player.s<length+580;i++)trial.update(.01,driveInput(trial))
 assert.equal(trial.stops,1)
 assert.equal(trial.inPit,false)
 assert.equal(trial.lap,2)
 assert.ok(trial.player.wear<.02)
})

test('an unsteered car runs straight through a bend on every difficulty',()=>{
 const offsets=['easy','normal','hard'].map(level=>{
   const game=new Session(false,vehicles[0],level)
   Object.assign(game.player,{s:680,v:35})
   for(let i=0;i<45;i++)game.update(.01,{steer:0})
   return -game.player.x
 })
 assert.ok(offsets[0]>1)
 assert.equal(offsets[0],offsets[1])
 assert.equal(offsets[0],offsets[2])
})

test('curbs and paved runoff preserve speed while two wheels on grass add light drag',()=>{
 for(const spec of vehicles){
   function coast(s,x){
     const game=new Session(false,spec)
     Object.assign(game.player,{s,x,v:30})
     game.update(.01,{steer:0})
     return game.player.v
   }
   const speed=coast(710,0)
   assert.equal(coast(710,-9.9),speed)
   assert.equal(coast(710,roadEdge(710)-.1),speed)
   assert.ok(coast(710,-12.2)<speed)
   const half=speed-coast(1950,-roadEdge(1950))
   const full=speed-coast(1950,-roadEdge(1950)-1.3)
   assert.ok(half>0&&half<full*.2)
 }
})

test('crossing either grass edge changes speed and steering smoothly and allows recovery',()=>{
 for(const sign of [-1,1]){
   const step=offset=>{
     const game=new Session(false)
     Object.assign(game.player,{s:450,x:sign*(roadEdge(450)+offset),v:30,side:sign*2,steer:-sign})
     game.update(.01,{steer:-sign})
     return game
   }
   const a=step(-.01).player,b=step(.01).player
   assert.ok(Math.abs(a.side-b.side)<.01&&Math.abs(a.v-b.v)<.01)
   const game=step(1.4)
   for(let i=0;i<60;i++)game.update(.01,{steer:-sign})
   assert.ok(Math.abs(game.player.x)<roadEdge(game.player.s))
   assert.equal(game.player.damage,0)
 }
})

test('Formula steering taps soften with speed while release stays quick',()=>{
 function tap(spec,mph,steer){
   const game=new Session(false,spec)
   const p=game.player
   Object.assign(p,{s:450,v:mph*.44704})
   for(let i=0;i<10;i++)game.update(.01,{steer})
   const peak=p.steer*steer
   for(let i=0;i<10;i++)game.update(.01,{steer:0})
   assert.ok(Math.abs(p.steer*steer/peak-Math.exp(-.9))<1e-9)
   return peak
 }
 const baseline=1-Math.exp(-.9)
 for(const spec of vehicles)for(const steer of [-1,1]){
   assert.ok(Math.abs(tap(spec,70,steer)-baseline)<1e-9)
   if(spec.year){
     assert.ok(Math.abs(tap(spec,100,steer)-baseline)<1e-9)
     continue
   }
   const mid=tap(spec,130,steer),fast=tap(spec,190,steer)
   assert.ok(fast<mid&&mid<baseline)
   assert.ok(fast>.55*baseline&&fast<.65*baseline)
 }
})

test('front grip limits turning and countersteering catches rear slip under braking',()=>{
 const run=(steer,brake)=>{
   const game=new Session(false,vehicles[0],'hard')
   Object.assign(game.player,{s:450,v:36,steer})
   for(let i=0;i<32;i++)game.update(.01,{steer,brake})
   return game
 }
 const full=run(1,false).player,partial=run(.95,false).player
 assert.ok(full.side>10&&Math.abs(full.side-partial.side)<.1)
 const caught=run(1,true),uncaught=run(1,true)
 assert.ok(caught.player.slip>.05&&full.slip===0)
 for(let i=0;i<24;i++){
   caught.update(.01,{steer:-1})
   uncaught.update(.01,{steer:0})
 }
 assert.ok(caught.player.slip<uncaught.player.slip*.8)
})

test('both F1 cars share handling and stay out of the road grid',async()=>{
 const {formula,redBull,roadRival}=await import('../src/vehicles.js')
 const a=new Session(true,formula),b=new Session(true,redBull)
 assert.equal(b.target,a.target)
 assert.equal(b.spec.number,'3')
 for(let i=0;i<14;i++)assert.ok(roadRival(i).year)
 for(let i=0;i<750;i++){
   const input={gas:true,steer:i>550?.2:0}
   a.update(.01,input);b.update(.01,input)
 }
 assert.equal(a.player.s,b.player.s)
 assert.equal(a.player.x,b.player.x)
})

test('each road car races the other seven models',async()=>{
 const {roadCars,roadRival}=await import('../src/vehicles.js')
 for(const player of roadCars){
   const field=Array.from({length:7},(_,i)=>roadRival(i,player))
   assert.deepEqual(new Set([player,...field]),new Set(roadCars))
 }
})

test('power oversteer builds progressively, costs speed and wears the tires',()=>{
 const run=(difficulty,steer)=>{
   const game=new Session(false,vehicles[0],difficulty)
   Object.assign(game.player,{s:450,v:30,steer})
   for(let i=0;i<35;i++)game.update(.01,{steer,gas:true})
   return game
 }
 const easy=run('easy',1).player,normal=run('normal',1),hard=run('hard',1).player
 const p=normal.player,clean=run('normal',.35).player
 assert.ok(easy.slip<p.slip&&p.slip<hard.slip)
 assert.ok(p.slip>.08&&p.skid>.2)
 assert.ok(clean.skid===0&&clean.v>p.v&&clean.wear<p.wear)
 for(let i=0;i<20;i++)normal.update(.01,{steer:-1})
 assert.ok(Math.abs(p.slip)<.04)
})

test('tire trails distinguish grass, gravel, paved runoff and the pit apron',async()=>{
 const {trackMaterial}=await import('../src/trails.js')
 assert.equal(trackMaterial(450,-roadEdge(450)+.2),'rubber')
 assert.equal(trackMaterial(450,-roadEdge(450)-.2),'grass')
 assert.equal(trackMaterial(710,roadEdge(710)+.85),'rubber')
 assert.equal(trackMaterial(710,-8),'rubber')
 assert.equal(trackMaterial(710,-12),'gravel')
 assert.equal(trackMaterial(710+length,-12),'gravel')
 assert.equal(trackMaterial(0,12),'rubber')
})

test('every car can turn a full circle either way under manual steering',()=>{
 for(const spec of vehicles)for(const steer of [-1,1]){
   const game=new Session(false,spec),p=game.player
   p.s=450
   let warned=false
   for(let i=0;i<1000;i++){
     const prev=p.s
     game.update(.01,{steer,gas:p.v<6})
     if(game.wrongWay){
       warned=true
       assert.ok(p.s<prev)
     }
     if(p.heading*steer>=2*Math.PI)break
   }
   assert.ok(p.heading*steer>=2*Math.PI&&warned&&!game.wrongWay,spec.id)
   assert.equal(p.damage,0)
 }
})

test('both cameras face backwards and recrossing the start cannot reset timing',()=>{
 const game=new Session(false),p=game.player
 Object.assign(p,{v:10,heading:Math.PI})
 game.update(.01,{steer:0})
 assert.ok(game.wrongWay&&p.s<0)
 for(const seat of [true,false]){
   const {pos,aim}=drivingView(game,seat,1.6)
   assert.ok(aim.sub(pos).dot(sample(p.s).dir)<0)
 }
 p.heading=0
 game.update(.02,{steer:0,gas:true})
 assert.ok(p.s>0&&!game.wrongWay)
 assert.equal(game.lapStart,0)
 assert.equal(game.lap,1)
 game.togglePit()
 Object.assign(p,{s:-520,heading:Math.PI})
 game.update(.01,{steer:0})
 assert.ok(game.wrongWay&&!game.inPit&&game.pitRequested)
})

test('pit flashing overrides braking for player and rivals in both fields',()=>{
 for(const spec of [vehicles[0],vehicles[2]]){
   const game=new Session(true,spec)
   game.inPit=true
   for(const d of [game.player,...game.bots]){
     d.inPit=true
     game.time=.1
     assert.equal(rearLight(game,d),true)
     d.braking=true
     game.time=.4
     assert.equal(rearLight(game,d),false)
   }
 }
})

test('rival lights hold through brief speed changes and Formula lights pulse on lift',()=>{
 const game=new Session(true,vehicles[2]),b=game.bots[0]
 b.s=410;b.v=40
 game.target=()=>20
 game.update(.01,{steer:0})
 game.target=()=>55
 for(let i=0;i<25;i++){
   game.update(.01,{steer:0})
   assert.ok(rearLight(game,b))
 }
 for(let i=0;i<15;i++)game.update(.01,{steer:0})
 assert.ok(!rearLight(game,b))
 const race=new Session(true)
 race.player.v=50
 race.target=()=>20
 Object.assign(race.bots[0],{s:450,v:60})
 for(let i=1;i<=45;i++){
   race.update(.01,{steer:0})
   if([10,25,45].includes(i))for(const d of [race.player,race.bots[0]])
     assert.equal(rearLight(race,d),i!==25)
 }
})
