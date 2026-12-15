import * as T from 'three'

// Shoulder and plan-view controls in metres. Apply one continuous surface
// adjustment to the panels, lamps, seals and glass so their edges stay joined.
//          nose sweep, rear sweep, hood fall, sill inset, flare, waist, roof taper
const contours={
 atlas:   [.083,.054,.025,.024,.021,.012,.018],
 element: [.048,.032,.016,.012,.018,.005,.008],
 odyssey: [.164,.093,.056,.029,.012,.016,.035],
 passat:  [.122,.091,.035,.031,.014,.017,.027],
 crown:   [.042,.038,.012,.014,.009,.006,.011],
 tempo:   [.116,.085,.031,.024,.012,.016,.021],
 prizm:   [.144,.122,.042,.032,.012,.019,.025],
 camry:   [.173,.127,.051,.035,.015,.021,.033]
}
function ramp(x){
 x=Math.min(1,Math.max(0,x))
 return x*x*(3-2*x)
}
export function sculpt(spec,...parts){
 const [nose,tail,fall,inset,flare,waist,taper]=contours[spec.id]
 const {width,height,length,base,radius}=spec
 const half=width/2
 // Change coordinates in chassis space even for trim in rotated subgroups.
 function shape(x,y,z,out){
   const u=Math.abs(x)/half,az=Math.abs(z),side=ramp((u-.55)/.41)
   const end=ramp((az-length/2+.82)/.83)
   const arch=Math.hypot(az-base/2,y-radius)-radius-.05
   const upper=ramp((y/height-.54)/.45)
   const dx=flare*Math.exp(-arch*arch/.024)-inset*ramp((.48-y)/.3)
     -waist*Math.exp(-(((y/height-.37)*9)**2))*(1-end)-taper*upper*az/(length*.5)
   const dz=(z<0?nose:-tail)*u*u*end
   const dy=fall*end*(z<0?1:.54)*ramp((y-.36)/.36)*(.38+.62*u*u)
   return out.set(x+Math.sign(x)*side*dx,y-dy,z+dz)
 }
 const p=new T.Vector3(),q=p.clone(),a=p.clone(),b=p.clone(),c=p.clone(),n=p.clone()
 const jacobian=new T.Matrix4(),normal=new T.Matrix3()
 for(const part of parts){
   part.updateMatrixWorld(true)
   part.traverse(mesh=>{
     if(!mesh.isMesh)return
     const m=mesh.matrixWorld,inv=m.clone().invert()
     const toWorld=new T.Matrix3().getNormalMatrix(m),toLocal=new T.Matrix3().getNormalMatrix(inv)
     // Primitives such as badges may share geometry with other vehicles.
     const geo=mesh.geometry=mesh.geometry.clone()
     const {position,normal:normals}=geo.attributes
     for(let i=0;i<position.count;i++){
       const {x,y,z}=p.fromBufferAttribute(position,i).applyMatrix4(m)
       shape(x,y,z,q)
       // Inverse transpose preserves smooth sheet normals through the bend.
       const e=.0001
       shape(x+e,y,z,a).sub(q)
       shape(x,y+e,z,b).sub(q)
       shape(x,y,z+e,c).sub(q)
       normal.getNormalMatrix(jacobian.makeBasis(a,b,c))
       n.fromBufferAttribute(normals,i).applyMatrix3(toWorld).applyMatrix3(normal).applyMatrix3(toLocal).normalize()
       normals.setXYZ(i,n.x,n.y,n.z)
       q.applyMatrix4(inv)
       position.setXYZ(i,q.x,q.y,q.z)
     }
     geo.boundingBox=geo.boundingSphere=null
   })
 }
}
