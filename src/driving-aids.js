import {clamp} from './course.js'

export const levels={
 easy:{name:'Easy',straight:2,curve:1.55,description:'Fine steering control, strong straightening and extra rear grip.'},
 normal:{name:'Medium',straight:1,curve:1.25,description:'Quicker steering, light straightening and moderate grip.'},
 hard:{name:'Hard',straight:0,curve:1,description:'Fast steering, less rear grip and no straightening help.'}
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

// Leave a small neutral zone for thumb jitter. At speed, soften the
// response near center while keeping full lock available at both ends.
export function steeringResponse(position,speed,difficulty){
 const amount=clamp((Math.abs(position)-.06)/.94,0,1)
 if(!amount)return 0
 const fast=clamp((speed-12)/55,0,1)
 return Math.sign(position)*amount**(levels[difficulty].curve+.45*fast)
}

export function cornerSpeed(session,s){
 const p=session.player
 const factor=.94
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
 // Blend from coasting to braking.
 const pressure=clamp((excess+.5)/2,0,1)
 return {...input,gas:false,brake:pressure>0,pressure}
}
