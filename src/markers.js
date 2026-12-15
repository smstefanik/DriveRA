import {turns,sample,roadEdge,wrap} from './course.js'
import {chassisHeading} from './camera.js'

export const width=1.55,height=1.67
export const markers=[]
for(const i of [0,2,4,5,7,10,11,13]){
 const turn=turns[i],side=-Math.sign(sample(turn.s).k)
 for(let number=1;number<=(i===5?3:5);number++){
   const s=turn.s-42-number*30.48
   markers.push({number,s,x:side*(roadEdge(s)+.75+width/2)})
 }
}

// The 10 ms driving step moves less than a car length even at top speed.
// Test the board segment against the car's rotated footprint on each step.
export function strikeMarkers({player:p,spec,time,brokenMarkers}){
 if(!p.v||Math.abs(p.x)<2)return
 const s=wrap(p.s),half=width/2,l=spec.length/2,w=spec.width/2
 for(const board of markers){
   const ds=board.s-s,dx=board.x-p.x
   if(Math.abs(ds)>l+w||Math.abs(dx)>half+l+w||brokenMarkers.has(board))continue
   const angle=chassisHeading(p),c=Math.cos(angle),r=Math.sin(angle)
   if(Math.abs(ds)>l*Math.abs(c)+w*Math.abs(r))continue
   if(Math.abs(dx*c-ds*r)>w+half*Math.abs(c))continue
   if(Math.abs(ds*c+dx*r)>l+half*Math.abs(r))continue
   brokenMarkers.set(board,{time,speed:p.v,side:p.side})
 }
}
