import * as T from 'three'
import {paint,object,box,bake,rod} from '../graphics.js'
import {finish,sides,group,round,line,disc,ring,chrome,alloy,seal,black,leather,decal} from '../passat/parts.js'
import {badge,wood,blue,crownVinyl,tempoVinyl} from './trim.js'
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
 if(id==='prizm'||id==='camry'||id==='tempo')return sedanInstruments(dash,id)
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
 const rim=ford?crownVinyl:leather
 ring(wheel,rim,0,0,0,ford?.19:.181,ford?.014:.019)
 ring(wheel,ford?crownVinyl:seal,0,0,.009,ford?.182:.165,.0015)
 disc(column,black,0,-.023,-.083,.046,.114)
 for(const s of sides){
   rod(column,black,[0,0,-.091],[s*.197,.023,-.087],.01)
   round(column,black,s*.189,.023,-.087,.059,.025,.026,.011)
   if(ford){
     round(wheel,rim,s*.125,.011,0,.138,.048,.033,.012).rotation.z=s*.17
     round(wheel,rim,s*.091,-.098,0,.039,.137,.031,.012).rotation.z=s*.49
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
   round(column,chrome,.237,.052,-.097,.062,.028,.033,.013).rotation.z=.48
 }
 round(wheel,rim,0,-.008,.012,ford?.207:.169,ford?.12:.132,.056,.027)
 if(ford){
   round(wheel,finish('Horn pad piping',0x888681,.64),0,-.006,.04,.176,.088,.009,.004)
   round(wheel,rim,0,-.006,.044,.172,.084,.009,.004)
 }
 badge(wheel,id,0,0,ford?.05:.047,ford?.023:.026)
 bake(column);bake(wheel)
 return {wheel,update}
}

function sedanInstruments(dash,id){
 const rim=id==='tempo'?tempoVinyl:leather
 const prizm=id==='prizm',central=prizm||id==='tempo',ink=prizm?'#ffefd4':central?'#c2f6db':'#eff4e6'
 const cluster=group(dash,'Analog instruments')
 cluster.position.set(0,-.266,-.754)
 const dial=(name,x,r,max,step)=>{
   const speed=name==='Speedometer',tach=name==='Tachometer'
   const texture=paint(512,512,c=>{
     c.translate(256,256);c.textAlign='center';c.textBaseline='middle'
     c.fillStyle=central?'#101619':'#111216';c.fillRect(-256,-256,512,512)
     const divisions=5*max/step
     for(let i=0;i<=divisions;i++){
       const a=arc(i/divisions),major=i%5===0
       c.fillStyle=tach&&i/divisions>=.8?'#ed5427':ink
       c.save();c.rotate(a);c.fillRect(major?199:219,-2,major?39:17,major?6:4);c.restore()
       if(major){
         const value=i/5*step
         const label=speed||tach?value:value===0?name==='Fuel'?'E':'C':value===max?name==='Fuel'?'F':'H':''
         c.font='bold '+(speed?36:41)+'px Arial'
         c.fillText(label,157*Math.cos(a),157*Math.sin(a))
       }
     }
     c.font='bold 26px Arial';c.fillStyle=ink
     c.fillText(speed?'MPH':tach?'×1000 r/min':name.toUpperCase(),0,speed&&!central?57:-68)
     if(speed){
       if(!central){
       c.strokeStyle=ink;c.lineWidth=4;c.beginPath();c.arc(0,-45,51,Math.PI,2*Math.PI);c.stroke()
       c.fillText('E',-65,-49);c.fillText('F',65,-49)
       c.strokeStyle='#ff6930';c.lineWidth=6;c.beginPath();c.moveTo(0,-45);c.lineTo(32,-75);c.stroke()
     }
     c.fillStyle='#040505';c.fillRect(-105,87,210,49)
       c.font='bold 35px monospace';c.fillStyle=ink;c.fillText(central?'0 1 9 9 2':'0 1 9 9 9',0,112)
     }
   })
   disc(cluster,seal,x,0,0,r+.005,.015)
   ring(cluster,central?black:leather,x,0,.009,r+.001,.003)
   object(cluster,new T.CircleGeometry(r,64),new T.MeshBasicMaterial({map:texture}),x,0,.011)
   const pivot=group(cluster,name)
   pivot.position.set(x,0,.016)
   box(pivot,pointer,r*.38,0,0,r*.985,.003,.002)
   disc(cluster,black,x,0,.018,.009,.005)
   return value=>pivot.rotation.z=-arc(Math.min(1,value/max))
 }
 const speed=dial('Speedometer',central?0:.069,central?.084:.072,prizm?110:central?100:140,central?10:20)
 const tach=central?null:dial('Tachometer',-.084,.066,8,1)
 if(central)dial('Fuel',.138,.041,4,1)(3)
 if(central)dial('Temp',-.138,.041,4,1)(1.9)
 bake(cluster)
 const column=group(dash,'Column'),wheel=group(column,'Steering wheel')
 column.position.set(0,-.307,-.566);column.rotation.x=-.205
 ring(wheel,rim,0,0,0,.184,central?.015:.018)
 ring(wheel,seal,0,0,.009,.17,.0017)
 disc(column,black,0,-.023,-.089,.047,.125)
 for(const s of sides){
   rod(column,black,[0,0,-.089],[s*.206,.032,-.079],.009)
   round(column,black,s*.193,.031,-.079,.066,.024,.026,.01).rotation.z=s*.151
   round(wheel,rim,s*.126,.002,0,.119,central?.059:.048,.042,.018).rotation.z=s*(central?.065:.173)
   if(central){
     round(wheel,black,s*.134,.001,.019,.048,.039,.009,.004)
     for(const y of [-.009,.009])box(wheel,rim,s*.134,y,.024,.041,.014,.005)
   }else{
     line(wheel,rim,[[s*.053,-.046,0],[s*.048,-.099,.002],[s*.026,-.173,0]],.02)
   }
 }
 round(wheel,rim,0,-.007,.01,central?.211:.181,central?.122:.137,.059,central?.015:.029)
 round(wheel,black,0,-.005,.04,central?.182:.166,central?.099:.111,.009,.004)
 round(wheel,rim,0,-.005,.044,central?.178:.162,central?.095:.107,.009,.004)
 badge(wheel,id,0,0,.052,central?.036:.029)
 bake(wheel);bake(column)
 return {wheel,update(gear,mph,rpm){
   speed(mph)
   if(tach)tach(.78+5.65*rpm)
 }}
}
