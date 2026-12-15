// Keep the offline game usable when file URL storage is disabled.
export const choices={
 quality:['Performance','Balanced','High','Ultra'],
 weather:['Sun','Rain'],
 season:['Summer','Autumn']
}
export const visuals={quality:matchMedia('(pointer:coarse)').matches?1:2,weather:0,season:0}
for(const key in choices){
 try{
   const value=choices[key].indexOf(localStorage.getItem('ra-'+key))
   if(value>=0)visuals[key]=value
 }catch{}
}
export function graphicsPicker(panel){
 const field=document.createElement('fieldset')
 field.id='graphics'
 field.innerHTML='<legend>Road America graphics</legend>'
 for(const [key,options] of Object.entries(choices)){
   const label=document.createElement('label'),select=document.createElement('select')
   label.textContent=key
   for(const name of options)select.add(new Option(name))
   select.selectedIndex=visuals[key]
   select.onchange=()=>{
     visuals[key]=select.selectedIndex
     try{localStorage.setItem('ra-'+key,select.value)}catch{}
   }
   label.append(select)
   field.append(label)
 }
 panel.querySelector('#handling').after(field)
}
