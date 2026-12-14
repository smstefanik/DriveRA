import {Session,target} from '../src/racing.js'
import {sample} from '../src/course.js'
for(let run of ['full','brake','steer','casual']){
 const game=new Session(true)
 let grass=0,steer=0,brake
 for(let n=0;n<60000&&!game.ended;n++){
  const p=game.player
  if(n%19===0||run!=='casual'){
    steer=['steer','casual'].includes(run)?Math.sign(sample(p.s+14).k*p.v**2*.091-p.x*.9)*Number(Math.abs(sample(p.s+14).k*p.v**2*.091-p.x*.9)>1.6):0
    brake=run!=='full'&&p.v>target(p.s+12)+1
  }
  game.update(.01,{steer,gas:true,brake})
  if(Math.abs(p.x)>6.65)grass+=.01
 }
 console.log(run,game.rank,game.time,game.splits,grass,game.bots.map(d=>[~~d.finish,~~d.s]))
}
