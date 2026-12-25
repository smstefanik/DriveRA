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

const tires=s=>'You’ve got '+Math.round(100-s.player.wear*100)+'% tire life left.'
const damage=s=>s.player.damage?'We’re seeing '+Math.max(1,Math.round(s.player.damage*100))+'% damage.':'We’re seeing no damage.'

// Race distance in laps. Leave room for both mandatory pit reminders on lap two.
const reports=[
 [.01,()=>'Push this lap!'],
 [.22,({rank},messages)=>'You’re P'+rank+'. '+messages[rank-1]],
 [.43,damage],
 [.67,tires],
 [.91,()=>'Stay out. We box next lap.'],

 [1.11,s=>'You did lap one in '+s.last.toFixed(2)+' seconds. Let’s beat that.'],
 [1.41,damage],
 [1.61,()=>'Easy through the Kink. Let it run out wide.'],

 [2.10,s=>s.requiredStop?'Last lap on fresh tires. Make them count.':'One lap left. Keep it clean.'],
 [2.23,()=>'Push, push!'],
 [2.29,s=>tires(s)+' '+damage(s)],
 [2.55,()=>'Build speed out of the Carousel for the straight.'],
 [2.78,s=>s.rank===1?'You’re leading. Bring it home.':'You’re P'+s.rank+'. Push to the line.'],
]

const eventLines={
 crash:[
   'Are you okay? Can you hear me?',
   'That was a big hit. Are you all right?',
   'Radio check. Can you confirm you’re okay?',
   'Talk to me. Are you okay in there?'
 ],
 pass:[
   'Nice pass! You’re P# now.',
   'Beautiful move. That puts us P#.',
   'Nicely done! You’re up to P#.',
   'You made that look easy. We’re P# now.'
 ],
 passed:[
   'We’ve been passed. You’re P# now.',
   'They got by us. We’re down to P#.',
   'You’re back to P#. Stay with them.',
   'We’re down to P#. Let’s get that place back.'
 ]
}

const passCooldown=45,passSettleTime=8

export function raceRadio(random=Math.random){
 const messages=positionMessages[Math.floor(random()*positionMessages.length)]
 let next=0,active,until=0
 let player,rank,crashed=false,event,eventUntil=0,serial=0
 let netPasses=0,settledAt=0,nextPassCall=0
 const ahead=new Map()
 const rotations={}
 function announce(s,kind){
   const rotation=rotations[kind]??={remaining:[]}
   const pool=rotation.remaining
   if(!pool.length)pool.push(...eventLines[kind])
   // On a fresh cycle, exclude the last line without dropping it from the pool.
   const choices=pool.filter(line=>line!==rotation.last)
   rotation.last=choices[Math.floor(random()*choices.length)]
   pool.splice(pool.indexOf(rotation.last),1)
   const text=rotation.last.replace('#',rank)
   event={id:kind+'-'+ ++serial,kind,text}
   eventUntil=s.time+4
   until=0
 }
 return s=>{
   if(!s.race||s.ended)return null
   // Jumping to a turn replaces the driver. Relearn the running order there.
   if(player!==s.player||s.inPit){
     player=s.player
     netPasses=0
     rank=undefined
     ahead.clear()
     crashed=false
     event=undefined
     until=0
     if(s.inPit)return null
   }
   const current=s.rank
   let change=rank-current
   if(s.bots){
     // Only count rivals who were on track on both sides of the pass.
     change=0
     for(const bot of s.bots){
       if(bot.inPit){ahead.delete(bot);continue}
       const leading=bot.s>player.s
       if(ahead.has(bot))change+=ahead.get(bot)-leading
       ahead.set(bot,leading)
     }
   }
   rank=current
   if(player.crash&&!crashed)announce(s,'crash')
   crashed=!!player.crash
   const checkingDriver=event?.kind==='crash'&&s.time<eventUntil
   const elapsed=s.time-s.lapStart,left=2*length-s.player.s
   const penalty=s.penalty&&elapsed<6
   const box=s.lap===2&&!s.requiredStop&&(elapsed<6||left<1350&&left>480)
   if(checkingDriver||crashed||penalty||box||s.wrongWay||player.reverse){
     netPasses=0
     if(!checkingDriver)event=undefined
   }else if(change){
     // Wait for a quiet gap after the last move and report only the net result.
     netPasses+=change
     settledAt=s.time+passSettleTime
     event=undefined
   }else if(netPasses&&s.time>=settledAt&&s.time>=nextPassCall){
     // Keep counting trades during cooldown, but only carry major gains forward.
     const majorGain=netPasses>=2||(netPasses>0&&rank===1)
     if(settledAt>=nextPassCall||majorGain){
       announce(s,netPasses>0?'pass':'passed')
       nextPassCall=s.time+passCooldown
     }
     netPasses=0
   }
   if(checkingDriver)return event
   if(penalty)return {id:'penalty',text:'We missed the stop. That’s a '+s.penalty+'-second penalty.'}
   if(box){
     return {id:elapsed<6?'box':'entry',text:s.pitRequested?'Box, box. Keep right after Turn 14.':'Box, box. Press B or tap Pit to confirm.'}
   }
   if(event&&s.time<eventUntil)return event
   // A missed-stop penalty replaces the final lap opener.
   const first=s.penalty&&s.lap===3?2.23:s.lap-1
   while(next<reports.length&&reports[next][0]<first)next++
   if(s.time<until&&reports[active.id][0]>=s.lap-1)return active
   // Jumping to a turn should never queue advice for corners already passed.
   while(next+1<reports.length&&s.player.s>=reports[next+1][0]*length)next++
   if(next===reports.length||s.player.s<reports[next][0]*length)return null
   const text=reports[next][1](s,messages)
   active={id:next++,text}
   until=s.time+4
   return active
 }
}
