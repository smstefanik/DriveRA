import * as T from 'three'
import {object,bake,box} from '../graphics.js'
import {finish,chrome,alloy,seal,black,group,round,ring,disc,emblem,sheet,sides} from './parts.js'

const tire=finish('Touring tire',0x17171a,.81)
const rotor=finish('Brushed steel',0x81848a,.39,.68)

// Wheel axis is local Z while modelling the face. The outer pivot is
// aligned with the chassis, so steering and suspension retain their axes.
export function wheel(root,s,z){
 const pivot=group(root,(s<0?'Left':'Right')+(z<0?' front':' rear'))
 pivot.position.set(s*.789,.333,z)
 const face=group(pivot,'215/55 R17')
 face.rotation.y=s*Math.PI/2
 const profile=[[.214,-.09],[.26,-.106],[.296,-.107],[.322,-.096],[.332,-.08]]
 for(const x of [-.062,-.024,.024,.062])profile.push([.333,x-.004],[.326,x-.003],[.326,x+.003],[.333,x+.004])
 profile.push([.332,.08],[.322,.096],[.296,.107],[.26,.11],[.222,.102],[.214,.09])
 object(face,new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a,b)),64),tire).rotation.x=Math.PI/2
 for(const r of [.232,.238,.303])ring(face,seal,0,0,.106,r,.0019)
 disc(face,black,0,0,-.012,.216,.087)
 disc(face,rotor,0,0,.037,.164,.012)
 for(const r of [.122,.135,.157])ring(face,black,0,0,.043,r,.001)
 disc(face,black,0,0,.056,.081,.024)
 ring(face,alloy,0,0,.087,.208,.012)
 ring(face,chrome,0,0,.097,.213,.004)
 disc(face,alloy,0,0,.078,.075,.024)
 for(let i=0;i<5;i++){
   const a=i*Math.PI*.4
   const point=(r,t,h)=>[r*Math.sin(a)+t*Math.cos(a),r*Math.cos(a)-t*Math.sin(a),h]
   for(const side of sides){
     const spoke=[[.052,.018,.017,.09],[.097,.023,.02,.105],[.17,.035,.015,.11],[.207,.047,.018,.096]]
     sheet(face,alloy,spoke.map(([r,t,w,h])=>[
       point(r,side*t-w,h-.031),point(r,side*t-w,h-.004),point(r,side*t-w*.75,h),
       point(r,side*t+w*.76,h),point(r,side*t+w,h-.005),point(r,side*t+w,h-.031)
     ]))
   }
   const [x,y]=point(.054,0,0)
   disc(face,seal,x,y,.092,.012,.005);disc(face,rotor,x,y,.095,.007,.004)
 }
 bake(face)
 const logo=emblem(face,0,0,.101,.034)
 bake(logo)
 // Brake caliper remains stationary as the rim rotates.
 round(root,rotor,s*.838,.333,z+.132,.037,.124,.057,.014)
 return pivot
}
