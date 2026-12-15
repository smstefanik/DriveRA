import * as T from 'three'
import {box,oval,rod,paint,bake} from '../graphics.js'
import {driverEye} from '../vehicles.js'
import {steps,sides,group,sheet,round,ring,line,disc,chrome,alloy,black,seal,leather,dashSkin,piano,decal,grain} from '../passat/parts.js'
import {driverView,vents} from '../passat/cabin.js'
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
 box(interior,coupe?tempoDash:seal,0,.274,.274,w*2,.072,3.44)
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
 if(id!=='atlas')for(const s of sides){
   round(interior,ford?crownVinyl:coupe?tempoVinyl:dashSkin,s*w,v.cowl-.322,.125,.096,.632,2.48,.046)
   round(interior,fabric,s*(w-.036),v.cowl-.289,.108,.147,.098,1.914,.041)
   for(const z of coupe?[-.34]:[-.5,.715]){
     round(interior,ford?wood:coupe?tempoDash:low?graphite:alloy,s*(w-.053),v.cowl-.099,z,.026,.054,.954,.01)
     round(interior,seal,s*(w-.069),v.cowl-.151,z-.146,.027,.068,.221,.012)
     round(interior,chrome,s*(w-.089),v.cowl-.146,z-.146,.021,.024,.149,.01)
   }
 }
 if(low){
   const shelf=v.tail-.04
   round(interior,coupe?tempoCloth:dashSkin,0,shelf,1.323,1.287,.047,.43,.022)
   for(const s of sides)disc(interior,black,s*.465,shelf+.026,1.332,.083,.008).rotation.x=0
 }
 if(!ford&&!element){
   round(interior,coupe?tempoVinyl:leather,0,.484+offset,.053,.243,.233,.52,.054)
   round(interior,coupe?tempoDash:black,0,.481+offset,-.421,.254,.193,.524,.039)
   if(!van){
     round(interior,alloy,0,.586+offset,-.389,.173,.022,.206,.011)
     rod(interior,chrome,[0,.592+offset,-.377],[0,.699+offset,-.391],.018)
     round(interior,coupe?tempoVinyl:leather,0,.711+offset,-.391,.072,.071,.092,.035)
   }
 }
 bake(interior)
}
function circularVent(g,x,y,z){
 disc(g,alloy,x,y,z,.063,.026)
 disc(g,seal,x,y,z+.013,.056,.014)
 ring(g,chrome,x,y,z+.022,.054,.003)
 for(let j=-3;j<=3;j++)box(g,dashSkin,x,y+j*.013,z+.023,.101-j*j*.004,.005,.01)
 round(g,alloy,x,y,z+.029,.029,.008,.006,.003)
}
function centreStack(dash,id,center){
 const g=group(dash,'Radio and climate controls')
 const atlas=id==='atlas',van=id==='odyssey',ford=id==='crown',element=id==='element'
 g.position.set(center,-.322,-.64)
 if(id==='tempo'||id==='camry'||id==='prizm'){
   const tempo=id==='tempo'
   round(g,tempo?tempoVinyl:dashSkin,0,-.108,0,.325,.359,.079,tempo?.012:.032)
   for(const s of sides){
     const x=s*.078
     round(g,seal,x,.006,.041,.137,.07,.017,.008)
     for(let i=-3;i<=3;i++)box(g,graphite,x,.006+i*.009,.053,.129,.004,.014)
     box(g,black,x,.006,.065,.025,.01,.007)
   }
   const radio=paint(800,244,(c,w,h)=>{
     c.fillStyle='#121416';c.fillRect(0,0,w,h)
     c.fillStyle='#081914';c.fillRect(52,22,w-104,82)
     c.font='bold 55px monospace';c.textAlign='center'
     c.fillStyle=tempo?'#76e7bd':'#b5eda1';c.fillText('FM  98.5   ST',400,81)
     c.fillStyle='#030303';c.fillRect(165,119,470,31)
     c.font='bold 25px Arial';c.fillStyle='#d7d8d7'
     c.fillText('AM   FM    1    2    3    4    5    6    TAPE',400,212)
   })
   round(g,black,0,-.093,.045,.292,.111,.032,.008)
   decal(g,radio,0,-.093,.063,.237,.093)
   for(const s of sides){
     disc(g,seal,s*.126,-.103,.067,.018,.019)
     box(g,alloy,s*.126,-.092,.078,.002,.009,.003)
   }
   if(tempo){
     for(let j=0;j<2;j++){
       const y=-.188-j*.04
       round(g,black,0,y,.048,.252,.033,.014,.004)
       for(let k=-6;k<=6;k++)box(g,j?alloy:k<0?0x448cc4:0xcd503a,k*.018,y+.009,.056,.013,.003,.002)
       round(g,graphite,j?.04:-.04,y,.065,.026,.031,.024,.005)
     }
   }else for(const x of [-.085,0,.085]){
     disc(g,seal,x,-.209,.046,.034,.023)
     ring(g,tempo?black:graphite,x,-.209,.064,.034,.004)
     box(g,alloy,x,-.185,.063,.004,.012,.003)
   }
   bake(g)
   return
 }
 const material=ford?wood:atlas?piano:element?blue:alloy
 round(g,material,0,-.092,0,ford?.396:.362,.369,.076,ford?.009:.03)
 if(element){
   for(const s of sides)circularVent(g,s*.145,.005,.046)
 }else if(atlas){
   for(const s of sides){
     round(g,chrome,s*.165,-.065,.049,.061,.158,.021,.009)
     box(g,seal,s*.165,-.065,.062,.053,.151,.012)
     for(let i=-5;i<=5;i++)box(g,dashSkin,s*.165,-.065+i*.012,.071,.046,.004,.006)
   }
 }else{
   for(const s of sides)vents(g,s*.087,.009,.042,.154)
 }
 const radio=paint(600,288,(c,w,h)=>{
   c.fillStyle=atlas?'#101c30':ford?'#0c1616':'#18212b';c.fillRect(0,0,w,h)
   c.textAlign='center';c.font='bold 88px monospace';c.fillStyle=ford?'#74db9a':element?'#ff9844':van?'#95d3ec':'#ecf5ff'
   c.fillText(ford?'FM  98.5':'98.5 MHz',300,143)
   c.font='bold 32px Arial'
   c.fillText(atlas?'Radio        Media        Setup':ford?'AM     FM     TAPE':'FM1    1    2    3    4    5    6',300,244)
 })
 const y=atlas?-.06:element?.006:-.094
 round(g,seal,0,y,.049,element?.163:.253,atlas?.149:.096,.026,.009)
 decal(g,radio,0,y,.064,element?.137:.199,atlas?.121:.077)
 for(const s of sides){
   disc(g,chrome,s*(element?.065:.114),y-.039,.071,.016,.016)
   disc(g,black,s*(element?.065:.114),y-.039,.081,.014,.017)
 }
 for(const x of [-.083,0,.083]){
   const dy=element?-.116:-.199
   disc(g,chrome,x,dy,.045,.032,.021)
   disc(g,black,x,dy,.057,.029,.022)
   box(g,0xe2e6ef,x,dy+.021,.07,.004,.011,.003)
 }
 if(van||element){
   const x=van?-.134:0,dy=van?-.132:-.213
   rod(g,chrome,[x,dy,.023],[x,dy+.054,.132],.012)
   round(g,leather,x,dy+.051,.149,.049,.078,.061,.022)
 }
 bake(g)
}

export function interior(root,spec,v){
 const {id,width,height}=spec,ford=id==='crown',element=id==='element'
 const eye=new T.Vector3(...driverEye(spec)),center=-eye.x,w=width/2
 const header=v.a-eye.z,depth=eye.z-v.front,roof=height-eye.y-(ford?.054:id==='atlas'?.198:.093)
 const dash=group(root,'Cockpit')
 dash.position.copy(eye)
 seating(root,spec,v,eye)
 const low=id==='tempo'||id==='camry'||id==='prizm'
 const upper=ford?crownDash:id==='tempo'?tempoDash:dashSkin
 const strip=id==='tempo'?tempoVinyl:low?graphite:ford?wood:element?blue:alloy
 sheet(dash,upper,steps(44,t=>{
   const x=(id==='atlas'?w-.09:w)*(t*2-1)+center
   const rise=.112*Math.exp(-((x/.241)**6))
   return [[x,v.cowl-eye.y+.032,-depth-.019],[x,-.286,-depth*.86],[x,-.277+rise*.62,-.921],
     [x,-.329+rise,-.802],[x,-.376,-.788],[x,-.434,-.671]]
 }))
 round(dash,ford?crownVinyl:upper,center,-.549,-.696,width-.151,.324,.173,.05)
 // Split the trim around the binnacle to keep the scale and needle visible.
 const opening=ford?.243:.209
 for(const s of sides){
   const end=center+s*(w-.085),start=s*opening
   round(dash,strip,(start+end)/2,-.346,-.67,Math.abs(end-start),ford?.145:.088,.061,.018)
 }
 round(dash,upper,0,-.295,-.862,ford?.538:.474,.233,.158,(ford||id==='tempo')?.021:.066)
 round(dash,seal,0,-.277,-.818,.434,.207,.047,.016)
 for(const s of sides){
   const foot=[center+s*(w-(id==='atlas'?.107:.068)),v.cowl-eye.y,-depth]
   const top=[center+s*(w*v.roof-.012),roof,header]
   const middle=foot.map((value,i)=>(value+top[i])/2)
   middle[0]+=s*.02;middle[2]-=.04
   line(dash,upper,[foot,middle,top],ford?.03:.041)
   line(dash,black,[foot,[center+s*(w-.095),v.cowl-eye.y,.158]],.031)
   const x=center+s*w*.43
   line(dash,seal,[[x-.238,-.273,-depth*.89],[x,-.269,-depth*.89],[x+.238,-.273,-depth*.89]],.006)
 }
 round(dash,ford?velour:id==='tempo'?tempoCloth:seal,center,roof+.007,(header+v.b-eye.z)/2,w*v.roof*1.96,.034,v.b-v.a,.016)
 line(dash,upper,[[center-w*v.roof,roof,header],[center,roof+.018,header],[center+w*v.roof,roof,header]],.027)
 if(element)circularVent(dash,-.308,-.324,-.604)
 else if(low){
   round(dash,seal,-.294,-.331,-.616,.121,.076,.026,.009)
   for(let i=-3;i<=3;i++)box(dash,graphite,-.294,-.331+i*.009,-.599,.112,.004,.012)
   round(dash,black,-.294,-.331,-.59,.028,.012,.009,.004)
 }
 else vents(dash,-.319,-.334,-.623,.142)
 disc(dash,chrome,-.315,-.452,-.601,.036,.027)
 disc(dash,black,-.315,-.452,-.584,.032,.02)
 centreStack(dash,id,center)
 const {wheel,update}=instruments(dash,id)
 return driverView(root,dash,eye,update,wheel,header,low?roof+.024:roof)
}
