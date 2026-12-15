import * as T from 'three'
import {paint,object,box,bake,rod} from '../graphics.js'
import {sides,group,round,line,disc,ring,chrome,alloy,seal,black,leather,decal} from '../passat/parts.js'
import {badge,wood,blue} from './trim.js'
import {gauges,steering} from '../passat/instruments.js'

const pointer=new T.MeshBasicMaterial({color:0xff572a})
const arc=t=>Math.PI*(.754+1.492*t)
function hondaDial(parent,x,r,element,kind){
 const speed=kind==='speed',aux=kind==='fuel'
 const max=aux?4:speed?element?120:140:8
 const step=speed?20:1
 const face=paint(512,512,(c,w,h)=>{
   c.translate(w/2,h/2)
   const gradient=c.createRadialGradient(0,0,12,0,0,251)
   gradient.addColorStop(0,element?'#ebece7':'#182339')
   gradient.addColorStop(.88,element?'#bbbdb2':'#0b101d')
   gradient.addColorStop(1,element?'#686864':'#3c6db3')
   c.fillStyle=gradient;c.fillRect(-256,-256,512,512)
   c.textAlign='center';c.textBaseline='middle'
   const ink=element?'#1a1c1e':'#f0f7ff'
   for(let j=0;j<=max/step*5;j++){
     const t=j*step/(5*max),a=arc(t),major=j%5===0
     c.fillStyle=kind==='tach'&&t>.79?'#e73816':ink
     c.save();c.rotate(a);c.fillRect(major?196:214,-3,major?36:16,major?7:4);c.restore()
     if(major){
       c.font='bold '+(speed?39:45)+'px Arial'
       const label=aux?['E','','½','','F'][j/5]:j*step/5
       c.fillText(label,153*Math.cos(a),153*Math.sin(a))
     }
   }
   c.font='bold 25px Arial';c.fillStyle=ink
   c.fillText(speed?'MPH':aux?'FUEL':'×1000',0,-66)
   if(speed){
     c.fillStyle='#0e1a1f';c.fillRect(-96,91,192,52)
     c.fillStyle=element?'#ffc850':'#c4eaff';c.font='bold 32px monospace';c.fillText('P R N D',0,118)
   }
 })
 disc(parent,seal,x,0,0,r+.007,.02)
 ring(parent,element?alloy:chrome,x,0,.011,r+.002,.0036)
 object(parent,new T.CircleGeometry(r,64),new T.MeshBasicMaterial({map:face}),x,0,.012)
 const pivot=group(parent,speed?'Speedometer':aux?'Fuel':'Tachometer')
 pivot.position.set(x,0,.016)
 box(pivot,pointer,r*.373,0,0,r*.953,.0032,.002)
 disc(parent,seal,x,0,.02,.01,.006)
 pivot.rotation.z=-arc(.78)
 return value=>pivot.rotation.z=-arc(Math.min(1,value/max))
}

function fordCluster(dash){
 const frame=group(dash,'Horizontal speedometer')
 frame.position.set(0,-.28,-.74)
 round(frame,wood,0,0,-.026,.51,.178,.052,.012)
 round(frame,chrome,0,0,.001,.456,.142,.008,.004)
 const face=paint(1100,320,(c,w,h)=>{
   c.fillStyle='#10151a';c.fillRect(0,0,w,h);c.textAlign='center'
   c.fillStyle='#e9e7d0';c.font='bold 42px Arial'
   for(let i=0;i<=85;i++){
     const x=80+i*11
     c.fillRect(x-1,105,i%5?2:4,i%5?12:27)
     if(i%10===0)c.fillText(i,x,84)
   }
   c.fillStyle='#c4b16d';c.fillRect(66,139,964,4)
   c.font='27px Arial'
   for(let j=0;j<=130;j+=10)c.fillText(j,80+11*j/1.609,174)
   c.fillText('km/h',1015,174)
   c.font='bold 28px Arial';c.fillStyle='#e9e7d0';c.fillText('MPH',550,37)
   c.fillText('E   ▰▰▰▰   F',196,255);c.fillText('P   R   N   D   2   1',546,255);c.fillText('C   ▰▰   H',904,255)
 })
 decal(frame,face,0,0,.007,.361,.132)
 const needle=box(frame,pointer,0,.02,.011,.004,.054,.003)
 needle.name='Speedometer'
 box(frame,pointer,.009,-.045,.011,.014,.003,.002)
 return (gear,mph)=>{needle.position.x=(80+11*Math.min(85,mph)-550)*.361/1100}
}

export function instruments(dash,id){
 if(id==='atlas')return {update:gauges(dash,'ATLAS'),wheel:steering(dash)}
 const ford=id==='crown',element=id==='element'
 let update
 if(ford)update=fordCluster(dash)
 else{
   const cluster=group(dash,'Instruments')
   cluster.position.set(0,-.269,-.756)
   const speed=hondaDial(cluster,0,.082,element,'speed')
   const tach=hondaDial(cluster,-.145,.054,element,'tach')
   hondaDial(cluster,.145,.054,element,'fuel')
   bake(cluster)
   update=(gear,mph,rpm)=>{speed(mph);tach(.72+5.71*rpm)}
 }
 const column=group(dash,'Column'),wheel=group(column,'Steering wheel')
 column.position.set(0,-.308,-.563);column.rotation.x=-.21
 const rim=ford?blue:leather
 ring(wheel,rim,0,0,0,ford?.19:.181,ford?.014:.019)
 ring(wheel,seal,0,0,.009,ford?.182:.165,.0015)
 disc(column,black,0,-.023,-.083,.046,.114)
 for(const s of sides){
   rod(column,black,[0,0,-.091],[s*.197,.023,-.087],.01)
   round(column,black,s*.189,.023,-.087,.059,.025,.026,.011)
   if(ford){
     round(wheel,blue,s*.119,0,0,.149,.061,.033,.012)
     box(wheel,wood,s*.134,0,.019,.107,.028,.004)
   }else{
     round(wheel,leather,s*.128,0,0,.113,.066,.041,.019).rotation.z=s*.12
     round(wheel,element?blue:alloy,s*.126,.004,.021,.069,.045,.013,.006)
     for(let j=-1;j<=1;j++)round(wheel,black,s*(.121+j*.016),.006,.028,.013,.019,.006,.002)
     line(wheel,leather,[[s*.045,-.018,0],[s*(element?.041:.069),-.103,.002],[s*(element?.024:.093),element?-.173:-.149,0]],.022)
     line(wheel,alloy,[[s*.052,-.041,.02],[s*(element?.038:.073),-.101,.021],[s*(element?.023:.088),element?-.154:-.139,.018]],.005)
   }
 }
 if(ford){
   line(column,chrome,[[.041,0,-.137],[.144,.016,-.109],[.237,.052,-.097]],.007)
   round(column,blue,.237,.052,-.097,.062,.028,.033,.013).rotation.z=.48
 }
 round(wheel,rim,0,-.008,.012,ford?.207:.169,ford?.086:.132,.056,.027)
 if(ford)round(wheel,wood,0,-.006,.04,.171,.055,.009,.004)
 badge(wheel,id,0,0,.047,ford?.04:.026)
 bake(column);bake(wheel)
 return {wheel,update}
}
