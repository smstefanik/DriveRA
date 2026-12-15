import * as T from 'three'
import {object,paint,random} from './graphics.js'
import {posts} from './free-drive.js'

export function nightSky(scene){
 scene.background=new T.Color(0x10182c)
 scene.fog=new T.FogExp2(0x172139,.004)
 const ambient=new T.HemisphereLight(0xa3c6ff,0x796486,.46)
 const moon=new T.DirectionalLight(0x95baff,.34)
 moon.position.set(50,70,-100)
 scene.add(ambient,moon)
 const sky=object(scene,new T.SphereGeometry(5200,48,24),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,
   vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`
     varying vec3 d;
     void main(){
       vec3 v=normalize(d);
       float h=max(v.y,0.);
       vec3 col=mix(vec3(.023,.026,.065),vec3(.001,.003,.016),smoothstep(0.,.48,h));
       col+=vec3(.055,.018,.007)*exp(-h*13.);
       float r=distance(v,normalize(vec3(.51,.31,-1.)));
       col+=vec3(.47,.66,1.)*(.19*exp(-r*25.)+.025*exp(-r*6.));
       col=mix(col,vec3(.87,.92,1.),1.-smoothstep(.017,.019,r));
       gl_FragColor=vec4(col,1.);
       #include <colorspace_fragment>
     }`
 }))
 const rand=random(918),points=[]
 for(let i=0;i<1600;i++){
   const a=rand()*2*Math.PI,y=.08+rand()*.92,r=Math.sqrt(1-y*y)
   points.push(new T.Vector3(r*Math.cos(a),y,r*Math.sin(a)).multiplyScalar(4800))
 }
 sky.add(new T.Points(new T.BufferGeometry().setFromPoints(points),
   new T.PointsMaterial({color:0xc4deff,size:1.25,sizeAttenuation:false,fog:false,transparent:true,opacity:.52})))

 const indoorColor=new T.Color(0xffebcf)
 const beams=[-1,1].map(side=>{
   const light=new T.SpotLight(0xfff3d7,210,53,.47,.79,1.45)
   scene.add(light,light.target)
   return {side,light}
 })
 scene.userData.updateLights=({player:p,spec})=>{
   const dx=Math.sin(p.yaw),dz=-Math.cos(p.yaw)
   // Fade between the exterior and indoor lighting across each threshold.
   const depth=Math.min(p.x+72.5,46-p.x,-p.z,p.z+24)
   const inside=T.MathUtils.smoothstep(depth,-2,5)
   const entry=1-T.MathUtils.smoothstep(Math.hypot(p.x,p.z),1,18)
   ambient.intensity=T.MathUtils.lerp(.46+entry,2.3,inside)
   ambient.color.setHex(0xa3c6ff).lerp(indoorColor,inside)
   for(const {side,light} of beams){
     const offset=side*spec.width*.34,front=spec.length*.5+.08
     light.position.set(p.x+dx*front-dz*offset,spec.height*.43+inside*.13,p.z+dz*front+dx*offset)
     light.target.position.set(p.x+dx*16-dz*offset*2,0,p.z+dz*16+dx*offset*2)
     light.intensity=T.MathUtils.lerp(210,12,Math.max(inside,entry*.89))
   }
 }
 return sky
}

// Bake the stationary lighting into one overhead texture, so each parking
// light doesn't require another light calculation per pixel on mobile.
export function lightLot(group){
 function draw(c,fallen){
   c.save()
   c.fillStyle='#000';c.fillRect(0,0,1024,1024)
   c.scale(3,3);c.translate(240,100)
   c.globalCompositeOperation='lighter'
   function pool(x,z,w,d,color){
     c.save();c.translate(x,z);c.scale(w,d)
     const grad=c.createRadialGradient(0,0,0,0,0,1)
     grad.addColorStop(0,color);grad.addColorStop(1,'transparent')
     c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore()
   }
   posts.forEach(({kind,x,z},i)=>{
     if(fallen?.[i])return
     if(kind==='lot')pool(x,z,24,24,'#aabde3')
     if(kind==='globe')pool(x,z,10,10,'#ffcc91')
   })
   for(const side of [-1,1]){
     pool(side*24,0,17,11,'#ffc181')
   }
   pool(0,0,10,16,'#ffbd75')
   for(const x of [-72,46])pool(x,-17,11,9,'#cd925a')
   c.restore()
 }
 const map=paint(1024,1024,c=>draw(c))
 map.channel=1
 for(const mesh of group.children){
   if(!mesh.isMesh||mesh.material.transparent||!mesh.material.isMeshStandardMaterial&&!mesh.material.isMeshLambertMaterial)continue
   const pos=mesh.geometry.attributes.position,uv=new Float32Array(pos.count*2)
   for(let i=0;i<pos.count;i++){
     uv[i*2]=(pos.getX(i)+240)*3/1024
     uv[i*2+1]=1-(pos.getZ(i)+100)*3/1024
   }
   mesh.geometry.setAttribute('uv1',new T.BufferAttribute(uv,2))
   mesh.material=mesh.material.clone()
   mesh.material.lightMap=map
   mesh.material.lightMapIntensity=3.1
 }
 return fallen=>{
   draw(map.image.getContext('2d'),fallen)
   map.needsUpdate=true
 }
}

export function haloFactory(scene){
 const map=paint(128,128,c=>{
   const gradient=c.createRadialGradient(64,64,0,64,64,64)
   for(const [t,a] of [[0,1],[.1,.61],[.26,.18],[.57,.05],[1,0]])gradient.addColorStop(t,'rgba(255,255,255,'+a+')')
   c.fillStyle=gradient;c.fillRect(0,0,128,128)
 })
 return (x,y,z,size,color)=>{
   const sprite=new T.Sprite(new T.SpriteMaterial({map,color,blending:T.AdditiveBlending,depthWrite:false}))
   sprite.position.set(x,y,z);sprite.scale.set(size,size,1);scene.add(sprite)
   return sprite
 }
}
