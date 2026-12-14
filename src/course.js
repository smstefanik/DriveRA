// Plan coordinates in a west-up projection. Smooth an independent set of
// apex, entry and exit points, then resample by horizontal distance in metres.
import { CatmullRomCurve3, Vector3 } from 'three'
export const length = 4048 * 1.609344
export const wrap = s => ((s%length)+length)%length
export const clamp = (n,a,b)=> Math.max(a,Math.min(n,b))
export const lerp = (a,b,t)=> a+(b-a)*t
const layout = [
 [630,944],[320,944],[112,944],[78,936],[52,913],[39,878],
 [18,723],[11,650],[11,578],[17,552],[36,535],[65,531],
 [300,565],[386,584],[477,618],[758,717],[910,760],[957,764],[977,757],[985,740],
 [977,543],[974,525],[960,507],[941,503],[810,504],[778,498],[753,482],
 [567,246],[550,234],[534,235],[518,245],[455,298],[420,316],[379,323],
 [341,314],[305,292],[282,258],[274,212],[282,170],[307,133],[348,108],
 [409,93],[614,55],[665,50],[693,55],[726,74],[913,243],
 [965,283],[1087,353],[1167,381],[1249,405],[1270,416],[1280,439],[1274,466],
 [1235,562],[1176,628],[1162,663],[1162,707],[1193,813],[1198,878],
 [1190,915],[1163,940],[1126,947],[883,946]
]
const path = new CatmullRomCurve3(layout.map(([x,z])=>new Vector3(x-630,0,z-944)),true)
path.arcLengthDivisions=12000
const scale=length/path.getLength()
const N=6500
const plan=Array.from({length:N},(_,i)=>path.getPointAt(i/N).multiplyScalar(scale))
const at = i=>plan[(i+N)%N]
export const turns = [
 [55,915,'Turn One'],[15,710,'Turn Two'],[25,542,'Turn Three'],[394,585,'Moraine Sweep'],
 [978,756,'Turn Five'],[965,511,'Turn Six'],[764,490,'Hurry Downs'],[548,233,'Turn Eight'],
 [434,311,'Carousel'],[302,136,'Carousel Exit'],[691,55,'The Kink'],[1275,422,'Canada Corner'],
 [1161,686,'Bill Mitchell Bend'],[1185,924,'Turn Fourteen']
].map(([x,z,name],i)=>{
 const p=new Vector3(x-630,0,z-944).multiplyScalar(scale)
 const index=plan.reduce((best,q,j)=>q.distanceToSquared(p)<at(best).distanceToSquared(p)?j:best,0)
 return {s:index*length/N,name,n:i+1}
})
// Height anchors, feet above the low point in Kettle Bottoms.
const heights=[160,157,135,110,101,65,105,100,50,40,10,0,0,35,50]
const anchors=heights.map((h,i)=>[i?turns[i-1].s:0,h*.3048])
anchors.push([length-170,157*.3048],[length,160*.3048])
function elevation(s){
 const i=anchors.findIndex(a=>a[0]>s)
 const [a,b]=anchors[i-1], [c,d]=anchors[i],t=(s-a)/(c-a)
 // Monotone Hermite interpolation avoids abrupt changes of grade at crests.
 function slope(j){
   if(!j||j===anchors.length-1)return 0
   const [x,y]=anchors[j], [l,h]=anchors[j-1], [r,k]=anchors[j+1]
   const u=(y-h)/(x-l),v=(k-y)/(r-x)
   return u*v<=0?0:2*u*v/(u+v)
 }
 return lerp(b,d,t*t*(3-2*t))+(c-a)*t*(1-t)*((1-t)*slope(i-1)-t*slope(i))
}
plan.forEach((p,i)=>p.y=elevation(i*length/N))
const points=plan.map((p,i)=>{
 const dir=at(i+3).clone().sub(at(i-3)).normalize()
 const right=new Vector3(-dir.z,0,dir.x).normalize()
 const k=(at(i+12).clone().add(at(i-12)).addScaledVector(p,-2)).dot(right)/(12*length/N)**2
 return {p,dir,right,k}
})
export function sample(s,offset=0){
 const j=wrap(s)*N/length, i=Math.floor(j), t=j-i,a=points[i],b=points[(i+1)%N]
 const right=a.right.clone().lerp(b.right,t).normalize()
 return {p:a.p.clone().lerp(b.p,t).addScaledVector(right,offset),dir:a.dir.clone().lerp(b.dir,t).normalize(),right,k:lerp(a.k,b.k,t)}
}
export function ahead(s){return turns.find(t=>t.s>wrap(s)-27)||turns[0]}
export function mapPoint(s){
 const {x,z}=sample(s).p
 return [+(x/scale+630).toFixed(1),+(z/scale+944).toFixed(1)]
}
