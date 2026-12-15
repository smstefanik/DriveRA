import {touringCar} from './road/body.js'
import {passat as buildPassat} from './passat/body.js'
import {driverEye} from './vehicles.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {object,box,oval,rod,bake,sign,paint,mat} from './graphics.js'

const trim=0x151820,silver=0xb9c3ca,cladding=0x40434a
const glass=new T.MeshStandardMaterial({color:0x233949,roughness:.21,metalness:.22,side:T.DoubleSide})
const shadow=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:paint(128,256,c=>{
 c.filter='blur(7px)';c.fillStyle='#000c';c.fillRect(14,19,100,218)
})})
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
 if(spec.id==='passat')return buildPassat(spec,detail)
 if(detail&&['atlas','odyssey','element','crown'].includes(spec.id))return touringCar(spec)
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
 object(root,new T.PlaneGeometry(width+.63,spec.length+.95),shadow,0,.022,0).rotation.x=-Math.PI/2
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
     const [x,y,z]=cornerAt(s,false,t),[,yb,zb]=cornerAt(s,true,t)
     const side=(p,d=0)=>[x+s*d,mix(y,yb,(p-z)/(zb-z)),p]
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
 sign(g,'WI  '+spec.year,'#18253c','#f5f5ef',0,plateY,l+.074,.36,.146)
 sign(g,name.split(' ').slice(1).join(' ').toUpperCase(),'#ffffff','transparent',-.46,tail-.25,l+.018,crown?.48:.259,.046)
 bake(g);bake(cab)
 return {root,wheels,hide:[cab],brake(on){lamp.color.setHex(on?0xff3024:0x881420)}}
}
function instruments(dash,spec,accent){
 const vintage=spec.id==='crown',max=vintage?85:spec.id==='tempo'?100:140
 const scale=(value,total)=>2.36+4.71*value/total
 const tex=paint(900,360,(c,W,H)=>{
   c.fillStyle='#080c11';c.fillRect(0,0,W,H)
   c.textAlign='center';c.textBaseline='middle'
   if(vintage){
     c.fillStyle='#e9e0bc';c.font='bold 35px monospace'
     for(let i=0;i<=max;i+=5){
       const x=60+i/max*780
       c.fillRect(x,138,4,i%10?20:36)
       if(i%10===0)c.fillText(i,x,99)
     }
     c.fillStyle=accent;c.fillRect(45,175,810,5)
     c.fillText('M P H',450,278)
     return
   }
   for(const [x,limit,label] of [[207,8,'RPM × 1000'],[693,max,'MPH']]){
     const step=limit===8?1:20
     for(let i=0;i<=limit;i+=step/4){
       const a=scale(i,limit),major=i%step===0
       c.save();c.translate(x,180);c.rotate(a)
       c.fillStyle=limit===8&&i>=6.5?'#ff4732':major?'#fff':accent
       c.fillRect(major?132:144,-2,major?25:13,major?6:3);c.restore()
       if(major){
         c.font='bold 30px Arial'
         c.fillText(i,x+105*Math.cos(a),180+105*Math.sin(a))
       }
     }
     c.lineWidth=6;c.strokeStyle=accent;c.beginPath();c.arc(x,180,164,2.32,7.12);c.stroke()
     c.font='bold 20px Arial';c.fillStyle='#d4dfef';c.fillText(label,x,244)
   }
   c.fillStyle=accent;c.font='bold 31px Arial';c.fillText('P  R  N  D',450,99)
   c.fillStyle='#25343e';c.fillRect(386,180,128,66)
   c.fillStyle=accent;c.font='bold 25px monospace';c.fillText('E ▰▰▰ F',450,213)
 })
 object(dash,new T.PlaneGeometry(.422,.169),new T.MeshBasicMaterial({map:tex}),0,-.29,-.758)
 const needles=(vintage?[0]:[-.114,.114]).map(x=>{
   const pivot=new T.Group()
   pivot.position.set(x,-.29,-.751);dash.add(pivot)
   const red=new T.MeshBasicMaterial({color:0xff4727})
   if(vintage)box(pivot,red,0,.009,0,.005,.066,.004)
   else{
     box(pivot,red,.03,0,0,.071,.003,.003)
     oval(pivot,trim,0,0,.003,.01,.01,.005)
   }
   return pivot
 })
 return (mph,rpm)=>{
   if(vintage)needles[0].position.x=.366*(Math.min(mph/max,1)-.5)
   else{
     needles[0].rotation.z=-scale(rpm,1)
     needles[1].rotation.z=-scale(Math.min(mph,max),max)
   }
 }
}

export function roadDash(car,spec){
 if(car.dash)return car.dash
 const {id,width}=spec,eye=new T.Vector3(...driverEye(spec))
 const [,cowl,,front,,a,,roofWidth]=profiles[id]
 const vintage=id==='crown',vw=id==='atlas'||id==='passat',honda=id==='element'||id==='odyssey'
 const dash=new T.Group(),rim=new T.Group()
 car.root.add(dash);dash.position.copy(eye)
 const center=-eye.x,w=width/2
 const leather=panel(vintage?0x372d29:id==='odyssey'?0x42424a:id==='camry'?0x33383d:honda?0x292e34:0x191c22,.76,0)
 const bright=vintage?0x88502e:vw?0xabb2b6:0x60666f
 const accent=vintage?'#fcdfa6':vw?'#89ceff':honda?'#ff9744':'#96eac7'
 // Padded cowl, windshield posts and door tops.
 const depth=eye.z-front
 rounded(dash,leather,center,-.557,-.29-depth/2,width-.08,.298,depth-.48,.068)
 const headerY=Math.max(spec.height-eye.y-.05,(eye.z-a)*.515)
 rounded(dash,leather,center,headerY+.082,a-eye.z,width*.99,.185,.101,.023)
 // Seal the space behind the binnacle up to the actual curved hood edge.
 surface(dash,leather,samples(16,t=>{
   const u=2*t-1,x=center+u*(w-.033)
   return [[x,cowl-eye.y+.046,-depth-.018],[x,-.284,-.94],[x,-.326,-.81],[x,-.409,-.73]]
 }))
 for(const s of [-1,1]){
   rod(dash,trim,[center+s*.08,-.277,-.937],[center+s*.57,-.277,-.937],.009)
 }
 for(const s of [-1,1]){
   const foot=[center+s*(w-.06),cowl-eye.y+.036,-depth]
   const header=[center+s*w*roofWidth,headerY+.02,a-eye.z]
   rod(dash,leather,foot,header,.035)
   rod(dash,trim,[center+s*(w-.04),-.27,-depth],[center+s*(w-.04),-.27,.23],.064)
   box(dash,leather,center+s*(w-.04),-.59,-.36,.086,.56,1.12)
 }
 rounded(dash,leather,center,-.53,-.671,width-.06,.286,.225,.052)
 box(dash,bright,center,-.421,-.55,width-.1,vintage?.082:.02,.02)
 rounded(dash,leather,0,-.303,-.846,.504,.22,.156,vintage?.023:.068)
 rounded(dash,trim,0,-.294,-.778,.451,.19,.032,.015)
 const updateGauges=instruments(dash,spec,accent)
 for(const x of [center-.083,center+.083,-.326]){
   if(id==='element'){
     rod(dash,silver,[x,-.384,-.59],[x,-.384,-.527],.072)
     rod(dash,trim,[x,-.384,-.528],[x,-.384,-.52],.062)
     for(let i=-2;i<=2;i++)box(dash,cladding,x,-.384+i*.019,-.512,.113-.009*i*i,.009,.009)
     continue
   }
   rounded(dash,bright,x,-.39,-.547,.147,.091,.035,.013)
   box(dash,trim,x,-.39,-.525,.136,.078,.014)
   for(let i=-2;i<=2;i++)box(dash,cladding,x,-.39+i*.013,-.515,.125,.005,.009)
   box(dash,silver,x,-.39,-.508,.034,.007,.007)
 }
 rounded(dash,trim,center,-.482,-.543,.317,.158,.059,.021)
 sign(dash,vintage?'FM  98.5':spec.name.split(' ')[1].toUpperCase(),accent,'#111822',center,-.463,-.509,.187,.044)
 for(const s of [-1,1])rod(dash,silver,[center+s*.126,-.465,-.515],[center+s*.126,-.465,-.496],.018)
 const column=new T.Group()
 dash.add(column);column.rotation.x=-.21;column.position.set(0,-.297,-.554)
 column.add(rim)
 object(rim,new T.TorusGeometry(.183,vintage?.014:.019,12,64),leather)
 for(const s of [-1,1]){
   box(rim,leather,s*.115,-.002,0,.128,.052,.036).rotation.z=s*.12
   box(rim,bright,s*.12,-.018,.02,.106,.009,.007).rotation.z=s*.12
   if(vw||honda)for(let i=-1;i<=1;i++)box(rim,cladding,s*(.12+i*.017),.003,.022,.014,.016,.006)
   rod(column,trim,[s*.036,0,-.106],[s*.214,.035,-.082],.012)
 }
 if(!vintage){
   const spread=vw?.031:honda?.055:.069
   for(const s of [-1,1])box(rim,vw?bright:leather,s*spread,-.103,0,.036,.141,.03).rotation.z=s*spread*5
 }
 rounded(rim,leather,0,-.014,.004,vintage?.224:.169,vintage?.068:.122,.057,.026)
 oval(rim,silver,0,0,.031,.035,.021,.004)
 sign(rim,vw?'VW':honda?'H':id==='camry'?'T':'Ford','#17212e','transparent',0,0,.036,.056,.025)
 bake(rim);bake(dash)
 return {group:dash,eye,update(gear,mph,rpm,steer){
   rim.rotation.z=-steer*.97
   updateGauges(mph,rpm)
 }}
}
