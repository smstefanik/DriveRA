import * as T from 'three'
import {sample} from './course.js'
import {margin} from './terrain.js'
import {bake,box,mat,object,oval,paint,rod} from './graphics.js'

import {roadAmerica,formulaOne} from './spectator-logos.js'

// Keep the vector artwork proportional on the curved fabric.
function print(g,hat,teen){
 const f1=teen&&!hat
 const r=hat?.141:.236,depth=hat?.147:.162,height=hat?.081:.17,angle=hat?1.65:1.28
 const map=paint(768,384,(c,w,h)=>{
   if(hat){c.fillStyle='#fff';c.fillRect(0,0,w,h)}
   const scale=f1?.00222:hat?.00062:.00143
   c.translate(w/2,h*(hat?.45:.5))
   c.scale(w*scale/(r*angle),h*scale/height)
   c.translate(f1?-60:-69.39,f1?-15:-59.275)
   c.fillStyle=hat?'#171719':f1?'#ff1810':'#ff811c'
   c.fill(new Path2D(f1?formulaOne:roadAmerica))
 })
 const surface=new T.CylinderGeometry(r,r,height,32,1,true,-angle/2,angle)
 const material=new T.MeshStandardMaterial({map,alphaTest:.35,emissive:hat?0:f1?0xa50800:0x7f3700})
 object(g,surface,material,0,hat?1.739:1.28,0).scale.z=depth/r
}

function eyewear(g,teen){
 const frame=teen?new T.MeshStandardMaterial({color:0xe5f6ff,transparent:true,opacity:.67,roughness:.2}):mat(0x10151d)
 const lens=teen?new T.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:.09,depthWrite:false}):
   new T.MeshBasicMaterial({map:paint(128,128,c=>{
     const sky=c.createLinearGradient(40,0,80,128)
     for(const [t,color] of [[0,'#053296'],[.39,'#009dff'],[.5,'#9cefff'],[.54,'#0053b2'],[1,'#051542']])
       sky.addColorStop(t,color)
     c.fillStyle=sky;c.fillRect(0,0,128,128)
   })})
 box(g,frame,0,1.655,.151,.034,.009,.008)
 for(const s of [-1,1]){
   const x=s*.057
   const rim=object(g,new T.TorusGeometry(.043,.005,8,32),frame,x,1.647,.141)
   rim.scale.y=.77;rim.rotation.y=s*.23
   const glass=object(g,new T.CircleGeometry(.042,32),lens,x,1.647,.141)
   glass.scale.y=.77;glass.rotation.y=s*.23
   rod(g,frame,[s*.1,1.657,.132],[s*.132,1.652,.009],.005)
 }
}

function headset(g,side){
 const black=0x1c1d23,orange=0xff6905
 const band=object(g,new T.TorusGeometry(.157,.011,8,40,Math.PI),mat(black),0,1.669,-.016)
 band.scale.set(1,1.1,2)
 for(const s of [-1,1]){
   oval(g,black,s*.139,1.632,0,.032,.089,.072)
   oval(g,orange,s*.168,1.632,0,.041,.084,.072)
   oval(g,black,s*.204,1.633,0,.009,.028,.027)
   rod(g,black,[s*.158,1.696,0],[s*.192,1.64,0],.009)
 }
 const x=side*.18
 rod(g,black,[x,1.688,.018],[x,1.739,.018],.012)
 rod(g,black,[x,1.726,.018],[side*.206,1.886,.018],.005)
 oval(g,black,side*.206,1.886,.018,.006,.01,.006)
}

function fan(g,teen){
 const skin=0xe5a474,dark=0x15171d,shirt=teen?0x17181d:0x414248,cap=teen?dark:0x94969b
 const side=teen?1:-1
 for(const s of [-1,1]){
   const x=s*.134
   oval(g,dark,x,.065,.04,.078,.065,.15)
   rod(g,0x304361,[x,.1,0],[s*.1,.93,0],.096)
 }
 oval(g,0x304361,0,.91,0,.215,.14,.14)
 object(g,new T.CylinderGeometry(.238,.212,.52,24),mat(shirt),0,1.187,0).scale.z=.68
 oval(g,shirt,0,1.421,0,.236,.082,.158)
 rod(g,skin,[0,1.445,0],[0,1.575,0],.08)
 oval(g,shirt,0,1.391,-.133,.215,.168,.119)
 for(const s of [-1,1]){
   oval(g,shirt,s*.122,1.475,-.032,.1,.06,.161)
   rod(g,0xbabac0,[s*.085,1.467,.159],[s*.087,1.371,.161],.006)
 }
 print(g,false,teen)
 eyewear(g,teen)
 headset(g,-side)
 const hair=0xf7c86a
 oval(g,hair,0,1.653,-.04,.126,.142,.113)
 oval(g,skin,0,1.642,0,.123,.15,.132)
 oval(g,skin,0,1.618,.129,.018,.022,.018)
 for(const s of [-1,1]){
   oval(g,hair,s*.098,1.651,.064,.034,.045,.043)
   oval(g,hair,s*.092,1.582,-.068,.047,.071,.054)
   oval(g,hair,s*.063,1.684,.098,.038,.012,.023)
   oval(g,dark,s*.046,1.65,.123,.011,.016,.007)
   oval(g,0xffffff,s*.046,1.655,.13,.003,.004,.002)
   rod(g,hair,[s*.031,1.681,.123],[s*.066,1.677,.108],.005)
   rod(g,0x853e35,[0,1.572,.118],[s*.037,1.584,.116],.005)
 }
 object(g,new T.CylinderGeometry(.14,.14,.082,40),mat(cap),0,1.739,0).scale.z=.146/.14
 oval(g,cap,0,1.78,0,.14,.049,.146)
 oval(g,cap,0,1.699,.138,.133,.013,.115)
 if(teen)print(g,true,teen)

 // Rest the inside arm and wave with the outside one.
 for(const s of [-1,1]){
   const shoulder=[s*.213,1.381,0]
   const elbow=s===side?[s*.432,1.558,.065]:[s*.29,1.097,.019]
   oval(g,shirt,...shoulder,.091,.093,.103)
   rod(g,shirt,shoulder,elbow,.078)
   oval(g,shirt,...elbow,.078,.078,.078)
   if(s!==side){
     rod(g,shirt,elbow,[s*.274,.858,.12],.069)
     oval(g,skin,s*.274,.82,.12,.05,.084,.046)
   }
 }
 const wave=new T.Group()
 wave.position.set(side*.432,1.558,.065);g.add(wave)
 rod(wave,shirt,[0,0,0],[0,.27,.059],.065)
 oval(wave,skin,0,.31,.06,.059,.078,.033)
 for(let i=-1.5;i<=1.5;i++){
   const tip=[i*.037,.445-.012*Math.abs(i),.06]
   rod(wave,skin,[i*.024,.34,.06],tip,.012)
   oval(wave,skin,...tip,.012,.012,.012)
 }
 rod(wave,skin,[-side*.034,.306,.06],[-side*.091,.361,.065],.017)
 oval(wave,skin,-side*.091,.361,.065,.017,.017,.017)
 bake(wave);bake(g)
 return wave
}

export function turnSevenFans(scene){
 // In front of the first bleachers, before the catch fence starts at 2890 m.
 const station=2872.5
 const edge=s=>sample(s,-margin(s,-1)).p
 const tangent=edge(station+1).sub(edge(station-1))
 const yaw=Math.atan2(-tangent.z,tangent.x)
 // The lawn sits below the track. Stand on the concrete footing of the wall.
 const footing=new T.Group()
 scene.add(footing)
 footing.rotation.y=yaw
 footing.position.copy(edge(station))
 footing.translateZ(-.73)
 box(footing,0xbababb,0,-.32,0,2.25,.5,.87)
 const waves=[72,62].map((inches,i)=>{
   const g=new T.Group()
   scene.add(g)
   g.rotation.y=yaw
   g.position.copy(edge(station))
   g.translateZ(-.69)
   g.translateX(i?.34:-.34)
   g.position.y=footing.position.y-.07
   g.scale.setScalar(inches*.0254/1.829)
   return fan(g,i===1)
 })
 return time=>{
   waves[0].rotation.z=.13+.46*Math.sin(time*5.2)
   waves[1].rotation.z=-.14+.55*Math.sin(time*6.6+1.2)
 }
}
