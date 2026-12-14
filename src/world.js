import * as T from 'three'
import {sample,length,turns,wrap,clamp} from './course.js'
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
       const rgb=grass?[112,140,62]:[83,85,88]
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
function forest(scene){
 const rand=random(889),groups=[[],[],[]]
 for(let s=0;s<length;s+=6){
   let frame=sample(s)
   for(let side of [-1,1]){
     const open=s<440||s>5910||Math.abs(s-turns[4].s)<170
     for(let row=0;row<3;row++){
       const lateral=(21+row*18+rand()*16+(open?26:0))
       if(lateral*Math.abs(frame.k)>.99&&side*frame.k>0)continue
       const p=frame.p.clone().addScaledVector(frame.right,lateral*side)
       const h=11+rand()*10+row*3
       p.y+=h*.5-1.5+row*1.5
       if(row===1||row===2){
         const bush=p.clone()
         bush.y=frame.p.y+rand()*2
         groups[Math.floor(rand()*3)].push({p:bush,h:10+rand()*7,tint:.42+rand()*.35})
       }
       groups[Math.floor(rand()*3)].push({p,h,tint:.67+rand()*.43})
     }
   }
 }
 groups.forEach((trees,i)=>{
   const material=new T.MeshBasicMaterial({map:treeMap(409+i),alphaTest:.38,side:T.DoubleSide})
   // Keep the vertical axis fixed while turning the foliage towards the camera.
   material.onBeforeCompile=shader=>{
     shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
       vec3 center = instanceMatrix[3].xyz;
       vec3 side = vec3(viewMatrix[0].x, 0., viewMatrix[2].x);
       vec3 pos = center + side * position.x * instanceMatrix[0].x + vec3(0.,position.y * instanceMatrix[1].y,0.);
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
 const bridges=[126,1710,turns[5].s-67,turns[8].s-68,length-245]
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
 const bank=d=>2+1.6*Math.sin(d*.021)+.7*Math.sin(d*.08)
 const shadow=d=>bridges.some(b=>Math.abs(d-b-3)<3.8)?.52:1
 for(let base=0;base<N;base+=81){
   const batches=new Map()
   for(let i=base;i<base+81;i++){
     const s=i*ds,a=sample(s),b=sample((i+1)*ds)
     const lightA=shadow(s),lightB=shadow(s+ds)
     function strip(material,x,y,u,v,repeat=12,span=1){
       if(!batches.has(material))batches.set(material,{p:[],tex:[],idx:[],rgb:[]})
       const {p,tex,idx,rgb}=batches.get(material),n=p.length/3
       for(const [f,off,h] of [[a,x,y],[a,u,v],[b,x,y],[b,u,v]]){
         const far=Math.abs(off)>20
         const shading=(f===a?lightA:lightB)*(far?.56:material===wall?(i%3===0?.91:1):1)
         rgb.push(shading,shading,shading)
         const offset=off*f.k>0?Math.sign(off)*Math.min(Math.abs(off),.85/Math.abs(f.k)):off
         p.push(f.p.x+f.right.x*offset,f.p.y+h+(far?bank(f===a?s:s+ds):0),f.p.z+f.right.z*offset)
       }
       tex.push(0,s/repeat,span,s/repeat,0,(s+ds)/repeat,span,(s+ds)/repeat)
       idx.push(n,n+1,n+2,n+1,n+3,n+2)
     }
     strip(road,-6.55,0,6.55,0)
     const pit=s<295||s>6040
     for(const side of [-1,1]){
       const width=pit?7.8:12
       const edge=side*width
       const curb=Math.abs(a.k)>.003||Math.abs(sample(s-23).k)>.005||Math.abs(sample(s+23).k)>.005
       strip(white,6.18*side,.022,6.37*side,.022)
       if(curb)strip(i%4<2?red:yellow,side*6.38,.05,side*7.55,.1)
       const runoff=a.k*side<-.008
       strip(pit?road:runoff?sand:grass,side*6.54,-.01,edge,-.01)
       strip(grass,edge,-.05,side*34,-.17,16,3)
       strip(grass,side*34,-.17,side*66,3,30,6)
       strip(wall,edge,0,edge,1)
       strip(white,edge,1,edge+side*.33,1)
       strip(rail,edge-side*.02,0,edge-side*.02,.19)
       if(pit||i%408<96||runoff){
         strip(fence,edge,1,edge,3.7,2.7,1)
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
export function world(scene){
 const rand=random(424)
 scene.background=new T.Color(0xd9e6ec)
 scene.fog=new T.FogExp2(0xd9e5e9,.0039)
 scene.add(new T.HemisphereLight(0xfffaff,0xb6ad99,1.85))
 const sun=new T.DirectionalLight(0xffecd2,2.09)
 sun.position.set(-100,120,-60);scene.add(sun)
 const sky=object(scene,new T.SphereGeometry(760,48,24),new T.ShaderMaterial({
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
 track(scene);forest(scene)
 function station(s){
   const g=new T.Group()
   place(g,sample(s));scene.add(g);return g
 }
 function bridge(s,label,color,ink='#ffffff'){
   const g=station(s)
   for(const side of [-1,1])box(g,0x88898c,side*10.8,3,0,1.8,7,4)
   box(g,0x474952,0,6.6,0,25,2.46,4)
   sign(g,label,ink,color,0,6.63,2.02,24.9,2.52)
   box(g,0xd7d6d0,0,7.95,0,25,.18,4.1)
   bake(g)
 }
 bridge(126,'ROAD  AMERICA','#151a22')
 bridge(1710,'S A R G E N T O','#e5aa19','#181917')
 bridge(turns[5].s-67,'CORVETTE','#1e242c')
 bridge(turns[8].s-68,'CAROUSEL','#1264a5')
 bridge(length-245,'ELKHART  LAKE','#005a41')
 for(const i of [0,2,4,5,7,10,11,13]){
   const {s}=turns[i],side=-Math.sign(sample(s).k)
   for(let j=1;j<=(i===5?3:5);j++){
     const g=station(s-42-j*30.48)
     const x=side*9.4
     box(g,0x717679,x,.65,-.1,.12,1.3,.12)
     sign(g,String(j),'#111318','#fffdf1',x,1.8,0,1.55,1.67)
   }
 }
 for(let i=0;i<14;i++){
   const t=turns[i],g=station(t.s-12)
   sign(g,'T'+t.n,'white','#006345',-Math.sign(sample(t.s).k)*9.6,1.42,0,2.12,1.16)
 }
 // Grid boxes and timing stripe.
 const start=station(0)
 for(let j=0;j<3;j++)for(let i=0;i<32;i++)
   box(start,(j+i)%2?0xffffff:0x18191a,-6.2+.4*i,.019,.4*j,.4,.019,.4)
 for(let i=1;i<=18;i++){
   let x=i%2?-2.9:2.9
   box(start,0xffffff,x,.023,i*8-2.9,3,.02,.14)
   for(const side of [-1,1])box(start,0xffffff,x+1.44*side,.023,i*8-2.24,.12,.02,1.23)
 }
 bake(start)
 function stand(s,side,pit){
   const g=station(s)
   if(pit){
     box(g,0xdddcd7,side*19,4,0,9,9,29)
     box(g,0x354c5c,side*14.39,6,0,.35,3.31,29)
     box(g,0xf4f0ee,side*18,8.8,0,11.5,.59,30)
     for(let i=-13;i<15;i+=4)box(g,0x313841,side*14.4,1.73,i,.32,3.7,3.58)
     for(let i=-14;i<=14;i+=3)box(g,0xfffcee,side*14.1,6,i,.38,4,.19)
   }else{
     for(let j=0;j<10;j++){
       const x=side*(15+j*.91),y=1+j*.53
       box(g,0xb8babe,x,y/2,0,1,y,29)
       for(let k=-14;k<14;k+=.74)if(rand()>.34){
         box(g,[0xe74f20,0x213967,0xfffafa,0x2e302e,0xdaa028][rand()*5|0],x,y+.33,k,.39,.68,.39)
         box(g,0xc89573,x,y+.788,k,.22,.25,.22)
       }
     }
     for(let z of [-13,0,13])box(g,0x333941,side*22,5,z,.18,10,.18)
     box(g,0x434c57,side*19,9.75,0,13,.31,30).rotation.z=side*.12
   }
   bake(g)
 }
 for(let i=-4;i<7;i++){
   stand(i*30,-1,false);stand(i*30,1,true)
 }
 for(const i of [0,4,7,11,13])stand(turns[i].s-58,-Math.sign(sample(turns[i].s).k),false)
 return sky
}
