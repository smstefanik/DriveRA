import * as T from 'three'
import {paint,object,box,oval,bake} from '../graphics.js'
import {sides,group,round,disc,ring,chrome,alloy,seal,piano,black,leather,line,emblem,decal} from './parts.js'

const light=new T.MeshBasicMaterial({color:0xfaffff})
const ruby=new T.MeshBasicMaterial({color:0xff3020})
const angle=t=>Math.PI*(.737+1.526*t)
function dial(tach){
 return paint(768,768,(c,w,h)=>{
   c.translate(w/2,h/2)
   const gradient=c.createRadialGradient(0,0,10,0,0,380)
   gradient.addColorStop(0,'#2d3137');gradient.addColorStop(.7,'#171b21');gradient.addColorStop(1,'#030609')
   c.fillStyle=gradient;c.fillRect(-384,-384,w,h)
   c.textAlign='center';c.textBaseline='middle'
   for(let i=0;i<=40;i++){
     const a=angle(i/40),major=i%5===0
     c.fillStyle=tach&&i>=32?'#ff3724':'#fcfcff'
     c.save();c.rotate(a)
     c.fillRect(major?300:332,-5,major?56:23,major?13:7);c.restore()
     if(major){
       c.font='bold 60px Arial'
       c.fillText(i/5*(tach?1:20),244*Math.cos(a),244*Math.sin(a))
     }
   }
   c.fillStyle='#e1e4ea';c.font='bold 31px Arial'
   c.fillText(tach?'1/min x1000':'mph',0,-113)
   c.translate(0,209)
   c.fillStyle='#111418';c.beginPath();c.arc(0,0,132,0,Math.PI*2);c.fill()
   c.lineWidth=5;c.strokeStyle='#777f89';c.stroke()
   for(let i=0;i<=8;i++){
     c.save();c.rotate(Math.PI*(1+i/8));c.fillStyle=i===0&&!tach?'#f32212':'#eee';c.fillRect(88,-3,25,6);c.restore()
   }
   c.font='bold 27px Arial';c.fillText(tach?'°F':'FUEL',0,55)
   c.rotate(tach?-1.57:-.72);c.fillStyle='#ff2812';c.fillRect(-9,-5,111,10)
 })
}
export function gauges(dash,model='PASSAT'){
 const cluster=group(dash,'Instruments')
 cluster.position.set(0,-.271,-.755)
 round(cluster,black,0,0,-.023,.409,.204,.041,.02)
 const needles=sides.map(s=>{
   const x=s*.112
   disc(cluster,seal,x,0,0,.081,.021)
   ring(cluster,chrome,x,0,.014,.077,.003)
   object(cluster,new T.CircleGeometry(.074,64),new T.MeshBasicMaterial({map:dial(s<0)}),x,0,.013)
   const pivot=group(cluster,'Needle')
   pivot.position.set(x,0,.016)
   const needle=box(pivot,ruby,.029,0,0,.078,.003,.002)
   needle.name=s<0?'Tachometer':'Speedometer'
   disc(cluster,alloy,x,0,.018,.013,.005)
   disc(cluster,seal,x,0,.022,.01,.004)
   return pivot
 })
 const lcd=paint(320,448,()=>{})
 decal(cluster,lcd,0,0,.014,.074,.104)
 bake(cluster)
 let last=''
 return (gear,mph,rpm)=>{
   needles[0].rotation.z=-angle((.8+5.7*rpm)/8)
   needles[1].rotation.z=-angle(Math.min(1,mph/160))
   if(last===gear+' '+mph)return
   last=gear+' '+mph
   const c=lcd.image.getContext('2d')
   c.fillStyle='#0c1016';c.fillRect(0,0,320,448)
   c.textAlign='center';c.fillStyle='#f3f6ff'
   c.font='bold 46px Arial';c.fillText('D'+gear,160,57)
   for(const y of [80,353])c.fillRect(13,y,294,4)
   c.font='bold 116px Arial';c.fillText(mph,160,233)
   c.font='bold 43px Arial';c.fillText('mph',160,303)
   c.font='34px Arial';c.fillText(model,160,412)
   lcd.needsUpdate=true
 }
}
export function steering(dash){
 const column=group(dash,'Steering column')
 column.position.set(0,-.306,-.568);column.rotation.x=-.235
 const wheel=group(column,'Steering wheel')
 disc(column,black,0,-.022,-.097,.038,.133)
 ring(wheel,leather,0,0,0,.18,.019)
 ring(wheel,black,0,0,.01,.165,.0015)
 for(const s of sides){
   oval(wheel,leather,s*.163,.044,.002,.021,.037,.02)
   const spoke=round(wheel,leather,s*.12,.005,0,.109,.065,.045,.021)
   spoke.rotation.z=s*.139
   const pad=round(wheel,piano,s*.122,.007,.021,.068,.047,.011,.005)
   pad.rotation.z=s*.139
   const keys=paint(320,224,c=>{
     c.fillStyle='#151619';c.fillRect(0,0,320,224)
     c.textAlign='center';c.font='bold 51px Arial';c.fillStyle='#f6f6fa'
     c.fillText(s<0?'+':'▲',160,55);c.fillText(s<0?'−':'▼',160,209)
     c.fillText(s<0?'◀  ♪  ▶':'◀ OK ▶',160,131)
     c.strokeStyle='#696971';c.lineWidth=4;c.strokeRect(98,72,124,76)
   })
   decal(wheel,keys,s*.122,.007,.027,.06,.042).rotation.z=s*.139
   line(wheel,chrome,[[s*.165,-.01,.019],[s*.092,-.028,.024],[s*.061,-.072,.022],[s*.027,-.162,.016]],.0045)
   line(wheel,leather,[[s*.055,-.049,0],[s*.037,-.098,0],[s*.016,-.17,0]],.021)
   line(wheel,alloy,[[s*.057,-.059,.019],[s*.037,-.104,.02],[s*.014,-.159,.02]],.007)
   line(column,black,[[s*.064,.009,-.094],[s*.154,.028,-.09],[s*.209,.046,-.072]],.009)
   round(column,black,s*.193,.044,-.077,.062,.022,.027,.01).rotation.z=s*.23
   for(let i=0;i<4;i++)box(column,light,s*(.185+i*.006),.044,-.062,.003,.004,.001)
 }
 round(wheel,leather,0,-.007,.009,.18,.127,.05,.025)
 emblem(wheel,0,.001,.036,.035)
 const airbag=paint(256,48,c=>{
   c.fillStyle='#797a7e';c.font='bold 36px Arial';c.textAlign='center';c.fillText('AIRBAG',128,38)
 })
 decal(wheel,airbag,0,-.048,.035,.047,.008)
 bake(wheel);bake(column)
 return wheel
}
