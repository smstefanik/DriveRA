import * as T from 'three'
import {random,paint} from './graphics.js'
import {groundAt,margin,pitApron,pitDistance,isGravel} from './terrain.js'
import {length,sample,roadEdge} from './course.js'
import {visuals} from './visuals.js'

// Place grass tufts only on grassy verges, leaving the pit lane and traps clear.
function meadow(){
 const rng=random(487),plants=[]
 for(let s=0;s<length;s+=1.8){
   const side=rng()>.5?1:-1
   if(isGravel(s,side)||side>0&&pitApron(pitDistance(s)))continue
   const r=roadEdge(s)+1.15,w=margin(s,side)-r-.5
   if(w<.1)continue
   const {p}=sample(s,side*(r+rng()*w))
   plants.push(p)
 }
 return plants
}
function blades(){
 return paint(256,128,(ctx,w,h)=>{
   const rng=random(541)
   for(let j=0;j<235;j++){
     const x=w*rng(),y=h*(.15+.8*rng()),lean=40*rng()-20
     ctx.fillStyle=['#77914c','#a6b65a','#506c31','#b0ac63'][j%4]
     ctx.beginPath();ctx.moveTo(x-2,h);ctx.quadraticCurveTo(x,y+19,x+lean,y)
     ctx.lineTo(x+2,h);ctx.fill()
     if(j%31===0){ctx.fillStyle=j%2?'#f9e9bb':'#efbc33';ctx.beginPath();ctx.arc(x+lean,y,3,0,7);ctx.fill()}
   }
 })
}
export function woodland(scene,trees,maps){
 const grass=meadow(),clock={value:0}
 const temp=new T.Object3D(),last=new T.Vector3(Infinity,0,0)
 const pools=[]
 function pool(geo,material,count){
   const batch=new T.InstancedMesh(geo,material,count)
   batch.userData.canopy=material.isMeshBasicMaterial
   batch.setColorAt(0,new T.Color())
   batch.frustumCulled=false
   batch.count=0;scene.add(batch);pools.push(batch)
   return (x,y,z,w,h,d,angle,color)=>{
     if(batch.count>=count)return
     temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.y=angle;temp.updateMatrix()
     batch.setMatrixAt(batch.count,temp.matrix)
     batch.setColorAt(batch.count++,color)
   }
 }
 function foliage(map,count,leaves=false){
   const Material=leaves?T.MeshBasicMaterial:T.MeshLambertMaterial
   const mat=new Material({map,side:T.DoubleSide,alphaTest:.41})
   mat.customProgramCacheKey=()=>leaves?'canopy':'meadow'
   mat.onBeforeCompile=shader=>{
     shader.uniforms.time=clock
     if(leaves){
       shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
         #include <map_fragment>
         if(vMapUv.y<.24)discard;
         #ifdef USE_COLOR
         diffuseColor.r+=max(0.,vColor.r-vColor.g)*diffuseColor.g*.83;
         #endif
       `)
     }
     shader.vertexShader='uniform float time;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
       #include <begin_vertex>
       transformed.x += .026 * uv.y * sin(time*1.6 + instanceMatrix[3].x + uv.x*2.);
     `)
   }
   return pool(new T.PlaneGeometry(1,1,3,3),mat,count)
 }
 const trunks=pool(new T.CylinderGeometry(.16,.29,1,7),new T.MeshLambertMaterial(),600)
 const crowns=maps.map(map=>foliage(map,1800,true))
 const tufts=foliage(blades(),4500)
 const bark=new T.Color(0x594635),green=new T.Color(0xffffff)
 let setting=''
 return (camera,dt)=>{
   clock.value+=dt
   const key=visuals.quality+'-'+visuals.season
   if(last.distanceToSquared(camera)<144&&key===setting)return
   last.copy(camera);setting=key
   for(const batch of pools)batch.count=0
   if(!visuals.quality)return
   const range=[0,65,103,143][visuals.quality]
   for(const {x,z,h,tint} of trees){
     if((x-camera.x)**2+(z-camera.z)**2>range**2)continue
     const y=groundAt(x,z)-.55,index=Math.floor(h*13)%maps.length
     const tone=new T.Color(visuals.season?[0xe98b42,0xfbc332,0xb84428,0x668357][index]:0xffffff).multiplyScalar(tint)
     trunks(x,y+h*.22,z,h*.069,h*.46,h*.069,h,bark)
     for(let j=0;j<3;j++){
       const a=h+j*Math.PI/3
       crowns[index](x+Math.sin(a)*.058*h,y+h*.48,z+Math.cos(a)*.058*h,h*.76,h*.97,1,a,tone)
     }
     if(index===0)crowns[1](x+2,groundAt(x+2,z)+.49,z,5,2.8,1,h,green)
   }
   for(const p of grass){
     if(p.distanceToSquared(camera)>range**2)continue
     for(let i=0;i<5;i++){
       tufts(p.x+.62*Math.sin(i*5),p.y+.045,p.z+.62*Math.cos(i*5),.96,.19+.083*Math.sin(p.z+i),1,p.z+i,green)
     }
   }
   for(const batch of pools){
     batch.instanceMatrix.needsUpdate=true
     if(batch.instanceColor)batch.instanceColor.needsUpdate=true
   }
 }
}
