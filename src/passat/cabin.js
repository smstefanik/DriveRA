import * as T from 'three'
import {paint,box,oval,object,rod,bake} from '../graphics.js'
import {driverEye} from '../vehicles.js'
import {steps,sides,group,round,ring,disc,sheet,line,chrome,alloy,leather,black,piano,dashSkin,seal,decal,finish} from './parts.js'
import {gauges,steering} from './instruments.js'

function upholstery(root,stop){
 const seats=group(root,'Seating and door cards')
 box(seats,seal,0,.251,.07,1.62,.067,3.24)
 round(seats,leather,0,.483,.986,1.473,.182,.483,.088)
 round(seats,leather,0,.728,1.246,1.457,.601,.207,.082).rotation.x=.22
 round(seats,black,0,.933,1.468,1.445,.078,.498,.037)
 round(seats,stop,0,.999,1.578,.336,.035,.039,.014)
 round(seats,leather,0,.541,.031,.23,.158,.494,.069)
 round(seats,black,0,.427,-.343,.249,.192,.63,.046)
 round(seats,alloy,0,.524,-.386,.183,.013,.264,.006)
 round(seats,piano,0,.533,-.386,.157,.013,.232,.006)
 rod(seats,chrome,[0,.54,-.427],[0,.647,-.441],.019)
 round(seats,leather,0,.66,-.441,.071,.067,.092,.027)
 round(seats,chrome,0,.686,-.441,.059,.013,.063,.006)
 for(const s of sides){
   const x=s*.377
   round(seats,leather,x,.448,-.068,.512,.157,.514,.067)
   round(seats,leather,x,.773,.214,.472,.659,.163,.079).rotation.x=.19
   for(const a of sides){
     oval(seats,leather,x+a*.203,.772,.156,.064,.321,.102).rotation.x=.19
     rod(seats,chrome,[x+a*.074,1.03,.271],[x+a*.074,1.181,.286],.008)
     line(seats,black,[[x+a*.154,.561,.08],[x+a*.16,.75,.103],[x+a*.123,1.044,.185]],.004)
   }
   round(seats,leather,x,1.168,.285,.277,.196,.17,.067).rotation.x=-.109
   round(seats,leather,s*.481,1.058,1.288,.251,.181,.143,.061)
   round(seats,dashSkin,s*.818,.612,.113,.125,.565,2.45,.058)
   round(seats,leather,s*.78,.633,-.026,.139,.114,1.72,.042)
   for(const z of [-.469,.683]){
     round(seats,alloy,s*.753,.787,z,.018,.044,.931,.008)
     round(seats,black,s*.745,.746,z-.21,.038,.093,.214,.018)
     round(seats,chrome,s*.719,.76,z-.21,.031,.024,.16,.011)
   }
   line(seats,black,[[s*.819,.782,.154],[s*.779,1.031,.127],[s*.69,1.387,.081]],.051)
 }
 bake(seats)
}

export function vents(g,x,y,z,width){
 round(g,chrome,x,y,z,width,.083,.034,.014)
 round(g,seal,x,y,z+.006,width-.007,.076,.031,.013)
 for(let i=-3;i<=3;i++){
   box(g,black,x,y+i*.009,z+.022,width-.021,.004,.012)
   box(g,0x404144,x,y+i*.009+.002,z+.028,width-.022,.001,.001)
 }
 for(const s of sides)box(g,seal,x+s*.031,y,z+.023,.004,.063,.006)
 round(g,alloy,x,y,z+.03,.029,.006,.006,.003)
}
function consolePanel(g){
 const origin=group(g,'Centre stack')
 origin.position.set(.37,-.318,-.645)
 round(origin,piano,0,-.118,0,.328,.385,.068,.028)
 for(const s of sides){
   vents(origin,s*.098,.015,.042,.135)
   line(origin,chrome,[[s*.167,.052,.03],[s*.157,-.139,.034],[s*.141,-.307,.031]],.003)
 }
 const clock=paint(256,256,c=>{
   c.translate(128,128);c.fillStyle='#07090a';c.fillRect(-128,-128,256,256)
   c.fillStyle='#fff'
   for(let i=0;i<12;i++){c.fillRect(-4,-113,8,21);c.rotate(Math.PI/6)}
   c.rotate(-1.03);c.fillRect(-5,-66,10,68);c.rotate(2.1);c.fillRect(-4,-96,8,98)
 })
 ring(origin,chrome,0,.014,.067,.026,.003)
 object(origin,new T.CircleGeometry(.024,48),new T.MeshBasicMaterial({map:clock}),0,.014,.067)
 const display=paint(640,360,(c,w,h)=>{
   c.fillStyle='#0f131a';c.fillRect(0,0,w,h)
   c.fillStyle='#9f1b19';c.fillRect(0,0,w,55)
   c.fillStyle='#fff';c.font='bold 32px Arial';c.fillText('FM',21,41)
   c.font='bold 61px Arial';c.textAlign='center';c.fillText('98.5 MHz',320,179)
   c.font='27px Arial';c.fillText('Band      Stations      Seek      Setup',320,334)
 })
 decal(origin,display,0,-.122,.037,.193,.109)
 for(const s of sides){
   disc(origin,chrome,s*.123,-.161,.042,.021,.018)
   disc(origin,black,s*.123,-.161,.047,.019,.018)
   for(let i=0;i<3;i++)round(origin,black,s*.123,-.064-i*.026,.037,.044,.023,.006,.003)
 }
 for(const x of [-.09,0,.09]){
   disc(origin,alloy,x,-.247,.041,.037,.02)
   disc(origin,seal,x,-.247,.05,.033,.025)
   box(origin,0xf8f8ff,x,-.221,.063,.003,.011,.003)
 }
 bake(origin)
}

export function cabin(root,spec,detail,stop){
 upholstery(root,stop)
 const dash=group(root,'Cockpit'),eye=new T.Vector3(...driverEye(spec))
 dash.position.copy(eye)
 const center=-eye.x
 if(!detail){
   round(dash,black,center,-.438,-.889,1.547,.266,.526,.092)
   ring(dash,leather,0,-.297,-.568,.18,.019)
   bake(dash)
   return
 }
 const lining=finish('Headliner',0x6e6d68,.86)
 const cowl=steps(32,t=>{
   const x=1.64*t-.82
   const mound=.116*Math.exp(-(((x-center)/.238)**4))
   return [[x+center,-.308,-1.235],[x+center,-.284,-1.036],[x+center,-.31+mound*.52,-.897],
     [x+center,-.319+mound,-.796],[x+center,-.336+mound,-.723],[x+center,-.371+mound,-.689],
     [x+center,-.469,-.666],[x+center,-.737,-.723]]
 })
 // Leave the gauge opening clear by stopping the driver's binnacle behind the dials.
 for(const row of cowl)if(Math.abs(row[0][0])<.237)for(const p of row)p[2]=Math.min(p[2],-.796)
 sheet(dash,dashSkin,cowl)
 round(dash,dashSkin,0,-.301,-.819,.473,.237,.133,.065)
 round(dash,seal,0,-.293,-.779,.427,.208,.046,.022)
 for(const s of sides){
   const foot=[center+s*.829,-.337,-1.227]
   const top=[center+s*.673,.139,-.329]
   line(dash,black,[foot,[center+s*.77,-.042,-.789],top],.037)
   line(dash,black,[[foot[0],-.282,-1.19],[center+s*.747,-.033,-.765],top],.029)
   line(dash,black,[[center+s*.812,-.331,-1.206],[center+s*.813,-.307,-.329],[center+s*.812,-.283,.106]],.043)
 }
 round(dash,lining,center,.134,.218,1.321,.039,1.065,.018)
 line(dash,black,[[center-.68,.137,-.326],[center,.169,-.351],[center+.68,.137,-.326]],.026)
 for(const s of sides){
   const x=center+s*.367
   line(dash,seal,[[x-.262,-.289,-1.071],[x,-.28,-1.075],[x+.278,-.286,-1.08]],.007)
 }
 round(dash,black,center,-.566,-.692,1.573,.349,.148,.061)
 round(dash,alloy,center+.427,-.346,-.657,.491,.069,.054,.013)
 round(dash,alloy,-.316,-.346,-.65,.213,.071,.053,.012)
 vents(dash,-.301,-.337,-.61,.166)
 vents(dash,1.017,-.337,-.61,.153)
 disc(dash,chrome,-.299,-.453,-.604,.043,.024)
 disc(dash,black,-.299,-.453,-.585,.039,.022)
 round(dash,alloy,-.299,-.453,-.567,.015,.055,.016,.005).rotation.z=.47
 consolePanel(dash)
 const update=gauges(dash),wheel=steering(dash)
 return driverView(root,dash,eye,update,wheel)
}

export function driverView(root,dash,eye,update,wheel,header=-.335,roof=.166){
 const center=-eye.x
 const mirror=group(dash,'Rear view mirror')
 mirror.position.set(center,.108,Math.min(-.574,header-.043))
 mirror.rotation.y=-.265
 round(mirror,black,0,0,0,.264,.081,.03,.014)
 line(mirror,black,[[0,.019,-.016],[0,.051,-.033],[0,.059,.064],[0,(roof-.122)/.865,(header-mirror.position.z)/.865]],.009)
 mirror.scale.setScalar(.865)
 const silver=finish('Mirror glass',0x859095,.1,.85)
 const screen=round(mirror,silver,0,0,.014,.246,.066,.005,.002)
 bake(dash)
 // Use the actual mirror in both views and keep the cabin visible through glass.
 const live=group(root,'Driver view')
 // Local windshield tint fades toward the driver's sightline.
 const tint=paint(16,256,(c,w,h)=>{
   const grad=c.createLinearGradient(0,0,0,h)
   grad.addColorStop(0,'#122838aa');grad.addColorStop(.22,'#34506510');grad.addColorStop(1,'#50607900')
   c.fillStyle=grad;c.fillRect(0,0,w,h)
 })
 const visor=decal(live,tint,center,.011,-.549,1.46,.291)
 visor.material.depthWrite=false
 live.visible=false
 const side=mirror.position.x
 update(1,0,0)
 return {group:live,eye,screen,update(gear,mph,rpm,steer,aspect){
   mirror.position.x=Math.min(side,Math.max(0,.434*aspect-.129))
   mirror.rotation.y=-mirror.position.x*.62
   wheel.rotation.z=-steer*1.05
   update(gear,mph,rpm)
 }}
}
