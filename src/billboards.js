import * as T from 'three'
import {bake,box,object,rod,mat} from './graphics.js'
import {margin,stripLength,pitWall} from './terrain.js'
import {sample} from './course.js'
import artwork from './sponsor-art.js'

const brands='bosch brembo castrol culvers fleet goodyear harley leinenkugels michelin miller milwaukee mobil pirelli porsche shell tag weathertech corvette johnsonville kohler kwik menards mission motul rolex sargento snap corvetteText pump mow water drive'.split(' ')
let material
function ink(){
 if(!material){
   const map=new T.TextureLoader().load(artwork)
   map.colorSpace=T.SRGBColorSpace
   map.anisotropy=8
   material=new T.MeshBasicMaterial({map,side:T.DoubleSide})
 }
 return material
}
// Each atlas cell contains a 512x176 poster above a 512x112 wall strip.
// Inset edges to keep adjacent rows out of the mipmapped artwork.
function tile(name,poster=false){
 const i=brands.indexOf(name)
 if(i<0)throw Error('Unknown sponsor '+name)
 const left=(i%4*512+5)/2048,top=1-(Math.floor(i/4)*288+(poster?5:181))/2304
 return [left,top,502/2048,(poster?166:102)/2304]
}
export function panel(g,name,x,y,z,w,h,poster=false,segments=1){
 const geo=new T.PlaneGeometry(w,h,segments),uv=geo.attributes.uv
 const [u,v,du,dv]=tile(name,poster)
 for(let i=0;i<uv.count;i++)uv.setXY(i,u+uv.getX(i)*du,v-(1-uv.getY(i))*dv)
 return object(g,geo,ink(),x,y,z)
}
export function fascia(g,names,x,y,z,w,h){
 const width=w/names.length
 names.forEach((name,i)=>{
   panel(g,name,x+(i-(names.length-1)/2)*width,y,z,width,h).rotation.y=z<0?Math.PI:0
 })
}

const boards=[
 [145,-1,'weathertech'],[395,-1,'porsche'],[570,-1,'michelin'],[735,-1,'brembo'],
 [875,1,'fleet'],[1030,-1,'kwik'],[1200,-1,'johnsonville'],[1390,-1,'pump'],
 [1660,1,'shell'],[2010,1,'milwaukee'],[2260,1,'snap'],
 [2380,1,'milwaukee'],[2490,-1,'menards'],[2700,1,'corvette'],[2860,-1,'miller'],
 [3010,1,'leinenkugels'],[3150,-1,'mow'],[3340,1,'tag'],[3580,-1,'pirelli'],
 [3790,-1,'pirelli'],[4020,1,'mission'],[4260,-1,'goodyear'],[4400,-1,'castrol'],
 [4570,1,'mobil'],[4770,1,'water'],[5000,-1,'motul'],[5220,-1,'bosch'],
 [5430,1,'sargento'],[5640,-1,'drive'],[5790,-1,'culvers'],
 [6030,-1,'rolex'],[6370,-1,'weathertech']
]

// Follow the exact wall vertices, including width changes and elevation.
// One mesh per run keeps the Carousel continuous without a draw per logo.
function wallRun(station,start,side,count,names,pit=false){
 const g=station(start),positions=[],uv=[],indices=[]
 g.updateMatrix()
 const local=g.matrix.clone().invert()
 for(let j=0;j<count;j++){
   const [u,v,du,dv]=tile(names[j%names.length])
   for(let k=0;k<=2;k++){
     const s=(Math.round(start/stripLength)+2*j+k)*stripLength
     const {p}=sample(s,side*((pit?pitWall:margin(s,side))-.115))
     const n=positions.length/3
     for(const h of [.08,.99]){
       positions.push(...p.clone().add(new T.Vector3(0,h,0)).applyMatrix4(local).toArray())
       uv.push(u+du*(side<0?k/2:1-k/2),h<.5?v-dv:v)
     }
     if(k)indices.push(n-2,n-1,n,n-1,n+1,n)
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(indices)
 const mesh=object(g,geo,ink())
 if(pit&&names.includes('pump')){
   // The four app tiles share the last row. Cycle only when visible.
   const attr=geo.attributes.uv
   let phase=0
   mesh.onBeforeRender=()=>{
     const next=Math.floor(performance.now()/8000)%4
     if(phase===next)return
     for(let i=0;i<attr.count;i++){
       const slot=Math.floor(i/6)
       attr.setX(i,uv[2*i]+((slot+next)%4-slot%4)/4)
     }
     phase=next
     attr.needsUpdate=true
   }
 }
}
const runs=[
 [0,1,75,['pump','mow','water','drive'],true],[-260,1,64,['mobil','weathertech','porsche','rolex'],true],
 [60,-1,55,['weathertech','porsche']],[550,-1,32,['michelin','brembo']],
 [1070,-1,28,['kwik','johnsonville']],[1790,1,36,['shell','mobil']],
 [2200,1,50,['milwaukee','snap']],[2730,1,24,['corvetteText','corvette']],
 [3080,-1,36,['tag','rolex']],[3440,-1,136,['pirelli']],
 [4220,-1,49,['goodyear','castrol']],[4930,-1,60,['motul','bosch']],
 [5500,1,23,['menards']],[5730,-1,43,['culvers']]
]
export function billboards(station){
 for(const args of runs)wallRun(station,...args)
 for(const [s,side,name] of boards){
   const g=station(s)
   g.translateX(side*(margin(s,side)+5))
   g.rotateY(-side*.54)
   for(const x of [-4,4])box(g,0x565d61,x,1,0,.31,10,.31)
   box(g,0x262d31,0,5.5,0,12.24,4.24,.33)
   panel(g,name,0,5.5,.25,12,4,true)
   bake(g)
 }
 for(const [s,side,name] of [[315,-1,'rolex'],[1280,1,'kwik'],[2440,1,'milwaukee'],[3680,-1,'pirelli'],[5320,-1,'motul']]){
   for(let i=0;i<5;i++){
     const d=s+9*i,g=station(d),x=side*(margin(d,side)+1)
     rod(g,0xbbbbbb,[x,-1,0],[x,6,0],.055)
     const flag=panel(g,name,x+side*1.65,5,0,3.3,1.15,true,12)
     const pos=flag.geometry.attributes.position
     for(let j=0;j<pos.count;j++){
       const t=.5+side*pos.getX(j)/3.3
       pos.setZ(j,t*.32*Math.sin(9*t+i))
       pos.setY(j,pos.getY(j)-.24*t*t)
     }
     bake(g)
   }
 }
 const tyre=new T.TorusGeometry(.35,.13,6,12)
 for(const [s,side,name] of [[700,-1,'brembo'],[2340,1,'snap'],[5170,-1,'motul']]){
   const g=station(s),x=side*(margin(s,side)-.75)
   for(let i=-6;i<=6;i++)for(let j=0;j<4;j++){
     object(g,tyre,mat(0x202124),x,.15+j*.26,i*.95).rotation.x=Math.PI/2
   }
   for(const z of [-4,0,4])panel(g,name,x-side*.49,.54,z,4,.83).rotation.y=-side*Math.PI/2
   bake(g)
 }
}
