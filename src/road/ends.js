import * as T from 'three'
import {object,paint,box,sign} from '../graphics.js'
import {sides,steps,mix,sheet,group,finish,round,line,disc,ring,chrome,alloy,seal,black,red,white,reflector} from '../passat/parts.js'
import {badge,cladding} from './trim.js'

const amber=finish('Amber reflector',0xff8714,.23,.17,{clearcoat:1})
function plate(g,spec,y,z){
 round(g,seal,0,y,z,.352,.185,.021,.01)
 round(g,chrome,0,y,z+.011,.326,.166,.011,.005)
 const texture=paint(512,256,(c,w,h)=>{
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
           return [low,high].map(v=>face(s*mix(start,1,u),mid+slope+v*(van?.235:.19),off))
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
