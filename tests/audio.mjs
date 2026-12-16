import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true})
try{
 const page=await browser.newPage()
 const bundle=await build({stdin:{contents:`
 import {initSound,engine,playRadio} from './src/sound.js'
 window.renderEngine=async (speed,on,player)=>{
   const ctx=new OfflineAudioContext(2,120000,48000)
   window.AudioContext=function(){return ctx}
   ctx.resume=async ()=>{}
   await initSound()
   engine(speed,true,on,player)
   if(player?.radio)ctx.suspend(.25).then(async()=>{
     await playRadio(player.radio)
     OfflineAudioContext.prototype.resume.call(ctx)
   })
   const buffer=await ctx.startRendering()
   const data=buffer.getChannelData(0).slice(player?.speech?34080:12160,player?.speech?73920:player?.radio?37500:24160)
   let peak=0,rms=0,crossings=0
   for(let i=0;i<data.length;i++){
     peak=Math.max(peak,Math.abs(data[i]))
     rms+=data[i]*data[i]
     if(i&&data[i-1]<0&&data[i]>=0)crossings++
   }
   return {peak,rms:Math.sqrt(rms/data.length),crossings}
 }
 `,resolveDir:process.cwd()},bundle:true,write:false})
 const render=async(speed,on=true,player)=>{
   await page.addScriptTag({content:bundle.outputFiles[0].text})
   return page.evaluate(([speed,on,player])=>window.renderEngine(speed,on,player),[speed,on,player])
 }
 const idle=await render(0),redline=await render(21.9),muted=await render(21.9,false)
 assert.ok(idle.rms>.002&&redline.rms>.002)
 assert.ok(redline.crossings>3*idle.crossings)
 assert.ok(redline.peak<1&&idle.peak<1)
 assert.equal(muted.peak,0)
 const slide={v:25,skid:1}
 const squeal=await render(0,true,slide)
 const light=await render(0,true,{...slide,skid:.25})
 assert.ok(squeal.rms>light.rms&&squeal.peak<1)
 assert.ok(squeal.crossings>idle.crossings*2)
 assert.equal((await render(0,false,slide)).peak,0)
 for(const player of [{...slide,surface:"Grass"},{...slide,v:0},{...slide,skid:0}]){
   const quiet=await render(0,true,player)
   assert.ok(Math.abs(quiet.rms-idle.rms)<1e-6)
 }
 const radio=await render(21.9,true,{radio:true})
 assert.ok(radio.rms>redline.rms*3&&radio.peak<1)
 for(const id of ['box','entry']){
   const voice=await render(21.9,true,{radio:id,speech:true})
   assert.ok(voice.rms>redline.rms*3&&voice.peak<1)
 }
 console.log({radio,idle,redline,muted,light,squeal})
}finally{await browser.close()}
