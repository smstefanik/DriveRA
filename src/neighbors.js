// Approximate elevations from street-level views. Each row identifies an
// OSM footprint by its centre, then describes the facade from the street.
// Garage position is left (-1) or right (1) as seen from the curb.
const crestview=[
 [-300.5,16.3,'colonial',1,0xd7cbb3,0x504e4b,0xe9e4d8],
 [-234.7,45.2,'hip',-1,0xaf9676,0x876c58,0xccc4b0],
 [-270.5,-5.3,'hip',1,0xdbcca9,0x946d58,0xe4d4b6],
 [-202.8,19,'split',-1,0x435b79,0x454749,0xf3f1e7],
 [-248,-33.4,'raised',-1,0x834e3c,0x453f3d,0x5b4035],
 [-179.1,-5.5,'side',-1,0xb6b99c,0x9a8774,0xd8d9c9],
 [-150.2,-70,'cross',-1,0x865741,0x775946,0x75503c],
 [-211.6,-96.4,'court',-1,0xb99571,0x9a8068,0xe5decf],
 [-143.3,-115.2,'hip',1,0xc4ae84,0x44464c,0xe4ded1]
]
const westwood=[
 [-437.7,-157,'colonial',1,0xc2bba6,0x774f40,0xb2ad97],
 [-376.1,-127.9,'tudor',1,0xc7c9c4,0x615f57,0xd6d5cb],
 [-446.2,-114.6,'gable',-1,0xba9d7b,0x735742,0x553d32],
 [-437.7,-78.7,'colonial',1,0x959997,0x5b5853,0x654538],
 [-373.6,-76.8,'colonial',-1,0xdddeda,0x47494b,0xe3e2de],
 [-427.2,-40.2,'side',1,0xc8b79b,0x807264,0xb9af99],
 [-352.4,-47.6,'twin',1,0xc5a88b,0x806f5d,0x715849],
 [-405.7,-7.3,'colonial',1,0xe2ddce,0x967c66,0xe1dacc],
 [-336.8,-16.1,'gable',1,0xb5bdb7,0x535952,0xd4d4c9],
 [-386.8,21.7,'colonial',-1,0x33485e,0x645d52,0x33485e],
 [-370.9,52.9,'hip',-1,0x917658,0x7a6756,0x513426],
 [-351.5,89.7,'tower',-1,0xc28c5e,0x79543e,0xe6d6b9],
 [-330.7,131.1,'brick',1,0x935642,0x393e48,0xe4e4da],
 [-323.9,173,'side',1,0x858b90,0x48494e,0xe3ded7],
 [-247.4,177.7,'cross',-1,0x684b38,0x795d48,0xe2dcca],
 [-300.3,224.2,'gable',-1,0x9b614a,0x494544,0xe8e9e4],
 [-287,269.1,'twin',-1,0x905e49,0x595453,0xe2ded6],
 [-216.1,275.6,'raised',-1,0xbca787,0x5b615e,0xddd6bd],
 [-275.2,315,'colonial',1,0xe3e4de,0x51565c,0xe1e3df],
 [-269.9,354.5,'tower',-1,0xa5a598,0x585858,0xd3cfc3],
 [-237.3,380.1,'gable',1,0xb1ada0,0x655b54,0xd2d1cb]
]

// Orient the closest wall toward the named street, including on corner lots.
// Local +Z points toward the viewer, local +X to the viewer's right.
export function elevations(buildings,streets,nearest){
 const result=new Map()
 for(const [name,rows] of [['Crestview Circle',crestview],['Westwood Drive',westwood]]){
   const points=streets.find(([street])=>name===street)[1]
   const segments=points.slice(1).map(([x,z],i)=>{
     const [a,b]=points[i],u=x-a,v=z-b
     return [a,b,u,v,u*u+v*v]
   })
   for(const [cx,cz,style,side,wall,tile,door] of rows){
     const house=buildings.find(([x,z])=>Math.hypot(x-cx,z-cz)<1)
     if(!house)continue
     const [x,z,w,d,a]=house,road=nearest(x,z,segments)
     const turns=Math.round((Math.atan2(road.x-x,road.z-z)-a)/(Math.PI/2))
     const angle=a+turns*Math.PI/2,width=turns%2?d:w,depth=turns%2?w:d
     const garage=Math.min(6.6,width*.37),u=side*(width-garage)/2
     const sideEntry=['side','twin','brick','tudor'].includes(style)||wall===0x33485e
     const point=(i,j)=>[x+Math.cos(angle)*i+Math.sin(angle)*j,z-Math.sin(angle)*i+Math.cos(angle)*j]
     const front=depth/2,outer=side*(width/2+4.6)
     const path=sideEntry?[point(side*width/2,front-3.4),point(outer,front-3.4),point(outer,front+2)]:[point(u,front-.3)]
     const roadPoint=nearest(...path.at(-1),segments)
     path.push([roadPoint.x,roadPoint.z])
     result.set(house,{angle,width,depth,style,side,wall,tile,door,garage,sideEntry,path})
   }
 }
 return result
}

// All pieces stay inside the fitted footprint apart from trim and eaves.
// Separate wings give the garage and living rooms independent roof heights.
export function neighborHouse(part,profile,{hip,roof,gable,leaves}){
 const {width:w,depth:d,style,side,wall,tile,door,garage:g}=profile
 const main=w-g,center=-side*g/2,bay=side*main/2
 const tall=['colonial','tower','brick','tudor','raised'].includes(style)
 const cross=['cross','twin','split','tudor','tower'].includes(style)
 const h=tall?5.8:3.18,front=d/2,face=front-(style==='court'?6:cross?1.6:.72)
 const trim=style==='twin'||style==='tudor'?0x574236:0xece7dc
 const shutters=style==='brick'?0x212829:0x353d43
 function cap(x,y,z,b,l,shape){
   part(trim,x,y,z,b+.68,.17,l+.68)
   part(tile,x,y+.08,z,b+.8,Math.min(2.6,(shape===gable?b:l)*.21),l+.8,shape)
 }
 function pane(x,y,z,b,shutter=false){
   part(trim,x,y,z+.06,b+.2,1.55,.14)
   part(0x33424b,x,y,z+.15,b,1.34,.06)
   part(trim,x,y,z+.2,.055,1.37,.05)
   part(trim,x,y-.8,z+.15,b+.35,.09,.32)
   part(trim,x,y+.2,z+.2,b,.05,.05)
   if(shutter)for(const f of [-1,1])part(shutters,x+f*(b/2+.26),y,z+.08,.32,1.5,.12)
 }
 const livingDepth=face+front
 part(wall,center,h/2-.8,(face-front)/2,main,h+1.6,livingDepth)
 cap(center,h,(face-front)/2,main,livingDepth,style==='hip'||style==='brick'?hip:roof)
 // Lower garage wing, often with a street-facing gable.
 const garageHeight=style==='raised'?h:3.04
 const garageDepth=Math.min(d,11)
 part(style==='court'?0x546879:wall,bay,garageHeight/2-.8,front-garageDepth/2,g,garageHeight+1.6,garageDepth)
 cap(bay,garageHeight,front-garageDepth/2,g,garageDepth,style==='hip'||style==='brick'?hip:style==='colonial'?roof:gable)
 if(profile.sideEntry){
   pane(bay,1.65,front,g*.53,true)
   // Side-entry garages have a blank or windowed street wall.
   part(0x473932,side*(w/2+.04),1.18,front-3.4,.13,2.5,5.4)
   for(let i=0;i<5;i++)part(door,side*(w/2+.15),.21+i*.48,front-3.4,.1,.44,5.2)
 }else{
   part(0x493d35,bay,1.16,front+.05,g-.58,2.62,.15)
   for(let i=0;i<5;i++)part(door,bay,.2+i*.49,front+.16,g-.82,.46,.09)
   if(style==='hip'||style==='tower')for(let i=-2;i<=2;i++)part(0x343833,bay+i*(g-.9)/5,2.1,front+.23,(g-.9)/6,.24,.06)
 }
 if(style==='raised')pane(bay,4.38,front,1.8)
 const feature=Math.min(6,main*.43),wing=center-side*(main-feature)/2
 if(cross){
   const top=style==='split'?4.36:h
   part(wall,wing,top/2-.45,face+.78,feature,top+.9,1.64)
   if(style==='split')part(0xbda37f,wing,.12,face+.79,feature+.03,1.83,1.7)
   cap(wing,top,face-.92,feature,5.1,gable)
   pane(wing,style==='split'?2.62:1.65,front,feature*.58)
   if(tall)pane(wing,4.4,front,1.75)
 }
 if(style==='brick'){
   part(0x875141,-w/2+.8,4.37,-1,1.09,6,1.37)
   part(0xbeb5a7,-w/2+.8,7.37,-1,1.21,.18,1.47)
 }
 const entry=center+side*(cross?main*.16:0)
 part(trim,entry,1.16,face+.08,1.52,2.48,.2)
 part(style==='brick'?0x242628:0x604334,entry,1.1,face+.22,1.15,2.26,.14)
 part(0xd5cabb,entry,.03,face+.48,2.35,.28,1.14)
 if(tall||style==='cross'){
   cap(entry,2.55,face+.47,2.24,1.21,gable)
   for(const f of [-1,1])part(trim,entry+f*.98,1.26,face+1,.12,2.6,.12)
 }
 const count=Math.max(3,Math.floor(main/3.4))
 for(let i=0;i<count;i++){
   const x=center+main*((i+.5)/count-.5)
   if(cross&&Math.abs(x-wing)<feature/2+.45)continue
   if(Math.abs(x-entry)>1.65)pane(x,1.62,face,Math.min(2.35,main/count-.92),tall)
   if(tall)pane(x,4.38,face,1.22,true)
 }
 for(let x=center-main/2+1;x<center+main/2;x+=1.23){
   if(Math.abs(x-entry)<1.55)continue
   part(0x3b5e2d,x,.45,(cross&&Math.abs(x-wing)<feature/2?front:face)+.71,.95,.71,.8,leaves)
 }
 for(let z=-front+2;z<face-1;z+=4){
   for(let y=1.7;y<h;y+=2.85)part(0x405160,-side*(w/2+.04),y,z,.13,1.36,1.68)
 }
}
