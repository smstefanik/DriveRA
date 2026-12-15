import * as T from 'three'
import {paint,random} from './graphics.js'
import {visuals} from './visuals.js'
import {clamp,roadEdge} from './course.js'

// Per-car uniforms keep dirt and damage off shared garage and rival materials.
function finishEffects(root,spec){
 const state={value:new T.Vector4()}
 const materials=new Map()
 root.traverse(mesh=>{
   const m=mesh.material
   if(!m?.isMeshPhysicalMaterial)return
   const rubber=['Touring tire','Slick compound'].includes(m.name)
   if(!rubber&&m.name!==spec.paint+' enamel'&&m.name!=='Black pearl'&&m.name!==spec.paint)return
   if(!materials.has(m)){
     const copy=m.clone()
     copy.customProgramCacheKey=()=>rubber?'tireWear':'paintWear'
     copy.onBeforeCompile=shader=>{
       shader.uniforms.condition=state
       shader.vertexShader='varying vec3 panelPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
         #include <begin_vertex>
         panelPos=position;
       `)
       shader.fragmentShader='varying vec3 panelPos; uniform vec4 condition;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
         #include <color_fragment>
         vec3 cell=floor(panelPos*vec3(105.,230.,49.));
         float noiseVal=fract(sin(dot(cell,vec3(17.73,5.33,13.11)))*4375.41);
         ${rubber?`
         diffuseColor.rgb+=vec3(.038*condition.w*noiseVal);
         `:`
         float dust=condition.x*(1.-smoothstep(.2,.84,panelPos.y))*noiseVal;
         float scrape=condition.y*smoothstep(.24,.65,condition.z*panelPos.x)
           *(1.-smoothstep(.05,.26,abs(panelPos.y-.45)))*step(.68,noiseVal);
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.13,.073),dust);
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.145,.134),min(1.,scrape*2.));
         `}
       `)
     }
     materials.set(m,copy)
   }
   mesh.material=materials.get(m)
 })
 return state.value
}
export function suspension(car,d,spec,dt,player,roll){
 const {root,wheels}=car
 const state=car.ride??={pitch:0,rotation:new T.Euler()}
 if(player){
   state.finish??=finishEffects(root,spec)
   if(state.driver!==d){
     state.driver=d;state.dirt=0;state.pitch=0
   }
   state.dirt=Math.min(.85,state.dirt+dt*d.v*(d.surface?.009:.000014))
   state.finish.set(state.dirt,d.damage||0,d.impactSide||1,d.wear||0)
 }
 const curb=d.s!=null&&Math.abs(Math.abs(d.x)-roadEdge(d.s))<1
 const bounce=d.v>1&&d.s!=null?Math.sin(d.s*2.5)*(curb?.017:d.surface?.012:.002):0
 state.pitch+=((d.braking&&d.v>1?-.012:0)-state.pitch)*(1-Math.exp(-dt*9))
 root.rotateX(state.pitch)
 root.position.y+=bounce
 for(const t of wheels){
   t.userData.radius??=t.position.y
   t.position.y=t.userData.radius-bounce-roll*t.position.x+state.pitch*t.position.z
 }
 const shadow=state.shadow??=root.getObjectByName('Ground shadow')||false
 if(shadow){
   shadow.position.y=.023-bounce
   shadow.quaternion.setFromEuler(state.rotation.set(state.pitch,0,roll,'ZXY')).invert()
   shadow.rotateX(-Math.PI/2)
 }
 return bounce
}

export function spray(scene){
 const rng=random(912),tex=paint(64,64,c=>{
   const g=c.createRadialGradient(32,32,0,32,32,32)
   g.addColorStop(0,'#fff');g.addColorStop(.52,'#ffffff7a');g.addColorStop(1,'#ffffff00')
   c.fillStyle=g;c.fillRect(0,0,64,64)
 })
 const pool=Array.from({length:56},()=>{
   const m=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}))
   m.visible=false;scene.add(m)
   return {m,age:1,v:new T.Vector3()}
 })
 let last,next=0,credit=0
 return (session,root,dt)=>{
   const p=session.player
   if(p!==last){
     last=p;credit=0
     for(const a of pool){a.age=1;a.m.visible=false}
   }
   if(!p||!visuals.quality){for(const a of pool)a.m.visible=false;return}
   const loose=!!p.surface,wet=visuals.weather&&!loose
   const strength=loose||wet?Math.min(1,p.v/24):Math.max(p.skid||0,p.burnout||0,p.crash||0)
   if(strength>.12)credit+=Math.min(.06,dt)*strength*47
   while(credit>=1){
     credit--
     const a=pool[next++%pool.length]
     a.age=0;a.m.visible=true
     a.stone=p.surface==='Gravel'&&rng()<.36
     a.m.material.color.setHex(a.stone?0x735e4a:loose?0xb59872:wet?0x99afc2:0xd3d4d8)
     a.m.position.set((next%2?1:-1)*session.spec.width*.4,.13,session.spec.base*.5)
     root.localToWorld(a.m.position)
     a.v.set(rng()*3-1.5,a.stone?3+rng()*2:1+rng(),1+rng()*2).applyQuaternion(root.quaternion)
   }
   for(const a of pool){
     if(a.age>=1)continue
     a.age=Math.min(1,a.age+dt*1.3)
     if(a.stone)a.v.y-=dt*10
     a.m.position.addScaledVector(a.v,dt)
     a.m.scale.setScalar(a.stone?.064:.32+2.4*a.age)
     a.m.material.opacity=(a.stone?1:.38)*(1-a.age)
     a.m.visible=a.age<1
   }
 }
}
