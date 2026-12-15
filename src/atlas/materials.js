import * as T from 'three'
import {panel,wheel} from './cabin-images.js'
import image from './fascia-image.js'
import {finish} from '../passat/parts.js'

// Derive material channels once, before the garage render or GLB export.
// All maps share the same UV layout. Isolate red pixels in the rear lamps
// so braking lights the lens without changing the paint or the reflectors.
const pearl=0xf3f4f1,paintRoughness=73/255,metalness=.21
const coat={clearcoat:1,clearcoatRoughness:.14}
export const bodyPaint=()=>finish('White enamel',pearl,paintRoughness,metalness,coat)

const source=new Image()
const dashImage=new Image(),wheelImage=new Image()
dashImage.src=panel;wheelImage.src=wheel
export const dashTexture=new T.Texture(),wheelTexture=new T.Texture()
dashTexture.colorSpace=wheelTexture.colorSpace=T.SRGBColorSpace
source.src=image
const color=new T.Texture(),normal=new T.Texture(),roughness=new T.Texture(),lights=new T.Texture()
color.colorSpace=lights.colorSpace=T.SRGBColorSpace
function upload(tex,canvas){
 tex.image=canvas;tex.anisotropy=8;tex.needsUpdate=true
}
let prepared
export function atlasReady(){
 return prepared??=Promise.all([source.decode(),dashImage.decode(),wheelImage.decode()]).then(()=>{
   upload(dashTexture,dashImage);upload(wheelTexture,wheelImage)
   const w=source.width,h=source.height
   const canvas=document.createElement('canvas')
   canvas.width=w;canvas.height=h
   const c=canvas.getContext('2d')
   c.drawImage(source,0,0)
   // Preserve the Wisconsin plate in the UV artwork without floating geometry.
   c.fillStyle='#303439';c.fillRect(512,829,232,114)
   c.fillStyle='#f5f5ea';c.fillRect(516,833,224,106)
   c.textAlign='center';c.fillStyle='#b3262b';c.font='bold 18px Arial'
   c.fillText('WISCONSIN',628,854)
   c.fillStyle='#202938';c.font='bold 55px Arial';c.fillText('WI • 2018',628,908,210)
   c.font='bold 12px Arial';c.fillText('America’s Dairyland',628,931)
   const data=c.getImageData(0,0,w,h),p=data.data
   const heights=new Float32Array(w*h)
   const lens=c.createImageData(w,h),metal=c.createImageData(w,h)
   for(let i=0;i<w*h;i++){
     const j=i*4,y=i/w|0,x=Math.abs(i%w-w/2)
     const r=p[j],g=p[j+1],b=p[j+2],lum=(r+2*g+b)*.25
     const lamp=y>=665&&y<815&&x>Math.max(332,393-(y-665)*.72)&&
       (y<774||x>482)
     if(lamp&&r>g*1.6)lens.data[j]=Math.min(255,(r-g)*2)
     lens.data[j+3]=255
     // The colour map is multiplied by the same enamel as the side panels.
     // Remove baked studio lighting only on paint, preserving the badge,
     // grille, lenses, lower trim, shut lines and plate.
     const grille=y>=74-10*(x/596)**4&&y<246-15*(x/596)**4&&x<594
     const trim=grille||lamp||y>=773&&y<814||Math.hypot(x,y-721)<50||
       y>=827&&y<=945&&x<119||y>=1077||
       y>344&&y<620&&(y>=480||x<Math.min(460,330+(y-394)*.95)&&y>394||
         x>416+Math.max(0,y-387)*.78&&x<583&&y<456&&y>359)
     const painted=!trim&&lum>132
     if(painted){
       p[j]=p[j+1]=p[j+2]=255
     }
     heights[i]=painted?1:Math.sqrt(lum/255)
     const rough=painted?Math.round(255*paintRoughness):grille||lamp?66:lum<70?171:97
     metal.data[j]=metal.data[j+1]=metal.data[j+2]=rough;metal.data[j+3]=255
   }
   c.putImageData(data,0,0);upload(color,canvas)
   function channel(tex,image){
     const out=canvas.cloneNode()
     out.getContext('2d').putImageData(image,0,0);upload(tex,out)
   }
   channel(lights,lens);channel(roughness,metal)
   for(let i=w;i<w*(h-1);i++){
     const j=i*4
     p[j]=128+78*(heights[i-1]-heights[i+1])
     p[j+1]=128+78*(heights[i+w]-heights[i-w])
     p[j+2]=255
   }
   channel(normal,data)
 })
}
export function fasciaMaterial(){
 atlasReady()
 return finish('Atlas grille, lamps and liftgate',pearl,1,metalness,{
   map:color,normalMap:normal,roughnessMap:roughness,emissiveMap:lights,
   ...coat
 })
}
