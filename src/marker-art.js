import * as T from 'three'
import {box,sign,random} from './graphics.js'
import {markers,width,height} from './markers.js'

// Split a jittered grid along diagonals, keeping each shard's piece of the digit.
function fracture(){
 const grid=new T.PlaneGeometry(width,height,3,4)
 const {position,uv}=grid.attributes,rand=random(836)
 for(let i=0;i<position.count;i++){
   if(i%4!==0&&i%4!==3)position.setX(i,position.getX(i)+(rand()-.5)*.29)
   if(i>=4&&i<16)position.setY(i,position.getY(i)+(rand()-.5)*.28)
   uv.setXY(i,.5+position.getX(i)/width,.5+position.getY(i)/height)
 }
 const pieces=[]
 for(let i=0;i<grid.index.count;i+=3){
   const points=[],coords=[]
   for(let j=0;j<3;j++){
     const k=grid.index.getX(i+j)
     points.push(new T.Vector3().fromBufferAttribute(position,k))
     coords.push(uv.getX(k),uv.getY(k))
   }
   const center=points[0].clone().add(points[1]).add(points[2]).divideScalar(3)
   const geo=new T.BufferGeometry().setFromPoints(points.map(p=>p.sub(center)))
   geo.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
   pieces.push({geo,center:center.setY(center.y+1.46)})
 }
 const post=new T.BoxGeometry(.12,.25,.12)
 for(let i=0;i<3;i++)pieces.push({geo:post,center:new T.Vector3(0,.125+.25*i,-.1),post:true})
 return pieces
}

export function buildMarkers(station){
 const pieces=fracture(),faces=new Map(),eye=new T.Vector3()
 const boards=markers.map((board,index)=>{
   const group=station(board.s),{x,number}=board
   const post=box(group,0x717679,x,.375,-.1,.12,.75,.12)
   let face=faces.get(number)?.clone()
   if(face)group.add(face)
   else{
     face=sign(group,String(number),'#111318','#fffdf1',x,1.46,0,width,height)
     face.material.side=T.DoubleSide
     faces.set(number,face)
   }
   face.position.x=x
   let shards
   return (session,camera)=>{
     const hit=session.brokenMarkers?.get(board)
     face.visible=post.visible=!hit
     const t=hit?session.time-hit.time:Infinity
     if(t>1.8){
       if(shards)shards.visible=false
       return
     }
     if(!shards){
       shards=new T.Group()
       group.add(shards)
       shards.position.x=x
       const rand=random(index+784)
       for(const part of pieces){
         const m=new T.Mesh(part.geo,part.post?post.material:face.material)
         m.userData={part,dx:part.center.x*6+rand()*9-4.5,up:2+rand()*6,
           forward:.48+rand()*.65,spin:new T.Vector3(rand()-.5,rand()-.5,rand()-.5).multiplyScalar(31)}
         shards.add(m)
       }
     }
     shards.visible=true
     shards.worldToLocal(eye.copy(camera.position))
     // Air drag slows the lightweight panels. Bounce once, then shrink away.
     const travel=(1-Math.exp(-2*t))/2,scale=Math.min(1,(1.8-t)*3)
     for(const m of shards.children){
       const {part,dx,up,forward,spin}=m.userData
       const start=part.center,v=up*Math.min(1,.45+hit.speed/50)
       const fall=Math.sqrt(v*v+19.62*start.y)
       const bounce=t-(v+fall)/9.81
       const y=bounce<0?start.y+v*t-4.905*t*t:bounce*(fall*.34-4.905*bounce)
       m.position.set((dx+hit.side*.6)*travel+start.x,Math.max(.05,y),start.z-(3+hit.speed*forward)*travel)
       m.rotation.set(spin.x*t,spin.y*t,spin.z*t)
       // Keep fragments passing the cockpit or chase camera out of the lens.
       m.scale.setScalar(scale*T.MathUtils.smoothstep(m.position.distanceTo(eye),.7,2.8))
     }
   }
 })
 return (session,camera)=>{for(const update of boards)update(session,camera)}
}
