import {mappedLength,heightMM} from './road-heights.js'

// Source chainage is measured on the mapped centreline. The game's smoothed
// plan is longer. Blend the distance offsets on the flatter stretches so
// the steepest climbs keep their measured run as well as their rise.
export function distanceMapper(turns,length){
 const at=n=>turns[n-1].s
 const stations=[
   [0,0],[at(1),660],[at(3),1107],[at(5),2300],
   [at(6)-200,2391],[at(6),2591],[at(7),2839],[at(8),3248],
   [at(11),4262],[at(12),5098],[at(14),5743],
   [length-520,mappedLength-520],[length,mappedLength]
 ]
 return s=>{
   let segment=1
   while(s>stations[segment][0])segment++
   const [a,u]=stations[segment-1],[b,v]=stations[segment]
   const t=(s-a)/(b-a),blend=t*t*(3-2*t)
   return s+(u-a)*(1-blend)+(v-b)*blend
 }
}

export function applyElevation(plan,sourceDistance,length){
 const count=heightMM.length
 const bottom=Math.min(...heightMM)
 plan.forEach((p,i)=>{
   const distance=sourceDistance(i*length/plan.length)
   // Periodic cubic B-spline on the ~2 m samples. Translate the low point
   // to world zero without rescaling the lidar elevations.
   const x=distance*count/mappedLength,j=Math.floor(x),f=x-j
   const h0=heightMM[(j+count-1)%count],h1=heightMM[j]
   const h2=heightMM[(j+1)%count],h3=heightMM[(j+2)%count]
   const height=(h0*(1-f)**3+h1*(4-6*f*f+3*f**3)+h2*(1+3*f+3*f*f-3*f**3)+h3*f**3)/6
   p.y=(height-bottom)/1000
 })
}
