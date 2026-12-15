import {ends} from '../road/ends.js'
import {length as trackLength,mapPoint} from '../course.js'
import {sculpt} from '../road/contours.js'
import * as T from 'three'
import {groundShadow,paint,box,oval,bake} from '../graphics.js'
import {sides,steps,mix,finish,group,sheet,line,round,glass,black,seal,chrome,reflector} from './parts.js'
import {wheel} from './wheels.js'
import {cabin} from './cabin.js'

const front=-1.19,back=1.73,edge=2.13,arch=.373
const clamp=t=>Math.min(1,Math.max(0,t))
const belt=z=>.917+.029*z-.1*clamp((front-z)/.94)**1.7
const width=z=>.905+.011*Math.exp(-((Math.abs(z)-1.4)**2)/.15)-.057*clamp((Math.abs(z)-1.65)/.48)**2
const sill=z=>Math.abs(Math.abs(z)-1.4)<=arch+.00001?.333+Math.sqrt(Math.max(0,arch**2-(Math.abs(z)-1.4)**2)):.158
const bow=u=>.046*(1-u*u)+.015*Math.sin(Math.PI*u)**2
const windshieldBase=z=>width(z)-.067
// Cross-sections travel from the rocker into a sharp crease under the handles.
// Wheel returns share their outer edge with the side skin.
function flanks(g,body,spec,detail){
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
   if(s<0)rows.reverse()
   sheet(g,seal,rows.map(row=>row.slice(0,2)))
   sheet(g,body,rows.map(row=>row.slice(1,7)))
   sheet(g,body,rows.map(row=>row.slice(6)))
   sheet(g,seal,zs.map(z=>[[s*(width(z)-.205),.15,z],[s*(width(z)-.205),sill(z),z]]))
   for(const z of [-1.4,1.4]){
     sheet(g,body,steps(40,t=>[[0,.023],[.004,.001],[.019,-.003],[.032,.005]].map(([offset,dx])=>{
       const p=z+(arch+offset)*Math.cos(Math.PI*(s>0?1-t:t))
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
   sheet(g,body,deck.slice().reverse().map(z=>steps(32,t=>{
     const u=t*2-1
     return [u*windshieldBase(z),belt(z)+bow(u),z]
   })))
   for(const s of sides)line(g,seal,deck.map(z=>{
     const u=s*(e<0?mix(.65,.885,(z+edge)/(front+edge)):.71)
     return [windshieldBase(z)*u,belt(z)+bow(u)+.001,z]
   }),.0032)
 }
 box(g,seal,0,.157,0,1.4,.035,4.31)
 return ends(g,spec,body,{edge,detail,bow,section:z=>side(z,1),plate:roadAmericaPlate()})
}

// The header, glass and C-pillars meet at the same sampled roof curve.
function canopy(g,windows,body){
 const roof=t=>[.699+.016*Math.sin(Math.PI*t),1.389+.068*Math.sin(Math.PI*t)-.029*t,mix(-.351,.824,t)]
 const side=(s,rear,t)=>{
   const z=rear?back:front,[x,y,end]=roof(+rear)
   const arc=Math.sin(Math.PI*t)
   return [s*(mix(windshieldBase(z),x,t)+.027*arc),mix(belt(z),y,t)+.057*arc,mix(z,end,t)+(rear?.055:-.039)*arc]
 }
 const across=(p,u)=>[u*p[0],p[1]+bow(u),p[2]]
 sheet(g,body,steps(24,t=>steps(32,i=>across(roof(1-t),i*2-1))))
 for(const rear of [false,true]){
   const point=(u,t)=>{
     const p=across(side(1,rear,t),u)
     p[2]+=(rear?1:-1)*.072*(1-u*u)*Math.sin(Math.PI*t)
     return p
   }
   sheet(windows,glass,steps(16,t=>steps(32,i=>point(i*2-1,mix(.057,.956,rear?t:1-t)))))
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
       return [mix(x,xr,u)+s*.016*Math.sin(u*Math.PI)*t,mix(y,yr,u)+.068*Math.sin(u*Math.PI)*t,p]
     }
     const start=z+.07+.044*t**6+.048*(1-t)**12
     const end=zr-.32+.089*t-.09*t**6-.064*(1-t)**9
     const b=.156-.078*t
     return [at(z),at(start),at(b-.063),at(b+.063),at(end-.237*(1-t)-.029),at(end-.237*(1-t)),at(end),at(zr)]
   })
   for(let i=0;i<7;i++){
     const m=i===0||i===6?body:i===2||i===4?black:glass
     sheet(g,m,(s>0?rows.slice().reverse():rows).map(row=>row.slice(i,i+2)))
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

export function passat(spec,detail=true){
 const root=new T.Group()
 root.name='2013 Passat SE'
 const g=group(root,'Bodywork'),windows=group(root,'Glass')
 const body=finish('Black pearl',spec.color,.255,.69,{clearcoat:1,clearcoatRoughness:.107})
 const stop=finish('Stop lamps',0xad0010,.17,.23,{emissive:0x570105,clearcoat:1})
 groundShadow(root,spec)
 const endPanels=flanks(g,body,spec,detail);canopy(g,windows,body)
 const wheels=sides.flatMap(s=>sides.map(z=>wheel(root,s,z*spec.base/2)))
 for(const child of g.children)if(child.isGroup)bake(child)
 bake(g)
 sculpt(spec,g,windows)
 const dash=cabin(root,spec,detail,stop)
 return {root,wheels,hide:[windows],dash,plate:endPanels.plate,brake(on,reversing){endPanels.brake(on,reversing);stop.emissive.setHex(on?0xff1010:0x570105)}}
}
