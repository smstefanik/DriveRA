import {length as trackLength,mapPoint} from '../course.js'
import * as T from 'three'
import {paint,object,box,oval,bake,sign} from '../graphics.js'
import {sides,steps,mix,finish,group,sheet,line,round,glass,black,seal,chrome,alloy,red,reflector,white,emblem,disc} from './parts.js'
import {wheel} from './wheels.js'
import {cabin} from './cabin.js'

const amber=finish('Amber side marker',0xf57114,.24,.22,{clearcoat:1})
const shade=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:paint(128,256,c=>{
 c.filter='blur(6px)';c.fillStyle='#000d';c.fillRect(12,15,104,226)
})})
const front=-1.19,back=1.73,edge=2.13,arch=.373
const clamp=t=>Math.min(1,Math.max(0,t))
const belt=z=>.917+.029*z-.1*clamp((front-z)/.94)**1.7
const width=z=>.905+.011*Math.exp(-((Math.abs(z)-1.4)**2)/.15)-.057*clamp((Math.abs(z)-1.65)/.48)**2
const sill=z=>Math.abs(Math.abs(z)-1.4)<=arch+.00001?.333+Math.sqrt(Math.max(0,arch**2-(Math.abs(z)-1.4)**2)):.158
const bow=u=>.046*(1-u*u)+.015*Math.sin(Math.PI*u)**2
const windshieldBase=z=>width(z)-.067
// Cross-sections travel from the rocker into a sharp crease under the handles.
// Wheel returns share their outer edge with the side skin.
function flanks(g,body){
 const stations=new Set([...steps(76,t=>mix(-edge,edge,t)),front,back,-edge,edge])
 for(const z of [-1.4,1.4]){
   for(const t of steps(32,u=>Math.cos(Math.PI*u)))stations.add(z+arch*t)
   for(const s of sides)stations.add(z+s*(arch+.008))
 }
 const zs=[...stations].sort((a,b)=>a-b)
 const side=(z,s)=>[
   [.205,sill(z)],[.023,sill(z)],[.009,.22],[.019,.315],[.004,.52],
   [.001,.7],[0,belt(z)-.101],[.013,belt(z)-.082],[.018,belt(z)-.043],[.037,belt(z)-.014],[.067,belt(z)]
 ].map(([dx,y],i)=>[s*(width(z)-dx),i<2?y:Math.max(sill(z)+.001*i,y),z])
 for(const s of sides){
   const rows=zs.map(z=>side(z,s))
   sheet(g,seal,rows.map(row=>row.slice(0,2)))
   sheet(g,body,rows.map(row=>row.slice(1,7)))
   sheet(g,body,rows.map(row=>row.slice(6)))
   sheet(g,seal,zs.map(z=>[[s*(width(z)-.205),.15,z],[s*(width(z)-.205),sill(z),z]]))
   for(const z of [-1.4,1.4]){
     sheet(g,body,steps(40,t=>[[0,.023],[.004,.001],[.019,-.003],[.032,.005]].map(([offset,dx])=>{
       const p=z+(arch+offset)*Math.cos(Math.PI*t)
       return [s*(width(p)-dx),.333+(arch+offset)*Math.sin(Math.PI*t),p]
     })))
   }
   const p=(z,y,dx)=>[s*(width(z)-dx),y,z]
   for(const [z,low] of [[-.982,-.976],[.153,.124],[1.178,.974]]){
     const rear=z>1
     line(g,seal,[p(z,belt(z),.064),p(z,belt(z)-.035,.018),p(z,belt(z)-.1,-.002),
       ...(rear?[p(1.132,.644,-.003),p(1.034,.53,-.003)]:[]),
       p(low,.38,.008),p(low,.22,.008)],.004)
   }
   for(const z of [-.021,1.012]){
     const y=belt(z)-.11
     oval(g,seal,s*(width(z)-.004),y,z,.009,.033,.093)
     round(g,body,s*(width(z)+.012),y,z,.039,.032,.185,.014)
     round(g,chrome,s*(width(z)+.031),y+.006,z,.004,.006,.158,.002)
   }
   line(g,body,[p(-1.046,.196,.022),p(-.92,.187,-.006),p(.94,.187,-.006),p(1.054,.196,.024)],.027)
   line(g,chrome,[p(-1.01,.224,.002),p(0,.217,.003),p(1.01,.224,.002)],.005)
 }
 for(const e of sides){
   const deck=zs.filter(z=>e<0?z<=front:z>=back)
   sheet(g,body,deck.map(z=>steps(32,t=>{
     const u=t*2-1
     return [u*windshieldBase(z),belt(z)+bow(u),z]
   })))
   for(const s of sides)line(g,seal,deck.map(z=>{
     const u=s*(e<0?mix(.65,.885,(z+edge)/(front+edge)):.71)
     return [windshieldBase(z)*u,belt(z)+bow(u)+.001,z]
   }),.0032)
 }
 box(g,seal,0,.157,0,1.4,.035,4.31)
}

// The header, glass and C-pillars meet at the same sampled roof curve.
function canopy(g,windows,body){
 const roof=t=>[.699+.016*Math.sin(Math.PI*t),1.396+.048*Math.sin(Math.PI*t)-.018*t,mix(-.305,.786,t)]
 const side=(s,rear,t)=>{
   const z=rear?back:front,[x,y,end]=roof(+rear)
   const arc=Math.sin(Math.PI*t)
   return [s*(mix(windshieldBase(z),x,t)+.027*arc),mix(belt(z),y,t)+.037*arc,mix(z,end,t)+(rear?.055:-.039)*arc]
 }
 const across=(p,u)=>[u*p[0],p[1]+bow(u),p[2]]
 sheet(g,body,steps(24,t=>steps(32,i=>across(roof(t),i*2-1))))
 for(const rear of [false,true]){
   const point=(u,t)=>{
     const p=across(side(1,rear,t),u)
     p[2]+=(rear?1:-1)*.072*(1-u*u)*Math.sin(Math.PI*t)
     return p
   }
   sheet(windows,glass,steps(16,t=>steps(32,i=>point(i*2-1,mix(.057,.956,t)))))
   for(const [lo,hi] of [[0,.057],[.956,1]])sheet(g,black,[lo,hi].map(t=>steps(32,i=>point(i*2-1,t))))
   if(rear)for(let i=1;i<12;i++)line(g,black,steps(12,j=>point(j*1.8-.9,i/13)),.0009)
   else for(const x of [-.36,.35])line(g,black,[[x-.322,.931,-1.15],[x,.946,-1.162],[x+.301,.946,-1.151]],.008)
 }
 for(const s of sides){
   // Vary window widths at each level to round the quarter light and
   // keep the centre pillar nearly vertical.
   const rows=steps(24,t=>{
     const [x,y,z]=side(s,false,t),[xr,yr,zr]=side(s,true,t)
     const at=p=>{
       const u=(p-z)/(zr-z)
       return [mix(x,xr,u)+s*.013*Math.sin(u*Math.PI),mix(y,yr,u)+.016*Math.sin(u*Math.PI)*Math.sin(t*Math.PI),p]
     }
     const start=z+.07+.044*t**6+.048*(1-t)**12
     const end=zr-.32+.089*t-.09*t**6-.064*(1-t)**9
     const b=.156-.078*t
     return [at(z),at(start),at(b-.063),at(b+.063),at(end-.237*(1-t)-.029),at(end-.237*(1-t)),at(end),at(zr)]
   })
   for(let i=0;i<7;i++){
     const m=i===0||i===6?body:i===2||i===4?black:glass
     sheet(g,m,rows.map(row=>row.slice(i,i+2)))
   }
   for(const j of [0,7])line(g,body,rows.map(row=>row[j]),j?.024:.018)
   for(const j of [1,6]){
     line(g,black,rows.map(row=>row[j]),.016)
     line(g,chrome,rows.map(row=>[row[j][0]+s*.014,...row[j].slice(1)]),.007)
   }
   const upper=steps(16,t=>{const [x,y,z]=roof(t);return [s*x,y,z]})
   line(g,body,upper,.023)
   for(const pts of [rows[0].slice(1,7),rows.at(-1).slice(1,7)]){
     line(g,black,pts,.016)
     line(g,chrome,pts.map(([x,y,z])=>[x+s*.014,y,z]),.007)
   }
   // Rounded painted cap, indicator ribbon and reflective inset.
   line(g,black,[[s*.815,.917,-.845],[s*.886,.954,-.849],[s*.989,.973,-.85]],.03)
   oval(g,black,s*.982,.993,-.85,.13,.066,.091)
   oval(g,body,s*.982,1.009,-.859,.129,.061,.088)
   line(g,reflector,[[s*.923,.989,-.936],[s*1.038,.987,-.938],[s*1.101,.989,-.893]],.008)
   oval(g,chrome,s*.982,.993,-.785,.106,.052,.024)
 }
}

// Bumper, grille and light lenses follow a common curved fascia. U runs
// from the centreline out to the side panel, Y is measured above the road.
function fascia(g,body,e,stop){
 const rear=e>0,z=edge*e,d=belt(z),w=width(z)
 const depth=u=>.289*Math.sqrt(Math.max(0,1-Math.abs(u)**4))
 const face=(u,y,offset=0)=>{
   const shoulder=clamp((y-d+.098)/.098)
   const inset=.067*shoulder**2+.022*clamp((.32-y)/.16)
   return [(w-inset+offset)*u,y,z+e*(depth(u)*(1-.045*Math.cos(y*13))+offset)]
 }
 const points=steps(56,t=>Math.sin((t-.5)*Math.PI))
 sheet(g,body,points.map(u=>[.16,.192,.218,.27,.322,.391,.427,.476,d-.097,d-.066,d-.036,d].map(y=>face(u,y))))
 const cap=(u,t)=>[u*(w-.067),d+bow(u)-.034*t*t,z+e*depth(u)*t*(1-.045*Math.cos(d*13))]
 sheet(g,body,points.map(u=>steps(10,t=>cap(u,t))))
 sheet(g,body,points.map(u=>[cap(u,1),face(u,d)]))
 const band=(m,u0,u1,y0,y1,off)=>sheet(g,m,steps(30,t=>{
   const u=mix(u0,u1,t)
   return [face(u,y0,off),face(u,y1,off)]
 }))
 band(seal,-.987,.987,.151,.203,.005)
 if(!rear){
   band(black,-.564,.564,.549,.765,.009)
   for(let i=0;i<10;i++)band(seal,-.56,.56,.558+i*.021,.566+i*.021,.014)
   for(const y of [.554,.627,.697,.758])band(chrome,-.566,.566,y,y+.015,.021)
   band(seal,-.864,.864,.231,.403,.013)
   for(let j=0;j<5;j++)band(black,-.848,.848,.249+j*.031,.258+j*.031,.018)
   band(chrome,-.845,.845,.391,.401,.026)
   for(const s of sides){
     band(body,s*.504,s*.569,.224,.408,.03)
     const [x,y,p]=face(s*.711,.315,.023)
     const fog=group(g,'Fog lamp')
     fog.position.set(x,y,p);fog.rotation.y=Math.PI-s*.323
     disc(fog,black,0,0,0,.076,.025)
     disc(fog,reflector,0,0,.013,.046,.008)
     ringTrim(fog)
   }
   emblem(g,0,.659,-2.453,.092,Math.PI)
 }else{
   band(chrome,-.539,.539,.645,.658,.02)
   band(chrome,-.922,.922,.272,.283,.014)
   for(const s of sides)band(red,s*.597,s*.875,.345,.382,.022)
   emblem(g,0,.791,2.446,.064)
   sign(g,'P A S S A T','#eceff3','transparent',-.501,.625,2.423,.198,.032)
   round(g,seal,0,.526,2.432,.355,.185,.031,.014)
   round(g,chrome,0,.526,2.449,.319,.161,.009,.004)
   object(g,new T.PlaneGeometry(.315,.156),new T.MeshBasicMaterial({map:roadAmericaPlate()}),0,.526,2.454)
   for(const x of [-.648,-.547]){
     disc(g,chrome,x,.178,2.345,.046,.142)
     disc(g,seal,x,.178,2.419,.037,.006)
   }
   line(g,seal,[face(-.584,.94,.007),face(-.57,.703,.009),face(-.519,.438,.011),face(-.412,.419,.01),face(0,.418,.01),face(.412,.419,.01),face(.519,.438,.011),face(.57,.703,.009),face(.584,.94,.007)],.004,48)
 }
 for(const s of sides){
   const lens=(t,v,off)=>{
     const u=rear?.376+.624*t:.55+.45*t
     const hi=rear?.903-.043*t+.014*Math.sin(Math.PI*t):.766+.013*Math.sin(t*Math.PI)-.025*t
     const lo=rear?.745-.061*Math.sin(t*Math.PI)+.009*t:.554+.084*t**1.7
     return face(s*u,mix(lo,hi,v),off)
   }
   function layer(m,start,end,low,high,off){
     sheet(g,m,steps(28,t=>[low,high].map(v=>lens(mix(start,end,t),v,off))))
   }
   layer(seal,0,1,-.05,1.04,.015)
   layer(rear?red:reflector,.008,.995,0,1,.019)
   if(rear){
     layer(stop,.025,.974,.54,.925,.022)
     layer(reflector,.033,.531,.18,.428,.023)
     layer(red,.04,.49,.27,.29,.025)
     layer(seal,.303,.311,.01,.99,.026)
     for(let i=0;i<3;i++)layer(red,.038,.943,.58+i*.119,.61+i*.119,.026)
   }else{
     layer(black,.024,.855,.115,.88,.023)
     for(const fraction of [.195,.563]){
       const p=lens(fraction,.495,.029)
       const light=group(g,'Headlamp')
       light.position.set(...p);light.rotation.y=Math.PI-s*(fraction<.3?.206:.44)
       const r=fraction<.3?.065:.061
       disc(light,reflector,0,0,0,r,.022)
       disc(light,alloy,0,0,.012,r*.83,.004)
       // Fluted reflector facets catch different angles of the environment.
       for(let i=0;i<18;i++){
         const a=i*Math.PI/9
         const facet=box(light,reflector,Math.sin(a)*r*.574,Math.cos(a)*r*.574,.015,r*.134,r*.609,.003)
         facet.rotation.set(.17,.12,-a)
       }
       disc(light,black,0,0,.018,r*.338,.006)
       oval(light,white,0,0,.023,r*.25,r*.25,.012)
       ringTrim(light,r)
     }
     layer(amber,.837,.994,.095,.76,.025)
     layer(white,.018,.855,.045,.113,.031)
     layer(chrome,0,.994,.926,1,.028)
   }
 }
}
function roadAmericaPlate(){
 const plate=paint(1024,512,(c,w,h)=>{
   const base=c.createLinearGradient(0,0,w,h)
   base.addColorStop(0,'#050609');base.addColorStop(.76,'#202124');base.addColorStop(1,'#101113')
   c.fillStyle=base;c.fillRect(0,0,w,h)
   c.lineWidth=5;c.strokeStyle='#adb2b4'
   c.beginPath();c.roundRect(4,4,w-8,h-8,21);c.stroke()
   // Rotate the in-game course to the north-up outline on the specialty plate.
   c.beginPath()
   for(let i=0;i<700;i++){
     const [x,y]=mapPoint(trackLength*i/700)
     c.lineTo(35+y*.221,111+(1280-x)*.221)
   }
   c.closePath();c.lineJoin='round';c.lineWidth=7;c.strokeStyle='#ffffff';c.stroke()
   function embossed(text,x,y,width,height){
     c.save()
     c.font='bold 160px Arial';c.textAlign='center'
     const metrics=c.measureText(text)
     c.translate(x,y);c.scale(width/metrics.width,height/metrics.actualBoundingBoxAscent)
     c.fillStyle='#030407';c.fillText(text,-4,4)
     c.fillStyle='#abafb3';c.fillText(text,1,2)
     c.fillStyle='#ffffff';c.fillText(text,0,0)
     c.restore()
   }
   embossed('WISCONSIN',512,94,528,63)
   embossed('HURYDW',629,373,708,243)
   embossed('ROAD AMERICA',512,478,492,47)
   for(const x of [210,814])for(const y of [54,458]){
     const metal=c.createRadialGradient(x-4,y-6,2,x,y,17)
     metal.addColorStop(0,'#f1f1ef');metal.addColorStop(.62,'#93969a');metal.addColorStop(1,'#0b0d10')
     c.fillStyle=metal;c.beginPath();c.arc(x,y,17,0,Math.PI*2);c.fill()
     c.fillStyle='#575757';c.fillRect(x-7,y-2,14,4)
   }
 })
 plate.name='Wisconsin Road America HURYDW'
 return plate
}

function ringTrim(g,r=.053){
 object(g,new T.TorusGeometry(r,.005,6,32),chrome,0,0,.016)
}

export function passat(spec,detail=true){
 const root=new T.Group()
 root.name='2013 Passat SE'
 const g=group(root,'Bodywork'),windows=group(root,'Glass')
 const body=finish('Black pearl',spec.color,.255,.69,{clearcoat:1,clearcoatRoughness:.107})
 const stop=finish('Stop lamps',0xad0010,.17,.23,{emissive:0x570105,clearcoat:1})
 const shadow=object(root,new T.PlaneGeometry(2.57,5.92),shade,0,.02,0)
 shadow.name='Ground shadow'
 shadow.rotation.x=-Math.PI/2
 flanks(g,body);canopy(g,windows,body)
 for(const e of sides)fascia(g,body,e,stop)
 const wheels=sides.flatMap(s=>sides.map(z=>wheel(root,s,z*spec.base/2)))
 for(const child of g.children)if(child.isGroup)bake(child)
 bake(g)
 const dash=cabin(root,spec,detail,stop)
 return {root,wheels,hide:[windows],dash,brake(on){stop.emissive.setHex(on?0xff1010:0x570105)}}
}
