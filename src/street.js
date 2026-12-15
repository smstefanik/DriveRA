import {atlas as atlasModel} from './atlas/body.js'
import {sculpt} from './road/contours.js'
import {touringCar} from './road/body.js'
import {passat as buildPassat} from './passat/body.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {object,box,oval,rod,bake,sign,groundShadow,mat} from './graphics.js'

const trim=0x151820,silver=0xb9c3ca,cladding=0x40434a
const glass=new T.MeshStandardMaterial({color:0x233949,roughness:.21,metalness:.22,side:T.DoubleSide})
function rounded(g,m,x,y,z,w,h,l,r){
 return object(g,new RoundedBoxGeometry(w,h,l,2,r),mat(m),x,y,z)
}
function roadWheel(root,x,z,r,spokes){
 const t=new T.Group(),side=Math.sign(x)
 root.add(t);t.position.set(x,r,z)
 const disc=(m,radius,depth,offset)=>rod(t,m,[side*offset,0,0],[side*(offset+depth),0,0],radius)
 const tire=object(t,new T.LatheGeometry([[0,-.11],[r*.86,-.11],[r,-.086],[r,.086],[r*.93,.108],[r*.75,.116],[0,.11]].map(([x,y])=>new T.Vector2(x,y)),40),mat(0x131418))
 tire.rotation.z=Math.PI/2
 disc(silver,r*.69,.014,.108);disc(trim,r*.6,.01,.122);disc(silver,r*.18,.025,.132)
 for(let j=0;j<spokes;j++){
   const a=j*2*Math.PI/spokes
   box(t,silver,side*.14,Math.cos(a)*r*.34,Math.sin(a)*r*.34,.018,r*.56,.042).rotation.x=a
 }
 bake(t)
 return t
}

// Longitudinal stations in metres. Each roof has its own windshield rake,
// header, crown and backlight. Widths are fractions of body half-width.
//          nose cowl tail  glass start/end   roof start/end   top width  corner inset  B pillar
const profiles={
 passat:  [.76,.91,1.01, -1.17,1.72, -.31,.88, .772,.155,.22],
 atlas:   [1.02,1.13,1.17, -1.26,2.37, -.50,2.04, .865,.108,.32],
 odyssey: [.78,1.01,1.11, -1.68,2.46, -.62,2.12, .846,.185,.16],
 element: [.89,1.02,1.02, -1.10,2.08, -.62,1.95, .914,.103,.42],
 camry:   [.65,.84,.93, -1.15,1.62, -.33,.79, .761,.202,.16],
 tempo:   [.63,.79,.85, -1.07,1.54, -.38,.78, .795,.165,.52],
 prizm:   [.624,.77,.84, -1.013,1.44, -.384,.725, .784,.146,.117],
 crown:   [.81,.86,.89, -1.07,1.43, -.55,.97, .873,.068,.18]
}
const mix=(a,b,t)=>a+(b-a)*t
// Loft rows with shared normals within each panel, crisp edges between panels.
function surface(group,material,rows){
 const geom=new T.BufferGeometry(),indices=[],n=rows[0].length
 for(let i=1;i<rows.length;i++)for(let j=1;j<n;j++){
   const k=i*n+j
   indices.push(k-n-1,k-n,k,k,k-1,k-n-1)
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3))
 geom.setIndex(indices);geom.computeVertexNormals()
 return object(group,geom,material)
}
const samples=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
function panel(color,roughness=.42,metalness=.12){
 return new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide})
}
const dark=panel(trim),plastic=panel(cladding)
const head=panel(0xb8c6d0,.16,.4),amber=panel(0xfa851a)
const lens=new T.MeshBasicMaterial({color:0xf5faff,side:T.DoubleSide})

export function streetCar(spec,detail=true){
 if(spec.id==='atlas')return atlasModel(spec,detail)
 if(spec.id==='passat')return buildPassat(spec,detail)
 if(detail)return touringCar(spec)
 // Reduced mesh for opponents. No dashboard or interior camera is needed.
 const {id,name,width,height:h,base,radius:r}=spec
 const w=width/2,l=spec.length/2
 const element=id==='element',atlas=id==='atlas',van=id==='odyssey',camry=id==='camry'
 const tempo=id==='tempo',crown=id==='crown',ford=tempo||crown,passat=id==='passat'
 const tall=h>1.6
 const body=panel(spec.color,.24,.31)
 const root=new T.Group(),g=new T.Group(),cab=new T.Group(),wheels=[]
 root.add(g,cab)
 const [nose,cowl,tail,front,back,a,b,roofWidth,corner,split]=profiles[id]
 const top=w*roofWidth,baseY=tall?.237:.164
 const belt=z=>mix(cowl,tail,(z-front)/(l-front))
 const deck=z=>z<front?mix(cowl,nose,((front-z)/(front+l))**(crown?1.2:1.8)):belt(z)
 const span=z=>w-corner*Math.max(0,1-(l-Math.abs(z))/(crown?.23:.52))**2
 const arch=r+.049
 const cut=z=>Math.sqrt(Math.max(0,arch**2-(Math.abs(z)-base/2)**2))
 const height=z=>Math.abs(Math.abs(z)-base/2)>arch?baseY:r+cut(z)
 groundShadow(root,spec)
 box(g,trim,0,baseY+.025,0,width-.56,.08,spec.length-.14)
 const stations=new Set([...samples(44,t=>mix(-l,l,t)),front,back,-l,l])
 for(const z of [-base/2,base/2]){
   for(const dz of samples(24,t=>arch*Math.cos(t*Math.PI)))stations.add(z+dz)
   for(const s of [-1,1])stations.add(z+s*(arch+.012))
 }
 const zs=[...stations].sort((a,b)=>a-b)
 for(const s of [-1,1]){
   const point=(z,inset,y)=>[s*(span(z)-inset),y,z]
   // The fender follows the tyre opening. A recessed liner closes the wheel well.
   const sections=zs.map(z=>{
     const y=height(z),d=deck(z),shoulder=d-(crown?.044:.083)
     return [point(z,.25,y),point(z,.017,y),point(z,.006,mix(y,shoulder,.17)),
       point(z,.014,mix(y,shoulder,.58)),point(z,0,shoulder),point(z,.015,d-.034),point(z,.059,d)]
   })
   surface(g,dark,sections.map(row=>row.slice(0,2)))
   surface(g,element?plastic:body,sections.map(row=>row.slice(1,4)))
   surface(g,body,sections.map(row=>row.slice(3)))
   surface(g,dark,zs.map(z=>[point(z,.25,baseY),point(z,.25,height(z))]))
   for(const z of [-base/2,base/2]){
     const lip=element?.085:atlas?.047:.023
     surface(g,element?plastic:atlas?dark:body,samples(28,t=>{
       const angle=t*Math.PI
       return [[0,.016],[.4,-.014],[1,.011]].map(([u,inset])=>point(z+(arch+lip*u)*Math.cos(angle),inset,r+(arch+lip*u)*Math.sin(angle)))
     }))
     wheels.push(roadWheel(root,s*(w-.125),z,r,crown?16:tempo?8:atlas?10:camry?7:5))
   }
   const trimY=ford?.54:tall?.39:.32
   surface(g,element?plastic:ford||atlas?dark:body,zs.filter(z=>Math.abs(z)<base/2-arch).map(z=>
     [point(z,.013,trimY-.04),point(z,-.006,trimY),point(z,.012,trimY+.032)]))
   for(const z of [front+.23,split,...(tempo?[]:[base/2-.32])]){
     const bottom=Math.abs(z)>base/2-arch?r+cut(z):baseY+.07
     surface(g,dark,[[z-.005,z+.005].map(x=>point(x,-.002,bottom)),[z-.005,z+.005].map(x=>point(x,-.002,belt(z)-.061))])
   }
   for(const z of tempo?[split-.16]:[split-.16,van?split+.17:base/2-.49]){
     oval(g,trim,s*(w-.008),belt(z)-.135,z,.017,.031,.102)
     rounded(g,ford||van?silver:body,s*w,belt(z)-.126,z,.039,.029,.169,.014)
   }
   if(van)box(g,trim,s*(w-.005),.952,1.61,.012,.026,.92)
   const mz=front+(van?.59:.34),my=belt(mz)
   rod(g,trim,[s*(w-.088),my,mz],[s*(w+.075),my+.094,mz],.029)
   oval(g,element||ford?trim:body,s*(w+.099),my+.099,mz,.134,.069,.092)
   oval(g,silver,s*(w+.099),my+.099,mz+.057,.111,.051,.039)
 }
 // Only the hood and boot get upper skins. The driver sits in the opening.
 const crownY=u=>(1-u*u)*(crown?.016:.038)
 for(const end of [-1,1]){
   const rear=end>0
   surface(g,body,zs.filter(z=>rear?z>=back:z<=front).map(z=>samples(16,t=>{
     const u=2*t-1
     return [u*(span(z)-.059),deck(z)+crownY(u),z]
   })))
 }
 // Horizontally curved glass and tapered side windows share corner vertices.
 const levels=[0,.055,.27,.55,.78,.9,.96,1]
 const roof=h-.054
 const cornerAt=(s,rear,t)=>{
   const z=mix(rear?back:front,rear?b:a,t)+(rear?1:-1)*Math.sin(t*Math.PI)*(tall?.044:.087)
   return [s*mix(span(rear?back:front)-.059,top,t),mix(belt(rear?back:front),roof,t),z]
 }
 for(const rear of [false,true]){
   const rows=levels.map(t=>samples(16,f=>{
     const u=2*f-1,[x,y,z]=cornerAt(1,rear,t)
     return [u*x,y+crownY(u),z+(rear?1:-1)*(1-u*u)*Math.sin(Math.PI*t)*.071]
   }))
   surface(cab,glass,rows)
   surface(cab,body,rows.slice(-2).map(row=>row.map(([x,y,z])=>[x,y,z+(rear?.003:-.003)])))
 }
 surface(cab,body,samples(12,t=>samples(16,f=>{
   const u=2*f-1
   return [top*u,roof+crownY(u)+Math.sin(t*Math.PI)*(h-roof-crownY(0)),mix(a,b,t)]
 })))
 for(const s of [-1,1]){
   const sideRows=levels.map(t=>{
     const [x,y,z]=cornerAt(s,false,t),[xb,yb,zb]=cornerAt(s,true,t)
     const side=p=>{
       const u=(p-z)/(zb-z)
       return [mix(x,xb,u),mix(y,yb,u)+Math.sin(Math.PI*u)*t*(h-roof-crownY(0)),p]
     }
     const post=split-.068*t
     const quarter=tall?mix(back-.22,b-.13,t):mix(back-.46,b-.16,t)
     const row=[side(z),side(z+.069),side(post-.048),side(post+.048)]
     if(tall||crown){
       const divider=element?1.05:crown?.71:1.27
       row.push(side(divider-.04),side(divider+.04))
     }
     row.push(side(Math.max(row.at(-1)[2]+.035,quarter)),side(zb))
     return row
   })
   for(let j=1;j<sideRows[0].length;j++){
     const border=j===1||j===sideRows[0].length-1
     surface(cab,border?body:j%2?dark:glass,sideRows.map(row=>row.slice(j-1,j+1)))
   }
   const surround=element||tempo?trim:silver
   for(const row of [sideRows[0],sideRows.at(-1)])rod(cab,surround,row[0],row.at(-1),.012)
   for(let i=1;i<levels.length;i++)for(const j of [0,-1])rod(cab,body,sideRows[i-1].at(j),sideRows[i].at(j),.019)
   if(atlas||van){
     rod(cab,trim,[s*(top-.09),h+.037,a+.1],[s*(top-.09),h+.037,b-.11],.024)
     for(const z of [a+.13,b-.14])box(cab,trim,s*(top-.09),h,z,.058,.107,.085)
   }
 }
 const lamp=new T.MeshBasicMaterial({color:0x98111c,side:T.DoubleSide})
 for(const end of [-1,1]){
   const rear=end>0,d=rear?tail:nose,edge=span(l)
   const face=(x,y,offset=0)=>[x,y,end*(l+offset)]
   surface(g,body,samples(16,t=>{
     const u=2*t-1
     return [face(u*(edge-.017),baseY),face(u*edge,d-(crown?.044:.083)),face(u*(edge-.015),d-.034),face(u*(edge-.059),d+crownY(u))]
   }))
   const bumperY=baseY+(crown?.21:.134)
   if(!crown){
     // Return the bumper skin around the corners into the wheel openings.
     for(const s of [-1,1])surface(g,element?plastic:body,samples(10,t=>{
       const z=l-.38*t,x=span(z),y=bumperY
       return [[s*(x-.012),y-.115,end*z],[s*(x+.012),y-.079,end*z],
         [s*(x+.013),y+.082,end*z],[s*(x-.008),y+.129,end*z]]
     }))
   }
   rounded(g,crown?silver:element?cladding:body,0,bumperY,end*(l-.112),width-corner*.68,crown?.141:.247,.327,Math.min(.119,corner*.76))
   if(ford||element)rounded(g,trim,0,bumperY,end*(l-.062),width-corner*.58,.052,.246,.024)
   if(!rear){
     const grilleH=crown?.258:atlas?.267:element?.205:tempo?.059:van?.118:.149
     const grilleW=edge*(crown?.92:atlas?1.17:van?.86:camry?.73:.98)
     const gy=d-.127
     rounded(g,trim,0,gy,-l-.007,grilleW,grilleH,.043,.02)
     if(crown){
       for(let i=-10;i<=10;i++)box(g,silver,i*.041,gy,-l-.033,.012,grilleH,.015)
       rod(g,silver,[0,d,-l+.11],[0,d+.105,-l+.11],.01)
     }
     const bars=crown?2:atlas?3:passat?4:1
     for(let i=0;i<bars;i++)box(g,silver,0,gy+grilleH*(bars===1?.32:i/(bars-1)-.5),-l-.035,grilleW,atlas||van?.036:.014,.012)
     rounded(g,trim,0,bumperY,-l-.05,width*(passat?.79:camry?.52:.64),atlas?.144:.088,.031,.015)
     for(let i of [-1,1])box(g,silver,0,bumperY+i*.017,-l-.068,width*.46,.005,.01)
   }
   for(const s of [-1,1]){
     // Lenses wrap around the corner onto the fender.
     const inner=rear?(element?.83:camry?.31:van?.38:atlas?.39:tempo?.32:.45):(atlas?.585:camry?.37:van?.435:.49)
     const depth=rear?(van?.22:tempo?.119:.165):(atlas||element||crown?.174:camry?.104:.126)
     const sweep=crown||element||atlas||tempo?0:camry||van?.065:.03
     const wrap=crown?.075:passat||camry?.33:.218
     const strip=(m,from,to,off)=>{
       const rows=[[inner*edge,0,0],[edge-.04,0,.75],[edge+.009,.043,.87],[span(l-wrap)+.004,wrap,1]]
       surface(g,m,rows.map(([x,z,t])=>[from,to].map(v=>[s*(x+off*t),d-.054+sweep*(t-.6)-depth*v*(t===1?.58:1),end*(l-z+off)])))
     }
     strip(dark,-.069,1.07,.009)
     strip(rear?lamp:head,0,1,.014)
     if(rear&&atlas){
       strip(lens,.24,.38,.018)
       strip(lens,.62,.73,.018)
     }else if(rear&&van)strip(lens,.14,.48,.018)
     else if(!rear&&passat)strip(lens,.72,.82,.018)
     else strip(rear?lens:amber,rear?.56:.88,rear?.73:1,.018)
     if(!rear){
       for(const t of [.24,.68]){
         const x=s*edge*mix(inner,.95,t)
         rounded(g,lens,x,d-.109+sweep*(t-.6),-l-.022,edge*(1-inner)*.344,depth*.49,.025,.012)
       }
     }else{
       if(element){
         const p=cornerAt(s,true,.03),q=cornerAt(s,true,.91)
         rod(cab,lamp,p,q,.071)
         rod(cab,lens,cornerAt(s,true,.35),cornerAt(s,true,.48),.073)
       }
       if(crown)for(const t of [.55,.7,.85])box(g,silver,s*edge*t,d-.135,l+.024,.012,.171,.016)
       if(atlas||s<0)rod(g,trim,[s*w*.6,baseY,.95*l],[s*w*.6,baseY,l+.052],.046)
       box(g,0xb3090d,s*w*.66,bumperY,l+.054,.16,.026,.013)
     }
   }
   const badge=atlas||passat?'VW':element||van?'H':ford?'Ford':'T'
   const y=d-.123
   oval(g,silver,0,y,end*(l+.046),.076,.055,.019)
   sign(g,badge,'#15171a','transparent',0,y,end*(l+.067),.108,.064).rotation.y=rear?0:Math.PI
 }
 if(atlas||van||passat)rounded(g,silver,0,tail-.202,l+.027,span(l)*(atlas?1.84:.95),atlas?.035:.017,.023,.008)
 if(tempo||camry)box(g,lamp,0,tail-.11,l+.008,span(l)*.94,.083,.037)
 if(tall){
   rounded(cab,body,0,roof+.009,b+.063,top*2,.059,.19,.025)
   rod(cab,trim,[0,tail+.065,back+.047],[.47,tail+.104,back+.033],.014)
 }
 box(cab,lamp,0,roof-.021,b+.065,.35,.024,.026)
 const plateY=tail-.314
 box(g,trim,0,plateY,l+.059,.395,.18,.025)
 sign(g,spec.plate||'WI  '+spec.year,'#18253c','#f5f5ef',0,plateY,l+.074,.36,.146)
 sign(g,name.split(' ').slice(1).join(' ').toUpperCase(),'#ffffff','transparent',-.46,tail-.25,l+.018,crown?.48:.259,.046)
 bake(g);bake(cab)
 sculpt(spec,g,cab)
 return {root,wheels,hide:[cab],brake(on){lamp.color.setHex(on?0xff3024:0x881420)}}
}
