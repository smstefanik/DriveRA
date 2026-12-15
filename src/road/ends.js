import * as T from 'three'
import {object,paint,box,sign} from '../graphics.js'
import {sides,steps,mix,sheet,group,finish,round,line,disc,ring,chrome,alloy,seal,black,red,white,reflector} from '../passat/parts.js'
import {badge,cladding} from './trim.js'

const amber=finish('Amber reflector',0xff8714,.23,.17,{clearcoat:1})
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
function plate(g,spec,y,z){
 round(g,seal,0,y,z,.352,.185,.021,.01)
 round(g,chrome,0,y,z+.011,.326,.166,.011,.005)
 const texture=spec.plate?wisconsinPlate(spec.plate):paint(512,256,(c,w,h)=>{
   c.fillStyle='#f6f6ed';c.fillRect(0,0,w,h);c.textAlign='center'
   c.fillStyle='#a62d27';c.font='bold 38px Arial';c.fillText('WISCONSIN',256,49)
   c.fillStyle='#1e2736';c.font='bold 111px Arial';c.fillText('WI • '+spec.year,256,174,472)
   c.font='bold 25px Arial';c.fillText("America’s Dairyland",256,222)
 })
 object(g,new T.PlaneGeometry(.315,.156),new T.MeshBasicMaterial({map:texture}),0,y,z+.018)
}
export function ends(g,spec,body,stop,{edge,span,bow,belt,pillar,base}){
 const {id,length}=spec,atlas=id==='atlas',van=id==='odyssey',element=id==='element',ford=id==='crown'
 // Reserve the outer 65 mm for lamp housings, plate and bumper trim.
 const l=length/2-.065,w=span(edge)
 for(const e of sides){
   const rear=e>0,z=e*edge,d=belt(z)
   const depth=u=>(l-edge)*Math.sqrt(Math.max(0,1-Math.abs(u)**(ford?9:van?3.6:5)))
   const face=(u,y,dz=0)=>{
     const inset=.059*Math.max(0,Math.min(1,(y-d+.091)/.091))**2+.02*Math.max(0,1-(y-base)/.106)
     return [u*(w-inset+dz*.36),y,z+e*(depth(u)+dz)]
   }
   const strip=(m,x1,x2,y1,y2,off)=>sheet(g,m,steps(40,t=>{
     const u=mix(x1,x2,t)
     return [face(u,y1,off),face(u,y2,off)]
   }))
   const points=steps(60,t=>Math.sin((t-.5)*Math.PI))
   const cap=(u,t)=>[u*(w-.059),d+bow(u)-.019*t*t,z+e*t*depth(u)]
   sheet(g,body,points.map(u=>[base,base+.09,base+.18,d-.129,d-.086,d-.035,d].map(y=>face(u,y))))
   sheet(g,body,points.map(u=>steps(8,t=>cap(u,t))))
   sheet(g,body,points.map(u=>[cap(u,1),face(u,d)]))
   strip(seal,-.994,.994,base-.012,base+.051,.007)
   const y=ford?.38:base+.134
   const bumper=ford?chrome:element?cladding:body
   sheet(g,bumper,points.map(u=>[[y-.109,.005],[y-.091,.037],[y-.075,.046],[y+.072,.046],[y+.104,.026],[y+.12,.001]].map(([h,off])=>face(u,h,off))))
   if(ford||element)strip(black,-.999,.999,y-.031,y+.031,.051)
   if(atlas){
     strip(black,-.986,.986,base+.028,y+.068,.049)
     strip(alloy,-.691,.691,base+.035,base+.106,.054)
   }
   for(const s of sides){
     const pts=steps(20,t=>mix(edge,spec.base/2+spec.radius+.045,t))
     sheet(g,bumper,pts.map((p,i)=>[[y-.109,.005],[y-.091,.037],[y-.075,.046],[y+.072,.046],[y+.104,.026],[y+.12,.001]].map(([h,off])=>{
       const t=Math.min(1,i/5)
       return [s*(span(p)+off*.36-.02*Math.max(0,1-(h-base)/.106)),h,e*(p+off*(1-t))]
     })))
     if(ford||element)sheet(g,black,pts.map((p,i)=>[y-.031,y+.031].map(h=>[s*(span(p)+.019),h,e*(p+.051*Math.max(0,1-i/5))])))
     if(atlas)sheet(g,black,pts.map((p,i)=>[base+.028,y+.068].map(h=>[s*(span(p)+.019),h,e*(p+.049*Math.max(0,1-i/5))])))
   }
   if(rear&&(atlas||van||element||ford)){
     const seam=ford?.56:element?.88:van?.72:.68
     for(const s of sides){
       line(g,seal,[face(s*seam,d-.02,.006),face(s*seam,d-.28,.006),
         face(s*(seam-.04),y+.18,.006),face(s*(seam-.12),y+.14,.006),face(0,y+.14,.006)],.004)
     }
   }
   if(id==='prizm'){
     prizmTrim(g,spec,stop,{face,strip,rear,d,l,y})
     continue
   }
   if(id==='camry'||id==='tempo'){
     sedanTrim(g,spec,body,stop,{face,strip,rear,d,l,y,w})
     continue
   }
   if(!rear){
     const inner=atlas?.6:van?.418:ford?.441:.498
     const gy=atlas?.851:van?.651:ford?.628:.724
     const gh=atlas?.269:van?.151:ford?.263:.203
     strip(seal,-inner,inner,gy-gh/2,gy+gh/2,.011)
     if(ford){
       for(let i=-15;i<=15;i++)strip(chrome,i*.027-.005,i*.027+.005,gy-.127,gy+.127,.022)
       for(const s of sides){
         strip(chrome,-inner,inner,gy+s*.131-.01,gy+s*.131+.01,.029)
         strip(chrome,s*inner-.014,s*inner+.014,gy-.14,gy+.14,.03)
       }
       line(g,chrome,[[0,d,-l+.093],[0,d+.106,-l+.093]],.009)
       ring(g,chrome,0,d+.107,-l+.093,.027,.004)
     }else{
       for(let i=-4;i<=4;i++)strip(black,-inner,inner,gy+i*gh/10-.005,gy+i*gh/10+.005,.017)
       const bars=atlas?[-.116,-.009,.107]:van?[.054]:[-.088,.092]
       for(const offset of bars)strip(element?cladding:chrome,-inner,inner,gy+offset-.017,gy+offset+.017,.027)
       strip(seal,-.798,.798,y-.049,y+.071,.056)
       for(let i=-1;i<=1;i++)strip(black,-.593,.593,y+i*.033,y+i*.033+.008,.06)
       for(const s of sides){
         strip(element?cladding:body,s*.538,s*.622,y-.053,y+.076,.061)
         const fog=group(g,'Lower lamp')
         fog.position.set(...face(s*.714,y+.013,.064));fog.rotation.y=Math.PI-s*.254
         if(atlas)round(fog,reflector,0,0,0,.141,.043,.018,.009)
         else{disc(fog,reflector,0,0,0,.042,.015);ring(fog,chrome,0,0,.009,.045,.006)}
       }
     }
     badge(g,id,0,gy,-l-.039,atlas?.103:ford?.058:.074,true)
     for(const s of sides){
       const hi=atlas?.981:van?.746:ford?.739:.848
       const lo=atlas?.769:van?.574:ford?.548:.615
       const lampPoint=(t,v,off)=>face(s*mix(inner,1,t),mix(lo,hi,v)+(van?.067:atlas?.028:0)*t,off)
       const band=(m,t0,t1,v0,v1,off)=>sheet(g,m,steps(36,t=>[v0,v1].map(v=>lampPoint(mix(t0,t1,t),v,off))))
       band(seal,0,1,-.047,1.037,.014)
       band(reflector,.012,.995,0,1,.019)
       band(black,.043,.87,.106,.897,.022)
       for(const t of [.243,.638]){
         const unit=group(g,'Headlamp')
         unit.position.set(...lampPoint(t,.507,.029));unit.rotation.y=Math.PI-s*(ford?.049:t<.5?.084:.311)
         if(ford||atlas){
           const ww=(1-inner)*w*.359
           round(unit,chrome,0,0,0,ww,.145,.028,.013)
           round(unit,ford?reflector:black,0,0,.013,ww-.017,.127,.014,.007)
           if(ford)for(let i=-6;i<=6;i++)box(unit,i%2?alloy:reflector,i*ww/15,0,.022,.005,.114,.004)
           else{
             disc(unit,reflector,0,0,.024,.052,.016)
             disc(unit,black,0,0,.032,.038,.008)
             disc(unit,white,0,0,.039,.022,.007)
             for(const x of sides)box(unit,white,x*(ww-.026)/2,-.017,.036,.008,.096,.006)
             box(unit,white,0,-.063,.036,ww-.018,.008,.006)
           }
         }else{
           const radius=element?.082:.067
           disc(unit,reflector,0,0,0,radius,.018)
           ring(unit,chrome,0,0,.013,radius,.006)
           disc(unit,alloy,0,0,.013,radius*.69,.009)
           disc(unit,white,0,0,.021,radius*.43,.008)
         }
       }
       band(amber,.858,.996,.073,.897,.032)
       band(atlas?white:chrome,.016,.87,.021,.095,.033)
       if(element)band(amber,.034,.86,.793,.944,.034)
     }
   }else{
     const mid=atlas?.986:van?.936:ford?.748:.835
     for(const s of sides){
       if(element){
         const point=t=>{
           const [x,y,z]=pillar(s,true,t)
           return [x,y,z+.027]
         }
         for(const [a,b,m] of [[-.14,.95,seal],[-.127,.275,stop],[.28,.433,reflector],[.44,.94,stop]]){
           line(g,m,steps(12,t=>{
             const [x,y,z]=point(mix(a,b,t))
             return [x,y,z+(m===seal?0:.025)]
           }),m===seal?.083:.073)
         }
       }else{
         const start=ford?.431:van?.37:.333
         const lens=(m,a,b,low,high,off)=>sheet(g,m,steps(36,t=>{
           const u=mix(a,b,t),slope=van?.083*u:atlas?.021*u:0
           return [low,high].map(v=>face(s*mix(start,1,u),mid+slope+v*(van?.198+.062*u:atlas?.154+.057*u:.19),off))
         }))
         lens(ford?chrome:seal,0,1,-.57,.557,.015)
         lens(red,.014,.984,-.5,.5,.021)
         lens(stop,.026,.968,-.402,.421,.025)
         if(ford){
           for(let j=1;j<=6;j++)lens(chrome,j/7-.009,j/7+.009,-.493,.497,.029)
           lens(reflector,.02,.137,-.412,.416,.031)
         }else{
           lens(reflector,.041,.565,van?.025:-.253,van?.383:-.086,.03)
           lens(seal,.501,.511,-.51,.512,.034)
           for(const j of [0,1,2])lens(red,.592,.959,-.33+.23*j,-.271+.23*j,.031)
         }
       }
       if(!ford)strip(red,s*.689,s*.884,y+.084,y+.119,.046)
       if(atlas)round(g,chrome,s*.706,y,l-.018,.233,.081,.138,.035)
       if(atlas)round(g,seal,s*.706,y,l+.039,.202,.063,.041,.02)
       if(s<0&&!atlas){
         disc(g,chrome,s*.597,base,l-.048,.042,.162)
         disc(g,seal,s*.597,base,l+.035,.035,.005)
       }
     }
     if(!ford)strip(element?cladding:chrome,-.748,.748,mid-.101,mid-.063,.034)
     if(element)strip(seal,-.946,.946,.675,.689,.023)
     badge(g,id,0,mid+.019,l+.031,atlas?.077:ford?.052:.058)
     const label=atlas?'A T L A S':van?'ODYSSEY':ford?'LTD CROWN VICTORIA':'ELEMENT'
     sign(g,label,'#f2f2f2','transparent',-.485,mid-.166,l+.034,ford?.362:.219,.032)
     plate(g,spec,mid-.228,l+.048)
   }
 }
}

// Low sedan and coupe fascias. Lens strips wrap back into the fenders.
function sedanTrim(g,spec,body,stop,{face,strip,rear,d,l,y,w}){
 const tempo=spec.id==='tempo'
 const band=(s,m,start,end,lo,hi,offset)=>{
   sheet(g,m,steps(32,t=>{
     const u=mix(start,end,t)
     const lift=(tempo?.019:rear?.026:.065)*u*u
     return [face(s*u,lo+lift,offset),face(s*u,hi+lift,offset)]
   }))
 }
 if(tempo)strip(black,-.993,.993,.389,.433,.021)
 if(!rear){
   const inner=tempo?.434:.393,cy=d-.098
   const h=tempo?.037:.061
   strip(seal,-inner,inner,cy-h,cy+h,.019)
   for(let j=-1;j<=1;j++)strip(tempo?black:alloy,-inner,inner,cy+j*h*.56-.004,cy+j*h*.56+.004,.023)
   if(!tempo)for(const s of sides)strip(chrome,-inner,inner,cy+s*h-.005,cy+s*h+.005,.021)
   badge(g,spec.id,0,cy,-l-.033,tempo?.061:.067,true)
   strip(seal,-.65,.65,y-.044,y+.061,.052)
   for(const t of [-.023,.004,.031])strip(black,-.641,.641,y+t,y+t+.008,.058)
   for(const s of sides){
     const low=cy-(tempo?.079:.093),high=cy+.06
     band(s,seal,inner,1,low-.008,high+.006,.013)
     band(s,reflector,inner+.007,.996,low,high,.019)
     // Ribbed covers over a pair of reflector bowls.
     for(const u of [inner+.113,inner+.329]){
       const bulb=group(g,'Halogen reflector')
       bulb.position.set(...face(u*s,cy+(tempo?.008:.063)*u*u-.016,.023))
       bulb.rotation.y=Math.PI-s*(u<.65?.086:tempo?.239:.403)
       const width=w*.194
       round(bulb,alloy,0,0,0,width,.109,.024,.011)
       disc(bulb,reflector,0,0,.013,.049,.009)
       disc(bulb,white,0,0,.019,.022,.006)
       for(let j=-5;j<=5;j++)box(bulb,reflector,j*width/12,0,.023,.003,.092,.003)
     }
     band(s,amber,tempo?.855:.921,.995,low+.007,high-.009,.027)
     if(tempo){
       band(s,white,inner,.854,low,low+.02,.031)
       strip(amber,s*.69,s*.896,y-.013,y+.031,.057)
     }else{
       band(s,chrome,inner,.921,high-.011,high,.028)
       strip(black,s*.68,s*.816,y-.035,y+.052,.055)
       strip(reflector,s*.701,s*.797,y-.018,y+.034,.06)
     }
   }
   return
 }
 const mid=d-(tempo?.13:.144),inner=tempo?.413:.391
 strip(tempo?black:red,-inner,inner,mid-.073,mid+.061,.013)
 strip(red,-inner,inner,mid-.017,mid+.046,.017)
 if(!tempo)strip(chrome,-.477,.477,mid-.089,mid-.08,.019)
 for(const s of sides){
   band(s,seal,inner,1,mid-.094,mid+.084,.014)
   band(s,red,inner+.004,.996,mid-.085,mid+.078,.019)
   band(s,stop,inner+.026,.971,mid-.072,mid+.05,.025)
   band(s,tempo?amber:reflector,tempo?.803:inner+.029,tempo?.989:.644,mid-.067,mid-.012,.029)
   if(tempo)band(s,reflector,inner+.011,.527,mid-.061,mid+.025,.03)
   for(const t of [-.048,-.024,0,.024,.048])band(s,red,tempo?.537:.642,.986,mid+t,mid+t+.004,.032)
   band(s,seal,.627,.635,mid-.088,mid+.082,.034)
   line(g,seal,[face(s*.63,d-.038,.007),face(s*.632,mid-.081,.008),face(s*.567,mid-.13,.007),
     face(s*.533,mid-.296,.008),face(s*.401,mid-.31,.008),face(0,mid-.314,.008)],.003)
 }
 const badgeX=tempo?.252:0
 badge(g,spec.id,badgeX,mid+.002,l+.034,tempo?.066:.064)
 sign(g,tempo?'TEMPO GL':'CAMRY','#f5f5f5','transparent',-.487,mid-.147,l+.031,.167,.031)
 plate(g,spec,mid-.205,l+.047)
 disc(g,chrome,-.478,.158,l-.031,.038,.109)
 disc(g,seal,-.478,.158,l+.026,.031,.007)
}

// Shallow grille, separate bumper indicators and a smoked rear garnish.
function prizmTrim(g,spec,stop,{face,strip,rear,d,l,y}){
 strip(black,-.998,.998,.379,.41,.033)
 if(!rear){
   const cy=d-.087
   strip(seal,-.361,.361,cy-.047,cy+.049,.015)
   for(const h of [-.026,0,.026])strip(black,-.36,.36,cy+h,cy+h+.008,.022)
   badge(g,spec.id,0,cy,-l-.029,.062,true)
   strip(seal,-.577,.577,y-.05,y+.046,.051)
   for(const h of [-.031,-.004,.023])strip(black,-.574,.574,y+h,y+h+.008,.057)
   for(const s of sides){
     const band=(m,a,b,lo,hi,z)=>strip(m,s*a,s*b,cy+lo,cy+hi,z)
     band(black,.361,.997,-.078,.064,.014)
     band(reflector,.372,.865,-.067,.055,.02)
     band(amber,.87,.992,-.064,.053,.021)
     for(const u of [.48,.719]){
       const lamp=group(g,'Halogen reflector')
       lamp.position.set(...face(s*u,cy-.006,.024))
       lamp.rotation.y=Math.PI-s*(u<.6?.037:.19)
       disc(lamp,chrome,0,0,0,.052,.011)
       disc(lamp,white,0,0,.008,.026,.005)
     }
     for(let j=0;j<24;j++)band(reflector,.38+j*.02,.384+j*.02,-.061,.05,.038)
     strip(seal,s*.655,s*.916,y-.036,y+.038,.052)
     strip(amber,s*.667,s*.907,y-.026,y+.029,.057)
   }
   return
 }
 const mid=d-.128
 strip(black,-.994,.994,mid-.087,mid+.077,.012)
 for(const s of sides){
   strip(stop,s*.409,s*.987,mid-.078,mid+.068,.02)
   strip(amber,s*.69,s*.986,mid+.005,mid+.067,.025)
   strip(reflector,s*.416,s*.565,mid-.073,mid-.018,.026)
   for(let j=-3;j<=3;j++)strip(seal,s*.406,s*.989,mid+j*.02,mid+j*.02+.002,.029)
   line(g,seal,[face(s*.664,d-.014,.007),face(s*.664,mid-.091,.031),face(s*.567,mid-.287,.009),face(0,mid-.29,.009)],.003)
 }
 badge(g,spec.id,-.236,mid,l+.023,.064)
 sign(g,'P R I Z M','#ededee','transparent',.17,mid,l+.024,.204,.035)
 plate(g,spec,mid-.19,l+.016)
 disc(g,chrome,-.47,.153,l-.027,.032,.093)
 disc(g,seal,-.47,.153,l+.021,.027,.005)
}
