import * as T from 'three'
import {paint} from './graphics.js'
import {sample,roadEdge,wrap,clamp} from './course.js'
import {pitApron,pitDistance,pitOuter,isGravel} from './terrain.js'
import {lotDistance,surface,islands} from './free-drive.js'
import {chassisHeading} from './camera.js'

export function trackMaterial(s,x){
 const d=pitDistance(s)
 if(Math.abs(x)<=roadEdge(s)||x>0&&pitApron(d)&&x<=pitOuter(d))return 'rubber'
 if(isGravel(wrap(s),Math.sign(x)))return Math.abs(x)>=11?'gravel':'rubber'
 return 'grass'
}

function patch(session,side){
 const {player:p,spec,free}=session
 const angle=free?p.yaw:chassisHeading(p)
 const sin=Math.sin(angle),cos=Math.cos(angle)
 const back=spec.base/2,offset=side*spec.width*.41
 const lateral=offset*cos-back*sin,behind=back*cos+offset*sin
 let point,right,kind
 if(free){
   const x=p.x+lateral,z=p.z+behind
   point=new T.Vector3(x,surface(x,z),z)
   right=new T.Vector3(cos,0,sin)
   kind=lotDistance(x,z)>0||islands.some(([a,b,w,d])=>Math.abs(x-a)<w/2&&Math.abs(z-b)<d/2)?'grass':'rubber'
 }else{
   const s=p.s-behind,x=p.x+lateral
   const f=sample(s,x)
   point=f.p
   right=f.right.multiplyScalar(cos).addScaledVector(f.dir,-sin)
   kind=trackMaterial(s,x)
 }
 point.y+=.026
 const loose=kind!=='rubber'
 const strength=loose?.78:p.crash?.92:p.skid
 right.multiplyScalar((spec.year?.127:.195)*(loose?1.22:1))
 return {point,right,kind,strength}
}

// Recycle quads in a single draw call, keeping the latest tire paths.
export function tireTrails(scene){
 const capacity=4096
 const geometry=new T.BufferGeometry()
 function attribute(name,size){
   const a=new T.BufferAttribute(new Float32Array(capacity*4*size),size)
   a.setUsage(T.DynamicDrawUsage)
   geometry.setAttribute(name,a)
   return a
 }
 const pos=attribute('position',3),color=attribute('color',4),uv=attribute('uv',2)
 const indices=[]
 for(let i=0;i<capacity*4;i+=4)indices.push(i,i+1,i+2,i+2,i+1,i+3)
 geometry.setIndex(indices)
 geometry.setDrawRange(0,0)
 const tread=paint(64,128,c=>{
   for(let x=0;x<64;x++)for(let y=0;y<128;y++){
     const edge=Math.min(x,63-x)
     const groove=Math.abs(x-17)<2||Math.abs(x-46)<2
     c.fillStyle='rgba(255,255,255,'+Math.min(1,edge/6)*(groove?.36:.64+Math.random()*.36)+')'
     c.fillRect(x,y,1,1)
   }
 })
 tread.wrapT=T.RepeatWrapping
 const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({map:tread,vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true}))
 mesh.frustumCulled=false
 scene.add(mesh)
 const colors={rubber:new T.Color(0x11100f),grass:new T.Color(0x492e17),gravel:new T.Color(0x785839)}
 let next=0
 function strip(a,b,distance){
   const start=next*4
   for(let j=0;j<4;j++){
     const q=j<2?a:b,i=start+j,c=colors[q.kind]
     const v=q.point.clone().addScaledVector(q.right,j%2?1:-1)
     pos.setXYZ(i,v.x,v.y,v.z)
     color.setXYZW(i,c.r,c.g,c.b,q.strength)
     uv.setXY(i,j%2,j<2?0:distance)
   }
   for(const attr of [pos,color,uv]){
     attr.addUpdateRange(start*attr.itemSize,4*attr.itemSize)
     attr.needsUpdate=true
   }
   geometry.setDrawRange(0,Math.max(geometry.drawRange.count,(next+1)*6))
   next=(next+1)%capacity
 }

 const cloud=paint(64,64,c=>{
   const g=c.createRadialGradient(32,32,0,32,32,32)
   g.addColorStop(0,'white');g.addColorStop(1,'#ffffff00')
   c.fillStyle=g;c.fillRect(0,0,64,64)
 })
 const dust=Array.from({length:64},()=>{
   const sprite=new T.Sprite(new T.SpriteMaterial({map:cloud,depthWrite:false}))
   scene.add(sprite)
   sprite.visible=false
   return sprite
 })
 let cursor=0
 function puff(q,v){
   const m=dust[cursor++%dust.length]
   m.position.copy(q.point)
   m.position.y+=.16
   m.material.color.set(q.kind==='rubber'?0xf2f5ff:q.kind==='grass'?0xb5905e:0xdec49c)
   m.visible=true
   m.userData={age:0,drift:Math.random()*2-1,lift:.6+Math.random(),power:clamp(v/28,.2,1)}
 }
 let owner,previous=[],smokeAt=0
 return (session,dt)=>{
   if(owner!==session){
     owner=session
     smokeAt=0
     previous=[]
     geometry.setDrawRange(0,0)
     next=0
     for(const m of dust)m.visible=false
   }
   const {player:p}=session
   const smoke=p?.burnout&&session.time>=smokeAt
   if(smoke)smokeAt=session.time+.04
   if(!p||(!p.burnout&&(session.inPit||p.v<.5)))previous=[]
   else for(const side of [-1,1]){
     const q=patch(session,side),a=previous[(side+1)/2]
     if(smoke)puff(q,28*p.burnout)
     const distance=a?.point.distanceTo(q.point)??Infinity
     if(distance<.32)continue
     previous[(side+1)/2]=q
     if(distance>12||!a.strength&&!q.strength)continue
     strip(a,q,distance)
     if(q.kind!=='rubber'&&p.v>2)puff(q,p.v)
   }
   for(const m of dust)if(m.visible){
     const d=m.userData
     d.age+=dt
     m.position.y+=dt*d.lift
     m.position.x+=dt*d.drift
     m.scale.setScalar(.52+d.power*(.52+3.1*d.age))
     m.material.opacity=.42*d.power*Math.max(0,1-d.age)**2
     m.visible=d.age<1
   }
 }
}
