import * as T from 'three'
import {visuals} from './visuals.js'
import {random} from './graphics.js'

export function shadowCaster(m){
 if(m.userData.canopy){m.castShadow=true;return}
 if(!m.isMesh||m.material.transparent||m.material.isShaderMaterial||m.material.isMeshBasicMaterial)return
 m.receiveShadow=true
 // The large terrain and road sections only need to receive shadows.
 m.castShadow=m.isInstancedMesh||m.userData.barrier||!m.material.vertexColors&&m.geometry.attributes.position.count<45000
}

function rainfall(scene){
 const rng=random(922),lines=[]
 for(let i=0;i<3500;i++){
   const x=rng()*40-20,y=rng()*20-10,z=rng()*40-20
   lines.push(x,y,z,x+.042,y-.39,z+.012)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(lines,3))
 const drops=new T.LineSegments(geo,new T.LineBasicMaterial({color:0xbdd4dd,transparent:true,opacity:.33,depthWrite:false}))
 drops.visible=false;scene.add(drops)
 return drops
}

export function daylightEffects(renderer,scene,sky){
 const {sun,fill,asphalt,trees,woodland}=scene.userData
 scene.traverse(shadowCaster)
 const rain=rainfall(scene),target=new T.Vector3()
 const direction=new T.Vector3(-100,85,-60).normalize()
 const uniforms=sky.material.uniforms
 let state='',elapsed=0
 sun.shadow.normalBias=.032
 sun.shadow.bias=-.00022
 return (camera,dt,flying)=>{
   const {weather:wet,quality:q,season}=visuals
   elapsed+=dt
   const shadows=q>=2&&!flying&&!wet
   sun.castShadow=renderer.shadowMap.enabled=shadows
   const key=[q,wet,season].join()
   if(key!==state){
     state=key
     const size=q===3?3072:1536
     if(sun.shadow.mapSize.x!==size){
       sun.shadow.dispose();sun.shadow.map=null
       sun.shadow.mapSize.set(size,size)
     }
     const r=q===3?48:32
     Object.assign(sun.shadow.camera,{left:-r,right:r,bottom:-r,top:r,near:1,far:180})
     sun.shadow.camera.updateProjectionMatrix()
     sun.intensity=wet?.48:2.72
     fill.intensity=wet?2.03:1.5
     uniforms.rain.value=wet
     uniforms.volume.value=q===3?1:0
     scene.fog.color.setHex(wet?0xabb9c5:0xd9e5e9)
     asphalt.roughness=wet?.21:.84
     asphalt.color.setHex(wet?0x939ca4:0xffffff)
     asphalt.envMapIntensity=wet?1.12:.16
     for(let i=0;i<trees.length;i++){
       trees[i].color.setHex(season?[0xff9844,0xffcc40,0xe26628,0xffffff][i]:0xffffff)
       trees[i].userData.fall.value=season&&i!==3?1:0
     }
   }
   scene.fog.density=flying?.00041:wet?.0048:.00195
   uniforms.clock.value=elapsed
   scene.userData.cheer(elapsed)
   woodland(camera.position,dt)
   camera.getWorldDirection(target).multiplyScalar(12).add(camera.position)
   sun.target.position.copy(target)
   sun.position.copy(target).addScaledVector(direction,90)
   renderer.shadowMap.needsUpdate=false
   rain.visible=!!wet&&!flying
   rain.position.copy(camera.position);rain.position.y-=elapsed*19%5
 }
}

// Render one cubemap face at a time between full refreshes. Keep the same
// filtered texture bound across cars and use the previous six faces until ready.
export function reflections(renderer,scene,free){
 const target=new T.WebGLCubeRenderTarget(128,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const capture=new T.CubeCamera(.2,5800,target)
 const filter=new T.PMREMGenerator(renderer)
 const origin=new T.Vector3()
 let probe,face=0,last=0,condition=''
 return root=>{
   const key=free?'night':visuals.weather+'-'+visuals.season
   const full=!probe||condition!==key
   const now=performance.now()
   const interval=visuals.quality===3?33:86
   if(full||!free&&visuals.quality>=2&&now-last>interval&&(face||origin.distanceToSquared(root.position)>225)){
     root.visible=false
     if(full||!face){
       origin.copy(root.position)
       capture.position.copy(origin);capture.position.y+=1.43
       capture.updateMatrixWorld()
     }
     if(full){
       condition=key
       capture.update(renderer,scene)
       face=0
     }else{
       renderer.setRenderTarget(target,face)
       renderer.render(scene,capture.children[face])
       renderer.setRenderTarget(null)
       face=(face+1)%6
     }
     root.visible=true
     last=now
     if(!face)probe=filter.fromCubemap(target.texture,probe)
   }
   if(root.userData.lit)return
   if(!free){
     scene.userData.asphalt.envMap=probe.texture
     scene.userData.asphalt.needsUpdate=true
   }
   root.traverse(m=>{
     if(!m.material?.isMeshPhysicalMaterial)return
     m.material.envMap=probe.texture
     m.material.envMapIntensity=.81
     m.material.needsUpdate=true
   })
   root.userData.lit=true
 }
}
