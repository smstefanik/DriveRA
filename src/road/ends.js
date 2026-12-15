import {crownProfile,crownTrim,tempoProfile} from './ford.js'
import {rearLamps} from './lamps.js'
import {paint} from '../graphics.js'
import {steps,mix,sheet,sides} from '../passat/parts.js'
import {finishEnds,layout} from './skins.js'

function wisconsinPlate(number){
 const texture=paint(1024,512,(c,w,h)=>{
   c.fillStyle='#fafaf6';c.fillRect(0,0,w,h)
   c.strokeStyle='#acafb2';c.lineWidth=5
   c.beginPath();c.roundRect(5,5,w-10,h-10,26);c.stroke()
   c.textAlign='center'
   c.fillStyle='#be2229';c.font='bold 78px Arial'
   c.fillText('WISCONSIN',512,98,484)
   c.font='bold 48px Arial';c.fillText("America’s Dairyland",512,475)
   // Small farm vignette and lake scene flank the red state name.
   c.fillStyle='#ca302a'
   c.fillRect(112,69,80,39);c.fillRect(81,52,23,56)
   c.fill(new Path2D('M104 70 L132 45 L166 45 L201 70 Z M81 52 Q92 28 104 52 Z'))
   c.fillStyle='white';c.fillRect(143,83,19,25)
   c.fillStyle='#f2b631';c.beginPath();c.arc(868,69,30,0,2*Math.PI);c.fill()
   c.strokeStyle='#183863';c.lineWidth=5
   c.stroke(new Path2D('M794 55 Q807 51 817 63 Q822 49 838 47 M897 77 Q910 71 919 84 Q928 72 942 74'))
   c.fillStyle='#183863';c.fillRect(41,109,942,6);c.fillRect(41,120,942,3)
   c.font='bold 281px Arial';c.fillStyle='#101216'
   c.fillText(number,512,374,936)
   for(const x of [194,830])for(const y of [28,484]){
     c.fillStyle='#55595e';c.beginPath();c.arc(x,y,11,0,2*Math.PI);c.fill()
     c.fillStyle='#c1c3c5';c.fillRect(x-7,y-2,14,4)
   }
 })
 texture.name='Wisconsin '+number
 return texture
}
// Radius at the corners, depth of the upper fascia, bumper peak and sill tuck.
const profiles={
 passat:[5,.079,.63,.056],odyssey:[5,.087,.65,.081],element:[9,.034,.59,.044],
 camry:[4,.099,.61,.075],tempo:[6,.067,.61,.072],prizm:[5,.073,.56,.069],crown:[10,.047,.69,.04]
}
export function ends(g,spec,body,{edge,bow,section,detail=true,plate=wisconsinPlate(spec.plate||'WI • '+spec.year)}){
 const {id}=spec,[power,rake,peak,tuck]=profiles[id]
 const m=finishEnds(spec,body,plate,detail),cols=detail?64:24
 for(const sign of sides){
   const rear=sign>0,row=section(sign*edge).slice(1).reverse()
   const [,top]=row[0],base=row.at(-1)[1]
   const [start,end]=layout[id].slice(rear?2:0,rear?4:2)
   const profile=id==='crown'?crownProfile[Number(rear)]:id==='tempo'&&!rear?tempoProfile:null
   if(id==='crown')crownTrim(g,spec,top,base,rear,detail,plate)
   // Include every crease of the adjoining side panel at the seam.
   const ts=[...new Set([...(profile?profile.map(([v])=>(v-start)/(end-start)):steps(detail?36:10,t=>t)),...row.map(([,y])=>(top-y)/(top-base))])].sort((a,b)=>a-b)
   function point(u,t){
     const y=mix(top,base,t)
     let i=1
     while(i<row.length-1&&row[i][1]>y)i++
     const [a,b]=row[i-1],[c,d]=row[i]
     const half=mix(a,c,(y-b)/(d-b))
     const curve=.13*u*u+.87*Math.abs(u)**power
     if(profile){
       const v=mix(start,end,t)
       let k=1
       while(k<profile.length-1&&profile[k][0]<v)k++
       const [a,p]=profile[k-1],[b,q]=profile[k]
       const depth=mix(p,q,(v-a)/(b-a))
       return [half*u,y+bow(u)*(1-t)**5,sign*mix(spec.length/2-depth,edge,id==='tempo'?curve:Math.abs(u)**16)]
     }
     const depth=(t<peak?rake*(rear?.76:1)*(1-t/peak)**1.5:tuck*((t-peak)/(1-peak))**2)+.018*(1-t)**25+.015*t**16
     return [half*u,y+bow(u)*(1-t)**5,sign*mix(spec.length/2-depth,edge,curve)]
   }
   const cap=steps(detail?10:3,f=>steps(cols,k=>{
     const [x,y,z]=point(2*k-1,0)
     return [x,y+(profile?.003:.012)*Math.sin(Math.PI*f)*(1-(2*k-1)**2),mix(sign*edge,z,rear?1-f:f)]
   }))
   sheet(g,body,cap)
   const rows=ts.map(t=>steps(cols,k=>point(sign*(1-2*k),t)))
   const uv=sheet(g,m,rows).geometry.attributes.uv
   ts.forEach((t,i)=>{
     const margin=profile?0:(id==='element'?53:12)+(rear?46:52)*(1-t)**8+30*t**7
     for(let j=0;j<=cols;j++)uv.setXY(i*(cols+1)+j,mix(1-margin/1254,margin/1254,j/cols),1-mix(start,end,t)/layout[id][3])
   })
 }
 return {plate,brake:rearLamps(m,id,0x420000)}
}
