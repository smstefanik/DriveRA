import {createScene} from './scene.js'
import {Session,gear,revs,format,target} from './racing.js'
import {Flight} from './flight.js'
import {pitDistance} from './terrain.js'
import {ahead,wrap,length,mapPoint,sample,mapPosition,turns} from './course.js'
import {beep,initSound,engine} from './sound.js'

const $=id=>document.getElementById(id)
const icon=id=>'<svg><use href="#'+id+'"/></svg>'
const panel=$('panel')
let mode='race',sound=true,best=0,cockpit=false,render,session,phase='menu',count=0,last=0
const held=new Set(),fingers=new Map()
function clear(){held.clear();fingers.clear();document.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'))}
try{best=Number(localStorage.getItem('ra-best'))||0;sound=localStorage.getItem('ra-audio')!=='off'}catch{}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
function refresh(){
 for(const k of ['race','trial','fly'])$(k).setAttribute('aria-pressed',mode===k)
 $('start').firstElementChild.textContent=mode==='fly'?'Start Free Flight':mode==='race'?'Start Race':'Start Time Trial'
 $('pb').textContent=best?'Best '+format(best):'Unlimited laps'
 document.querySelectorAll('.sound').forEach(b=>{
   b.innerHTML=icon(sound?'sound':'mute')+(b.closest('dialog')?'Sound '+(sound?'on':'off'):'')
   b.title=sound?'Mute audio':'Enable audio'
   b.setAttribute('aria-label',b.title)
 })
}
function toggleSound(){
 sound=!sound;save('ra-audio',sound?'on':'off')
 if(sound){initSound();beep(false)}
 refresh()
}
function show(title,body,actions){
 panel.innerHTML='<h2>'+title+'</h2>'+body
 actions.forEach(([text,act,cls])=>{
   const b=document.createElement('button')
   b.textContent=text;b.onclick=act;b.className=cls||''
   panel.append(b)
 })
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 refresh()
}
function controls(){
 show('Controls',[
  ['Accelerate','W &nbsp; / &nbsp; ↑'],['Brake','S &nbsp; / &nbsp; ↓'],['Steer','A D &nbsp; / &nbsp; ← →'],['Change camera','C'],['Request / cancel pit lane','B'],['Pause / resume','Esc &nbsp; / &nbsp; P'],['Sound','M']
 ].map(([title,key])=>'<div class="row">'+title+'<em>'+key+'</em></div>').join('')+
 '<p>Use Pit before the split after Turn 14, then keep accelerating. The entry, 50 mph limiter and exit are assisted.</p><p>In Free Flight, use WASD to move, Q/E to descend or climb, and drag to look around. On touchscreens use the joystick and height arrows.</p><p>On touchscreens, hold the pedals and steering arrows together. Tap the camera to switch views.</p><p>Steering assist follows the road. Tap to hold your line and brake when the red cue appears. The numbered boards count down in 100-foot steps.</p><small>Track outline adapted from <a href="https://commons.wikimedia.org/wiki/File:Road_America.svg" target="_blank" rel="noopener">Will Pittenger</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><br>Elevations from USGS 3DEP along a route by <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>.</small>',
 [['Back',closePanel,'start']])
}
function lapTime(){
 return session.player.s<0?0:session.time-session.lapStart
}
function closePanel(){
 if(phase==='paused')pauseMenu()
 else panel.close()
}
function menu(){
 panel.close();clear();resetStick();phase='menu'
 $('flight').hidden=true;$('hud').hidden=true;$('menu').hidden=false
 engine(0,false,false);refresh()
}
function start(){
 if(phase==='loading')return
 panel.close();clear();phase='loading';$('start').firstElementChild.textContent='Preparing grid…'
 if(sound&&mode!=='fly')initSound()
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   try{
     render??=createScene($('view'))
     if(mode==='fly'){
       session=new Flight()
       phase='flying'
       $('menu').hidden=true;$('flight').hidden=false
       $('flight').classList.remove('clean')
       $('boost').setAttribute('aria-pressed','false')
       $('jump').value=''
       fly(0);last=performance.now()
       return
     }
     session=new Session(mode==='race')
     $('placeBox').hidden=!session.race
     $('dots').innerHTML=session.bots.map(()=>'<circle r="30"/>').join('')
     count=3.2;phase='running'
     render(session,cockpit,0);updateHUD()
     $('menu').hidden=true;$('hud').hidden=false
     last=performance.now()
   }catch(error){
     console.error(error);menu()
     show('3D unavailable','<p>Enable WebGL 2 and hardware acceleration in your browser, then reload the game.</p>',[['Back',menu]])
   }
 }))
}
function pauseMenu(){
 show('Paused','<p>'+(session.race?'Race':'Time Trial')+' &nbsp; / &nbsp; Lap '+session.lap+' &nbsp; / &nbsp; '+format(lapTime())+'</p>',[
 ['Resume',resume,'start'],['Restart',start],['Controls',controls],['Sound',toggleSound,'sound'],['Main menu',menu]])
}
function pause(){
 if(phase!=='running')return
 phase='paused';engine(0,false,false);clear();pauseMenu()
}
function resume(){
 panel.close();phase='running';last=performance.now();clear()
}
function finish(){
 phase='finished';engine(0,false,false);clear()
 show(session.rank===1?'Race won':'Race complete',
 '<div class="row">Position<em>'+session.rank+' / 8</em></div>'+session.splits.map((t,i)=>'<div class="row">Lap '+(i+1)+'<span>'+format(t)+'</span></div>').join('')+
 '<div class="row">Race time<em>'+format(session.player.finish)+'</em></div>',
 [['Race again',start,'start'],['Main menu',menu]])
}
function camera(){cockpit=!cockpit}
function updateHUD(){
 const p=session.player,t=ahead(p.s),distance=wrap(t.s-p.s)
 $('place').innerHTML=session.rank+'<em> / 8</em>'
 $('lap').innerHTML=(session.ended?3:session.lap)+(session.race?'<em> / 3</em>':'')
 $('time').textContent=format(lapTime())
 $('record').textContent=(session.last?'Last '+format(session.last)+'  ':'')+(!session.race&&best?'Best '+format(best):'')
 $('speed').textContent=Math.round(p.v*2.23694)
 $('gear').textContent=gear(p.v)
 $('rpm').style.transform='scaleX('+revs(p.v)+')'
 const direction=sample(t.s).k>0?'↱':'↰'
 let msg=direction+'  '+(t.name.startsWith('Turn ')?t.name:'T'+t.n+' · '+t.name)+(distance<length/2?'  /  '+Math.round(distance*3.28084)+' ft':'')
 const warn=p.v>target(p.s+12)+1||Math.abs(p.x)>6.65
 if(warn)msg=Math.abs(p.x)>6.65?'OFF TRACK':direction+'  BRAKE   /   T'+t.n
 const d=pitDistance(p.s)
 const label=session.inPit?'In pit':session.pitRequested?'Pit ✓':'Pit'
 $('pit').textContent=label
 $('pit').setAttribute('aria-label',session.pitRequested?'Cancel pit request':'Request pit lane')
 $('pit').setAttribute('aria-pressed',session.inPit||session.pitRequested)
 $('pit').disabled=session.inPit
 if(session.inPit)msg=d< -398?'Pit entry':d<348?'Pit lane  /  50 mph':'Pit exit  /  Merge'
 else if(!warn&&d>=-732&&d< -543)msg=session.pitRequested?'Pit entry requested':'Pit lane  /  B or tap Pit'
 $('hint').textContent=msg;$('hint').classList.toggle('warn',warn&&!session.inPit)
 $('center').textContent=count>0?Math.min(3,Math.ceil(count)):count>-.82?'GO!':session.flash&&session.time-session.lapStart<1.8?session.flash:''
 function dot(el,d){
   const [x,y]=mapPosition(sample(d.s,d.x).p)
   el.setAttribute('cx',x);el.setAttribute('cy',y)
 }
 dot($('me'),p);session.bots.forEach((d,i)=>dot($('dots').children[i],d))
}
function loop(now){
 requestAnimationFrame(loop)
 if(phase!=='running'&&phase!=='flying')return
 const dt=Math.min(.1,Math.max(0,(now-last)/1000));last=now
 if(phase==='flying')return fly(dt)
 const down=(a,b)=>held.has(a)||held.has(b)||[...fingers.values()].includes(a)
 const input={gas:down('ArrowUp','KeyW'),brake:down('ArrowDown','KeyS'),steer:+down('ArrowRight','KeyD')-down('ArrowLeft','KeyA')}
 const prev=count;count-=dt
 if(sound&&prev>0&&Math.ceil(prev)!==Math.ceil(count))beep(count<=0)
 const laps=session.lap
 let remaining=Math.min(dt,-count)
 while(remaining>0){
   const step=Math.min(1/100,remaining)
   session.update(step,input)
   remaining-=step
 }
 if(session.lap>laps&&!session.race){
   const pb=!best||session.last<best
   if(pb){best=session.last;save('ra-best',best)}
   session.flash=pb?'New best!':'Lap '+laps+' complete'
 }
 engine(session.player.v,input.gas,sound)
 updateHUD();render(session,cockpit,dt)
 if(session.ended)finish()
}
$('path').setAttribute('d','M'+Array.from({length:420},(_,i)=>mapPoint(i*length/420)).join('L')+'Z')
$('start').onclick=start
$('controls').onclick=controls
$('cam').onclick=camera
$('pauseBtn').onclick=pause
document.querySelector('.sound').onclick=toggleSound
for(const k of ['race','trial','fly'])$(k).onclick=()=>{mode=k;refresh()}
if(!document.fullscreenEnabled)$('full').hidden=true
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
panel.oncancel=e=>{e.preventDefault();if(phase==='paused'&&panel.querySelector('.sound'))resume();else if(phase!=='finished')closePanel()}
window.addEventListener('keydown',e=>{
 if(e.repeat||e.metaKey||e.altKey||e.ctrlKey)return
 if(phase==='flying'){
   if(e.code==='Escape')return menu()
   if(e.code==='KeyH')$('flight').classList.toggle('clean')
   if(e.target===$('jump')||e.code==='Tab')return
   if(e.code.startsWith('Arrow'))e.preventDefault()
   held.add(e.code)
   return
 }
 if(e.code==='KeyM')toggleSound()
 if(e.code==='KeyP'&&phase==='paused')return resume()
 if(phase==='menu'&&!panel.open&&e.code==='Enter'&&!e.target.closest('button'))return start()
 if(phase!=='running')return
 if(e.code==='Tab'||(e.code==='Enter'&&e.target.closest('button')))return
 e.preventDefault()
 if(e.code==='Escape'||e.code==='KeyP')pause()
 else if(e.code==='KeyC')camera()
 else if(e.code==='KeyB')session.togglePit()
 else held.add(e.code)
})
window.addEventListener('keyup',e=>held.delete(e.code))
window.addEventListener('blur',()=>{clear();resetStick();pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
document.querySelectorAll('[data-key]').forEach(b=>{
 b.onpointerdown=e=>{
   e.preventDefault();b.setPointerCapture(e.pointerId);fingers.set(e.pointerId,b.dataset.key);b.classList.add('pressed')
 }
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{fingers.delete(e.pointerId);b.classList.remove('pressed')}
 b.oncontextmenu=e=>e.preventDefault()
})
$('pit').onclick=()=>session.togglePit()
$('exitFly').onclick=menu
$('boost').onclick=()=>$('boost').setAttribute('aria-pressed',$('boost').getAttribute('aria-pressed')!=='true')
for(const turn of turns)$('jump').add(new Option('T'+turn.n+' · '+turn.name,turn.n))
$('jump').onchange=()=>{
 session.jump($('jump').value)
 $('jump').value='';$('jump').blur()
}
const stick={x:0,y:0}
let drag=null
function resetStick(){
 stick.x=stick.y=0;drag=null
 $('stick').firstElementChild.style.transform=''
}
$('stick').onpointerdown=e=>{
 $('stick').setPointerCapture(e.pointerId)
 $('stick').onpointermove(e)
}
$('stick').onpointermove=e=>{
 if(!$('stick').hasPointerCapture(e.pointerId))return
 const b=$('stick').getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2
 const len=Math.max(34,Math.hypot(x,y))
 stick.x=x/len;stick.y=y/len
 $('stick').firstElementChild.style.transform='translate('+stick.x*34+'px,'+stick.y*34+'px)'
}
$('stick').onlostpointercapture=resetStick
$('flight').onpointerdown=e=>{
 if(e.target.closest('button,select,#stick,.flightPanel'))return
 $('jump').blur()
 $('flight').setPointerCapture(e.pointerId);drag=e
}
$('flight').onpointermove=e=>{
 if(drag?.pointerId!==e.pointerId)return
 const scale=2.35/Math.max(460,Math.min(innerWidth,innerHeight))
 session.look((e.clientX-drag.clientX)*scale,(e.clientY-drag.clientY)*scale)
 drag=e
}
$('flight').onlostpointercapture=e=>{if(drag?.pointerId===e.pointerId)drag=null}
function fly(dt){
 const keys=new Set([...held,...fingers.values()])
 session.update(dt,keys,stick,$('boost').getAttribute('aria-pressed')==='true')
 const [x,z]=mapPosition(session.position)
 $('pointer').setAttribute('transform','translate('+x+','+z+') rotate('+(-session.yaw*180/Math.PI)+')')
 $('altitude').textContent=Math.round(session.altitude*3.28084)+' ft AGL'
 render(session,false,dt)
}
refresh();requestAnimationFrame(loop)
