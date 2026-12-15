import * as T from 'three'
import {driverEye} from '../vehicles.js'
import {seating} from '../road/interior.js'
import {gauges} from '../passat/instruments.js'
import {driverView} from '../passat/cabin.js'
import {finish,group,line,mix,steps,sheet,sides,leather,black,seal,ring,dashSkin,alloy} from '../passat/parts.js'
import {dashTexture,wheelTexture} from './materials.js'

const smooth=t=>T.MathUtils.smoothstep(t,0,1)
const bell=(x,w)=>Math.exp(-((x/w)**2))

function fascia(dash,center,depth){
 // Anchor the cluster over the column and the navigation screen at the
 // chassis centre. The photographed vents, switches and trim share one skin.
 const stations=[[0,center-.9],[192,-.211],[459,0],[724,.21],[1104,center],[1480,center+.208],[2172,center+.9]]
 const xs=steps(160,u=>{
   const px=u*2172
   const i=stations.findIndex(([p],i)=>i>0&&p>=px)
   const [a,x]=stations[i-1],[b,y]=stations[i]
   return mix(x,y,(px-a)/(b-a))
 })
 const surface=(x,t)=>{
   const brow=Math.exp(-((x/.205)**6))
   const centerStack=Math.exp(-(((x-center)/.232)**8))
   const recess=brow*smooth(t/.21)*(1-smooth((t-.48)/.19))
   const y=-.241-.444*t+.092*brow*(1-smooth(t/.64))+.019*centerStack
   const z=-.729+.061*t+.041*centerStack-.07*recess-.037*bell(t,.075)
      +.09*smooth((Math.abs(x-center)-.66)/.24)
   return [x,y,z]
 }
 const trim=finish('Atlas dashboard',0xffffff,.54,.07,{map:dashTexture,
   emissiveMap:dashTexture,emissive:0x838383})
 sheet(dash,trim,steps(64,v=>xs.map(x=>surface(x,1-v))))
 sheet(dash,dashSkin,xs.map(x=>{
   const top=surface(x,0)
   return [[x,-.303,-depth-.026],[x,-.269,-depth+.083],
     [x,top[1]-.023,top[2]-.194],[x,top[1]-.003,top[2]-.084],top]
 }))
 sheet(dash,black,xs.map(x=>[surface(x,1),[x,-.731,-.707],[x,-.73,-1.11]]))
}

function steering(dash){
 const wheel=group(dash,'Steering wheel')
 wheel.position.set(0,-.31,-.55)
 wheel.rotation.order='XYZ'
 wheel.rotation.x=-.255
 const skin=finish('Atlas leather and switch pads',0xffffff,.6,.025,{
   map:wheelTexture,alphaTest:.54,emissiveMap:wheelTexture,emissive:0x848484
 })
 // Round the rim and hub in depth. Alpha cutouts leave sightlines to both dials.
 sheet(wheel,skin,steps(80,v=>steps(80,u=>{
   const x=(u-.5)*.386,y=(v-.5)*.386,r=Math.hypot(x,y)
   const rim=Math.sqrt(Math.max(0,.019**2-(r-.174)**2))
   const hub=.032*bell(x,.08)*bell(y,.074)
   return [x,y,.006+rim+hub]
 })))
 ring(wheel,leather,0,0,-.004,.174,.016)
 line(dash,seal,[[0,-.328,-.723],[0,-.314,-.631],[0,-.31,-.562]],.043)
 for(const s of sides)line(dash,black,[[s*.03,-.31,-.636],[s*.133,-.298,-.62],[s*.203,-.27,-.626]],.009)
 return wheel
}

function surround(dash,center,header,depth,roof){
 // Wrap the headliner into the pillars and the door tops into the armrests.
 sheet(dash,seal,steps(20,t=>steps(32,u=>[center+(2*u-1)*.747,roof+.047*Math.sin(u*Math.PI)+.033*Math.sin(Math.PI*t),mix(header,2.07,t)])))
 for(const s of sides){
   sheet(dash,dashSkin,steps(28,t=>{
     const arc=Math.sin(Math.PI*t)
     const x=mix(.878,.737,t)+.025*arc,y=mix(-.33,roof,t)+.033*arc,z=mix(-depth,header,t)-.074*arc
     return [[.045,-.024,0],[.006,.011,-.018],[-.021,0,.004],[-.031,-.024,.048],[.017,-.043,.086]]
       .map(([dx,dy,dz])=>[center+s*(x+dx),y+dy,z+dz])
   }))
   const rows=steps(54,t=>{
     const z=mix(-depth,1.48,t)
     const arm=bell(z+.15,.465)+bell(z-.921,.41)
     return [[.946,-.342],[.902,-.326],[.867,-.344],[.859,-.401],[.861,-.428],
       [.874,-.457],[.864,-.518],[.847-.084*arm,-.542],[.856-.086*arm,-.595],[.867,-.639],[.868,-.909]]
       .map(([x,y])=>[center+s*x,y+.041*t,z])
   })
   sheet(dash,leather,rows.map(row=>row.slice(0,4)))
   sheet(dash,alloy,rows.map(row=>row.slice(3,5)))
   sheet(dash,leather,rows.map(row=>row.slice(4)))
 }
}

export function atlasInterior(root,spec,cabin){
 const eye=new T.Vector3(...driverEye(spec)),center=-eye.x
 const dash=group(root,'Cockpit')
 dash.position.copy(eye)
 seating(root,spec,cabin,eye)
 const header=cabin.a-eye.z,depth=eye.z-cabin.front,roof=.128
 surround(dash,center,header,depth,roof)
 fascia(dash,center,depth)
 const update=gauges(dash,'ATLAS')
 const cluster=dash.getObjectByName('Instruments')
 cluster.scale.setScalar(.91)
 cluster.position.set(0,-.322,-.746)
 const wheel=steering(dash)
 return driverView(root,dash,eye,update,wheel,header,roof)
}
