import {length} from './course.js'

// Fractions of race distance in laps keep the calls spaced out for slower cars too.
const reports=[
 [.22,s=>['Position update','You’re P'+s.rank+' of 8.']],
 [.67,s=>['Tire report',tires(s)]],
 [1.39,s=>['Damage report',damage(s)]],
 [2.24,s=>[tires(s),damage(s)]],
 [2.78,s=>['Final lap · P'+s.rank,s.rank===1?'Bring it home.':'Push to the line.']]
]
const tires=s=>Math.round(100-s.player.wear*100)+'% tire life left.'
const damage=s=>s.player.damage?Math.max(1,Math.round(s.player.damage*100))+'% damage.':'No damage detected.'

export function raceRadio(){
 let next=0,active,until=0
 return s=>{
   if(!s.race||s.ended||s.inPit)return null
   const elapsed=s.time-s.lapStart,left=2*length-s.player.s
   if(s.penalty&&elapsed<6)return {id:'penalty',text:'+'+s.penalty+' s penalty',detail:'Missed lap 2 stop'}
   if(s.lap===2&&!s.requiredStop&&(elapsed<6||left<1350&&left>480)){
     return {id:elapsed<6?'box':'entry',text:'Box box box!',detail:s.pitRequested?'Pit confirmed · Steer right after T14':'Lap 2 · Press B or tap Pit'}
   }
   if(s.time<until)return active
   if(next===reports.length||s.player.s<reports[next][0]*length)return null
   const [text,detail]=reports[next][1](s)
   active={id:next++,text,detail}
   until=s.time+5
   return active
 }
}
