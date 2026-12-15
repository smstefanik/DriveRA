import * as T from 'three'
import {finish,group,line,mix,steps,sheet,sides,leather,black,seal,ring,dashSkin,alloy} from '../passat/parts.js'
import {dashTexture as atlasPanel,wheelTexture as atlasWheel} from '../atlas/materials.js'
import {dashboardMap,wheelMap,layout} from './skins.js'

const smooth=t=>T.MathUtils.smoothstep(t,0,1)
const bell=(x,w)=>Math.exp(-((x/w)**2))

export function fascia(dash,center,depth,spec,pad=dashSkin){
 const atlas=spec.id==='atlas',w=spec.width/2-.089
 const [left,right]=atlas?[192,724]:layout[spec.id].slice(5,7)
 const dashTexture=atlas?atlasPanel:dashboardMap(spec.id)
 // Anchor the cluster over the column and the navigation screen at the
 // chassis centre. The photographed vents, switches and trim share one skin.
 const stations=atlas?[[0,center-.9],[192,-.211],[459,0],[724,.21],[1104,center],[1480,center+.208],[2172,center+.9]]:
   [[17,center-w],[left,-.211],[(left+right)/2,0],[right,.21],[627,center],[793,center+.204],[1237,center+w]]
 const xs=steps(160,u=>{
   const px=atlas?u*2172:17+u*1220
   const i=stations.findIndex(([p],i)=>i>0&&p>=px)
   const [a,x]=stations[i-1],[b,y]=stations[i]
   return mix(x,y,(px-a)/(b-a))
 })
 const surface=(x,t)=>{
   const brow=Math.exp(-((x/.205)**6))
   const centerStack=Math.exp(-(((x-center)/.232)**8))
   const recess=brow*smooth(t/.21)*(1-smooth((t-.48)/.19))
   const y=-.241-.444*t+.102*brow*(1-smooth(t/.73))+.019*centerStack
   const z=-.729+.061*t+.041*centerStack-.07*recess-.037*bell(t,.075)
      +.09*smooth((Math.abs(x-center)-.66)/.24)
   return [x,y,z]
 }
 const trim=finish(spec.name+' dashboard',0xffffff,.54,.07,{map:dashTexture,
   emissiveMap:dashTexture,emissive:0x838383})
 sheet(dash,trim,steps(64,v=>xs.map(x=>surface(x,1-v))))
 sheet(dash,pad,xs.map(x=>{
   const top=surface(x,0)
   return [[x,-.303,-depth-.026],[x,-.269,-depth+.083],
     [x,top[1]-.023,top[2]-.194],[x,top[1]-.003,top[2]-.084],top]
 }))
 sheet(dash,black,xs.map(x=>[surface(x,1),[x,-.731,-.707],[x,-.73,-1.11]]))
}

export function steering(dash,spec){
 const wheelTexture=spec.id==='atlas'?atlasWheel:wheelMap(spec.id)
 const wheel=group(dash,'Steering wheel')
 wheel.position.set(0,-.346,-.55)
 wheel.rotation.order='XYZ'
 wheel.rotation.x=-.255
 const skin=finish(spec.name+' leather and switch pads',0xffffff,.6,.025,{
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
 line(dash,seal,[[0,-.402,-.723],[0,-.379,-.631],[0,-.346,-.562]],.034)
 for(const s of sides)line(dash,black,[[s*.03,-.346,-.636],[s*.133,-.337,-.62],[s*.203,-.312,-.626]],.009)
 return wheel
}

export function fitCluster(dash){
 const cluster=dash.getObjectByName('Instruments')||dash.getObjectByName('Analog instruments')||dash.getObjectByName('Horizontal speedometer')
 cluster.scale.setScalar(cluster.name==='Horizontal speedometer'?.80:.91)
 cluster.position.set(0,-.305,-.746)
}

export function consoleTunnel(dash,center,trim=leather){
 // A single swept tunnel connects the climate panel to the armrest.
 const cross=[[-.628,-.66,.176],[-.607,-.719,.166],[-.54,-.722,.151],
   [-.36,-.725,.14],[-.19,-.722,.136],[-.098,-.689,.133],[.08,-.684,.131],[.31,-.723,.126]]
 const rows=cross.map(([z,y,w])=>[[-1,-.41],[-1,-.041],[-.955,-.014],[-.86,0],
   [-.74,.002],[-.7,-.009],[.7,-.009],[.74,.002],[.86,0],[.955,-.014],[1,-.041],[1,-.41]]
   .map(([u,h])=>[center+u*w,y+h,z]))
 for(const [a,b,m] of [[0,3,trim],[3,4,alloy],[4,7,black],[7,8,alloy],[8,11,trim]])
   sheet(dash,m,rows.map(row=>row.slice(a,b+1)))
 const boot=steps(16,t=>steps(48,u=>{
   const a=u*Math.PI*2,r=mix(.078,.025,t)+.004*Math.sin(a*7+t*4)
   return [center+r*Math.cos(a),-.739+.115*t,-.431+1.22*r*Math.sin(a)]
 }))
 sheet(dash,trim,boot)
 const grip=steps(24,t=>steps(48,u=>{
   const a=u*Math.PI*2,r=.041*Math.sin(t*Math.PI)**.5
   return [center+r*Math.cos(a),-.648+.075*t,-.431+r*1.23*Math.sin(a)]
 }))
 sheet(dash,trim,grip)
 line(dash,alloy,grip[14],.002)
}

// A continuous cross section blends each door top into the armrest.
export function doors(g,w,belt,skin,insert,trim,coupe=false){
 for(const s of sides){
   const rows=steps(56,t=>{
     const z=mix(-1.095,1.222,t)
     const arm=bell(z+.16,.419)+(coupe?0:bell(z-.875,.354))
     return [[.058,-.043],[.026,-.016],[-.009,-.022],[-.024,-.078],[-.026,-.112],
       [-.016,-.137],[-.012,-.213],[-.027-.079*arm,-.254],[-.03-.08*arm,-.284],
       [-.024-.076*arm,-.314],[-.009,-.365],[-.004,-.61],[.057,-.656]]
       .map(([dx,dy])=>[s*(w+dx),belt+.043*t+dy,z])
   })
   for(const [a,b,m] of [[0,3,skin],[3,4,trim],[4,7,insert],[7,12,skin]]){
     sheet(g,m,rows.map(row=>row.slice(a,b+1)))
   }
   // Turn the lower edge inward to meet the carpet behind the sill.
   sheet(g,seal,rows.map(row=>[row.at(-1),[s*(w-.006),.295,row.at(-1)[2]]]))
   for(const z of coupe?[-.43]:[-.51,.64]){
     line(g,black,[[s*(w-.014),belt-.144,z-.076],[s*(w-.027),belt-.144,z],[s*(w-.014),belt-.144,z+.078]],.022)
     line(g,alloy,[[s*(w-.042),belt-.138,z-.061],[s*(w-.049),belt-.14,z+.034]],.008)
   }
 }
}
