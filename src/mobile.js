import {clamp} from './course.js'
import {presets} from './driving-aids.js'

export const mobile=matchMedia('(pointer:coarse)').matches
export const settings={
 ...(mobile?presets.Casual:{...presets.Sport,braking:0}),
 method:'Floating',sensitivity:100,view:mobile?'High chase':'Low chase'
}
const methods=['Floating','Slider','Arrows','Tilt']
export const views=['Low chase','High chase','Cockpit']
const options={
 method:methods,view:views,sensitivity:[70,85,100,115,130],
 auto:[false,true],braking:[0,1,2],straight:[0,1,2],line:[false,true],
 difficulty:['easy','normal','hard']
}
try{
 const saved=JSON.parse(localStorage.getItem('ra-driving'))
 for(const [key,values] of Object.entries(options)){
   if(values.includes(saved?.[key]))settings[key]=saved[key]
 }
 // Motion permission may need a new user gesture after reloading.
 if(settings.method==='Tilt')settings.method='Floating'
}catch{}
export function persist(){
 try{localStorage.setItem('ra-driving',JSON.stringify(settings))}catch{}
}

let tilt=0,neutral,stamp=0,orientation
function motion(event){
 const g=event.accelerationIncludingGravity
 if(!Number.isFinite(g?.x)||!Number.isFinite(g.y))return
 const angle=screen.orientation?.angle??window.orientation??0
 if(angle!==orientation){neutral=undefined;orientation=angle}
 const rad=angle*Math.PI/180
 const lateral=g.x*Math.cos(rad)-g.y*Math.sin(rad)
 neutral??=lateral
 const offset=lateral-neutral
 tilt+=.35*(Math.sign(offset)*clamp((Math.abs(offset)-.35)/4,0,1)-tilt)
 stamp=performance.now()
}
export function tiltSteer(){
 return settings.method==='Tilt'&&performance.now()-stamp<500?tilt:0
}
async function enableTilt(){
 const api=window.DeviceMotionEvent
 if(!api)return false
 if(api.requestPermission&&await api.requestPermission()!=='granted')return false
 neutral=undefined;tilt=stamp=0
 window.addEventListener('devicemotion',motion)
 await new Promise(resolve=>setTimeout(resolve,700))
 return stamp>0
}

export function drivingPicker(panel,free,change){
 const group=document.createElement('fieldset')
 group.id='driving'
 group.innerHTML='<legend>Driving controls</legend>'
 const heading=panel.querySelector('h2')
 heading.append(panel.querySelector('.start'))
 const fields={}
 const calibrate=document.createElement('button')
 calibrate.textContent='Enable / center tilt'
 calibrate.onclick=async()=>{
   note.textContent='Hold your phone level to calibrate…'
   fields.method.disabled=calibrate.disabled=true
   const ok=await enableTilt().catch(()=>false)
   fields.method.disabled=calibrate.disabled=false
   if(!ok){
     window.removeEventListener('devicemotion',motion)
     settings.method='Floating'
   }
   note.textContent=ok?'Tilt ready. Touch the pad to override.':'Motion unavailable. Use HTTPS and allow motion access. Floating steering is active.'
   persist();sync();change()
 }
 const note=document.createElement('p')
 note.setAttribute('role','status')
 function sync(){
   calibrate.hidden=settings.method!=='Tilt'
   for(const [key,field] of Object.entries(fields)){
     if(key==='preset'){
       field.value=Object.keys(presets).find(name=>Object.entries(presets[name]).every(([k,v])=>settings[k]===v))||'Custom'
     }else field.selectedIndex=options[key].indexOf(settings[key])
   }
 }
 function add(key,title,names){
   const label=document.createElement('label'),field=document.createElement('select')
   label.textContent=title
   field.id='drive-'+key
   for(const name of names)field.add(new Option(name,name))
   if(key==='preset')field.lastChild.disabled=true
   field.onchange=async()=>{
     if(key==='preset')Object.assign(settings,presets[field.value])
     else if(key==='method'){
       window.removeEventListener('devicemotion',motion)
       settings.method=field.value
       tilt=stamp=0
       note.textContent=field.value==='Tilt'?'Hold the phone in your driving position and tap Enable / center tilt.':''
     }else settings[key]=options[key][field.selectedIndex]
     persist();sync();change()
   }
   fields[key]=field
   label.append(field);group.append(label)
 }
 if(!free)add('preset','Preset',[...Object.keys(presets),'Custom'])
 add('view','Camera',views)
 add('method','Steering',methods)
 add('sensitivity','Sensitivity',options.sensitivity.map(n=>n+'%'))
 if(!free){
   add('straight','Straight assist',['Off','Gentle','Strong'])
   add('braking','Corner braking',['Off','Partial','Full'])
   add('auto','Auto gas',['Off','On'])
   add('line','Racing line',['Off','On'])
 }
 group.append(calibrate,note)
 panel.querySelector('h2').after(group)
 sync()
 return sync
}
