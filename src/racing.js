import {pitCenter,pitDistance,smooth,margin} from './terrain.js'
import {length,wrap,clamp,sample,lerp} from './course.js'
const n=1800,step=length/n
// Local speed references from apex radius. Propagate braking distances
// backwards so the drivers prepare for changes in curvature before turn-in.
const limits=Array.from({length:n},(_,i)=>{
 const curve=Math.abs(sample(i*step).k)
 return Math.min(91,Math.sqrt(54/(curve+.0001)))
})
for(let i=n*2-1;i>=0;i--)limits[i%n]=Math.min(limits[i%n],Math.sqrt(limits[(i+1)%n]**2+step*44))
export const target=s=>limits[Math.floor(wrap(s)/step)%n]
export const gear=v=>1+[22,32,43,53,63,74,84].filter(x=>v>x).length
export function revs(v){
 const g=gear(v)
 return clamp((v-[0,22,32,43,53,63,74,84][g-1])/(g===1?22:10),0,1)
}
export function format(t){
 const ms=Math.floor(t*1000)
 return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+String(ms%1000).padStart(3,'0')
}
function driver(s,x,pace){
 return {s,x,pace,v:0,side:0,steer:0,finish:0}
}
export class Session {
 constructor(race){
   this.race=race
   this.pitRequested=false;this.inPit=false
   this.player=driver(race?-64:0,race?2.9:0,1)
   this.bots=race?Array.from({length:7},(_,i)=>driver(-(i+1)*8,i%2?2.9:-2.9,.962-i*.024)):[]
   this.time=0;this.splits=[];this.lapStart=0;this.last=0;this.flash=''
 }
 togglePit(){
   if(!this.inPit)this.pitRequested=!this.pitRequested
 }
 get rank(){return this.bots.filter(d=>this.ended?d.finish&&d.finish<this.player.finish:d.s>this.player.s).length+1}
 get lap(){return this.splits.length+1}
 get ended(){return !!this.player.finish}
 update(dt,input){
   if(this.ended)return
   this.time+=dt
   const p=this.player,prev=p.s
   const {k,dir}=sample(p.s+Math.min(9,p.v*.15))
   const gas=input.gas&&!input.brake
   const d=pitDistance(p.s)
   if(this.pitRequested&&d>=-629&&d< -543){
     this.inPit=true;this.pitRequested=false
     this.entryX=p.x;this.entryAt=d;this.pitShift=0
   }
   const grass=!this.inPit&&Math.abs(p.x)>6.65
   const accel=gas?16-.00146*p.v*p.v:input.brake?-30:-3.7-p.v*.035
   p.v=clamp(p.v+(accel-dir.y*10-(grass?Math.max(0,p.v-7)*2.1:0))*dt,0,93)
   p.steer+=(input.steer-p.steer)*(1-Math.exp(-dt*12))
   const grip=clamp(p.v/18,0,1)
   const corner=k*p.v*p.v
   // Steering assist follows the road heading. The player chooses a line,
   // counteracts lateral drift and must shed speed beyond the grip limit.
   const drift=Math.sign(corner)*(.091*Math.abs(corner)+Math.max(0,Math.abs(corner)-57)*.28)
   const desired=clamp((p.steer*8.5-p.x*.26)*grip-drift,-18,18)
   p.side+=(desired-p.side)*(1-Math.exp(-dt*8))
   p.x+=p.side*dt
   if(this.inPit){
     // Guide the split and merge, leaving the pedals and in-lane steering live.
     const limit=22.352
     if(d<348)p.v=Math.min(p.v,Math.sqrt(limit**2+Math.max(0,-398-d)*46))
     const move=smooth((d-this.entryAt)/(-523-this.entryAt))
     this.pitShift=clamp(this.pitShift+p.steer*dt*Math.min(4,p.v*.24),-3.4,2.95)
     const old=p.x
     p.x=lerp(this.entryX,pitCenter(d),move)+this.pitShift*smooth((d+399)/46)*smooth((355-d)/46)
     p.side=(p.x-old)/dt
     if(d>=533)this.inPit=false
   }else{
     const edge=margin(p.s,Math.sign(p.x))-1.2
     const limit=Math.min(edge,10.66)
     if(Math.abs(p.x)>limit){
       p.v*=.54;p.x=Math.sign(p.x)*(limit-1.05);p.side=-Math.sign(p.x)*3
     }
   }
   p.s+=p.v*dt*clamp(1+p.x*k*.6,.8,1.09)
   for(const [i,b] of this.bots.entries()){
     const gap=b.s-p.s
     const pace=b.pace+clamp(-gap*.00011,-.045,.055)
     const max=target(b.s)*pace
     b.v+=clamp(max-b.v,-26*dt,(14.1-i*.26-.0012*b.v*b.v)*dt)
     let aim=(i%2?2.25:-2.25)+Math.sin(b.s*.01+i*1.1)*.93
     for(const other of [p,...this.bots]){
       if(other===b)continue
       const distance=other.s-b.s
       if(distance>0&&distance<19&&Math.abs(other.x-b.x)<2.42){
         aim=clamp(other.x+(b.x>=other.x?3:-3),-4.8,4.8)
         if(distance<6)b.v=Math.min(b.v,other.v)
       }
     }
     b.x+=clamp(aim-b.x,-3.8*dt,3.8*dt)
     b.s+=b.v*dt
     if(b.s>=3*length&&!b.finish)b.finish=this.time-(b.s-3*length)/b.v
     const dx=p.x-b.x,ds=wrap(p.s-b.s+length/2)-length/2
     if(!(this.inPit&&d>=-530&&d<=512)&&Math.abs(dx)<2.08&&Math.abs(ds)<5.14){
       const side=dx<0?-1:1
       b.x=clamp(b.x-side*(2.1-Math.abs(dx)),-5.1,5.1)
       p.x=b.x+side*2.1
       if(ds<0&&p.v>b.v)p.v=Math.max(b.v,p.v-4)
     }
   }
   if(prev<0&&p.s>=0)this.lapStart=this.time-p.s/p.v
   if(p.s>=this.lap*length){
     const crossing=this.time-(p.s-this.lap*length)/p.v
     this.last=crossing-this.lapStart
     this.splits.push(this.last);this.lapStart=crossing
     if(this.race&&this.splits.length===3)p.finish=crossing
   }
 }
}
