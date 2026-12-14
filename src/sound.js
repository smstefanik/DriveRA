import {gear,revs} from './racing.js'
let ctx,gain,tones
export function initSound(){
 if(!window.AudioContext)return
 if(!ctx){
   ctx=new AudioContext()
   gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination)
   const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1280;filter.connect(gain)
   tones=['sawtooth','triangle','sine'].map(type=>{
     const o=ctx.createOscillator();o.type=type;o.connect(filter);o.start();return o
   })
 }
 ctx.resume().catch(()=>{})
}
export function beep(high){
 if(!ctx)return
 const o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.value=high?1000:520
 g.gain.setValueAtTime(.09,ctx.currentTime)
 g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.21)
 o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.23)
}
export function engine(v,gas,enabled){
 if(!ctx)return
 const hz=gear(v)===1?58+v*10:210+revs(v)*85
 tones.forEach((t,i)=>t.frequency.setTargetAtTime(hz*[1,1.014,2.996][i],ctx.currentTime,.034))
 gain.gain.setTargetAtTime(enabled?(gas?.048:.021):0,ctx.currentTime,.028)
}
