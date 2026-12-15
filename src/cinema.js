import {lobby,cinemaDoors} from './lobby.js'
import {moviePoster} from './posters.js'
import * as T from 'three'
import {bake,box,object,oval,paint,random,rod,sign} from './graphics.js'
import {nightSky,lightLot,haloFactory} from './cinema-night.js'
import {forest} from './world.js'
import {perimeter,islands,posts,parked,shell} from './free-drive.js'
import {streetCar} from './street.js'
import {roadRival} from './vehicles.js'

const sand=0xdac6aa,stone=0xb29880,cream=0xffecd1,iron=0x302f32,gold=0xe99539
const warm=new T.MeshBasicMaterial({color:0xffedbf})
const cool=new T.MeshBasicMaterial({color:0xe1f3ff})
function facade(g,posters){
 const block=(x,z,w,d,h,color)=>box(g,color,x,h/2,z,w,h,d)
 for(const [x,z,w,d] of shell)block(x,z,w,d,5.5,Math.abs(x)<5?sand:stone)
 // Roof steps sit above the continuous drive-through corridor.
 box(g,stone,-11,5.925,-28,114,.85,48)
 box(g,stone,-11,7.275,-38,114,1.85,28)
 for(const side of [-1,1]){
   for(let i=0;i<5;i++){
     if(i===1)continue
     const x=side>0?46.05:-72.55,z=-6-i*10
     box(g,sand,x,side>0?3.15:5,z,.24,side>0?6.3:10,1.05)
     if(i===0)continue
     box(g,iron,x+side*.16,1.28,z-3,.15,2.55,2.35)
     box(g,cream,x+side*.34,2.73,z-3,.53,.14,2.66)
   }
 }
 for(let i=0;i<8;i++){
   const x=40-i*13
   box(g,sand,x,4,-52.12,.73,8,.34)
   box(g,iron,x-3,1.36,-52.08,2.5,2.72,.18)
   box(g,cream,x-3,2.86,-52.29,2.8,.18,.62)
 }
 box(g,0xae8d73,-61,8.75,-27,23,6.5,54)
 box(g,sand,-41,6.8,-27,14,2.6,44)
 for(let i=0;i<4;i++)box(g,sand,0,4+i*.48,-3.96,29,.14,.1)
 box(g,sand,0,7.65,-2,10,7.9,5)
 box(g,cream,0,11.62,-2,10.2,.22,5.2)
 for(const side of [-1,1]){
   const x=side*24
   block(x,-3,20,4,8.1,sand)
   box(g,cream,x,8.1,-3,20.2,.22,4.1)
   for(let j=-1;j<=1;j++){
     const u=x+j*6.4
     box(g,0x906f59,u,4,-.94,5.45,6.3,.17)
     box(g,sand,u,4,-.83,4.77,5.6,.14)
     box(g,0xc87b42,u+2.98,4,-.89,.52,6.35,.24)
     box(g,warm,u+2.98,4,-.7,.2,1.2,.22)
   }
   sign(g,side<0?'Take Five':'ZAFFIRO’S','#302f32','#ead4ac',x,5.3,.12,4,1.3)
   if(side<0)sign(g,'SuperScreen DLX','#341c21','#d7bfa4',x,7.63,-.64,7,.84)
   box(g,0x90382c,x,.53,-.24,13,1,.7)
   for(let i=0;i<7;i++){
     const u=x+(i-3)*1.77
     box(g,cream,u,2.2,-.28,1.72,2.5,.54)
     box(g,iron,u,2.2,.01,1.43,2.09,.07)
     const map=posters[(side<0?0:7)+i]
     object(g,new T.PlaneGeometry(1.32,1.98),new T.MeshBasicMaterial({map}),u,2.2,.06)
     rod(g,iron,[u,3.6,-.9],[u,3.8,.21],.045)
     oval(g,iron,u,3.77,.21,.18,.09,.18)
   }
   for(let i=0;i<3;i++)box(g,stone,side*4,7+i*1.4,.56,2,.28,.16)
   for(let i=0;i<6;i++)oval(g,i%2?0x647937:0x43582b,side*(6+i*1.32),.62,-.9,.95,.48+i%3*.23,1)
   rod(g,stone,[side*4,0,1.6],[side*4,.85,1.6],.56)
   oval(g,0x607038,side*4,.98,1.6,.66,.4,.66)
   box(g,warm,side*3.65,2.55,.63,.3,1.2,.22)
 }
 // Recessed lobby glazing and horizontal mullions.
 for(const side of [-1,1]){
   for(let j=0;j<5;j++){
     const x=side*(6+j*1.56)
     box(g,0x2e3d40,x,1.69,-3.89,1.49,3.31,.12)
     box(g,stone,x,1.44,-3.79,1.51,.065,.1)
   }
 }
 box(g,cream,0,5.28,1.54,13.6,1.72,4.35)
 box(g,new T.MeshBasicMaterial({color:0xe37b20}),0,5.28,3.75,13.4,1.49,.12)
 for(const [word,y,z,w,h] of [['MARCUS',10.21,.61,5.6,1.32],['SOUTH',8.78,.61,5.6,1.65],['SHORE',7.4,.61,5.6,1.65],['CINEMA',5.28,3.84,5.7,1.47]]){
   const map=paint(768,192,(c,W,H)=>{
     c.textAlign='center';c.font='900 167px Arial';c.shadowColor='#8c150f';c.shadowBlur=10;c.shadowOffsetY=6
     c.fillStyle=word==='CINEMA'?'#fff9e9':'#ff3927';c.fillText(word,W/2,150,W-24)
   })
   object(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),0,y,z)
 }
}

function movablePosts(scene,halo,redraw){
 const dark=new T.MeshStandardMaterial({color:0x444551})
 const models=posts.map(({kind,x,z,radius,height})=>{
   const pivot=new T.Group(),bulbs=[],glows=[]
   const base=kind==='lot'?0:.12
   scene.add(pivot)
   pivot.position.set(x,base,z)
   rod(pivot,iron,[0,0,0],[0,height-base,0],kind==='sign'?radius:.09)
   if(kind==='sign'){
     const plate=sign(pivot,'♿','white','#153675',0,2.6,.09,.48,.68)
     plate.material.side=T.DoubleSide
   }else if(kind==='globe'){
     rod(pivot,iron,[0,0,0],[0,.82,0],radius)
     bulbs.push(oval(pivot,warm,0,6.01,0,.35,.49,.35))
     oval(pivot,iron,0,6.5,0,.1,.12,.1)
     glows.push(halo(x,6.13,z+.36,5,0xffbf72))
   }else{
     rod(pivot,stone,[0,0,0],[0,.92,0],radius)
     box(pivot,iron,0,11,0,2.7,.1,.1)
     for(const side of [-1,1]){
       box(pivot,iron,side*1.18,11,0,.75,.27,.52)
       bulbs.push(box(pivot,cool,side*1.18,10.84,0,.72,.07,.5))
       glows.push(halo(x+side*1.18,10.78,z,5,0xbbdbff))
     }
   }
   return {pivot,bulbs,glows,base,down:false}
 })
 return ({fallen})=>{
   let changed=false
   models.forEach((model,i)=>{
     const {pivot,bulbs,glows,base,down}=model
     const state=fallen[i],{kind,radius}=posts[i]
     if(!down&&!state)return
     if(down!==!!state){
       model.down=!!state
       if(bulbs.length){
         for(const bulb of bulbs)bulb.material=state?dark:kind==='lot'?cool:warm
         for(const glow of glows)glow.visible=!state
         changed=true
       }
     }
     const tilt=state?.tilt??0,angle=state?.angle??0
     // Rotate around a horizontal axis perpendicular to the strike.
     pivot.quaternion.setFromAxisAngle(new T.Vector3(Math.cos(angle),0,-Math.sin(angle)),tilt)
     if(kind==='lot'){
       // Twist the wide lamp head so both fixtures land on the pavement.
       const twist=Math.atan2(Math.sin(2*angle),Math.cos(2*angle))/2
       pivot.rotateY(twist*tilt/(Math.PI/2))
     }
     pivot.position.y=base+Math.sin(tilt)*(kind==='globe'?.35:radius)
   })
   if(changed)redraw(fallen)
 }
}

export function cinema(scene){
 const sky=nightSky(scene),halo=haloFactory(scene),g=new T.Group(),rand=random(712)
 scene.add(g)
 box(g,0x778846,0,-.3,0,1800,.45,1800)
 const map=paint(512,512,(c,w,h)=>{
   c.fillStyle='#898681';c.fillRect(0,0,w,h)
   for(let i=0;i<62000;i++){
     c.fillStyle=i%2?'#241f2530':'#fff6e42a'
     c.fillRect(rand()*w,rand()*h,2,2)
   }
   for(let i=0;i<13;i++){
     let x=rand()*w,y=rand()*h
     c.strokeStyle='#39333088';c.lineWidth=1+rand()*2;c.beginPath();c.moveTo(x,y)
     for(let j=0;j<22;j++)c.lineTo(x+=rand()*15-6,y+=rand()*12-2)
     c.stroke()
   }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(1/18,1/18)
 const shape=new T.Shape(perimeter.map(([x,z])=>new T.Vector2(x,-z)))
 object(g,new T.ShapeGeometry(shape),new T.MeshLambertMaterial({map})).rotation.x=-Math.PI/2
 const white=0xeee8da
 // The sidewalk and canopy cast soft contact shadows across the forecourt.
 const shade=new T.MeshBasicMaterial({map:paint(256,128,c=>{
   c.filter='blur(7px)';c.fillStyle='#241e1acc';c.fillRect(9,9,238,110)
 }),transparent:true,depthWrite:false})
 function shadow(x,y,z,w,d){
   object(g,new T.PlaneGeometry(w,d),shade,x,y,z).rotation.x=-Math.PI/2
 }
 shadow(.85,.137,1.68,15,4.4)
 for(const side of [-1,1]){
   shadow(side*24,.122,.95,16,2.65)
   shadow(side*5.6,.136,5,1.02,.87)
   shadow(side*10,.122,0,9,3)
 }
 for(let i=0;i<perimeter.length;i++){
   const [x,z]=perimeter[i],[a,b]=perimeter[(i+1)%perimeter.length]
   box(g,stone,(x+a)/2,.06,(z+b)/2,Math.hypot(a-x,b-z),.18,.26).rotation.y=Math.atan2(z-b,a-x)
 }
 for(const [x,z,w,d] of islands){
   box(g,stone,x,.055,z,w,.18,d)
   box(g,0x82924d,x,.15,z,w-.45,.04,d-.45)
 }
 for(const side of [-1,1]){
   box(g,sand,side*21,.052,1.68,26,.13,5)
   box(g,gold,side*21,.09,4.22,26,.17,.14)
   for(let i=0;i<=6;i++)box(g,gold,side*(8+i*4),.006,7.5,.13,.012,6.3)
   for(let i=0;i<12;i++)box(g,gold,side*(8.83+i*.015),.008,4.8+i*.48,1.8,.012,.094).rotation.y=side*.6
 }
 box(g,sand,0,.06,3,16,.14,6)
 box(g,gold,0,.07,6,16,.16,.17)
 // Front lot rows follow the diagonal edge along the interstate.
 for(let i=0;i<5;i++){
   const z=34+i*18
   for(let x=-65.5;x<=26;x+=3){
     if(z+6>80-x*.56||Math.abs(x)<5)continue
     box(g,white,x,.004,z,.098,.008,11).rotation.y=-.31
   }
 }
 for(const [start,end,z] of [[-215,-86,-40],[-215,-86,-22],[-215,-86,-4],[-215,-86,14],[-121,-86,76],[-121,-86,94],[-121,-86,112]]){
   for(let x=start;x<=end;x+=3)box(g,white,x,.004,z,.093,.008,11)
   box(g,white,(start+end)/2,.005,z,end-start,.01,.1)
 }
 for(const [x,z,i,color] of parked){
   const {root}=streetCar({...roadRival(i),color},false)
   root.position.set(x,0,z);root.rotation.y=(i%2?Math.PI:0)+(z>20?-.31:0);scene.add(root)
 }
 const posters=Array.from({length:14},(_,i)=>moviePoster(i))
 facade(g,posters)
 const interior=new T.Group()
 scene.add(interior)
 lobby(interior,posters)
 bake(interior)
 scene.userData.updateDoors=cinemaDoors(scene)
 const trees=[]
 function tree(x,z){trees.push({x,z,h:6+rand()*11,tint:.035+rand()*.035})}
 for(let i=0;i<180;i++){
   tree(rand()*340-252,-73-rand()*11)
   tree(24-i*.55,78+i*.31+rand()*14)
   tree(129+rand()*25,rand()*360-180)
 }
 for(let i=0;i<35;i++)tree(71+rand()*5,rand()*102-62)
 for(let i=0;i<8;i++)tree(-110-i*14,35)
 forest(scene,trees,()=>0)
 for(const x of [96,116]){
   box(g,0x838283,x,-.05,0,17,.12,850)
   for(let i=-200;i<200;i+=11)box(g,white,x,.02,i,.15,.02,4)
 }
 for(let i=0;i<4;i++)box(g,stone,-170-i*38,4,101,32,8,43)
 box(g,stone,-256,5,0,36,10,135)
 bake(g)
 scene.userData.updatePosts=movablePosts(scene,halo,lightLot(g))
 return sky
}
