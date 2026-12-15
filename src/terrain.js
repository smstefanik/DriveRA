import * as T from 'three'
import {clamp,lerp,length,sample,wrap,roadEdge} from './course.js'
import {object,paint,random} from './graphics.js'

// Distances measured along the racing line. The left and right banks widen
// independently at gravel traps, viewing lawns, and the pit/paddock complex.
export const pitWall=5.85
const widths=[
 [0,13,pitWall],[310,17,pitWall],[440,16,13],[530,18,21],[625,25,31],
 [720,49,38],[800,30,27],[920,14,19],[1080,16,25],[1160,46,38],
 [1240,26,28],[1370,17,28],[1530,13,13],[1640,15,16],[1800,14,12],
 [2050,13,12],[2250,14,17],[2300,20,22],[2360,17,54],[2430,19,27],
 [2550,14,17],[2600,12,12],[2660,16,38],[2720,18,28],[2820,19,23],
 [2930,36,31],[3040,22,24],[3230,16,17],[3315,17,43],[3380,15,27],
 [3430,12,13],[3510,29,23],[3660,41,32],[3840,39,32],[3980,18,22],
 [4140,14,14],[4340,23,27],[4450,13,14],[4650,10,11],[4960,11,12],
 [5100,13,12],[5190,44,16],[5280,22,12],[5420,12,16],[5550,16,34],
 [5640,20,32],[5750,19,25],[5840,43,30],[5920,22,17],[6030,15,14],
 [6160,12,pitWall],[6300,12,pitWall],[length,13,pitWall]
]
export function margin(s,side){
 if(side>0&&pitBarrier(pitDistance(s)))return pitWall
 const d=wrap(s),i=widths.findIndex(row=>row[0]>d),col=side<0?1:2
 const a=widths[i-1],b=widths[i]
 return lerp(a[col],b[col],(d-a[0])/(b[0]-a[0]))
}
export const pitDistance=s=>wrap(s+length/2)-length/2
export const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
export const pitCenter=d=>3+11*smooth((d+545)/146)*smooth((531-d)/170)
export const pitBarrier=d=>d>=-398&&d<=348
export const pitApron=d=>d>=-541&&d<=520
export function pitOuter(d){
 const edge=roadEdge(d)
 return lerp(edge,20.56,smooth((d+545)/146)*smooth((529-d)/180))
}

const spacing=5,n=521,x0=-1300,z0=-1800
const heights=new Float32Array(n*n),dist=new Float32Array(n*n).fill(9999),stations=new Float32Array(n*n)
const px=(x,z)=>Math.round((z-z0)/spacing)*n+Math.round((x-x0)/spacing)
const hill=(x,z,cx,cz,w,l)=>Math.exp(-(((x-cx)/w)**2+((z-cz)/l)**2))
let built=false
function makeHeights(){
 if(built)return
 built=true
 // Project a corridor of the road onto a continuous terrain grid, preserving
 // the plateau at pit level and the wooded ridge between the two valleys.
 for(let s=0;s<length;s+=4){
   const {p,right}=sample(s)
   const mid=px(p.x,p.z)
   for(let j=-38;j<=38;j++)for(let i=-38;i<=38;i++){
     const q=mid+j*n+i,x=x0+q%n*spacing-p.x,z=z0+(q/n|0)*spacing-p.z
     const r=x*x+z*z
     if(r>=dist[q]**2)continue
     const d=Math.sqrt(r),side=Math.sign(x*right.x+z*right.z)
     dist[q]=d;stations[q]=s
     const flat=margin(s,side)+6
     let rise=smooth((d-flat)/37)*3.2
     if(s>2170&&s<2640&&side>0)rise+=10*smooth((d-flat)/47)
     if(s>4340&&s<5290&&side>0)rise+=15*smooth((d-flat)/60)
     if(s>3400&&s<4000&&side<0)rise+=6*smooth((d-flat)/45)
     if(Math.abs(pitDistance(s))<520&&side>0)rise=0
     if(s>2750&&s<3390&&side>0)rise*=.25
     heights[q]=p.y+rise
   }
 }
 const field=new Float32Array(n*n),roadbed=heights.slice()
 for(let q=0;q<n*n;q++){
   const x=x0+q%n*spacing,z=z0+(q/n|0)*spacing
   const rolls=7*Math.sin(x*.021+z*.009)+5*Math.cos(x*.033-z*.018)+7*Math.sin(z*.035)
   const base=24+rolls+14*hill(x,z,-420,-65,450,280)-20*hill(x,z,350,-896,720,420)
   heights[q]=lerp(heights[q],base,smooth((dist[q]-72)/115))
   field[q]=heights[q]
 }
 // Relax transitions across ridgelines while keeping road edges fixed.
 for(let k=0;k<56;k++){
   for(let q=n+1;q<n*(n-1)-1;q++){
     const blend=smooth((dist[q]-9)/38)
     if(blend)field[q]=lerp(heights[q],(heights[q-1]+heights[q+1]+heights[q+n]+heights[q-n])*.25,blend)
   }
   heights.set(field)
 }
 for(let q=0;q<n*n;q++){
   if(dist[q]<70){
     const s=stations[q],f=sample(s),dx=x0+q%n*spacing-f.p.x,dz=z0+(q/n|0)*spacing-f.p.z
     const side=Math.sign(dx*f.right.x+dz*f.right.z)
     const width=side>0&&pitApron(pitDistance(s))?Math.max(22,margin(s,side)):margin(s,side)
     const fade=smooth((dist[q]-width-3)/14)
     heights[q]=lerp(roadbed[q]-.37,heights[q]-.12,fade)
   }
   const border=Math.min(q%n,n-q%n-1,q/n|0,n-1-(q/n|0))
   heights[q]=lerp(-23,heights[q],smooth(border/34))
 }
}
export function groundAt(x,z){
 const u=clamp((x-x0)/spacing,0,n-1.001),v=clamp((z-z0)/spacing,0,n-1.001)
 const i=Math.floor(u),j=Math.floor(v),q=j*n+i,a=u-i,b=v-j
 return a+b<=1?heights[q]*(1-a-b)+heights[q+1]*a+heights[q+n]*b:
   heights[q+n+1]*(a+b-1)+heights[q+n]*(1-a)+heights[q+1]*(1-b)
}
const roads=[
 [[720,-950],[885,-720],[917,-386],[905,100],[858,216],[522,274],[0,283],[-820,278],[-960,162]],
 [[-980,180],[-954,-390],[-919,-651],[-900,-1240]],
 [[870,117],[630,113],[378,122],[300,54],[285,-117],[370,-150],[502,-178],[570,-271],[554,-438],[493,-511],[440,-524],[425,-646],[354,-695]],
 [[-880,-538],[-648,-590],[-423,-564],[-236,-516],[-212,-400],[-188,-268],[-121,-196],[0,-139],[285,-117]],
 [[-746,-278],[-584,-268],[-432,-211],[-386,-99],[-258,-92],[-60,-123],[160,-145],[283,-201],[318,-295],[372,-330],[418,-450]],
 [[-236,-516],[-192,-670],[-195,-779],[-193,-913],[-174,-1046],[-193,-1181]],
 [[-361,-902],[-308,-830],[-194,-854],[-44,-933],[26,-901],[92,-799]],
 [[-800,88],[-551,114],[-250,126],[-213,57],[-8,64],[124,75],[287,54]],
 [[-453,95],[-524,27],[-560,-160],[-581,-265]],
 [[-328,-27],[-329,-121],[-210,-132],[-210,-21]],
 [[476,-63],[639,-102],[775,-90],[873,29]]
]
const paved=[[-300,-127,495,102],[-238,-176,235,55],[-57,-203,92,38],[161,-105,101,80],[471,-107,103,68],[511,-302,36,38],[13,-708,145,50]]
const kart=[[42,-846],[10,-875],[-24,-900],[-51,-918],[-62,-901],[-22,-851],[37,-793],[66,-757],[102,-739],[147,-737],[171,-755],[157,-775],[109,-775],[81,-788],[85,-810],[103,-827],[121,-807],[155,-794],[187,-789],[207,-811],[184,-834],[142,-863],[113,-878],[87,-870],[71,-885],[86,-907],[68,-923],[44,-917],[53,-882],[63,-858],[46,-839],[10,-820]]
function nearRoad(x,z){
 for(const line of roads)for(let i=1;i<line.length;i++){
   const [a,b]=line[i-1],dx=line[i][0]-a,dz=line[i][1]-b
   const t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1)
   if((a+t*dx-x)**2+(b+t*dz-z)**2<81)return true
 }
 return false
}
export function landscape(scene){
 makeHeights()
 const rand=random(1839),trees=[]
 // Sparse oak groves and camping lawns give way to heavy tree cover
 // along Kettle Bottoms, the Carousel perimeter, and Canada Corner.
 for(let z=-1430;z<400;z+=9)for(let x=-1070;x<1070;x+=9){
   const X=x+rand()*8,Z=z+rand()*8,q=px(X,Z),d=dist[q],s=stations[q]
   const r=rand()
   if(d<margin(s,1)&&d<margin(s,-1))continue
   const f=sample(s),side=(X-f.p.x)*f.right.x+(Z-f.p.z)*f.right.z>0?1:-1
   if(d<margin(s,side)+7)continue
   if(X>-490&&X<306&&Z>-240&&Z<72||X>260&&X<750&&Z>-432&&Z<145||
      X>-160&&X<290&&Z<-541&&Z>-962||X<-472&&Z<-65&&Z>-436&&X>-723&&rand()>.08)continue
   if(paved.some(([a,b,w,h])=>X>a-8&&X<a+w+8&&Z>b-8&&Z<b+h+8))continue
   const forest=s>4370&&s<5360||s>3490&&s<4230&&side<0||s>1690&&s<2190&&side>0
   const patch=Math.sin(X*.029+Z*.018)+Math.sin(Z*.047)+Math.cos(X*.056-Z*.008)
   const clear=d<82&&(s<850||s>5550||s>1040&&s<1630||s>2190&&s<3530||s>3540&&s<4050&&side>0)
   if(r>(forest&&d<146?.9:clear?.035:patch>.1?.77:.065)||nearRoad(X,Z))continue
   if(d<62&&[702,1165,2358,2908,3314,5839].some(a=>Math.abs(a-s)<80))continue
   if(s>5050&&s<5350&&d<margin(s,side)+22)continue
   trees.push({x:X,z:Z,h:10+rand()*12,tint:.65+rand()*.49})
 }
 const size=(n-1)*spacing
 const map=paint(3072,3072,(c,w)=>{
   c.scale(w/size,w/size);c.translate(-x0,-z0)
   c.fillStyle='#849846';c.fillRect(x0,z0,size,size)
   for(let i=0;i<36000;i++){
     c.fillStyle=rand()<.5?'#62713924':'#b5b96920'
     c.beginPath();c.ellipse(x0+rand()*size,z0+rand()*size,5+rand()*23,5+rand()*18,0,0,6.29);c.fill()
   }
   c.lineJoin='round';c.lineCap='round'
   function line(points,width,color){
     c.lineWidth=width;c.strokeStyle=color;c.beginPath()
     points.forEach(([x,z])=>c.lineTo(x,z));c.stroke()
   }
   for(const path of roads){line(path,9,'#a7a28b');line(path,6.5,'#797973')}
   for(const [x,z,w,h] of paved){
     c.fillStyle='#818182';c.fillRect(x,z,w,h)
     for(let i=x+5;i<x+w;i+=6){c.fillStyle='#cccac1';c.fillRect(i,z+2,.55,11);c.fillRect(i,z+h-13,.55,11)}
   }
   line([...kart,kart[0]],10,'#c7baa3');line([...kart,kart[0]],7,'#545553')
   for(const {x,z,h} of trees){
     c.fillStyle='#19241169';c.beginPath();c.ellipse(x+4,z+3,h*.52,h*.37,.5,0,6.29);c.fill()
   }
 })
 map.flipY=false
 const geo=new T.PlaneGeometry(size,size,n-1,n-1)
 geo.rotateX(-Math.PI/2);geo.translate(x0+size/2,0,z0+size/2)
 for(let i=0;i<n*n;i++){geo.attributes.position.setY(i,heights[i]);geo.attributes.uv.setY(i,(i/n|0)/(n-1))}
 geo.computeVertexNormals()
 // Chunk the terrain so a driver at ground level draws only nearby tiles.
 const material=new T.MeshLambertMaterial({map})
 for(let row=0;row<n-1;row+=65)for(let col=0;col<n-1;col+=65){
   const tile=new T.BufferGeometry(),indices=[]
   for(const name of ['position','normal','uv'])tile.setAttribute(name,geo.attributes[name])
   for(let j=row;j<row+65;j++)for(let i=col;i<col+65;i++){
     const a=j*n+i;indices.push(a,a+n,a+1,a+n,a+n+1,a+1)
   }
   tile.setIndex(indices)
   tile.boundingSphere=new T.Sphere(new T.Vector3(x0+(col+32.5)*spacing,20,z0+(row+32.5)*spacing),241)
   object(scene,tile,material)
 }
 const rim=object(scene,new T.PlaneGeometry(16000,16000),new T.MeshBasicMaterial({color:0x71834c}),0,-23,0)
 rim.rotation.x=-Math.PI/2;rim.userData.ground=true
 return trees
}

export const isGravel=(s,side)=>[
         [645,810,-1],[1115,1243,-1],[2298,2416,1],[2614,2724,1],[2890,3000,-1],
         [3260,3371,1],[3500,3912,-1],[5140,5260,-1],[5794,5930,-1]
       ].some(([from,to,dir])=>dir===side&&s>=from&&s<to)

// Match the start station used by each rendered strip, including on later laps.
export const trackSegments=3240,stripLength=length/trackSegments
export const curbWidth=.92,gravelEdge=11
export function hasCurb(s,side,k=sample(s).k){
 return side*k>.004||Math.abs(k)<.006&&sample(s-64).k*side<-.007
}
export function pavement(s,side){
 const station=Math.floor(wrap(s)/stripLength)*stripLength
 const d=pitDistance(s)
 if(side>0&&pitApron(d))return {edge:pitOuter(d),gravel:false}
 if(isGravel(station,side))return {edge:gravelEdge,gravel:true}
 return {edge:roadEdge(s)+(hasCurb(station,side)?curbWidth:0),gravel:false}
}
