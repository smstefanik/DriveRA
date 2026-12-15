import {pitCenter,smooth} from './terrain.js'
import {clamp,lerp,lineOffset} from './course.js'

export const boxAt=-106,boxX=16.35,serviceTime=4.2
export const pitLimit=22.352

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
 game.service=0
}

export function pitStep(game,d,dt){
 const p=game.player
 const before=p.v
 if(d<348)p.v=Math.min(p.v,Math.sqrt(pitLimit**2+Math.max(0,-398-d)*46))
 const remaining=boxAt-d
 if(!game.serviced){
   // The crew takes over the final approach and holds the car on its marks.
   p.v=Math.min(p.v,Math.sqrt(20*Math.max(0,remaining)))
   if(remaining<=p.v*dt+.001){
     p.s+=remaining
     p.v=0
     game.service+=dt
     if(game.service>=serviceTime){
       game.serviced=true
       game.service=0
       p.wear=0
       p.damage=0
       game.stops++
     }
   }
 }
 p.braking=p.braking||before>p.v||game.service>0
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
