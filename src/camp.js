import * as T from 'three'
import {bake,box,mat,object,oval,rod} from './graphics.js'
import {groundAt} from './terrain.js'
import {streetCar} from './street.js'
import {roadCars} from './vehicles.js'

const dark=0x21232a,metal=0xc8ced4,red=0xd32e27

function spectator(g){
 const skin=0xde9768,shirt=0x136c78,shorts=0x293a57
 for(const s of [-1,1]){
   const x=s*.15
   oval(g,dark,x,.066,.05,.077,.065,.151)
   rod(g,skin,[x,.1,0],[x,.56,0],.069)
   rod(g,shorts,[x,.52,0],[s*.093,.94,0],.111)
   oval(g,shirt,s*.232,1.37,0,.106,.115,.114)
 }
 oval(g,shorts,0,.91,0,.232,.156,.146)
 object(g,new T.CylinderGeometry(.236,.204,.535,12),mat(shirt),0,1.205,0).scale.z=.69
 rod(g,skin,[0,1.42,0],[0,1.58,0],.08)
 oval(g,skin,0,1.656,0,.124,.165,.131)
 oval(g,skin,0,1.631,.128,.021,.026,.021)
 for(const s of [-1,1]){
   oval(g,skin,s*.12,1.64,0,.023,.04,.03)
   oval(g,dark,s*.05,1.675,.12,.052,.031,.018)
 }
 box(g,dark,0,1.68,.129,.05,.01,.01)
 oval(g,red,0,1.77,0,.144,.105,.15)
 oval(g,red,0,1.743,.132,.14,.017,.127)
 // Bent arm around a brown longneck with a cream label.
 rod(g,shirt,[.22,1.38,0],[.31,1.19,.04],.091)
 rod(g,skin,[.31,1.21,.04],[.34,1.1,.08],.066)
 rod(g,skin,[.34,1.1,.08],[.29,1.27,.31],.058)
 oval(g,skin,.29,1.27,.31,.066,.08,.06)
 const bottle=(a,b,r,c)=>rod(g,c,[.256,a,.347],[.256,b,.347],r)
 bottle(1.174,1.365,.042,0x6b2d0b)
 bottle(1.21,1.324,.043,0xffe5af)
 bottle(1.25,1.288,.044,red)
 bottle(1.36,1.467,.02,0x6b2d0b)
 bottle(1.45,1.467,.023,0xf3af27)
 rod(g,shirt,[-.22,1.37,0],[-.396,1.49,0],.094)
 rod(g,skin,[-.39,1.49,0],[-.51,1.604,0],.064)
 const wave=new T.Group()
 g.add(wave);wave.position.set(-.51,1.604,0)
 rod(wave,skin,[0,-.03,0],[0,.283,.05],.053)
 oval(wave,skin,0,.322,.05,.063,.082,.035)
 for(let i=-1.5;i<=1.5;i++)rod(wave,skin,[i*.026,.35,.05],[i*.039,.445-.009*Math.abs(i),.05],.013)
 rod(wave,skin,[.04,.31,.05],[.094,.362,.05],.019)
 bake(wave);bake(g)
 return wave
}

function foldingBike(g){
 const mint=0x29c0af
 for(const x of [-.49,.49]){
   for(const [r,t,c] of [[.218,.036,dark],[.181,.011,metal]])
     object(g,new T.TorusGeometry(r,t,6,24),mat(c),x,.254,0)
   for(let i=0;i<6;i++){
     const a=i*Math.PI/6,u=.18*Math.cos(a),v=.18*Math.sin(a)
     rod(g,metal,[x-u,.254-v,0],[x+u,.254+v,0],.004)
   }
   rod(g,dark,[x,.254,-.065],[x,.254,.065],x<0?.078:.034)
 }
 const tube=(a,b,c=mint,r=.023)=>rod(g,c,[...a,0],[...b,0],r)
 tube([-.49,.254],[-.09,.254])
 tube([-.49,.254],[-.19,.55])
 tube([-.09,.254],[-.24,.869],dark,.029)
 tube([-.127,.327],[.387,.575],mint,.056)
 box(g,dark,.118,.447,0,.049,.141,.126).rotation.z=.45
 box(g,dark,-.255,.521,0,.1,.312,.121).rotation.z=.24
 oval(g,dark,-.24,.87,0,.128,.041,.077)
 tube([.49,.254],[.36,.649])
 tube([.36,.649],[.3,1.043],dark)
 rod(g,dark,[.3,1.043,-.26],[.3,1.043,.26],.023)
 rod(g,dark,[-.09,.254,-.069],[-.09,.254,.069],.085)
 rod(g,metal,[-.09,.254,.08],[.022,.17,.08],.014)
 box(g,dark,.022,.17,.104,.079,.023,.112)
 rod(g,dark,[-.29,.254,0],[-.38,0,.186],.013)
 bake(g)
}

function firePit(g){
 const ember=new T.MeshBasicMaterial({color:0xff560d})
 rod(g,dark,[0,-.06,0],[0,.16,0],.51)
 rod(g,ember,[0,.16,0],[0,.17,0],.39)
 for(let i=0;i<12;i++){
   const a=i*Math.PI/6
   oval(g,i%2?0x76695e:0x958a7e,.49*Math.sin(a),.121,.49*Math.cos(a),.164,.144,.122).rotation.y=a
 }
 for(const s of [-1,1])rod(g,0x512d19,[-.32,.21,s*.18],[.32,.27,-s*.18],.069)
 bake(g)
 const gold=new T.MeshBasicMaterial({color:0xffdd54})
 const flames=Array.from({length:9},(_,i)=>{
   const a=i*2.4,r=.101*Math.sqrt(i)
   const flame=object(g,new T.ConeGeometry(.116,1,7),i%2?ember:gold,r*Math.cos(a),.2,r*Math.sin(a))
   flame.geometry.translate(0,.5,0)
   return flame
 })
 return t=>flames.forEach((f,i)=>{
   f.scale.y=.63-i*.047+.108*Math.sin(11*t+i*5)+.064*Math.cos(18*t+i)
   f.rotation.z=.22*Math.sin(8*t+i)
 })
}

export function moraineCamp(scene,p){
 function place(x,z,g=new T.Group()){
   scene.add(g)
   g.position.set(p.x+x,groundAt(p.x+x,p.z+z),p.z+z)
   return g
 }
 function followSlope(g){
   const {x,y,z}=g.position
   g.rotation.x=Math.atan((groundAt(x,z-1)-groundAt(x,z+1))/2)
   g.rotation.z=Math.atan((groundAt(x+1,z)-y))
 }
 const van=place(-2.35,0)
 followSlope(van)
 const {root}=streetCar(roadCars.find(car=>car.id==='odyssey'),false)
 root.rotation.y=2.38
 van.add(root)
 const tent=place(2.37,0)
 for(const x of [-1.87,1.87])for(const z of [-1.87,1.87]){
   rod(tent,metal,[x,-.24,z],[x,2.27,z],.035)
   for(const d of [-1,1])rod(tent,metal,[x,1.86,z],[x*(d<0?.76:1),2.29,z*(d>0?.76:1)],.019)
 }
 box(tent,0xffbd08,0,2.295,0,4.06,.215,4.06)
 object(tent,new T.CylinderGeometry(.16,2.87,.96,4,1,false,Math.PI/4),mat(0xffd400),0,2.88,0)
 bake(tent)
 const bike=place(3.47,2.56)
 followSlope(bike);foldingBike(bike)
 const man=place(.72,3.48)
 man.rotation.y=-.56
 const wave=spectator(man),flicker=firePit(place(-1.18,4.21))
 return time=>{
   wave.rotation.z=.12+.49*Math.sin(time*5.8)
   flicker(time)
 }
}
