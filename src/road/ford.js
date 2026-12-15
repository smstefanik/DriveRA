import * as T from 'three'
import {black,chrome,round,sides} from '../passat/parts.js'

// Stations in fascia texture pixels, setback from the bumper face in metres.
export const crownProfile=[
 [[16,.085],[32,.064],[46,.056],[192,.055],[210,.068],[230,.065],[244,.026],[265,.012],[280,0],[320,0],[337,.013],[366,.028],[381,.057],[405,.085]],
 [[442,.085],[462,.067],[615,.06],[631,.072],[646,.062],[660,.024],[682,.012],[690,0],[734,0],[745,.013],[785,.027],[799,.054],[823,.084]]
]
export function crownTrim(g,spec,top,base,rear,detail,plate){
 const sign=rear?1:-1,z=spec.length/2
 const y=t=>top-(top-base)*t
 for(const s of sides){
   // Wrap the bumper and rub strip back along the fender.
   const x=s*(spec.width/2-.056)
   round(g,chrome,x,y(rear?.74:.745),sign*(z-.238),.088,rear?.25:.219,.31,.036)
   round(g,black,x+s*.035,y(rear?.709:.727),sign*(z-.238),.03,.078,.316,.014)
   round(g,black,s*(rear?.45:.49),y(rear?.84:.82),sign*(z-.019),.068,rear?.18:.211,.109,.014)
 }
 if(!rear){
   round(g,black,0,y(.853),-z,.35,.177,.04,.011)
   const tag=new T.Mesh(new T.PlaneGeometry(.318,.159),new T.MeshStandardMaterial({map:plate}))
   tag.position.set(0,y(.853),-z-.021)
   tag.rotation.y=Math.PI
   g.add(tag)
   if(detail){
     round(g,chrome,0,top+.026,.17-z,.043,.017,.056,.008)
     round(g,chrome,0,top+.054,.17-z,.012,.056,.012,.004)
     round(g,chrome,0,top+.081,.17-z,.033,.033,.012,.006)
     round(g,black,0,top+.081,.163-z,.022,.022,.004,.002)
   }
 }
}

// The two faces share one atlas with the brake and reverse masks.
function brushes(c,color){
 const body='#'+color.toString(16).padStart(6,'0')
 function fade(y,h,...colors){
   const grad=c.createLinearGradient(0,y,0,y+h)
   colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v))
   return grad
 }
 const bright=(y,h)=>fade(y,h,'#48505b','#f7fcff','#acb9c8','#363944','#f1f0eb','#8a8e92')
 function rect(x,y,w,h,fill,r=0){
   c.fillStyle=fill
   if(!r)return c.fillRect(x,y,w,h)
   c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function ford(x,y,r){
   for(const [scale,fill] of [[1,'#272c36'],[.96,'#e1e8f0'],[.89,'#123671'],[.81,'#b9cae4'],[.78,'#092854']]){
     c.fillStyle=fill;c.beginPath();c.ellipse(x,y,r*scale,r*.43*scale,0,0,Math.PI*2);c.fill()
   }
   c.fillStyle='white';c.textAlign='center';c.font='italic bold '+r*.59+'px Times'
   c.fillText('Ford',x,y+r*.19)
 }
 return {rect,fade,bright,ford,body}
}
export function drawCrown(c,color){
 const {rect,fade,bright,ford,body}=brushes(c,color)
 rect(0,0,1254,823,body)
 rect(0,35,1254,171,bright(35,171))
 rect(322,32,610,182,'#252932',16)
 rect(325,34,604,177,bright(34,177),14)
 rect(335,68,584,134,'#11141a',8)
 for(let x=340;x<918;x+=9){
   rect(x,69,3,132,fade(69,132,'#b9c5ce','#656f7b','#dbe3eb'))
   rect(x,69,1,132,'#fff')
 }
 for(let y=99;y<200;y+=34)rect(335,y,584,4,'#a6adb7')
 rect(625,35,4,168,'#bec7d1')
 ford(627,136,46)
 for(let i=0;i<2;i++){
   c.save()
   if(i){c.translate(1254,0);c.scale(-1,1)}
   for(const x of [37,180]){
     rect(x,45,141,111,'#242632',12)
     rect(x+3,48,135,105,bright(48,105),10)
     rect(x+8,54,125,93,'#333841',9)
     rect(x+12,58,117,85,fade(58,85,'#798591','#e1e8ef','#fff','#a3adbd','#f5fafc'),7)
     for(let j=16;j<127;j+=5)rect(x+j,61,2,78,'#50607938')
     for(let j=68;j<139;j+=8)rect(x+14,j,112,2,'#ffffff66')
     rect(x+61,95,19,9,'#fbffff',4)
   }
   rect(0,51,32,146,bright(51,146))
   rect(0,60,24,111,'#e69225')
   rect(36,161,285,39,'#5b351c',4)
   rect(39,163,279,34,fade(163,34,'#9f4105','#ffac30','#b94903'))
   for(let x=42;x<318;x+=6)rect(x,164,2,32,'#ffcb6777')
   // Sloping inner edges of the tall corner lamps follow the trunk seam.
   for(const [d,fill] of [[0,'#252630'],[4,bright(466,155)],[12,'#240e17'],[16,fade(482,120,'#440415','#be0b21','#870316','#480410')]]){
     c.beginPath();c.moveTo(0,466+d);c.lineTo(89-d,466+d)
     c.quadraticCurveTo(111-d,466+d,118-d,488+d)
     c.lineTo(174-d,624-d);c.lineTo(0,624-d);c.closePath()
     c.fillStyle=fill;c.fill()
     if(d===16){
       c.clip()
       for(let x=0;x<160;x+=5)rect(x,480,2,127,'#ff988421')
       rect(0,583,162,25,bright(583,25))
       rect(66,527,16,16,'#ffaca968',3)
     }
   }
   c.restore()
 }
 rect(173,602,908,16,bright(602,16))
 rect(160,626,934,4,'#373c43')
 rect(425,495,404,128,'#35373c',16)
 rect(429,498,396,122,bright(498,122),13)
 rect(433,519,388,95,fade(519,95,'#43454d','#969ca3','#c1c5c9'),4)
 ford(1034,570,41)
 c.textAlign='left';c.font='italic bold 21px Times'
 for(const [offset,fill] of [[2,'white'],[0,'#20232b']]){
   c.fillStyle=fill;c.fillText('LTD Crown Victoria LX',184,580+offset,194)
 }
 for(const y of [235,649]){
   rect(0,y,1254,151,bright(y,151))
   rect(0,y+6,1254,27,bright(y+6,27))
   rect(0,y+41,1254,45,fade(y+41,45,'#151823','#393e48','#161a20'))
   for(let j=49;j<84;j+=9)rect(0,y+j,1254,2,'#545962')
   rect(0,y+86,1254,65,bright(y+86,65))
 }
 rect(340,241,574,24,'#20232b',7)
 for(let x=347;x<910;x+=8)rect(x,242,3,22,'#c3c7cb')
}

// 1993 GL. The painted grille leans back above a separate bumper lip.
export const tempoProfile=[
 [4,.138],[19,.116],[31,.107],[103,.075],[115,.078],[132,.062],[146,.068],
 [159,.086],[184,.082],[196,.052],[220,.009],[234,.006],[244,0],[282,0],
 [302,.018],[315,.048],[342,.048],[357,.031],[382,.052],[407,.097]
]
export function drawTempo(c,color){
 const {rect,fade,ford,body}=brushes(c,color)
 rect(0,0,1254,414,body)
 rect(0,18,1254,8,'#25252b')
 rect(0,147,1254,6,'#22242a')
 for(let i=0;i<2;i++){
   c.save()
   if(i){c.translate(1254,0);c.scale(-1,1)}
   c.beginPath();c.moveTo(0,23);c.lineTo(343,23);c.lineTo(353,146);c.lineTo(0,146);c.closePath()
   c.clip()
   rect(0,22,356,126,'#3c4043')
   rect(0,28,346,112,fade(28,112,'#64696e','#9b9d99','#80878d','#d7d4bc','#676d71'),5)
   rect(0,28,134,112,fade(28,112,'#aaa899','#fefef1','#abaeb2','#e5e4d9','#9a9c98'))
   rect(133,28,5,112,'#77797c')
   for(let x=0;x<344;x+=6)rect(x,30,2,108,'#f9faff44')
   for(let y=36;y<137;y+=9)rect(0,y,344,1,'#252c3738')
   for(const x of [183,282]){
     const glow=c.createRadialGradient(x,94,4,x,94,50)
     glow.addColorStop(0,'#fffdf1');glow.addColorStop(1,'#fffaee00')
     rect(x-50,44,100,94,glow)
   }
   c.restore()
 }
 ford(627,67,43)
 for(const [x,y,w,h] of [[374,101,506,14],[354,128,546,12],[399,155,456,24],[152,315,950,34]]){
   rect(x-4,y-3,w+8,h+5,fade(y,h,'#757a80','#f0f1f2'),h*.49)
   rect(x,y,w,h,fade(y,h,'#08090d','#21242a'),h*.48)
   if(y===155)continue
   for(let j=1;j<6;j++)rect(x+w*j/6-4,y,8,h,'#484951')
 }
 rect(0,219,1254,20,fade(219,20,'#fefefe','#94999f','#f4f5f6','#b2b6bf'))
 rect(0,270,1254,4,'#babdc4')
 rect(0,281,1254,5,'#d5d7db')
}
