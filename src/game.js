import {turntable} from './turntable.js'
import {neighborhood,streets,closures} from './brookfield.js'
import {assistedInput,steeringResponse,cornerSpeed} from './driving-aids.js'
import {settings,mobile,drivingPicker,persist,views} from './mobile.js'
import {drawPodium} from './podium.js'
import {classification,timingTower,defaultInitials} from './timing.js'
import {prepareSkins} from './road/skins.js'
import {atlasReady} from './atlas/materials.js'
import {graphicsPicker} from './visuals.js'
import {FreeDrive} from './free-drive.js'
import {vehicles,formula,roadCars} from './vehicles.js'
import {createScene} from './scene.js'
import {Session,gear,revs,format} from './racing.js'
import {Flight} from './flight.js'
import {pitDistance} from './terrain.js'
import {ahead,wrap,length,mapPoint,sample,mapPosition,turns} from './course.js'
import {boxAt,boxX,serviceTime,crewTime,pitMph,tolerance} from './pit.js'
import {raceRadio} from './radio.js'
import {victoryMusic,playRadio,beep,impact,glassBreak,initSound,engine} from './sound.js'

const $=id=>document.getElementById(id)
if(typeof BUILD_TIME!=='undefined'){
 const stamp=$('buildTime')
 stamp.dateTime=BUILD_TIME
 stamp.textContent='Build · '+new Date(BUILD_TIME).toLocaleString('en-US',{
   month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit',second:'2-digit',timeZoneName:'short'
 })
}
const icon=id=>'<svg><use href="#'+id+'"/></svg>'
const panel=$('panel')
let updateTower
let mode='race',sound=true,best=0,render,session,phase='menu',count=0,last=0,delay=0
const held=new Set(),fingers=new Map()
let touchSteer=0,steeringId=null,pedalId=null
function resetSteering(){
 steeringId=null
 $('steering').classList.remove('pressed')
 setSteering(0)
}
function setSteering(position){
 touchSteer=Math.max(-1,Math.min(1,position))
 const pad=$('steering')
 pad.style.setProperty('--position',50+50*touchSteer+'%')
 pad.setAttribute('aria-valuenow',Math.round(100*touchSteer))
}
function clear(){resetSteering();pedalId=null;held.clear();fingers.clear();document.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'))}
function handlingPicker(options=false){
 drivingPicker(panel,level=>{
   if(phase==='paused')session.difficulty=level
 },options)
}
function drawGame(game,dt){
 render(game,settings.view==='Cockpit',dt,settings.view==='High chase')
}
const display=turntable()
let selected=formula,preview
const bestKey=()=>selected===formula?'ra-best':'ra-best-'+selected.id
try{
 const saved=localStorage.getItem('ra-car')
 selected=vehicles.find(car=>car.id===(saved==='escort'?'tempo':saved))||formula
 sound=localStorage.getItem('ra-audio')!=='off'
}catch{}
const initials=$('initials')
const initialsKey=()=> 'ra-initials-'+selected.id
const cleanInitials=value=>value.replace(/[^a-z]/gi,'').slice(0,3).toUpperCase()
initials.onfocus=()=>initials.select()
initials.oninput=()=>{
 const code=cleanInitials(initials.value)
 if(code!==initials.value)initials.value=code
 save(initialsKey(),code)
}
initials.onkeydown=e=>{
 if(e.key==='Enter')initials.blur()
}
function selectVehicle(spec){
 selected=spec
 initials.placeholder=defaultInitials(spec)
 initials.value=''
 try{initials.value=cleanInitials(localStorage.getItem(initialsKey())||'')}catch{}
 best=0
 try{best=Number(localStorage.getItem(bestKey()))||0}catch{}
 $('menu').dataset.car=spec.id
 display.select(spec)
 $('modelYear').textContent=spec.year||spec.number
 $('driverName').textContent=spec.driver||spec.name
 $('driverInfo').textContent=spec.year?spec.paint+' · '+spec.type:spec.team+' · '+spec.name.split(' ').at(-1)
 refresh()
}
function showVehicle(spec){
 preview=spec
 $('carPreview').dataset.car=spec.id
 $('carYear').textContent=spec.year||'No. '+spec.number
 $('carName').textContent=spec.name
 $('carFinish').textContent=spec.paint+'  ·  '+(spec.driver||spec.type)
 for(const button of $('carOptions').children)button.setAttribute('aria-pressed',button.dataset.id===spec.id)
}
for(const spec of vehicles){
 const option=document.createElement('button')
 option.dataset.id=spec.id
 option.innerHTML='<i></i><span>'+spec.name+'</span><small>'+(spec.year||'#'+spec.number)+'</small>'
 option.firstElementChild.style.backgroundColor='#'+spec.color.toString(16).padStart(6,'0')
 option.onclick=()=>showVehicle(spec)
 $('carOptions').append(option)
}
$('garageBtn').onclick=()=>{
 showVehicle(selected)
 $('garage').showModal()
 $('carOptions').querySelector('[aria-pressed=true]').focus()
}
$('closeGarage').onclick=()=>$('garage').close()
$('chooseCar').onclick=()=>{
 selectVehicle(preview)
 save('ra-car',selected.id)
 $('garage').close()
}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
const free=()=>$('venue').value!=='road'
const brook=()=>$('venue').value==='brookfield'
let neighborhoodMap,brookMode='drive'
const flying=()=>brook()?brookMode==='fly':!free()&&mode==='fly'
function showNeighborhoodMap(active,flight=false){
 $('streetMap')?.remove()
 const map=$(flight?'flightMap':'map')
 map.firstElementChild.style.display=active?'none':''
 if(!active)return
 map.hidden=false
 map.insertAdjacentHTML('afterbegin',`<svg id="streetMap" viewBox="-565 -545 910 935">
   <g stroke="white" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round">
   ${streets.map(([,points])=>'<polyline points="'+points.join(' ')+'"/>').join('')}</g>
   ${closures.map(([x,z])=>'<circle stroke="#321809" stroke-width="5" fill="#ff5732" cx="'+x+'" cy="'+z+'" r="21"/>').join('')}
   <path id="here" fill="#ffb829" stroke="#13151a" stroke-width="8" d="M0 -51L34 32L0 18L-34 32Z"/></svg>`)
}
$('venue').onchange=refresh
function refresh(){
 const lot=free()
 $('menu').classList.toggle('cinema',lot)
 $('town').textContent=brook()?'Brookfield, WI':lot?'Oak Creek, WI':'Elkhart Lake, WI'
 document.querySelector('h1').innerHTML=brook()?'Crestview<br><em>Circle</em>':lot?'South Shore<br><em>Cinema</em>':'Road<br><em>America</em>'
 document.querySelector('.stats').innerHTML=brook()?'© OpenStreetMap contributors · ODbL':lot?'Marcus Theatres<i></i>7261 S 13th St':'4.048 miles<i></i>14 turns<i></i>172 ft drop'
 document.querySelector('.modes').hidden=lot&&!brook()
 $('race').hidden=$('trial').hidden=lot
 $('drive').hidden=!brook()
 $('fly').querySelector('small').textContent=brook()?'Aerial view':'Explore track'
 document.querySelector('.circuit').hidden=lot
 $('freeInfo').hidden=!lot||brook()
 for(const k of ['race','trial','drive','fly'])$(k).setAttribute('aria-pressed',(brook()?brookMode:mode)===k)
 $('start').firstElementChild.textContent=flying()?'Start Free Flight':lot?'Start Free Drive':mode==='race'?'Start Race':'Start Time Trial'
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
 if(phase==='finished')victoryMusic(sound?results[0].max:null)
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
 const touchHelp='<p>Slide the steering wheel left or right. Move farther for tighter turns. Hold steady to keep the same angle or lift to straighten. Slide between Gas and Brake with your other thumb. Tap the camera to switch views.</p>'+
   (free()?'':'<p>Auto acceleration starts at GO. Auto braking slows you for corners. Both switch off in the pits. The racing line shows when to accelerate (green), ease off (yellow) or brake (red).</p>')
 if(brook()&&flying()){
   show('Free Flight','<p>Use WASD or the joystick to move. Drag or use the arrow keys to look around. Q and E or the height arrows move down and up.</p><p>Hold Shift or tap Fast to speed up. Jump to a street or the whole neighborhood from the viewpoint menu. Press Esc or tap Exit to return.</p>',[['Back',closePanel,'start']])
   return
 }
 if(free()){
   show('Controls',touchHelp+'<p>W / ↑ accelerates. Hold S / ↓ or the brake pedal to stop and reverse. A / D or ← / → steers.</p><p>C switches cameras. P or Esc pauses. Restart returns you to '+(brook()?'your starting spot. The Atlas backs out with Brake / R. The Passat drives out forward.</p><small>Map © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · ODbL. Elevation via AWS Terrain Tiles.</small>':'the entrance aisle.</p>'),[['Back',closePanel,'start']])
   panel.querySelector('h2').append(panel.querySelector('.start'))
   handlingPicker()
   return
 }
 show('Controls',touchHelp+[
  ['Accelerate','W &nbsp; / &nbsp; ↑'],['Brake / hold to reverse','S &nbsp; / &nbsp; ↓'],['Steer','A D &nbsp; / &nbsp; ← →'],['Change camera','C'],['Request / cancel pit lane','B'],['Pause / resume','Esc &nbsp; / &nbsp; P'],['Sound','M']
 ].map(([title,key])=>'<div class="row">'+title+'<em>'+key+'</em></div>').join('')+
 '<p>In Race and Time Trial, J selects a turn, R retries it and [ / ] switch turns.</p><p>Hold S / ↓ or Brake / R at a standstill to reverse. Release to stop. Press B or tap Pit to book a stop. Steer right after Turn 14, line up with the crew and steer left to merge after the wall. In races, stop on lap 2 or take a 60-second penalty. The limiter holds 70 mph. Brake on the marks. Accelerate on green.</p><p>In Free Flight, use WASD to move, Q/E to descend or climb, and drag to look around. On touchscreens use the joystick and height arrows.</p><p>Tap the camera to switch views.</p><p>Brake before turning. Grass and gravel reduce grip. Hard impacts cause spins and damage. Watch tire condition beside the speedometer. The numbered boards count down in 100-foot steps.</p><small>Track outline adapted from <a href="https://commons.wikimedia.org/wiki/File:Road_America.svg" target="_blank" rel="noopener">Will Pittenger</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><br>Elevations from USGS 3DEP along a route by <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>.</small>',
 [['Back',closePanel,'start']])
 panel.querySelector('h2').append(panel.querySelector('.start'))
 handlingPicker(true)
 graphicsPicker(panel)
}
function lapTime(){
 return !session.started?0:session.time-session.lapStart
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
 if(mobile&&phase==='menu'&&innerWidth>innerHeight&&canExpand&&!document.fullscreenElement){
   document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{})
 }
 panel.close();clear();phase='loading';$('start').firstElementChild.textContent=free()?'Loading map…':'Preparing grid…'
 if(sound&&!flying())initSound()
 requestAnimationFrame(()=>requestAnimationFrame(async()=>{
   try{
     if(free()||mode!=='fly'){
       if(free()||selected.year)await Promise.all([atlasReady(),...roadCars.map(prepareSkins)])
       else await prepareSkins(selected)
     }
     render??=createScene($('view'))
     const map=brook()?(neighborhoodMap??=neighborhood()):null
     if(flying()){
       session=new Flight(map)
       showNeighborhoodMap(!!map,true)
       const jump=$('jump')
       jump.length=1
       if(map){
         jump.add(new Option('Whole neighborhood','overview'))
         for(const name of Object.keys(map.viewpoints))jump.add(new Option(name,name))
       }else{
         jump.add(new Option('Pit straight','pits'))
         jump.add(new Option('Whole circuit','overview'))
         for(const turn of turns)jump.add(new Option('T'+turn.n+' · '+turn.name,turn.n))
       }
       phase='flying'
       $('menu').hidden=true;$('flight').hidden=false
       $('flight').classList.remove('clean')
       $('boost').setAttribute('aria-pressed','false')
       $('jump').value=''
       fly(0);last=performance.now()
       return
     }
     getCall=raceRadio()
     lastCall=null
     session=free()?new FreeDrive(selected,map):new Session(mode==='race',selected,settings.difficulty)
     if(session.free)session.difficulty=settings.difficulty
     else session.aids=settings
     for(const el of document.querySelectorAll('.readouts,#record,#map,#pit,#hint,#center,#condition'))el.hidden=free()
     $('hud').querySelector('[data-key="ArrowDown"]').textContent='Brake / R'
     $('hud').style.setProperty('--livery',selected.year?'#e1e6f0':selected===formula?'#ff8700':'#639aff')
     $('carTag').textContent=selected.number||selected.year
     $('driverTag').textContent=selected.driver?.split(' ').at(-1)||selected.name
     $('placeBox').hidden=!session.race
     $('tower').hidden=!session.race
     updateTower=session.race?timingTower($('tower'),session,initials.value||defaultInitials(selected)):null
     showNeighborhoodMap(brook())
     $('dots').innerHTML=session.bots.map(()=>'<circle r="30"/>').join('')
     delay=1+Math.random()*1.8
     count=free()?-1:session.race?4.5+delay:3.2;phase='running'
     drawGame(session,0);updateHUD()
     $('menu').hidden=true;$('hud').hidden=false
     last=performance.now()
   }catch(error){
     console.error(error);menu()
     show('3D unavailable','<p>Enable WebGL 2 and hardware acceleration in your browser, then reload the game.</p>',[['Back',menu]])
   }
 }))
}
const distances=[50,100,200,400],speeds=[0,40,80,120]
let approach={index:0,distance:200,mph:80}
try{
 const saved=JSON.parse(localStorage.getItem('ra-approach'))
 if(Number.isInteger(saved?.index)&&turns[saved.index]&&distances.includes(saved.distance)&&speeds.includes(saved.mph))approach=saved
}catch{}
const canJump=()=>!session.free
function jumpTurn(step=0){
 const index=(approach.index+step+turns.length)%turns.length
 approach.index=index
 save('ra-approach',JSON.stringify(approach))
 session.jumpToTurn(turns[index],approach.distance,approach.mph)
 // The tower tracks car identities and gaps from before the jump.
 if(session.race)updateTower=timingTower($('tower'),session,initials.value||defaultInitials(selected))
 count=-1
 resume()
 updateHUD()
 drawGame(session,0)
}
function turnPicker(){
 const options=(values,unit)=>values.map(v=>'<option value="'+v+'">'+(v?v+unit:'Standing')+'</option>').join('')
 show('Jump to turn',`
   <div id="turnMap"><svg viewBox="-110 -70 1520 1140"><use href="#track"/></svg></div>
   <label class="row">Turn<select id="turnChoice">${turns.map((t,i)=>'<option value="'+i+'">'+t.n+' · '+t.name+'</option>').join('')}</select></label>
   <label class="row">Approach<select id="approach">${options(distances,' m')}</select></label>
   <label class="row">Speed<select id="entrySpeed">${options(speeds,' mph')}</select></label>
   <p>${session.race?'Race time and opponents continue on this lap.':'Timing resumes at the start line.'} Press R to retry.</p>`,[
   ['Jump & drive',()=>{
     approach={index:+$('turnChoice').value,distance:+$('approach').value,mph:+$('entrySpeed').value}
     jumpTurn()
   },'start'],['Cancel',resume]])
 const choice=$('turnChoice'),map=$('turnMap')
 choice.value=approach.index
 $('approach').value=approach.distance
 $('entrySpeed').value=approach.mph
 turns.forEach((turn,i)=>{
   const [x,y]=mapPoint(turn.s)
   const pin=document.createElement('button')
   pin.textContent=turn.n
   pin.setAttribute('aria-label',turn.name)
   pin.style.left=(x+110)/15.2+'%'
   pin.style.top=(y+70)/11.4+'%'
   pin.onclick=()=>{choice.value=i;choice.onchange()}
   map.append(pin)
 })
 choice.onchange=()=>map.querySelectorAll('button').forEach((pin,i)=>pin.setAttribute('aria-pressed',i===+choice.value))
 choice.onchange()
}
function pauseMenu(){
 show('Paused',session.free?'<p>'+(session.player.map?'Crestview Circle':'South Shore Cinema')+' · Free Drive</p>':'<p>'+(session.race?'Race':'Time Trial')+' &nbsp; / &nbsp; Lap '+session.lap+' &nbsp; / &nbsp; '+format(lapTime())+'</p>',[
 ['Resume',resume,'start'],
 ...(canJump()?[['Jump to turn · J',turnPicker],...(session.race||session.practice?[['Retry turn · R',()=>jumpTurn()]]:[])]:[]),
 ['Restart',start],['Controls',controls],['Sound',toggleSound,'sound'],['Main menu',menu]])
 handlingPicker()
}
function pause(){
 if(phase!=='running')return
 phase='paused';engine(0,false,false);clear();pauseMenu()
}
function resume(){
 panel.close();phase='running';last=performance.now();clear()
}
let results,elapsed
function leaveFinish(action){
 victoryMusic(null)
 panel.removeAttribute('data-finish')
 panel.replaceChildren()
 action()
}
function finish(){
 phase='coast';clear()
 elapsed=0
 results=classification(session,initials.value||defaultInitials(selected))
 $('hud').hidden=true
 panel.dataset.finish='coast'
 show(session.rank===1?'Race won':'Race complete',
   '<strong>P'+session.rank+' / 8 &nbsp; · &nbsp; '+format(session.player.finish)+(session.penalty?' &nbsp; +'+session.penalty+'s penalty included':'')+'</strong>'+
   '<ol>'+results.map(({code},i)=>'<li class="'+(i+1===session.rank?'you':'')+'">'+(i+1)+' &nbsp;'+code+'</li>').join('')+'</ol>',[])
}
function afterRace(dt){
 elapsed+=dt
 if(phase==='coast'){
   const scene=session.coast(dt)
   const burnout=scene.player.burnout||0
   if(scene.donutCenter&&panel.dataset.finish==='coast')panel.dataset.finish='donuts'
   engine(Math.max(scene.player.v*formula.top/selected.top,65*burnout),!!burnout,sound,scene.player)
   drawGame(scene,dt)
   if(!scene.coastComplete)return
   podium()
 }
 drawPodium($('podium'),results,elapsed)
}
function podium(){
 phase='finished';engine(0,false,false)
 elapsed=0
 panel.dataset.finish='podium'
 if(sound)victoryMusic(results[0].max)
 show(session.rank===1?'Race won':'Race complete',
 '<canvas id="podium" aria-label="Victory Lane. '+results.slice(0,3).map(({code},i)=>'P'+(i+1)+' '+code).join(', ')+'"></canvas><div class="summary"><div class="row">Position<em>'+session.rank+' / 8</em></div>'+session.splits.map((t,i)=>'<div class="row">Lap '+(i+1)+'<span>'+format(t)+'</span></div>').join('')+
 (session.penalty?'<div class="row">Missed lap 2 stop<em>+'+session.penalty+' s</em></div>':'')+
 '<div class="row">Race time<em>'+format(session.player.finish)+'</em></div></div>',
 [['Race again',()=>leaveFinish(start),'start'],['Main menu',()=>leaveFinish(menu)],['Sound',toggleSound,'sound']])
}
function camera(){
 settings.view=views[(views.indexOf(settings.view)+1)%views.length]
 persist()
}
let getCall,lastCall
function updateRadio(){
 const radio=$('radio'),call=getCall(session)
 radio.hidden=!call
 if(!call)return
 if(lastCall!==call.id){
   lastCall=call.id
   if(sound)playRadio(call.id)
   radio.style.setProperty('--team',selected.year?'#d3e1ef':selected.id==='redbull'?'#79aaff':'#ff8700')
   radio.querySelector('b').textContent=selected.driver?.split(' ').at(-1)??'Stefanik'
   radio.querySelector('em').textContent=selected.number||'P'+session.rank
   radio.querySelector('small').textContent=selected.team||selected.name.split(' ')[0]
   radio.classList.toggle('penalty',call.id==='penalty')
 }
 const message=radio.querySelector('strong')
 if(message.textContent!==call.text)message.textContent=call.text
}

function updateHUD(input={}){
 $('throttle').classList.toggle('active',!!input.gas)
 $('brake').classList.toggle('active',!!input.brake)
 const p=session.player
 $('speed').textContent=Math.round(p.v*2.23694)
 const engineSpeed=p.v*formula.top/selected.top
 $('gear').textContent=p.reverse?'R':gear(engineSpeed)
 $('rpm').style.transform='scaleX('+Math.max(revs(engineSpeed),session.startRevs||0)+')'
 $('cam').title=settings.view+' · Change camera'
 $('hud').classList.toggle('autoGas',!!session.aids?.auto&&!session.inPit&&!session.wrongWay)
 $('hud').classList.toggle('openSeat',settings.view==='Cockpit'&&!selected.year&&!p.crash)
 if(session.free){
   if(p.map)$('here').setAttribute('transform',`translate(${p.x} ${p.z}) rotate(${p.yaw*180/Math.PI})`)
   $('lights').hidden=true
   $('radio').hidden=true
   $('service').hidden=true
   $('hud').classList.remove('working')
   return
 }
 const t=ahead(p.s),distance=wrap(t.s-p.s)
 updateTower?.()
 $('place').innerHTML=session.rank+'<em> / 8</em>'
 $('lap').innerHTML=(session.ended?3:session.lap)+(session.race?'<em> / 3</em>':'')
 $('time').textContent=format(lapTime())
 const due=session.race&&session.lap===2&&!session.requiredStop
 const status=session.practice?'Practice · T'+(approach.index+1)+'   ':session.penalty?'+'+session.penalty+' s penalty   ':due?'Pit due · +60 s if missed   ':''
 $('record').textContent=status+(session.last?'Last '+format(session.last)+'  ':'')+(!session.race&&best?'Best '+format(best):'')
 const direction=sample(t.s).k>0?'↱':'↰'
 let msg=direction+'  '+(t.name.startsWith('Turn ')?t.name:'T'+t.n+' · '+t.name)+(distance<length/2?'  /  '+Math.round(distance*3.28084)+' ft':'')
 if(mobile)msg=direction+'  T'+t.n+(distance<length/2?'  /  '+Math.round(distance*3.28084)+' ft':'')
 const limit=settings.braking||settings.line?cornerSpeed(session,p.s+Math.max(4,p.v*.22)):session.target(p.s+15)*(1-.09*p.wear)
 const warn=p.v>limit+1||!!p.surface||p.cooldown>0
 if(warn)msg=p.surface?p.surface+'  /  LOW GRIP':direction+'  BRAKE   /   T'+t.n
 if(p.cooldown>0)msg=p.crash?'SPIN  /  Recovering': 'Contact  /  '+Math.round(p.damage*100)+'% damage'
 $('condition').textContent='Tires '+Math.round(100-p.wear*100)+'%'+(p.damage?'   DMG '+Math.round(p.damage*100)+'%':'')
 $('condition').classList.toggle('worn',p.wear>.6||p.damage>.2)
 const d=pitDistance(p.s)
 const label=session.inPit?'In pit':session.pitRequested?'Pit ✓':'Pit'
 $('pit').textContent=label
 $('pit').setAttribute('aria-label',session.inPit?'In pit lane':session.pitRequested?'Cancel pit request':'Request pit lane')
 $('pit').setAttribute('aria-pressed',session.inPit||session.pitRequested)
 $('pit').disabled=session.inPit
 const remaining=boxAt-d
 const docking=session.inPit&&!session.serviced&&remaining<45&&remaining> -45
 const released=session.inPit&&session.serviced&&remaining> -36
 const service=session.service
 if(session.inPit){
   msg=d< -398?'Pit entry':d>348?'Pit exit  /  Merge left':released?'GO  /  Fresh tires':
     service?'Pit stop  /  Hold':docking?'Box '+(selected.number||81)+'  /  Stop on marks':
     'Pit lane  /  '+pitMph+' mph'+(session.serviced?'':'  /  '+Math.round(remaining*3.28084)+' ft')
 }else if(!warn&&session.pitRequested&&d< -398&&d> -900)msg=d< -565?'Pit booked  /  After T14':'Pit entry  /  Steer right'
 else if(!warn&&d>=-732&&d< -480)msg='Pit lane  /  B or tap Pit'
 if(session.race&&count>0)msg=session.falseStart?'Early throttle / Stalled start':'Wait for lights out'
 $('hint').textContent=session.wrongWay?'⚠  WRONG WAY':msg
 $('hint').classList.toggle('warn',session.wrongWay||warn&&!session.inPit)
 updateRadio()
 const panel=$('service')
 panel.hidden=!docking&&!released
 $('hud').classList.toggle('working',!!service)
 if(!panel.hidden){
   const t=crewTime(session)
   const problem=session.delay&&service>=2.6&&service<2.6+session.delay
   const past=remaining< -tolerance
   const stop=!past&&remaining<10&&remaining<=tolerance+p.v*p.v/20
   panel.className=released?'go':service?'hold':stop||past?'braking':'approach'
   const offset=boxX-p.x
   const align=Math.abs(offset)>tolerance
   $('task').textContent=released?'GO':service?
     (problem?'Tire stuck':t<.6?'Jacks up':t<1.7?'Wheels off':t<3?'New tires':t<3.7?'Tightening':'Lowering'):
     align?(offset>0?'Move right':'Move left'):p.reverse?(past?'Reversing':'Release brake'):past?'Hold brake to reverse':p.v<.1?'Roll forward':stop?'Brake now':'To marks'
   $('stopTime').textContent=service||released?(service||session.lastStop).toFixed(2)+' s':
     (Math.abs(remaining)*3.28084).toFixed(1)+' ft'
   const bar=panel.querySelector('i')
   bar.style.transform=service||released?'scaleX('+(released?1:t/serviceTime)+')':
     'translateX('+Math.max(-48,Math.min(48,-remaining*4))+'%)'
 }
 $('lights').hidden=!(session.race&&count>0)
 if(!$('lights').hidden)Array.from($('lights').children).forEach((lamp,i)=>lamp.classList.toggle('on',count<=delay+4-i))
 let message=''
 if(count>0)message=session.race?'':Math.min(3,Math.ceil(count))
 else if(session.stalled)message='STALLED'
 else if(session.launchPower>0&&(session.launchPower<1||count>-.82))message='GO!'
 else if(session.flash&&session.time-session.lapStart<1.8)message=session.flash
 $('center').textContent=message
 function dot(el,d){
   // The race map shows lap progress. Only Free Flight needs lateral position.
   const [x,y]=mapPoint(d.s)
   el.setAttribute('cx',x);el.setAttribute('cy',y)
 }
 dot($('me'),p);session.bots.forEach((d,i)=>dot($('dots').children[i],d))
}
function loop(now){
 requestAnimationFrame(loop)
 if(phase==='menu'&&!panel.open&&!$('garage').open)return display.draw(now)
 if(phase!=='running'&&phase!=='flying'&&phase!=='coast'&&phase!=='finished')return
 // Preserve elapsed driving time through slow neighborhood frames. Still
 // limit catch-up after a stall and keep the 10 ms collision steps below.
 const dt=Math.min(session?.player?.map ? .5 : .1,Math.max(0,(now-last)/1000));last=now
 if(phase==='coast'||phase==='finished')return afterRace(dt)
 if(phase==='flying')return fly(dt)
 const down=(a,b)=>held.has(a)||held.has(b)||[...fingers.values()].includes(a)
 const keySteer=+down('ArrowRight','KeyD')-down('ArrowLeft','KeyA')
 const raw={gas:down('ArrowUp','KeyW'),brake:down('ArrowDown','KeyS'),
   steer:keySteer||steeringResponse(touchSteer,session.player.v,settings.difficulty)}
 const prev=count;count-=dt
 if(session.race&&prev>0)session.revOnGrid(4.5+delay-Math.max(0,count))
 const tick=v=>session.race?Math.max(0,Math.ceil(v-delay)):Math.ceil(v)
 if(sound&&prev>0&&(count<=0||tick(prev)!==tick(count)))beep(count<=0)
 const broken=session.brokenCount,markers=session.brokenMarkers?.size
 const oldHit=session.player.cooldown,stops=session.stops
 const laps=session.lap
 const input=assistedInput(session,raw,count<=0)
 let remaining=Math.min(dt,-count)
 while(remaining>0){
   const step=Math.min(1/100,remaining)
   session.update(step,input)
   remaining-=step
 }
 if(!session.free&&session.lap>laps&&!session.race){
   const pb=!best||session.last<best
   if(pb){best=session.last;save(bestKey(),best)}
   session.flash=pb?'New best!':'Lap '+laps+' complete'
 }
 if(sound&&session.brokenCount>broken)glassBreak()
 if(sound&&(session.player.cooldown>oldHit||session.brokenMarkers?.size>markers))impact()
 if(sound&&session.stops>stops)beep(true)
 const p=session.player,grid=session.startRevs||0
 const rpmSpeed=Math.max(p.v*formula.top/selected.top,21*(p.burnout||0),22*grid)
 const powered=(p.reverse?input.brake:input.gas)&&session.launchPower!==0&&!p.braking&&!session.service&&!p.crash
 engine(rpmSpeed,grid>0||powered,sound&&!session.stalled,p)
 updateHUD(input);drawGame(session,dt)
 if(session.ended)finish()
}
$('track').setAttribute('d','M'+Array.from({length:1300},(_,i)=>mapPoint(i*length/1300)).join('L')+'Z')
$('start').onclick=start
$('controls').onclick=controls
$('cam').onclick=camera
$('pauseBtn').onclick=pause
document.querySelector('.sound').onclick=toggleSound
for(const k of ['race','trial','drive','fly'])$(k).onclick=()=>{
 if(brook())brookMode=k
 else mode=k
 refresh()
}
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone
const canExpand=!standalone&&document.fullscreenEnabled&&!!document.documentElement.requestFullscreen
function screenHelp(){
 show('Play without tabs','<p>Open DriveRA in Safari and tap Share, then Add to Home Screen. Turn on Open as Web App and tap Add.</p><p>Launch DriveRA from the new icon and rotate your phone sideways.</p>',[['Back',closePanel,'start']])
}
$('full').hidden=!!standalone||(!canExpand&&!mobile)
if(!canExpand)$('full').setAttribute('aria-label','Play without tabs')
$('full').onclick=()=>{
 if(!canExpand)return screenHelp()
 if(document.fullscreenElement)return document.exitFullscreen()
 document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(screenHelp)
}
panel.oncancel=e=>{e.preventDefault();if(phase==='paused'&&panel.querySelector('.sound, #turnMap'))resume();else if(!panel.dataset.finish)closePanel()}
function checkStart(key){
 if(phase==='running'&&session.race&&count>0&&(key==='ArrowUp'||key==='KeyW'))session.falseStart=true
}
window.addEventListener('keydown',e=>{
 if($('garage').open||e.target===$('venue')||e.target===initials)return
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
 else if(canJump()&&e.code==='KeyJ'){pause();turnPicker()}
 else if(canJump()&&e.code==='KeyR')jumpTurn()
 else if(canJump()&&e.code==='BracketLeft')jumpTurn(-1)
 else if(canJump()&&e.code==='BracketRight')jumpTurn(1)
 else if(e.code==='KeyC')camera()
 else if(e.code==='KeyB'&&!session.free)session.togglePit()
 else {checkStart(e.code);held.add(e.code)}
})
window.addEventListener('keyup',e=>held.delete(e.code))
window.addEventListener('blur',()=>{clear();resetStick();pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
// Safari can still zoom on repeated taps. These controls use pointer events
// exclusively, so we can suppress native tap gestures without losing clicks elsewhere.
for(const control of document.querySelectorAll('#steering,#pedals,#stick,#flight [data-key]')){
 control.addEventListener('touchstart',e=>e.preventDefault(),{passive:false})
}
// Each thumb owns its control until release, even when it drifts outside.
for(const pad of [$('steering'),$('pedals')]){
 const steering=pad===$('steering')
 const owns=e=>e.pointerId===(steering?steeringId:pedalId)
 pad.onpointerdown=e=>{
   e.preventDefault()
   if(phase!=='running'||(steering?steeringId:pedalId)!==null)return
   if(steering)steeringId=e.pointerId
   else pedalId=e.pointerId
   pad.setPointerCapture(e.pointerId)
   pad.onpointermove(e)
 }
 pad.onpointermove=e=>{
   if(!owns(e))return
   const rect=pad.getBoundingClientRect()
   const x=(e.clientX-rect.left)/rect.width-.5
   if(steering){
     pad.classList.add('pressed')
     // The wheel stops 24 pixels inside each edge of the pad.
     setSteering(x*rect.width/Math.max(1,rect.width/2-24))
   }else{
     const [left,right]=pad.children
     const brake=x<0||$('hud').classList.contains('autoGas')
     const key=(brake?left:right).dataset.key
     if(fingers.get(pedalId)===key)return
     checkStart(key)
     fingers.set(pedalId,key)
     left.classList.toggle('pressed',brake)
     right.classList.toggle('pressed',!brake)
   }
 }
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
   if(!owns(e))return
   if(steering)return resetSteering()
   fingers.delete(pedalId)
   pedalId=null
   for(const button of pad.children)button.classList.remove('pressed')
 }
 pad.oncontextmenu=e=>e.preventDefault()
}
document.querySelectorAll('#flight [data-key]').forEach(b=>{
 b.onpointerdown=e=>{
   checkStart(b.dataset.key)
   e.preventDefault();b.setPointerCapture(e.pointerId);fingers.set(e.pointerId,b.dataset.key);b.classList.add('pressed')
 }
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{fingers.delete(e.pointerId);b.classList.remove('pressed')}
 b.oncontextmenu=e=>e.preventDefault()
})
$('pit').onclick=()=>session.togglePit()
$('exitFly').onclick=menu
$('boost').onclick=()=>$('boost').setAttribute('aria-pressed',$('boost').getAttribute('aria-pressed')!=='true')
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
 const [x,z]=session.map?[session.position.x,session.position.z]:mapPosition(session.position)
 $(session.map?'here':'pointer').setAttribute('transform','translate('+x+','+z+') rotate('+(-session.yaw*180/Math.PI)+')')
 $('altitude').textContent=Math.round(session.altitude*3.28084)+' ft AGL'
 render(session,false,dt)
}
selectVehicle(selected);requestAnimationFrame(loop)
const hosted=location.protocol!=='file:'
const register=()=>navigator.serviceWorker.register('./offline.js',{updateViaCache:'none'})
const canCache=hosted&&window.isSecureContext&&'serviceWorker' in navigator
if(canCache)register().catch(()=>console.warn('Offline caching unavailable'))

// Wait for installation to finish so reload cannot land on the previous cache.
async function checkBuild(){
 const registration=await register()
 await registration.update()
 const worker=registration.installing||registration.waiting||registration.active
 await new Promise((resolve,reject)=>{
   function changed(){
     if(worker.state==='activated')resolve()
     else if(worker.state==='redundant')reject(new Error('Update failed'))
     else return
     worker.removeEventListener('statechange',changed)
   }
   worker.addEventListener('statechange',changed)
   changed()
 })
}
const reloadButton=$('refresh'),updateStatus=$('updateStatus')
let statusTimer
reloadButton.onclick=async()=>{
 clearTimeout(statusTimer)
 reloadButton.disabled=true
 updateStatus.textContent='Checking for updates…'
 try{
   if(canCache)await checkBuild()
   if(phase==='menu'&&!panel.open&&!$('garage').open)return location.reload()
   updateStatus.textContent='Ready to reload. Tap refresh again.'
 }catch{
   updateStatus.textContent='Couldn’t check for updates. Keeping this version.'
 }
 reloadButton.disabled=false
 statusTimer=setTimeout(()=>updateStatus.textContent='',4500)
}
