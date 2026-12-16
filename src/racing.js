import {straightCorrection} from './driving-aids.js'
import {strikeMarkers} from './markers.js'
import {rearSlip,reverseLimit} from './handling.js'
import {formula,roadRival} from './vehicles.js'
import {enterPit,pitStep,rivalPit,pitPenalty} from './pit.js'
import {pitDistance,pavement,smooth,margin,pitApron,pitBarrier,pitOuter,pitWall} from './terrain.js'
import {length,wrap,clamp,sample,gridOffset,roadEdge} from './course.js'
const brakeTime=3,donutPeriod=2.6,donutRadius=2.6
const donutSpeed=2*Math.PI*donutRadius/donutPeriod

// Approach the circle along its tangent, then slide the rear out for two turns.
// Only the runout copy moves. The finish time and classification stay frozen.
function donutCenter(start){return start.s+brakeTime*(start.v+donutSpeed)/2}
function victoryDonuts(scene,start,t){
 const p=scene.player
 const u=Math.min(1,t/brakeTime)
 const center=donutCenter(start)
 p.heading=(start.heading||0)*(1-smooth(u))
 p.x=start.x+(-donutRadius-start.x)*smooth(u)
 p.v=start.v+(donutSpeed-start.v)*u
 p.s=start.s+brakeTime*u*(start.v+p.v)/2
 p.braking=u<1&&start.v>donutSpeed
 p.reverse=false
 if(u<1)return
 scene.donutCenter=center
 const angle=2*Math.PI*(t-brakeTime)/donutPeriod
 p.s=center+donutRadius*Math.sin(angle)
 p.x=-donutRadius*Math.cos(angle)
 p.heading=angle
 p.burnout=p.skid=smooth((t-brakeTime)/.35)
 p.slip=.65*p.skid
 p.steer=-.72*p.skid
 p.surface=''
}

const lurchTime=.4,stallTime=1.2,recoveryTime=.8
const n=1800,step=length/n
// Local speed references from apex radius. Propagate braking distances
// backwards so the drivers prepare for changes in curvature before turn-in.
function speedProfile(maxSpeed,grip,braking){
 const limits=Array.from({length:n},(_,i)=>{
   const curve=Math.abs(sample(i*step).k)
   return Math.min(maxSpeed,Math.sqrt(grip/(curve+.0001)))
 })
 for(let i=n*2-1;i>=0;i--)limits[i%n]=Math.min(limits[i%n],Math.sqrt(limits[(i+1)%n]**2+step*2*braking))
 return s=>limits[Math.floor(wrap(s)/step)%n]
}
export const target=speedProfile(91,54,22)
export const gear=v=>1+[22,32,43,53,63,74,84].filter(x=>v>x).length
export function revs(v){
 const g=gear(v)
 return clamp((v-[0,22,32,43,53,63,74,84][g-1])/(g===1?22:10),0,1)
}
export function format(t){
 const ms=Math.floor(t*1000)
 return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+String(ms%1000).padStart(3,'0')
}
function driver(s,x,pace){
 return {s,x,pace,reverse:false,v:0,side:0,lightUntil:0,skid:0,slip:0,steer:0,finish:0,braking:false,wear:0,damage:0,crash:0,cooldown:0,surface:''}
}
// Keep the direction of travel when the lateral velocity changes on impact.
function rebound(p){
 const angle=Math.asin(clamp((p.reverse?-p.side:p.side)/Math.max(.01,p.v),-1,1))
 p.heading=Math.cos(p.heading)<0?Math.PI-angle:angle
}
export function rearLight(session,d){
 if(session.free)return d.braking
 if(d===session.player?session.inPit:d.inPit)return session.time%0.6<0.3
 if(!session.spec.year)return d.v>1&&session.time<d.lightUntil&&session.time%0.36<0.18
 return d.braking
}
function contact(p,side,severity){
 if(p.cooldown>0)return
 p.impactSide=side
 p.cooldown=1.6
 p.damage=clamp(p.damage+severity*.27,0,1)
 p.wear=clamp(p.wear+severity*.07,0,1)
 p.v*=1-.66*severity
 p.side=-side*Math.min(p.v*.65,3+severity*6)
 rebound(p)
 p.slip=p.skid=0
 p.crash=severity>.55?1.35:0
}

const handling={
 easy:{slide:.23},
 normal:{slide:.65},
 hard:{slide:1}
}

function surfaceGrip(p,spec){
 const {edge,gravel}=pavement(p.s,Math.sign(p.x))
 const offset=Math.abs(p.x)-edge
 // Fade each side in over a tire width. The pair still on asphalt
 // carries most of the load on grass, but gravel still bites immediately.
 const halfTrack=spec.width*.41
 const outside=smooth(.5+(offset+halfTrack)/.2)
 const inside=smooth(.5+(offset-halfTrack)/.2)
 const loose=gravel?(outside+inside)*.5:.1*outside+.9*inside
 p.surface=offset>0?(gravel?'Gravel':'Grass'):''
 return {loose,gravel:gravel?loose:0,grip:1-(gravel?.66:.48)*loose}
}

function drive(p,k,gas,brake,dt,spec,assist,surface,angle,d,inPit,straight){
 const {loose,gravel}=surface
 const traction=(1-.19*p.wear)*surface.grip
 const road=!!spec.year,v=p.v
 const grip=(road?12*spec.grip+.0009*v*v:31+.009*v*v)*traction
 // Track-relative velocity. Subtract the rotation of the road from the
 // actual change in travel direction. A straight wheel
 // keeps the world heading through a bend.
 const load=k*v*v*Math.cos(angle)/clamp(1-p.x*k,.75,1.35)
 const steeringRatio=.42+.34*clamp((16-v)/8,0,1)
 const lock=Math.min(v*v*steeringRatio/spec.base,road?15:40+.009*v*v)
 const demand=p.steer*lock+(inPit?0:straightCorrection(p,k,straight,load,lock))
 const front=grip*(brake?.92:1)
 const turn=clamp(demand,-front,front)
 const loadRatio=p.steer*Math.min(1,v*v*.42/(spec.base*front))
 rearSlip(p,loadRatio,gas,brake,assist.slide,dt)
 // A small slide helps rotate the car. Beyond that the tires scrub speed.
 const lateral=clamp(turn+v*p.slip*.85,-grip,grip)
 const excess=Math.max(0,Math.abs(demand)-front)
 const drag=(loose*.35+gravel*.48)*Math.max(0,v-4)
 p.v=Math.max(0,v-dt*(drag+excess*.09+Math.abs(p.slip)*v*.24))
 const direction=p.reverse?-1:1
 p.heading=angle+direction*(lateral-load)*dt/Math.max(v,1)
 p.side=direction*p.v*Math.sin(p.heading)
 p.x+=p.side*dt
 p.wear=Math.min(1,p.wear+p.v*dt/length*(.115+.003*Math.abs(lateral)+.46*Math.abs(p.slip)+.014*excess+loose*.47))
 // Follow the actual runoff boundary, including the grass and gravel traps.
 const clearance=spec.width/2+.12
 const divided=pitBarrier(d)
 const left=divided&&inPit?pitWall+.44+clearance:-margin(p.s,-1)+clearance
 const outer=pitApron(d)&&(!divided||inPit)?Math.max(margin(p.s,1),pitOuter(d)+.26):margin(p.s,1)
 const right=outer-clearance
 if(p.x<left||p.x>right){
   const side=p.x<left?-1:1
   const severity=clamp((Math.abs(p.side)+p.v*.23)/22,.09,1)
   contact(p,side,severity)
   p.x=side<0?left+.08:right-.08
   if(p.side*side>0){p.side=0;rebound(p)}
 }
}

export class Session {
 constructor(race,spec=formula,difficulty='normal',random=Math.random){
   this.random=random
   this.penalty=0;this.requiredStop=false
   this.brokenMarkers=new Map()
   this.difficulty=difficulty
   this.spec=spec
   this.target=!spec.year?target:speedProfile(spec.top*.94,11*spec.grip,11*spec.braking)
   // Leave the straights uncapped. Reserve grip for steering during assisted braking.
   this.cornerLimit=speedProfile(spec.top*1.55,spec.year?9*spec.grip:32,spec.year?8*spec.braking:20)
   this.race=race
   this.falseStart=false
   this.gridRevs=0
   this.started=!race;this.wrongWay=false
   this.pitRequested=false;this.inPit=false
   this.service=0;this.serviced=false;this.stops=0;this.delay=0;this.lastStop=0
   this.player=driver(race?-64:0,race?gridOffset:0,1)
   this.bots=race?Array.from({length:7},(_,i)=>driver(-(i+1)*8,i%2?gridOffset:-gridOffset,.962-i*.024)):[]
   this.time=0;this.splits=[];this.lapStart=0;this.last=0;this.flash=''
 }
 jumpToTurn(turn,distance,mph){
   if(this.ended)return
   const s=this.splits.length*length+turn.s-distance
   this.player=driver(s,0,1)
   this.player.v=Math.min(this.spec.top,mph*.44704)
   this.inPit=this.pitRequested=this.serviced=this.wrongWay=false
   this.service=this.delay=0
   this.launchAt=null
   this.brokenMarkers.clear()
   this.flash=''
   if(this.race){
     if(!this.started)this.lapStart=this.time
     this.started=true
     this.falseStart=false
     this.gridRevs=0
     return
   }
   this.practice=true
   this.lapStart=this.time
 }
 togglePit(){
   if(!this.inPit)this.pitRequested=!this.pitRequested
 }
 // Free-rev on the grid without applying throttle to the wheels.
 revOnGrid(elapsed){
   this.gridRevs=clamp(elapsed/.45,0,1)
 }
 get startRevs(){
   const fade=this.falseStart?lurchTime:.55
   return this.gridRevs*clamp((fade-this.time)/(this.falseStart?.22:fade),0,1)
 }
 get stalled(){return this.falseStart&&this.time>=lurchTime&&this.launchPower===0}
 get launchPower(){
   return this.falseStart?clamp((this.time-lurchTime-stallTime)/recoveryTime,0,1):1
 }
 get rank(){return this.bots.filter(d=>this.ended?d.finish&&d.finish<this.player.finish:d.s>this.player.s).length+1}
 get lap(){return this.splits.length+1}
 get ended(){return !!this.player.finish}
 update(dt,input){
   if(this.ended)return
   this.time+=dt
   const p=this.player,prev=p.s,spec=this.spec,road=!!spec.year
   const {k,dir}=sample(p.s)
   const launch=this.launchPower
   const gas=input.gas&&!input.brake&&launch>0
   const d=pitDistance(p.s)
   p.cooldown=Math.max(0,p.cooldown-dt)
   p.crash=Math.max(0,p.crash-dt)
   if(p.heading==null)rebound(p)
   enterPit(this,d)
   if(!p.v&&!this.service&&launch>0)p.reverse=!!input.brake&&!input.gas
   p.braking=!!(p.reverse?input.gas:input.brake)
   const surface=surfaceGrip(p,spec)
   const angle=p.heading
   const power=(.65+.35*surface.grip)*spec.power*(1-.79*(p.v/spec.top)**2)*(1-.32*p.damage)
   const decel=surface.grip*(road?13*spec.braking:30+5*p.v/93)*(1-.22*p.wear)
   const before=p.v
   const accel=p.crash?-12:gas?power*launch:input.brake?-decel*(input.pressure??1):road?-1.15-p.v*.02:-3.7-p.v*.035
   if(launch===0){
     // A brief clutch bite at lights out, then coast to a dead stop.
     const progress=Math.min(1,this.time/lurchTime)
     p.v=2.8*4*progress*(1-progress)
   }else if(p.reverse){
     const reversePower=input.gas?-12:input.brake?4:-9
     p.v=clamp(before+reversePower*dt,0,this.inPit?3:reverseLimit)
     if(!p.v)p.reverse=false
   }else{
     p.v=clamp(p.v+(accel-dir.y*10*Math.cos(angle))*dt,0,spec.top*(1-.195*p.damage))
   }
   // Soften Formula turn-in from 80 to 180 mph. Keep release and reversal quick.
   const steer=p.crash?0:input.steer
   const turningIn=steer*p.steer>=0&&Math.abs(steer)>Math.abs(p.steer)
   const rate=!road&&turningIn?9-4.5*smooth((p.v*2.23694-80)/100):9
   p.steer+=(steer-p.steer)*(1-Math.exp(-dt*rate))
   if(this.inPit)pitStep(this,d,dt,input,before)
   drive(p,k,gas,input.brake,dt,spec,handling[this.difficulty],surface,angle,d,this.inPit,this.aids?.straight)
   if(p.burnout)p.skid=p.burnout
   const forward=(p.reverse?-1:1)*p.v*Math.cos(p.heading)
   this.wrongWay=!this.inPit&&!p.reverse&&forward<-(this.wrongWay ? .2 : 1)
   if(!road&&before-p.v>dt)p.lightUntil=this.time+.25
   p.s+=forward*dt/clamp(1-p.x*k,.75,1.35)
   if(!this.inPit)strikeMarkers(this)
   this.advanceBots(dt,this.time)
   if(!this.started&&prev<0&&p.s>=0){
     this.started=true
     this.lapStart=this.time-dt*p.s/(p.s-prev)
   }
   if(p.s>=this.lap*length){
     const crossing=this.time-dt*(p.s-this.lap*length)/(p.s-prev)
     // A jump is an untimed approach. Keep the same lap number at the line.
     if(this.practice){
       p.s-=length
       this.practice=false
       this.lapStart=crossing
       this.flash='Timed lap'
       return
     }
     this.last=crossing-this.lapStart
     this.splits.push(this.last);this.lapStart=crossing
     if(this.race&&this.splits.length===2&&!this.requiredStop)this.penalty=pitPenalty
     if(this.race&&this.splits.length===3){
       p.finish=crossing+this.penalty
       // Preserve the on-track scene before advancing the penalty clock.
       this.runout=Object.assign(Object.create(Session.prototype),this,{player:{...p},bots:this.bots.map(b=>({...b}))})
       // Resolve the field through the adjusted finish without making the
       // driver wait out the penalty or adding it to the raw lap splits.
       for(let now=this.time;now<p.finish;){
         const step=Math.min(.02,p.finish-now)
         now+=step
         this.advanceBots(step,now)
       }
     }
   }
 }
 coast(dt){
   const scene=this.runout
   scene.time+=dt
   const elapsed=scene.time-this.time
   const won=this.rank===1
   for(const [i,car] of [scene.player,...scene.bots].entries()){
     // Ease rivals to a stop short of the winner’s circle.
     const room=won&&i?donutCenter(this.player)-12-(i-1)*6-car.s:Infinity
     const rate=Math.max(.23,car.v/Math.max(.01,room))
     const decay=Math.exp(-rate*dt)
     car.s+=car.v*(1-decay)/rate
     car.v*=decay
     car.steer*=Math.exp(-5*dt)
     car.slip*=Math.exp(-5*dt)
     car.skid=car.side=car.crash=0
     car.braking=false
   }
   if(won)victoryDonuts(scene,this.player,elapsed)
   scene.coastComplete=elapsed>=(won?brakeTime+2*donutPeriod:4)
   return scene
 }
 advanceBots(dt,now){
   const p=this.player,spec=this.spec,road=!!spec.year,d=pitDistance(p.s)
   for(const [i,b] of this.bots.entries()){
     if(rivalPit(b,i,dt,spec))continue
     const gap=b.s-p.s
     const pace=b.pace+clamp(-gap*.00011,-.045,.055)
     const max=this.target(b.s)*pace
     const before=b.v
     const thrust=road?spec.power*(.91-i*.014-.72*(b.v/spec.top)**2):14.1-i*.26-.0012*b.v*b.v
     b.v+=clamp(max-b.v,-(road?12*spec.braking:26)*dt,thrust*dt)
     const rival=road?roadRival(i,spec):formula
     const bound=roadEdge(b.s)-rival.width/2-.07
     let aim=(i%2?2.25:-2.25)+Math.sin(b.s*.01+i*1.1)*.93
     for(const other of [p,...this.bots]){
       if(other===b||other.inPit||other===p&&(this.inPit||this.ended))continue
       const distance=other.s-b.s
       if(distance>0&&distance<19&&Math.abs(other.x-b.x)<2.42){
         aim=clamp(other.x+(b.x>=other.x?3:-3),-bound,bound)
         if(distance<6)b.v=Math.min(b.v,other.v)
       }
     }
     // Speed targets are sampled every few metres. Bridge the short
     // coasting intervals between successive braking steps.
     if(before-b.v>dt)b.lightUntil=now+.32
     b.braking=now<b.lightUntil
     b.x+=clamp(aim-b.x,-3.8*dt,3.8*dt)
     b.s+=b.v*dt
     if(b.s>=3*length&&!b.finish)b.finish=now-(b.s-3*length)/b.v
     if(this.ended)continue
     const dx=p.x-b.x,ds=wrap(p.s-b.s+length/2)-length/2
     const clearance=(spec.width+rival.width)/2+.04
     if(!(this.inPit&&d>=-530&&d<=512)&&Math.abs(dx)<clearance-.02&&Math.abs(ds)<(spec.length+rival.length)/2-.16){
       const side=dx<0?-1:1
       const closing=Math.abs((p.reverse?-1:1)*p.v*Math.cos(p.heading)-b.v)
       if(!this.inPit&&closing>10)contact(p,-side,Math.min(1,closing/34))
       b.x=clamp(b.x-side*(clearance-Math.abs(dx)),-bound,bound)
       p.x=b.x+side*clearance
       if(ds<0&&p.v>b.v)p.v=Math.max(b.v,p.v-4)
     }
   }
 }
}
