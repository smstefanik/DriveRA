import {doors,consoleTunnel,fascia,steering,fitCluster} from '../road/dashboard.js'
import * as T from 'three'
import {paint,box,oval,rod,bake} from '../graphics.js'
import {driverEye} from '../vehicles.js'
import {sides,group,round,ring,line,chrome,alloy,leather,black,dashSkin,seal,decal,finish} from './parts.js'
import {gauges} from './instruments.js'

function upholstery(root,stop){
 const seats=group(root,'Seating and door cards')
 box(seats,seal,0,.251,.07,1.62,.067,3.24)
 round(seats,leather,0,.483,.986,1.473,.182,.483,.088)
 round(seats,leather,0,.728,1.246,1.457,.601,.207,.082).rotation.x=.22
 round(seats,black,0,.933,1.468,1.445,.078,.498,.037)
 round(seats,stop,0,.999,1.578,.336,.035,.039,.014)
 doors(seats,.802,.883,dashSkin,leather,alloy)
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
   line(seats,black,[[s*.819,.782,.154],[s*.779,1.031,.127],[s*.69,1.387,.081]],.051)
 }
 bake(seats)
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
 fascia(dash,center,1.225,spec)
 consoleTunnel(dash,center)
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
 const update=gauges(dash),wheel=steering(dash,spec)
 fitCluster(dash)
 return driverView(root,dash,eye,update,wheel)
}

export function driverView(root,dash,eye,update,wheel,header=-.335,roof=.166){
 const center=-eye.x
 const mirror=group(dash,'Rear view mirror')
 mirror.position.set(center,Math.min(.108,roof-.02),Math.min(-.574,header-.043))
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
