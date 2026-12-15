import * as T from 'three'
import {driverEye} from '../vehicles.js'
import {seating} from '../road/interior.js'
import {gauges} from '../passat/instruments.js'
import {driverView} from '../passat/cabin.js'
import {group,line,mix,steps,sheet,sides,leather,seal,dashSkin,alloy} from '../passat/parts.js'
import {consoleTunnel,fascia,steering,fitCluster} from '../road/dashboard.js'

const bell=(x,w)=>Math.exp(-((x/w)**2))

function atlasFloor(dash,center){
 sheet(dash,seal,[[[center-.919,-.701,-1.116],[center+.919,-.701,-1.116]],
   [[center-.919,-1.141,-1.116],[center+.919,-1.141,-1.116]]])
 sheet(dash,seal,[[[center-.932,-1.13,-1.32],[center+.932,-1.13,-1.32]],
   [[center-.932,-1.13,1.58],[center+.932,-1.13,1.58]]])
}

function surround(dash,center,header,depth,roof){
 // Wrap the headliner into the pillars and the door tops into the armrests.
 sheet(dash,seal,steps(20,t=>steps(32,u=>[center+(2*u-1)*.747,roof+.047*Math.sin(u*Math.PI)+.033*Math.sin(Math.PI*t),mix(header,2.07,t)])))
 for(const s of sides){
   const pillar=steps(28,t=>{
     const arc=Math.sin(Math.PI*t)
     const x=mix(.878,.737,t)+.025*arc,y=mix(-.33,roof,t)+.033*arc,z=mix(-depth,header,t)-.074*arc
     return [[.045,-.024,0],[.006,.011,-.018],[-.021,0,.004],[-.031,-.024,.048],[.017,-.043,.086]]
       .map(([dx,dy,dz])=>[center+s*(x+dx),y+dy,z+dz])
   })
   sheet(dash,dashSkin,pillar)
   // Close the flared A-pillar return against the headliner.
   sheet(dash,dashSkin,[pillar.at(-1),pillar.at(-1).map(([x,y,z],i)=>
     [center+s*.714,roof+.012,header+.019*i])])
   line(dash,seal,[[center+s*.752,roof-.025,header],[center+s*.773,roof+.021,.12],[center+s*.756,roof+.001,2.08]],.036)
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
   sheet(dash,seal,rows.map(row=>[row.at(-1),[center+s*.873,-1.13,row.at(-1)[2]]]))
 }
}

export function atlasInterior(root,spec,cabin){
 const eye=new T.Vector3(...driverEye(spec)),center=-eye.x
 const dash=group(root,'Cockpit')
 dash.position.copy(eye)
 seating(root,spec,cabin,eye)
 const header=cabin.a-eye.z,depth=eye.z-cabin.front,roof=.128
 surround(dash,center,header,depth,roof)
 fascia(dash,center,depth,spec)
 consoleTunnel(dash,center)
 atlasFloor(dash,center)
 const update=gauges(dash,'ATLAS')
 fitCluster(dash)
 const wheel=steering(dash,spec)
 return driverView(root,dash,eye,update,wheel,header,roof)
}
