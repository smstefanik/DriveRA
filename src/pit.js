import {pitCenter,smooth} from './terrain.js'
import {clamp,lerp,lineOffset,length} from './course.js'

export const boxAt=-106,boxX=16.35,serviceTime=4.2
export const pitMph=70,pitLimit=pitMph*.44704
export const tolerance=1.25,pitPenalty=60
const approachBrake=10

// A request made after the split stays queued until the next entry.
export function enterPit(game,d){
 const p=game.player
 if(game.inPit||p.crash>0||d< -629||d> -480)return
 const manual=d>=-540&&p.x>lineOffset(p.s)&&p.steer>.35
 if(!game.pitRequested&&!manual)return
 game.inPit=true
 game.pitRequested=false
 game.entryX=p.x
 game.entryAt=d
 game.pitShift=0
 game.serviced=false
 game.service=game.delay=0
 game.troubleWheel=-1
 game.launchAt=null
 p.burnout=0
 p.reverse=false
}

// Hold the affected wheel at the hub until it seats. The rest of the
// animation and the release signal then resume on the normal timeline.
export function crewTime(game){
 const t=game.service
 return t-clamp(t-2.6,0,game.delay)
}

function service(game,dt,remaining){
 const p=game.player
 if(!game.service){
   if(game.random()<.15){
     game.troubleWheel=Math.floor(game.random()*4)
     game.delay=1+Math.round(game.random()*200)/100
   }
   // Center the car on the jack only after a stationary, in-zone stop.
   p.s+=remaining
 }
 p.v=0
 p.reverse=false
 game.service+=dt
 if(game.service+1e-9<serviceTime+game.delay)return
 game.lastStop=serviceTime+game.delay
 game.service=0
 game.serviced=true
 game.stops++
 if(game.race&&game.lap===2)game.requiredStop=true
 p.wear=p.damage=0
}

function limit(d){
 return Math.sqrt(pitLimit**2+Math.max(0,-398-d)*46)
}

export function pitStep(game,d,dt,input,before){
 const p=game.player,remaining=boxAt-d
 if(d<348)p.v=Math.min(p.v,limit(d))
 if(!game.serviced){
   if(game.service){
     service(game,dt,remaining)
   }else{
     // Guide the approach down to a rolling 13 mph. The pedals control
     // the last ten metres, including backing up after an overshoot.
     if(remaining<12){
       if(!before&&remaining< -tolerance&&input.brake)p.reverse=true
       if(p.reverse){
         p.v=input.brake&&!input.gas?Math.min(3,before+dt*4):Math.max(0,before-dt*9)
         if(!p.v||remaining>=6){p.reverse=false;p.v=0}
       }else{
         const a=input.brake?-approachBrake:input.gas?4:-3
         p.v=clamp(before+a*dt,0,Math.sqrt(20*Math.max(0,8+remaining)))
       }
     }
     if(!p.reverse)p.v=Math.min(p.v,Math.sqrt(36+30*Math.max(0,remaining-10)))
     if(!p.v&&Math.abs(remaining)<=tolerance){
       service(game,dt,remaining)
     }
   }
 }
 // Arm one launch per stop. Waiting at green never consumes the burnout.
 if(game.serviced){
   if(game.launchAt===null){
     if(input.gas&&!input.brake&&p.v>0)game.launchAt=game.time
     else p.v=0
   }
   if(game.launchAt!==null){
     if(input.brake)game.launchAt=-Infinity
     p.burnout=1-smooth((game.time-game.launchAt-.45)/.75)
     p.skid=p.burnout
   }
 }
 p.braking=(!p.reverse&&input.brake)||before>p.v||game.service>0
 const move=smooth((d-game.entryAt)/(-420-game.entryAt))
 const dock=smooth((d-boxAt+43)/39)*smooth((boxAt+42-d)/38)
 game.pitShift=clamp(game.pitShift+p.steer*dt*Math.min(4,p.v*.24),-3.4,2.6)
 const line=pitCenter(d)+game.pitShift*smooth((d+399)/46)*smooth((355-d)/46)
 const old=p.x
 p.x=lerp(game.entryX,lerp(line,boxX,dock),move)
 p.side=(p.x-old)/dt
 p.steer*=1-dock
 if(d>=533)game.inPit=false
}

// Rivals take the same lap-two detour and use separate stalls.
export function rivalPit(b,i,dt,spec){
 const d=b.s-2*length
 if(d< -629||d>=533){b.inPit=false;return false}
 if(!b.inPit){b.entryX=b.x;b.inPit=true;b.service=0}
 const remaining=boxAt-12*(i+1)-d
 const before=b.v
 b.v=Math.min(b.v+spec.power*dt,spec.top,limit(d))
 if(b.service<serviceTime){
   b.v=Math.min(b.v,Math.sqrt(20*Math.max(0,remaining)))
   if(remaining<=b.v*dt+.001){
     b.s+=remaining
     b.v=0
     b.service+=dt
   }
 }
 b.braking=before>b.v||!b.v
 const lane=pitCenter(d)-3.3*smooth((d+410)/55)*smooth((365-d)/55)
 b.x=lerp(b.entryX,lerp(lane,boxX,smooth(1-Math.abs(remaining)/32)),smooth((d+629)/209))
 b.s+=b.v*dt
 return true
}
