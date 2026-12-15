import {rearLamps} from '../road/lamps.js'
import * as T from 'three'
import {bake,box,groundShadow,oval} from '../graphics.js'
import {sides,steps,sheet,mix,group,line,finish,round,chrome,seal,black} from '../passat/parts.js'
import {roadWheel} from '../road/trim.js'
import {atlasInterior} from './cabin.js'
import {bodyPaint,fasciaMaterial} from './materials.js'

const cabin={a:-.495,b:2.078,roof:.756,front:-1.26,cowl:1.128,tail:1.209}
const front=-2.038,rear=2.092,axle=1.49,base=.221
const clamp=x=>Math.min(1,Math.max(0,x))
const archDistance=z=>Math.abs(Math.abs(z)-axle)
const archHeight=z=>.38+.431*Math.pow(Math.max(0,1-(archDistance(z)/.435)**2.5),1/2.5)
const lower=z=>archDistance(z)>.435001?base:archHeight(z)
const shoulder=z=>1.052+.076*clamp((z-front)/.81)+.081*clamp((z-cabin.front)/(rear-cabin.front))
const crown=u=>.046*(1-u*u)+.019*Math.exp(-(((Math.abs(u)-.79)*12)**2))*(1-u*u)
const fold=(x,w)=>Math.exp(-((x/w)**2))
function sideWidth(z,y){
 const t=clamp((shoulder(z)-y)/.115)
 const flare=fold(archDistance(z),.49)
 const taper=.033*clamp((Math.abs(z)-1.79)/.3)**2
 return .961-taper+.028*flare-.034*(1-t)**2+.008*fold(t-.75,.15)
   -.024*fold(y-.653,.19)*(1-flare)-.054*clamp((.45-y)/.23)**2
   +.012*fold(y-.434,.038)
}
const beltX=z=>sideWidth(z,shoulder(z))
// Extend the shoulder to meet the glass, then tuck the tail under it.
const quarter=(z,y)=>.194*clamp((z-1.935)/(rear-1.935))*clamp((y-.42)/.74)
const sidePoint=(s,z,y,offset=0)=>[s*(sideWidth(z,y)+offset),y,z+quarter(z,y)]

// A single continuous fascia at each end. Each row has a different depth
// for the hood return, grille recess, bumper shoulder and lower valance.
function endPoint(back,t,u){
 const edge=back?rear:front
 const top=shoulder(edge),y=mix(top,base,t)
 const d=back?2.49-.083*(1-t)**4-.036*fold(t-.42,.165)+.026*fold(t-.65,.061)-.038*t**9:
   2.493-.083*(1-t)**6-.026*fold(t-.26,.14)+.025*fold(t-.466,.085)-.079*t**8
 const x=sideWidth(edge,y)*u
 const z=mix(d,Math.abs(edge)+quarter(edge,y),.12*u*u+.88*u**8)
 return [x,y+(1-t)**4*crown(u),(back?1:-1)*z]
}
// Shadow bias follows the stored vertex normal even on double-sided paint.
// Orient each mirrored sheet outward while retaining its texture coordinates.
function outward(mesh,reverse){
 if(!reverse)return
 const {index,attributes:{normal}}=mesh.geometry
 for(let i=0;i<index.count;i+=3){
   const a=index.getX(i)
   index.setX(i,index.getX(i+2));index.setX(i+2,a)
 }
 for(let i=0;i<normal.count;i++)normal.setXYZ(i,-normal.getX(i),-normal.getY(i),-normal.getZ(i))
}
function ends(g,material,body,detail){
 for(const back of [false,true]){
   const rows=detail?62:26,cols=detail?92:44
   const face=sheet(g,material,steps(rows,t=>steps(cols,v=>endPoint(back,t,v*2-1))))
   // The fascia and sides have separate UVs. Blend their shading normals
   // across the corner so a continuous strip of paint reflects the same sky.
   const {uv,normal}=face.geometry.attributes
   const edge=back?rear:front
   const n=new T.Vector3(),vertical=new T.Vector3(),along=new T.Vector3()
   for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
     const t=i/rows,u=(j/cols*2-1)*(back?1:-1)
     const y=back?632+t*607:8+t*576
     // Stop at the painted boundary of the reference, including the rounded corners.
     const width=back?616-59*(1-t)**16-54*t**14:618-65*(1-t)**10-56*t**12
     const k=i*(cols+1)+j
     uv.setXY(k,(627+width*u)/1254,1-y/1254)
     if(Math.abs(u)>.84){
       const side=Math.sign(j-cols/2),h=mix(shoulder(edge),base,t)
       const point=(z,y)=>new T.Vector3(...sidePoint(side,z,y))
       const at=point(edge,h)
       vertical.copy(point(edge,h+.002)).sub(at)
       along.copy(point(edge+(back?-.002:.002),h)).sub(at)
       vertical.cross(along).normalize().multiplyScalar(side)
       n.fromBufferAttribute(normal,k).lerp(vertical,T.MathUtils.smoothstep(Math.abs(u),.84,1)).normalize()
       normal.setXYZ(k,n.x,n.y,n.z)
     }
   }
   outward(face,back)
   const deck=(t,u)=>{
     const [,,z]=endPoint(back,0,u)
     const end=back?rear:cabin.front
     const d=mix(edge,end,t),ridge=fold(Math.abs(u)-mix(.55,.78,t),.085)
     return [u*beltX(d),shoulder(d)+crown(u)+Math.sin(t*Math.PI)*(.021*ridge+.012)*(1-u*u),
       mix(z,back?rear+.265-.071*u*u:cabin.front-.105*(1-u*u),t)]
   }
   outward(sheet(g,body,steps(26,t=>steps(cols,v=>deck(t,v*2-1)))),!back)
   if(!back)for(const s of sides)line(g,seal,steps(32,t=>deck(t,s*mix(.892,.968,t))),.0027)
 }
}

function flanks(root,g,spec,body,detail){
 const wheels=[],stations=new Set([front,rear,cabin.front,...steps(detail?118:48,t=>mix(front,rear,t))])
 for(const center of [-axle,axle]){
   for(const q of steps(32,t=>Math.cos(t*Math.PI)))stations.add(center+q*.435)
   for(const s of sides)stations.add(center+s*.437)
 }
 const zs=[...stations].sort((a,b)=>a-b)
 box(g,seal,0,base+.023,0,1.53,.061,4.57)
 for(const s of sides){
   const p=(z,y,offset)=>sidePoint(s,z,y,offset)
   const rows=zs.map(z=>{
     const h=lower(z),top=shoulder(z)
     const heights=[h,.314,.364,.415,.442,.51,.63,.74,.862,top-.142,top-.105,top-.086,top-.066,top-.031,top]
     return heights.map(y=>p(z,Math.max(h,y)))
   })
   sheet(g,black,rows.map(row=>row.slice(0,2)))
   outward(sheet(g,body,rows.map(row=>row.slice(1))),s<0)
   sheet(g,seal,zs.map(z=>[p(z,lower(z)),[s*.729,lower(z),z],[s*.729,base,z]]))
   for(const cz of [-axle,axle]){
     const arch=steps(48,t=>{
       const a=Math.PI*t,rad=x=>Math.sign(x)*Math.abs(x)**.8
       return [rad(Math.cos(a)),rad(Math.sin(a))]
     })
     arch.unshift([1,0]);arch.push([-1,0])
     const lip=arch.map(([x,y],i)=>[0,.012,.043,.058,.084,.109].map((r,k)=>{
       const z=cz+x*(.435+r)
       const h=i===0||i===arch.length-1?base:.38+(.431+r)*y
       return p(z,h,[.006,.028,.032,.031,.022,.002][k])
     }))
     sheet(g,seal,lip.map(row=>row.slice(0,4)))
     outward(sheet(g,body,lip.map(row=>row.slice(3))),s>0)
     wheels.push(roadWheel(root,s,cz,spec))
   }
   const sill=steps(32,t=>mix(-.997,.997,t))
   sheet(g,black,sill.map(z=>[p(z,.226,.006),p(z,.282,.027),p(z,.355,.006)]))
   line(g,chrome,sill.map(z=>p(z,.329,.021)),.009)
   for(const [start,end] of [[-.915,-.923],[.228,.146],[1.323,.914]]){
     const top=shoulder(start)
     line(g,seal,steps(42,t=>{
       const y=mix(top,.355,t),z=mix(start,end,start>1?Math.sin(clamp((1.013-y)/.377)*Math.PI/2):t)
       return p(z,y,.003)
     }),.0035)
   }
   for(const z of [.033,1.104]){
     const y=shoulder(z)-.142,x=s*sideWidth(z,y)
     oval(g,seal,x,y,z,.008,.034,.094)
     round(g,body,x+s*.016,y+.006,z,.043,.032,.175,.015)
     line(g,chrome,[[x+s*.038,y+.01,z-.073],[x+s*.038,y+.01,z+.073]],.004)
   }
   const fuel=steps(28,t=>{
     const a=t*Math.PI*2
     return p(1.748+.092*Math.cos(a),1.019+.083*Math.sin(a),.004)
   })
   if(s===1)line(g,seal,fuel,.0024)
   line(g,black,[[s*.895,1.142,-.919],[s*.965,1.157,-.88],[s*1.064,1.208,-.863]],.031)
   oval(g,black,s*1.069,1.221,-.868,.144,.089,.096)
   oval(g,body,s*1.069,1.247,-.881,.143,.073,.089)
   oval(g,chrome,s*1.069,1.224,-.815,.126,.066,.053)
 }
 return wheels
}

const roofEdge=t=>[.782+.036*Math.sin(Math.PI*t),1.609+.077*Math.sin(Math.PI*t)+.019*t,mix(cabin.a,cabin.b,t)]
function pillar(back,t){
 const z=back?rear:cabin.front,[x,y,end]=roofEdge(+back),arc=Math.sin(Math.PI*t)
 return [mix(beltX(z),x,t)+.045*arc,mix(shoulder(z),y,t)+.04*arc,mix(z,end,t)+(back?.194*(1-t)+.036*arc:-.073*arc)]
}
function greenhouse(g,windows,body,stop,detail){
 const clear=finish('Solar glass',0x527183,.103,.16,{transparent:true,opacity:detail?.46:.9,depthWrite:false,clearcoat:1})
 const privacy=finish('Rear privacy glass',0x182932,.12,.18,{transparent:true,opacity:detail?.84:.96,depthWrite:false,clearcoat:1})
 for(const back of [false,true]){
   const at=(t,u)=>{
     const [x,y,z]=pillar(back,t)
     return [u*x,y+crown(u),z+(back?1:-1)*(1-u*u)*((back?.071:.105)*(1-t)+.049*Math.sin(Math.PI*t))]
   }
   for(const [a,b,m] of [[0,.081,seal],[.081,.931,back?privacy:clear],[.931,1,seal]]){
     sheet(m===seal?g:windows,m,steps(16,t=>steps(42,u=>at(mix(a,b,t),2*u-1))))
   }
   if(back){
     line(g,black,[at(.126,0),at(.182,.24),at(.191,.66)],.013)
     sheet(g,body,steps(34,t=>{
       const [x,y,z]=at(.987,t*2-1)
       return [[x,y-.042,z],[x,y+.004,z-.02],[x,y+.014,z+.093],[x,y-.022,z+.121],[x,y-.04,z]]
     }))
     round(g,stop,0,1.661,2.203,.465,.023,.016,.007)
   }else for(const u of [-.422,.416])line(g,black,steps(11,t=>at(.064+.021*t,u+t*.77-.385)),.007)
 }
 outward(sheet(g,body,steps(42,t=>steps(36,q=>{
   const [x,y,z]=roofEdge(t),u=q*2-1
   return [x*u,y+crown(u),z]
 }))),true)
 for(const s of sides){
   const rows=steps(36,t=>{
     const [x,y,z]=pillar(false,t),[xb,yb,zb]=pillar(true,t)
     const b=.228-.099*t,c=1.323-.115*t
     const start=z+.08+.082*t**9+.042*(1-t)**9
     const end=zb-.231-.069*t-.146*t**9-.063*(1-t)**7
     const at=d=>{
       const u=(d-z)/(zb-z),arc=Math.sin(Math.PI*u)*t
       const side=clamp((Math.min(d,1.935)+Math.max(0,d-1.935)*.157/.351-cabin.front)/(rear-cabin.front))
       const baseX=beltX(mix(cabin.front,rear,side))
       const correction=baseX-mix(beltX(cabin.front),beltX(rear),u)
       return [s*(mix(x,xb,u)+.036*arc+correction*(1-t)),
         mix(y,yb,u)+.077*arc+(side-u)*.081*(1-t),d]
     }
     return [z,start,b-.067,b+.067,c-.067,c+.067,end,zb].map(at)
   })
   for(let j=0;j<7;j++){
     const m=[body,clear,seal,privacy,seal,privacy,body][j]
     outward(sheet(g,m,rows.map(row=>row.slice(j,j+2))),s>0)
   }
   for(const j of [0,7])line(g,body,rows.map(row=>row[j]),.027)
   for(const j of [1,6]){
     const edge=rows.map(row=>row[j])
     line(g,black,edge,.018)
     line(g,chrome,edge.map(([x,y,z])=>[x+s*.016,y,z]),.006)
   }
   for(const row of [rows[0],rows.at(-1)]){
     line(g,seal,row.slice(1,7),.019)
     line(g,chrome,row.slice(1,7).map(([x,y,z])=>[x+s*.018,y,z]),.008)
   }
   line(g,body,steps(32,t=>{const [x,y,z]=roofEdge(t);return [s*x,y,z]}),.029)
   line(g,chrome,steps(32,t=>{
     const [x,y,z]=roofEdge(.05+.92*t)
     return [s*(x-.081),y+.068-.053*(2*t-1)**10,z]
   }),.022)
 }
}

export function atlas(spec,detail){
 const root=new T.Group(),g=group(root,'Atlas body'),windows=group(root,'Atlas glazing')
 root.name='2018 Volkswagen Atlas SEL'
 const body=bodyPaint()
 const stop=finish('High stop lamp',0x880710,.26)
 const face=fasciaMaterial()
 const lamps=rearLamps(face,spec.id,0x180000)
 groundShadow(root,spec)
 ends(g,face,body,detail)
 const wheels=flanks(root,g,spec,body,detail)
 greenhouse(g,windows,body,stop,detail)
 bake(g)
 const dash=detail?atlasInterior(root,spec,cabin):null
 return {root,wheels,dash,hide:[windows],brake(on,reversing){
   lamps(on,reversing)
   stop.emissive.setHex(on?0xff1307:0x320000)
 }}
}
