import {neighborHouse} from './neighbors.js'
import {streetCar} from './street.js'
import * as T from 'three'
import {box,object,paint,random,sign} from './graphics.js'
import {daylight} from './world.js'
import {buildings,streets,closures,bulbs,nearest,home,apron,neighbors} from './brookfield.js'

// Draw the connected pavement in one layer so junctions follow the same
// terrain as lawns and driveways, without seams or overlapping triangles.
function landscape(scene,{terrainHeight,trees,drives}){
 const rng=random(144)
 const map=paint(4096,4096,(c,w,h)=>{
   c.scale(w/1040,h/960);c.translate(640,560)
   c.fillStyle='#849955';c.fillRect(-640,-560,1040,960)
   for(let i=0;i<11000;i++){
     c.fillStyle=rng()<.5?'#46572918':'#d9df8919'
     c.beginPath();c.arc(rng()*1040-640,rng()*960-560,rng()*13,0,Math.PI*2);c.fill()
   }
   c.lineCap=c.lineJoin='round'
   function line(points,width,color){
     c.beginPath()
     for(const [x,z] of points)c.lineTo(x,z)
     c.strokeStyle=color;c.lineWidth=width;c.stroke()
   }
   for(const [x,z,u,v] of drives)line([[x,z],[x+u,z+v]],5,rng()<.55?'#908d83':'#bdb7a9')
   for(const {walk} of neighbors.values())if(walk.length)line(walk,1.16,'#c9c0b1')
   line(apron,5.6,'#cec6b5')
   line(apron.slice(0,3),8.4,'#cec6b5')
   line([[-301,99.4],apron.at(-1)],5.6,'#898581')
   line([[-290,94],[-289,85],[-284,73]],1.1,'#c6bda8')
   for(const [size,color] of [[.6,'#bbb7a8'],[0,'#52555a'],[-.55,'#64676b']]){
     for(const [,points] of streets)line(points,8.4+size,color)
     for(const [x,z] of bulbs)line([[x,z],[x+.1,z]],22+size,color)
   }
   for(const road of [[[278,-550],[284,400]],[[-640,-502],[400,-510]]]){
     line(road,17,'#56585b');line(road,.3,'#efba58')
   }
   c.fillStyle='#17232370'
   for(const [x,z,w,d,a] of buildings){
     c.save();c.translate(x+3,z+2);c.rotate(-a);c.fillRect(-w/2,-d/2,w,d);c.restore()
   }
   for(const [x,z,h] of trees){
     const u=x+h*.65,v=z+h*.4,r=h*.45
     const shade=c.createRadialGradient(u,v,0,u,v,r)
     shade.addColorStop(0,'#0e1c1c88');shade.addColorStop(.75,'#18251e55');shade.addColorStop(1,'#18251e00')
     c.fillStyle=shade;c.fillRect(u-r,v-r,2*r,2*r)
   }
 })
 // Extend one extra row beyond the survey so high flights see a grassy
 // horizon. Keep the original four-metre grid and UVs inside the map.
 const ground=new T.PlaneGeometry(1048,968,262,242).rotateX(-Math.PI/2).translate(-120,0,-80)
 const pos=ground.attributes.position
 for(let i=0;i<pos.count;i++){
   let x=pos.getX(i),z=pos.getZ(i)
   if(x< -640||x>400)x+=Math.sign(x)*4200
   if(z< -560||z>400)z+=Math.sign(z)*4200
   pos.setXYZ(i,x,terrainHeight(x,z),z)
   ground.attributes.uv.setXY(i,(x+640)/1040,(400-z)/960)
 }
 ground.computeVertexNormals()
 const material=new T.MeshLambertMaterial({map})
 material.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     vec2 outside=max(abs(vMapUv-.5)-.5,0.);
     float fade=smoothstep(0.,.015,length(outside));
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.315,.09),fade);
     vec2 cell=floor(vMapUv*33000.);
     float grain=fract(52.982*fract(dot(cell,vec2(.06711,.00584))));
     diffuseColor.rgb*=1.+(grain-.5)*.31*smoothstep(0.,.09,gl_FragCoord.w);
   `)
 }
 object(scene,ground,material)
}

// Hipped roof with a short ridge along local X.
function hipRoof(){
 const a=[-.5,0,-.5],b=[.5,0,-.5],c=[.5,0,.5],d=[-.5,0,.5]
 const l=[-.19,1,0],r=[.19,1,0]
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([a,l,b,l,r,b,b,r,c,c,r,d,r,l,d,d,l,a,a,b,c,a,c,d].flat(),3))
 geo.computeVertexNormals()
 return geo
}

function mailboxes(scene,map){
 const parts=[
   [0x86654c,0,.56,0,.13,1.12,.13],
   [0x98744e,0,1,.11,.13,.12,.64],
   [0x30343a,0,1.18,.12,.28,.26,.56],
   [0xbec3c2,0,1.22,.405,.13,.04,.02],
   [0xc73e24,.155,1.3,.14,.035,.18,.09]
 ]
 const matrix=new T.Matrix4(),tilt=new T.Matrix4(),axis=new T.Vector3()
 const boxes=map.mailboxes
 const pieces=parts.map(([color,x,h,z,w,b,d])=>{
   const geo=new T.BoxGeometry(w,b,d).translate(x,h,z)
   const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial({color}),boxes.length)
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   scene.add(mesh)
   return mesh
 })
 const previous=[]
 scene.userData.updateMailboxes=({fallen=[]})=>{
   let changed=false
   boxes.forEach(({x,z,yaw},i)=>{
     const hit=fallen[i],angle=hit?.tilt??0
     if(previous[i]===angle)return
     previous[i]=angle
     matrix.makeRotationY(yaw)
     if(hit){
       axis.set(Math.cos(hit.angle),0,-Math.sin(hit.angle))
       matrix.premultiply(tilt.makeRotationAxis(axis,angle))
     }
     matrix.setPosition(x,map.surface(x,z)+.13*Math.sin(angle),z)
     for(const mesh of pieces)mesh.setMatrixAt(i,matrix)
     changed=true
   })
   if(changed)for(const mesh of pieces)mesh.instanceMatrix.needsUpdate=true
 }
}

// The low living wing faces Crestview. The garage door faces out of the
// short end of the building, under a separate roof beyond the upper floor.
function cornerHouse(part,hip,leaves){
 const brick=0xb9906c,trim=0x604637,glass=0x394746,roof=0x805f52
 function cap(u,h,w,d){
   part(trim,u,h,0,w+.9,.18,d+.95)
   part(roof,u,h+.09,0,w+1,1.5,d+1,hip)
 }
 function window(u,h,w,t=-5.18){
   part(trim,u,h,t,w+.22,1.48,.17)
   part(glass,u,h,t-.1,w,1.29,.08)
   part(0xd8c8ab,u,h,t-.16,.07,1.32,.06)
   part(0xe2d6bc,u,h-.77,t,w+.36,.1,.42)
 }
 // Leave a full-depth bay behind the south opening.
 part(brick,3.46,.98,0,16.58,4.1,10.2)
 for(const f of [-1,1])part(brick,-8.29,.98,f*4.035,6.92,4.1,2.13)
 part(brick,-11.65,2.78,0,.2,.56,5.96)
 part(0xc6bda8,-8.29,2.95,0,6.92,.11,5.96)
 part(0x99958d,-8.31,-.055,0,7,.17,6)
 part(0xc2b8a3,-4.86,1.3,0,.12,2.64,5.95)
 cap(7.05,3.02,9.4,10.2)
 cap(-8.95,3.02,5.6,10.2)
 part(0xd6d2bd,-1.9,3.79,0,10.5,2.86,10.55)
 for(let u=-7;u<3.35;u+=.21)part(0xb9b5a1,u,3.85,-5.29,.028,2.65,.05)
 part(trim,-1.9,2.42,0,10.7,.12,10.66)
 cap(-1.9,5.25,10.5,10.55)
 part(brick,3.63,4.9,.15,1,3.35,1.25)
 part(trim,3.63,6.6,.15,1.15,.16,1.44)
 for(const u of [-5.3,1.65])window(u,4.03,1.64,-5.35)
 window(-.3,1.35,2.22)
 for(const t of [-3.12,2.74]){
   part(trim,-7.22,4.07,t,.16,1.33,2)
   part(glass,-7.32,4.07,t,.06,1.16,1.8)
   part(trim,-7.37,4.07,t,.06,1.16,.07)
 }
 part(trim,8,1.48,-5.16,4.9,2.44,.18)
 for(let i=-1;i<=1;i++)part(0x65736e,8+1.56*i,1.48,-5.28,1.45,2.28,.08)
 for(const i of [-1,1]){
   part(0x485128,4.49+i*.49,1.12,-5.19,.95,2.24,.21)
 }
 for(const t of [-4,4])part(0x344d24,-12.15,1.86,t,.74,2.48,.82,leaves)
 for(let i=0;i<14;i++)part(0x4e6d35,i<8?i-6:6+(i-8),.39,-5.97,.91,.68,.86,leaves)
}

// Local X runs into the garage. Five linked panels follow vertical rails,
// a quarter-circle bend, then a horizontal track above the parked cars.
function homeGarage(scene,map){
 const [x,z,,,angle]=home
 const garage=new T.Group()
 garage.position.set(x,map.surface(x,z),z)
 garage.rotation.y=angle
 scene.add(garage)
 // Keep the underlying lawn below the slab. Follow the wheel surface
 // down the short concrete ramp where the slab meets the sloping apron.
 const ramp=new T.PlaneGeometry(3.25,6,4,6).rotateX(-Math.PI/2).translate(-13.375,0,0)
 const vertices=ramp.attributes.position
 for(let i=0;i<vertices.count;i++){
   const point=map.world(vertices.getX(i),vertices.getZ(i))
   vertices.setY(i,map.surface(point.x,point.z)-garage.position.y-.012)
 }
 ramp.computeVertexNormals()
 object(garage,ramp,new T.MeshLambertMaterial({color:0xb5afa3}))
 const inside=new T.Group()
 garage.add(inside)
 const panels=[]
 for(let i=0;i<5;i++){
   const panel=new T.Group()
   garage.add(panel)
   box(panel,0x493428,0,0,0,.082,.502,5.92)
   for(let j=-2;j<=2;j++)box(panel,0x785440,-.05,0,j*1.17,.035,.415,1.11)
   panels.push(panel)
 }
 const gold=new T.MeshStandardMaterial({color:0xffcc55,metalness:.43,roughness:.29})
 for(const f of [-1,1]){
   const u=4.49+f*.49
   box(garage,gold,u,.22,-5.31,.88,.29,.034)
   box(garage,gold,4.49+f*.15,1.08,-5.32,.09,.22,.045)
   object(garage,new T.SphereGeometry(.072,12,8),gold,4.49+f*.15,1.1,-5.395)
   for(const h of [.59,1.64])box(garage,0x35401e,u,h,-5.305,.68,h<1?.32:.88,.032)
 }
 const parked=[]
 for(const {id,u,t,rotation,spec} of map.bays){
   const {root}=streetCar(spec,false)
   root.position.set(u,.045,t)
   root.rotation.y=rotation
   inside.add(root)
   const shadow=box(inside,0x64615b,u,.037,t,spec.length*.88,.01,spec.width*.95)
   parked.push({id,root,shadow})
   box(inside,new T.MeshBasicMaterial({color:0xfff6ce}),-8.7,2.88,t,2.3,.06,.21)
 }
 const light=new T.PointLight(0xfff2df,19,8)
 light.position.set(-11.35,2.29,0)
 garage.add(light)
 const radius=.44,arc=radius*Math.PI/2
 function rail(s){
   const theta=T.MathUtils.clamp((s-2.16)/radius,0,Math.PI/2)
   return [-11.85+radius*(1-Math.cos(theta))+Math.max(0,s-2.16-arc),
     Math.min(s,2.16)+radius*Math.sin(theta)]
 }
 scene.userData.updateGarage=({garageLift=0,spec})=>{
   for(const {id,root,shadow} of parked)root.visible=shadow.visible=id!==spec?.id
   inside.visible=garageLift>0||parked.some(car=>car.id===spec?.id)
   light.intensity=inside.visible?19:0
   panels.forEach((panel,i)=>{
     const s=garageLift*2.88+i*.5
     const [a,b]=rail(s),[c,d]=rail(s+.5)
     panel.position.set((a+c)/2,(b+d)/2,0)
     panel.rotation.z=-Math.atan2(c-a,d-b)
   })
 }
}

// Tile the surface in metres, even on differently scaled instances. Each
// finish shares one grayscale texture, tinted by the individual house color.
function finishMaterial(kind){
 const rng=random(47),map=paint(512,512,c=>{
   c.fillStyle=kind==='clapboard'?'#898989':'#dddddd'
   c.fillRect(0,0,512,512)
   const rows=kind==='brick'?24:kind==='stone'?10:12
   for(let j=0;j<rows;j++){
     const h=512/rows,y=j*h
     if(kind==='clapboard'){
       const gradient=c.createLinearGradient(0,y,0,y+h)
       gradient.addColorStop(0,'#b6b6b6');gradient.addColorStop(.16,'#eeeeee');gradient.addColorStop(1,'white')
       c.fillStyle=gradient;c.fillRect(0,y,512,h-1)
     }else{
       const w=kind==='brick'?512/9:512/(4+j%3)
       for(let x=-(j%2)*w/2;x<512;x+=w){
         const shade=Math.round(216+rng()*39)
         c.fillStyle='rgb('+[shade,shade,shade]+')'
         c.fillRect(x+1,y+1,w-2,h-2)
         c.fillStyle='#0002';c.fillRect(x+1,y+1,w-2,1.5)
       }
     }
   }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping
 const material=new T.MeshLambertMaterial({map})
 material.onBeforeCompile=shader=>{
   shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
     #include <uv_vertex>
     vec3 size=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
     vec2 span=abs(normal.x)>.5?size.zy:abs(normal.y)>.5?size.xz:size.xy;
     vMapUv=uv*span/2.1;
   `)
 }
 return material
}

export function suburb(scene,map){
 const sky=daylight(scene),rng=random(364),y=map.surface
 scene.fog.density=.004
 landscape(scene,map)
 mailboxes(scene,map)
 homeGarage(scene,map)
 const hip=hipRoof()
 const groups=new Map(),dummy=new T.Object3D()
 const cube=new T.BoxGeometry(),trunk=new T.CylinderGeometry(.65,1,1,7)
 const leaves=new T.DodecahedronGeometry(1),pine=new T.ConeGeometry(1,1,9)
 const shape=new T.Shape()
 shape.moveTo(-.5,0);shape.lineTo(0,1);shape.lineTo(.5,0);shape.closePath()
 const roof=new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false}).translate(0,0,-.5).rotateY(Math.PI/2)
 const gable=roof.clone().rotateY(Math.PI/2)
 const fan=new T.Shape()
 fan.absarc(0,0,.5,0,Math.PI,false)
 fan.closePath()
 const arch=new T.ExtrudeGeometry(fan,{depth:1,bevelEnabled:false,curveSegments:8}).scale(1,2,1).translate(0,0,-.5)
 const parts={roof,hip,gable,leaves,arch,knob:new T.IcosahedronGeometry(1)}
 const finishes=new Map()
 for(const name of ['brick','stone','clapboard']){
   parts[name]=cube.clone()
   finishes.set(parts[name],finishMaterial(name))
 }
 function put(geo,color,x,h,z,w,b,d,a=0){
   // Batch by block so offscreen trees and facades can be culled.
   const block=Math.floor(x/160)+100*Math.floor(z/160)
   if(!groups.has(block))groups.set(block,new Map())
   const batch=groups.get(block)
   if(!batch.has(geo))batch.set(geo,[])
   dummy.position.set(x,h,z);dummy.rotation.y=a;dummy.scale.set(w,b,d);dummy.updateMatrix()
   batch.get(geo).push([dummy.matrix.clone(),new T.Color(color)])
 }
 const pick=values=>values[Math.floor(rng()*values.length)]
 for(const house of buildings){
   const [x,z,w,d]=house,profile=neighbors.get(house),a=profile?.angle??house[4]
   const c=Math.cos(a),s=Math.sin(a)
   const level=(u,t)=>y(x+u*c+t*s,z-u*s+t*c)
   const base=profile?level(profile.entry,profile.face+.6):y(x,z)
   function part(color,u,v,t,width,height,depth,geo=cube){
     put(geo,color,x+u*c+t*s,base+v,z-u*s+t*c,width,height,depth,a)
   }
   if(profile){
     neighborHouse(part,{...profile,grade:(u,t)=>level(u,t)-base},parts)
     continue
   }
   if(house===home){
     cornerHouse(part,hip,leaves)
     continue
   }
   // Remaining footprints belong to the commercial strip on Capitol.
   const wall=pick([0xc1ac96,0x9c6750,0xc4b9aa])
   part(wall,0,1.65,0,w,6.3,d,parts.brick)
   part(0x474643,0,4.78,0,w+.55,.32,d+.55)
   for(const f of [-1,1]){
     for(let u=-w/2+2;u<w/2-1;u+=3.2){
       part(0xede2d1,u,1.78,f*(d/2+.04),2.78,2.71,.13)
       part(0x394d55,u,1.78,f*(d/2+.12),2.59,2.52,.09)
     }
   }
 }
 for(const [x,z,h,foliage] of map.trees){
   const base=y(x,z)
   put(trunk,0x604934,x,base+h*.28,z,.35,h*.62,.35)
   if(!foliage&&rng()<.2){
     for(let i=0;i<3;i++){
       const r=h*(.23-i*.042)
       put(pine,0x2a5138,x,base+h*(.41+.18*i),z,r,h*.54,r,i)
     }
   }else{
     const color=foliage??pick([0x487234,0x638538,0x42612e,0x799840,0x345e36])
     for(let i=0;i<4;i++){
       const r=h*(.23+rng()*.09),a=i*2.1
       put(leaves,color,x+Math.cos(a)*h*.14,base+h*(.5+i*.085),z+Math.sin(a)*h*.14,r,r*1.14,r,a)
     }
   }
 }
 for(const [x,z,w,,angle] of closures){
   const c=Math.cos(angle),s=Math.sin(angle)
   function board(u,h,width,height,color){
     const a=x+c*u,b=z-s*u
     put(cube,color,a,y(a,b)+h,b,width,height,.45,angle)
   }
   for(let i=-7;i<=7;i+=2){
     board(i,.83,.17,1.8,0x43474a);board(i,.12,.94,.24,0x343639)
     board(i,1.84,.28,.27,0xff9700)
   }
   for(let i=0;i<32;i++)for(const h of [.68,1.32]){
     board((i+.5)*w/32-w/2,h,w/32,.38,i%2?0xff5e00:0xffffff)
   }
   const face=angle?-Math.PI/2:0
   sign(scene,'ROAD CLOSED','#161719','#fffefa',x-.38*s,y(x,z)+1.95,z+.38*c,3.8,.69).rotation.y=face
 }
 // Named intersections, with a green street blade facing each approach.
 const junctions=new Map()
 for(const [name,points] of streets)if(name)for(const point of points){
   const key=point.join()
   if(!junctions.has(key))junctions.set(key,new Set())
   junctions.get(key).add(name)
 }
 for(const [key,names] of junctions)if(names.size>1){
   const [x,z]=key.split(',').map(Number)
   const [a,b]=[[6,6],[-6,6],[6,-6],[-6,-6]].map(([u,v])=>[x+u,z+v]).sort(([u,v],[i,j])=>nearest(i,j).d-nearest(u,v).d)[0]
   const base=y(a,b)
   put(trunk,0xaab2b3,a,base+1.6,b,.066,3.2,.066)
   let i=0
   for(const name of names){
     const blade=sign(scene,name,'white','#176144',a,base+2.68+i*.44,b,2.85,.41)
     blade.rotation.y=i++*Math.PI/2
     const back=blade.clone();back.rotateY(Math.PI);scene.add(back)
   }
 }
 const material=new T.MeshLambertMaterial()
 for(const batch of groups.values())for(const [geometry,items] of batch){
   const mesh=new T.InstancedMesh(geometry,finishes.get(geometry)??material,items.length)
   items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
   scene.add(mesh)
 }
 return sky
}
