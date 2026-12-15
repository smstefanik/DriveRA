import * as T from 'three'
import {box,oval,rod,bake,sign,place} from './graphics.js'
import {sample} from './course.js'
import {smooth,pitDistance} from './terrain.js'
import {boxAt,boxX,crewTime} from './pit.js'

const orange=0xff7000,black=0x11151f,gray=0x404650
// Local +Z faces the car. The marshal's right arm can wave drivers in.
export function mechanic(kneel=false,signal=false,orange=0xff7000){
 const g=new T.Group(),suit=new T.Group(),arm=new T.Group()
 g.add(suit,arm)
 const y=kneel?.43:.92
 for(const s of [-1,1]){
   const x=s*.135,knee=[x,kneel?.13:.51,kneel?.25:.042],foot=[x,.09,kneel?-.21:s*.08]
   rod(suit,black,[x,y,0],knee,.104)
   rod(suit,black,knee,foot,.087)
   oval(suit,gray,...knee,.101,.107,.108)
   box(suit,black,x,.067,foot[2]+.046,.17,.125,.31)
   box(suit,orange,x,.044,foot[2]+.046,.176,.022,.317)
 }
 const body=new T.Group();body.position.y=y;g.add(body)
 body.rotation.x=kneel?.32:.015
 oval(body,black,0,.209,0,.245,.345,.162)
 oval(body,orange,0,.36,0,.269,.214,.179)
 box(body,black,0,.15,0,.436,.068,.31)
 for(const s of [-1,1]){
   const shoulder=[s*.242,.418,0],elbow=[s*.307,.16,.107],hand=[s*.127,.125,.27]
   if(kneel){elbow[1]=.237;elbow[2]=.23;hand[1]=.13;hand[2]=.44}
   if(signal&&s===1){
     arm.position.set(...shoulder);body.add(arm)
     rod(arm,orange,[0,0,0],[.24,.08,0],.082)
     rod(arm,black,[.24,.08,0],[.32,.375,.05],.065)
     oval(arm,orange,.32,.402,.05,.068,.105,.07)
     continue
   }
   rod(body,orange,shoulder,elbow,.083)
   oval(body,orange,...shoulder,.089,.089,.092)
   rod(body,black,elbow,hand,.071)
   oval(body,black,...hand,.073,.069,.09)
 }
 oval(body,black,0,.561,0,.126,.12,.12)
 oval(body,orange,0,.719,.014,.166,.192,.175)
 oval(body,black,0,.724,.052,.17,.115,.168)
 oval(body,0x275069,0,.743,.082,.151,.065,.145)
 oval(body,orange,0,.623,.094,.137,.064,.111)
 for(const s of [-1,1])oval(body,black,s*.16,.703,0,.037,.08,.073)
 box(body,black,0,.898,.018,.055,.024,.126)
 if(kneel){
   box(body,gray,0,.114,.5,.285,.13,.28)
   rod(body,black,[0,.11,.55],[0,.11,.79],.056)
 }
 bake(suit);bake(body);bake(arm)
 return {g,arm,body}
}

export function pitCrew(scene,player,spec){
 const teamColor=spec.id==='redbull'?0x103397:orange
 const bay=new T.Group()
 place(bay,sample(boxAt,boxX));scene.add(bay)
 const marshal=mechanic(false,true,teamColor)
 bay.add(marshal.g)
 const pole=new T.Group();bay.add(pole)
 rod(pole,black,[0,.1,0],[0,2.16,0],.028)
 box(pole,black,0,2.22,0,1.17,.81,.07)
 const board=[(spec.number||81)+'  PIT','STOP','GO'].map((word,i)=>sign(pole,word,'#fff',['#dc5300','#c91319','#008e46'][i],0,2.22,.04,1.04,.65))
 const jack=new T.Group()
 bay.add(jack)
 box(jack,gray,0,.05,-2.82,.45,.09,.86)
 rod(jack,black,[0,.075,-3.07],[.5,1.02,-4.23],.047)
 for(const x of [-.24,.24])rod(jack,black,[x-.055,.104,-3],[x+.055,.104,-3],.106)
 const pad=box(jack,orange,0,.08,-2.54,.38,.06,.24)
 const workers=player.wheels.map(wheel=>{
   const crew=mechanic(true,false,teamColor),spare=wheel.clone()
   const {x,z}=wheel.position,side=Math.sign(x)
   crew.g.rotation.y=-side*Math.PI/2
   bay.add(crew.g,spare)
   return {crew,spare,wheel,x,z,side}
 })
 return game=>{
   if(game.flight){bay.visible=false;return}
   const p=game.player,d=pitDistance(p.s)-boxAt,t=crewTime(game)
   bay.visible=game.inPit&&Math.abs(d)<175
   if(!bay.visible){
     for(const {wheel,x,z} of workers)wheel.position.set(x,wheel.position.y,z)
     return
   }
   // Bring the tools to the stationary car, leaving its position and yaw intact.
   if(!game.serviced){
     place(bay,t?sample(p.s,p.x):sample(boxAt,boxX))
     if(t)bay.rotateY(-p.heading)
   }
   const release=game.serviced?smooth(d/5):0
   const clear=game.serviced?1:t?smooth((t-3.15)/.85):smooth((d+.65)/1.35)
   marshal.g.position.set(.63+1.96*clear,0,-4.4)
   marshal.arm.rotation.z=clear?1.15:t?.64:Math.sin(game.time*7)*.85+.44
   pole.position.set(2.58*clear,0,-4)
   board.forEach((m,i)=>m.visible=i===(game.serviced?2:t||d> -3?1:0))
   const lift=smooth((t-.08)/.44)*(1-smooth((t-3.1)/.46))
   player.root.position.y+=lift*.14
   pad.position.y=.08+lift*.14
   jack.position.x=2.57*smooth((clear-.32)/.68)
   jack.position.z=(game.spec.year?2.54-game.spec.length/2:0)-.58*(1-smooth(t/.25)+smooth((t-3.41)/.25))
   for(const [i,{crew,spare,wheel,x,z,side}] of workers.entries()){
     const wheelTime=i===game.troubleWheel?t:game.service
     const out=smooth((t-.65)/.74),swap=game.serviced?1:smooth((t-1.39)/.84),on=smooth((wheelTime-2.23)/.78)
     const pull=out-on
     crew.g.position.set(side*(1.64+.58*pull+.66*clear),0,z+.06)
     crew.body.rotation.x=.32+.19*pull-.24*clear
     wheel.position.x=x+side*.66*pull
     // The used tire rolls away as the replacement rolls onto the hub axis.
     const gap=1.02*Math.min(swap,1-swap)
     wheel.position.z=z+Math.sign(z)*(swap<.5?gap:-gap)
     spare.position.set(x+side*.66,wheel.position.y+.14*lift,z+Math.sign(z)*(swap<.5?gap-1.02:1.02-gap))
     spare.rotation.x=swap*2.76
     spare.visible=release<.9
   }
 }
}
