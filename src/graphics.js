import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export function paint(w,h,draw) {
 const canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 const c=canvas.getContext('2d')
 draw(c,w,h)
 const tex=new T.CanvasTexture(canvas)
 tex.colorSpace=T.SRGBColorSpace
 tex.anisotropy=4
 return tex
}
export function object(parent,geometry,material,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material)
 m.position.set(x,y,z)
 parent.add(m)
 return m
}
const colors=new Map()
export function mat(color){
 if(color.isMaterial)return color
 if(!colors.has(color))colors.set(color,new T.MeshStandardMaterial({color,roughness:.63}))
 return colors.get(color)
}
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,20,14)
export function box(g,color,x,y,z,w,h,l){
 const m=object(g,cube,mat(color),x,y,z)
 m.scale.set(w,h,l)
 return m
}
export function oval(g,color,x,y,z,w,h,l){
 const m=object(g,ball,mat(color),x,y,z)
 m.scale.set(w,h,l)
 return m
}
const rodMesh=new T.CylinderGeometry(1,1,1,10)
export function rod(g,color,a,b,r){
 const v=new T.Vector3(...a),u=new T.Vector3(...b),d=u.clone().sub(v)
 const m=object(g,rodMesh,mat(color),...v.lerp(u,.5).toArray())
 m.scale.set(r,d.length(),r)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())
 return m
}
export function sign(g,str,fg,bg,x,y,z,w,h){
 const tex=paint(768,Math.max(64,Math.round(768*h/w)),(c,W,H)=>{
   c.fillStyle=bg;c.fillRect(0,0,W,H)
   c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
   c.font='italic 900 '+H*.78+'px Arial'
   c.fillText(str,W/2,H*.54,W*.92)
 })
 return object(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:bg==='transparent'}),x,y,z)
}
// Bake static pieces together to keep draw calls low on mobile.
export function bake(group){
 const batches=new Map()
 for(const m of [...group.children]){
   if(!m.isMesh||m.material.transparent)continue
   m.updateMatrix()
   const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
   geo.applyMatrix4(m.matrix)
   if(!m.material.map)geo.deleteAttribute("uv")
   if(!batches.has(m.material))batches.set(m.material,[])
   batches.get(m.material).push(geo)
   group.remove(m)
 }
 for(const [material,geos] of batches)object(group,mergeGeometries(geos),material)
}
export function place(g,frame){
 g.position.copy(frame.p)
 g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(frame.right,frame.right.clone().cross(frame.dir),frame.dir.clone().negate()))
}
export function random(seed){
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
