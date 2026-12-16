import {turnSevenFans} from './turn-seven.js'
import * as T from 'three'
import {boxAt,pitMph} from './pit.js'
import {groundAt,margin,pitWall} from './terrain.js'
import {sample,length} from './course.js'
import {box,bake,sign,random,rod} from './graphics.js'

// World-space building centres, footprint, height and optional roof colour.
export const buildings=[
 [521,-34,86,13,6],[558,-370,32,23,8],
 [524,-331,20,12,5,0x315b43],[22,-81,34,21,7],
 [-45,-74,21,14,4,0x8d4531],[-218,-165,32,49,7],
 [-278,-48,37,14,5],[367,-415,27,16,6,0x496e47],
 [722,-181,27,14,5],[714,-272,28,19,6],
 ...Array.from({length:8},(_,i)=>[-99-i*11,48,8,11,4,0x875742])
]

export function facilities(scene,station,moraineCamp){
 const rand=random(12321),steel=0x616672,concrete=0xb8b6ae,glass=0x294052,white=0xf0efed,black=0x23262a
 const colors=[0xf5f4e8,0x304a7b,0xc73621,0xf39718,0x393741,0x427574,0xe8e7e1]
 const pick=()=>colors[Math.floor(rand()*colors.length)]
 // Reuse a single cuboid and vary transform and colour for the crowd,
 // vehicles, paddock awnings, and open aluminium benches.
 const fans=[]
 const batches=new Map(),temp=new T.Object3D()
 function block(x,y,z,w,h,l,color,angle=0){
   const id=Math.floor(x/190)+':'+Math.floor(z/190)
   if(!batches.has(id))batches.set(id,[])
   temp.position.set(x,y,z);temp.rotation.y=angle;temp.scale.set(w,h,l);temp.updateMatrix()
   batches.get(id).push([temp.matrix.clone(),color])
 }
 function along(s,x,dy,w,h,l,col){
   const {p,right}=sample(s,x)
   block(p.x,p.y+dy,p.z,w,h,l,col,Math.atan2(-right.z,right.x))
 }
 function bridge(s,label,bg,fg,width=27,truck=false){
   const g=station(s)
   for(const side of [-1,1]){
     const x=side*width*.5
     box(g,concrete,x,3,0,2.2,7,8)
     box(g,concrete,x+side*3.6,2.68,0,6,7,7.4)
     box(g,0x668139,x+side*8,2.4,0,11,6,10).rotation.z=-side*.4
   }
   box(g,steel,0,6.66,0,width+7,2.55,8)
   box(g,white,0,8,0,width+7,.18,8.4)
   for(let x=-width*.45;x<width*.48;x+=2.4){
     box(g,steel,x,5.22,0,.16,.45,7.94)
     box(g,black,x,5.01,0,.39,.07,7.94)
   }
   for(const side of [-1,1]){
     sign(g,label,fg,bg,0,6.67,side*4.03,width+6.98,2.58).rotation.y=side===1?0:Math.PI
     box(g,steel,0,8.9,3.6*side,width+7,.11,.1)
     for(let x=-width/2;x<width/2;x+=3)box(g,steel,x,8.5,3.6*side,.1,.9,.1)
   }
   if(truck){
     box(g,0xf8ba24,-1,10.74,0,16,3.52,2.65)
     sign(g,'SARGENTO','#fff0a8','#291710',-1,10.7,1.36,10,2.5)
     box(g,0xeab327,8.6,10,0,3.12,3,2.65)
     box(g,glass,9.14,10.64,0,2.11,1.16,2.72)
     for(const x of [-7.9,-6.6,5.6,6.8,9.52])rod(g,black,[x,8.68,-1.3],[x,8.68,1.3],.65)
   }
   bake(g)
 }
 bridge(1530,'WE’RE REAL CHEESE PEOPLE','#251c13','#ffda52',30,true)
 bridge(2594,'C O R V E T T E','#19202a','#ffffff',26)
 bridge(3432,'ROAD  AMERICA    /    CAROUSEL','#1d4634','#ffffff',27)
 bridge(4145,'M I S S I O N','#af2220','#fff3dc',30)
 const front=station(length-292)
 for(const x of [-12,pitWall+.22,24])box(front,concrete,x,3,0,x===pitWall+.22?.42:1.8,7,6)
 box(front,steel,6,6.82,0,39,2.47,6)
 box(front,white,6,8.12,0,40,.17,6.1)
 for(const side of [-1,1]){
   sign(front,'ROAD AMERICA','#191b20','#ffffff',-2.3,6.82,3.02*side,20,2.48).rotation.y=side===1?0:Math.PI
   sign(front,'RA   /   ELKHART LAKE','#fff','#151619',16,6.82,3.02*side,16.5,2.48).rotation.y=side===1?0:Math.PI
 }
 bake(front)
 // Glass timing tower on driver's left, with the cantilevered starter box.
 const tower=station(-28)
 box(tower,concrete,-23,5,0,13,11,59)
 for(let j=0;j<3;j++){
   box(tower,glass,-22,4.5+3.7*j,0,15,2.7,61)
   box(tower,0xe1ded8,-22,6+3.7*j,0,16,.73,62)
   for(let k=-29;k<31;k+=4)box(tower,steel,-14.44,4.5+3.7*j,k,.25,2.7,.16)
 }
 for(let z=-28;z<=28;z+=4){
   box(tower,steel,-16.4,1.54,z,.24,3.08,.27)
   box(tower,glass,-16.48,1.69,z+1.9,.16,1.91,3.64)
   box(tower,steel,-14.34,14.89,z,.08,1.41,.08)
 }
 for(const h of [14.77,15.54])box(tower,steel,-14.34,h,0,.08,.086,56)
 for(let z=-24;z<=24;z+=12)box(tower,steel,-23,14.59,z,4,.89,5.8)
 box(tower,0xb3b5b3,-22,14,0,17,.53,63)
 sign(tower,'ROAD AMERICA','#fafafa','#26262b',-22,9.2,31.14,14,2.4)
 bake(tower)
 const starter=station(0)
 for(let z of [-1.5,1.5]){
   box(starter,black,-13,4,z,.56,8,.52)
   rod(starter,steel,[-13,2.3,z],[-6.5,6.25,z],.2)
 }
 box(starter,white,-9.4,6.6,0,10,1.53,4)
 sign(starter,'ROAD AMERICA','#222','#eee',-9.4,6.6,2.02,10,1.53)
 box(starter,steel,-9.4,8.26,0,10,.08,4.1)
 for(let i=0;i<=6;i++)box(starter,steel,-14+i*1.54,7.8,1.99,.082,1,.092)
 bake(starter)
 for(let d=-202;d<=265;d+=12){
   const color=d===boxAt?0xff7000:pick()
   if(d!==boxAt)for(let i=0;i<3;i++){
     const pos=d-2+i*1.8
     const x=19.35+rand()*.3
     for(const side of [-1,1]){
       along(pos+side*.13,x,.43,.21,.78,.18,color)
       along(pos+side*.13,x-.062,.09,.33,.18,.205,black)
       along(pos+side*.31,x-.04,1.2,.19,.48,.14,color)
       along(pos+side*.31,x-.16,.99,.26,.16,.14,black)
     }
     along(pos,x,1.13,.33,.69,.49,color)
     along(pos,x,1.31,.346,.066,.505,white)
     along(pos,x,1.656,.31,.35,.307,black)
     along(pos,x-.155,1.666,.037,.108,.28,glass)
   }
   if(d===boxAt){
     const bay=station(d)
     const board=sign(bay,'81   /   PIASTRI','#151515','#ff7800',19.14,3.02,0,7.6,.53)
     board.rotation.y=-Math.PI/2
     scene.userData.pitBoard=board.material.map
     for(const side of [-1,1])box(bay,0xff7600,16,.032,side*3.17,5.7,.025,.14)
   }
   along(d,19.42,.015,2.18,.015,8.47,0x48494e)
   along(d,23,1.38,4.2,2.82,9.7,black)
   along(d,22,2.98,5.6,.32,10.46,color)
   along(d,22.4,1.86,3.55,1.32,8.86,glass)
   along(d,20.51,2.59,.08,.34,9.1,color)
   along(d+4,20.5,2.16,.1,4.42,.1,steel)
   along(d+4,19.84,4.22,1.58,.61,.18,color)
   for(const side of [-1,1]){
     const tire=station(d+4*side)
     for(let j=0;j<3;j++){
       rod(tire,black,[18.71,j*.295,0],[18.71,j*.295+.28,0],.37)
       rod(tire,steel,[18.71,j*.295+.28,0],[18.71,j*.295+.29,0],.208)
     }
     bake(tire)
   }
 }
 for(let d of [-397,346]){
   const g=station(d)
   box(g,0xf78911,pitWall+.22,.59,0,.74,1.18,2.5)
   box(g,steel,20.8,1.9,0,.22,3.8,.22)
   sign(g,d<0?'PIT IN    '+pitMph:'PIT OUT','#fff','#00653b',20.8,3.24,.2,4.4,1.38)
   bake(g)
 }
 const entry=station(-541)
 box(entry,steel,10.7,1,0,.16,2,.16)
 sign(entry,'PIT  ↗','#fff','#167040',10.7,1.97,.15,3.75,1.42)
 bake(entry)
 for(let d=-175;d<220;d+=24){
   along(d,28,5.38,.16,11,.16,steel)
   along(d,28,11,.94,.51,1.05,white)
 }
 function building(x,z,w,l,h,roof=steel){
   const y=groundAt(x,z)
   block(x,y+h/2-1,z,w,h+2,l,concrete)
   block(x,y+h-.99,z,w+.12,1.2,l+.16,glass)
   block(x,y+h,z,w+1,.58,l+1,roof)
   for(let i=0;i<w-5;i+=9){
     const bay=x-w/2+i+4
     block(bay,y+1.47,z+l*.5,5.8,3.2,.22,steel)
     for(let j=1;j<7;j++)block(bay,y+j*.43,z+l*.5+.12,5.8,.025,.05,black)
     block(bay,y+3.23,z+l*.5+.16,6.1,.12,.61,roof)
   }
   for(let i=-w/2;i<w/2;i+=3.5)block(x+i,y+h-.99,z+l*.5,.14,1.23,.3,steel)
   block(x+w*.22,y+h+.61,z,2.6,.78,2.2,steel)
 }
 for(const args of buildings)building(...args)
 function tent(x,z,color){
   const y=groundAt(x,z)
   for(const a of [-2.4,2.4])for(const b of [-2.4,2.4])block(x+a,y+1.02,z+b,.09,3.35,.09,steel)
   for(let i=0;i<5;i++)block(x,y+2.65+i*.23,z,5.45-i,.24,5.45-i,color)
   block(x,y+.46,z,1.6,.18,3,steel)
 }
 for(const [s,side,off,n] of [[70,-1,34,8],[660,1,44,7],[1150,-1,65,6],[2354,1,83,3],[2440,1,49,7],[3320,1,61,6],[5770,-1,64,7]]){
   for(let i=0;i<n;i++){
     const p=sample(s+10*i,side*(off+rand()*3)).p
     tent(p.x,p.z,rand()>.42?white:pick())
   }
 }
 // A spread of fans on the inside lawn at Turn 5 and along the hillside.
 for(const [start,side,back] of [[2405,-1,7],[2410,1,31],[604,1,7],[220,-1,17]]){
   for(let i=0;i<160;i++){
     const s=start+rand()*95
     const {p}=sample(s,side*(margin(s,side)+back+rand()*15))
     const y=groundAt(p.x,p.z)
     const shirt=pick()
     for(const k of [-1,1])block(p.x+.123*k,y+.355,p.z,.17,.71,.24,0x414959)
     block(p.x,y+1.054,p.z,.526,.742,.331,shirt)
     const cheering=i%4===0
     block(p.x-.305,y+1.04,p.z,.105,.6,.157,shirt)
     if(cheering)fans.push([p.x+.29,y+1.36,p.z,shirt])
     else block(p.x+.305,y+1.04,p.z,.105,.6,.157,shirt)
     block(p.x,y+1.55,p.z,.265,.29,.27,0xc49775)
     block(p.x,y+1.708,p.z,.29,.094,.32,shirt)
   }
 }
 for(const [x0,z0,n] of [[-290,-34,78],[-176,-118,58],[-236,-167,26],[166,-71,19],[479,-73,20],[-291,72,44],[154,78,37]]){
   for(let i=0;i<n;i++){
     if(rand()<.33)continue
     const x=x0+3.57*i,z=z0+rand(),y=groundAt(x,z)
     const color=pick()
     block(x,y+.5,z,1.94,1.04,4.62,color)
     block(x,y+1.21,z,1.81,.53,2.64,glass)
     block(x,y+1.52,z,1.8,.1,2.45,color)
     for(const side of [-1,1]){
       block(x+side*.64,y+.71,z+2.32,.43,.19,.08,0xac2217)
       for(const end of [-1,1])block(x+side*.91,y+.34,z+end*1.43,.19,.63,.67,black)
     }
   }
 }
 function rv(x,z,color=white){
   const y=groundAt(x,z)
   block(x,y+1.32,z,3.25,3,9,color)
   block(x,y+1.94,z,3.33,.86,8.79,glass)
   block(x,y+2.98,z,2,.45,2.2,0xb9bcb8)
   block(x+2.86,y+2.35,z,2.9,.18,6.35,pick())
   for(const side of [-1,1]){
     block(x+4.17,y+1.12,z+side*3,.08,2.4,.08,steel)
     block(x+side*1.65,y+1.13,z,.06,.23,8.82,steel)
     for(const end of [-1,1])block(x+side*1.57,y+.42,z+end*2.85,.29,.91,.96,black)
   }
 }
 for(let x=-288;x<186;x+=10)for(const z of [-110,-87,-54]){
   if(x> -66&&x<49||x< -249&&z===-54||rand()<.22)continue
   rv(x,z,rand()<.6?white:pick())
 }
 const wave=turnSevenFans(scene)
 let animateCamp
 for(const [s,side,off,num] of [[100,-1,40,13],[610,1,62,10],[1220,-1,56,9],[1420,-1,36,12],[1860,-1,31,13],[2970,1,63,8],[3330,1,78,7],[5870,-1,75,5]]){
   for(let j=0;j<num;j++){
     const p=sample(s+j*13,side*off).p
     if(s===1860&&j===num-1){
       pick() // Preserve the random sequence for the remaining awnings and fans.
       animateCamp=moraineCamp(scene,p)
     }else rv(p.x,p.z)
   }
 }
 // Bleachers are low, uncovered sections set back from the barriers.
 function benches(s,side,count,rows,back=8,stone=false){
   for(let j=0;j<count;j++){
     const d=s+(j-(count-1)/2)*23
     const off=margin(d,side)+back
     const frame=sample(d,side*off),yaw=Math.atan2(-frame.right.z,frame.right.x)
     const base=groundAt(frame.p.x,frame.p.z)
     for(let i=0;i<rows;i++){
       const p=frame.p.clone().addScaledVector(frame.right,side*i*.91)
       const y=Math.max(base+i*.54,groundAt(p.x,p.z)+i*.25)+.55
       block(p.x,y-.12,p.z,.94,.27,21.4,stone?0xb7a998:0xc3c6c6,yaw)
       for(let k=-10;k<=10;k+=2.5){
         block(p.x+k*frame.dir.x,y/2+base/2-1,p.z+k*frame.dir.z,.2,y-base+2,.16,steel,yaw)
       }
       for(let k=-10;k<10;k+=.65)if(rand()<.73){
         const x=p.x+frame.dir.x*k,z=p.z+frame.dir.z*k
         block(x,y+.34,z,.38,.69,.43,pick(),yaw)
         block(x,y+.794,z,.24,.24,.23,rand()<.6?0xbf8969:0x865c46,yaw)
       }
     }
   }
 }
 benches(103,-1,5,7,5);benches(229,-1,4,6,6)
 benches(641,-1,2,8,9);benches(726,1,2,5,7)
 benches(1112,-1,2,6);benches(2279,1,3,10,6);benches(2360,1,3,11,9)
 benches(2490,1,4,6,14,true);benches(2884,-1,2,6,7)
 benches(3520,1,2,5,5);benches(5127,1,2,7,7,true);benches(5250,1,2,7,6,true)
 for(const [s,side] of [[675,-1],[1170,-1],[2352,1],[2488,1],[2930,1],[5184,-1]]){
   const p=sample(s,side*(margin(s,side)+15)).p
   const g=new T.Group();g.position.set(p.x,groundAt(p.x,p.z),p.z);scene.add(g)
   const focus=sample(s-62).p
   g.rotation.y=Math.atan2(focus.x-p.x,focus.z-p.z)
   box(g,steel,0,3,0,.73,14,.73)
   box(g,black,0,9.9,0,10,6,.5)
   sign(g,'RA','#fff','#263846',0,9.9,.26,9.5,5.52)
   bake(g)
 }
 // Pivot a subset of the spectators' arms at shoulder level.
 const arms=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),fans.length)
 arms.frustumCulled=false
 scene.add(arms)
 fans.forEach((fan,i)=>arms.setColorAt(i,new T.Color(fan[3])))
 scene.userData.cheer=time=>{
   animateCamp(time)
   wave(time)
   fans.forEach(([x,y,z],i)=>{
     const angle=.44*Math.sin(4*time+i*17)+.36
     temp.rotation.set(0,0,-angle)
     temp.position.set(x+.285*Math.sin(angle),y+.285*Math.cos(angle),z)
     temp.scale.set(.112,.57,.14);temp.updateMatrix()
     arms.setMatrixAt(i,temp.matrix)
   })
   arms.instanceMatrix.needsUpdate=true
 }
 for(const items of batches.values()){
   const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),items.length)
   items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))})
   scene.add(mesh)
 }
}
