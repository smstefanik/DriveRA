import radioBytes from '../assets/TeamRadioF1FX.wav' with {type:'bytes'}
import {revs} from './racing.js'
let ctx,radioReady,track,gain,tones,noise,tireGain,tireBands
export function initSound(){
 if(!window.AudioContext)return
 if(!ctx){
   ctx=new AudioContext()
   radioReady=ctx.decodeAudioData(radioBytes.slice().buffer)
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
export async function radioChirp(){
 if(!ctx)return
 const clip=await radioReady
 const t=ctx.currentTime,offset=.16 // Skip the recording's quiet lead-in.
 track.gain.cancelScheduledValues(t)
 track.gain.setTargetAtTime(.28,t,.008)
 track.gain.setTargetAtTime(1,t+clip.duration-offset,.085)
 const source=ctx.createBufferSource(),level=ctx.createGain()
 source.buffer=clip
 level.gain.value=1.35
 source.connect(level);level.connect(ctx.destination)
 source.start(t,offset)
}
