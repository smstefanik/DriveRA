import {length} from './course.js'

const positionMessages=[[
 'Clean air. Set the pace.',
 'One car to beat. Go get them.',
 'Podium’s good. P2’s better.',
 'One move puts us on the podium.',
 'Get in the tow. Let’s take P4.',
 'We need more pace. Start with the car ahead.',
 'We’re only beating one car. Pick it up.',
 'If you can’t drive any faster, just retire the car.'
],[
 'Beautiful driving. Let’s keep it boring from here.',
 'You’ve got the pace. Go ruin his afternoon.',
 'Two cars ahead. Both beatable.',
 'You’re fighting for podium here. Get after it.',
 'We didn’t come here to finish midfield.',
 'Is there something wrong with the car, or is it you?',
 'Just checking, you do know this is a race, right?',
 'Take your time. It’s only everyone else who’s in a hurry.'
]]

// Fractions of race distance in laps keep the calls spaced out for slower cars too.
const reports=[
 [.22,({rank},messages)=>['P'+rank+'.',messages[rank-1]]],
 [.67,s=>['Tire report',tires(s)]],
 [1.39,s=>['Damage report',damage(s)]],
 [2.24,s=>[tires(s),damage(s)]],
 [2.78,s=>['Final lap · P'+s.rank,s.rank===1?'Bring it home.':'Push to the line.']]
]
const tires=s=>Math.round(100-s.player.wear*100)+'% tire life left.'
const damage=s=>s.player.damage?Math.max(1,Math.round(s.player.damage*100))+'% damage.':'No damage detected.'

export function raceRadio(random=Math.random){
 const messages=positionMessages[Math.floor(random()*positionMessages.length)]
 let next=0,active,until=0
 return s=>{
   if(!s.race||s.ended||s.inPit)return null
   const elapsed=s.time-s.lapStart,left=2*length-s.player.s
   if(s.penalty&&elapsed<6)return {id:'penalty',text:'+'+s.penalty+' s penalty',detail:'Missed lap 2 stop'}
   if(s.lap===2&&!s.requiredStop&&(elapsed<6||left<1350&&left>480)){
     return {id:elapsed<6?'box':'entry',text:'Box, box.',detail:s.pitRequested?'Pit confirmed · Steer right after T14':'Lap 2 · Press B or tap Pit'}
   }
   if(s.time<until)return active
   if(next===reports.length||s.player.s<reports[next][0]*length)return null
   const [text,detail]=reports[next][1](s,messages)
   active={id:next++,text,detail}
   until=s.time+5
   return active
 }
}
