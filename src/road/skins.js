import {drawCrown,drawTempo} from './ford.js'
import * as T from 'three'
import images from './texture-images.js'
import {paint} from '../graphics.js'

// Source pixels. Front and rear vertical extents, dashboard top, instrument
// opening, rear plate rectangle and wheel crop (left, top, width, height).
export const layout={
 passat: [4,399,424,855,896,148,448,[505,517,245,117],[1,5,413,416]],
 odyssey:[2,399,422,824,852,134,413,[517,509,218,108],[416,5,414,416]],
 element:[2,402,422,854,884,151,459,[518,608,220,109],[834,5,418,416]],
 camry:  [3,397,425,826,857,144,452,[508,523,240,121],[0,423,415,420]],
 tempo:  [4,407,432,837,873,144,468,[510,527,230,126],[416,423,416,420]],
 prizm:  [3,401,422,827,870,118,451,[501,513,252,122],[835,423,418,420]],
 crown:  [16,405,442,823,891,142,442,[526,525,202,86],[1,844,414,410]],
 formula:[[414,891,416,303]],redbull:[[836,899,418,294]]
}
const sources=new Map()
function load(id){
 if(!sources.has(id)){
   const img=new Image()
   img.src=images[id]
   sources.set(id,{img,ready:img.decode()})
 }
 return sources.get(id)
}
export async function prepareSkins(spec){
 if(spec.id==='atlas')return
 await Promise.all([load('wheelGrid').ready,spec.year&&load(spec.id).ready])
}
function crop(id,[x,y,w,h]){
 const {img,ready}=load(id)
 const texture=paint(w,h,c=>{
   const draw=()=>c.drawImage(img,x,y,w,h,0,0,w,h)
   if(img.naturalWidth)draw()
   else ready.then(()=>{draw();texture.needsUpdate=true})
 })
 return texture
}
export const wheelMap=id=>crop('wheelGrid',layout[id].at(-1))
export const dashboardMap=id=>crop(id,[17,layout[id][4],1220,1244-layout[id][4]])

// Protect chrome, lettering, lamps and grille openings from body tint.
// x is measured from the centreline. y is in the full 1254 px sheet.
const trim={
 passat:(x,y,rear)=>rear?Math.hypot(x,y-466)<39||y>459&&y<594&&x>315+(y-505)*.56&&y>505-(x-315)*.19:
   y>68-43*(x/600)**4&&y<191-57*(x/600)**3||y>280&&y<339&&x>454&&x<567,
 odyssey:(x,y,rear)=>rear?Math.hypot(x,y-466)<33||y>451&&y<579&&x>234+(y-464)*.54:
   y<202&&y>65-64*(x/600)**4&&y<200-65*(x/600)**3,
 element:(x,y,rear)=>rear?y>743||y>456&&y<697&&x>467||y>519&&y<602||Math.hypot(x,y-462)<28:y>48&&x<550||y>181,
 camry:(x,y,rear)=>rear?y>487&&y<574&&(x>144||y<515):y>50+34*(1-(x/600)**2)&&y<164-16*(x/600)**2,
 tempo:(x,y,rear)=>rear?y>512&&y<642&&x>201||Math.hypot(x,y-473)<38:true,
 prizm:(x,y,rear)=>rear?y>484&&y<617&&x>245:y>69&&y<177,
 crown:(x,y,rear)=>rear?x>450||y>=495&&y<=625||y>=646:y>=32
}
export function finishEnds(spec,body,plate,detail){
 const {id,color}=spec,[,,rearStart,end,,,,rect]=layout[id]
 const scale=detail?1:3,w=1254/scale,h=Math.round(end/scale)
 const material=body.clone()
 material.name=spec.name+' grille, lenses and bumper'
 material.color.setHex(0xffffff)
 const {img,ready}=load(id)
 const map=material.map=paint(w,h,()=>{})
 const lens=material.emissiveMap=paint(w,h,()=>{})
 if(detail){
   material.normalMap=paint(w,h,()=>{})
   material.normalMap.colorSpace=T.NoColorSpace
   material.roughnessMap=paint(w,h,()=>{})
   material.roughnessMap.colorSpace=T.NoColorSpace
   material.roughness=1
 }
 function build(){
   const c=map.image.getContext('2d')
   if(id==='crown'){
     c.save();c.scale(1/scale,1/scale);drawCrown(c,color);c.restore()
   }else{
     c.drawImage(img,0,0,w,w)
     if(id==='tempo'){
       c.save();c.scale(1/scale,1/scale);drawTempo(c,color);c.restore()
     }
   }
   const pixels=c.getImageData(0,0,w,h),p=pixels.data
   const lights=c.createImageData(w,h),surface=c.createImageData(w,h)
   const heights=new Float32Array(w*h),mask=trim[id]
   for(let i=0;i<w*h;i++){
     const j=i*4,y=(i/w|0)*scale,x=Math.abs(i%w*scale-627),rear=y>=rearStart
     const r=p[j],g=p[j+1],b=p[j+2],lum=(r+2*g+b)*.25
     const painted=lum>129&&Math.max(r,g,b)-Math.min(r,g,b)<35&&!mask(x,y,rear)
     if(painted){
       p[j]=color>>16;p[j+1]=color>>8&255;p[j+2]=color&255
     }
     if(rear&&(id!=='crown'||x>460&&y<583)&&x>190&&r>g*1.6&&r>b*1.4)lights.data[j]=Math.min(255,2*(r-g))
     lights.data[j+3]=surface.data[j+3]=255
     surface.data[j+1]=painted?body.roughness*255:lum<77?148:67
     heights[i]=painted?1:Math.sqrt(lum/255)
   }
   c.putImageData(pixels,0,0)
   c.drawImage(plate.image,...rect.map(value=>value/scale))
   lens.image.getContext('2d').putImageData(lights,0,0)
   lens.needsUpdate=map.needsUpdate=true
   if(!detail)return
   for(let i=w;i<w*(h-1);i++){
     p[i*4]=128+72*(heights[i-1]-heights[i+1])
     p[i*4+1]=128+72*(heights[i+w]-heights[i-w])
     p[i*4+2]=255
   }
   for(const [tex,data] of [[material.normalMap,pixels],[material.roughnessMap,surface]]){
     tex.image.getContext('2d').putImageData(data,0,0)
     tex.needsUpdate=true
   }
 }
 if(img.naturalWidth)build()
 else ready.then(build)
 return material
}
