import * as T from 'three'
import {paint,object,box,oval,rod,sign,mat,bake} from './graphics.js'
const black=0x10131a,carbon=0x252833,edge=0x414650
const rubber=new T.MeshStandardMaterial({color:0x18191c,roughness:.84})
const glow=paint(64,64,c=>{
 const ramp=c.createRadialGradient(32,32,0,32,32,32)
 ramp.addColorStop(0,'#fff');ramp.addColorStop(.24,'#ff3018bf');ramp.addColorStop(1,'#ff000000')
 c.fillStyle=ramp;c.fillRect(0,0,64,64)
})
const shade=new T.MeshBasicMaterial({map:paint(128,256,(c,w,h)=>{
 c.fillStyle='black';c.filter='blur(6px)';c.fillRect(15,22,98,212)
}),transparent:true,opacity:.68,depthWrite:false})
// Cross sections run from the nose to the tail in local coordinates.
function shell(g,color,rings){
 const pos=[],index=[]
 rings.forEach(([z,x,y,w,h],i)=>{
   for(let j=0;j<16;j++){
     const a=j*Math.PI/8,f=v=>Math.sign(v)*Math.pow(Math.abs(v),.68)
     pos.push(x+w*f(Math.cos(a)),y+h*f(Math.sin(a)),z)
     const p=i*16+j,q=i*16+(j+1)%16
     if(i)index.push(p-16,q-16,p,p,q-16,q)
   }
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(index);geo.computeVertexNormals()
 return object(g,geo,mat(color))
}
function tire(g,x,z,rear,detail){
 const t=new T.Group(),s=Math.sign(x),w=rear?.46:.375
 t.position.set(x,.37,z);g.add(t)
 const shape=[[0,-.5],[.29,-.5],[.35,-.48],[.368,-.419],[.371,-.3],[.371,.3],[.368,.419],[.35,.48],[.29,.5],[0,.5]]
 const geo=new T.LatheGeometry(shape.map(([a,b])=>new T.Vector2(a,b*w)),detail?48:20)
 object(t,geo,rubber).rotation.z=Math.PI/2
 if(detail){
   object(t,new T.TorusGeometry(.309,.008,6,48),mat(0xffd92e),s*(w/2+.002),0,0).rotation.y=Math.PI/2
   rod(t,carbon,[0,0,0],[s*(w/2+.006),0,0],.233)
   rod(t,black,[0,0,0],[s*(w/2+.014),0,0],.17)
   rod(t,edge,[0,0,0],[s*(w/2+.02),0,0],.066)
   for(let i of [-1,1])object(t,new T.TorusGeometry(.363,.009,6,40),mat(black),i*w*.443,0,0).rotation.y=Math.PI/2
 }
 return t
}
export function buildCar(color,player=false){
 const root=new T.Group(),g=new T.Group(),wheels=[],hide=[]
 root.add(g)
 const halo=new T.Group()
 root.add(halo);hide.push(halo)
 const body=new T.MeshStandardMaterial({color,roughness:.32,metalness:.22})
 object(root,new T.PlaneGeometry(2.95,6.5),shade,0,.037,0).rotation.x=-Math.PI/2
 box(g,black,0,.125,.32,1.75,.09,2.55)
 shell(g,body,[[-2.74,0,.21,.086,.065],[-2.5,0,.29,.13,.09],[-1.72,0,.47,.17,.145],[-.84,0,.535,.304,.2],[-.45,0,.54,.36,.22],[.63,0,.48,.38,.26],[1.9,0,.36,.2,.19],[2.28,0,.33,.12,.11]])
 for(const s of [-1,1]){
   shell(g,body,[[-.52,.52*s,.5,.15,.108],[-.33,.56*s,.47,.32,.215],[.03,.58*s,.47,.336,.224],[.75,.48*s,.37,.32,.168],[1.42,.35*s,.31,.198,.105],[1.72,.25*s,.29,.1,.072]])
   oval(g,black,s*.579,.455,-.39,.25,.12,.106)
   oval(g,black,s*.59,.28,.29,.27,.134,.76)
   box(g,body,s*.886,.186,.28,.037,.045,2.51)
   for(const z of [-1.68,1.65]){
     const rear=z>0
     wheels.push(tire(root,s*.853,z,rear,player))
     for(const h of [.235,.49])for(const v of [-1,1])
       rod(g,black,[s*.17,h,z+.51*v],[s*.81,h-.04,z],.03)
     rod(g,carbon,[s*.18,.62,z+.12],[s*.72,.21,z],.028)
   }
   box(g,black,s*1.025,.218,-2.43,.04,.365,.58)
   box(g,body,s*1.03,.39,-2.43,.04,.045,.5)
   for(let i=0;i<4;i++){
     const f=box(g,i===2?body:black,s*.55,.105+.059*i,-2.73+i*.136,.935,.038,.19)
     f.rotation.x=-.22;f.rotation.z=s*.045
   }
   rod(g,black,[s*.32,.69,-.46],[s*.66,.82,-.55],.022)
   oval(g,body,s*.666,.84,-.55,.138,.055,.069)
   box(g,edge,s*.666,.837,-.477,.204,.069,.021)
   rod(halo,black,[s*.38,.7,.29],[s*.312,1.025,.01],.044)
   rod(halo,black,[s*.32,1.025,.01],[s*.28,1,-.418],.041)
   rod(halo,black,[s*.28,1,-.418],[0,.969,-.687],.041)
   box(g,carbon,s*.582,.811,2.225,.052,.58,.639)
   box(g,body,s*.582,1.103,2.225,.062,.046,.64)
   box(g,black,s*.193,.67,2.14,.043,.506,.176).rotation.x=.23
   for(let i=1;i<=4;i++)box(g,carbon,s*i*.139,.16,2.108,.028,.204,.47).rotation.x=-.1
 }
 box(g,black,0,.17,2,1.29,.08,.69)
 box(g,black,0,.31,2.2,.235,.34,.23)
 const red=new T.MeshBasicMaterial({color:0x4b0604})
 const lamps=new T.Group();root.add(lamps)
 for(const side of [-1,0,1]){
   const light=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
   light.position.set(side*.551,side?.826:.32,side?2.58:2.36)
   light.scale.set(side?.32:.64,.68,1);lamps.add(light)
 }
 lamps.visible=false
 box(g,red,0,.32,2.322,.125,.195,.018)
 for(const s of [-1,1])box(g,red,s*.551,.826,2.553,.026,.264,.01)
 rod(g,edge,[0,.53,1.81],[0,.53,2.32],.076)
 rod(g,black,[0,.53,2.28],[0,.53,2.329],.054)
 box(g,black,0,.82,2.11,1.15,.085,.422).rotation.x=-.19
 box(g,body,0,.994,2.299,1.16,.198,.361).rotation.x=-.12
 box(g,black,0,1.117,2.406,1.16,.044,.218)
 shell(g,body,[[.29,0,.851,.22,.31],[.49,0,.78,.286,.474],[.931,0,.66,.23,.454],[1.58,0,.491,.18,.239],[2.05,0,.44,.126,.135]])
 oval(g,black,0,1.09,.332,.146,.116,.068)
 box(g,black,0,1.292,.47,.414,.066,.113)
 box(g,0xfcea47,0,1.332,.47,.139,.02,.075)
 oval(halo,black,0,.742,-.039,.34,.113,.536)
 const head=new T.Group();root.add(head);hide.push(head)
 oval(head,body,0,.935,.045,.177,.195,.199)
 oval(head,black,0,.962,-.023,.183,.097,.157)
 oval(head,0x4785a8,0,.965,-.058,.177,.073,.137)
 rod(halo,black,[0,.68,-.624],[0,.973,-.686],.027)
 if(player){
   sign(g,'McLaren','#0b0b0c','transparent',0,1.004,2.503,1.01,.194)
   const nose=sign(g,'81','#101115','transparent',0,.633,-1.87,.28,.27)
   nose.rotation.x=-1.84
   const number=sign(g,'81','#101115','transparent',0,1.026,1.145,.305,.31)
   number.rotation.x=-1.02
   for(const side of [-1,1]){
     for(let j=0;j<6;j++){
       const vent=box(g,carbon,side*.587,.696-j*.008,.05+j*.061,.23,.014,.029)
       vent.rotation.y=side*.26
     }
   }
 }
 bake(g);bake(halo)
 return {root,wheels,hide,brake(on){lamps.visible=on;red.color.setHex(on?0xff1b06:0x4b0604)}}
}

// A short-travel wheel with an LCD and shift lights, visible from the seat.
export function cockpitWheel(){
 const group=new T.Group()
 box(group,black,0,0,0,.365,.164,.044)
 for(const s of [-1,1]){
   oval(group,black,s*.185,-.013,0,.039,.112,.045)
   box(group,carbon,s*.147,.004,.022,.067,.155,.026)
   for(let i=0;i<3;i++){
     const color=(s===1?[0x29e1d0,0xd50c14,0xffec18]:[0x2469ed,0xff8200,0x64dd53])[i]
     const y=.057-.049*i
     rod(group,black,[s*.15,y,.034],[s*.15,y,.042],.019)
     object(group,new T.TorusGeometry(.015,.002,6,24),mat(0x858993),s*.15,y,.042)
     oval(group,color,s*.15,y,.043,.013,.013,.006)
     sign(group,(s===1?['N','P','R']:['D','+','−'])[i],'#fff','transparent',s*.15,y,.05,.016,.014)
   }
 }
 for(const x of [-.086,0,.086]){
   rod(group,edge,[x,-.078,.021],[x,-.078,.033],.022)
   rod(group,black,[x,-.078,.033],[x,-.078,.046],.017)
   box(group,0xff8b12,x,-.069,.047,.004,.012,.003)
 }
 box(group,edge,0,.002,.022,.235,.122,.005)
 bake(group)
 const tex=paint(512,256,()=>{})
 const c=tex.image.getContext('2d')
 object(group,new T.PlaneGeometry(.228,.115),new T.MeshBasicMaterial({map:tex}),0,.002,.026)
 group.position.set(0,.854,-.49)
 group.rotation.x=-.27
 let prev=''
 function update(gear,mph,revs,steer){
   group.rotation.z=-steer*.36
   const lights=Math.round(revs*14)
   const next=[gear,mph,lights].join()
   if(next===prev)return
   prev=next
   c.fillStyle='#101421';c.fillRect(0,0,512,256)
   for(let i=0;i<14;i++){
     c.fillStyle=i>lights?'#242939':i<5?'#2cff88':i<10?'#ff2245':'#69d7ff'
     c.beginPath();c.arc(22+i*36,21,12,0,6.29);c.fill()
   }
   c.fillStyle='#fa800a';c.fillRect(185,52,142,167)
   c.fillStyle='#111217';c.textAlign='center';c.font='bold 158px Arial';c.fillText(gear,256,192)
   c.fillStyle='#9badba';c.font='bold 29px Arial';c.fillText('MPH',88,107);c.fillText('CAR',418,107)
   c.fillStyle='#fefeff';c.font='bold 68px Arial';c.fillText(mph,88,179);c.fillText('81',418,179)
   tex.needsUpdate=true
 }
 return {group,eye:new T.Vector3(0,1.098,-.035),update}
}
