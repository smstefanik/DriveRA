import * as T from 'three'
import {box,rod,object,mat} from './graphics.js'

const black=0x151620,satin=0x30303b,white=0xfffaf1,wine=0x981535,gold=0xeab960
const skin=[0xe5a479,0xa56342,0xf0bf95,0x81472f,0xc68153]
const hair=[0x33221c,0x17151a,0xbc793c,0x29191c,0x6e3723]
const coats=[0x3895a2,0xe4a039,0x567ab0,0xbb5160,0x59754c,0x9575ac]
const ball=new T.SphereGeometry(1,10,8)
const torso=new T.CylinderGeometry(.225,.176,.47,12)
const sash=new T.CylinderGeometry(.19,.185,.135,16)
const bowl=new T.CylinderGeometry(.116,.085,.19,12)
const oval=(g,color,x,y,z,w,h,d)=>{
 const m=object(g,ball,mat(color),x,y,z)
 m.scale.set(w,h,d)
 return m
}

function person(g,role,id){
 const usher=role==='usher',staff=role!=='guest'
 const face=skin[id%skin.length],cut=hair[id%hair.length]
 const top=usher?black:staff?white:coats[(id+Math.floor(id/6))%coats.length]
 const pants=staff?black:id%2?0x29374d:0x444350
 const snack=!staff&&id%2===0
 oval(g,0x21131f,0,.005,0,.36,.009,.24)
 for(const s of [-1,1]){
   const x=s*.106,z=s*.045
   rod(g,pants,[x,.88,0],[x,.48,z+.025],.088)
   rod(g,pants,[x,.49,z+.025],[x*1.2,.087,z],.076)
   oval(g,staff?0x121217:0xe2d9cc,x*1.2,.061,z+.048,.082,.061,.146)
   const shoulder=[s*.208,1.379,0],elbow=[s*.262,1.111,.048]
   const hand=snack?[s*.133,1.19,.285]:role==='counter'?[s*.18,1.13,.286]:
     usher?[s*.214,.87,.132]:[s*.269,.857,.054]
   rod(g,top,shoulder,elbow,.073)
   oval(g,top,...shoulder,.08,.077,.086)
   oval(g,top,...elbow,.073,.074,.07)
   rod(g,top,elbow,hand,.061)
   if(usher)oval(g,white,...hand,.056,.041,.052)
   oval(g,face,hand[0],hand[1]-.048,hand[2]+.016,.047,.079,.053)
 }
 oval(g,pants,0,.89,0,.194,.14,.132)
 object(g,torso,mat(top),0,1.172,0).scale.z=.69
 oval(g,top,0,1.373,0,.241,.092,.151)
 rod(g,face,[0,1.4,0],[0,1.58,0],.077)
 if(staff){
   box(g,white,0,1.249,.134,.225,.388,.042)
   for(let i=0;i<4;i++)oval(g,black,0,1.105+i*.067,.16,.009,.009,.006)
   for(const s of [-1,1]){
     box(g,white,s*.063,1.414,.132,.115,.073,.055).rotation.z=s*.39
     if(usher){
       box(g,black,s*.145,1.216,.124,.121,.46,.054).rotation.z=-s*.21
       box(g,satin,s*.092,1.257,.16,.055,.387,.02).rotation.z=-s*.4
     }
     oval(g,wine,s*.047,1.388,.18,.049,.044,.027).rotation.z=s*.21
   }
   oval(g,0x62102a,0,1.388,.199,.023,.026,.021)
   box(g,gold,.157,1.301,.161,.083,.035,.013)
   if(usher){
     object(g,sash,mat(wine),0,1.014,.015).scale.z=.85
     for(const y of [.982,1.017,1.052])box(g,0x6e0f29,0,y,.178,.249,.008,.01)
   }
 }
 oval(g,face,0,1.619,.011,.121,.156,.124)
 oval(g,cut,0,1.719,-.01,.135,.099,.137)
 oval(g,cut,0,1.647,-.067,.129,.134,.083)
 if(id%3===0)oval(g,cut,0,1.707,-.158,.088,.085,.099)
 if(id%3===1)oval(g,cut,-.051,1.73,.071,.084,.052,.067).rotation.z=.32
 if(id%3===2)oval(g,cut,0,1.56,-.093,.143,.192,.065)
 for(const s of [-1,1]){
   oval(g,face,s*.118,1.61,0,.023,.038,.022)
   oval(g,0x271821,s*.048,1.632,.124,.011,.014,.009)
   box(g,cut,s*.049,1.661,.123,.042,.008,.007)
 }
 oval(g,face,0,1.602,.133,.017,.025,.019)
 oval(g,0x893e3b,0,1.563,.126,.029,.006,.005)
 if(snack){
   object(g,bowl,mat(0xcb242f),0,1.197,.294)
   for(let i=-2;i<=2;i++)box(g,white,i*.037,1.197,.401-.009*i*i,.016,.174,.009)
   for(let i=0;i<12;i++)oval(g,i%2?gold:white,.072*Math.cos(i*2.4),1.3+.019*(i%3),.294+.063*Math.sin(i*2.4),.035,.033,.034)
 }
}

export function cinemaPeople(parent){
 // Batch by geometry so additional patrons share the same draw calls.
 const crowd=new T.Group()
 parent.add(crowd)
 const batches=new Map()
 let id=0
 function add(role,x,z,yaw,height=1){
   const g=new T.Group()
   person(g,role,id++)
   g.position.set(x,role==='counter'?.245:.132,z)
   g.rotation.y=yaw
   g.scale.setScalar(height)
   g.updateMatrixWorld()
   for(const part of g.children){
     if(!batches.has(part.geometry))batches.set(part.geometry,[])
     batches.get(part.geometry).push(part)
   }
 }
 for(const x of [-3.68,-1.22,1.22,3.68])add('counter',x,-21.51,-x*.046,1.02)
 for(const side of [-1,1]){
   add('usher',side*8.86,-20.45,-side*.44,1.05)
   add('usher',side*6.2,-6.1,-side*.92)
   add('guest',side*10.3,-7.3,-side*1.92,.97)
   add('guest',side*9.3,-7.6,side*1.23,1.04)
   add('guest',side*5.3,-18.78,-side*2.81,side<0?1.04:.95)
   if(side<0)add('guest',-4.26,-18.95,-2.34,.94)
   else add('guest',6.31,-18.17,-1.81,1.02)
   add('usher',side*15,-21.93,-side*.81)
   add('guest',side*20,-11.66,-side*2.18)
   add('guest',side*18.88,-12.03,side*1.59,1.04)
   add('guest',side*26,-21.98,-side*.6,.97)
   add('usher',side*34,-11.57,-side*1.95,1.03)
   add('guest',side*37,-21.9,side*.85)
 }
 add('guest',-49,-11.52,-2.08)
 add('guest',-50,-12.01,1.2,.95)
 add('usher',-60,-22.47,.8)
 const material=new T.MeshStandardMaterial({roughness:.8})
 for(const [geometry,parts] of batches){
   const mesh=new T.InstancedMesh(geometry,material,parts.length)
   parts.forEach((part,i)=>{
     mesh.setMatrixAt(i,part.matrixWorld)
     mesh.setColorAt(i,part.material.color)
   })
   crowd.add(mesh)
 }
}
