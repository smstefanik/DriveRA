import * as T from 'three'
import {sample,length,turns,wrap,clamp,lineOffset,roadEdge,gridOffset} from './course.js'
import {isGravel,pitWall,landscape,groundAt,margin,pitDistance,pitBarrier,pitOuter,pitApron} from './terrain.js'
import {facilities} from './facilities.js'
import {object,paint,box,sign,bake,place,random} from './graphics.js'

function surfaces(){
 const rand=random(712)
 function ground(grass){
   const tex=paint(512,512,(c,w,h)=>{
     const data=c.createImageData(w,h)
     for(let i=0;i<w*h;i++){
       const u=i%w/w,t=(i/w|0)/h
       let v=rand()*17+rand()*17-17
       if(grass)v+=(u<.5?8:0)+Math.sin(t*80+u*40)*3
       else v+=10*Math.abs(2*u-1)+Math.sin(u*84)*1.5-14*(Math.exp(-((u-.36)**2)/.002)+Math.exp(-((u-.64)**2)/.002))
       const rgb=grass?[127,148,67]:[98,98,101]
       data.data.set([...rgb.map(a=>a+v),255],i*4)
     }
     c.putImageData(data,0,0)
     if(!grass){
       for(let i=0;i<2200;i++){
         c.fillStyle='rgba(10,11,13,'+rand()*.12+')'
         c.fillRect(rand()*512,rand()*512,rand()*2,rand()*45)
       }
     }
   })
   tex.wrapT=tex.wrapS=T.RepeatWrapping
   return new T.MeshLambertMaterial({map:tex,side:T.DoubleSide})
 }
 const wire=paint(128,128,(c,w,h)=>{
   c.strokeStyle='#46474b';c.lineWidth=1.2
   c.beginPath()
   for(let i=-128;i<=256;i+=16){c.moveTo(i,0);c.lineTo(i+128,128);c.moveTo(i,0);c.lineTo(i-128,128)}
   c.stroke();c.fillStyle='#646569';c.fillRect(0,0,4,h);c.fillRect(0,0,w,3)
 })
 wire.wrapT=wire.wrapS=T.RepeatWrapping
 return {grass:ground(true),road:ground(false),fence:new T.MeshBasicMaterial({map:wire,side:T.DoubleSide,transparent:true,opacity:.69,depthWrite:false})}
}
function treeMap(seed){
 const rand=random(seed)
 return paint(384,512,(c,w,h)=>{
   const leaves=['#20352a','#26452b','#325830','#416635','#547837','#708f3e','#819e45','#a7b951']
   function blob(x,y,r,color){
     c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
   }
   c.fillStyle='#473b2b';c.fillRect(184,180,16,332)
   let pts=[]
   for(let i=0;i<250;i++){
     let a=rand()*6.28,r=Math.sqrt(rand())
     let x=192+Math.sin(a)*r*134,y=202+Math.cos(a)*r*148
     pts.push({x,y})
     c.strokeStyle='#332e24';c.lineWidth=4;c.beginPath();c.moveTo(192,240+rand()*155);c.lineTo(x,y);c.stroke()
   }
   pts.sort((a,b)=>b.y-a.y)
   for(const {x,y} of pts){
     const brightness=(1-y/400)*3+x/170+rand()*2
     for(let j=0;j<105;j++){
       const a=rand()*6.28,r=rand()*39,dy=Math.sin(a)*r
       const color=leaves[clamp(Math.floor(brightness-dy/17+rand()*2-2.5),0,7)]
       blob(x+Math.cos(a)*r,y+dy,1.3+rand()*5,color)
     }
   }
 })
}
export function forest(scene,trees,height=groundAt){
 const groups=[[],[],[]]
 for(const {x,z,h,tint} of trees){
   const p=new T.Vector3(x,height(x,z)+h*.5-.55,z)
   groups[Math.floor(h*13)%3].push({p,h,tint})
 }
 groups.forEach((trees,i)=>{
   const material=new T.MeshBasicMaterial({map:treeMap(409+i),alphaTest:.38,side:T.DoubleSide})
   // Keep the vertical axis fixed while turning the foliage towards the camera.
   material.onBeforeCompile=shader=>{
     shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
       vec3 center = instanceMatrix[3].xyz;
       vec3 side = vec3(viewMatrix[0].x, 0., viewMatrix[2].x);
       vec3 pos = center + side * position.x * instanceMatrix[0].x +
         mix(vec3(0.,1.,0.), vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y),
           smoothstep(.26,.86,viewMatrix[1].z)) * position.y * instanceMatrix[1].y;
       vec4 mvPosition = viewMatrix * vec4(pos,1.);
       gl_Position = projectionMatrix * mvPosition;
     `)
   }
   const mesh=new T.InstancedMesh(new T.PlaneGeometry(),material,trees.length)
   trees.forEach(({p,h,tint},j)=>{
     mesh.setMatrixAt(j,new T.Matrix4().makeScale(h*.79,h,1).setPosition(p))
     mesh.setColorAt(j,new T.Color(tint,tint,tint))
   })
   scene.add(mesh)
 })
}
function track(scene){
 const {road,grass,fence}=surfaces()
 const solid=color=>new T.MeshLambertMaterial({color,side:T.DoubleSide})
 const white=solid(0xfff8eb),red=solid(0xd82b1e),yellow=solid(0xffc427),wall=solid(0xbbbaba),rail=solid(0x727778),sand=solid(0xc3a27b)
 const N=3240,ds=length/N
 const bridges=[length-292,1530,2594,3432,4145]
 const shade=paint(512,512,(ctx,w,h)=>{
   const randomDapple=random(662)
   ctx.fillStyle='white';ctx.fillRect(0,0,w,h)
   for(let j=0;j<80;j++){
     const x=randomDapple()*512,y=randomDapple()*512
     for(let k=0;k<180;k++){
       let a=randomDapple()*6.28,r=randomDapple()*44
       const u=x+Math.cos(a)*r,v=y+Math.sin(a)*r
       ctx.fillStyle='rgba(70,85,116,.26)'
       ctx.beginPath();ctx.arc(u,v,2+randomDapple()*6,0,6.29);ctx.fill()
     }
   }
 })
 shade.wrapS=shade.wrapT=T.RepeatWrapping
 for(const surface of [road,grass,white,red,yellow,wall,rail,sand]){
   surface.vertexColors=true
   surface.onBeforeCompile=shader=>{
     shader.uniforms.dapple={value:shade}
     shader.vertexShader='varying vec2 groundPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n groundPos=position.xz;')
     shader.fragmentShader='varying vec2 groundPos; uniform sampler2D dapple;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 d = texture2D(dapple,groundPos*.014).rgb;
      float scale = smoothstep(.2,.8,sin(groundPos.x*.032)+cos(groundPos.y*.071));
      diffuseColor.rgb *= mix(vec3(1.),d,scale*.42);`)
   }
 }

 const shadow=d=>bridges.some(b=>Math.abs(d-b-3)<3.8)?.52:1
 for(let base=0;base<N;base+=81){
   const batches=new Map()
   for(let i=base;i<base+81;i++){
     const s=i*ds,a=sample(s),b=sample((i+1)*ds)
     const lightA=shadow(s),lightB=shadow(s+ds)
     function strip(material,x,y,u,v,repeat=12,span=1,x2=x,u2=u){
       if(!batches.has(material))batches.set(material,{p:[],tex:[],idx:[],rgb:[]})
       const {p,tex,idx,rgb}=batches.get(material),n=p.length/3
       for(const [f,off,h] of [[a,x,y],[a,u,v],[b,x2,y],[b,u2,v]]){
         const shading=(f===a?lightA:lightB)*(material===wall?(i%3===0?.91:1):1)
         rgb.push(shading,shading,shading)
         const X=f.p.x+f.right.x*off,Z=f.p.z+f.right.z*off
         p.push(X,f.p.y+h,Z)
       }
       tex.push(0,s/repeat,span,s/repeat,0,(s+ds)/repeat,span,(s+ds)/repeat)
       idx.push(n,n+1,n+2,n+1,n+3,n+2)
     }
     const d=pitDistance(s),lane=pitApron(d),wallOn=pitBarrier(d)
     const color=i%4<2?red:yellow
     const r=roadEdge(s),r2=roadEdge(s+ds)
     const line=lineOffset(s),line2=lineOffset(s+ds)
     strip(road,-r,0,r,0,12,1,-r2,r2)
     if(lane){
       const w=pitOuter(d),v=pitOuter(d+ds)
       strip(road,r-.02,.002,w,.002,12,1,r2-.02,v)
       strip(white,w-.26,.025,w-.08,.025,12,1,v-.26,v-.08)
       if(d> -451&&d< -397){
         const apex=pitWall-.6+Math.min(3.5,(d+451)*.06)
         strip(grass,r,.018,apex,.018,12,1,r2,apex+ds*.06)
       }
       if(wallOn){
         strip(wall,pitWall,0,pitWall,1.05)
         strip(wall,pitWall+.44,0,pitWall+.44,1.05)
         strip(white,pitWall,1.05,pitWall+.44,1.05)
         strip(white,9,.027,9.14,.027)
         strip(white,16,.025,16.16,.025)
         if(d>-210&&d<275&&i%6===0){
           const line=batches.get(white)
           strip(white,16,.024,20.45,.024)
           // Narrow transverse stall stripe rather than a full track segment.
           for(let j=line.p.length-6;j<line.p.length;j++)line.p[j]=line.p[j-6]+(line.p[j]-line.p[j-6])*.073
         }
       }
     }
     for(const side of [-1,1]){

       const curb=side*a.k>.004||sample(s-64).k*side<-.007&&Math.abs(a.k)<.006

       strip(side>0&&lane&&!wallOn?yellow:white,(line-.09)*side,.022,(line+.09)*side,.022,12,1,(line2-.09)*side,(line2+.09)*side)
       if(curb&&!(lane&&side>0))strip(color,side*r,.044,side*(r+.92),.09,12,1,side*r2,side*(r2+.92))
       const verge=lane&&side>0
       const w=margin(s,side),v=margin(s+ds,side)
       const x=side*(verge?pitOuter(d):r-.01),x2=side*(verge?pitOuter(d+ds):r2-.01)
       const edge=side*(verge?Math.max(w,pitOuter(d)+.26):w)
       const end=side*(verge?Math.max(v,pitOuter(d+ds)+.26):v)
       const gravel=!verge&&isGravel(s,side)
       if(gravel){
         strip(road,x,-.009,side*11,-.01,12,1,x2,side*11)
         strip(sand,side*11,-.01,edge,0,12,1,side*11,end)
       }else strip(grass,x,-.01,edge,0,14,Math.abs(edge-x)/12,x2,end)
       // The lower lip overlaps the continuous elevation mesh.
       strip(grass,edge,0,edge,-1.45,12,1,end,end)
       if(verge&&!wallOn)continue
       strip(wall,edge,-1.06,edge,1,12,1,end,end)
       strip(white,edge,1,edge+side*.33,1,12,1,end,end+side*.33)
       strip(wall,edge+side*.33,-.56,edge+side*.33,1,12,1,end+side*.33,end+side*.33)
       strip(rail,edge-side*.02,0,edge-side*.02,.16,12,1,end-side*.02,end-side*.02)
       if(!verge&&(s>1730&&s<2390||s>3080&&s<3320&&side>0||s>5190&&s<5580||s<330&&side<0||gravel)){
         strip(fence,edge,1,edge,3.7,2.7,1,end,end)
       }
     }
   }
   for(const [material,{p,tex,idx,rgb}] of batches){
     const geo=new T.BufferGeometry()
     geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
     geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
     geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
     geo.setIndex(idx);geo.computeVertexNormals()
     object(scene,geo,material)
   }
 }
}
export function daylight(scene){

 scene.background=new T.Color(0xd9e6ec)
 scene.fog=new T.FogExp2(0xd9e5e9,.0026)
 scene.add(new T.HemisphereLight(0xfffaff,0xb6ad99,1.85))
 const sun=new T.DirectionalLight(0xffecd2,2.09)
 sun.position.set(-100,120,-60);scene.add(sun)
 const sky=object(scene,new T.SphereGeometry(5500,48,24),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,
   vertexShader:'varying vec3 d;void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
   fragmentShader:`varying vec3 d;
   float hash(vec2 p){return fract(sin(dot(p,vec2(41.21,9.21)))*12341.1);}
   float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f); vec2 a=floor(p);
   return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),f.x),f.y);}
   void main(){
     vec3 v=normalize(d); float y=max(0.,v.y);
     vec3 c=mix(vec3(.79,.86,.91),vec3(.085,.32,.68),smoothstep(0.,.68,y));
     vec2 p=3.*v.xz/(y+.05);
     float n=noise(p)*.6+noise(2.1*p)*.24+noise(4.3*p)*.11+noise(9.*p)*.05;
     c=mix(c,vec3(1.),smoothstep(.48,.8,n)*smoothstep(.02,.26,y)*.86);
     c+=vec3(1.,.8,.55)*pow(max(0.,dot(v,normalize(vec3(-1.,.42,-.52)))),22.)*.7;
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`
 }))
 return sky
}
export function world(scene){
 const sky=daylight(scene)
 forest(scene,landscape(scene));track(scene)
 function station(s){
   const g=new T.Group()
   place(g,sample(s));scene.add(g);return g
 }
 facilities(scene,station)
 for(const i of [0,2,4,5,7,10,11,13]){
   const {s}=turns[i],side=-Math.sign(sample(s).k)
   for(let j=1;j<=(i===5?3:5);j++){
     const g=station(s-42-j*30.48)
     const x=side*Math.min(9.4,margin(s-42-j*30.48,side)-1.3)
     box(g,0x717679,x,.65,-.1,.12,1.3,.12)
     sign(g,String(j),'#111318','#fffdf1',x,1.8,0,1.55,1.67)
   }
 }
 for(let i=0;i<14;i++){
   const t=turns[i],g=station(t.s-12)
   box(g,0x6b6e65,-Math.sign(sample(t.s).k)*9.6,.62,-.1,.1,1.3,.1)
   sign(g,'T'+t.n,'white','#006345',-Math.sign(sample(t.s).k)*9.6,1.42,0,2.12,1.16)
 }
 // Grid boxes and timing stripe.
 const start=station(0),tile=lineOffset(0)/12
 for(let j=0;j<3;j++)for(let i=0;i<24;i++)
   box(start,(j+i)%2?0xffffff:0x18191a,(i-11.5)*tile,.019,tile*j,tile,.019,tile)
 for(let i=1;i<=18;i++){
   const x=i%2?-gridOffset:gridOffset,slot=station(-i*8)
   box(slot,0xffffff,x,.023,-2.9,3,.02,.14)
   for(const side of [-1,1])box(slot,0xffffff,x+1.44*side,.023,-2.24,.12,.02,1.23)
   bake(slot)
 }
 bake(start)
 return sky
}
