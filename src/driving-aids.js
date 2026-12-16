import {clamp} from './course.js'

export const presets={
 Casual:{auto:true,braking:2,straight:2,line:true,difficulty:'easy'},
 Sport:{auto:false,braking:1,straight:1,line:false,difficulty:'normal'},
 Simulation:{auto:false,braking:0,straight:0,line:false,difficulty:'hard'}
}

// Counter small lateral drift without pulling the driver toward the center.
// Ignore tight bends, deliberate direction changes, spins and low-speed maneuvers.
export function straightCorrection(p,k,level,load,lock){
 if(!level||p.reverse||p.crash||p.cooldown||p.surface||p.v<10)return 0
 const weight=clamp(1-Math.abs(p.steer)/.18,0,1)*
   clamp(2-Math.abs(k)/.00065,0,1)*clamp(2-Math.abs(p.heading)/.14,0,1)
 const limit=lock*(level===2?.38:.23)
 return weight*clamp(load-p.side*(level===2?5:3.2),-limit,limit)
}

export function steeringResponse(input,speed,sensitivity){
 const x=Math.abs(input)
 // Keep full lock available even with the gentlest setting.
 return Math.sign(input)*x**((1+.55*clamp((speed-16)/55,0,1))*100/sensitivity)
}

export function cornerSpeed(session,s){
 const p=session.player
 const factor=session.aids?.braking===2?.94:1.08
 return session.cornerLimit(s)*factor*(1-.12*p.wear)
}

export function assistedInput(session,input,started){
 const a=session.aids,p=session.player
 if(!a||session.free||!started||session.inPit||p.reverse||p.crash||session.wrongWay||input.brake)return input
 const gas=input.gas||a.auto
 if(!a.braking||p.surface)return {...input,gas}
 const limit=cornerSpeed(session,p.s+Math.max(4,p.v*.22))
 const excess=p.v-limit
 if(excess<=-1)return {...input,gas}
 // Blend from coasting to braking. Partial assistance leaves final braking to the driver.
 const pressure=clamp((excess+.5)/2,0,a.braking===2?1:.42)
 return {...input,gas:false,brake:pressure>0,pressure}
}
