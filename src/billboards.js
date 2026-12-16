import * as T from 'three'
import {bake,box,object,paint} from './graphics.js'
import {margin} from './terrain.js'
import {pump,mow,water} from './billboard-icons.js'

export function billboards(station){
 for(const [s,side,name,src,bg,accent] of [
   [1390,-1,'Pump Log',pump,'#352236','#ffb328'],
   [3150,-1,'Mow Log',mow,'#073d2b','#ffdf12'],
   [4770,1,'Water Log',water,'#082951','#42caff']
 ]){
   const board=new T.Group()
   station(s).add(board)
   board.position.x=side*(margin(s,side)+7)
   board.rotation.y=-side*.48
   for(const x of [-4,4])box(board,0x565d61,x,1,0,.31,9,.31)
   box(board,0x262d31,0,5,0,12.24,4.24,.33)
   const map=paint(960,320,c=>{
     c.fillStyle=bg
     c.fillRect(0,0,960,320)
     c.fillStyle=accent
     c.fillRect(0,305,960,15)
     c.fillStyle='white'
     c.font='bold 144px Arial'
     c.textBaseline='middle'
     c.fillText(name,302,160,620)
   })
   const icon=new Image()
   icon.onload=()=>{
     map.image.getContext('2d').drawImage(icon,36,38,230,230)
     map.needsUpdate=true
   }
   icon.src=src
   object(board,new T.PlaneGeometry(12,4),new T.MeshBasicMaterial({map}),0,5,.17)
   bake(board)
 }
}
