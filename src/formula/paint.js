import * as T from 'three'
import {paint,random} from '../graphics.js'
import {finish} from '../passat/parts.js'

export function racePaint(spec,name,map=null){
 const rb=spec.id==='redbull'
 return finish(name,map?0xffffff:spec.color,rb?.218:.304,.3,{map,clearcoat:rb?.94:.64,clearcoatRoughness:.157})
}
const pigment=spec=>'#'+spec.color.toString(16).padStart(6,'0')
export const black=finish('Matte black',0x0a0c11,.66)
export const metal=finish('Titanium',0x808591,.27,.75)
export const yellow=finish('Signal yellow',0xffcc05,.23,.27)
export const red=finish('Racing red',0xf30c32,.24,.25)
export const woven=finish('Carbon twill',0xffffff,.39,.36,{map:paint(256,256,c=>{
 for(let i=-1;i<65;i++)for(let j=-2;j<64;j++){
   c.fillStyle=(i+j)%4<2?'#18191e':'#2c3036'
   c.fillRect(i*4,j*4,4,4)
 }
})})
woven.map.wrapS=woven.map.wrapT=T.RepeatWrapping
woven.map.repeat.set(2,5)
woven.bumpMap=woven.map
woven.bumpScale=.00023
export const carbon=woven.clone()
carbon.name='Carbon composite'
carbon.color.setHex(0xc1c4cb)
carbon.clearcoat=.39
carbon.clearcoatRoughness=.29
export const rubber=finish('Slick compound',0x222227,.84,0,{map:paint(256,256,c=>{
 const rnd=random(891)
 for(let i=0;i<256;i++){
   const v=188+38*rnd()
   c.fillStyle='rgb('+v+','+v+','+v+')';c.fillRect(0,i,256,1)
 }
})})
function disk(c,x,y,r,color){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
}
function bull(c,x,y,k){
 c.save();c.translate(x,y);c.scale(k,k)
 disk(c,0,0,142,'#ffcb00')
 const shape=new Path2D('M-264 7 Q-230 28 -201 -3 L-169 -20 Q-155 -70 -104 -74 L-38 -60 Q12 -78 67 -73 L119 -98 L174 -94 L224 -132 L207 -111 L149 -74 L106 -70 L149 -55 L195 -68 L247 -110 Q298 -104 322 -146 Q322 -106 255 -96 L212 -45 L138 -21 L93 14 L28 24 L-24 13 L-3 46 L-22 81 L-65 119 L-103 119 L-91 100 L-47 60 L-57 40 L-102 61 L-144 67 L-200 45 L-181 25 Q-230 49 -264 7 Z')
 c.lineWidth=8;c.strokeStyle='#ffd84d';c.stroke(shape)
 c.fillStyle='#ed0035';c.fill(shape)
 c.fillStyle='#ffdf55';c.fillRect(-168,12,14,6)
 c.restore()
}
// The texture is projected longitudinally onto each side of the fairings.
export function livery(spec,engine,side){
 const rb=spec.id==='redbull'
 const map=paint(1536,512,(c,w,h)=>{
   c.fillStyle=rb||engine?pigment(spec):'#10131a';c.fillRect(0,0,w,h)
   c.save()
   if(side>0){c.translate(w,0);c.scale(-1,1)}
   if(rb){
     c.fillStyle='#081952'
     c.fill(new Path2D('M0 400 Q430 435 1536 122 L1536 512 H0Z'))
     c.fillStyle='#ed0036'
     c.fill(new Path2D('M0 445 Q510 480 1536 137 Q568 506 0 497 Z'))
     if(engine){c.save();c.translate(608,221);c.scale(1.27,.73);bull(c,0,0,1.33);c.restore()}
   }else{
     c.fillStyle=engine?'#12151b':pigment(spec)
     c.fill(new Path2D(engine?'M0 493 Q613 401 1536 52 V512 H0Z':'M0 0 H1536 V356 Q878 146 0 108Z'))
     c.strokeStyle='#31dfce';c.lineWidth=10
     c.stroke(new Path2D(engine?'M0 493 Q613 401 1536 52':'M0 108 Q878 146 1536 356'))
     if(engine){
       c.save();c.translate(0,69);c.scale(1,.64);disk(c,415,185,105,'#e81724');disk(c,553,185,105,'#ffbe08')
       c.fillStyle='#ff6711';c.beginPath();c.arc(415,185,105,-.855,.855);c.arc(553,185,105,2.287,3.997);c.fill();c.restore()
     }
   }
   c.restore()
   c.textAlign='center';c.textBaseline='middle';c.fillStyle='white'
   if(engine){
     c.font='italic 1000 166px Arial'
     c.fillStyle=rb?'#ffffff':'#12151b'
     c.fillText(spec.number,side<0?1017:519,123)
   }else{
     c.font=rb?'bold 171px Arial':'italic bold 156px Arial'
     c.fillText(rb?'O R A C L E':'McLaren',side<0?542:994,254,749)
   }
 })
 return racePaint(spec,spec.team+' graphics',map)
}
export function tirePrint(){
 const map=paint(768,768,c=>{
   c.translate(384,384)
   c.strokeStyle='#ffcf16';c.lineWidth=6
   for(const r of [276,338]){
     c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()
   }
   c.fillStyle='#ffcf16';c.textAlign='center';c.font='italic bold 47px Arial'
   for(const word of ['P I R E L L I','P   Z E R O']){
     c.save();c.rotate(-(word.length-1)*.057)
     for(const ch of word){c.fillText(ch,0,-291);c.rotate(.114)}
     c.restore();c.rotate(Math.PI)
   }
 })
 return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})
}
export function nosePrint(spec){
 const rb=spec.id==='redbull'
 const map=paint(384,1536,c=>{
   c.fillStyle=pigment(spec);c.fillRect(0,0,384,1536)
   c.fillStyle=rb?'#ffca00':'#181a23'
   c.fill(new Path2D('M0 0 H384 V412 L192 554 L0 412 Z'))
   c.textAlign='center';c.textBaseline='middle'
   c.fillStyle=rb?'#e60132':'#ff7600';c.font='bold italic 96px Arial'
   c.fillText(rb?'Red Bull':'McLaren',192,270,338)
   c.fillStyle=rb?'#fff':'#13151d';c.font='italic bold 315px Arial'
   c.fillText(spec.number,192,806,350)
   c.font='bold 96px Arial';c.fillText(rb?'ORACLE':'OKX',192,1145,339)
   if(!rb){disk(c,142,1366,73,'#ec1029');disk(c,241,1366,73,'#ffcf11')}
   else bull(c,184,1360,.47)
 })
 return racePaint(spec,'Nose graphics',map)
}
