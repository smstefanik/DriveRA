import * as T from 'three'
import {paint,object,box,bake} from '../graphics.js'
import {sides,group,round,disc,ring,chrome,alloy,seal,black,decal} from './parts.js'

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
