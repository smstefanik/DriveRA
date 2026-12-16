import {billboards,gantries} from './billboards.js'
import {moraineCamp} from './camp.js'
import {woodland} from './woodland.js'
import {buildMarkers} from './marker-art.js'
import * as T from 'three'
import {sample,length,turns,wrap,clamp,lineOffset,roadEdge,gridOffset} from './course.js'
import {trackSegments,stripLength,hasCurb,curbWidth,gravelEdge,isGravel,pitWall,landscape,groundAt,margin,pitDistance,pitBarrier,pitOuter,pitApron} from './terrain.js'
import {facilities} from './facilities.js'
import {object,paint,box,sign,bake,place,random} from './graphics.js'

function surfaces(scene){
 const rand=random(712)
 function ground(grass){
   const tex=paint(1024,1024,(c,w,h)=>{
     const data=c.createImageData(w,h)
     for(let i=0;i<w*h;i++){
       const u=i%w/w,t=(i/w|0)/h
       let v=rand()*36+rand()*36-36
       if(grass)v+=Math.sin(u*12.566)*6+Math.sin(t*80+u*40)*4+Math.sin(t*31-u*23)*5
       else v+=11*Math.abs(2*u-1)+Math.sin(u*84)*1.5
       const rgb=grass?[103,132,64]:[103,102,101]
       data.data.set([...rgb.map(a=>a+v),255],i*4)
     }
     c.putImageData(data,0,0)
     if(!grass){
       for(let i=0;i<2200;i++){
         c.fillStyle='rgba(10,11,13,'+rand()*.12+')'
         c.fillRect(rand()*w,rand()*h,rand()*2,rand()*62)
       }
     }
   })
   tex.wrapT=tex.wrapS=T.RepeatWrapping
   if(grass)return new T.MeshLambertMaterial({map:tex,side:T.DoubleSide})
   const road=new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:.85,bumpMap:tex,bumpScale:.0016})
   scene.userData.asphalt=road
   return road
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
     const form=seed-409
     const y=201+Math.cos(a)*r*[129,149,169,172][form]
     const spread=[149,126,88,18+y*.28][form]
     const x=192+Math.sin(a)*r*spread+Math.sin(y*.053+seed)*11
     pts.push({x,y})
     c.strokeStyle='#332e24';c.lineWidth=4;c.beginPath();c.moveTo(192,240+rand()*155);c.lineTo(x,y);c.stroke()
   }
   pts.sort((a,b)=>b.y-a.y)
   for(const {x,y} of pts){
     const brightness=(1-y/400)*3+x/170+rand()*2
     for(let j=0;j<105;j++){
       const a=rand()*6.28,r=rand()*(seed===412?22:35),dy=Math.sin(a)*r
       const color=leaves[clamp(Math.floor(brightness-dy/17+rand()*2-2.5),0,7)]
       blob(x+Math.cos(a)*r,y+dy,1.3+rand()*5,color)
     }
   }
 })
}
export function forest(scene,trees,height=groundAt){
 const groups=[[],[],[],[]],maps=groups.map((_,i)=>treeMap(409+i))
 scene.userData.trees=[]
 for(const {x,z,h,tint} of trees){
   const p=new T.Vector3(x,height(x,z)+h*.5-.55,z)
   groups[Math.floor(h*13)%4].push({p,h,tint})
 }
 groups.forEach((trees,i)=>{
   const material=new T.MeshBasicMaterial({map:maps[i],alphaTest:.38,side:T.DoubleSide})
   material.userData.fall={value:0}
   scene.userData.trees.push(material)
   // Keep the vertical axis fixed while turning the foliage towards the camera.
   material.onBeforeCompile=shader=>{
     shader.uniforms.fall=material.userData.fall
     shader.fragmentShader='uniform float fall;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
       #include <map_fragment>
       diffuseColor.r += fall*diffuseColor.g*.64;
     `)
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
 if(height===groundAt)scene.userData.woodland=woodland(scene,trees,maps)
}
function track(scene){
 const {road,grass,fence}=surfaces(scene)
 const solid=color=>new T.MeshLambertMaterial({color,side:T.DoubleSide})
 const white=solid(0xfff8eb),red=solid(0xd82b1e),yellow=solid(0xffc427),wall=solid(0xbbbaba),rail=solid(0x727778),sand=solid(0xc3a27b)
 const N=trackSegments,ds=stripLength
 const bridges=[length-292,1530,2594,3432,4145,...gantries.map(([s])=>s)]
 // Stone and paint wear use world coordinates so changing runoff width
 // does not stretch the aggregate.
 const grain=paint(512,512,(c,w,h)=>{
   const rand=random(773),img=c.createImageData(w,h)
   for(let i=0;i<w*h;i++){
     const v=65+rand()*172
     img.data.set([v,v,v,255],i*4)
   }
   c.putImageData(img,0,0)
   for(let i=0;i<2300;i++){
     const x=rand()*w,y=rand()*h,r=rand()*2+.5
     c.fillStyle='#382b22aa';c.beginPath();c.arc(x,y,r,0,6.29);c.fill()
     c.fillStyle='#fff4d6aa';c.beginPath();c.arc(x-.5,y-.7,r*.84,0,6.29);c.fill()
   }
 })
 grain.wrapS=grain.wrapT=T.RepeatWrapping
 const repairs=paint(1024,1024,(c,w,h)=>{
   const rand=random(414)
   c.fillStyle='white';c.fillRect(0,0,w,h)
   for(let i=0;i<28;i++){
     let x=rand()*w,y=rand()*h
     if(i%6===0){
       c.fillStyle='#dbdbdb';c.fillRect(x,y,17+rand()*37,61+rand()*88)
     }
     c.beginPath();c.moveTo(x,y)
     for(let j=0;j<24;j++){
       x+=rand()*6-3;y+=rand()*4
       c.lineTo(x,y)
     }
     c.strokeStyle='#777';c.lineWidth=.4+rand()*.62;c.stroke()
   }
 })
 repairs.wrapS=repairs.wrapT=T.RepeatWrapping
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
   const finish=surface===sand?'gravel':surface===road?'road':surface===grass?'grass':surface===wall||surface===rail?'wall':'paint'
   surface.customProgramCacheKey=()=>finish
   surface.onBeforeCompile=shader=>{
     shader.uniforms.dapple={value:shade}
     shader.uniforms.grain={value:grain}
     shader.uniforms.repairs={value:repairs}
     shader.vertexShader='varying vec3 groundPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n groundPos=position;')
     shader.fragmentShader='varying vec3 groundPos; uniform sampler2D dapple,grain,repairs;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 d = texture2D(dapple,groundPos.xz*.014).rgb;
      float scale = smoothstep(.2,.8,sin(groundPos.x*.032)+cos(groundPos.z*.071));
      float fleck=texture2D(grain,groundPos.xz*.35+groundPos.y*.18).r;
      float stain=texture2D(dapple,groundPos.xz*.022).r;
      diffuseColor.rgb *= mix(vec3(1.),d,scale*.14);
      ${{
       gravel:'diffuseColor.rgb *= .48+1.32*fleck;',
       grass:'diffuseColor.rgb *= (.65+.81*fleck)*(.74+.26*stain);',
       wall:'diffuseColor.rgb *= .79+.45*fleck;',
       paint:'diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.066),.12*(1.-stain)+.52*(1.-smoothstep(.03,.11,fleck)));',
       road:'diffuseColor.rgb *= (.85+.38*fleck)*(.88+.12*stain)*texture2D(repairs,groundPos.xz*.033).r;'
      }[finish]}`)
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
     // Rubber follows the apex, with twin dark bands and a wider braking zone.
     const apex=f=>clamp(f.k*145,-.69,.69)
     const bias=apex(a),next=apex(b),load=clamp(Math.abs(sample(s+46).k)*95,0,1)
     const path=[-1,...[-.27,-.17,-.12,-.055,.055,.12,.17,.27].map(x=>bias+x),1]
     const bands=[1,.96,.81,.68,.83,.83,.68,.81,.96,1]
     const at=(j,last)=>j===0||j===9?path[j]:path[j]+(last?next-bias:0)
     for(let j=0;j<9;j++){
       strip(road,r*at(j),0,r*at(j+1),0,12,1,r2*at(j,true),r2*at(j+1,true))
       const {tex,rgb}=batches.get(road)
       for(let k=0;k<4;k++){
         const idx=j+k%2
         tex[tex.length-8+k*2]=(1+at(idx,k>1))*.5
         const value=1-(1-bands[idx])*(.44+.56*load)
         for(let c=0;c<3;c++)rgb[rgb.length-12+k*3+c]*=value
       }
     }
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

       const curb=hasCurb(s,side,a.k)

       strip(side>0&&lane&&!wallOn?yellow:white,(line-.09)*side,.022,(line+.09)*side,.022,12,1,(line2-.09)*side,(line2+.09)*side)
       if(curb&&!(lane&&side>0)){
         const profile=[[0,.013],[.12,.042],[.72,.091],[.9,.073],[curbWidth,-.014]]
         for(let j=1;j<profile.length;j++){
           const [x,y]=profile[j-1],[u,v]=profile[j]
           strip(color,side*(r+x),y,side*(r+u),v,12,1,side*(r2+x),side*(r2+u))
         }
       }
       const verge=lane&&side>0
       const w=margin(s,side),v=margin(s+ds,side)
       const x=side*(verge?pitOuter(d):r-.01),x2=side*(verge?pitOuter(d+ds):r2-.01)
       const edge=side*(verge?Math.max(w,pitOuter(d)+.26):w)
       const end=side*(verge?Math.max(v,pitOuter(d+ds)+.26):v)
       const gravel=!verge&&isGravel(s,side)
       if(gravel){
         strip(road,x,-.009,side*gravelEdge,-.01,12,1,x2,side*gravelEdge)
         strip(sand,side*gravelEdge,-.01,edge,0,12,1,side*gravelEdge,end)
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
         strip(rail,edge,3.68,edge,3.75,3,1,end,end)
         for(const h of [.26,.55]){
           strip(rail,edge,h,edge-side*.084,h+.079,3,1,end,end-side*.084)
           strip(rail,edge-side*.084,h+.079,edge,h+.184,3,1,end-side*.084,end)
         }
       }
     }
   }
   for(const [material,{p,tex,idx,rgb}] of batches){
     const geo=new T.BufferGeometry()
     geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
     geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
     geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
     geo.setIndex(idx);geo.computeVertexNormals()
     const section=object(scene,geo,material)
     section.userData.barrier=material===wall||material===rail
   }
 }
}
export function daylight(scene){

 scene.background=new T.Color(0xd9e6ec)
 scene.fog=new T.FogExp2(0xd9e5e9,.0026)
 const fill=new T.HemisphereLight(0xdceaff,0xa99783,1.45)
 scene.add(fill);scene.userData.fill=fill
 const sun=new T.DirectionalLight(0xffecd2,2.09)
 sun.position.set(-100,85,-60);scene.add(sun,sun.target);scene.userData.sun=sun
 const sky=object(scene,new T.SphereGeometry(5500,48,24),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,uniforms:{rain:{value:0},clock:{value:0},volume:{value:0}},
   vertexShader:'varying vec3 d;void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
   fragmentShader:`varying vec3 d; uniform float rain,clock,volume;
   float hash(vec2 p){return fract(sin(dot(p,vec2(41.21,9.21)))*12341.1);}
   float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f); vec2 a=floor(p);
   return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),f.x),f.y);}
   void main(){
     vec3 v=normalize(d); float y=max(0.,v.y);
     vec3 c=mix(vec3(.79,.86,.91),vec3(.085,.32,.68),smoothstep(0.,.68,y));
     vec2 p=3.*v.xz/(y+.05)+vec2(clock*.003,0.);
     float n=noise(p)*.6+noise(2.1*p)*.24+noise(4.3*p)*.11+noise(9.*p)*.05;
     float billow=noise(17.*p)*.035+noise(32.*p)*.017;
     float cloud=smoothstep(.47,.69,n+billow)*smoothstep(.02,.22,y);
     c=mix(c,mix(vec3(.57,.64,.74),vec3(1.28,1.24,1.19),smoothstep(.43,.68,n+noise(p+.07)*.11)),cloud);
     // Sample through a shallow cloud layer and attenuate the sky behind it.
     if(volume>.5&&y>.05){
       float transmission=1.;
       vec3 light=vec3(0.);
       for(int i=0;i<8;i++){
         float t=(float(i)+.5)/8.;
         vec2 q=p*(.94+.13*t);
         float cell=.61*noise(q)+.26*noise(2.1*q)+.13*noise(4.3*q+t*.23);
         float density=smoothstep(.43,.66,cell+.052*noise(q*14.)-.42*(t-.5)*(t-.5));
         float absorbed=1.-exp(-density*.47);
         float lit=clamp(.31+t+.86*(cell-noise(q-.093)),0.,1.);
         light+=transmission*absorbed*mix(vec3(.53,.61,.74),vec3(1.44,1.35,1.19),lit);
         transmission*=1.-absorbed;
       }
       c=mix(c,c*transmission+light,smoothstep(.05,.21,y));
     }
     float sun=max(0.,dot(v,normalize(vec3(-1.,.85,-.6))));
     c+=vec3(1.,.84,.58)*(pow(sun,240.)*.94+smoothstep(.99984,.99996,sun)*5.);
     c+=vec3(1.,.8,.55)*pow(max(0.,dot(v,normalize(vec3(-1.,.85,-.6)))),22.)*.7;
     c=mix(c,vec3(.36,.42,.49)*(.52+.52*n+.24*(1.-y)),rain);
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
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
 facilities(scene,station,moraineCamp)
 billboards(station)
 scene.userData.updateMarkers=buildMarkers(station)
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
