import {doors,consoleTunnel,fascia,steering,fitCluster} from './dashboard.js'
import * as T from 'three'
import {box,oval,rod,bake} from '../graphics.js'
import {driverEye} from '../vehicles.js'
import {steps,sides,group,sheet,round,line,disc,chrome,alloy,black,seal,leather,dashSkin,grain} from '../passat/parts.js'
import {driverView} from '../passat/cabin.js'
import {instruments} from './instruments.js'
import {wood,blue,crownVinyl,tempoVinyl} from './trim.js'

const cloth=grain('Gray upholstery',0x72767b,.81)
const tempoCloth=grain('Burgundy cloth',0x912b38,.86)
const tempoDash=grain('Dark red dash pad',0x5c1822,.79)
const graphite=grain('Graphite cloth',0x424854,.83)
const velour=grain('Light gray velour',0xbcb9b4,.85)
const crownDash=grain('Warm gray dash pad',0x989690,.78)
export function seating(root,spec,v,eye){
 const {id,width}=spec,ford=id==='crown',van=id==='odyssey',element=id==='element'
 const low=id==='camry'||id==='prizm'||id==='tempo',coupe=id==='tempo'
 const interior=group(root,'Upholstery'),fabric=ford?velour:coupe?tempoCloth:low||element||van?cloth:leather
 const w=width/2-.107,offset=eye.y-1.23
 const rows=low?[.205,id==='prizm'?.91:coupe?.957:1.026]:ford?[.206,1.136]:element?[.186,1.111]:van?[.011,.927,1.826]:[.191,1.097,1.91]
 box(interior,coupe?tempoDash:seal,0,.274,.274,w*2,.072,low?2.92:3.44)
 for(const [i,z] of rows.entries()){
   const y=offset+.466+(i?.026:0)
   const bench=ford||low&&i===1||i===2||i===1&&id==='atlas'
   if(bench){
     round(interior,fabric,0,y,z-.252,Math.min(1.471,2*w),.183,.51,.081)
     round(interior,fabric,0,y+.291,z,Math.min(1.471,2*w),.624,.197,.073).rotation.x=.148
   }
   for(const s of sides){
     const x=s*(i===2?.447:-eye.x)
     if(ford){
       // Stitched channels in the split bench and a padded centre armrest.
       for(let j=-3;j<=3;j++){
         const xx=x+j*.068
         line(interior,crownDash,[[xx,y+.109,z-.128],[xx,y+.326,z-.095],[xx,y+.531,z-.064]],.002)
         line(interior,crownDash,[[xx,y+.085,z-.446],[xx,y+.092,z-.352],[xx,y+.092,z-.128]],.002)
       }
       if(!i&&s===1)round(interior,velour,0,y+.156,z-.24,.209,.135,.408,.052)
     }
     if(!bench){
       round(interior,fabric,x,y,z-.246,.507,.166,.511,.073)
       round(interior,fabric,x,y+.301,z,.487,.671,.179,.076).rotation.x=.167
       for(const k of sides){
         oval(interior,element?blue:fabric,x+k*.21,y+.314,z-.067,.059,.314,.101).rotation.x=.164
         line(interior,black,[[x+k*.161,y+.056,z-.118],[x+k*.141,y+.471,z-.067],[x+k*.114,y+.578,z-.021]],.003)
       }
       round(interior,seal,x,y-.122,z-.152,.338,.166,.36,.042)
     }
     if(low){
       for(let j=-2;j<=2;j++){
         const xx=x+j*.057
         line(interior,coupe?tempoDash:dashSkin,[[xx,y+.101,z-.122],[xx,y+.4,z-.071],[xx,y+.539,z-.053]],.0026)
       }
     }
     if((ford||coupe)&&i)continue
     for(const k of sides)rod(interior,chrome,[x+k*.069,y+.574,z+.052],[x+k*.069,y+.696,z+.052],.008)
     round(interior,fabric,x,y+.703,z+.054,.277,.179,.154,.055)
   }
 }
 if(id!=='atlas')doors(interior,w,v.cowl,ford?crownVinyl:coupe?tempoVinyl:dashSkin,fabric,
   ford?wood:coupe?tempoDash:low?graphite:alloy,coupe)
 if(low){
   const shelf=v.tail-.04
   round(interior,coupe?tempoCloth:dashSkin,0,shelf,1.323,1.287,.047,.43,.022)
   for(const s of sides)disc(interior,black,s*.465,shelf+.026,1.332,.083,.008).rotation.x=0
 }
 if(van)round(interior,leather,0,.484+offset,.053,.243,.233,.52,.054)
 bake(interior)
}
export function interior(root,spec,v){
 const {id,width,height}=spec,ford=id==='crown',element=id==='element'
 const eye=new T.Vector3(...driverEye(spec)),center=-eye.x,w=width/2
 const low=id==='tempo'||id==='camry'||id==='prizm'
 const header=v.a-eye.z,depth=eye.z-v.front,roof=height-eye.y-(ford?.069:id==='odyssey'?.164:low?.135:.101)
 const dash=group(root,'Cockpit')
 dash.position.copy(eye)
 seating(root,spec,v,eye)
 const upper=ford?crownDash:id==='tempo'?tempoDash:dashSkin
 fascia(dash,center,depth,spec,upper)
 if(low)consoleTunnel(dash,center,id==='tempo'?tempoVinyl:leather)
 for(const s of sides){
   const foot=[center+s*(w-(id==='atlas'?.107:.068)),v.cowl-eye.y,-depth]
   const top=[center+s*(w*v.roof-.012),roof,header]
   const middle=foot.map((value,i)=>(value+top[i])/2)
   middle[0]+=s*.02;middle[2]-=.04
   line(dash,upper,[foot,middle,top],ford?.03:low?.03:.039)
   line(dash,black,[foot,[center+s*(w-.095),v.cowl-eye.y,.158]],.031)
   const x=center+s*w*.43
   line(dash,seal,[[x-.238,-.273,-depth*.89],[x,-.269,-depth*.89],[x+.238,-.273,-depth*.89]],.006)
 }
 sheet(dash,ford?velour:id==='tempo'?tempoCloth:seal,steps(24,t=>steps(20,u=>{
   const x=u*2-1
   return [center+x*w*v.roof,roof+.029*(1-x*x)+.032*Math.sin(t*Math.PI)-.014*t,header+(v.b-v.a)*t]
 })))
 line(dash,upper,[[center-w*v.roof,roof,header],[center,roof+.018,header],[center+w*v.roof,roof,header]],.027)
 const update=instruments(dash,id)
 fitCluster(dash)
 const wheel=steering(dash,spec)
 return driverView(root,dash,eye,update,wheel,header,roof)
}
