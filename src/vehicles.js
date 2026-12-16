// Approximate US body dimensions in metres. Speeds (m/s), acceleration,
// braking and grip are gameplay tuning, not manufacturer performance claims.
const openWheel={type:'Open-wheel',length:5.3,width:2.06,height:1.33,base:3.33,radius:.37,top:93,power:16,grip:1,braking:1}
export const formula={...openWheel,id:'formula',name:'McLaren MCL40',team:'McLaren',driver:'Oscar Piastri',number:'81',paint:'Papaya',color:0xff7100}
export const redBull={...openWheel,id:'redbull',name:'Red Bull RB22',team:'Red Bull Racing',driver:'Max Verstappen',number:'3',paint:'Racing blue',color:0x1236ab}
export const vehicles=[
 formula,redBull,
 {id:'passat',name:'Volkswagen Passat',year:2013,paint:'Black',color:0x151820,type:'Sedan',length:4.87,width:1.83,height:1.49,base:2.80,radius:.33,top:59,power:5.8,grip:.87,braking:.85},
 {id:'atlas',name:'Volkswagen Atlas',year:2018,paint:'White',color:0xf3f4f1,type:'SUV',length:5.04,width:1.99,height:1.77,base:2.98,radius:.38,top:53,power:5.3,grip:.73,braking:.74},
 {id:'odyssey',name:'Honda Odyssey',year:2009,paint:'Light blue',color:0x87bee5,type:'Minivan',length:5.13,width:1.96,height:1.75,base:3,radius:.35,top:51,power:5,grip:.71,braking:.72},
 {id:'element',plate:'SGTFATSO',name:'Honda Element',year:2003,paint:'Gray',color:0x91969b,type:'SUV',length:4.30,width:1.82,height:1.79,base:2.58,radius:.35,top:48,power:4.6,grip:.75,braking:.76},
 {id:'camry',name:'Toyota Camry',year:1999,paint:'Gray',color:0x828893,type:'Sedan',length:4.79,width:1.78,height:1.41,base:2.67,radius:.31,top:55,power:5.1,grip:.82,braking:.8},
 {id:'tempo',plate:'4N6 XC',name:'Ford Tempo',year:1993,paint:'White',color:0xf5f7fa,type:'2-door coupe',length:4.49,width:1.73,height:1.34,base:2.54,radius:.30,top:49,power:4.6,grip:.81,braking:.76},
 {id:'prizm',name:'Geo Prizm',year:1992,paint:'Mauve',color:0xb47f97,type:'4-door sedan',plate:'MIKYFOO',length:4.335,width:1.655,height:1.33,base:2.43,radius:.287,top:48,power:4.45,grip:.81,braking:.77},
 {id:'crown',plate:'GETOCRZR',name:'Ford Crown Victoria',year:1989,paint:'Light gray',color:0xbec1c4,type:'Sedan',length:5.36,width:1.97,height:1.41,base:2.90,radius:.34,top:54,power:4.9,grip:.70,braking:.70}
]
export const gridColors=[0xde1824,0x1c479f,0x00a98f,0xededf3,0x6f36c9,0x168ad1,0xd42439]
export const roadCars=vehicles.filter(spec=>spec.year)
export function roadRival(i,player){
 const car=roadCars[i%roadCars.length]
 // Seven opponents fill the grid alongside the selected road car.
 return car.id===player?.id?roadCars.at(-1):car
}

// Driver's eye in chassis coordinates. The instrument panel uses the same origin.
export function driverEye(spec){
 const inset={passat:.26,atlas:.32,odyssey:.36,element:.34,camry:.25,tempo:.235,prizm:.23,crown:.24}
 return [-spec.width*.202,spec.height-inset[spec.id],spec.id==='odyssey'?-.21:spec.id==='atlas'?-.07:.035]
}
