// Coordinates in stage units, with the origin on the centre of the podium floor.
export function drawPodium(canvas,results,t){
 const c=canvas.getContext('2d'),ratio=Math.min(2,devicePixelRatio)
 const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio)
 if(!w||!h)return
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const scale=Math.min(w/662,h/540),width=w/scale,height=h/scale
 c.setTransform(scale,0,0,scale,w/2,h/2+227*scale)
 const ink='#101626',gold='#ffcd39',red='#df1835',white='#fff'
 const {sin,cos,PI}=Math
 function gradient(y,z,a,b){
   const g=c.createLinearGradient(0,y,0,z)
   g.addColorStop(0,a);g.addColorStop(1,b);return g
 }
 function box(x,y,w,h,color,r=0){
   c.fillStyle=color
   if(!r)return c.fillRect(x,y,w,h)
   c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function oval(x,y,a,b,color){
   c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fill()
 }
 function text(label,x,y,size,color,font='Display'){
   c.font=size+'px '+font+',sans-serif';c.fillStyle=color;c.textAlign='center';c.fillText(label,x,y)
 }
 function line(x,y,u,v,size,color){
   c.strokeStyle=color;c.lineWidth=size;c.lineCap='round'
   c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 box(-width,-height,width*2,height*2,gradient(-600,-195,'#5caee4','#f1fbff'))
 // White timing building, roof galleries and patriotic bunting.
 for(const side of [-1,1]){
   c.save();c.scale(side,1)
   box(315,-330,455,330,'#f8f6ef')
   box(324,-222,424,172,gradient(-222,-50,ink,'#495966'))
   for(let i=0;i<4;i++)box(330+i*135,-419,12,370,'#dadfdd')
   box(298,-428,500,24,'#eff1ef')
   box(298,-432,500,6,ink)
   box(318,-404,462,12,'#595955')
   for(const [r,color] of [[82,red],[60,white],[32,ink]]){
     c.fillStyle=color;c.beginPath();c.arc(503,-330,r,0,PI);c.fill()
   }
   box(278,-560,5,182,'#748297')
   oval(280,-561,6,6,gold)
   for(let i=0;i<85;i++){
     const y=-550+sin(t*4-i/15)*i*.07
     for(let j=0;j<9;j++)box(282+i,y+j*6,1.5,6.5,j%2?white:red)
     if(i<36)box(282+i,y,1.5,29,ink)
   }
   c.restore()
 }
 box(-344,-476,688,477,ink,8)
 box(-337,-469,674,467,gradient(-469,-20,'#18233a','#40587b'))
 for(let i=-9;i<9;i++)for(let j=0;j<9;j++)if((i+j)%2===0)box(i*42,-378+j*42,42,42,'#ffffff09')
 text('R O A D   A M E R I C A',0,-438,20,gold,'Heavy')
 text('VICTORY LANE',0,-389,57,white)
 box(-336,-378,672,5,red)
 box(-width,-20,width*2,height,gradient(-20,190,'#b8bdc2','#596370'))
 for(let i=-Math.ceil(width/40);i<width/40;i++){
   box(i*40,16,40,20,i%2?ink:white)
   box(i*40,36,40,20,i%2?white:ink)
 }
 oval(12,1,337,16,'#11172b66')
 const sprays=[]
 for(const place of [1,2,0]){
   const {code,color}=results[place],paint='#'+color.toString(16).padStart(6,'0')
   const x=[0,-205,205][place],y=[-128,-94,-74][place]
   const a=t-.88-place*.23,dir=place===2?-1:1
   c.save();c.translate(x,y)
   box(-102,0,204,-y,gradient(0,-y,'#303945','#090d18'))
   box(-102,0,204,7,place?paint:gold)
   text(place+1,-54,54,49,place?white:gold)
   text(code,22,50,34,white,'Heavy')
   box(-14,59,72,4,paint)
   oval(0,-1,64,6,'#03081366')
   c.scale(dir,1)
   const bob=sin(6*t+place)*3,skin=['#f6c49f','#ffdabd','#f1bc99'][place]
   for(const side of [-1,1]){
     const k=side*19
     line(k,-88,1.55*k,-13,26,ink)
     line(k,-88,1.55*k,-13,20,paint)
     line(k*1.3,-48,k*1.53,-15,14,'#10152577')
     box(1.55*k-14+(side<0?-8:0),-17,36,17,ink,7)
     box(1.55*k-14+(side<0?-8:0),-6,36,4,white)
   }
   c.translate(0,bob)
   box(-35,-154,70,77,ink,15)
   box(-31,-151,62,64,paint,12)
   box(-21,-151,42,17,ink,6)
   box(-18,-131,36,6,white)
   box(-29,-97,58,5,white)
   // Faces under the podium caps.
   oval(0,-174,30,32,skin)
   oval(-28,-174,5,7,skin);oval(28,-174,5,7,skin)
   for(const side of [-1,1]){
     const eye=side*11
     line(eye-4*side,-180,eye+4*side,-181,2.3,'#624334')
     oval(eye,-174,2.6,3.6,ink)
     oval(eye-0.7,-175.5,0.8,0.8,white)
   }
   oval(0,-168,2.6,1.6,'#d38e70')
   c.beginPath();c.arc(0,-162,11,0,PI);c.fillStyle='#793b35';c.fill()
   box(-9,-162,18,4,white,2)
   box(-31,-217,62,30,'#07090e',13)
   oval(3,-189,39,5,gold)
   oval(3,-191,39,5,'#080a0e')
   box(-24,-211,48,16,gold,2)
   c.save();c.scale(dir,1);text('PIRELLI',0,-198,13,'#cf121c','Heavy');c.restore()
   const angle=.55+.34*sin(3*a+place),bx=32,by=-113+sin(3*a)*6
   const tipX=bx+57*cos(angle),tipY=by-57*sin(angle)
   for(const side of [-1,1]){
     const reach=side===1?28:-9
     const handX=bx+reach*cos(angle),handY=by-reach*sin(angle)
     const elbow=side===1?53:-41
     for(const [size,tint] of [[26,ink],[21,paint]]){
       line(side*28,-139,elbow,-102,size,tint)
       line(elbow,-102,handX,handY,size,tint)
     }
   }
   c.save();c.translate(bx,by);c.rotate(-angle)
   box(-23,-12,58,24,'#073b30',9)
   box(27,-6,31,12,'#094537',4)
   box(38,-7,19,14,gold,2)
   box(-12,-11,27,22,'#fff3cd',3)
   oval(2,0,7,7,red)
   box(-16,-9,44,3,'#ffffff55',2)
   if(a<0)box(55,-6,10,12,'#d7a375',2)
   for(const grip of [-14,28])oval(grip,5,9,10,skin)
   c.restore();c.restore()
   if(a>0)sprays.push({x:x+dir*tipX,y:y+bob+tipY,a,dir,angle})
 }
 for(const {x,y,a,dir,angle} of sprays){
   if(a<1)oval(x+dir*a*244,y-a*510+430*a*a,6,5,'#d7a375')
   for(let j=0;j<240;j++){
     const age=(a+j*.0137)%.79
     if(age>a)continue
     const speed=330+74*sin(j*19),theta=angle+.24*sin(j*8)-.25*age*cos(3*a)
     const u=x+dir*age*speed*cos(theta),v=y-age*speed*sin(theta)+290*age*age
     oval(u,v,1.2+j%4*.55,1.7+j%3,j%3?'#ffffffbf':'#fff1b888')
   }
 }
 if(t>1)for(let i=0;i<130;i++){
   const y=-510+((t-1)*(92+i%97)+i*117)%550
   if(y+510>(t-1)*190)continue
   const x=sin(i*24)*520+22*sin(3*t+i)
   box(x,y,7*cos(4*t+i),5,[red,white,gold,'#5fbaff'][i%4])
 }
}
