import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {object,paint,random} from '../graphics.js'

export const mix=(a,b,t)=>a+(b-a)*t
export const steps=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
export const sides=[-1,1]
export function finish(name,color,roughness,metalness=0,extra={}){
 const m=new T.MeshPhysicalMaterial({color,roughness,metalness,side:T.DoubleSide,...extra})
 m.name=name
 return m
}
export const chrome=finish('Brightwork',0xe4e9ef,.17,.89)
export const alloy=finish('Satin aluminium',0xd3d6d9,.3,.62)
export const black=finish('Black ABS',0x121419,.48)
export const seal=finish('Rubber',0x08090b,.76)
export const piano=finish('Piano black',0x101319,.18,.25,{clearcoat:1})
export const reflector=finish('Reflector',0xd3dbe6,.14,.64,{clearcoat:1})
export const white=finish('Running lights',0xe0eeff,.21,.3,{emissive:0xbad6fb})
export const red=finish('Red lens',0x890314,.19,.27,{clearcoat:1,emissive:0x360001})
export const glass=finish('Tinted safety glass',0x456075,.085,.24,{transparent:true,opacity:.44,depthWrite:false,clearcoat:1,clearcoatRoughness:.04})
export function grain(name,color,roughness){
 const rnd=random(301)
 const map=paint(256,256,(c,w,h)=>{
   const img=c.createImageData(w,h)
   for(let i=0;i<w*h;i++){
     const v=208+rnd()*47
     img.data.set([v,v,v,255],4*i)
   }
   c.putImageData(img,0,0)
 })
 map.wrapS=map.wrapT=T.RepeatWrapping
 return finish(name,color,roughness,0,{map,bumpMap:map,bumpScale:.00019})
}
export const leather=grain('Anthracite leatherette',0x282931,.61)
export const dashSkin=grain('Soft touch dash',0x303136,.76)

export function group(parent,name){
 const g=new T.Group()
 g.name=name;parent.add(g)
 return g
}
export function round(g,m,x,y,z,w,h,d,r){
 return object(g,new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z)
}
export function sheet(g,m,rows){
 const geometry=new T.BufferGeometry(),n=rows[0].length,idx=[],uv=[]
 for(let i=0;i<rows.length;i++)for(let j=0;j<n;j++){
   const k=i*n+j
   uv.push(j/(n-1),i/(rows.length-1))
   if(i&&j)idx.push(k-n-1,k-n,k,k,k-1,k-n-1)
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(idx);geometry.computeVertexNormals()
 return object(g,geometry,m)
}
export function line(g,m,pts,r,segments=pts.length*2){
 const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
 return object(g,new T.TubeGeometry(path,segments,r,6),m)
}
export function ring(g,m,x,y,z,r,t){
 return object(g,new T.TorusGeometry(r,t,8,56),m,x,y,z)
}
export function disc(g,m,x,y,z,r,d){
 const o=object(g,new T.CylinderGeometry(r,r,d,48),m,x,y,z)
 o.rotation.x=Math.PI/2
 return o
}
export function decal(g,tex,x,y,z,w,h){
 return object(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true}),x,y,z)
}
// The silver V and W sit proud of a recessed black enamel disc.
export function emblem(g,x,y,z,r,angle=0){
 const badge=group(g,'Volkswagen roundel')
 badge.position.set(x,y,z);badge.rotation.y=angle
 disc(badge,piano,0,0,0,r,.13*r)
 ring(badge,chrome,0,0,.09*r,.93*r,.075*r)
 for(const s of sides){
   for(const [a,b,c,d] of [[.45,.79,.045,.08],[.02,-.1,.34,-.8],[.34,-.8,.84,.27]]){
     const mesh=round(badge,chrome,s*(a+c)*r/2,(b+d)*r/2,.119*r,.13*r,Math.hypot(c-a,d-b)*r,.088*r,.02*r)
     mesh.rotation.z=-s*Math.atan2(c-a,d-b)
   }
 }
 return badge
}
