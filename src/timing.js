import {formula,redBull,gridColors,roadRival} from './vehicles.js'
import {length} from './course.js'

// Record the first car past each metre, even when the lead changes hands.
export function raceOrder(session){
 const field=[session.player,...session.bots]
 const times=[]
 let distance=session.bots[0].s,time=0
 return ()=>{
   field.sort((a,b)=>{
     if(a.finish||b.finish)return (a.finish||Infinity)-(b.finish||Infinity)
     return b.s-a.s||(a===session.player?-1:b===session.player?1:0)
   })
   const leader=field[0]
   const front=leader.finish?3*length:leader.s
   const now=leader.finish||session.time
   if(front>distance){
     while(times.length<=front){
       times.push(time+(now-time)*(times.length-distance)/(front-distance))
     }
     distance=front
     time=now
   }
   return field.map((car,i)=>{
     let gap='—'
     if(car.finish)gap=i?'+'+(car.finish-leader.finish).toFixed(3):'FIN'
     else if(car===session.player?session.inPit:car.inPit)gap='PIT'
     else if(!i)gap='LEADER'
     else if(front-car.s>=length){
       const laps=Math.floor((front-car.s)/length)
       gap='+'+laps+(laps===1?' LAP':' LAPS')
     }
     else if(car.s>=0){
       const m=Math.floor(car.s)
       const crossing=times[m]
       if(crossing!=null){
         const next=times[m+1]??time
         const fraction=(car.s-m)/(times[m+1]!=null?1:distance-m||1)
         gap='+'+Math.max(0,session.time-crossing-(next-crossing)*fraction).toFixed(3)
       }
     }
     return {car,gap}
   })
 }
}

export function defaultInitials(spec){
 return spec===formula?'PIA':spec===redBull?'VER':'STE'
}

export function timingTower(element,session,initials=defaultInitials(session.spec)){
 const {player,spec,bots}=session
 const order=raceOrder(session)
 const entries=new Map()
 element.replaceChildren()
 for(const [i,car] of bots.entries()){
   const model=spec.year?roadRival(i,spec):i===0?(spec===formula?redBull:formula):null
   const code=spec.year?model.id.slice(0,3).toUpperCase():i===0?(model===formula?'PIA':'VER'):['','HAR','SIL','KIM','ROS','BEL','NOV'][i]
   const color=model?.number||model?.id==='prizm'?model.color:gridColors[i]
   entries.set(car,{code,color})
 }
 entries.set(player,{code:initials,color:spec.color})
 const rows=Array.from(entries,(_,i)=>{
   const row=document.createElement('li')
   row.innerHTML='<b>'+(i+1)+'</b><span></span><small></small>'
   element.append(row)
   return row
 })
 let last=-1
 return ()=>{
   if(session.time-last<.08&&!session.ended)return
   last=session.time
   order().forEach(({car,gap},i)=>{
     const row=rows[i],{code,color}=entries.get(car)
     if(row.car!==car){
       row.car=car
       row.classList.toggle('player',car===player)
       row.style.setProperty('--paint','#'+color.toString(16).padStart(6,'0'))
       row.children[1].textContent=code
     }
     if(row.lastChild.textContent!==gap)row.lastChild.textContent=gap
   })
 }
}
