import facades from '../data/brookfield-facades.json' with {type:'json'}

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
 [-287,269.1,'cottage',-1,0x905e49,0x595453,0xe2ded6],
 [-216.1,275.6,'raised',-1,0xbca787,0x5b615e,0xddd6bd],
 [-275.2,315,'colonial',1,0xe3e4de,0x51565c,0xe1e3df],
 [-269.9,354.5,'tower',-1,0xa5a598,0x585858,0xd3cfc3],
 [-237.3,380.1,'gable',1,0xb1ada0,0x655b54,0xd2d1cb]
]

// Orient the closest wall toward the named street, including on corner lots.
// Local +Z points toward the viewer, local +X to the viewer's right.
export function elevations(buildings,streets,nearest,homes=[]){
 const result=new Map()
 // Lilly is visible beyond the boundary but isn't a playable street.
 const roads=[...streets,['Lilly Road',[[278,-511],[282,29],[283,290]]]]
 const groups=[['Crestview Circle',crestview],['Westwood Drive',westwood],...Object.entries(facades)]
 const lots=new Map(homes.map(h=>[h.footprint,h]))
 for(const {street,footprint,facade} of homes)groups.push([street,[[...footprint.slice(0,2),...facade]]])
 for(const [name,rows] of groups){
   const segments=roads.filter(([street])=>street===name).flatMap(([,points])=>
     points.slice(1).map(([x,z],i)=>{
       const [a,b]=points[i],u=x-a,v=z-b
       return [a,b,u,v,u*u+v*v]
     }))
   for(const [cx,cz,style,side,wall,tile,door,feature=style==='tudor'?'timber':style==='hip'?'bay':style==='colonial'?'porch':'classic'] of rows){
     const house=buildings.find(([x,z])=>Math.hypot(x-cx,z-cz)<1)
     if(!house)continue
     const [x,z,w,d,a]=house,road=nearest(x,z,segments)
     const lot=lots.get(house)
     // The northwest corner home faces the bend onto Dixon.
     const bearing=lot?.frontAngle??Math.atan2(road.x-x,road.z-z)
     const turns=Math.round((bearing-a)/(Math.PI/2))
     const angle=a+turns*Math.PI/2,width=turns%2?d:w,depth=turns%2?w:d
     const garage=style==='cottage'?0:style==='shed'?width:Math.min(feature==='triple'?9.2:6.6,width*.39)
     const u=side*(width-garage)/2
     const sideEntry=(['side','twin','brick','tudor','manor'].includes(style)&&feature!=='triple')||wall===0x33485e
     const point=(i,j)=>[x+Math.cos(angle)*i+Math.sin(angle)*j,z-Math.sin(angle)*i+Math.cos(angle)*j]
     const front=depth/2,outer=side*(width/2+4.6)
     const path=sideEntry?[point(side*width/2,front-3.4),point(outer,front-3.4),point(outer,front+2)]:[point(u,front-.3)]
     const roadPoint=nearest(...path.at(-1),segments)
     if(lot?.approach)path.splice(1,path.length-1,...lot.approach)
     else path.push([roadPoint.x,roadPoint.z])
     // Detached garages own their drive. No second drive through the house.
     if(style==='cottage'||(style==='shed'&&roadPoint.d>42))path.length=0
     const main=width-garage,center=-side*garage/2
     const cross=['cross','twin','split','tudor','tower','manor'].includes(style)
     const face=front-(style==='court'?6:cross?1.6:.72)
     const entry=center+side*(cross?main*.16:0)
     const walk=path.length&&style!=='shed'?[point(entry,face),point(entry,front+2.2),point(sideEntry?outer:u,front+3.5)]:[]
     if(lot?.loop)walk[walk.length-1]=lot.loop[2]
     result.set(house,{detail:lot?.detail,loop:lot?.loop,entry,face,cross,walk,street:name,angle,width,depth,style,side,wall,tile,door,garage,sideEntry,path,feature,
       variant:Math.abs(Math.round(x*101+z*43))})
   }
 }
 return result
}

// A separate garage wing, living rooms and projecting bays share a local
// frame with the driveway, paths, front steps and rear patio.
export function neighborHouse(part,profile,{hip,roof,gable,leaves,arch,knob,brick,clapboard,stone}){
 const {width:w,depth:d,style,side,wall,tile,door,garage:g,feature,variant,face,entry,cross}=profile
 const main=w-g,center=-side*g/2,bay=side*main/2,front=d/2
 const tall=['colonial','tower','brick','tudor','raised','manor'].includes(style)
 const h=tall?5.82:style==='flat'?2.98:3.18
 const trim=style==='tudor'||feature==='timber'?0x574236:0xede9dc
 const shutters=style==='brick'?0x212829:0x353d43
 const masonry=feature==='stone'||feature==='arch'||style==='manor'?stone:brick
 const finish=['brick','chimney','arch','stone'].includes(feature)||['brick','twin','manor'].includes(style)?masonry:clapboard
 const glass=[0x33424b,0x49585a,0x324043,0x3c515b][variant%4]
 const pitch=style==='flat'?.055:style==='cape'||style==='manor'?.36:style==='hip'?.17:.22
 const {grade=()=>0}=profile
 function cap(x,y,z,b,l,shape){
   const rise=Math.min(3.9,(shape===gable?b:l)*pitch)
   part(trim,x,y,z,b+.68,.17,l+.68)
   part(tile,x,y+.08,z,b+.8,rise,l+.8,shape)
   if(shape===gable&&rise>.6){
     part(trim,x,y+.065,z,b+.52,rise-.08,l+.82,gable)
     part(wall,x,y+.065,z,b+.08,rise-.19,l+.84,gable)
     if(rise>1.15)for(let i=0;i<3;i++)part(trim,x,y+.4+i*.098,z+l/2+.44,.54,.056,.065)
   }
 }
 function pane(x,y,z,b,shutter=false,round=false){
   const height=feature==='ribbon'&&b<2? .91:1.42
   part(trim,x,y,z+.06,b+.2,height+.18,.14)
   part(glass,x,y,z+.15,b,height,.06)
   const n=b>2.1?3:2
   for(let i=1;i<n;i++)part(trim,x+b*(i/n-.5),y,z+.2,.055,height,.05)
   part(trim,x,y-height/2-.09,z+.15,b+.36,.09,.32)
   part(trim,x,y+.16,z+.2,b,.045,.05)
   if(shutter)for(const f of [-1,1])part(shutters,x+f*(b/2+.26),y,z+.08,.32,height+.12,.12)
   if(round){
     part(trim,x,y+.78,z+.095,b+.22,.87,.12,arch)
     part(glass,x,y+.78,z+.17,b,.75,.06,arch)
     part(trim,x,y+1.14,z+.22,.055,.75,.06)
   }
 }
 function overhead(x,width,y){
   part(0x463934,x,y+1.2,front+.04,width,2.62,.16)
   for(let i=0;i<5;i++)part(door,x,y+.22+i*.49,front+.16,width-.15,.46,.09)
   if(style==='hip'||style==='tower'||feature==='triple'){
     const n=Math.max(2,Math.round(width/.95))
     for(let j=0;j<n;j++)part(glass,x+((j+.5)/n-.5)*width,y+2.18,front+.23,width/n*.74,.24,.05)
   }
   part(0x3f3b35,x,y+.86,front+.24,.29,.045,.075)
 }
 const {detail}=profile
 if(g){
   const sill=profile.sideEntry?grade(side*w/2,front-3.4):grade(bay,front)
   const gh=style==='raised'?h:Math.max(3.04,sill+2.86),gd=style==='shed'?d:Math.min(d,11)
   part(style==='court'?0x546879:wall,bay,gh/2-.8,front-gd/2,g,gh+1.6,gd,finish)
   cap(bay,gh,front-gd/2,g,gd,style==='hip'||style==='brick'?hip:style==='colonial'?roof:gable)
   if(profile.sideEntry){
     pane(bay,1.65,front,g*.48,true,feature==='arch')
     part(0x473932,side*(w/2+.04),sill+1.18,front-3.4,.13,2.5,5.4)
     for(let i=0;i<5;i++)part(door,side*(w/2+.15),sill+.21+i*.48,front-3.4,.1,.44,5.2)
   }else{
     const n=feature==='triple'?3:feature==='double'?2:1
     const span=feature==='single'?Math.min(g-.48,3.65):g-.48
     for(let j=0;j<n;j++)overhead(bay+((j+.5)/n-.5)*span,span/n-.14,sill)
   }
   if(detail){
     // Carriage lamps flank the actual opening, including side-load garages.
     for(const f of [-1,1]){
       const x=profile.sideEntry?side*(w/2+.22):bay+f*(g/2-.19)
       const z=profile.sideEntry?front-3.4+f*2.94:front+.23
       part(0x312f28,x,sill+2.07,z,.22,.48,.22)
       part(0xffdf9b,x,sill+2.07,z,.23,.29,.23)
       part(0x312f28,x,sill+2.33,z,.32,.08,.32)
     }
   }
   if(style==='raised')pane(bay,4.38,front,g*.48)
   if(style==='shed')return
 }
 const livingDepth=face+front
 if(feature==='wood')for(let u=-main/2+.2;u<main/2;u+=.29){
   part(0x583c2d,center+u,h/2,face+.035,.03,h,.036)
 }
 part(wall,center,h/2-.8,(face-front)/2,main,h+1.6,livingDepth,finish)
 cap(center,h,(face-front)/2,main,livingDepth,['hip','brick','manor'].includes(style)?hip:roof)
 if(feature==='siding'||style==='raised'||style==='tudor'||feature==='ribbon'){
   const band=tall?2.55:.84
   part(feature==='ribbon'?0xbfa183:0x996f54,center,band/2-.33,(face-front)/2,main+.06,band+.66,livingDepth+.06,masonry)
 }
 const b=Math.min(6,main*.43),wing=center-side*(main-b)/2
 if(cross){
   const top=style==='split'?4.36:h
   part(wall,wing,top/2-.45,face+.78,b,top+.9,1.64,finish)
   if(style==='split'){
     part(0xbda37f,wing,.12,face+.79,b+.03,1.83,1.7,brick)
     part(glass,wing,.59,front+.1,b*.5,.52,.06)
   }
   cap(wing,top,face-.92,b,5.1,gable)
   pane(wing,style==='split'?2.62:1.65,front,b*.55,false,feature==='arch')
   if(tall)pane(wing,4.4,front,b*.37,true)
   if(style==='tudor'){
     for(const f of [-1,1])part(trim,wing+f*(b/2-.16),4.23,front+.1,.14,3.1,.14)
     part(trim,wing,2.84,front+.12,b,.16,.16)
   }
 }
 if(style==='brick'||feature==='chimney'||variant%4===0){
   const x=center-side*(main/2-1.1),top=h+Math.min(4,livingDepth*pitch)+.6
   part(0x93634c,x,top/2,-.44,1.08,top,1.23,masonry)
   part(0xbeb5a7,x,top,-.44,1.24,.18,1.42)
 }
 if(feature==='dormers'||feature==='loft'){
   const n=main>14?3:2
   for(let i=0;i<n;i++){
     const x=center+main*((i+.5)/n-.5),z=face-1.28
     part(trim,x,h+.82,z,1.62,1.65,2.55,clapboard)
     part(glass,x,h+.92,z+1.32,.87,1.13,.15)
     part(trim,x,h+.93,z+1.41,.04,1.15,.04)
     cap(x,h+1.69,z,1.64,2.52,gable)
   }
 }
 const doorPaint=[0x4c3327,0x702f2b,0x233a38,0x263747,0x544537,0x323331][variant%6]
 part(trim,entry,1.16,face+.08,1.52,2.48,.2)
 part(doorPaint,entry,1.1,face+.22,1.15,2.26,.14)
 part(glass,entry,1.67,face+.3,.76,.71,.045)
 for(const f of [-1,1])part(doorPaint,entry+f*.22,.67,face+.31,.37,.86,.065)
 part(0xcaa04b,entry+.4,1.05,face+.39,.072,.072,.072,knob)
 part(0xb18a4d,entry,.21,face+.32,1.04,.18,.04)
 for(const f of [-1,1]){
   part(0x3d3933,entry+f*.92,1.96,face+.13,.17,.37,.18)
   part(0xffe0a7,entry+f*.92,1.96,face+.21,.135,.24,.13)
 }
 const porch=feature==='porch'||feature==='rail',span=porch?Math.min(main*.67,6.6):2.43
 const steps=Math.max(1,Math.ceil((.14-grade(entry,face+2))/.18))
 part(0xbeb4a3,entry,-.51,face+.78,span,1.3,1.62)
 for(let i=0;i<steps;i++){
   part(0xbeb4a3,entry,-.63-i*.16,face+1.77+i*.34,2,1.25,.35)
 }
 if(tall||style==='cross'||porch||feature==='arch'){
   const top=feature==='arch'&&tall?4.96:2.67
   cap(entry,top,face+.73,span,1.46,porch?hip:gable)
   for(const f of [-1,1])part(trim,entry+f*(span/2-.15),top/2,face+1.35,.17,top,.17)
   if(top>4)pane(entry,3.55,face,1.36,false,true)
 }
 if(feature==='rail'){
   for(const f of [-1,1]){
     const width=span/2-.94
     part(trim,entry+f*(.87+width/2),.91,face+1.33,width,.1,.11)
     for(let j=0;j<7;j++)part(trim,entry+f*(.87+width*j/7),.52,face+1.33,.055,.86,.055)
   }
 }
 const count=Math.max(3,Math.floor(main/3.4))
 for(let i=0;i<count;i++){
   const x=center+main*((i+.5)/count-.5)
   if(cross&&Math.abs(x-wing)<b/2+.45)continue
   const gap=Math.abs(x-entry)
   const width=Math.min(2.57,main/count-1,(gap-1.24)*2)
   if(width>.82&&!(detail&&feature==='arch'&&gap<2.9)){
     const bayWindow=feature==='bay'&&i===0
     if(bayWindow){
       part(wall,x,1.13,face+.27,width+.36,2.65,.58,finish)
       cap(x,2.48,face+.26,width+.44,.76,hip)
     }
     pane(x,1.62,face+(bayWindow?.56:0),width,tall||feature==='shutters',feature==='arch')
     if(detail==='planters'){
       part(0x79533d,x,.66,face+.29,width+.13,.32,.43)
       for(let j=0;j<5;j++){
         const u=x+width*(j-2)/5
         part(0x496933,u,.88,face+.32,width*.26,.28,.41,leaves)
         part(j%2?0xffd4ba:0xb44548,u,.99,face+.47,.17,.15,.18,leaves)
       }
     }
   }
   if(tall&&(feature!=='arch'||gap>(detail?2.9:1.5)))pane(x,4.38,face,1.22,true)
 }
 // Side returns and backyards are visible from the drivable lawns.
 for(let z=-front+1.9;z<face-1;z+=4)for(let y=1.7;y<h;y+=2.85){
   for(const f of [-1,1]){
     if(g&&f===side&&z>front-12)continue
     const x=center+f*(main/2+.06)
     part(trim,x,y,z,.16,1.48,1.63)
     part(glass,x+f*.1,y,z,.08,1.3,1.45)
     part(trim,x+f*.16,y,z,.05,1.3,.055)
   }
 }
 if(detail==='lanterns'){
   for(const f of [-1,1]){
     const x=entry+f*1.48,z=front+1.9,y=grade(x,z)
     part(0x403b36,x,y+.55,z,.12,1.1,.12)
     part(0xffdb93,x,y+1.24,z,.22,.32,.22)
     part(0x383637,x,y+1.44,z,.34,.09,.34)
   }
 }
 const deck=Math.min(5.6,main*.72)
 if(detail==='pergola'){
   for(const f of [-1,1]){
     const x=center+f*(deck/2-.18)
     part(0x896345,x,1.47,-front-2.55,.17,2.75,.17)
     part(0x896345,x,2.84,-front-1.58,.16,.22,3.16)
   }
   for(let i=0;i<8;i++)part(0xb6946b,center,3.02,-front-.28-i*.39,deck+.34,.18,.12)
 }
 part(trim,center,1.24,-front-.08,2.9,2.5,.15)
 for(const f of [-1,1])part(glass,center+f*.68,1.25,-front-.19,1.29,2.22,.085)
 for(let i=0;i<count;i++){
   const x=center+main*((i+.5)/count-.5)
   for(let y=1.68;y<h;y+=2.78)if(y>3||Math.abs(x-center)>2.4){
     part(trim,x,y,-front-.09,1.88,1.54,.16)
     part(glass,x,y,-front-.18,1.69,1.36,.07)
     part(trim,x,y,-front-.23,.06,1.35,.05)
   }
 }
 part(variant%2?0x9e8063:0xbeb7aa,center,-.52,-front-1.38,deck,1.32,2.8)
 if(variant%2){
   for(const f of [-1,1]){
     part(0x785941,center+f*deck/2,1.01,-front-1.38,.11,.11,2.8)
     for(let i=1;i<=6;i++)part(0x89694b,center+f*deck/2,.59,-front-.45*i,.065,.92,.065)
   }
 }
 for(let x=center-main/2+1;x<center+main/2;x+=1.3){
   if(Math.abs(x-entry)<span/2+.35)continue
   const z=(cross&&Math.abs(x-wing)<b/2?front:face)+1.07,ground=grade(x,z)
   part(variant%2?0x405c29:0x365633,x,ground+.43,z,.86,feature==='hedge'?1.14:.66,.74,leaves)
   if(variant%3===1)part(0xd68892,x,ground+.58,z+.6,.29,.22,.27,leaves)
 }
}
