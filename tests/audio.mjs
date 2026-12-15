import {chromium} from 'playwright-core'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true})
try{
 const page=await browser.newPage()
 const bundle=await build({stdin:{contents:`
 import {initSound,engine} from './src/sound.js'
 window.renderEngine=async (speed,on)=>{
   const ctx=new OfflineAudioContext(2,24000,48000)
   window.AudioContext=function(){return ctx}
   ctx.resume=async ()=>{}
   initSound()
   engine(speed,true,on)
   const buffer=await ctx.startRendering()
   const data=buffer.getChannelData(0).slice(12000)
   let peak=0,rms=0,crossings=0
   for(let i=0;i<data.length;i++){
     peak=Math.max(peak,Math.abs(data[i]))
     rms+=data[i]*data[i]
     if(i&&data[i-1]<0&&data[i]>=0)crossings++
   }
   return {peak,rms:Math.sqrt(rms/data.length),crossings}
 }
 `,resolveDir:process.cwd()},bundle:true,write:false})
 const render=async(speed,on=true)=>{
   await page.addScriptTag({content:bundle.outputFiles[0].text})
   return page.evaluate(([speed,on])=>window.renderEngine(speed,on),[speed,on])
 }
 const idle=await render(0),redline=await render(21.9),muted=await render(21.9,false)
 assert.ok(idle.rms>.002&&redline.rms>.002)
 assert.ok(redline.crossings>3*idle.crossings)
 assert.ok(redline.peak<1&&idle.peak<1)
 assert.equal(muted.peak,0)
 console.log({idle,redline,muted})
}finally{await browser.close()}
