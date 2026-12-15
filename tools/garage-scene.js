import {atlasReady} from '../src/atlas/materials.js'
import * as T from 'three'
import {buildCar} from '../src/car.js'
import {mechanic} from '../src/crew.js'
import {box,sign,rod,paint,object} from '../src/graphics.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {vehicles} from '../src/vehicles.js'
import {streetCar} from '../src/street.js'
import {prepareSkins} from '../src/road/skins.js'
async function renderGarage(){
const spec=vehicles.find(v=>v.id===window.choice)
await (spec.id==='atlas'?atlasReady():prepareSkins(spec))
const road=!!spec.year,rb=spec.id==='redbull'
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(road?1600:2400,road?900:1350)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=1.07
document.body.append(renderer.domElement)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,16/9,.06,60)
scene.environment=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment()).texture
scene.environmentIntensity=.49
scene.background=new T.Color(0x242933)
camera.position.set(-5.8,2.3,-5.85)
camera.lookAt(0,.83,-.2)
camera.setViewOffset(2400,1350,-416,-60,2400,1350)
const car=road?streetCar(spec):buildCar(spec,true)
scene.add(car.root)
const paper=0xe8edf3,black=0x090c12,gray=0x272c37,orange=rb?0x154cfa:0xff6200
const led=new T.MeshBasicMaterial({color:0xf6ffff,toneMapped:false})
const stripe=new T.MeshBasicMaterial({color:orange,toneMapped:false})
const add=(...a)=>box(scene,...a)
const label=(word,color,bg,x,y,z,w,h,yaw=0)=>{
 const m=sign(scene,word,color,bg,x,y,z,w,h)
 m.rotation.y=yaw;m.material.toneMapped=false
}
add(new T.MeshStandardMaterial({color:0x565d66,roughness:.41,metalness:.25}),0,-.05,0,24,.1,24)
for(let i=-10;i<=10;i++){
 add(0x353b44,i,.001,0,.006,.002,20)
 add(0x353b44,0,.001,i,20,.002,.006)
}
for(const side of [-1,1]){
 add(orange,side*1.41,.005,0,.04,.005,6.8)
 add(orange,side*.98,.005,-3.4,.9,.005,.04)
}
add(black,0,2,5,20,5,.35)
add(gray,4.9,2,0,.25,5,14)
add(black,0,4,0,20,.22,16)
for(let i=-6;i<=6;i++){
 add(gray,i*1.14,1.9,4.73,1.124,3.8,.14)
 add(black,i*1.14,.6,4.51,1.10,1.18,.44)
 for(let j=0;j<5;j++)add(0x525867,i*1.14,.26+.19*j,4.27,.97,.024,.04)
 add(0x11131b,4.7,1.9,i*1.14,.12,3.78,1.125)
}
for(const y of [1.33,3.28]){
 add(stripe,0,y,4.62,18,.075,.05)
 add(stripe,4.58,y,0,.05,.075,12)
}
label(road?String(spec.year):spec.number,rb?'#ffdf00':'#ff7200','#12151c',4.58,2.29,1.52,2.15,1.54,-Math.PI/2)
label(road?spec.name.split(' ')[0]:spec.team,'#ffffff','#101218',road?.18:1.1,2.56,4.61,3.25,.73,Math.PI)
label(road?spec.name.split(' ').slice(1).join(' ').toUpperCase():spec.driver.split(' ')[1].toUpperCase().split('').join(' '),rb?'#ffdf00':'#ff7200','#101218',road?.18:1.1,1.95,4.61,spec.id==='crown'?2.3:3.25,.41,Math.PI)
for(let i=-4;i<5;i++){
 add(gray,i*1.26,3.77,0,.43,.15,12)
 add(led,i*1.26,3.683,0,.26,.03,11.9)
}
for(const x of [-2,2]){
 add(black,x,2.95,.2,.12,.12,6)
 add(led,x,2.88,.2,.099,.02,5.97)
 for(const z of [-2.7,3.1])rod(scene,gray,[x,2.95,z],[x,4,z],.016)
}
const display=paint(512,256,c=>{
 c.fillStyle='#071325';c.fillRect(0,0,512,256)
 for(let i=0;i<6;i++){
   c.fillStyle=['#4fdaf3','#ff8c0a','#5cb984'][i%3]
   for(let j=0;j<14;j++)c.fillRect(15+j*36,14+40*i,12+(i*j)%22,6)
   for(let j=0;j<480;j++)c.fillRect(15+j,30+40*i+8*Math.sin(j*.04+i)+6*Math.sin(j*.09),2,2)
 }
})
for(const x of (road?[-2.51,2.55]:[-2.51,3.49])){
 add(black,x,2.23,4.42,1.55,1.03,.14)
 object(scene,new T.PlaneGeometry(1.44,.92),new T.MeshBasicMaterial({map:display}),x,2.23,4.34).rotation.y=Math.PI
}
let stackY=0
for(let i=0;i<3;i++){
 const tire=car.wheels[1].clone()
 tire.rotation.z=-Math.PI/2
 tire.position.set(3.42,0,-1.93)
 const bounds=new T.Box3().setFromObject(tire,true)
 tire.position.y=stackY-bounds.min.y
 stackY+=bounds.max.y-bounds.min.y
 scene.add(tire)
}
for(const [x,z,angle,pose] of [[-1.77,2.37,2.42,0],[-2.58,1.62,2,1],[1.61,-1.5,-.96,1],[1.72,.16,-1.83,0],[1.83,2.59,-2.66,0],[-2.65,-1.23,1.14,0]]){
 if(x<0&&z<0)continue
 const {g,body}=mechanic(false,pose,orange)
 g.position.set(x,0,z);g.rotation.y=angle;scene.add(g)
 body.rotation.x=.08
 if(!pose){
   box(body,black,0,.22,.306,.4,.28,.032).rotation.x=.35
   object(body,new T.PlaneGeometry(.36,.235),new T.MeshBasicMaterial({map:display}),0,.22,.283).rotation.set(-.35,Math.PI,0)
 }
}
scene.traverse(m=>{if(m.isMesh&&!m.material.transparent){m.castShadow=true;m.receiveShadow=true}})
for(const [x,z,power,c] of [[-2,-3,52,0xe5f3ff],[2,1,48,0xffeedc],[-1,3,30,0xb3dfff]]){
 const l=new T.PointLight(c,power,11);l.position.set(x,2.72,z);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0002;l.shadow.normalBias=.011;scene.add(l)
}
renderer.render(scene,camera)
}
window.garageRender=renderGarage()
