import {pitCenter,smooth,pitApron,pitBarrier,pitWall} from './terrain.js'
import {clamp,lerp,lineOffset,length} from './course.js'

export const boxAt=-106,boxX=16.35,serviceTime=4.2
export const pitMph=70,pitLimit=pitMph*.44704
export const tolerance=1.25,pitPenalty=60
const approachBrake=10

// The booking is a reminder. Only crossing onto the apron selects the lane.
export function enterPit(game,d){
 const p=game.player
 const inside=pitBarrier(d)?p.x>pitWall+.22:
   pitApron(d)&&p.x>lineOffset(p.s)+(game.inPit?0:.5)
 if(!inside){game.inPit=false;return}
 if(game.inPit)return
 game.inPit=true
 game.pitRequested=false
 game.serviced=false
 game.service=game.delay=0
 game.troubleWheel=-1
 game.launchAt=null
 p.burnout=0
}

// Hold the affected wheel at the hub until it seats. The rest of the
// animation and the release signal then resume on the normal timeline.
export function crewTime(game){
 const t=game.service
 return t-clamp(t-2.6,0,game.delay)
}

function service(game,dt){
 const p=game.player
 if(!game.service){
   if(game.random()<.15){
     game.troubleWheel=Math.floor(game.random()*4)
     game.delay=1+Math.round(game.random()*200)/100
   }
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
 if(d<=348)p.v=Math.min(p.v,limit(d))
 const aligned=Math.abs(p.x-boxX)<=tolerance
 if(game.service){
   service(game,dt)
 }else if(!game.serviced&&!p.reverse&&Math.abs(p.x-boxX)<3&&remaining>=-tolerance){
   // Slow for the crew only on the box approach. Leave the through lane open.
   if(remaining<12){
     const a=input.brake?-approachBrake:input.gas?4:-3
     p.v=Math.max(0,before+a*dt)
   }
   p.v=Math.min(p.v,Math.sqrt(36+30*Math.max(0,remaining-10)))
 }
 if(!game.serviced&&!game.service&&!p.v&&aligned&&Math.abs(remaining)<=tolerance){
   service(game,dt)
 }
 // Arm one launch per stop. Waiting at green never consumes the burnout.
 if(game.serviced){
   if(game.launchAt===null){
     if(input.gas&&!input.brake&&p.v>0)game.launchAt=game.time
     else {p.v=0;p.reverse=false}
   }
   if(game.launchAt!==null){
     if(input.brake)game.launchAt=-Infinity
     p.burnout=1-smooth((game.time-game.launchAt-.45)/.75)
   }
 }
 p.braking=p.braking||before>p.v||game.service>0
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
