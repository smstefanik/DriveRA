import radioBytes from '../assets/TeamRadioF1FX.wav' with {type:'bytes'}
import boxBytes from '../assets/box-box.wav' with {type:'bytes'}
import {revs} from './racing.js'
let ctx,radioReady,track,gain,tones,noise,tireGain,tireBands
export function initSound(){
 if(!window.AudioContext)return
 if(!ctx){
   ctx=new AudioContext()
   radioReady=Promise.all([radioBytes,boxBytes].map(bytes=>ctx.decodeAudioData(bytes.slice().buffer)))
   track=ctx.createGain()
   track.connect(ctx.destination)
   gain=ctx.createGain();gain.gain.value=0;gain.connect(track)
   const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1280;filter.connect(gain)
   tones=['sawtooth','triangle','sine'].map(type=>{
     const o=ctx.createOscillator();o.type=type;o.connect(filter);o.start();return o
   })
   noise=ctx.createBuffer(1,ctx.sampleRate*.45,ctx.sampleRate)
   const samples=noise.getChannelData(0)
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
   // Two narrow resonances give the rubber a pitch over a wider scraping sound.
   tireGain=ctx.createGain()
   tireGain.gain.value=0
   tireGain.connect(track)
   const rubber=ctx.createBufferSource()
   rubber.buffer=noise
   rubber.loop=true
   tireBands=[[42,1],[64,.8],[4,.16]].map(([q,level])=>{
     const band=ctx.createBiquadFilter()
     band.type='bandpass'
     band.Q.value=q
     rubber.connect(band)
     const mix=ctx.createGain()
     mix.gain.value=level
     band.connect(mix)
     mix.connect(tireGain)
     return band
   })
   rubber.start()
 }
 ctx.resume().catch(()=>{})
 return radioReady
}
export function impact(){
 if(!ctx)return
 const hit=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter()
 hit.buffer=noise;f.type='lowpass'
 f.frequency.setValueAtTime(2300,ctx.currentTime)
 f.frequency.exponentialRampToValueAtTime(95,ctx.currentTime+.35)
 g.gain.setValueAtTime(.38,ctx.currentTime)
 g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.41)
 hit.connect(f);f.connect(g);g.connect(ctx.destination);hit.start()
}
export function beep(high){
 if(!ctx)return
 const o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.value=high?1000:520
 g.gain.setValueAtTime(.09,ctx.currentTime)
 g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.21)
 o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.23)
}
export function engine(v,gas,enabled,player){
 if(!ctx)return
 const hz=v<=22?58+v*10:210+revs(v)*85
 tones.forEach((t,i)=>t.frequency.setTargetAtTime(hz*[1,1.014,2.996][i],ctx.currentTime,.034))
 gain.gain.setTargetAtTime(enabled?(gas?.048:.021):0,ctx.currentTime,.028)
 const t=ctx.currentTime
 const skid=enabled&&player&&!player.surface?Math.max(player.burnout||0,player.v>0?player.skid:0):0
 if(skid>0){
   const pitch=690+310*skid+Math.min(player.v,70)*3+32*Math.sin(t*47)+19*Math.sin(t*81)
   tireBands[0].frequency.setTargetAtTime(pitch,t,.014)
   tireBands[1].frequency.setTargetAtTime(pitch*1.46,t,.018)
   tireBands[2].frequency.setTargetAtTime(pitch*2.1,t,.025)
 }
 tireGain.gain.setTargetAtTime(.78*skid,t,skid?.025:.04)
}

export function glassBreak(){
 if(!ctx)return
 impact()
 for(let i=0;i<18;i++){
   const t=ctx.currentTime+.015+i*i*.002
   const ring=ctx.createOscillator(),volume=ctx.createGain()
   ring.frequency.value=1350+Math.random()*5100
   volume.gain.setValueAtTime(.038/(1+i*.2),t)
   volume.gain.exponentialRampToValueAtTime(.0001,t+.22)
   ring.connect(volume);volume.connect(ctx.destination)
   ring.start(t);ring.stop(t+.23)
 }
}

// Keep the radio outside the engine/skid mix so frame updates cannot undo the dip.
export async function playRadio(id){
 if(!ctx)return
 const [chirp,box]=await radioReady
 const pitCall=id==='box'||id==='entry'
 const clip=pitCall?box:chirp
 const t=ctx.currentTime,offset=pitCall?0:.16 // Skip the recording's quiet lead-in.
 track.gain.cancelScheduledValues(t)
 track.gain.setTargetAtTime(.28,t,.008)
 track.gain.setTargetAtTime(1,t+clip.duration-offset,.085)
 const source=ctx.createBufferSource(),level=ctx.createGain()
 source.buffer=clip
 level.gain.value=pitCall?1.12:1.35
 source.connect(level);level.connect(ctx.destination)
 source.start(t,offset)
}

// Render both the game and standalone previews with the same score.
export function score(audio,bus,max){
 const start=audio.currentTime+.04,beat=60/(max?128:132)
 function note(n,at,duration,type,volume){
   const t=start+at*beat,end=t+beat*duration
   const o=audio.createOscillator(),g=audio.createGain()
   o.type=type
   o.frequency.value=440*2**((n-69)/12)
   g.gain.setValueAtTime(0,t)
   g.gain.linearRampToValueAtTime(volume,t+.015)
   g.gain.exponentialRampToValueAtTime(volume*.5,end)
   g.gain.exponentialRampToValueAtTime(.0001,end+.14)
   o.connect(g);g.connect(bus);o.start(t);o.stop(end+.15)
 }
 function lead(n,t,d){
   note(n,t,d,'triangle',.18)
   note(n-12,t,d,'sawtooth',.046)
   note(n+7,t,d,'triangle',.038)
 }
 if(max){
   // Two bars per chant. The fourth note jumps a fifth, then the
   // response waits an eighth rest before coming in on the offbeat.
   const hook=[[57,0,.53],[57,.75,.53],[57,1.5,.36],[64,2,1.13],
               [64,4.5,.8],[64,5.5,.39],[60,6,.82],[59,7,.8]]
   for(const bar of [0,8,16]){
     for(const [pitch,offset,duration] of hook){
       const at=bar+offset
       note(pitch,at,duration,'sawtooth',.105)
       note(pitch+12,at,duration,'triangle',.16)
       note(pitch+12.09,at,duration,'sawtooth',.065)
       note(pitch+19,at,duration,'triangle',.045)
       note(pitch+12,at+.36,duration,'triangle',.034)
     }
     for(let i=0;i<8;i++){
       const root=bar!==8||i<4?33:i<6?29:31
       note(35,bar+i,.18,'sine',.23)
       note(root,bar+i,.66,'triangle',.17)
       note(root+12,bar+i+.5,.34,'sawtooth',.055)
     }
   }
   lead(69,24,1)
 }else{
   // Bizet, Carmen Suite No. 1, Les Toréadors. Each slot is a sixteenth.
   const theme=[
     [81,0,81,81,81,76,74,76],
     [81,0,81,81,81,83,85,83],
     [81,0,81,81,83,81,80,81],
     [83],
   ]
   const answer=[88,0,88,88,88,86,84,86]
   const bars=[...theme,
     [86,0,86,86,86,81,79,81],
     [86,0,86,86,86,88,90,88],
     [86,0,86,85,83,0,83,81],
     [80],...theme,answer,answer,[88,0,0,0,76],[81]]
   const chords={
     A:[45,61,64,69],E:[40,59,62,68],D:[38,57,62,66],G:[43,59,62,67]
   }
   const harmony='AAAEDDEEAAAEGGEA'
   bars.forEach((bar,i)=>{
     const t=i*2,last=i===bars.length-1
     const [bass,...chord]=chords[harmony[i]]
     for(const pulse of last?[0]:[0,1]){
       note(bass,t+pulse,last?1.4:.55,'triangle',.19)
       note(bass-12,t+pulse,.25,'sine',.11)
       for(const pitch of chord)note(pitch,t+pulse+(last?0:.5),last?1.4:.29,'triangle',.067)
     }
     if(bar.length===1&&!last){
       const n=bar[0]
       for(let j=0;j<14;j++)lead(n+(j%2?(n===80?1:2):0),t+j/8,.08)
       lead(n-1,t+1.75,.08);lead(n,t+1.875,.08)
     }else{
       bar.forEach((n,j)=>{
         if(!n)return
         const duration=last?1.45:bar[j+1]===0?.34:.17
         lead(n,t+j/4,duration)
         note(n-12,t+j/4,duration,'triangle',.11)
       })
     }
   })
 }
}
let music
export function victoryMusic(max){
 music?.disconnect()
 music=null
 if(max==null||!ctx)return
 music=ctx.createGain()
 music.connect(ctx.destination)
 score(ctx,music,max)
}
