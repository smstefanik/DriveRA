import {portals} from './free-drive.js'
import {cinemaPeople} from './cinema-people.js'
import * as T from 'three'
import {box,object,oval,paint,random,sign,bake} from './graphics.js'

const dark=0x231925,red=0x9b1b32,brass=0xeab260
const light=new T.MeshBasicMaterial({color:0xffe3a4})

export function cinemaDoors(scene){
 const updates=portals.map(portal=>doorway(scene,portal))
 return session=>updates.forEach((update,i)=>update(session.doors[i]))
}

function doorway(scene,{x,z,nx,nz,panels}){
 const frame=new T.Group()
 frame.position.set(x,0,z)
 frame.rotation.y=Math.atan2(nx,nz)
 scene.add(frame)
 const doors=new T.Group(),glass=new T.Group(),rand=random(42)
 frame.add(doors,glass)
 const pane=new T.MeshStandardMaterial({color:0x284450,transparent:true,opacity:.76,roughness:.19})
 for(let i=0;i<panels;i++){
   const x=(i-(panels-1)/2)*1.32
   box(doors,pane,x,1.88,0,1.29,3.5,.065)
   for(const side of [-1,1]){
     box(doors,0xe9ddd0,x+side*.63,1.89,0,.06,3.6,.16)
     box(doors,0xe9ddd0,x,1.89+side*1.7,0,1.32,.21,.16)
   }
   box(doors,brass,x,1.41,0,1.3,.076,.19)
 }
 bake(doors)
 const triangle=new T.BufferGeometry()
 triangle.setAttribute('position',new T.Float32BufferAttribute([-.6,-.5,0,.6,-.35,0,.2,.7,0],3))
 const shards=new T.InstancedMesh(triangle,new T.MeshBasicMaterial({side:T.DoubleSide,color:0xd3f4ff,transparent:true,opacity:.78}),panels*38)
 glass.add(shards)
 const pieces=Array.from({length:shards.count},()=>({
   x:(rand()-.5)*panels*1.32,y:.3+rand()*3.25,vx:(rand()-.5)*panels*1.32,vy:rand()*4,
   vz:1+rand()*8,spin:rand()*18,size:.05+rand()*.34
 }))
 const pose=new T.Object3D()
 return ({age:t,direction})=>{
   doors.visible=t===null
   glass.visible=t!==null&&t<1.65
   if(!glass.visible)return
   pieces.forEach(({x,y,vx,vy,vz,spin,size},i)=>{
     pose.position.set(x+t*vx,y+vy*t-6*t*t,direction*t*vz)
     pose.rotation.set(t*spin,i+t*7,t*13)
     pose.scale.setScalar(pose.position.y<.15?0:size)
     pose.updateMatrix()
     shards.setMatrixAt(i,pose.matrix)
   })
   shards.instanceMatrix.needsUpdate=true
   shards.computeBoundingSphere()
 }
}

function concessions(g){
 box(g,dark,0,2.72,-23.8,17,5.4,.35)
 box(g,red,0,.59,-20.61,16,.93,1.2)
 box(g,dark,0,1.11,-20.6,16.2,.16,1.4)
 for(const y of [.3,.97])box(g,brass,0,y,-19.99,16,.066,.06)
 for(let i=-7;i<=7;i++)box(g,brass,i,.63,-19.98,.028,.64,.04)
 box(g,red,0,4.64,-21.65,17,1.18,4)
 for(const y of [4.09,5.18])box(g,light,0,y,-19.62,17,.07,.07)
 sign(g,'C O N C E S S I O N S','#fff3d2','#97172c',0,4.62,-19.61,9.7,.91)
 for(const side of [-1,1]){
   for(let i=0;i<6;i++)oval(g,light,side*(5.35+i*.5),4.62,-19.59,.085,.085,.085)
   box(g,0x57172a,side*10.75,2.7,-23.94,4.5,5.22,.12)
   for(const y of [.39,3.52,4.95])box(g,brass,side*10.75,y,-23.84,4.5,.09,.1)
   sign(g,side<0?'←  THEATERS  1 – 8':'THEATERS  9 – 14  →','#ffda87','#351e28',side*12.3,2.74,-23.78,5.65,.78)
 }
 const menu=['POPCORN','CANDY','COMBOS','DRINKS','PIZZA']
 menu.forEach((name,i)=>{
   const x=(i-2)*3.12
   const map=paint(512,288,(c,w,h)=>{
     c.fillStyle=['#ad2733','#0a5c68','#b64718','#186483','#a32136'][i]
     c.fillRect(0,0,w,h)
     c.fillStyle='#fff1c6';c.font='900 64px Arial';c.fillText(name,26,76)
     c.font='bold 34px Arial'
     const lines=[['Classic','Caramel','Kettle'],['Chocolate','Gummies','Licorice'],['Matinee','Double feature','Family'],['Soda','Lemonade','Iced tea'],['Cheese','Pepperoni','Deluxe']][i]
     lines.forEach((label,j)=>{
       c.fillText(label,28,143+j*54)
       c.fillText('$'+([5,3,9,3,6][i]+j)+'.00',382,143+j*54)
     })
   })
   object(g,new T.PlaneGeometry(2.98,1.68),new T.MeshBasicMaterial({map}),x,3.04,-22.6)
 })
 const rand=random(8)
 for(const side of [-1,1]){
   const x=side*6.65
   box(g,red,x,2.87,-20.61,1.9,.37,1)
   sign(g,'POPCORN','#ffe393','#aa1725',x,2.88,-20.09,1.72,.3)
   for(const j of [-1,1])box(g,brass,x+j*.85,2.12,-20.17,.065,1.35,.065)
   box(g,0xffbd42,x,1.47,-20.55,1.62,.58,.78)
   for(let i=0;i<65;i++)oval(g,i%3?0xffdc76:0xfff0b5,x+rand()*1.48-.74,1.74+rand()*.25,-20.8+rand()*.52,.11,.11,.11)
   for(const j of [2,4.5]){
     box(g,dark,j*side,1.31,-20.6,.18,.3,.22)
     box(g,dark,j*side,1.55,-20.6,.67,.4,.12)
     box(g,0x297384,j*side,1.55,-20.52,.57,.3,.05)
   }
 }
}

export function lobby(g,posters){
 // The continuous floor matches the height of the front sidewalk.
 const carpet=paint(256,256,(c,w,h)=>{
   c.fillStyle='#361d32';c.fillRect(0,0,w,h)
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){
     c.save();c.translate(32+64*i,32+64*j);c.rotate(Math.PI/4)
     c.strokeStyle=(i+j)%2?'#793742':'#592b47';c.lineWidth=4;c.strokeRect(-20,-20,40,40)
     c.fillStyle='#c07e50';c.fillRect(-3,-3,6,6);c.restore()
   }
 })
 carpet.wrapS=carpet.wrapT=T.RepeatWrapping
 const floor=new T.MeshBasicMaterial({map:carpet})
 function room(x,z,w,d){
   const plane=new T.PlaneGeometry(w,d),uv=plane.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/3,uv.getY(i)*d/3)
   object(g,plane,floor,x,.131,z).rotation.x=-Math.PI/2
   box(g,dark,x,5.38,z,w,.2,d)
 }
 room(-13.25,-17,118.5,14)
 room(0,-7.25,26,5.5)
 room(0,-2,5.28,5)
 for(let x=-70;x<=44;x+=4){
   for(const z of [-12,-17,-22])box(g,light,x,5.24,z,1.65,.09,.42)
 }
 for(const z of [-1,-4,-7])box(g,light,0,3.65,z,3,.05,.15)
 for(const side of [-1,1]){
   const end=side<0?-72.5:46
   const w=Math.abs(end)-13,x=side*(13+w/2)
   for(const z of [-10,-24]){
     const face=z===-10?-1:1
     box(g,0x57172a,x,2.7,z+face*.04,w,5.22,.08)
     for(const y of [.39,3.52,4.95])box(g,brass,x,y,z+face*.11,w,.09,.09)
     box(g,light,x,4.81,z+face*.11,w,.045,.1)
   }
   box(g,dark,end-side*.2,4.57,-17,.42,1.8,14)
   for(const z of [-10.2,-23.8])box(g,dark,end-side*.2,1.85,z,.42,3.7,.4)
   sign(g,'EXIT','#fff','#0a704c',end-side*.46,4.58,-17,3.3,1).rotation.y=-side*Math.PI/2
   for(let i=0;i<(side<0?8:6);i++){
     const u=side*(18+Math.floor(i/2)*(side<0?15:11))
     const face=i%2?-1:1,z=face>0?-24:-10
     box(g,dark,u,1.79,z+face*.17,3.8,3.32,.18)
     for(const j of [-1,1]){
       box(g,0x862239,u+j*.83,1.68,z+face*.28,1.6,3.04,.09)
       box(g,brass,u+j*.83,1.48,z+face*.37,1.43,.095,.12)
       box(g,light,u+j*2.35,2.34,z+face*.21,.17,1.4,.18)
     }
     const number=(side<0?1:9)+i
     const posterX=u+side*3.65
     box(g,brass,posterX,1.91,z+face*.13,1.6,2.32,.16)
     const poster=object(g,new T.PlaneGeometry(1.46,2.19),new T.MeshBasicMaterial({map:posters[number-1]}),posterX,1.91,z+face*.23)
     poster.rotation.y=face>0?0:Math.PI
     sign(g,'THEATER  '+number,'#ffe3a4','#251621',u,4.15,z+face*.24,4.3,.96).rotation.y=face>0?0:Math.PI
   }
 }
 concessions(g)
 cinemaPeople(g)
}
