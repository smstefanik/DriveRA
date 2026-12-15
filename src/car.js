import {wheelMap} from './road/skins.js'
import * as T from 'three'
import {groundShadow,paint,object,box,oval,rod,sign,bake} from './graphics.js'
import {finish,group,steps,sides,sheet,line,ring,round,mix} from './passat/parts.js'
import {racePaint,carbon,black,metal,red,yellow,woven,rubber,tirePrint,livery,nosePrint} from './formula/paint.js'
import {formula} from './vehicles.js'
const glow=paint(64,64,c=>{
 const ramp=c.createRadialGradient(32,32,0,32,32,32)
 ramp.addColorStop(0,'#fff');ramp.addColorStop(.24,'#ff3018bf');ramp.addColorStop(1,'#ff000000')
 c.fillStyle=ramp;c.fillRect(0,0,64,64)
})
// Each station describes [z, centre X, centre Y, half width, half height].
// Interpolate the sections before sweeping the surface around the chassis.
function loft(g,material,stations,detail=false,wrap=null){
 const curves=stations.map(([z,x,y,w,h])=>new T.Vector3(x,y,z))
 const spine=new T.CatmullRomCurve3(curves)
 const radii=new T.CatmullRomCurve3(stations.map(([z,x,y,w,h])=>new T.Vector3(w,h,z)))
 const squash=x=>Math.sign(x)*Math.abs(x)**.72
 for(const side of sides){
   const rows=steps((stations.length-1)*(detail?4:1),t=>{
     const {x,y,z}=spine.getPoint(t),size=radii.getPoint(t)
     return steps(detail?18:7,u=>{
       const a=(u-.5)*Math.PI
       return [x+side*size.x*squash(Math.cos(a)),y+size.y*squash(Math.sin(a)),z]
     })
   })
   if(side<0)rows.reverse()
   const skin=sheet(g,wrap?.(side)||material,rows)
   const uv=skin.geometry.attributes.uv
   const start=stations[0][0],span=stations.at(-1)[0]-start
   for(let i=0;i<rows.length;i++)for(let j=0;j<rows[0].length;j++){
     const u=(rows[i][j][2]-start)/span
     const v=j/(rows[0].length-1)
     if(material.name==='Nose graphics')uv.setXY(i*rows[0].length+j,.5-side*Math.min(.5,(1-v)*1.44),u)
     else uv.setXY(i*rows[0].length+j,side<0?u:1-u,v)
   }
 }
}
const markings=tirePrint()
function tire(root,s,z,detail){
 const rear=z>0,w=rear?.411:.323,t=group(root,(s<0?'Left':'Right')+(rear?' rear':' front'))
 t.position.set(s*(1.003-w/2),.37,z)
 const shape=[[0,-.5],[.241,-.5],[.293,-.516],[.334,-.501],[.361,-.449],[.369,-.389],[.37,-.31],[.37,.31],[.369,.389],[.361,.449],[.334,.501],[.293,.516],[.241,.5],[0,.5]]
 object(t,new T.LatheGeometry(shape.map(([a,b])=>new T.Vector2(a,b*w)),detail?64:28),rubber).rotation.z=Math.PI/2
 if(detail){
   const face=group(t,'Wheel face')
   face.rotation.y=s*Math.PI/2
   face.position.x=s*w*.5
   object(face,new T.RingGeometry(.247,.337,64),markings,0,0,w*.021)
   ring(face,metal,0,0,.001,.232,.006)
   ring(face,carbon,0,0,.003,.213,.013)
   rod(face,black,[0,0,-.004],[0,0,.001],.21)
   for(let i=0;i<10;i++){
     const a=i*Math.PI/5
     for(const offset of [-.05,.05]){
       const blade=box(face,carbon,.133*Math.cos(a+offset),.133*Math.sin(a+offset),.007,.164,.016,.013)
       blade.rotation.z=a+offset*2.8
     }
   }
   rod(face,metal,[0,0,0],[0,0,.021],.063)
   rod(face,s<0?red:yellow,[0,0,.021],[0,0,.028],.042)
   rod(face,black,[0,0,.028],[0,0,.031],.026)
   bake(face)
 }
 return t
}

// Thin cambered wing sections with a swept leading edge and tapered tips.
function foil(g,m,half,depth,y,z,rise,bend,sweep){
 const profile=[[0,0],[.04,.011],[.22,.015],[.58,.011],[1,.002],[.58,-.009],[.22,-.016],[.04,-.01],[0,0]]
 sheet(g,m,steps(26,t=>{
   const u=2*t-1
   return profile.map(([v,h])=>[u*half,y+h+v*rise+bend*u*u,z+v*depth+sweep*u*u])
 }))
}
function aero(g,body,accent,rb,detail,spec){
 for(let j=0;j<3;j++){
   foil(g,j===1?body:carbon,.965,.236-j*.022,.087+j*.062,-2.77+j*.156,.044+j*.017,rb?.041+j*.025:.029+j*.017,rb?.118:.072)
 }
 for(const s of sides){
   const panel=steps(13,t=>{
     const z=-2.688+t*.617
     const h=.166+.236*Math.sin(t*Math.PI*.56)
     return [[s*.969,.085,z],[s*.968,h-.018,z],[s*.956,h,z],[s*.92,h+.012,z]]
   })
   sheet(g,body,panel)
   if(detail){
     const number=sign(g,spec.number,'#ffffff','transparent',s*.975,.213,-2.31,.215,.148)
     number.rotation.y=s*Math.PI/2
   }
   sheet(g,accent,panel.map(row=>row.slice(-2)))
   line(g,carbon,[[s*.975,.09,-2.693],[s*.984,.077,-2.327],[s*1.012,.084,-2.07]],.015)
   for(let i=0;i<3;i++){
     const x=s*(.312+i*.235)
     line(g,carbon,[[x,.12,-2.66],[x,.204,-2.47],[x,.296,-2.319]],.008)
   }
   sheet(g,carbon,steps(16,t=>{
     const z=mix(-1.107,1.365,t),x=.706+.182*Math.sin(Math.PI*t)**.47
     return [[s*.16,.103,z],[s*x,.104,z],[s*(x+.024),.118,z],[s*(x+.033),.153,z]]
   }))
   line(g,accent,[[s*.79,.147,-.96],[s*.902,.16,-.215],[s*.897,.162,.56],[s*.788,.131,1.246]],.009)
   for(let i=0;i<4;i++){
     const x=s*(.31+i*.143)
     line(g,carbon,[[x,.114,-1.041],[x+.046*s,.209,-.75],[x+.104*s,.116,-.55]],.019)
   }
   for(const z of [-1.68,1.65]){
     for(const h of [.241,.503])for(const v of sides){
       const inner=[s*.183,h+.041*v,z+.475*v],outer=[s*.763,h-.034,z]
       rod(g,carbon,inner,outer,.021)
       if(detail)rod(g,carbon,[inner[0],inner[1],inner[2]+.042],[outer[0],outer[1],z+.029],.016)
     }
     rod(g,metal,[s*.188,.611,z+.12],[s*.762,.208,z],.016)
     rod(g,black,[s*.266,.365,z+.02],[s*.769,.36,z],.027)
     if(detail)round(g,carbon,s*.615,.349,z,.098,.214,.239,.042)
   }
   // Rear endplate blends into the upper flap and beam wing.
   sheet(g,body,steps(18,t=>{
     const z=1.935+.565*t,lip=.745+.314*t**.59
     return [[s*.51,.544+.082*t,z],[s*.553,lip-.09,z],[s*.55,lip-.03,z],[s*.53,lip,z],[s*.477,lip+.018,z]]
   }))
   line(g,carbon,[[s*.185,.399,1.973],[s*.176,.797,2.019],[s*.176,.881,2.212]],.025)
   if(detail){
     const tag=sign(g,rb?'FORD':'OKX','#ffffff','transparent',s*.555,.81,2.332,.267,.099)
     tag.rotation.y=s*Math.PI/2
   }
 }
 foil(g,carbon,.527,.244,.494,2.018,.12,.023,.024)
 foil(g,carbon,.53,.321,.756,1.959,.101,.017,.019)
 foil(g,body,.53,.209,.859,2.187,.151,.008,.018)
 foil(g,accent,.535,.1,1.014,2.395,.038,.002,.007)
 // Rear-facing flap carries the team lettering.
 round(g,rb?carbon:body,0,.957,2.434,1.055,.192,.061,.03)
 if(detail){
   sign(g,rb?'O R A C L E':'McLaren',rb?'#ffffff':'#10131a','transparent',-.088,.958,2.466,.734,.148)
   sign(g,spec.number,'#ffffff','transparent',.391,.958,2.467,.169,.143)
 }
 for(let i=-4;i<=4;i++){
   const x=i*.126
   sheet(g,carbon,[[[x,.07,1.55],[x,.14,1.55]],[[x,.066,2.349],[x,.278,2.349]]])
 }
 foil(g,black,.561,.73,.099,1.61,.145,0,0)
 round(g,carbon,0,.317,2.13,.209,.322,.383,.039)
 rod(g,metal,[0,.531,1.844],[0,.531,2.287],.073)
 rod(g,black,[0,.531,2.272],[0,.531,2.293],.061)
}

function bodywork(g,spec,body,detail){
 const rb=spec.id==='redbull'
 const nose=detail?nosePrint(spec):body
 loft(g,nose,[[-2.737,0,.164,.069,.056],[-2.686,0,.19,.106,.078],[-2.482,0,rb?.226:.258,rb?.106:.136,rb?.088:.109],
   [-2.169,0,rb?.313:.356,rb?.127:.159,.124],[-1.738,0,.434,.178,.159],[-1.302,0,.476,.204,.196],
   [-.996,0,.488,.254,.217],[-.735,0,.492,.326,.235]],detail)
 oval(g,rb?yellow:carbon,0,.164,-2.736,.069,.057,.032)
 loft(g,body,[[-.74,0,.492,.326,.235],[-.322,0,.456,.36,.249],[.48,0,.397,.359,.238],[1.36,0,.33,.255,.183],[2.052,0,.312,.144,.121]],detail)
 for(const s of sides){
   const lip=rb?-.552:-.467
   loft(g,detail?black:body,[[lip,.544*s,.572,.211,.087],[-.289,.563*s,.514,.295,.171],
     [.013,.57*s,rb?.518:.482,rb?.29:.32,rb?.157:.196],
     [.37,.565*s,rb?.478:.448,rb?.267:.302,rb?.151:.19],
     [.872,.501*s,rb?.355:.396,rb?.214:.266,.158],
     [1.23,.387*s,.292,.22,.134],[1.603,.267*s,.262,.156,.087],[1.882,.224*s,.249,.058,.033]],
     detail,detail?()=>livery(spec,false,s):null)
   // A rolled inlet shoulder and undercut that narrows into the floor.
   sheet(g,carbon,steps(22,t=>{
     const z=lip+.16+1.81*t,x=.768-.41*t*t+(rb?-.06:.025)*Math.sin(Math.PI*t)
     return [[s*(x-.07),.43-.21*t,z],[s*(x-.13),.28-.08*t,z],
       [s*(x-.08),.179,z],[s*(x+.039),.146,z]]
   }))
   // Recess the sidepod opening inside a continuous rolled carbon lip.
   const mouth=(u,inset,dz)=>{
     const a=u*2*Math.PI,side=Math.cos(a)
     const h=Math.sin(a)*(rb?.071:.082)*(1+.19*side)
     return [s*(.544+.211*inset*side),.569+h*inset+.012*side,lip+dz+.021*side**2]
   }
   sheet(g,carbon,steps(44,t=>[[1.03,.015],[1,-.013],[.93,-.025],[.86,-.019],[.77,.044]].map(([r,z])=>mouth(t,r,z))))
   sheet(g,black,steps(44,t=>[mouth(t,.78,.043),mouth(t,0,.066)]))
   line(g,rb?red:body,[[s*.321,.581,lip+.001],[s*.432,.649,lip-.013],[s*.677,.645,lip],[s*.778,.593,lip+.007]],.016)
   line(g,carbon,[[s*.35,.529,lip-.01],[s*.549,.487,lip-.043],[s*.754,.546,lip-.013]],.015)

 }
 loft(g,body,[[.255,0,.827,.216,.324],[.378,0,.831,.264,.395],[.51,0,.809,.29,.432],
   [.824,0,rb?.78:.736,rb?.238:.275,rb?.426:.387],[1.205,0,.653,rb?.218:.204,.347],[1.603,0,.534,.166,.259],[2.061,0,.448,.114,.103]],
   detail,detail?s=>livery(spec,true,s):null)
 oval(g,carbon,0,1.108,.33,.157,.126,.102)
 oval(g,black,0,1.114,.278,.131,.102,.069)
 rod(g,metal,[0,1.014,.219],[0,1.207,.219],.009)
 round(g,carbon,0,1.27,.463,.403,.063,.123,.029)
 round(g,rb?black:yellow,0,1.306,.463,.151,.026,.081,.012)
 if(detail){
   // Narrow dorsal fin carries a second, high contrast number on both sides.
   const fin=rb?body:carbon
   const profile=[[.595,1.182,1.231],[.941,1.039,1.214],[1.34,.855,1.168],[1.597,.764,.995],[1.758,.646,.714]]
   for(const side of sides){
     sheet(g,fin,profile.map(([z,b,t])=>[[side*.008,b,z],[side*.008,t,z]]))
     sign(g,spec.number,'#ffffff','transparent',side*.013,1.097,1.256,.194,.123).rotation.y=side*Math.PI/2
   }
   line(g,rb?red:body,profile.map(([z,b,t])=>[0,t,z]),.009)
 }
}

function cockpit(root,g,body,spec,detail){
 const rb=spec.id==='redbull',screens=[]
 const head=group(root,'Helmet and seat')
 oval(head,black,0,.713,-.05,.333,.115,.533)
 oval(head,rb?0xf4f6fa:yellow,0,.954,.048,.177,.199,.207)
 oval(head,rb?red:body,0,.994,.039,.181,.153,.213)
 oval(head,black,0,.972,-.013,.183,.103,.196)
 oval(head,finish('Visor',rb?0x774323:0x235c89,.097,.75),0,.977,-.046,.179,.073,.175)
 oval(head,rb?body:carbon,0,1.13,.04,.107,.033,.123)
 bake(head)
 const centre=group(root,'Halo post')
 rod(centre,carbon,[0,.701,-.699],[0,1.253,-.745],.022)
 for(const s of sides){
   const edge=[[s*.345,.728,.349],[s*.315,1.173,.145],[s*.314,1.251,-.058],[s*.25,1.261,-.551],[0,1.253,-.745]]
   line(g,carbon,edge,.034,26)
   if(detail)line(g,rb?red:body,edge.map(([x,y,z])=>[x,y+.03,z]),.008,26)
   const rim=new T.CatmullRomCurve3([[.259,.731,.413],[.318,.753,.062],[.32,.751,-.387],[.222,.731,-.638],[0,.714,-.717]].map(([x,y,z])=>new T.Vector3(s*x,y,z)))
   sheet(g,detail?woven:carbon,steps(36,t=>{
     const {x,y,z}=rim.getPoint(t),dir=rim.getTangent(t)
     return [[.05,-.135],[.048,-.009],[.036,.026],[.012,.041],[-.029,.038],[-.051,.017],[-.063,-.028],[-.065,-.215]]
       .map(([d,h])=>[x-s*d*dir.z,y+h,z+s*d*dir.x])
   }))
   rod(g,carbon,[s*.312,.654,-.444],[s*.53,.867,-.839],.018)
   rod(g,body,[s*.316,.718,-.524],[s*.557,.889,-.841],.014)
   round(g,rb?red:body,s*.545,.899,-.854,.25,.093,.107,.042)
   if(detail){
     round(g,black,s*.545,.9,-.803,.225,.077,.031,.014)
     const screen=object(root,new T.PlaneGeometry(.206,.061),metal,s*.545,.9,-.785)
     screens.push(screen)
     line(g,metal,[[s*.165,.724,-.792],[s*.152,.775,-.803],[s*.115,.782,-.82]],.004)
   }
 }
 // Preserve the halo arch. Fade the central obstruction out of the driver's sightline.
 return {hide:[head,centre],screens}
}
export function buildCar(spec=formula,detail=false){
 const root=new T.Group(),g=group(root,'Aero and chassis'),wheels=[]
 root.name=spec.name+' '+(spec.number||'')
 const rb=spec.id==='redbull'
 const body=racePaint(spec,spec.paint)
 const accent=rb?red:body
 groundShadow(root,spec)
 box(g,carbon,0,.115,.18,.615,.084,3.25)
 bodywork(g,spec,body,detail)
 aero(g,body,accent,rb,detail,spec)
 for(const s of sides)for(const z of [-1.68,1.65])wheels.push(tire(root,s,z,detail))
 const {hide,screens}=cockpit(root,g,body,spec,detail)
 const lamp=new T.MeshBasicMaterial({color:0x630514})
 const lamps=group(root,'Brake glow')
 for(const s of [-1,0,1]){
   const light=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
   light.position.set(s*.538,s?.826:.32,s?2.544:2.399)
   light.scale.set(s?.32:.64,.68,1);lamps.add(light)
   const n=detail?7:1
   for(let i=0;i<n;i++)box(g,lamp,s*.538,(s?.826:.32)+.029*(i-(n-1)/2),s?2.512:2.33,s?.025:.127,detail?.024:.19,.013)
 }
 lamps.visible=false
 bake(g)
 return {root,wheels,hide,screens,brake(on){lamps.visible=on;lamp.color.setHex(on?0xff1b06:0x630514)}}
}
// A short-travel wheel with an LCD and shift lights, visible from the seat.
export function cockpitWheel(spec=formula){
 const rb=spec.id==='redbull'
 const map=wheelMap(spec.id)
 const group=new T.Group()
 group.name='Formula steering wheel'
 const face=finish(spec.team+' wheel controls',0xffffff,.48,.14,{map,alphaTest:.53,emissive:0x777777,emissiveMap:map})
 // Curve the grips forward while keeping a flat seat for the LCD.
 sheet(group,face,steps(48,v=>steps(72,u=>{
   const x=(u-.5)*.421,y=(v-.5)*(rb?.268:.276)
   const grip=Math.exp(-(((Math.abs(x)-.18)/.025)**2))
   return [x,y,.02+.027*grip*(1-19*y*y)]
 })))
 round(group,woven,0,0,-.003,.212,.231,.043,.02)
 for(const s of sides){
   oval(group,black,s*.182,-.005,-.001,.023,.092,.031)
   round(group,metal,s*.121,.016,-.042,.105,.078,.012,.006).rotation.z=s*.18
 }
 bake(group)
 const tex=paint(512,256,()=>{})
 const c=tex.image.getContext('2d')
 object(group,new T.PlaneGeometry(rb?.151:.177,rb?.089:.099),new T.MeshBasicMaterial({map:tex}),rb?-.002:.003,rb?.056:.058,.022)
 group.position.set(0,.854,-.49)
 group.rotation.x=-.27
 let prev=''
 function update(gear,mph,revs,steer){
   group.rotation.z=-steer*.36
   const lights=Math.round(revs*14)
   const next=[gear,mph,lights].join()
   if(next===prev)return
   prev=next
   c.fillStyle=rb?'#061e5a':'#101421';c.fillRect(0,0,512,256)
   for(let i=0;i<14;i++){
     c.fillStyle=i>lights?'#242939':i<5?'#2cff88':i<10?'#ff2245':'#69d7ff'
     c.beginPath();c.arc(22+i*36,21,12,0,6.29);c.fill()
   }
   c.fillStyle=rb?'#ffd100':'#fa800a';c.fillRect(185,52,142,167)
   c.fillStyle='#111217';c.textAlign='center';c.font='bold 158px Arial';c.fillText(gear,256,192)
   c.fillStyle='#9badba';c.font='bold 29px Arial';c.fillText('MPH',88,107);c.fillText('CAR',418,107)
   c.fillStyle='#fefeff';c.font='bold 68px Arial';c.fillText(mph,88,179);c.fillText(spec.number,418,179)
   c.fillStyle=rb?'#ffd100':'#fa800a'
   c.font='bold 24px Arial';c.fillText(spec.name.toUpperCase(),256,248)
   tex.needsUpdate=true
 }
 update(1,0,0,0)
 return {group,eye:new T.Vector3(0,1.098,-.035),update}
}
