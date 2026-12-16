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

const position=({rank},messages)=>['P'+rank+'.',messages[rank-1]]
const tireReport=s=>['Tire report',tires(s)]
const damageReport=s=>['Damage report',damage(s)]

// Race distance in laps. Leave room for both mandatory pit reminders on lap two.
const reports=[
 [.01,()=>['Race start','Push this lap!']],
 [.07,()=>['Turn One','Give them room. We need all four wheels.']],
 [.13,()=>['Turn Three','Get the car straight before you floor it.']],
 [.22,position],
 [.31,()=>['Turn Five','Brake in a straight line down the hill.']],
 [.43,damageReport],
 [.52,()=>['Carousel','Be patient. It goes on forever.']],
 [.60,()=>['Carousel exit','Unwind the wheel. Feed in the power.']],
 [.67,tireReport],
 [.74,()=>['Canada Corner','Eyes up. Pick your braking marker.']],
 [.83,()=>['Turn Fourteen','Get a good run up the hill.']],
 [.91,()=>['Pit straight','Stay out. We box next lap.']],

 [1.11,s=>['Lap one',s.last.toFixed(2)+' seconds. Let’s beat that.']],
 [1.17,()=>['Back straight','Use the slipstream if you can.']],
 [1.23,tireReport],
 [1.30,()=>['Turn Five','Watch the inside. Don’t leave the door open.']],
 [1.35,()=>['Turn Five','Easy on the throttle at the apex.']],
 [1.41,damageReport],
 [1.48,()=>['Turn Eight','Slow in, quick out. Set up the Carousel.']],
 [1.54,()=>['Carousel','Hold that arc. Wait for the exit.']],
 [1.61,()=>['The Kink','Small inputs. Let it run out wide.']],
 [1.70,s=>['Pit strategy',s.pitRequested?'Stop confirmed. Look for your crew.':'Box this lap. Entry after Turn Fourteen.']],

 [2.10,s=>['Final lap',s.requiredStop?'Fresh tires. Make them count.':'One lap left. Keep it clean.']],
 [2.18,s=>['P'+s.rank+'.',s.rank===1?'You’re leading. Make them chase.':'Eyes on P'+(s.rank-1)+'. Go get them.']],
 [2.23,()=>['Moraine Sweep','Push, push!']],
 [2.29,s=>[tires(s),damage(s)]],
 [2.38,()=>['Turn Six','Over the crest. Trust your turn-in.']],
 [2.49,()=>['Carousel','Save some grip for the exit.']],
 [2.55,()=>['Carousel exit','Build speed for the straight.']],
 [2.62,()=>['The Kink','Eyes through the corner. Smooth hands.']],
 [2.70,()=>['Canada Corner','Last big braking zone. Make it count.']],
 [2.78,s=>['Final lap · P'+s.rank,s.rank===1?'Bring it home.':'Push to the line.']],
 [2.84,()=>['Turn Fourteen','One more exit. Make it a good one.']],
 [2.91,s=>['Pit straight',s.rank===1?'No donuts until the flag.':'Stay on it. Every tenth counts.']]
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
   while(next<reports.length&&reports[next][0]<s.lap-1)next++
   if(s.time<until&&reports[active.id][0]>=s.lap-1)return active
   // Jumping to a turn should never queue advice for corners already passed.
   while(next+1<reports.length&&s.player.s>=reports[next+1][0]*length)next++
   if(next===reports.length||s.player.s<reports[next][0]*length)return null
   const [text,detail]=reports[next][1](s,messages)
   active={id:next++,text,detail}
   until=s.time+4
   return active
 }
}
