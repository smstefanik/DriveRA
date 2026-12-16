import {clamp} from './course.js'

export const reverseLimit=50*.44704 // mph to m/s

// Slip is the angle between the body and the direction of travel.
// Give the driver a progressive breakaway and a faster catch than release.
export function rearSlip(p,load,gas,brake,assist,dt){
 const speed=clamp((p.v-5)/10,0,1)
 const threshold=brake?.48:gas?.66:1
 const stress=clamp((Math.abs(load)-threshold)/(1.04-threshold),0,1)
 const counter=Math.max(0,-Math.sign(p.slip)*p.steer)
 const target=Math.sign(load)*stress*speed*assist*(brake?.33:.24)
 const rate=(target*p.slip>=0&&Math.abs(target)>Math.abs(p.slip)?5:3.3)+counter*10
 p.slip+=(target-p.slip)*(1-Math.exp(-rate*dt))
 p.skid=speed*clamp(Math.max((Math.abs(p.slip)-.035)*6,brake?.24+.65*stress:0),0,1)
}
