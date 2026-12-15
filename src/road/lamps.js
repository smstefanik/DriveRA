import * as T from 'three'

// Left clear lens in each 1254-pixel fascia sheet, mirrored on the right.
// Coordinates describe the top and bottom edges of the inboard reflector.
const lenses={
 atlas:  [762,154,248,774,155,241],
 passat: [561,180,265,578,182,253],
 odyssey:[536,106,263,574,110,235],
 element:[559,60,144,601,60,144],
 camry:  [513,299,373,562,299,373],
 tempo:  [524,326,413,633,326,413],
 prizm:  [559,236,366,604,236,366],
 crown:  [542,398,452,644,398,452]
}

export function rearLamps(material,id,dim){
 const red=material.emissiveMap,reverseMaps=[]
 // Build only when backing up. Each car keeps its own brake state even
 // when two cars share the same underlying Atlas lens texture.
 function reverseMap(braking){
   const canvas=red.image.cloneNode()
   const c=canvas.getContext('2d')
   c.fillStyle='black'
   c.fillRect(0,0,canvas.width,canvas.height)
   // Compensate for the brighter white emitter in sRGB space.
   c.globalAlpha=new T.Color(braking?0xff0000:dim).multiplyScalar(.5).convertLinearToSRGB().r
   c.drawImage(red.image,0,0)
   c.globalAlpha=1
   const scale=canvas.width/1254
   c.scale(scale,scale)
   const [top,a,b,bottom,d,e]=lenses[id]
   const gradient=c.createLinearGradient(0,top,0,bottom)
   gradient.addColorStop(0,'#a5b1be')
   gradient.addColorStop(.48,'#ffffff')
   gradient.addColorStop(1,'#c4d1de')
   c.fillStyle=gradient
   for(let side=0;side<2;side++){
     c.beginPath()
     c.moveTo(a,top);c.lineTo(b,top);c.lineTo(e,bottom);c.lineTo(d,bottom)
     c.closePath();c.fill()
     c.translate(1254,0);c.scale(-1,1)
   }
   const map=new T.CanvasTexture(canvas)
   map.colorSpace=T.SRGBColorSpace
   return map
 }
 return (braking,reversing=false)=>{
   const index=braking?1:0
   material.emissiveMap=reversing?(reverseMaps[index]??=reverseMap(braking)):red
   material.emissive.setHex(reversing?0xffffff:braking?0xff0000:dim)
   material.emissiveIntensity=reversing?2:1
 }
}
