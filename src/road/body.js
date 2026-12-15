import {sculpt} from './contours.js'
import * as T from 'three'
import {groundShadow,box,oval,bake} from '../graphics.js'
import {mix,steps,sides,sheet,group,round,line,finish,glass,seal,black,chrome,reflector} from '../passat/parts.js'
import {roadWheel,cladding} from './trim.js'
import {ends} from './ends.js'
import {interior} from './interior.js'

// Body control stations in local metres. Nose and tail terminate at the
// corners. The curved fascias continue to the full bumper length.
const shapes={
 prizm:{nose:.624,cowl:.77,tail:.84,front:-1.013,back:1.44,a:-.384,b:.725,roof:.784,corner:.211,split:.117,post:.969,base:.149},
 camry:{nose:.675,cowl:.828,tail:.912,front:-1.162,back:1.638,a:-.323,b:.818,roof:.763,corner:.292,split:.154,post:1.113,base:.152},
 tempo:{nose:.685,cowl:.794,tail:.869,front:-1.039,back:1.521,a:-.368,b:.743,roof:.779,corner:.218,split:.477,base:.159},
 atlas:{nose:1.026,cowl:1.104,tail:1.147,front:-1.293,back:2.307,a:-.542,b:2.019,roof:.852,corner:.185,split:.236,post:1.304,base:.226},
 element:{nose:.892,cowl:1.012,tail:1.048,front:-1.118,back:2.004,a:-.602,b:1.89,roof:.893,corner:.126,split:.398,post:1.09,base:.222},
 odyssey:{nose:.781,cowl:1.012,tail:1.103,front:-1.674,back:2.29,a:-.646,b:2.079,roof:.81,corner:.248,split:.093,post:1.316,base:.185},
 crown:{nose:.799,cowl:.849,tail:.894,front:-1.103,back:1.481,a:-.567,b:.973,roof:.84,corner:.124,split:.181,post:.815,base:.176}
}
// A closed, smoked panel and rubber surround follow the crown of both roofs.
export function tempoSunroof(parent,roofAt){
 const tint=finish('Smoked sunroof glass',0x233746,.09,.32,{clearcoat:1})
 for(const [material,inset,lift] of [[seal,0,.004],[tint,.025,.007]]){
   const halfDepth=.286-inset,radius=.074-inset
   sheet(parent,material,steps(32,t=>{
     const dz=(1-2*t)*halfDepth
     const corner=Math.max(0,Math.abs(dz)-halfDepth+radius)
     const halfWidth=.456-inset-radius+Math.sqrt(Math.max(0,radius**2-corner**2))
     return steps(24,u=>{
       const x=(2*u-1)*halfWidth,z=.061+dz
       return [x,roofAt(x,z)+lift,z]
     })
   }))
 }
}

export function touringCar(spec){
 const root=new T.Group(),g=group(root,'Coachwork'),windows=group(root,'Windshields')
 const {id,width,length,height:h,radius:r}=spec
 root.name=spec.year+' '+spec.name
 const v=shapes[id],{front,back,a,b,roof,split,post,corner,base,cowl,tail,nose}=v
 const atlas=id==='atlas',element=id==='element',van=id==='odyssey',ford=id==='crown'
 const camry=id==='camry',tempo=id==='tempo',prizm=id==='prizm',low=camry||tempo||prizm
 const w=width/2,l=length/2,edge=l-corner,axle=spec.base/2,arch=r+(atlas?.054:.046)
 const body=finish(spec.paint+' enamel',spec.color,ford?.286:.236,atlas?.19:.39,{clearcoat:1,clearcoatRoughness:.116})
 const sideGlass=glass.clone()
 if(van||element){sideGlass.color.setHex(0x203340);sideGlass.opacity=.77}
 const stop=finish('Brake lamp',0x9a0511,.177,.18,{emissive:0x410001,clearcoat:1})
 const belt=z=>z<front?mix(cowl,nose,((front-z)/(front+edge))**(ford?1.18:1.79)):mix(cowl,tail,(z-front)/(edge-front))
 const span=z=>w-.014+.015*Math.exp(-((Math.abs(z)-axle)**2)/.165)-(camry?.092:prizm?.073:tempo?.044:van?.074:ford?.019:.041)*Math.max(0,(Math.abs(z)-edge+.45)/.45)**2
 const bow=u=>(1-u*u)*(ford?.022:tempo?.02:.042)+.011*Math.sin(u*Math.PI)**2
 const under=z=>Math.abs(Math.abs(z)-axle)<=arch+.00001?r+Math.sqrt(Math.max(0,arch**2-(Math.abs(z)-axle)**2)):base
 let endPanels
 const wheels=[],zs=new Set([...steps(72,t=>mix(-edge,edge,t)),front,back,-edge,edge])
 for(const z of [-axle,axle]){
   for(const t of steps(36,t=>Math.cos(Math.PI*t)))zs.add(z+arch*t)
   for(const s of sides)zs.add(z+s*(arch+.006))
 }
 const stations=[...zs].sort((a,b)=>a-b)
 groundShadow(root,spec)
 box(g,seal,0,base+.021,0,width-.473,.064,length-.62)
 for(const s of sides){
   const p=(z,y,dx=0)=>[s*(span(z)-dx),y,z]
   const section=z=>{
     const y=under(z),d=belt(z),crease=d-(ford?.055:low?.073:.105)
     return [[.229,y],[.021,y],[.008,base+.067],[.017,base+.152],[.012,element?.685:base+.265],
       [.002,crease-.046],[0,crease],[.014,crease+.016],[.016,d-.028],[.033,d-.009],[.059,d]]
       .map(([dx,h],i)=>p(z,i<2?h:Math.max(y+i*.0005,h),dx))
   }
   if(s===1)endPanels=ends(g,spec,body,{edge,bow,section})
   const sections=stations.map(section)
   if(s<0)sections.reverse()
   sheet(g,seal,sections.map(row=>row.slice(0,2)))
   sheet(g,seal,stations.map(z=>[p(z,base,.229),p(z,under(z),.229)]))
   sheet(g,element?cladding:body,sections.map(row=>row.slice(1,5)))
   sheet(g,body,sections.map(row=>row.slice(4,7)))
   sheet(g,body,sections.map(row=>row.slice(6)))
   for(const z of [-axle,axle]){
     const lip=element?.114:atlas?.063:.029
     sheet(g,element?cladding:atlas?black:body,steps(44,t=>{
       const a=(s>0?1-t:t)*Math.PI
       return [[0,.021],[.09,-.005],[.53,-.014],[.91,-.006],[1,.012]].map(([u,dx])=>
         p(z+(arch+u*lip)*Math.cos(a),r+(arch+u*lip)*Math.sin(a),dx))
     }))
     wheels.push(roadWheel(root,s,z,spec))
   }
   const rocker=axle-arch
   line(g,atlas?black:element?cladding:body,[-rocker,0,rocker].map(z=>p(z,base+.044,.011)),.043)
   if(atlas||van)line(g,chrome,[-rocker,0,rocker].map(z=>p(z,base+.083,-.012)),.008)
   if(ford||low)for(const [z1,z2] of [[-edge,-axle-arch],[-rocker,rocker],[axle+arch,edge]]){
     const pts=steps(18,t=>mix(z1,z2,t))
     if(low){
       const y=prizm?.397:tempo?.413:.449
       sheet(g,prizm?black:body,pts.map(z=>[p(z,y-.032,.009),p(z,y-.022,-.005),p(z,y+.019,-.006),p(z,y+.028,.008)]))
       if(tempo)line(g,body,pts.map(z=>p(z,.583,-.004)),.003)
       continue
     }
     line(g,seal,pts.map(z=>p(z,.49,.004)),.004)
     sheet(g,chrome,pts.map(z=>[p(z,.235,-.003),p(z,.272,-.003)]))
   }
   for(const z of [-rocker+.048,split,...(tempo?[]:[element?.93:post])]){
     const rear=z>rocker-.011
     line(g,seal,[p(z,belt(z),.057),p(z,belt(z)-.038,.012),p(z,belt(z)-.105,-.003),
       ...(rear?[p(z-.048,camry||prizm?.669:.777,-.004),p(rocker-.012,camry||prizm?.514:.609,-.004)]:[]),
       p(rear?rocker-.025:z,base+.209,-.001),p(rear?rocker-.025:z,base+.071,.005)],.004)
   }
   for(const z of element||tempo?[split-.151]:[split-.142,van?split+.17:post-.151]){
     const y=belt(z)-.139
     oval(g,seal,s*span(z),y,z,.014,.037,.102)
     round(g,element||tempo||prizm?black:ford||van?chrome:body,s*(span(z)+.014),y+.005,z,.042,.033,tempo?.135:.181,.014)
     if(atlas)box(g,chrome,s*(span(z)+.036),y+.01,z,.004,.006,.149)
   }
   if(van)line(g,seal,steps(16,t=>p(1.206+t*.977,.958,-.007)),.012)
   if(element){
     for(const e of sides)sheet(g,cladding,steps(20,t=>{
       const z=e*mix(axle-.52,edge,t)
       return [p(z,Math.max(.68,under(z)),-.007),p(z,.824+.055*Math.sin(Math.PI*t),-.006)]
     }))
   }
   const mz=front+(van?.627:.312),my=belt(mz)+.087,mx=w+.094
   line(g,black,[[s*(w-.091),my-.104,mz],[s*w,my-.043,mz],[s*mx,my,mz]],.031)
   round(g,ford?chrome:tempo||prizm?black:element?cladding:body,s*mx,my,mz,tempo?.217:.251,atlas||element?.175:.138,.163,.06)
   round(g,black,s*mx,my,mz+.076,.228,atlas||element?.152:.119,.029,.014)
   oval(g,chrome,s*mx,my,mz+.086,.106,atlas||element?.069:.054,.017)
   if(atlas||van)round(g,reflector,s*mx,my-.014,mz-.082,.18,.014,.012,.006)
 }
 for(const rear of [false,true]){
   const deck=stations.filter(z=>rear?z>=back:z<=front)
   const point=(z,u)=>{
     const t=rear?(z-back)/(edge-back):(z+edge)/(front+edge)
     const crease=mix(atlas?.51:.38,ford?.68:.82,t)
     const rib=Math.exp(-(((Math.abs(u)-crease)*13)**2))
     const lift=Math.sin(Math.PI*t)*(rear?.012:element?.014:atlas?.034:.023)
     return [u*(span(z)-.059),belt(z)+bow(u)+lift*(1-u*u)*(.56+rib),z]
   }
   sheet(g,body,deck.slice().reverse().map(z=>steps(36,t=>point(z,t*2-1))))
   if(!rear||ford||low)for(const s of sides){
     line(g,seal,deck.map(z=>point(z,s*(rear?.78:mix(.68,.9,(z+edge)/(front+edge))))),.003)
   }
 }
 const rise={atlas:.026,element:.016,odyssey:.052,crown:.024,camry:.072,tempo:.055,prizm:.064}[id]
 const drop={atlas:.015,element:.004,odyssey:.038,crown:.009,camry:.045,tempo:.028,prizm:.035}[id]
 const roofY=h-bow(0)-rise+drop*.42-(atlas||van?.021:0)
 const roofPoint=(s,t)=>[s*(w*roof+(low?.032:.016)*Math.sin(Math.PI*t)),roofY+rise*Math.sin(Math.PI*t)-drop*t,mix(a,b,t)]
 const pillar=(s,rear,t)=>{
   const z=rear?back:front,[x,y,end]=roofPoint(s,+rear),arc=Math.sin(t*Math.PI)
   return [mix(s*(span(z)-.059),x,t)+s*(element?.012:.033)*arc,mix(belt(z),y,t)+(low?.053:ford?.022:.034)*arc,mix(z,end,t)+(rear?1:-1)*arc*(low?.076:ford?.027:.039)]
 }
 sheet(g,body,steps(32,t=>steps(32,u=>{
   const [x,y,z]=roofPoint(1,1-t)
   return [(2*u-1)*x,y+bow(2*u-1),z]
 })))
 if(tempo)tempoSunroof(g,(x,z)=>{
   const [halfWidth,y]=roofPoint(1,(z-a)/(b-a))
   return y+bow(x/halfWidth)
 })
 for(const rear of [false,true]){
   const glassPoint=(t,u)=>{
     const [x,y,z]=pillar(1,rear,t)
     return [u*x,y+bow(u),z+(rear?1:-1)*.054*(1-u*u)*Math.sin(Math.PI*t)]
   }
   for(const [lo,hi,m] of [[0,.067,seal],[.067,.941,glass],[.941,1,seal]]){
     sheet(m===glass?windows:g,m,steps(14,t=>steps(28,f=>glassPoint(mix(lo,hi,rear?t:1-t),f*2-1))))
   }
   if(rear){
     for(let i=1;i<=10;i++)line(g,black,steps(16,t=>glassPoint(.084*i,1.77*t-.885)),.0009)
     if(low){
       round(g,black,0,tail+.028,back-.154,.341,.061,.16,.028)
       round(g,stop,0,tail+.033,back-.073,.293,.026,.009,.004)
     }else if(!ford){
       round(g,body,0,roofY-drop+.014,b+.066,w*roof*2,.06,.179,.029)
       round(g,stop,0,roofY-drop+.009,b+.156,.37,.024,.011,.005)
       line(g,black,[glassPoint(.101,0),glassPoint(.153,.31),glassPoint(.193,.652)],.012)
     }
   }else for(const x of [-.42,.41])line(g,black,steps(9,t=>glassPoint(.084+.021*t,x+t*.746-.373)),.008)
 }
 for(const s of sides){
   const rows=steps(24,t=>{
     const [x,y,z]=pillar(s,false,t),[xb,yb,zb]=pillar(s,true,t)
     const at=p=>{
       const u=(p-z)/(zb-z)
       const crown=Math.sin(Math.PI*u)*t
       return [mix(x,xb,u)+s*(low?.032:.016)*crown,mix(y,yb,u)+rise*crown,p]
     }
     const end=zb-(low?mix(tempo?.291:.346,.137,t):ford?.189:element?.151:.203)-.061*t**8-.047*(1-t)**10
     if(low){
       const postZ=split-t*(tempo?.107:.066)
       const glassStart=z+.069+.051*t**7+.034*(1-t)**7
       const row=[z,glassStart,postZ-.051,postZ+.051]
       if(camry||prizm)row.push(end-.215*(1-t)-.056,end-.215*(1-t)-.026)
       return [...row,end,zb].map(at)
     }
     const divider=ford?mix(.884,.639,t):post-.045*t
     return [z,z+.075+.047*t**8+.048*(1-t)**10,split-.054-.062*t,split+.054-.062*t,divider-.051,divider+.051,end,zb].map(at)
   })
   const last=rows[0].length-1
   for(let j=0;j<last;j++)sheet(g,j===0||j===last-1?body:j%2?j===1?glass:sideGlass:black,(s>0?rows.slice().reverse():rows).map(row=>row.slice(j,j+2)))
   for(const j of [0,last])line(g,body,rows.map(row=>row[j]),.021)
   for(const j of [1,last-1])line(g,ford?chrome:seal,rows.map(row=>row[j]),.013)
   line(g,body,steps(22,t=>roofPoint(s,t)),.023)
   for(const row of [rows[0],rows.at(-1)]){
     line(g,seal,row.slice(1,-1),.015)
     if(ford||atlas||camry)line(g,chrome,row.slice(1,-1).map(([x,y,z])=>[x+s*.014,y,z]),.007)
   }
   if(van||atlas){
     line(g,atlas?chrome:black,steps(22,t=>{
       const [x,y,z]=roofPoint(s,t)
       return [x-s*.089,y+.054-.038*(2*t-1)**10,z]
     }),.024)
     for(const t of [.085,.51,.915]){
       const [x,y,z]=roofPoint(s,t)
       round(g,black,x-s*.089,y+.029,z,.062,.064,.117,.026)
     }
   }
 }
 for(const child of g.children)if(child.isGroup)bake(child)
 bake(g)
 sculpt(spec,g,windows)
 const dash=interior(root,spec,v)
 return {root,wheels,dash,plate:endPanels.plate,hide:[windows],brake(on,reversing){endPanels.brake(on,reversing);stop.emissive.setHex(on?0xff1812:0x410001)}}
}
