import {levels} from './driving-aids.js'

export const mobile=matchMedia('(pointer:coarse)').matches
export const views=['Low chase','High chase','Cockpit']
export const settings={
 difficulty:mobile?'easy':'normal',view:mobile?'High chase':'Low chase',
 auto:false,braking:false,line:false,
 get straight(){return levels[this.difficulty].straight}
}
try{
 const saved=JSON.parse(localStorage.getItem('ra-driving'))
 if(views.includes(saved?.view))settings.view=saved.view
 // Old presets enabled pedals automatically. Only restore explicit opt-ins.
 if(saved?.version===2){
   if(Object.hasOwn(levels,saved.difficulty))settings.difficulty=saved.difficulty
   for(const key of ['auto','braking','line'])settings[key]=saved[key]===true
 }else if(typeof saved?.line==='boolean')settings.line=saved.line
}catch{}
export function persist(){
 const {difficulty,view,auto,braking,line}=settings
 try{localStorage.setItem('ra-driving',JSON.stringify({version:2,difficulty,view,auto,braking,line}))}catch{}
}

export function drivingPicker(panel,change,options){
 const group=document.createElement('fieldset')
 group.id='handling'
 group.innerHTML='<legend>Driving difficulty</legend><div></div><p aria-live="polite"></p>'
 const row=group.querySelector('div')
 function update(){
   for(const button of row.children)button.setAttribute('aria-pressed',button.value===settings.difficulty)
   group.querySelector('p').textContent=levels[settings.difficulty].description
 }
 for(const [key,level] of Object.entries(levels)){
   const button=document.createElement('button')
   button.value=key
   button.textContent=level.name
   button.onclick=()=>{
     settings.difficulty=key
     change(key);persist();update()
   }
   row.append(button)
 }
 update()
 panel.querySelector('h2').after(group)
 if(!options)return
 const aids=document.createElement('div')
 aids.id='driving'
 for(const [key,title] of [['auto','Auto acceleration'],['braking','Auto braking'],['line','Racing line']]){
   const label=document.createElement('label'),toggle=document.createElement('input')
   toggle.type='checkbox'
   toggle.id='drive-'+key
   toggle.checked=settings[key]
   toggle.onchange=()=>{settings[key]=toggle.checked;persist()}
   label.append(toggle,title)
   aids.append(label)
 }
 group.after(aids)
}
