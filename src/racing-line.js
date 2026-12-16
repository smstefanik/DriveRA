import * as T from 'three'
import {sample,clamp,roadEdge} from './course.js'
import {cornerSpeed} from './driving-aids.js'

// One draw call for the next 210 m, following the rubber on the asphalt.
export function racingLine(scene){
 const count=70,geometry=new T.BufferGeometry()
 const positions=new T.BufferAttribute(new Float32Array(count*12),3)
 const colors=new T.BufferAttribute(new Float32Array(count*12),3)
 geometry.setAttribute('position',positions)
 geometry.setAttribute('color',colors)
 const indices=[]
 for(let i=0;i<count*4;i+=4)indices.push(i,i+1,i+2,i+2,i+1,i+3)
 geometry.setIndex(indices)
 const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({
   side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.76,depthWrite:false
 }))
 mesh.frustumCulled=false
 scene.add(mesh)
 const green=new T.Color(0x18ff90),yellow=new T.Color(0xffcd12),red=new T.Color(0xff1630)
 let previous
 return session=>{
   const p=session.player
   mesh.visible=!!session.aids?.line&&!session.flight&&!session.inPit&&!session.wrongWay&&!p.reverse
   if(!mesh.visible)return
   const start=Math.floor(p.s/3)*3+3
   for(let i=0;i<count;i++){
     const s=start+i*3
     const delta=cornerSpeed(session,s)-p.v
     const color=delta<0?red:delta<6?yellow:green
     for(let j=0;j<4;j++)colors.setXYZ(i*4+j,color.r,color.g,color.b)
     if(start===previous)continue
     for(let j=0;j<2;j++){
       const d=s+2.45*j,{p:point,right,k}=sample(d)
       point.addScaledVector(right,roadEdge(d)*clamp(k*145,-.69,.69))
       point.y+=.055
       for(let side=0;side<2;side++){
         const offset=side?.42:-.42
         positions.setXYZ(i*4+j*2+side,point.x+right.x*offset,point.y,point.z+right.z*offset)
       }
     }
   }
   colors.needsUpdate=true
   if(start!==previous)positions.needsUpdate=true
   previous=start
 }
}
