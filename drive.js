(()=>{var Ru={type:"Open-wheel",length:5.3,width:2.06,height:1.33,base:3.33,radius:.37,top:93,power:16,grip:1,braking:1},ln={...Ru,id:"formula",name:"McLaren MCL40",team:"McLaren",driver:"Oscar Piastri",number:"81",paint:"Papaya",color:16740608},ra={...Ru,id:"redbull",name:"Red Bull RB22",team:"Red Bull Racing",driver:"Max Verstappen",number:"3",paint:"Racing blue",color:1193643},oa=[ln,ra,{id:"passat",name:"Volkswagen Passat",year:2013,paint:"Black",color:1382432,type:"Sedan",length:4.87,width:1.83,height:1.49,base:2.8,radius:.33,top:59,power:5.8,grip:.87,braking:.85},{id:"atlas",name:"Volkswagen Atlas",year:2018,paint:"White",color:15987953,type:"SUV",length:5.04,width:1.99,height:1.77,base:2.98,radius:.38,top:53,power:5.3,grip:.73,braking:.74},{id:"odyssey",name:"Honda Odyssey",year:2009,paint:"Light blue",color:8896229,type:"Minivan",length:5.13,width:1.96,height:1.75,base:3,radius:.35,top:51,power:5,grip:.71,braking:.72},{id:"element",name:"Honda Element",year:2003,paint:"Gray",color:9541275,type:"SUV",length:4.3,width:1.82,height:1.79,base:2.58,radius:.35,top:48,power:4.6,grip:.75,braking:.76},{id:"camry",name:"Toyota Camry",year:1999,paint:"Gray",color:8554643,type:"Sedan",length:4.79,width:1.78,height:1.41,base:2.67,radius:.31,top:55,power:5.1,grip:.82,braking:.8},{id:"tempo",name:"Ford Tempo",year:1992,paint:"White",color:16184812,type:"2-door coupe",length:4.49,width:1.73,height:1.34,base:2.54,radius:.3,top:49,power:4.6,grip:.81,braking:.76},{id:"crown",name:"Ford Crown Victoria",year:1989,paint:"Gray",color:7567745,type:"Sedan",length:5.36,width:1.97,height:1.41,base:2.9,radius:.34,top:54,power:4.9,grip:.7,braking:.7}],Eu=oa.filter(i=>i.year),aa=i=>Eu[i%Eu.length];function Pi(i){let t={passat:.26,atlas:.32,odyssey:.36,element:.34,camry:.25,tempo:.235,crown:.24};return[-i.width*.202,i.height-t[i.id],i.id==="odyssey"?-.21:i.id==="atlas"?-.07:.035]}var Qu=0,hh=1,tf=2;var uh=1,ef=2,Si=3,zi=0,un=1,Ze=2,Wi=0,Ts=1,No=2,fh=3,dh=4,nf=5,rs=100,sf=101,rf=102,of=103,af=104,lf=200,cf=201,hf=202,uf=203,La=204,Da=205,ff=206,df=207,pf=208,mf=209,gf=210,xf=211,_f=212,yf=213,vf=214,ll=0,cl=1,hl=2,ws=3,ul=4,fl=5,dl=6,pl=7,ml=0,Mf=1,Sf=2,Xi=0,bf=1,Tf=2,wf=3,Af=4,Ef=5,Rf=6,Cf=7;var ph=300,Ps=301,Ls=302,gl=303,xl=304,Fo=306,xi=1e3,is=1001,Ua=1002,wn=1003,If=1004;var Bo=1005;var ri=1006,_l=1007;var ls=1008;var ci=1009,mh=1010,gh=1011,Rr=1012,yl=1013,cs=1014,hi=1015,Cr=1016,vl=1017,Ml=1018,Ir=1020,xh=35902,_h=35899,yh=1021,vh=1022,Zn=1023,_r=1026,Pr=1027,Sl=1028,bl=1029,Mh=1030,Tl=1031;var wl=1033,Oo=33776,zo=33777,ko=33778,Vo=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37808,Ul=37809,Nl=37810,Fl=37811,Bl=37812,Ol=37813,zl=37814,kl=37815,Vl=37816,Gl=37817,Hl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Zl=36494,Jl=36495,$l=36283,Kl=36284,jl=36285,Ql=36286;var ao=2300,Na=2301,Pa=2302,ih=2400,sh=2401,rh=2402;var Pf=3200,Lf=3201;var tc=0,Df=1,qi="",Sn="srgb",As="srgb-linear",lo="linear",De="srgb";var bs=7680;var oh=519,Uf=512,Nf=513,Ff=514,Sh=515,Bf=516,Of=517,zf=518,kf=519,Fa=35044;var bh="300 es",si=2e3,co=2001;var ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Ba=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Up(i,t){return(i%t+t)%t}function Ic(i,t,e){return(1-e)*i+e*t}function gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,v=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let E=Math.sqrt(S),R=Math.atan2(E,p*v);m=Math.sin(m*R)/E,a=Math.sin(a*R)/E}let b=a*v;if(l=l*m+f*b,c=c*m+d*b,h=h*m+g*b,u=u*m+x*b,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new N,Cu=new Vi,fe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],S=s[4],b=s[7],E=s[2],R=s[5],_=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*m+a*S+l*R,r[6]=o*p+a*b+l*_,r[1]=c*x+h*v+u*E,r[4]=c*m+h*S+u*R,r[7]=c*p+h*b+u*_,r[2]=f*x+d*v+g*E,r[5]=f*m+d*S+g*R,r[8]=f*p+d*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new fe;function Th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vf(){let i=ho("canvas");return i.style.display="block",i}var Iu={};function yr(i){i in Iu||(Iu[i]=!0,console.warn(i))}function Gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pu=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:lo,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:De,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var Te=Np();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=ho("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,vr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dc(s[o].image)):r.push(Dc(s[o]))}else r=Dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,Uc=new N,bn=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=is,s=is,r=ri,o=ls,a=Zn,l=ci,c=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ss(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ph;bn.DEFAULT_ANISOTROPY=1;var qe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(d+1)/2,E=(p+1)/2,R=(h+f)/4,_=(u+x)/4,w=(g+m)/4;return S>b&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=_/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new bn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},uo=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),ca.subVectors(this.max,$r),er.subVectors(t.a,$r),nr.subVectors(t.b,$r),ir.subVectors(t.c,$r),Ki.subVectors(nr,er),ji.subVectors(ir,nr),ys.subVectors(er,ir);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-ys.z,ys.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,ys.z,0,-ys.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-ys.y,ys.x,0];return!Nc(e,er,nr,ir,ca)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,er,nr,ir,ca))?!1:(ha.crossVectors(Ki,ji),e=[ha.x,ha.y,ha.z],Nc(e,er,nr,ir,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new N,new N,new N,new N,new N,new N,new N,new N],ei=new N,la=new _i,er=new N,nr=new N,ir=new N,Ki=new N,ji=new N,ys=new N,$r=new N,ca=new N,ha=new N,vs=new N;function Nc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Op=new _i,Kr=new N,Fc=new N,yi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Fc)),this.expandByPoint(Kr.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Di=new N,Bc=new N,ua=new N,Qi=new N,Oc=new N,fa=new N,zc=new N,Va=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bc.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(Bc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ua),a=Qi.dot(this.direction),l=-Qi.dot(ua),c=Qi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bc).addScaledVector(ua,f),d}intersectSphere(t,e){Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){Oc.subVectors(e,t),fa.subVectors(n,t),zc.crossVectors(Oc,fa);let o=this.direction.dot(zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,t);let l=a*this.direction.dot(fa.crossVectors(Qi,fa));if(l<0)return null;let c=a*this.direction.dot(Oc.cross(Qi));if(c<0||l+c>o)return null;let h=-a*Qi.dot(zc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,kp)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ts.crossVectors(n,Pn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ts.crossVectors(n,Pn)),ts.normalize(),da.crossVectors(Pn,ts),s[0]=ts.x,s[4]=da.x,s[8]=Pn.x,s[1]=ts.y,s[5]=da.y,s[9]=Pn.y,s[2]=ts.z,s[6]=da.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],S=n[7],b=n[11],E=n[15],R=s[0],_=s[4],w=s[8],y=s[12],M=s[1],A=s[5],D=s[9],P=s[13],U=s[2],O=s[6],F=s[10],B=s[14],z=s[3],Z=s[7],$=s[11],gt=s[15];return r[0]=o*R+a*M+l*U+c*z,r[4]=o*_+a*A+l*O+c*Z,r[8]=o*w+a*D+l*F+c*$,r[12]=o*y+a*P+l*B+c*gt,r[1]=h*R+u*M+f*U+d*z,r[5]=h*_+u*A+f*O+d*Z,r[9]=h*w+u*D+f*F+d*$,r[13]=h*y+u*P+f*B+d*gt,r[2]=g*R+x*M+m*U+p*z,r[6]=g*_+x*A+m*O+p*Z,r[10]=g*w+x*D+m*F+p*$,r[14]=g*y+x*P+m*B+p*gt,r[3]=v*R+S*M+b*U+E*z,r[7]=v*_+S*A+b*O+E*Z,r[11]=v*w+S*D+b*F+E*$,r[15]=v*y+S*P+b*B+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,S=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,b=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,E=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,R=e*v+n*S+s*b+r*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/R;return t[0]=v*_,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*_,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*_,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*_,t[4]=S*_,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*_,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*_,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*_,t[8]=b*_,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*_,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*_,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*_,t[12]=E*_,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*_,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*_,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*_,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,S=l*h,b=l*u,E=n.x,R=n.y,_=n.z;return s[0]=(1-(x+p))*E,s[1]=(d+b)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(d-b)*R,s[5]=(1-(f+p))*R,s[6]=(m+v)*R,s[7]=0,s[8]=(g+S)*_,s[9]=(m-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);let c=1/r,h=1/o,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=si,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===co)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=si,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===si)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===co)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sr=new N,ni=new Ie,zp=new N(0,0,0),kp=new N(1,1,1),ts=new N,da=new N,Pn=new N,Du=new Ie,Uu=new Vi,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,Nu=new N,rr=new Vi,Ui=new Ie,pa=new N,jr=new N,Gp=new N,Hp=new Vi,Fu=new N(1,0,0),Bu=new N(0,1,0),Ou=new N(0,0,1),zu={type:"added"},Wp={type:"removed"},or={type:"childadded",child:null},kc={type:"childremoved",child:null},Qe=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new qn,n=new Vi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new fe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(Bu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Nu.copy(t).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(Bu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(jr,pa,this.up):Ui.lookAt(pa,jr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Ui),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Qe.DEFAULT_UP=new N(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new N,Ni=new N,Vc=new N,Fi=new N,ar=new N,lr=new N,ku=new N,Gc=new N,Hc=new N,Wc=new N,Xc=new qe,qc=new qe,Yc=new qe,Bi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ni.subVectors(n,e),Vc.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Ni),l=ii.dot(Vc),c=Ni.dot(Ni),h=Ni.dot(Vc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(t,e),qc.fromBufferAttribute(t,n),Yc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xc,r.x),o.addScaledVector(qc,r.y),o.addScaledVector(Yc,r.z),o}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ni.subVectors(t,e),ii.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ii.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),lr.subVectors(r,n),Gc.subVectors(t,n);let l=ar.dot(Gc),c=lr.dot(Gc);if(l<=0&&c<=0)return e.copy(n);Hc.subVectors(t,s);let h=ar.dot(Hc),u=lr.dot(Hc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ar,o);Wc.subVectors(t,r);let d=ar.dot(Wc),g=lr.dot(Wc);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(lr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ku.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(ku,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(ar,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Up(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=Hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Te.workingToColorSpace(gn.copy(this),t),Math.round(_e(gn.r*255,0,255))*65536+Math.round(_e(gn.g*255,0,255))*256+Math.round(_e(gn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Sn){Te.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(ma);let n=Ic(es.h,ma.h,e),s=Ic(es.s,ma.s,e),r=Ic(es.l,ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new re;re.NAMES=Hf;var Xp=0,vi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Ts,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},oe=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new N,ga=new wt,qp=0,hn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fa&&(t.usage=this.usage),t}};var po=class extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mo=class extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=0,Wn=new Ie,Jc=new Qe,cr=new N,Ln=new _i,Qr=new _i,sn=new N,ke=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?mo:po)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Ln.min,Qr.min),Ln.expandByPoint(sn),sn.addVectors(Ln.max,Qr.max),Ln.expandByPoint(sn)):(Ln.expandByPoint(Qr.min),Ln.expandByPoint(Qr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(t,c),sn.add(cr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new N,l[w]=new N;let c=new N,h=new N,u=new N,f=new wt,d=new wt,g=new wt,x=new N,m=new N;function p(w,y,M){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[w].add(x),a[y].add(x),a[M].add(x),l[w].add(m),l[y].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,y=v.length;w<y;++w){let M=v[w],A=M.start,D=M.count;for(let P=A,U=A+D;P<U;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new N,b=new N,E=new N,R=new N;function _(w){E.fromBufferAttribute(s,w),R.copy(E);let y=a[w];S.copy(y),S.sub(E.multiplyScalar(E.dot(y))).normalize(),b.crossVectors(R,y);let A=b.dot(l[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,A)}for(let w=0,y=v.length;w<y;++w){let M=v[w],A=M.start,D=M.count;for(let P=A,U=A+D;P<U;P+=3)_(t.getX(P+0)),_(t.getX(P+1)),_(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new hn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vu=new Ie,Ms=new Va,xa=new yi,Gu=new N,_a=new N,ya=new N,va=new N,$c=new N,Ma=new N,Hu=new N,Sa=new N,rn=class extends Qe{constructor(t=new ke,e=new oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($c.fromBufferAttribute(u,t),o?Ma.addScaledVector($c,h):Ma.addScaledVector($c.sub(e),h))}e.add(Ma)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(xa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(xa,Gu)===null||Ms.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,E=S;b<E;b+=3){let R=a.getX(b),_=a.getX(b+1),w=a.getX(b+2);s=ba(this,p,t,n,c,h,u,R,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=ba(this,o,t,n,c,h,u,v,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,E=S;b<E;b+=3){let R=b,_=b+1,w=b+2;s=ba(this,p,t,n,c,h,u,R,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,S=m+1,b=m+2;s=ba(this,o,t,n,c,h,u,v,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zp(i,t,e,n,s,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zi,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function ba(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,_a),i.getVertexPosition(l,ya),i.getVertexPosition(c,va);let h=Zp(i,t,e,n,_a,ya,va,Hu);if(h){let u=new N;Bi.getBarycoord(Hu,_a,ya,va,u),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,l,c,u,new wt)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,a,l,c,u,new wt)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Bi.getNormal(_a,ya,va,f.normal),h.face=f,h.barycoord=u}return h}var An=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function g(x,m,p,v,S,b,E,R,_,w,y){let M=b/_,A=E/w,D=b/2,P=E/2,U=R/2,O=_+1,F=w+1,B=0,z=0,Z=new N;for(let $=0;$<F;$++){let gt=$*A-P;for(let ut=0;ut<O;ut++){let Ut=ut*M-D;Z[x]=Ut*v,Z[m]=gt*S,Z[p]=U,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=R>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ut/_),u.push(1-$/w),B+=1}}for(let $=0;$<w;$++)for(let gt=0;gt<_;gt++){let ut=f+gt+O*$,Ut=f+gt+O*($+1),Ot=f+(gt+1)+O*($+1),Ht=f+(gt+1)+O*$;l.push(ut,Ut,Ht),l.push(Ut,Ot,Ht),z+=6}a.addGroup(d,z,y),d+=z,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Wf={clone:Ds,merge:xn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},go=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new N,Wu=new wt,Xu=new wt,cn=class extends go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,Xu),e.subVectors(Xu,Wu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hr=-90,ur=1,Mr=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(hr,ur,t,e);s.layers=this.layers,this.add(s);let r=new cn(hr,ur,t,e);r.layers=this.layers,this.add(r);let o=new cn(hr,ur,t,e);o.layers=this.layers,this.add(o);let a=new cn(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new cn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new cn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends bn{constructor(t=[],e=Ps,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sr=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new An(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Wi});r.uniforms.tEquirect.value=e;let o=new rn(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=ri),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ye=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},jp={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_o=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var yo=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fa,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new N,Tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wr=class extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fr,to=new N,dr=new N,pr=new N,mr=new wt,eo=new wt,Xf=new Ie,Ta=new N,no=new N,wa=new N,qu=new wt,Kc=new wt,Yu=new wt,Mo=class extends Qe{constructor(t=new wr){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vo(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Tr(n,3,0,!1)),fr.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),Xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Aa(Ta.set(-.5,-.5,0),pr,o,dr,s,r),Aa(no.set(.5,-.5,0),pr,o,dr,s,r),Aa(wa.set(.5,.5,0),pr,o,dr,s,r),qu.set(0,0),Kc.set(1,0),Yu.set(1,1);let a=t.ray.intersectTriangle(Ta,no,wa,!1,to);if(a===null&&(Aa(no.set(-.5,.5,0),pr,o,dr,s,r),Kc.set(0,1),a=t.ray.intersectTriangle(Ta,wa,no,!1,to),a===null))return;let l=t.ray.origin.distanceTo(to);l<t.near||l>t.far||e.push({distance:l,point:to.clone(),uv:Bi.getInterpolation(to,Ta,no,wa,qu,Kc,Yu,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Aa(i,t,e,n,s,r){mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(eo.x=r*mr.x-s*mr.y,eo.y=s*mr.x+r*mr.y):eo.copy(mr),i.copy(t),i.x+=eo.x,i.y+=eo.y,i.applyMatrix4(Xf)}var Ga=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=wn,h=wn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new Ie,Zu=new Ie,Ea=[],Ju=new _i,Qp=new Ie,io=new rn,so=new yi,Es=class extends rn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Ju.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),so.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Zu.multiplyMatrices(n,gr),io.matrixWorld=Zu,io.raycast(t,Ea);for(let o=0,a=Ea.length;o<a;o++){let l=Ea[o];l.instanceId=r,l.object=this,e.push(l)}Ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(s*this.count),s,this.count,Sl,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jc=new N,t0=new N,e0=new fe,mi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jc.subVectors(n,e).cross(t0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||e0.getNormalMatrix(t),s=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new yi,n0=new wt(.5,.5),Ra=new N,Er=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],S=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,p-g,E-v).normalize(),s[1].setComponents(c+o,d+h,p+g,E+v).normalize(),s[2].setComponents(c+a,d+u,p+x,E+S).normalize(),s[3].setComponents(c-a,d-u,p-x,E-S).normalize(),n)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,p-m,E-b).normalize();else if(s[4].setComponents(c-l,d-f,p-m,E-b).normalize(),e===si)s[5].setComponents(c+l,d+f,p+m,E+b).normalize();else if(e===co)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=n0.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var So=class extends bn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bo=class extends bn{constructor(t,e,n=cs,s,r,o,a=wn,l=wn,c,h=_r,u=1){if(h!==_r&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},To=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Gi=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rs=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(d,2));function v(){let b=new N,E=new N,R=0,_=(e-t)/n;for(let w=0;w<=r;w++){let y=[],M=w/r,A=M*(e-t)+t;for(let D=0;D<=s;D++){let P=D/s,U=P*l+a,O=Math.sin(U),F=Math.cos(U);E.x=A*O,E.y=-M*n+m,E.z=A*F,u.push(E.x,E.y,E.z),b.set(O,_,F).normalize(),f.push(b.x,b.y,b.z),d.push(P,1-M),y.push(g++)}x.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let M=x[y][w],A=x[y+1][w],D=x[y+1][w+1],P=x[y][w+1];(t>0||y!==0)&&(h.push(M,A,P),R+=3),(e>0||y!==r-1)&&(h.push(A,D,P),R+=3)}c.addGroup(p,R,0),p+=R}function S(b){let E=g,R=new wt,_=new N,w=0,y=b===!0?t:e,M=b===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let A=g;for(let D=0;D<=s;D++){let U=D/s*l+a,O=Math.cos(U),F=Math.sin(U);_.x=y*F,_.y=m*M,_.z=y*O,u.push(_.x,_.y,_.z),f.push(0,M,0),R.x=O*.5+.5,R.y=F*.5*M+.5,d.push(R.x,R.y),g++}for(let D=0;D<s;D++){let P=E+D,U=A+D;b===!0?h.push(U,U+1,P):h.push(U+1,U,P),w+=3}c.addGroup(p,w,b===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new wt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new Ie;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wo=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ha=class extends wo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ca=new N,Qc=new Ah,th=new Ah,eh=new Ah,oi=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ca.subVectors(s[0],s[1]).add(s[0]),c=Ca);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Qc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),th.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),eh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),th.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Qc.calc(l),th.calc(l),eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $u(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function i0(i,t){let e=1-i;return e*e*t}function s0(i,t){return 2*(1-i)*i*t}function r0(i,t){return i*i*t}function ro(i,t,e,n){return i0(i,t)+s0(i,e)+r0(i,n)}function o0(i,t){let e=1-i;return e*e*e*t}function a0(i,t){let e=1-i;return 3*e*e*i*t}function l0(i,t){return 3*(1-i)*i*i*t}function c0(i,t){return i*i*i*t}function oo(i,t,e,n,s){return o0(i,t)+a0(i,e)+l0(i,n)+c0(i,s)}var Wa=class extends Yn{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends Yn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y),oo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Yn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Yn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Yn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Yn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y),ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set($u(a,l.x,c.x,h.x,u.x),$u(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},h0=Object.freeze({__proto__:null,ArcCurve:Ha,CatmullRomCurve3:oi,CubicBezierCurve:Wa,CubicBezierCurve3:Xa,EllipseCurve:wo,LineCurve:qa,LineCurve3:Ya,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Ao,SplineCurve:Ja});var ai=class i extends ke{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,f=new wt,d=new N,g=new N,x=new N,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){let S=n+v*h*s,b=Math.sin(S),E=Math.cos(S);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*b,u.y=t[R].y,u.z=t[R].x*E,o.push(u.x,u.y,u.z),f.x=v/e,f.y=R/(t.length-1),a.push(f.x,f.y);let _=l[3*R+0]*b,w=l[3*R+1],y=l[3*R+0]*E;c.push(_,w,y)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let b=S+v*t.length,E=b,R=b+t.length,_=b+t.length+1,w=b+1;r.push(E,R,w),r.push(_,w,R)}this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Pe=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let S=0;S<c;S++){let b=S*u-r;g.push(b,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let S=v+c*p,b=v+c*(p+1),E=v+1+c*(p+1),R=v+1+c*p;d.push(S,b,R),d.push(b,E,R)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Eo=class i extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new N,g=new wt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,S=v,b=v+n+1,E=v+n+2,R=v+1;a.push(S,b,R),a.push(b,E,R)}}this.setIndex(a),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Cs=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],S=p/n,b=0;p===0&&o===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let E=0;E<=e;E++){let R=E/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(R+b,1-S),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let S=h[p][v+1],b=h[p][v],E=h[p+1][v],R=h[p+1][v+1];(p!==0||o>0)&&d.push(S,b,R),(p!==n-1||l<Math.PI)&&d.push(b,E,R)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var li=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ro=class i extends ke{constructor(t=new Ao(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new wt,h=new N,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(d,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),p()}function m(S){h=t.getPointAt(S/e,h);let b=o.normals[S],E=o.binormals[S];for(let R=0;R<=s;R++){let _=R/s*Math.PI*2,w=Math.sin(_),y=-Math.cos(_);l.x=y*b.x+w*E.x,l.y=y*b.y+w*E.y,l.z=y*b.z+w*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let b=1;b<=s;b++){let E=(s+1)*(S-1)+(b-1),R=(s+1)*S+(b-1),_=(s+1)*S+b,w=(s+1)*(S-1)+b;g.push(E,R,w),g.push(R,_,w)}}function v(){for(let S=0;S<=e;S++)for(let b=0;b<=s;b++)c.x=S/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new h0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Hi=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends Hi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Mi=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$a=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ia(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function u0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[c+E]+S*o[l+E]+b*o[u+E];return r}},Qa=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},tl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(e,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&u0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Na;var os=class extends Un{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ao;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="color";var nl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Vi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Io=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Un{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ao;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qf=new rl,ol=class{constructor(t){this.manager=t!==void 0?t:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=class extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lo=class extends Po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nh=new Ie,Ku=new N,ju=new N,ah=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ku),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Do=class extends go{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends ah{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var al=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Eh="\\[\\]\\.:\\/",f0=new RegExp("["+Eh+"]","g"),Rh="[^"+Eh+"]",d0="[^"+Eh.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Rh),m0=/(WCOD+)?/.source.replace("WCOD",d0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),_0=new RegExp("^"+p0+m0+g0+x0+"$"),y0=["material","materials","bones","map"],ch=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(t){let e=_0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=ch;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K3=new Float32Array(1);function Ch(i,t,e,n){let s=v0(n);switch(e){case yh:return i*t;case Sl:return i*t/s.components*s.byteLength;case bl:return i*t/s.components*s.byteLength;case Mh:return i*t*2/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case wl:return i*t*4/s.components*s.byteLength;case Oo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Al:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yl:case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v0(i){switch(i){case ci:case mh:return{byteLength:1,components:1};case Rr:case gh:case Cr:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case cs:case yl:case hi:return{byteLength:4,components:1};case xh:case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function w0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,z0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,k0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,J0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,K0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_m=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,e1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,c1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,h1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,u1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,d1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,m1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,v1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,T1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,L1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,U1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,O1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,k1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,W1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,q1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Y1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,t2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,i2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:A0,alphahash_pars_fragment:E0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:I0,alphatest_pars_fragment:P0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:U0,batching_vertex:N0,begin_vertex:F0,beginnormal_vertex:B0,bsdfs:O0,iridescence_fragment:z0,bumpmap_pars_fragment:k0,clipping_planes_fragment:V0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:Y0,color_vertex:Z0,common:J0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:K0,displacementmap_pars_vertex:j0,displacementmap_vertex:Q0,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:_m,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:ym,lights_toon_pars_fragment:vm,lights_phong_fragment:Mm,lights_phong_pars_fragment:Sm,lights_physical_fragment:bm,lights_physical_pars_fragment:Tm,lights_fragment_begin:wm,lights_fragment_maps:Am,lights_fragment_end:Em,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Pm,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Um,map_particle_pars_fragment:Nm,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Bm,morphinstance_vertex:Om,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Hm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Km,iridescence_pars_fragment:jm,opaque_fragment:Qm,packing:t1,premultiplied_alpha_fragment:e1,project_vertex:n1,dithering_fragment:i1,dithering_pars_fragment:s1,roughnessmap_fragment:r1,roughnessmap_pars_fragment:o1,shadowmap_pars_fragment:a1,shadowmap_pars_vertex:l1,shadowmap_vertex:c1,shadowmask_pars_fragment:h1,skinbase_vertex:u1,skinning_pars_vertex:f1,skinning_vertex:d1,skinnormal_vertex:p1,specularmap_fragment:m1,specularmap_pars_fragment:g1,tonemapping_fragment:x1,tonemapping_pars_fragment:_1,transmission_fragment:y1,transmission_pars_fragment:v1,uv_pars_fragment:M1,uv_pars_vertex:S1,uv_vertex:b1,worldpos_vertex:T1,background_vert:w1,background_frag:A1,backgroundCube_vert:E1,backgroundCube_frag:R1,cube_vert:C1,cube_frag:I1,depth_vert:P1,depth_frag:L1,distanceRGBA_vert:D1,distanceRGBA_frag:U1,equirect_vert:N1,equirect_frag:F1,linedashed_vert:B1,linedashed_frag:O1,meshbasic_vert:z1,meshbasic_frag:k1,meshlambert_vert:V1,meshlambert_frag:G1,meshmatcap_vert:H1,meshmatcap_frag:W1,meshnormal_vert:X1,meshnormal_frag:q1,meshphong_vert:Y1,meshphong_frag:Z1,meshphysical_vert:J1,meshphysical_frag:$1,meshtoon_vert:K1,meshtoon_frag:j1,points_vert:Q1,points_frag:t2,shadow_vert:e2,shadow_frag:n2,sprite_vert:i2,sprite_frag:s2},Tt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},bi={basic:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new re(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:xn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:xn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:xn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new re(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:xn([Tt.points,Tt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:xn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:xn([Tt.common,Tt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:xn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:xn([Tt.sprite,Tt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:xn([Tt.common,Tt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:xn([Tt.lights,Tt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};bi.physical={uniforms:xn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var ec={r:0,b:0,g:0},Us=new qn,r2=new Ie;function o2(i,t,e,n,s,r,o){let a=new re(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?e:t).get(b)),b}function x(S){let b=!1,E=g(S);E===null?p(a,l):E&&E.isColor&&(p(E,1),b=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,b){let E=g(b);E&&(E.isCubeTexture||E.mapping===Fo)?(h===void 0&&(h=new rn(new An(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Ds(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,_,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Us.copy(b.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(Us)),h.material.toneMapped=Te.getTransfer(E.colorSpace)!==De,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new rn(new Pe(2,2),new Dn({name:"BackgroundMaterial",uniforms:Ds(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Te.getTransfer(E.colorSpace)!==De,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,b){S.getRGB(ec,wh(i)),n.buffers.color.setClear(ec.r,ec.g,ec.b,b,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:m,dispose:v}}function a2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,A,D,P,U){let O=!1,F=u(P,D,A);r!==F&&(r=F,c(r.object)),O=d(M,P,D,U),O&&g(M,P,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(M,A,D,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,A,D){let P=D.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let O=U[A.id];O===void 0&&(O={},U[A.id]=O);let F=O[P];return F===void 0&&(F=f(l()),O[P]=F),F}function f(M){let A=[],D=[],P=[];for(let U=0;U<e;U++)A[U]=0,D[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,A,D,P){let U=r.attributes,O=A.attributes,F=0,B=D.getAttributes();for(let z in B)if(B[z].location>=0){let $=U[z],gt=O[z];if(gt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),$===void 0||$.attribute!==gt||gt&&$.data!==gt.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function g(M,A,D,P){let U={},O=A.attributes,F=0,B=D.getAttributes();for(let z in B)if(B[z].location>=0){let $=O[z];$===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let gt={};gt.attribute=$,$&&$.data&&(gt.data=$.data),U[z]=gt,F++}r.attributes=U,r.attributesNum=F,r.index=P}function x(){let M=r.newAttributes;for(let A=0,D=M.length;A<D;A++)M[A]=0}function m(M){p(M,0)}function p(M,A){let D=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;D[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),U[M]!==A&&(i.vertexAttribDivisor(M,A),U[M]=A)}function v(){let M=r.newAttributes,A=r.enabledAttributes;for(let D=0,P=A.length;D<P;D++)A[D]!==M[D]&&(i.disableVertexAttribArray(D),A[D]=0)}function S(M,A,D,P,U,O,F){F===!0?i.vertexAttribIPointer(M,A,D,U,O):i.vertexAttribPointer(M,A,D,P,U,O)}function b(M,A,D,P){x();let U=P.attributes,O=D.getAttributes(),F=A.defaultAttributeValues;for(let B in O){let z=O[B];if(z.location>=0){let Z=U[B];if(Z===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let $=Z.normalized,gt=Z.itemSize,ut=t.get(Z);if(ut===void 0)continue;let Ut=ut.buffer,Ot=ut.type,Ht=ut.bytesPerElement,j=Ot===i.INT||Ot===i.UNSIGNED_INT||Z.gpuType===yl;if(Z.isInterleavedBufferAttribute){let st=Z.data,At=st.stride,et=Z.offset;if(st.isInstancedInterleavedBuffer){for(let Q=0;Q<z.locationSize;Q++)p(z.location+Q,st.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Q=0;Q<z.locationSize;Q++)m(z.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let Q=0;Q<z.locationSize;Q++)S(z.location+Q,gt/z.locationSize,Ot,$,At*Ht,(et+gt/z.locationSize*Q)*Ht,j)}else{if(Z.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)p(z.location+st,Z.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let st=0;st<z.locationSize;st++)m(z.location+st);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let st=0;st<z.locationSize;st++)S(z.location+st,gt/z.locationSize,Ot,$,gt*Ht,gt/z.locationSize*st*Ht,j)}}else if(F!==void 0){let $=F[B];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(z.location,$);break;case 3:i.vertexAttrib3fv(z.location,$);break;case 4:i.vertexAttrib4fv(z.location,$);break;default:i.vertexAttrib1fv(z.location,$)}}}}v()}function E(){w();for(let M in n){let A=n[M];for(let D in A){let P=A[D];for(let U in P)h(P[U].object),delete P[U];delete A[D]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let D in A){let P=A[D];for(let U in P)h(P[U].object),delete P[U];delete A[D]}delete n[M.id]}function _(M){for(let A in n){let D=n[A];if(D[M.id]===void 0)continue;let P=D[M.id];for(let U in P)h(P[U].object),delete P[U];delete D[M.id]}}function w(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function l2(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function c2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Zn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ci&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==hi&&!w)}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:E,maxSamples:R}}function h2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mi,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,b=p.clippingState||null;l.value=b,b=h(g,f,S,d);for(let E=0;E!==S;++E)b[E]=e[E];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,b=d;S!==x;++S,b+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function u2(i){let t=new WeakMap;function e(o,a){return a===gl?o.mapping=Ps:a===xl&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gl||a===xl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Sr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dr=4,Yf=[.125,.215,.35,.446,.526,.582],Bs=20,Ih=new Do,Zf=new re,Ph=null,Lh=0,Dh=0,Uh=!1,Fs=(1+Math.sqrt(5))/2,Lr=1/Fs,Jf=[new N(-Fs,Lr,0),new N(Fs,Lr,0),new N(-Lr,0,Fs),new N(Lr,0,Fs),new N(0,Fs,-Lr),new N(0,Fs,Lr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],f2=new N,Nr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=f2}=r;Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ph,Lh,Dh),this._renderer.xr.enabled=Uh,t.scissorTest=!1,nc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:Cr,format:Zn,colorSpace:As,depthBuffer:!1},s=$f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d2(r)),this._blurMaterial=p2(r,t,e)}return s}_compileMaterial(t){let e=new rn(this._lodPlanes[0],t);this._renderer.compile(e,Ih)}_sceneToCubeUV(t,e,n,s,r){let l=new cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Zf),u.toneMapping=Xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new oe({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new rn(new An,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(Zf),p=!0);for(let S=0;S<6;S++){let b=S%3;b===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):b===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let E=this._cubeSize;nc(s,b*E,S>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ps||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;nc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ih)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jf[(s-r-1)%Jf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new rn(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Bs;m>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);let p=[],v=0;for(let _=0;_<Bs;++_){let w=_/x,y=Math.exp(-w*w/2);p.push(y),_===0?v+=y:_<m&&(v+=2*y)}for(let _=0;_<p.length;_++)p[_]=p[_]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let b=this._sizeLods[s],E=3*b*(s>S-Dr?s-S+Dr:0),R=4*(this._cubeSize-b);nc(e,E,R,3*b,2*b),l.setRenderTarget(e),l.render(u,Ih)}};function d2(i){let t=[],e=[],n=[],s=i,r=i-Dr+1+Yf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Dr?l=Yf[o-i+Dr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),S=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let R=0;R<d;R++){let _=R%3*2/3-1,w=R>2?0:-1,y=[_,w,0,_+2/3,w,0,_+2/3,w+1,0,_,w,0,_+2/3,w+1,0,_,w+1,0];v.set(y,x*g*R),S.set(f,m*g*R);let M=[R,R,R,R,R,R];b.set(M,p*g*R)}let E=new ke;E.setAttribute("position",new hn(v,x)),E.setAttribute("uv",new hn(S,m)),E.setAttribute("faceIndex",new hn(b,p)),t.push(E),s>Dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $f(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function p2(i,t,e){let n=new Float32Array(Bs),s=new N(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Kf(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function jf(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Wh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function m2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===gl||l===xl,h=l===Ps||l===Ls;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Nr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Nr(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function g2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function x2(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let S=0,b=v.length;S<b;S+=3){let E=v[S+0],R=v[S+1],_=v[S+2];f.push(E,R,R,_,_,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let S=0,b=v.length/3-1;S<b;S+=3){let E=S+0,R=S+1,_=S+2;f.push(E,R,R,_,_,E)}}else return;let m=new(Th(f)?mo:po)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _2(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function y2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v2(i,t,e){let n=new WeakMap,s=new qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let b=a.attributes.position.count*S,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let R=new Float32Array(b*E*4*u),_=new uo(R,b,E,u);_.type=hi,_.needsUpdate=!0;let w=S*4;for(let M=0;M<u;M++){let A=m[M],D=p[M],P=v[M],U=b*E*4*M;for(let O=0;O<A.count;O++){let F=O*w;d===!0&&(s.fromBufferAttribute(A,O),R[U+F+0]=s.x,R[U+F+1]=s.y,R[U+F+2]=s.z,R[U+F+3]=0),g===!0&&(s.fromBufferAttribute(D,O),R[U+F+4]=s.x,R[U+F+5]=s.y,R[U+F+6]=s.z,R[U+F+7]=0),x===!0&&(s.fromBufferAttribute(P,O),R[U+F+8]=s.x,R[U+F+9]=s.y,R[U+F+10]=s.z,R[U+F+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new wt(b,E)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function M2(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var xd=new bn,Qf=new bo(1,1),_d=new uo,yd=new ka,vd=new xo,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rc(i,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function T2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function w2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function A2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),en(e,n)}}function E2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),en(e,n)}}function R2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),en(e,n)}}function C2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function P2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function L2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function D2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function N2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function F2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function B2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qf.compareFunction=Sh,r=Qf):r=xd,e.setTexture2D(t||r,s)}function O2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yd,s)}function z2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vd,s)}function k2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_d,s)}function V2(i){switch(i){case 5126:return S2;case 35664:return b2;case 35665:return T2;case 35666:return w2;case 35674:return A2;case 35675:return E2;case 35676:return R2;case 5124:case 35670:return C2;case 35667:case 35671:return I2;case 35668:case 35672:return P2;case 35669:case 35673:return L2;case 5125:return D2;case 36294:return U2;case 36295:return N2;case 36296:return F2;case 35678:case 36198:case 36298:case 36306:case 35682:return B2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return k2}}function G2(i,t){i.uniform1fv(this.addr,t)}function H2(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function W2(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function X2(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function q2(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y2(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z2(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J2(i,t){i.uniform1iv(this.addr,t)}function $2(i,t){i.uniform2iv(this.addr,t)}function K2(i,t){i.uniform3iv(this.addr,t)}function j2(i,t){i.uniform4iv(this.addr,t)}function Q2(i,t){i.uniform1uiv(this.addr,t)}function tg(i,t){i.uniform2uiv(this.addr,t)}function eg(i,t){i.uniform3uiv(this.addr,t)}function ng(i,t){i.uniform4uiv(this.addr,t)}function ig(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xd,r[o])}function sg(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yd,r[o])}function rg(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vd,r[o])}function og(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_d,r[o])}function ag(i){switch(i){case 5126:return G2;case 35664:return H2;case 35665:return W2;case 35666:return X2;case 35674:return q2;case 35675:return Y2;case 35676:return Z2;case 5124:case 35670:return J2;case 35667:case 35671:return $2;case 35668:case 35672:return K2;case 35669:case 35673:return j2;case 5125:return Q2;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}var Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V2(e.type)}},Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ag(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function rd(i,t){i.seq.push(t),i.map[t.id]=t}function lg(i,t,e){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rd(e,c===void 0?new Fh(a,i,t):new Bh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Oh(a),rd(e,u)),e=u}}}var Ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cg=37297,hg=0;function ug(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ad=new fe;function fg(i){Te._getMatrix(ad,Te.workingColorSpace,i);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case lo:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ug(i.getShaderSource(t),a)}else return r}function dg(i,t){let e=fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pg(i,t){let e;switch(t){case bf:e="Linear";break;case Tf:e="Reinhard";break;case wf:e="Cineon";break;case Af:e="ACESFilmic";break;case Rf:e="AgX";break;case Cf:e="Neutral";break;case Ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new N;function mg(){Te.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function xg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Go(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(yg,Mg)}var vg=new Map;function Mg(i,t){let e=xe[t];if(e===void 0){let n=vg.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zh(e)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(Sg,bg)}function bg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ef?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function wg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Ls:t="ENVMAP_TYPE_CUBE";break;case Fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ag(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ls&&(t="ENVMAP_MODE_REFRACTION"),t}function Eg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ml:t="ENVMAP_BLENDING_MULTIPLY";break;case Mf:t="ENVMAP_BLENDING_MIX";break;case Sf:t="ENVMAP_BLENDING_ADD";break}return t}function Rg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Tg(e),c=wg(e),h=Ag(e),u=Eg(e),f=Rg(e),d=gg(e),g=xg(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Go).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Go).join(`
`),p.length>0&&(p+=`
`)):(m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),p=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Xi?pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,dg("linearToOutputTexel",e.outputColorSpace),mg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),o=zh(o),o=cd(o,e),o=hd(o,e),a=zh(a),a=cd(a,e),a=hd(a,e),o=ud(o),a=ud(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=v+m+o,b=v+p+a,E=od(s,s.VERTEX_SHADER,S),R=od(s,s.FRAGMENT_SHADER,b);s.attachShader(x,E),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(R)||"",O=D.trim(),F=P.trim(),B=U.trim(),z=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,R);else{let $=ld(s,E,"vertex"),gt=ld(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+$+`
`+gt)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||B==="")&&(Z=!1);Z&&(A.diagnostics={runnable:z,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(E),s.deleteShader(R),w=new Ur(s,x),y=_g(s,x)}let w;this.getUniforms=function(){return w===void 0&&_(this),w};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,cg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=R,this}var Ig=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}};function Pg(i,t,e,n,s,r,o){let a=new fo,l=new kh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,A,D,P){let U=D.fog,O=P.geometry,F=y.isMeshStandardMaterial?D.environment:null,B=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),z=B&&B.mapping===Fo?B.image.height:null,Z=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=$!==void 0?$.length:0,ut=0;O.morphAttributes.position!==void 0&&(ut=1),O.morphAttributes.normal!==void 0&&(ut=2),O.morphAttributes.color!==void 0&&(ut=3);let Ut,Ot,Ht,j;if(Z){let Ce=bi[Z];Ut=Ce.vertexShader,Ot=Ce.fragmentShader}else Ut=y.vertexShader,Ot=y.fragmentShader,l.update(y),Ht=l.getVertexShaderID(y),j=l.getFragmentShaderID(y);let st=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),et=P.isInstancedMesh===!0,Q=P.isBatchedMesh===!0,ot=!!y.map,vt=!!y.matcap,L=!!B,tt=!!y.aoMap,it=!!y.lightMap,W=!!y.bumpMap,K=!!y.normalMap,Pt=!!y.displacementMap,ft=!!y.emissiveMap,ct=!!y.metalnessMap,ce=!!y.roughnessMap,Dt=y.anisotropy>0,I=y.clearcoat>0,T=y.dispersion>0,G=y.iridescence>0,X=y.sheen>0,rt=y.transmission>0,J=Dt&&!!y.anisotropyMap,zt=I&&!!y.clearcoatMap,_t=I&&!!y.clearcoatNormalMap,kt=I&&!!y.clearcoatRoughnessMap,Xt=G&&!!y.iridescenceMap,pt=G&&!!y.iridescenceThicknessMap,Et=X&&!!y.sheenColorMap,jt=X&&!!y.sheenRoughnessMap,qt=!!y.specularMap,Rt=!!y.specularColorMap,de=!!y.specularIntensityMap,k=rt&&!!y.transmissionMap,xt=rt&&!!y.thicknessMap,Mt=!!y.gradientMap,Bt=!!y.alphaMap,dt=y.alphaTest>0,lt=!!y.alphaHash,Wt=!!y.extensions,ue=Xi;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ue=i.toneMapping);let ze={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:Ot,defines:y.defines,customVertexShaderID:Ht,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Q,batchingColor:Q&&P._colorsTexture!==null,instancing:et,instancingColor:et&&P.instanceColor!==null,instancingMorph:et&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:As,alphaToCoverage:!!y.alphaToCoverage,map:ot,matcap:vt,envMap:L,envMapMode:L&&B.mapping,envMapCubeUVHeight:z,aoMap:tt,lightMap:it,bumpMap:W,normalMap:K,displacementMap:f&&Pt,emissiveMap:ft,normalMapObjectSpace:K&&y.normalMapType===Df,normalMapTangentSpace:K&&y.normalMapType===tc,metalnessMap:ct,roughnessMap:ce,anisotropy:Dt,anisotropyMap:J,clearcoat:I,clearcoatMap:zt,clearcoatNormalMap:_t,clearcoatRoughnessMap:kt,dispersion:T,iridescence:G,iridescenceMap:Xt,iridescenceThicknessMap:pt,sheen:X,sheenColorMap:Et,sheenRoughnessMap:jt,specularMap:qt,specularColorMap:Rt,specularIntensityMap:de,transmission:rt,transmissionMap:k,thicknessMap:xt,gradientMap:Mt,opaque:y.transparent===!1&&y.blending===Ts&&y.alphaToCoverage===!1,alphaMap:Bt,alphaTest:dt,alphaHash:lt,combine:y.combine,mapUv:ot&&x(y.map.channel),aoMapUv:tt&&x(y.aoMap.channel),lightMapUv:it&&x(y.lightMap.channel),bumpMapUv:W&&x(y.bumpMap.channel),normalMapUv:K&&x(y.normalMap.channel),displacementMapUv:Pt&&x(y.displacementMap.channel),emissiveMapUv:ft&&x(y.emissiveMap.channel),metalnessMapUv:ct&&x(y.metalnessMap.channel),roughnessMapUv:ce&&x(y.roughnessMap.channel),anisotropyMapUv:J&&x(y.anisotropyMap.channel),clearcoatMapUv:zt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:_t&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:jt&&x(y.sheenRoughnessMap.channel),specularMapUv:qt&&x(y.specularMap.channel),specularColorMapUv:Rt&&x(y.specularColorMap.channel),specularIntensityMapUv:de&&x(y.specularIntensityMap.channel),transmissionMapUv:k&&x(y.transmissionMap.channel),thicknessMapUv:xt&&x(y.thicknessMap.channel),alphaMapUv:Bt&&x(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(K||Dt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(ot||Bt),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ot&&y.map.isVideoTexture===!0&&Te.getTransfer(y.map.colorSpace)===De,decodeVideoTextureEmissive:ft&&y.emissiveMap.isVideoTexture===!0&&Te.getTransfer(y.emissiveMap.colorSpace)===De,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ze,flipSided:y.side===un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Wt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&y.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(v(M,y),S(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function b(y){let M=g[y.type],A;if(M){let D=bi[M];A=Wf.clone(D.uniforms)}else A=y.uniforms;return A}function E(y,M){let A;for(let D=0,P=h.length;D<P;D++){let U=h[D];if(U.cacheKey===M){A=U,++A.usedTimes;break}}return A===void 0&&(A=new Cg(i,M,y,r),h.push(A)),A}function R(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function _(y){l.remove(y)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:E,releaseProgram:R,releaseShaderCache:_,programs:h,dispose:w}}function Lg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Dg),n.length>1&&n.sort(f||dd),s.length>1&&s.sort(f||dd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ug(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new pd,i.set(n,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ng(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new re};break;case"SpotLight":e={position:new N,direction:new N,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bg=0;function Og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zg(i){let t=new Ng,e=Fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Ie,o=new Ie;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,S=0,b=0,E=0,R=0,_=0;c.sort(Og);for(let y=0,M=c.length;y<M;y++){let A=c[y],D=A.color,P=A.intensity,U=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=D.r*P,u+=D.g*P,f+=D.b*P;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],P);_++}else if(A.isDirectionalLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,z=e.get(A);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=A.shadow.matrix,v++}n.directional[d]=F,d++}else if(A.isSpotLight){let F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(D).multiplyScalar(P),F.distance=U,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[x]=F;let B=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,B.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[x]=B.matrix,A.castShadow){let z=e.get(A);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,b++}x++}else if(A.isRectAreaLight){let F=t.get(A);F.color.copy(D).multiplyScalar(P),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=F,m++}else if(A.isPointLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let B=A.shadow,z=e.get(A);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=F,g++}else if(A.isHemisphereLight){let F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(P),F.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==v||w.numPointShadows!==S||w.numSpotShadows!==b||w.numSpotMaps!==E||w.numLightProbes!==_)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+E-R,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=_,w.directionalLength=d,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=v,w.numPointShadows=S,w.numSpotShadows=b,w.numSpotMaps=E,w.numLightProbes=_,n.version=Bg++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let S=c[p];if(S.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(S.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function md(i){let t=new zg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function kg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new md(i),t.set(s,[a])):r>=o.length?(a=new md(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Hg(i,t,e){let n=new Er,s=new wt,r=new wt,o=new qe,a=new $a({depthPacking:Lf}),l=new Ka,c={},h=e.maxTextureSize,u={[zi]:un,[un]:zi,[Ze]:Ze},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Vg,fragmentShader:Gg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let p=this.type;this.render=function(R,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Wi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=p!==Si&&this.type===Si,U=p===Si&&this.type!==Si;for(let O=0,F=R.length;O<F;O++){let B=R[O],z=B.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();if(s.multiply(Z),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y)),z.map===null||P===!0||U===!0){let gt=this.type!==Si?{minFilter:wn,magFilter:wn}:{};z.map!==null&&z.map.dispose(),z.map=new Xn(s.x,s.y,gt),z.map.texture.name=B.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let $=z.getViewportCount();for(let gt=0;gt<$;gt++){let ut=z.getViewport(gt);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),D.viewport(o),z.updateMatrices(B,gt),n=z.getFrustum(),b(_,w,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===Si&&v(z,w),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,A)};function v(R,_){let w=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Xn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,w,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,w,d,x,null)}function S(R,_,w,y){let M=null,A=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)M=A;else if(M=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=M.uuid,P=_.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let O=U[P];O===void 0&&(O=M.clone(),U[P]=O,_.addEventListener("dispose",E)),M=O}if(M.visible=_.visible,M.wireframe=_.wireframe,y===Si?M.side=_.shadowSide!==null?_.shadowSide:_.side:M.side=_.shadowSide!==null?_.shadowSide:u[_.side],M.alphaMap=_.alphaMap,M.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,M.map=_.map,M.clipShadows=_.clipShadows,M.clippingPlanes=_.clippingPlanes,M.clipIntersection=_.clipIntersection,M.displacementMap=_.displacementMap,M.displacementScale=_.displacementScale,M.displacementBias=_.displacementBias,M.wireframeLinewidth=_.wireframeLinewidth,M.linewidth=_.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=w}return M}function b(R,_,w,y,M){if(R.visible===!1)return;if(R.layers.test(_.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Si)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let P=t.update(R),U=R.material;if(Array.isArray(U)){let O=P.groups;for(let F=0,B=O.length;F<B;F++){let z=O[F],Z=U[z.materialIndex];if(Z&&Z.visible){let $=S(R,Z,y,M);R.onBeforeShadow(i,R,_,w,P,$,z),i.renderBufferDirect(w,null,P,$,R,z),R.onAfterShadow(i,R,_,w,P,$,z)}}}else if(U.visible){let O=S(R,U,y,M);R.onBeforeShadow(i,R,_,w,P,O,null),i.renderBufferDirect(w,null,P,O,R,null),R.onAfterShadow(i,R,_,w,P,O,null)}}let D=R.children;for(let P=0,U=D.length;P<U;P++)b(D[P],_,w,y,M)}function E(R){R.target.removeEventListener("dispose",E);for(let w in c){let y=c[w],M=R.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var Wg={[ll]:cl,[hl]:dl,[ul]:pl,[ws]:fl,[cl]:ll,[dl]:hl,[pl]:ul,[fl]:ws};function Xg(i,t){function e(){let k=!1,xt=new qe,Mt=null,Bt=new qe(0,0,0,0);return{setMask:function(dt){Mt!==dt&&!k&&(i.colorMask(dt,dt,dt,dt),Mt=dt)},setLocked:function(dt){k=dt},setClear:function(dt,lt,Wt,ue,ze){ze===!0&&(dt*=ue,lt*=ue,Wt*=ue),xt.set(dt,lt,Wt,ue),Bt.equals(xt)===!1&&(i.clearColor(dt,lt,Wt,ue),Bt.copy(xt))},reset:function(){k=!1,Mt=null,Bt.set(-1,0,0,0)}}}function n(){let k=!1,xt=!1,Mt=null,Bt=null,dt=null;return{setReversed:function(lt){if(xt!==lt){let Wt=t.get("EXT_clip_control");lt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),xt=lt;let ue=dt;dt=null,this.setClear(ue)}},getReversed:function(){return xt},setTest:function(lt){lt?st(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(lt){Mt!==lt&&!k&&(i.depthMask(lt),Mt=lt)},setFunc:function(lt){if(xt&&(lt=Wg[lt]),Bt!==lt){switch(lt){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=lt}},setLocked:function(lt){k=lt},setClear:function(lt){dt!==lt&&(xt&&(lt=1-lt),i.clearDepth(lt),dt=lt)},reset:function(){k=!1,Mt=null,Bt=null,dt=null,xt=!1}}}function s(){let k=!1,xt=null,Mt=null,Bt=null,dt=null,lt=null,Wt=null,ue=null,ze=null;return{setTest:function(Ce){k||(Ce?st(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Ce){xt!==Ce&&!k&&(i.stencilMask(Ce),xt=Ce)},setFunc:function(Ce,Ii,pi){(Mt!==Ce||Bt!==Ii||dt!==pi)&&(i.stencilFunc(Ce,Ii,pi),Mt=Ce,Bt=Ii,dt=pi)},setOp:function(Ce,Ii,pi){(lt!==Ce||Wt!==Ii||ue!==pi)&&(i.stencilOp(Ce,Ii,pi),lt=Ce,Wt=Ii,ue=pi)},setLocked:function(Ce){k=Ce},setClear:function(Ce){ze!==Ce&&(i.clearStencil(Ce),ze=Ce)},reset:function(){k=!1,xt=null,Mt=null,Bt=null,dt=null,lt=null,Wt=null,ue=null,ze=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,S=null,b=null,E=null,R=null,_=new re(0,0,0),w=0,y=!1,M=null,A=null,D=null,P=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=B>=2);let Z=null,$={},gt=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Ut=new qe().fromArray(gt),Ot=new qe().fromArray(ut);function Ht(k,xt,Mt,Bt){let dt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(k,lt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Mt;Wt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(xt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return lt}let j={};j[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(ws),W(!1),K(hh),st(i.CULL_FACE),tt(Wi);function st(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function At(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function et(k,xt){return u[k]!==xt?(i.bindFramebuffer(k,xt),u[k]=xt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Q(k,xt){let Mt=d,Bt=!1;if(k){Mt=f.get(xt),Mt===void 0&&(Mt=[],f.set(xt,Mt));let dt=k.textures;if(Mt.length!==dt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Wt=dt.length;lt<Wt;lt++)Mt[lt]=i.COLOR_ATTACHMENT0+lt;Mt.length=dt.length,Bt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(Mt)}function ot(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let vt={[rs]:i.FUNC_ADD,[sf]:i.FUNC_SUBTRACT,[rf]:i.FUNC_REVERSE_SUBTRACT};vt[of]=i.MIN,vt[af]=i.MAX;let L={[lf]:i.ZERO,[cf]:i.ONE,[hf]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[gf]:i.SRC_ALPHA_SATURATE,[pf]:i.DST_COLOR,[ff]:i.DST_ALPHA,[uf]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[mf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(k,xt,Mt,Bt,dt,lt,Wt,ue,ze,Ce){if(k===Wi){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),k!==nf){if(k!==m||Ce!==y){if((p!==rs||b!==rs)&&(i.blendEquation(i.FUNC_ADD),p=rs,b=rs),Ce)switch(k){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,S=null,E=null,R=null,_.set(0,0,0),w=0,m=k,y=Ce}return}dt=dt||xt,lt=lt||Mt,Wt=Wt||Bt,(xt!==p||dt!==b)&&(i.blendEquationSeparate(vt[xt],vt[dt]),p=xt,b=dt),(Mt!==v||Bt!==S||lt!==E||Wt!==R)&&(i.blendFuncSeparate(L[Mt],L[Bt],L[lt],L[Wt]),v=Mt,S=Bt,E=lt,R=Wt),(ue.equals(_)===!1||ze!==w)&&(i.blendColor(ue.r,ue.g,ue.b,ze),_.copy(ue),w=ze),m=k,y=!1}function it(k,xt){k.side===Ze?At(i.CULL_FACE):st(i.CULL_FACE);let Mt=k.side===un;xt&&(Mt=!Mt),W(Mt),k.blending===Ts&&k.transparent===!1?tt(Wi):tt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Bt=k.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function K(k){k!==Qu?(st(i.CULL_FACE),k!==A&&(k===hh?i.cullFace(i.BACK):k===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),A=k}function Pt(k){k!==D&&(F&&i.lineWidth(k),D=k)}function ft(k,xt,Mt){k?(st(i.POLYGON_OFFSET_FILL),(P!==xt||U!==Mt)&&(i.polygonOffset(xt,Mt),P=xt,U=Mt)):At(i.POLYGON_OFFSET_FILL)}function ct(k){k?st(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function ce(k){k===void 0&&(k=i.TEXTURE0+O-1),Z!==k&&(i.activeTexture(k),Z=k)}function Dt(k,xt,Mt){Mt===void 0&&(Z===null?Mt=i.TEXTURE0+O-1:Mt=Z);let Bt=$[Mt];Bt===void 0&&(Bt={type:void 0,texture:void 0},$[Mt]=Bt),(Bt.type!==k||Bt.texture!==xt)&&(Z!==Mt&&(i.activeTexture(Mt),Z=Mt),i.bindTexture(k,xt||j[k]),Bt.type=k,Bt.texture=xt)}function I(){let k=$[Z];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(k){Ut.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ut.copy(k))}function jt(k){Ot.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Ot.copy(k))}function qt(k,xt){let Mt=c.get(xt);Mt===void 0&&(Mt=new WeakMap,c.set(xt,Mt));let Bt=Mt.get(k);Bt===void 0&&(Bt=i.getUniformBlockIndex(xt,k.name),Mt.set(k,Bt))}function Rt(k,xt){let Bt=c.get(xt).get(k);l.get(xt)!==Bt&&(i.uniformBlockBinding(xt,Bt,k.__bindingPointIndex),l.set(xt,Bt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,$={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,S=null,b=null,E=null,R=null,_=new re(0,0,0),w=0,y=!1,M=null,A=null,D=null,P=null,U=null,Ut.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:At,bindFramebuffer:et,drawBuffers:Q,useProgram:ot,setBlending:tt,setMaterial:it,setFlipSided:W,setCullFace:K,setLineWidth:Pt,setPolygonOffset:ft,setScissorTest:ct,activeTexture:ce,bindTexture:Dt,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Xt,texImage3D:pt,updateUBOMapping:qt,uniformBlockBinding:Rt,texStorage2D:_t,texStorage3D:kt,texSubImage2D:X,texSubImage3D:rt,compressedTexSubImage2D:J,compressedTexSubImage3D:zt,scissor:Et,viewport:jt,reset:de}}function qg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return d?new OffscreenCanvas(I,T):ho("canvas")}function x(I,T,G){let X=1,rt=Dt(I);if((rt.width>G||rt.height>G)&&(X=G/Math.max(rt.width,rt.height)),X<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(X*rt.width),zt=Math.floor(X*rt.height);u===void 0&&(u=g(J,zt));let _t=T?g(J,zt):u;return _t.width=J,_t.height=zt,_t.getContext("2d").drawImage(I,0,0,J,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+J+"x"+zt+")."),_t}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,G,X,rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=T;if(T===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),T===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let zt=rt?lo:Te.getTransfer(X);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=zt===De?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(I,T){let G;return I?T===null||T===cs||T===Ir?G=i.DEPTH24_STENCIL8:T===hi?G=i.DEPTH32F_STENCIL8:T===Rr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cs||T===Ir?G=i.DEPTH_COMPONENT24:T===hi?G=i.DEPTH_COMPONENT32F:T===Rr&&(G=i.DEPTH_COMPONENT16),G}function E(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==wn&&I.minFilter!==ri?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=I.target;T.removeEventListener("dispose",R),w(T),T.isVideoTexture&&h.delete(T)}function _(I){let T=I.target;T.removeEventListener("dispose",_),M(T)}function w(I){let T=n.get(I);if(T.__webglInit===void 0)return;let G=I.source,X=f.get(G);if(X){let rt=X[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&y(I),Object.keys(X).length===0&&f.delete(G)}n.remove(I)}function y(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let G=I.source,X=f.get(G);delete X[T.__cacheKey],o.memory.textures--}function M(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let rt=0;rt<T.__webglFramebuffer[X].length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[X][rt]);else i.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)i.deleteFramebuffer(T.__webglFramebuffer[X]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=I.textures;for(let X=0,rt=G.length;X<rt;X++){let J=n.get(G[X]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[X])}n.remove(I)}let A=0;function D(){A=0}function P(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function U(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function O(I,T){let G=n.get(I);if(I.isVideoTexture&&ct(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let X=I.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,I,T);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function F(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){j(G,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function B(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){j(G,I,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function z(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){st(G,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let Z={[xi]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},$={[wn]:i.NEAREST,[If]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},gt={[Uf]:i.NEVER,[kf]:i.ALWAYS,[Nf]:i.LESS,[Sh]:i.LEQUAL,[Ff]:i.EQUAL,[zf]:i.GEQUAL,[Bf]:i.GREATER,[Of]:i.NOTEQUAL};function ut(I,T){if(T.type===hi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ri||T.magFilter===_l||T.magFilter===Bo||T.magFilter===ls||T.minFilter===ri||T.minFilter===_l||T.minFilter===Bo||T.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Z[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Z[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Z[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,$[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,$[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==Bo&&T.minFilter!==ls||T.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ut(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R));let X=T.source,rt=f.get(X);rt===void 0&&(rt={},f.set(X,rt));let J=U(T);if(J!==I.__cacheKey){rt[J]===void 0&&(rt[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[J].usedTimes++;let zt=rt[I.__cacheKey];zt!==void 0&&(rt[I.__cacheKey].usedTimes--,zt.usedTimes===0&&y(T)),I.__cacheKey=J,I.__webglTexture=rt[J].texture}return G}function Ot(I,T,G){return Math.floor(Math.floor(I/G)/T)}function Ht(I,T,G,X){let J=I.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,X,T.data);else{J.sort((pt,Et)=>pt.start-Et.start);let zt=0;for(let pt=1;pt<J.length;pt++){let Et=J[zt],jt=J[pt],qt=Et.start+Et.count,Rt=Ot(jt.start,T.width,4),de=Ot(Et.start,T.width,4);jt.start<=qt+1&&Rt===de&&Ot(jt.start+jt.count-1,T.width,4)===Rt?Et.count=Math.max(Et.count,jt.start+jt.count-Et.start):(++zt,J[zt]=jt)}J.length=zt+1;let _t=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),Xt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let pt=0,Et=J.length;pt<Et;pt++){let jt=J[pt],qt=Math.floor(jt.start/4),Rt=Math.ceil(jt.count/4),de=qt%T.width,k=Math.floor(qt/T.width),xt=Rt,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,de),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,de,k,xt,Mt,G,X,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_t),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Xt)}}function j(I,T,G){let X=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=i.TEXTURE_3D);let rt=Ut(I,T),J=T.source;e.bindTexture(X,I.__webglTexture,i.TEXTURE0+G);let zt=n.get(J);if(J.version!==zt.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);let _t=Te.getPrimaries(Te.workingColorSpace),kt=T.colorSpace===qi?null:Te.getPrimaries(T.colorSpace),Xt=T.colorSpace===qi||_t===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let pt=x(T.image,!1,s.maxTextureSize);pt=ce(T,pt);let Et=r.convert(T.format,T.colorSpace),jt=r.convert(T.type),qt=S(T.internalFormat,Et,jt,T.colorSpace,T.isVideoTexture);ut(X,T);let Rt,de=T.mipmaps,k=T.isVideoTexture!==!0,xt=zt.__version===void 0||rt===!0,Mt=J.dataReady,Bt=E(T,pt);if(T.isDepthTexture)qt=b(T.format===Pr,T.type),xt&&(k?e.texStorage2D(i.TEXTURE_2D,1,qt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,qt,pt.width,pt.height,0,Et,jt,null));else if(T.isDataTexture)if(de.length>0){k&&xt&&e.texStorage2D(i.TEXTURE_2D,Bt,qt,de[0].width,de[0].height);for(let dt=0,lt=de.length;dt<lt;dt++)Rt=de[dt],k?Mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Rt.width,Rt.height,Et,jt,Rt.data):e.texImage2D(i.TEXTURE_2D,dt,qt,Rt.width,Rt.height,0,Et,jt,Rt.data);T.generateMipmaps=!1}else k?(xt&&e.texStorage2D(i.TEXTURE_2D,Bt,qt,pt.width,pt.height),Mt&&Ht(T,pt,Et,jt)):e.texImage2D(i.TEXTURE_2D,0,qt,pt.width,pt.height,0,Et,jt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,qt,de[0].width,de[0].height,pt.depth);for(let dt=0,lt=de.length;dt<lt;dt++)if(Rt=de[dt],T.format!==Zn)if(Et!==null)if(k){if(Mt)if(T.layerUpdates.size>0){let Wt=Ch(Rt.width,Rt.height,T.format,T.type);for(let ue of T.layerUpdates){let ze=Rt.data.subarray(ue*Wt/Rt.data.BYTES_PER_ELEMENT,(ue+1)*Wt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,ue,Rt.width,Rt.height,1,Et,ze)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Rt.width,Rt.height,pt.depth,Et,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,qt,Rt.width,Rt.height,pt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Rt.width,Rt.height,pt.depth,Et,jt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,qt,Rt.width,Rt.height,pt.depth,0,Et,jt,Rt.data)}else{k&&xt&&e.texStorage2D(i.TEXTURE_2D,Bt,qt,de[0].width,de[0].height);for(let dt=0,lt=de.length;dt<lt;dt++)Rt=de[dt],T.format!==Zn?Et!==null?k?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Rt.width,Rt.height,Et,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,qt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Rt.width,Rt.height,Et,jt,Rt.data):e.texImage2D(i.TEXTURE_2D,dt,qt,Rt.width,Rt.height,0,Et,jt,Rt.data)}else if(T.isDataArrayTexture)if(k){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,qt,pt.width,pt.height,pt.depth),Mt)if(T.layerUpdates.size>0){let dt=Ch(pt.width,pt.height,T.format,T.type);for(let lt of T.layerUpdates){let Wt=pt.data.subarray(lt*dt/pt.data.BYTES_PER_ELEMENT,(lt+1)*dt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,pt.width,pt.height,1,Et,jt,Wt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Et,jt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,pt.width,pt.height,pt.depth,0,Et,jt,pt.data);else if(T.isData3DTexture)k?(xt&&e.texStorage3D(i.TEXTURE_3D,Bt,qt,pt.width,pt.height,pt.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Et,jt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,qt,pt.width,pt.height,pt.depth,0,Et,jt,pt.data);else if(T.isFramebufferTexture){if(xt)if(k)e.texStorage2D(i.TEXTURE_2D,Bt,qt,pt.width,pt.height);else{let dt=pt.width,lt=pt.height;for(let Wt=0;Wt<Bt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,qt,dt,lt,0,Et,jt,null),dt>>=1,lt>>=1}}else if(de.length>0){if(k&&xt){let dt=Dt(de[0]);e.texStorage2D(i.TEXTURE_2D,Bt,qt,dt.width,dt.height)}for(let dt=0,lt=de.length;dt<lt;dt++)Rt=de[dt],k?Mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Et,jt,Rt):e.texImage2D(i.TEXTURE_2D,dt,qt,Et,jt,Rt);T.generateMipmaps=!1}else if(k){if(xt){let dt=Dt(pt);e.texStorage2D(i.TEXTURE_2D,Bt,qt,dt.width,dt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,jt,pt)}else e.texImage2D(i.TEXTURE_2D,0,qt,Et,jt,pt);m(T)&&p(X),zt.__version=J.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function st(I,T,G){if(T.image.length!==6)return;let X=Ut(I,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let J=n.get(rt);if(rt.version!==J.__version||X===!0){e.activeTexture(i.TEXTURE0+G);let zt=Te.getPrimaries(Te.workingColorSpace),_t=T.colorSpace===qi?null:Te.getPrimaries(T.colorSpace),kt=T.colorSpace===qi||zt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Xt=T.isCompressedTexture||T.image[0].isCompressedTexture,pt=T.image[0]&&T.image[0].isDataTexture,Et=[];for(let lt=0;lt<6;lt++)!Xt&&!pt?Et[lt]=x(T.image[lt],!0,s.maxCubemapSize):Et[lt]=pt?T.image[lt].image:T.image[lt],Et[lt]=ce(T,Et[lt]);let jt=Et[0],qt=r.convert(T.format,T.colorSpace),Rt=r.convert(T.type),de=S(T.internalFormat,qt,Rt,T.colorSpace),k=T.isVideoTexture!==!0,xt=J.__version===void 0||X===!0,Mt=rt.dataReady,Bt=E(T,jt);ut(i.TEXTURE_CUBE_MAP,T);let dt;if(Xt){k&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,de,jt.width,jt.height);for(let lt=0;lt<6;lt++){dt=Et[lt].mipmaps;for(let Wt=0;Wt<dt.length;Wt++){let ue=dt[Wt];T.format!==Zn?qt!==null?k?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt,0,0,ue.width,ue.height,qt,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt,de,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt,0,0,ue.width,ue.height,qt,Rt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt,de,ue.width,ue.height,0,qt,Rt,ue.data)}}}else{if(dt=T.mipmaps,k&&xt){dt.length>0&&Bt++;let lt=Dt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,de,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(pt){k?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Et[lt].width,Et[lt].height,qt,Rt,Et[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,de,Et[lt].width,Et[lt].height,0,qt,Rt,Et[lt].data);for(let Wt=0;Wt<dt.length;Wt++){let ze=dt[Wt].image[lt].image;k?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt+1,0,0,ze.width,ze.height,qt,Rt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt+1,de,ze.width,ze.height,0,qt,Rt,ze.data)}}else{k?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,qt,Rt,Et[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,de,qt,Rt,Et[lt]);for(let Wt=0;Wt<dt.length;Wt++){let ue=dt[Wt];k?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt+1,0,0,qt,Rt,ue.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt+1,de,qt,Rt,ue.image[lt])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),J.__version=rt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function At(I,T,G,X,rt,J){let zt=r.convert(G.format,G.colorSpace),_t=r.convert(G.type),kt=S(G.internalFormat,zt,_t,G.colorSpace),Xt=n.get(T),pt=n.get(G);if(pt.__renderTarget=T,!Xt.__hasExternalTextures){let Et=Math.max(1,T.width>>J),jt=Math.max(1,T.height>>J);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,J,kt,Et,jt,T.depth,0,zt,_t,null):e.texImage2D(rt,J,kt,Et,jt,0,zt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ft(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,rt,pt.__webglTexture,0,Pt(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,rt,pt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(I,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let X=T.depthTexture,rt=X&&X.isDepthTexture?X.type:null,J=b(T.stencilBuffer,rt),zt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=Pt(T);ft(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,J,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,I)}else{let X=T.textures;for(let rt=0;rt<X.length;rt++){let J=X[rt],zt=r.convert(J.format,J.colorSpace),_t=r.convert(J.type),kt=S(J.internalFormat,zt,_t,J.colorSpace),Xt=Pt(T);G&&ft(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,kt,T.width,T.height):ft(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,kt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,kt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(T.depthTexture);X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);let rt=X.__webglTexture,J=Pt(T);if(T.depthTexture.format===_r)ft(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(T.depthTexture.format===Pr)ft(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ot(I){let T=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let X=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",rt)};X.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=X}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let X=I.texture.mipmaps;X&&X.length>0?Q(T.__webglFramebuffer[0],I):Q(T.__webglFramebuffer,I)}else if(G){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=i.createRenderbuffer(),et(T.__webglDepthbuffer[X],I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,J)}}else{let X=I.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),et(T.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(I,T,G){let X=n.get(I);T!==void 0&&At(X.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ot(I)}function L(I){let T=I.texture,G=n.get(I),X=n.get(T);I.addEventListener("dispose",_);let rt=I.textures,J=I.isWebGLCubeRenderTarget===!0,zt=rt.length>1;if(zt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=T.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[_t]=[];for(let kt=0;kt<T.mipmaps.length;kt++)G.__webglFramebuffer[_t][kt]=i.createFramebuffer()}else G.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let _t=0;_t<T.mipmaps.length;_t++)G.__webglFramebuffer[_t]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(zt)for(let _t=0,kt=rt.length;_t<kt;_t++){let Xt=n.get(rt[_t]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ft(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _t=0;_t<rt.length;_t++){let kt=rt[_t];G.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[_t]);let Xt=r.convert(kt.format,kt.colorSpace),pt=r.convert(kt.type),Et=S(kt.internalFormat,Xt,pt,kt.colorSpace,I.isXRRenderTarget===!0),jt=Pt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Et,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,G.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),et(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),ut(i.TEXTURE_CUBE_MAP,T);for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)At(G.__webglFramebuffer[_t][kt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,kt);else At(G.__webglFramebuffer[_t],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let _t=0,kt=rt.length;_t<kt;_t++){let Xt=rt[_t],pt=n.get(Xt),Et=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,pt.__webglTexture),ut(Et,Xt),At(G.__webglFramebuffer,I,Xt,i.COLOR_ATTACHMENT0+_t,Et,0),m(Xt)&&p(Et)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_t=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,X.__webglTexture),ut(_t,T),T.mipmaps&&T.mipmaps.length>0)for(let kt=0;kt<T.mipmaps.length;kt++)At(G.__webglFramebuffer[kt],I,T,i.COLOR_ATTACHMENT0,_t,kt);else At(G.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,_t,0);m(T)&&p(_t),e.unbindTexture()}I.depthBuffer&&ot(I)}function tt(I){let T=I.textures;for(let G=0,X=T.length;G<X;G++){let rt=T[G];if(m(rt)){let J=v(I),zt=n.get(rt).__webglTexture;e.bindTexture(J,zt),p(J),e.unbindTexture()}}}let it=[],W=[];function K(I){if(I.samples>0){if(ft(I)===!1){let T=I.textures,G=I.width,X=I.height,rt=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(I),_t=T.length>1;if(_t)for(let Xt=0;Xt<T.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let kt=I.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Xt=0;Xt<T.length;Xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Xt]);let pt=n.get(T[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,G,X,0,0,G,X,rt,i.NEAREST),l===!0&&(it.length=0,W.length=0,it.push(i.COLOR_ATTACHMENT0+Xt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(it.push(J),W.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Xt=0;Xt<T.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Xt]);let pt=n.get(T[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Pt(I){return Math.min(s.maxSamples,I.samples)}function ft(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function ce(I,T){let G=I.colorSpace,X=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==As&&G!==qi&&(Te.getTransfer(G)===De?(X!==Zn||rt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=B,this.setTextureCube=z,this.rebindTextures=vt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ft}function Yg(i,t){function e(n,s=qi){let r,o=Te.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===vh)return i.RGB;if(n===Zn)return i.RGBA;if(n===_r)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===Mh)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Oo||n===zo||n===ko||n===Vo)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Ul||n===Nl||n===Fl||n===Bl||n===Ol||n===zl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===Zl||n===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Kl||n===jl||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new To(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:Zg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rn(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gh,p={},v=e.getContextAttributes(),S=null,b=null,E=[],R=[],_=new wt,w=null,y=new cn;y.viewport=new qe;let M=new cn;M.viewport=new qe;let A=[y,M],D=new al,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=E[j];return st===void 0&&(st=new br,E[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=E[j];return st===void 0&&(st=new br,E[j]=st),st.getGripSpace()},this.getHand=function(j){let st=E[j];return st===void 0&&(st=new br,E[j]=st),st.getHandSpace()};function O(j){let st=R.indexOf(j.inputSource);if(st===-1)return;let At=E[st];At!==void 0&&(At.update(j.inputSource,j.frame,c||o),At.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let j=0;j<E.length;j++){let st=R[j];st!==null&&(R[j]=null,E[j].disconnect(st))}P=null,U=null,m.reset();for(let j in p)delete p[j];t.setRenderTarget(S),d=null,f=null,u=null,s=null,b=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,et=null,Q=null;v.depth&&(Q=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=v.stencil?Pr:_r,et=v.stencil?Ir:cs);let ot={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Xn(f.textureWidth,f.textureHeight,{format:Zn,type:ci,depthTexture:new bo(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(j){for(let st=0;st<j.removed.length;st++){let At=j.removed[st],et=R.indexOf(At);et>=0&&(R[et]=null,E[et].disconnect(At))}for(let st=0;st<j.added.length;st++){let At=j.added[st],et=R.indexOf(At);if(et===-1){for(let ot=0;ot<E.length;ot++)if(ot>=R.length){R.push(At),et=ot;break}else if(R[ot]===null){R[ot]=At,et=ot;break}if(et===-1)break}let Q=E[et];Q&&Q.connect(At)}}let z=new N,Z=new N;function $(j,st,At){z.setFromMatrixPosition(st.matrixWorld),Z.setFromMatrixPosition(At.matrixWorld);let et=z.distanceTo(Z),Q=st.projectionMatrix.elements,ot=At.projectionMatrix.elements,vt=Q[14]/(Q[10]-1),L=Q[14]/(Q[10]+1),tt=(Q[9]+1)/Q[5],it=(Q[9]-1)/Q[5],W=(Q[8]-1)/Q[0],K=(ot[8]+1)/ot[0],Pt=vt*W,ft=vt*K,ct=et/(-W+K),ce=ct*-W;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ce),j.translateZ(ct),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Q[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Dt=vt+ct,I=L+ct,T=Pt-ce,G=ft+(et-ce),X=tt*L/I*Dt,rt=it*L/I*Dt;j.projectionMatrix.makePerspective(T,G,X,rt,Dt,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function gt(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let st=j.near,At=j.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(At=m.depthFar)),D.near=M.near=y.near=st,D.far=M.far=y.far=At,(P!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,U=D.far),D.layers.mask=j.layers.mask|6,y.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let et=j.parent,Q=D.cameras;gt(D,et);for(let ot=0;ot<Q.length;ot++)gt(Q[ot],et);Q.length===2?$(D,y,M):D.projectionMatrix.copy(y.projectionMatrix),ut(j,D,et)};function ut(j,st,At){At===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(At.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ba*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let Ut=null;function Ot(j,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let et=!1;At.length!==D.cameras.length&&(D.cameras.length=0,et=!0);for(let L=0;L<At.length;L++){let tt=At[L],it=null;if(d!==null)it=d.getViewport(tt);else{let K=u.getViewSubImage(f,tt);it=K.viewport,L===0&&(t.setRenderTargetTextures(b,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(b))}let W=A[L];W===void 0&&(W=new cn,W.layers.enable(L),W.viewport=new qe,A[L]=W),W.matrix.fromArray(tt.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(tt.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(it.x,it.y,it.width,it.height),L===0&&(D.matrix.copy(W.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),et===!0&&D.cameras.push(W)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(At[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Q&&Q.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<At.length;L++){let tt=At[L].camera;if(tt){let it=p[tt];it||(it=new To,p[tt]=it);let W=u.getCameraImage(tt);it.sourceTexture=W}}}}for(let At=0;At<E.length;At++){let et=R[At],Q=E[At];et!==null&&Q!==void 0&&Q.update(et,st,c||o)}Ut&&Ut(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Ht=new gd;Ht.setAnimationLoop(Ot),this.setAnimationLoop=function(j){Ut=j},this.dispose=function(){}}},Ns=new qn,$g=new Ie;function Kg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,S,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,b=v.envMapRotation;S&&(m.envMap.value=S,Ns.copy(b),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),m.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(Ns)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){let b=S.program;n.uniformBlockBinding(v,b)}function c(v,S){let b=s[v.id];b===void 0&&(g(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(v,E);let R=t.render.frame;r[v.id]!==R&&(f(v),r[v.id]=R)}function h(v){let S=u();v.__bindingPointIndex=S;let b=i.createBuffer(),E=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let S=s[v.id],b=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,_=b.length;R<_;R++){let w=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,M=w.length;y<M;y++){let A=w[y];if(d(A,R,y,E)===!0){let D=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],U=0;for(let O=0;O<P.length;O++){let F=P[O],B=x(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+U,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,U),U+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,S,b,E){let R=v.value,_=S+"_"+b;if(E[_]===void 0)return typeof R=="number"||typeof R=="boolean"?E[_]=R:E[_]=R.clone(),!0;{let w=E[_];if(typeof R=="number"||typeof R=="boolean"){if(w!==R)return E[_]=R,!0}else if(w.equals(R)===!1)return w.copy(R),!0}return!1}function g(v){let S=v.uniforms,b=0,E=16;for(let _=0,w=S.length;_<w;_++){let y=Array.isArray(S[_])?S[_]:[S[_]];for(let M=0,A=y.length;M<A;M++){let D=y[M],P=Array.isArray(D.value)?D.value:[D.value];for(let U=0,O=P.length;U<O;U++){let F=P[U],B=x(F),z=b%E,Z=z%B.boundary,$=z+Z;b+=Z,$!==0&&E-$<B.storage&&(b+=E-$),D.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=B.storage}}}let R=b%E;return R>0&&(b+=E-R),v.__size=b,v.__cache={},this}function x(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){let S=v.target;S.removeEventListener("dispose",m);let b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var sc=class{constructor(t={}){let{canvas:e=Vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,E=!1;this._outputColorSpace=Sn;let R=0,_=0,w=null,y=-1,M=null,A=new qe,D=new qe,P=null,U=new re(0),O=0,F=e.width,B=e.height,z=1,Z=null,$=null,gt=new qe(0,0,F,B),ut=new qe(0,0,F,B),Ut=!1,Ot=new Er,Ht=!1,j=!1,st=new Ie,At=new N,et=new qe,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function vt(){return w===null?z:1}let L=n;function tt(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){let V="webgl2";if(L=tt(V,C),L===null)throw tt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let it,W,K,Pt,ft,ct,ce,Dt,I,T,G,X,rt,J,zt,_t,kt,Xt,pt,Et,jt,qt,Rt,de;function k(){it=new g2(L),it.init(),qt=new Yg(L,it),W=new c2(L,it,t,qt),K=new Xg(L,it),W.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),Pt=new y2(L),ft=new Lg,ct=new qg(L,it,K,ft,W,qt,Pt),ce=new u2(b),Dt=new m2(b),I=new w0(L),Rt=new a2(L,I),T=new x2(L,I,Pt,Rt),G=new M2(L,T,I,Pt),pt=new v2(L,W,ct),_t=new h2(ft),X=new Pg(b,ce,Dt,it,W,Rt,_t),rt=new Kg(b,ft),J=new Ug,zt=new kg(it),Xt=new o2(b,ce,Dt,K,G,d,l),kt=new Hg(b,G,W),de=new jg(L,Pt,W,K),Et=new l2(L,it,Pt),jt=new _2(L,it,Pt),Pt.programs=X.programs,b.capabilities=W,b.extensions=it,b.properties=ft,b.renderLists=J,b.shadowMap=kt,b.state=K,b.info=Pt}k();let xt=new Hh(b,L);this.xr=xt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=it.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=it.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(F,B,!1))},this.getSize=function(C){return C.set(F,B)},this.setSize=function(C,V,q=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,B=V,e.width=Math.floor(C*z),e.height=Math.floor(V*z),q===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(F*z,B*z).floor()},this.setDrawingBufferSize=function(C,V,q){F=C,B=V,z=q,e.width=Math.floor(C*q),e.height=Math.floor(V*q),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(gt)},this.setViewport=function(C,V,q,Y){C.isVector4?gt.set(C.x,C.y,C.z,C.w):gt.set(C,V,q,Y),K.viewport(A.copy(gt).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,V,q,Y){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,V,q,Y),K.scissor(D.copy(ut).multiplyScalar(z).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(C){K.setScissorTest(Ut=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){$=C},this.getClearColor=function(C){return C.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,q=!0){let Y=0;if(C){let H=!1;if(w!==null){let mt=w.texture.format;H=mt===wl||mt===Tl||mt===bl}if(H){let mt=w.texture.type,It=mt===ci||mt===cs||mt===Rr||mt===Ir||mt===vl||mt===Ml,Vt=Xt.getClearColor(),Ft=Xt.getClearAlpha(),ie=Vt.r,se=Vt.g,$t=Vt.b;It?(g[0]=ie,g[1]=se,g[2]=$t,g[3]=Ft,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=ie,x[1]=se,x[2]=$t,x[3]=Ft,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}V&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Xt.dispose(),J.dispose(),zt.dispose(),ft.dispose(),ce.dispose(),Dt.dispose(),G.dispose(),Rt.dispose(),de.dispose(),X.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",pi),xt.removeEventListener("sessionend",Mu),xs.stop()};function Mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=Pt.autoReset,V=kt.enabled,q=kt.autoUpdate,Y=kt.needsUpdate,H=kt.type;k(),Pt.autoReset=C,kt.enabled=V,kt.autoUpdate=q,kt.needsUpdate=Y,kt.type=H}function dt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function lt(C){let V=C.target;V.removeEventListener("dispose",lt),Wt(V)}function Wt(C){ue(C),ft.remove(C)}function ue(C){let V=ft.get(C).programs;V!==void 0&&(V.forEach(function(q){X.releaseProgram(q)}),C.isShaderMaterial&&X.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,q,Y,H,mt){V===null&&(V=Q);let It=H.isMesh&&H.matrixWorld.determinant()<0,Vt=Rp(C,V,q,Y,H);K.setMaterial(Y,It);let Ft=q.index,ie=1;if(Y.wireframe===!0){if(Ft=T.getWireframeAttribute(q),Ft===void 0)return;ie=2}let se=q.drawRange,$t=q.attributes.position,Me=se.start*ie,Ne=(se.start+se.count)*ie;mt!==null&&(Me=Math.max(Me,mt.start*ie),Ne=Math.min(Ne,(mt.start+mt.count)*ie)),Ft!==null?(Me=Math.max(Me,0),Ne=Math.min(Ne,Ft.count)):$t!=null&&(Me=Math.max(Me,0),Ne=Math.min(Ne,$t.count));let Ye=Ne-Me;if(Ye<0||Ye===1/0)return;Rt.setup(H,Y,Vt,q,Ft);let Ve,Be=Et;if(Ft!==null&&(Ve=I.get(Ft),Be=jt,Be.setIndex(Ve)),H.isMesh)Y.wireframe===!0?(K.setLineWidth(Y.wireframeLinewidth*vt()),Be.setMode(L.LINES)):Be.setMode(L.TRIANGLES);else if(H.isLine){let Qt=Y.linewidth;Qt===void 0&&(Qt=1),K.setLineWidth(Qt*vt()),H.isLineSegments?Be.setMode(L.LINES):H.isLineLoop?Be.setMode(L.LINE_LOOP):Be.setMode(L.LINE_STRIP)}else H.isPoints?Be.setMode(L.POINTS):H.isSprite&&Be.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Be.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Qt=H._multiDrawStarts,We=H._multiDrawCounts,Ae=H._multiDrawCount,Cn=Ft?I.get(Ft).bytesPerElement:1,Qs=ft.get(Y).currentProgram.getUniforms();for(let In=0;In<Ae;In++)Qs.setValue(L,"_gl_DrawID",In),Be.render(Qt[In]/Cn,We[In])}else if(H.isInstancedMesh)Be.renderInstances(Me,Ye,H.count);else if(q.isInstancedBufferGeometry){let Qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,We=Math.min(q.instanceCount,Qt);Be.renderInstances(Me,Ye,We)}else Be.render(Me,Ye)};function ze(C,V,q){C.transparent===!0&&C.side===Ze&&C.forceSinglePass===!1?(C.side=un,C.needsUpdate=!0,sa(C,V,q),C.side=zi,C.needsUpdate=!0,sa(C,V,q),C.side=Ze):sa(C,V,q)}this.compile=function(C,V,q=null){q===null&&(q=C),p=zt.get(q),p.init(V),S.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),C!==q&&C.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Y=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let mt=H.material;if(mt)if(Array.isArray(mt))for(let It=0;It<mt.length;It++){let Vt=mt[It];ze(Vt,q,H),Y.add(Vt)}else ze(mt,q,H),Y.add(mt)}),p=S.pop(),Y},this.compileAsync=function(C,V,q=null){let Y=this.compile(C,V,q);return new Promise(H=>{function mt(){if(Y.forEach(function(It){ft.get(It).currentProgram.isReady()&&Y.delete(It)}),Y.size===0){H(C);return}setTimeout(mt,10)}it.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ce=null;function Ii(C){Ce&&Ce(C)}function pi(){xs.stop()}function Mu(){xs.start()}let xs=new gd;xs.setAnimationLoop(Ii),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(C){Ce=C,xt.setAnimationLoop(C),C===null?xs.stop():xs.start()},xt.addEventListener("sessionstart",pi),xt.addEventListener("sessionend",Mu),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(V),V=xt.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,V,w),p=zt.get(C,S.length),p.init(V),S.push(p),st.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ot.setFromProjectionMatrix(st,si,V.reversedDepth),j=this.localClippingEnabled,Ht=_t.init(this.clippingPlanes,j),m=J.get(C,v.length),m.init(),v.push(m),xt.enabled===!0&&xt.isPresenting===!0){let mt=b.xr.getDepthSensingMesh();mt!==null&&Ec(mt,V,-1/0,b.sortObjects)}Ec(C,V,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Z,$),ot=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,ot&&Xt.addToRenderList(m,C),this.info.render.frame++,Ht===!0&&_t.beginShadows();let q=p.state.shadowsArray;kt.render(q,C,V),Ht===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let mt=V.cameras;if(H.length>0)for(let It=0,Vt=mt.length;It<Vt;It++){let Ft=mt[It];bu(Y,H,C,Ft)}ot&&Xt.render(C);for(let It=0,Vt=mt.length;It<Vt;It++){let Ft=mt[It];Su(m,C,Ft,Ft.viewport)}}else H.length>0&&bu(Y,H,C,V),ot&&Xt.render(C),Su(m,C,V);w!==null&&_===0&&(ct.updateMultisampleRenderTarget(w),ct.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(b,C,V),Rt.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],Ht===!0&&_t.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ec(C,V,q,Y){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ot.intersectsSprite(C)){Y&&et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(st);let It=G.update(C),Vt=C.material;Vt.visible&&m.push(C,It,Vt,q,et.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ot.intersectsObject(C))){let It=G.update(C),Vt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),et.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),et.copy(It.boundingSphere.center)),et.applyMatrix4(C.matrixWorld).applyMatrix4(st)),Array.isArray(Vt)){let Ft=It.groups;for(let ie=0,se=Ft.length;ie<se;ie++){let $t=Ft[ie],Me=Vt[$t.materialIndex];Me&&Me.visible&&m.push(C,It,Me,q,et.z,$t)}}else Vt.visible&&m.push(C,It,Vt,q,et.z,null)}}let mt=C.children;for(let It=0,Vt=mt.length;It<Vt;It++)Ec(mt[It],V,q,Y)}function Su(C,V,q,Y){let H=C.opaque,mt=C.transmissive,It=C.transparent;p.setupLightsView(q),Ht===!0&&_t.setGlobalState(b.clippingPlanes,q),Y&&K.viewport(A.copy(Y)),H.length>0&&ia(H,V,q),mt.length>0&&ia(mt,V,q),It.length>0&&ia(It,V,q),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function bu(C,V,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Xn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Cr:ci,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));let mt=p.state.transmissionRenderTarget[Y.id],It=Y.viewport||A;mt.setSize(It.z*b.transmissionResolutionScale,It.w*b.transmissionResolutionScale);let Vt=b.getRenderTarget(),Ft=b.getActiveCubeFace(),ie=b.getActiveMipmapLevel();b.setRenderTarget(mt),b.getClearColor(U),O=b.getClearAlpha(),O<1&&b.setClearColor(16777215,.5),b.clear(),ot&&Xt.render(q);let se=b.toneMapping;b.toneMapping=Xi;let $t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Ht===!0&&_t.setGlobalState(b.clippingPlanes,Y),ia(C,q,Y),ct.updateMultisampleRenderTarget(mt),ct.updateRenderTargetMipmap(mt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ne=0,Ye=V.length;Ne<Ye;Ne++){let Ve=V[Ne],Be=Ve.object,Qt=Ve.geometry,We=Ve.material,Ae=Ve.group;if(We.side===Ze&&Be.layers.test(Y.layers)){let Cn=We.side;We.side=un,We.needsUpdate=!0,Tu(Be,q,Y,Qt,We,Ae),We.side=Cn,We.needsUpdate=!0,Me=!0}}Me===!0&&(ct.updateMultisampleRenderTarget(mt),ct.updateRenderTargetMipmap(mt))}b.setRenderTarget(Vt,Ft,ie),b.setClearColor(U,O),$t!==void 0&&(Y.viewport=$t),b.toneMapping=se}function ia(C,V,q){let Y=V.isScene===!0?V.overrideMaterial:null;for(let H=0,mt=C.length;H<mt;H++){let It=C[H],Vt=It.object,Ft=It.geometry,ie=It.group,se=It.material;se.allowOverride===!0&&Y!==null&&(se=Y),Vt.layers.test(q.layers)&&Tu(Vt,V,q,Ft,se,ie)}}function Tu(C,V,q,Y,H,mt){C.onBeforeRender(b,V,q,Y,H,mt),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(b,V,q,Y,C,mt),H.transparent===!0&&H.side===Ze&&H.forceSinglePass===!1?(H.side=un,H.needsUpdate=!0,b.renderBufferDirect(q,V,Y,H,C,mt),H.side=zi,H.needsUpdate=!0,b.renderBufferDirect(q,V,Y,H,C,mt),H.side=Ze):b.renderBufferDirect(q,V,Y,H,C,mt),C.onAfterRender(b,V,q,Y,H,mt)}function sa(C,V,q){V.isScene!==!0&&(V=Q);let Y=ft.get(C),H=p.state.lights,mt=p.state.shadowsArray,It=H.state.version,Vt=X.getParameters(C,H.state,mt,V,q),Ft=X.getProgramCacheKey(Vt),ie=Y.programs;Y.environment=C.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(C.isMeshStandardMaterial?Dt:ce).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,ie===void 0&&(C.addEventListener("dispose",lt),ie=new Map,Y.programs=ie);let se=ie.get(Ft);if(se!==void 0){if(Y.currentProgram===se&&Y.lightsStateVersion===It)return Au(C,Vt),se}else Vt.uniforms=X.getUniforms(C),C.onBeforeCompile(Vt,b),se=X.acquireProgram(Vt,Ft),ie.set(Ft,se),Y.uniforms=Vt.uniforms;let $t=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($t.clippingPlanes=_t.uniform),Au(C,Vt),Y.needsLights=Ip(C),Y.lightsStateVersion=It,Y.needsLights&&($t.ambientLightColor.value=H.state.ambient,$t.lightProbe.value=H.state.probe,$t.directionalLights.value=H.state.directional,$t.directionalLightShadows.value=H.state.directionalShadow,$t.spotLights.value=H.state.spot,$t.spotLightShadows.value=H.state.spotShadow,$t.rectAreaLights.value=H.state.rectArea,$t.ltc_1.value=H.state.rectAreaLTC1,$t.ltc_2.value=H.state.rectAreaLTC2,$t.pointLights.value=H.state.point,$t.pointLightShadows.value=H.state.pointShadow,$t.hemisphereLights.value=H.state.hemi,$t.directionalShadowMap.value=H.state.directionalShadowMap,$t.directionalShadowMatrix.value=H.state.directionalShadowMatrix,$t.spotShadowMap.value=H.state.spotShadowMap,$t.spotLightMatrix.value=H.state.spotLightMatrix,$t.spotLightMap.value=H.state.spotLightMap,$t.pointShadowMap.value=H.state.pointShadowMap,$t.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=se,Y.uniformsList=null,se}function wu(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Ur.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Au(C,V){let q=ft.get(C);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function Rp(C,V,q,Y,H){V.isScene!==!0&&(V=Q),ct.resetTextureUnits();let mt=V.fog,It=Y.isMeshStandardMaterial?V.environment:null,Vt=w===null?b.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:As,Ft=(Y.isMeshStandardMaterial?Dt:ce).get(Y.envMap||It),ie=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,se=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),$t=!!q.morphAttributes.position,Me=!!q.morphAttributes.normal,Ne=!!q.morphAttributes.color,Ye=Xi;Y.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ye=b.toneMapping);let Ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Be=Ve!==void 0?Ve.length:0,Qt=ft.get(Y),We=p.state.lights;if(Ht===!0&&(j===!0||C!==M)){let vn=C===M&&Y.id===y;_t.setState(Y,C,vn)}let Ae=!1;Y.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==We.state.version||Qt.outputColorSpace!==Vt||H.isBatchedMesh&&Qt.batching===!1||!H.isBatchedMesh&&Qt.batching===!0||H.isBatchedMesh&&Qt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Qt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Qt.instancing===!1||!H.isInstancedMesh&&Qt.instancing===!0||H.isSkinnedMesh&&Qt.skinning===!1||!H.isSkinnedMesh&&Qt.skinning===!0||H.isInstancedMesh&&Qt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Qt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Qt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Qt.instancingMorph===!1&&H.morphTexture!==null||Qt.envMap!==Ft||Y.fog===!0&&Qt.fog!==mt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==_t.numPlanes||Qt.numIntersection!==_t.numIntersection)||Qt.vertexAlphas!==ie||Qt.vertexTangents!==se||Qt.morphTargets!==$t||Qt.morphNormals!==Me||Qt.morphColors!==Ne||Qt.toneMapping!==Ye||Qt.morphTargetsCount!==Be)&&(Ae=!0):(Ae=!0,Qt.__version=Y.version);let Cn=Qt.currentProgram;Ae===!0&&(Cn=sa(Y,V,H));let Qs=!1,In=!1,Jr=!1,Xe=Cn.getUniforms(),Gn=Qt.uniforms;if(K.useProgram(Cn.program)&&(Qs=!0,In=!0,Jr=!0),Y.id!==y&&(y=Y.id,In=!0),Qs||M!==C){K.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Xe.setValue(L,"projectionMatrix",C.projectionMatrix),Xe.setValue(L,"viewMatrix",C.matrixWorldInverse);let Tn=Xe.map.cameraPosition;Tn!==void 0&&Tn.setValue(L,At.setFromMatrixPosition(C.matrixWorld)),W.logarithmicDepthBuffer&&Xe.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Xe.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,In=!0,Jr=!0)}if(H.isSkinnedMesh){Xe.setOptional(L,H,"bindMatrix"),Xe.setOptional(L,H,"bindMatrixInverse");let vn=H.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Xe.setValue(L,"boneTexture",vn.boneTexture,ct))}H.isBatchedMesh&&(Xe.setOptional(L,H,"batchingTexture"),Xe.setValue(L,"batchingTexture",H._matricesTexture,ct),Xe.setOptional(L,H,"batchingIdTexture"),Xe.setValue(L,"batchingIdTexture",H._indirectTexture,ct),Xe.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Xe.setValue(L,"batchingColorTexture",H._colorsTexture,ct));let Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&pt.update(H,q,Cn),(In||Qt.receiveShadow!==H.receiveShadow)&&(Qt.receiveShadow=H.receiveShadow,Xe.setValue(L,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Gn.envMap.value=Ft,Gn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(Gn.envMapIntensity.value=V.environmentIntensity),In&&(Xe.setValue(L,"toneMappingExposure",b.toneMappingExposure),Qt.needsLights&&Cp(Gn,Jr),mt&&Y.fog===!0&&rt.refreshFogUniforms(Gn,mt),rt.refreshMaterialUniforms(Gn,Y,z,B,p.state.transmissionRenderTarget[C.id]),Ur.upload(L,wu(Qt),Gn,ct)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ur.upload(L,wu(Qt),Gn,ct),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Xe.setValue(L,"center",H.center),Xe.setValue(L,"modelViewMatrix",H.modelViewMatrix),Xe.setValue(L,"normalMatrix",H.normalMatrix),Xe.setValue(L,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let vn=Y.uniformsGroups;for(let Tn=0,Rc=vn.length;Tn<Rc;Tn++){let _s=vn[Tn];de.update(_s,Cn),de.bind(_s,Cn)}}return Cn}function Cp(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Ip(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,V,q){let Y=ft.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ft.get(C.texture).__webglTexture=V,ft.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let q=ft.get(C);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};let Pp=L.createFramebuffer();this.setRenderTarget=function(C,V=0,q=0){w=C,R=V,_=q;let Y=!0,H=null,mt=!1,It=!1;if(C){let Ft=ft.get(C);if(Ft.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ft.__webglFramebuffer===void 0)ct.setupRenderTarget(C);else if(Ft.__hasExternalTextures)ct.rebindTextures(C,ft.get(C.texture).__webglTexture,ft.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $t=C.depthTexture;if(Ft.__boundDepthTexture!==$t){if($t!==null&&ft.has($t)&&(C.width!==$t.image.width||C.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(C)}}let ie=C.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(It=!0);let se=ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(se[V])?H=se[V][q]:H=se[V],mt=!0):C.samples>0&&ct.useMultisampledRTT(C)===!1?H=ft.get(C).__webglMultisampledFramebuffer:Array.isArray(se)?H=se[q]:H=se,A.copy(C.viewport),D.copy(C.scissor),P=C.scissorTest}else A.copy(gt).multiplyScalar(z).floor(),D.copy(ut).multiplyScalar(z).floor(),P=Ut;if(q!==0&&(H=Pp),K.bindFramebuffer(L.FRAMEBUFFER,H)&&Y&&K.drawBuffers(C,H),K.viewport(A),K.scissor(D),K.setScissorTest(P),mt){let Ft=ft.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ft.__webglTexture,q)}else if(It){let Ft=V;for(let ie=0;ie<C.textures.length;ie++){let se=ft.get(C.textures[ie]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ie,se.__webglTexture,q,Ft)}}else if(C!==null&&q!==0){let Ft=ft.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ft.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(C,V,q,Y,H,mt,It,Vt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft){K.bindFramebuffer(L.FRAMEBUFFER,Ft);try{let ie=C.textures[Vt],se=ie.format,$t=ie.type;if(!W.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Y&&q>=0&&q<=C.height-H&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Vt),L.readPixels(V,q,Y,H,qt.convert(se),qt.convert($t),mt))}finally{let ie=w!==null?ft.get(w).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(C,V,q,Y,H,mt,It,Vt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft)if(V>=0&&V<=C.width-Y&&q>=0&&q<=C.height-H){K.bindFramebuffer(L.FRAMEBUFFER,Ft);let ie=C.textures[Vt],se=ie.format,$t=ie.type;if(!W.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Me),L.bufferData(L.PIXEL_PACK_BUFFER,mt.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Vt),L.readPixels(V,q,Y,H,qt.convert(se),qt.convert($t),0);let Ne=w!==null?ft.get(w).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Ne);let Ye=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Gf(L,Ye,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Me),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,mt),L.deleteBuffer(Me),L.deleteSync(Ye),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,q=0){let Y=Math.pow(2,-q),H=Math.floor(C.image.width*Y),mt=Math.floor(C.image.height*Y),It=V!==null?V.x:0,Vt=V!==null?V.y:0;ct.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,It,Vt,H,mt),K.unbindTexture()};let Lp=L.createFramebuffer(),Dp=L.createFramebuffer();this.copyTextureToTexture=function(C,V,q=null,Y=null,H=0,mt=null){mt===null&&(H!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=H,H=0):mt=0);let It,Vt,Ft,ie,se,$t,Me,Ne,Ye,Ve=C.isCompressedTexture?C.mipmaps[mt]:C.image;if(q!==null)It=q.max.x-q.min.x,Vt=q.max.y-q.min.y,Ft=q.isBox3?q.max.z-q.min.z:1,ie=q.min.x,se=q.min.y,$t=q.isBox3?q.min.z:0;else{let Hn=Math.pow(2,-H);It=Math.floor(Ve.width*Hn),Vt=Math.floor(Ve.height*Hn),C.isDataArrayTexture?Ft=Ve.depth:C.isData3DTexture?Ft=Math.floor(Ve.depth*Hn):Ft=1,ie=0,se=0,$t=0}Y!==null?(Me=Y.x,Ne=Y.y,Ye=Y.z):(Me=0,Ne=0,Ye=0);let Be=qt.convert(V.format),Qt=qt.convert(V.type),We;V.isData3DTexture?(ct.setTexture3D(V,0),We=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ct.setTexture2DArray(V,0),We=L.TEXTURE_2D_ARRAY):(ct.setTexture2D(V,0),We=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let Ae=L.getParameter(L.UNPACK_ROW_LENGTH),Cn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Qs=L.getParameter(L.UNPACK_SKIP_PIXELS),In=L.getParameter(L.UNPACK_SKIP_ROWS),Jr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ve.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ve.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ie),L.pixelStorei(L.UNPACK_SKIP_ROWS,se),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$t);let Xe=C.isDataArrayTexture||C.isData3DTexture,Gn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Hn=ft.get(C),vn=ft.get(V),Tn=ft.get(Hn.__renderTarget),Rc=ft.get(vn.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,Tn.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rc.__webglFramebuffer);for(let _s=0;_s<Ft;_s++)Xe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ft.get(C).__webglTexture,H,$t+_s),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ft.get(V).__webglTexture,mt,Ye+_s)),L.blitFramebuffer(ie,se,It,Vt,Me,Ne,It,Vt,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||ft.has(C)){let Hn=ft.get(C),vn=ft.get(V);K.bindFramebuffer(L.READ_FRAMEBUFFER,Lp),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dp);for(let Tn=0;Tn<Ft;Tn++)Xe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Hn.__webglTexture,H,$t+Tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Hn.__webglTexture,H),Gn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vn.__webglTexture,mt,Ye+Tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vn.__webglTexture,mt),H!==0?L.blitFramebuffer(ie,se,It,Vt,Me,Ne,It,Vt,L.COLOR_BUFFER_BIT,L.NEAREST):Gn?L.copyTexSubImage3D(We,mt,Me,Ne,Ye+Tn,ie,se,It,Vt):L.copyTexSubImage2D(We,mt,Me,Ne,ie,se,It,Vt);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Gn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(We,mt,Me,Ne,Ye,It,Vt,Ft,Be,Qt,Ve.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(We,mt,Me,Ne,Ye,It,Vt,Ft,Be,Ve.data):L.texSubImage3D(We,mt,Me,Ne,Ye,It,Vt,Ft,Be,Qt,Ve):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,mt,Me,Ne,It,Vt,Be,Qt,Ve.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,mt,Me,Ne,Ve.width,Ve.height,Be,Ve.data):L.texSubImage2D(L.TEXTURE_2D,mt,Me,Ne,It,Vt,Be,Qt,Ve);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ae),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Cn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Qs),L.pixelStorei(L.UNPACK_SKIP_ROWS,In),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jr),mt===0&&V.generateMipmaps&&L.generateMipmap(We),K.unbindTexture()},this.initRenderTarget=function(C){ft.get(C).__webglFramebuffer===void 0&&ct.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ct.setTextureCube(C,0):C.isData3DTexture?ct.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ct.setTexture2DArray(C,0):ct.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){R=0,_=0,w=null,K.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};function Sd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ke,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Md(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Md(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Md(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new hn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ae(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new So(n);return r.colorSpace=Sn,r.anisotropy=4,r}function te(i,t,e,n=0,s=0,r=0){let o=new rn(t,e);return o.position.set(n,s,r),i.add(o),o}var Xh=new Map;function Br(i){return i.isMaterial?i:(Xh.has(i)||Xh.set(i,new Hi({color:i,roughness:.63})),Xh.get(i))}var Qg=new An,t3=new Cs(1,20,14);function at(i,t,e,n,s,r,o,a){let l=te(i,Qg,Br(t),e,n,s);return l.scale.set(r,o,a),l}function ee(i,t,e,n,s,r,o,a){let l=te(i,t3,Br(t),e,n,s);return l.scale.set(r,o,a),l}var e3=new Rs(1,1,1,10);function Gt(i,t,e,n,s){let r=new N(...e),o=new N(...n),a=o.clone().sub(r),l=te(i,e3,Br(t),...r.lerp(o,.5).toArray());return l.scale.set(s,a.length(),s),l.quaternion.setFromUnitVectors(new N(0,1,0),a.normalize()),l}function we(i,t,e,n,s,r,o,a,l){let c=ae(768,Math.max(64,Math.round(768*l/a)),(h,u,f)=>{h.fillStyle=n,h.fillRect(0,0,u,f),h.fillStyle=e,h.textAlign="center",h.textBaseline="middle",h.font="italic 900 "+f*.78+"px Arial",h.fillText(t,u/2,f*.54,u*.92)});return te(i,new Pe(a,l),new oe({map:c,transparent:n==="transparent"}),s,r,o)}function Jt(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.material.transparent)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),e.material.map||n.deleteAttribute("uv"),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t)te(i,Sd(n),e)}function Os(i,t){i.position.copy(t.p),i.quaternion.setFromRotationMatrix(new Ie().makeBasis(t.right,t.right.clone().cross(t.dir),t.dir.clone().negate()))}function En(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}var Ho=new N;function Jn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ho.copy(t),Ho[n]=0,Ho.normalize();let c=.5*o/(o+a),h=1-Ho.angleTo(i)/l;return Math.sign(Ho[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Or=class i extends An{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new N,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=Jn(x,c,"z","y",r,n),d[v+1]=1-Jn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-Jn(x,c,"z","y",r,n),d[v+1]=1-Jn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-Jn(x,c,"x","z",r,t),d[v+1]=Jn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Jn(x,c,"x","z",r,t),d[v+1]=1-Jn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Jn(x,c,"x","y",r,t),d[v+1]=1-Jn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=Jn(x,c,"x","y",r,t),d[v+1]=1-Jn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ve=(i,t,e)=>i+(t-i)*e,Kt=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i)),Nt=[-1,1];function he(i,t,e,n=0,s={}){let r=new Co({color:t,roughness:e,metalness:n,side:Ze,...s});return r.name=i,r}var yt=he("Brightwork",15002095,.17,.89),Se=he("Satin aluminium",13883097,.3,.62),St=he("Black ABS",1184793,.48),Ct=he("Rubber",526603,.76),hs=he("Piano black",1053465,.18,.25,{clearcoat:1}),Ke=he("Reflector",13884390,.14,.64,{clearcoat:1}),Yi=he("Running lights",14741247,.21,.3,{emissive:12244731}),Zi=he("Red lens",8979220,.19,.27,{clearcoat:1,emissive:3538945}),zs=he("Tinted safety glass",4546677,.085,.24,{transparent:!0,opacity:.44,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04});function Wo(i,t,e){let n=En(301),s=ae(256,256,(r,o,a)=>{let l=r.createImageData(o,a);for(let c=0;c<o*a;c++){let h=208+n()*47;l.data.set([h,h,h,255],4*c)}r.putImageData(l,0,0)});return s.wrapS=s.wrapT=xi,he(i,t,e,0,{map:s,bumpMap:s,bumpScale:19e-5})}var Oe=Wo("Anthracite leatherette",2631985,.61),Ji=Wo("Soft touch dash",3158326,.76);function le(i,t){let e=new ye;return e.name=t,i.add(e),e}function nt(i,t,e,n,s,r,o,a,l){return te(i,new Or(r,o,a,2,l),t,e,n,s)}function Yt(i,t,e){let n=new ke,s=e[0].length,r=[],o=[];for(let a=0;a<e.length;a++)for(let l=0;l<s;l++){let c=a*s+l;o.push(l/(s-1),a/(e.length-1)),a&&l&&r.push(c-s-1,c-s,c,c,c-1,c-s-1)}return n.setAttribute("position",new pe(e.flat(2),3)),n.setAttribute("uv",new pe(o,2)),n.setIndex(r),n.computeVertexNormals(),te(i,n,t)}function bt(i,t,e,n,s=e.length*2){let r=new oi(e.map(o=>new N(...o)));return te(i,new Ro(r,s,n,6),t)}function Ee(i,t,e,n,s,r,o){return te(i,new li(r,o,8,56),t,e,n,s)}function Zt(i,t,e,n,s,r,o){let a=te(i,new Rs(r,r,o,48),t,e,n,s);return a.rotation.x=Math.PI/2,a}function ui(i,t,e,n,s,r,o){return te(i,new Pe(r,o),new oe({map:t,transparent:!0}),e,n,s)}function $i(i,t,e,n,s,r=0){let o=le(i,"Volkswagen roundel");o.position.set(t,e,n),o.rotation.y=r,Zt(o,hs,0,0,0,s,.13*s),Ee(o,yt,0,0,.09*s,.93*s,.075*s);for(let a of Nt)for(let[l,c,h,u]of[[.45,.79,.045,.08],[.02,-.1,.34,-.8],[.34,-.8,.84,.27]]){let f=nt(o,yt,a*(l+h)*s/2,(c+u)*s/2,.119*s,.13*s,Math.hypot(h-l,u-c)*s,.088*s,.02*s);f.rotation.z=-a*Math.atan2(h-l,u-c)}return o}var fi=he("Textured graphite",4540753,.62,.09),$n=he("Slate blue",3163738,.65),us=he("Walnut",16777215,.32,.07,{clearcoat:.75,map:ae(512,128,i=>{let t=En(66);i.fillStyle="#733d22",i.fillRect(0,0,512,128);for(let e=0;e<500;e++){let n=t()*148-10;i.beginPath(),i.moveTo(0,n),i.bezierCurveTo(143,n-9,328,n+17,512,n-2),i.strokeStyle=e%3?"#32160533":"#f4994d42",i.stroke()}})});function zr(i,t,e,n,s,r,o=!1){let a=o?Math.PI:0;if(t==="atlas")return $i(i,e,n,s,r,a);let l=le(i,"Emblem");if(l.position.set(e,n,s),l.rotation.y=a,l.scale.setScalar(r),t==="crown"){ee(l,yt,0,0,0,1,.441,.132),ee(l,468311,0,0,.049,.919,.373,.11);let c=ae(256,108,h=>{h.font="italic bold 83px Georgia",h.textAlign="center",h.fillStyle="white",h.fillText("Ford",128,83,203)});te(l,new Pe(1.66,.68),new oe({map:c,transparent:!0}),0,0,.17)}else{nt(l,yt,0,0,0,2,1.645,.19,.09),nt(l,Ct,0,0,.084,1.78,1.45,.094,.045);for(let c of Nt)bt(l,yt,[[c*.607,.736,.143],[c*.48,.54,.143],[c*.332,-.016,.143],[c*.443,-.695,.143]],.129);at(l,yt,0,0,.137,.713,.258,.229)}return l}var n3=he("Touring tire",1513242,.83),qh=he("Turned steel",8685195,.39,.69);function bd(i,t,e,n){let{id:s,radius:r,width:o}=n,a=s==="crown",l=s==="atlas",c=le(i,(t<0?"Left":"Right")+(e<0?" front":" rear")),h=l?.123:.106,u=o/2-h-.018,f=l?.241:a?.191:.203;c.position.set(t*u,r,e);let d=le(c,"Rim and tire");d.rotation.y=t*Math.PI/2;let g=[[f,-h],[r*.84,-h],[r*.973,-h*.86],[r,-h*.7]];for(let m of[-.5,-.18,.18,.5])g.push([r,m*h-.004],[r-.007,m*h-.002],[r-.007,m*h+.002],[r,m*h+.004]);g.push([r,h*.7],[r*.98,h*.863],[r*.921,h],[r*.81,h+.005],[f,h],[f,-h]),te(d,new ai(g.map(([m,p])=>new wt(m,p)),64),n3).rotation.x=Math.PI/2;for(let m of[.76,.79,.879])Ee(d,Ct,0,0,h+.004,r*m,.0016);Zt(d,Ct,0,0,0,f,.064),Zt(d,qh,0,0,.041,f*.753,.014);for(let m of[.53,.64,.72])Ee(d,St,0,0,.049,f*m,.0011);Ee(d,Se,0,0,h-.012,f-.01,.014),Ee(d,yt,0,0,h+.001,f,.004);let x=a?30:l?5:s==="odyssey"?7:5;Zt(d,a?yt:Se,0,0,h-.019,a?.106:.072,.029);for(let m=0;m<x;m++){let p=m*Math.PI*2/x,v=(S,b,E)=>[S*Math.sin(p)+b*Math.cos(p),S*Math.cos(p)-b*Math.sin(p),E];if(a)for(let S of Nt)bt(d,yt,[v(.065,0,h),v(.129,S*.024,h-.021),v(.179,S*.039,h-.006)],.003,4);else{for(let E of l?Nt:[0])Yt(d,Se,[[.058,.021],[.102,.03],[f*.84,.023],[f-.009,.028]].map(([R,_])=>{let w=E*(R-.043)*.247,y=h+.014*Math.sin(Math.PI*R/f);return[v(R,w-_,y-.036),v(R,w-_,y-.005),v(R,w-_*.75,y),v(R,w+_*.75,y),v(R,w+_,y-.005),v(R,w+_,y-.036)]}));let[S,b]=v(.052,0,0);Zt(d,Ct,S,b,h,.01,.006),Zt(d,qh,S,b,h+.005,.006,.005)}}return a&&Ee(d,yt,0,0,h+.002,.097,.008),Jt(d),Jt(zr(d,s,0,0,h+.007,a?.061:.032)),nt(i,qh,t*(u+.056),r,e+.127,.035,.117,.055,.012),c}var Td=he("Amber reflector",16746260,.23,.17,{clearcoat:1});function i3(i,t,e,n){nt(i,Ct,0,e,n,.352,.185,.021,.01),nt(i,yt,0,e,n+.011,.326,.166,.011,.005);let s=ae(512,256,(r,o,a)=>{r.fillStyle="#f6f6ed",r.fillRect(0,0,o,a),r.textAlign="center",r.fillStyle="#a62d27",r.font="bold 38px Arial",r.fillText("WISCONSIN",256,49),r.fillStyle="#1e2736",r.font="bold 111px Arial",r.fillText("WI \u2022 "+t.year,256,174,472),r.font="bold 25px Arial",r.fillText("America\u2019s Dairyland",256,222)});te(i,new Pe(.315,.156),new oe({map:s}),0,e,n+.018)}function wd(i,t,e,n,{edge:s,span:r,bow:o,belt:a,pillar:l,base:c}){let{id:h,length:u}=t,f=h==="atlas",d=h==="odyssey",g=h==="element",x=h==="crown",m=u/2-.065,p=r(s);for(let v of Nt){let S=v>0,b=v*s,E=a(b),R=P=>(m-s)*Math.sqrt(Math.max(0,1-Math.abs(P)**(x?9:d?3.6:5))),_=(P,U,O=0)=>{let F=.059*Math.max(0,Math.min(1,(U-E+.091)/.091))**2+.02*Math.max(0,1-(U-c)/.106);return[P*(p-F+O*.36),U,b+v*(R(P)+O)]},w=(P,U,O,F,B,z)=>Yt(i,P,Kt(40,Z=>{let $=ve(U,O,Z);return[_($,F,z),_($,B,z)]})),y=Kt(60,P=>Math.sin((P-.5)*Math.PI)),M=(P,U)=>[P*(p-.059),E+o(P)-.019*U*U,b+v*U*R(P)];Yt(i,e,y.map(P=>[c,c+.09,c+.18,E-.129,E-.086,E-.035,E].map(U=>_(P,U)))),Yt(i,e,y.map(P=>Kt(8,U=>M(P,U)))),Yt(i,e,y.map(P=>[M(P,1),_(P,E)])),w(Ct,-.994,.994,c-.012,c+.051,.007);let A=x?.38:c+.134,D=x?yt:g?fi:e;Yt(i,D,y.map(P=>[[A-.109,.005],[A-.091,.037],[A-.075,.046],[A+.072,.046],[A+.104,.026],[A+.12,.001]].map(([U,O])=>_(P,U,O)))),(x||g)&&w(St,-.999,.999,A-.031,A+.031,.051),f&&(w(St,-.986,.986,c+.028,A+.068,.049),w(Se,-.691,.691,c+.035,c+.106,.054));for(let P of Nt){let U=Kt(20,O=>ve(s,t.base/2+t.radius+.045,O));Yt(i,D,U.map((O,F)=>[[A-.109,.005],[A-.091,.037],[A-.075,.046],[A+.072,.046],[A+.104,.026],[A+.12,.001]].map(([B,z])=>{let Z=Math.min(1,F/5);return[P*(r(O)+z*.36-.02*Math.max(0,1-(B-c)/.106)),B,v*(O+z*(1-Z))]}))),(x||g)&&Yt(i,St,U.map((O,F)=>[A-.031,A+.031].map(B=>[P*(r(O)+.019),B,v*(O+.051*Math.max(0,1-F/5))]))),f&&Yt(i,St,U.map((O,F)=>[c+.028,A+.068].map(B=>[P*(r(O)+.019),B,v*(O+.049*Math.max(0,1-F/5))])))}if(S){let P=f?.986:d?.936:x?.748:.835;for(let O of Nt){if(g){let F=B=>{let[z,Z,$]=l(O,!0,B);return[z,Z,$+.027]};for(let[B,z,Z]of[[-.14,.95,Ct],[-.127,.275,n],[.28,.433,Ke],[.44,.94,n]])bt(i,Z,Kt(12,$=>{let[gt,ut,Ut]=F(ve(B,z,$));return[gt,ut,Ut+(Z===Ct?0:.025)]}),Z===Ct?.083:.073)}else{let F=x?.431:d?.37:.333,B=(z,Z,$,gt,ut,Ut)=>Yt(i,z,Kt(36,Ot=>{let Ht=ve(Z,$,Ot),j=d?.083*Ht:f?.021*Ht:0;return[gt,ut].map(st=>_(O*ve(F,1,Ht),P+j+st*(d?.235:.19),Ut))}));if(B(x?yt:Ct,0,1,-.57,.557,.015),B(Zi,.014,.984,-.5,.5,.021),B(n,.026,.968,-.402,.421,.025),x){for(let z=1;z<=6;z++)B(yt,z/7-.009,z/7+.009,-.493,.497,.029);B(Ke,.02,.137,-.412,.416,.031)}else{B(Ke,.041,.565,d?.025:-.253,d?.383:-.086,.03),B(Ct,.501,.511,-.51,.512,.034);for(let z of[0,1,2])B(Zi,.592,.959,-.33+.23*z,-.271+.23*z,.031)}}x||w(Zi,O*.689,O*.884,A+.084,A+.119,.046),f&&nt(i,yt,O*.706,A,m-.018,.233,.081,.138,.035),f&&nt(i,Ct,O*.706,A,m+.039,.202,.063,.041,.02),O<0&&!f&&(Zt(i,yt,O*.597,c,m-.048,.042,.162),Zt(i,Ct,O*.597,c,m+.035,.035,.005))}x||w(g?fi:yt,-.748,.748,P-.101,P-.063,.034),g&&w(Ct,-.946,.946,.675,.689,.023),zr(i,h,0,P+.019,m+.031,f?.077:x?.052:.058),we(i,f?"A T L A S":d?"ODYSSEY":x?"LTD CROWN VICTORIA":"ELEMENT","#f2f2f2","transparent",-.485,P-.166,m+.034,x?.362:.219,.032),i3(i,t,P-.228,m+.048)}else{let P=f?.6:d?.418:x?.441:.498,U=f?.851:d?.651:x?.628:.724,O=f?.269:d?.151:x?.263:.203;if(w(Ct,-P,P,U-O/2,U+O/2,.011),x){for(let F=-15;F<=15;F++)w(yt,F*.027-.005,F*.027+.005,U-.127,U+.127,.022);for(let F of Nt)w(yt,-P,P,U+F*.131-.01,U+F*.131+.01,.029),w(yt,F*P-.014,F*P+.014,U-.14,U+.14,.03);bt(i,yt,[[0,E,-m+.093],[0,E+.106,-m+.093]],.009),Ee(i,yt,0,E+.107,-m+.093,.027,.004)}else{for(let B=-4;B<=4;B++)w(St,-P,P,U+B*O/10-.005,U+B*O/10+.005,.017);let F=f?[-.116,-.009,.107]:d?[.054]:[-.088,.092];for(let B of F)w(g?fi:yt,-P,P,U+B-.017,U+B+.017,.027);w(Ct,-.798,.798,A-.049,A+.071,.056);for(let B=-1;B<=1;B++)w(St,-.593,.593,A+B*.033,A+B*.033+.008,.06);for(let B of Nt){w(g?fi:e,B*.538,B*.622,A-.053,A+.076,.061);let z=le(i,"Lower lamp");z.position.set(..._(B*.714,A+.013,.064)),z.rotation.y=Math.PI-B*.254,f?nt(z,Ke,0,0,0,.141,.043,.018,.009):(Zt(z,Ke,0,0,0,.042,.015),Ee(z,yt,0,0,.009,.045,.006))}}zr(i,h,0,U,-m-.039,f?.103:x?.058:.074,!0);for(let F of Nt){let B=f?.981:d?.746:x?.739:.848,z=f?.769:d?.574:x?.548:.615,Z=(gt,ut,Ut)=>_(F*ve(P,1,gt),ve(z,B,ut)+(d?.067:f?.028:0)*gt,Ut),$=(gt,ut,Ut,Ot,Ht,j)=>Yt(i,gt,Kt(36,st=>[Ot,Ht].map(At=>Z(ve(ut,Ut,st),At,j))));$(Ct,0,1,-.047,1.037,.014),$(Ke,.012,.995,0,1,.019),$(St,.043,.87,.106,.897,.022);for(let gt of[.243,.638]){let ut=le(i,"Headlamp");if(ut.position.set(...Z(gt,.507,.029)),ut.rotation.y=Math.PI-F*(x?.049:gt<.5?.084:.311),x||f){let Ut=(1-P)*p*.359;if(nt(ut,yt,0,0,0,Ut,.145,.028,.013),nt(ut,x?Ke:St,0,0,.013,Ut-.017,.127,.014,.007),x)for(let Ot=-6;Ot<=6;Ot++)at(ut,Ot%2?Se:Ke,Ot*Ut/15,0,.022,.005,.114,.004);else{Zt(ut,Ke,0,0,.024,.052,.016),Zt(ut,St,0,0,.032,.038,.008),Zt(ut,Yi,0,0,.039,.022,.007);for(let Ot of Nt)at(ut,Yi,Ot*(Ut-.026)/2,-.017,.036,.008,.096,.006);at(ut,Yi,0,-.063,.036,Ut-.018,.008,.006)}}else{let Ut=g?.082:.067;Zt(ut,Ke,0,0,0,Ut,.018),Ee(ut,yt,0,0,.013,Ut,.006),Zt(ut,Se,0,0,.013,Ut*.69,.009),Zt(ut,Yi,0,0,.021,Ut*.43,.008)}}$(Td,.858,.996,.073,.897,.032),$(f?Yi:yt,.016,.87,.021,.095,.033),g&&$(Td,.034,.86,.793,.944,.034)}}}}var s3=new oe({color:16449535}),r3=new oe({color:16724e3}),Yh=i=>Math.PI*(.737+1.526*i);function o3(i){return ae(768,768,(t,e,n)=>{t.translate(e/2,n/2);let s=t.createRadialGradient(0,0,10,0,0,380);s.addColorStop(0,"#2d3137"),s.addColorStop(.7,"#171b21"),s.addColorStop(1,"#030609"),t.fillStyle=s,t.fillRect(-384,-384,e,n),t.textAlign="center",t.textBaseline="middle";for(let r=0;r<=40;r++){let o=Yh(r/40),a=r%5===0;t.fillStyle=i&&r>=32?"#ff3724":"#fcfcff",t.save(),t.rotate(o),t.fillRect(a?300:332,-5,a?56:23,a?13:7),t.restore(),a&&(t.font="bold 60px Arial",t.fillText(r/5*(i?1:20),244*Math.cos(o),244*Math.sin(o)))}t.fillStyle="#e1e4ea",t.font="bold 31px Arial",t.fillText(i?"1/min x1000":"mph",0,-113),t.translate(0,209),t.fillStyle="#111418",t.beginPath(),t.arc(0,0,132,0,Math.PI*2),t.fill(),t.lineWidth=5,t.strokeStyle="#777f89",t.stroke();for(let r=0;r<=8;r++)t.save(),t.rotate(Math.PI*(1+r/8)),t.fillStyle=r===0&&!i?"#f32212":"#eee",t.fillRect(88,-3,25,6),t.restore();t.font="bold 27px Arial",t.fillText(i?"\xB0F":"FUEL",0,55),t.rotate(i?-1.57:-.72),t.fillStyle="#ff2812",t.fillRect(-9,-5,111,10)})}function oc(i,t="PASSAT"){let e=le(i,"Instruments");e.position.set(0,-.271,-.755),nt(e,St,0,0,-.023,.409,.204,.041,.02);let n=Nt.map(o=>{let a=o*.112;Zt(e,Ct,a,0,0,.081,.021),Ee(e,yt,a,0,.014,.077,.003),te(e,new Gi(.074,64),new oe({map:o3(o<0)}),a,0,.013);let l=le(e,"Needle");l.position.set(a,0,.016);let c=at(l,r3,.029,0,0,.078,.003,.002);return c.name=o<0?"Tachometer":"Speedometer",Zt(e,Se,a,0,.018,.013,.005),Zt(e,Ct,a,0,.022,.01,.004),l}),s=ae(320,448,()=>{});ui(e,s,0,0,.014,.074,.104),Jt(e);let r="";return(o,a,l)=>{if(n[0].rotation.z=-Yh((.8+5.7*l)/8),n[1].rotation.z=-Yh(Math.min(1,a/160)),r===o+" "+a)return;r=o+" "+a;let c=s.image.getContext("2d");c.fillStyle="#0c1016",c.fillRect(0,0,320,448),c.textAlign="center",c.fillStyle="#f3f6ff",c.font="bold 46px Arial",c.fillText("D"+o,160,57);for(let h of[80,353])c.fillRect(13,h,294,4);c.font="bold 116px Arial",c.fillText(a,160,233),c.font="bold 43px Arial",c.fillText("mph",160,303),c.font="34px Arial",c.fillText(t,160,412),s.needsUpdate=!0}}function ac(i){let t=le(i,"Steering column");t.position.set(0,-.306,-.568),t.rotation.x=-.235;let e=le(t,"Steering wheel");Zt(t,St,0,-.022,-.097,.038,.133),Ee(e,Oe,0,0,0,.18,.019),Ee(e,St,0,0,.01,.165,.0015);for(let s of Nt){ee(e,Oe,s*.163,.044,.002,.021,.037,.02);let r=nt(e,Oe,s*.12,.005,0,.109,.065,.045,.021);r.rotation.z=s*.139;let o=nt(e,hs,s*.122,.007,.021,.068,.047,.011,.005);o.rotation.z=s*.139;let a=ae(320,224,l=>{l.fillStyle="#151619",l.fillRect(0,0,320,224),l.textAlign="center",l.font="bold 51px Arial",l.fillStyle="#f6f6fa",l.fillText(s<0?"+":"\u25B2",160,55),l.fillText(s<0?"\u2212":"\u25BC",160,209),l.fillText(s<0?"\u25C0  \u266A  \u25B6":"\u25C0 OK \u25B6",160,131),l.strokeStyle="#696971",l.lineWidth=4,l.strokeRect(98,72,124,76)});ui(e,a,s*.122,.007,.027,.06,.042).rotation.z=s*.139,bt(e,yt,[[s*.165,-.01,.019],[s*.092,-.028,.024],[s*.061,-.072,.022],[s*.027,-.162,.016]],.0045),bt(e,Oe,[[s*.055,-.049,0],[s*.037,-.098,0],[s*.016,-.17,0]],.021),bt(e,Se,[[s*.057,-.059,.019],[s*.037,-.104,.02],[s*.014,-.159,.02]],.007),bt(t,St,[[s*.064,.009,-.094],[s*.154,.028,-.09],[s*.209,.046,-.072]],.009),nt(t,St,s*.193,.044,-.077,.062,.022,.027,.01).rotation.z=s*.23;for(let l=0;l<4;l++)at(t,s3,s*(.185+l*.006),.044,-.062,.003,.004,.001)}nt(e,Oe,0,-.007,.009,.18,.127,.05,.025),$i(e,0,.001,.036,.035);let n=ae(256,48,s=>{s.fillStyle="#797a7e",s.font="bold 36px Arial",s.textAlign="center",s.fillText("AIRBAG",128,38)});return ui(e,n,0,-.048,.035,.047,.008),Jt(e),Jt(t),e}function a3(i,t){let e=le(i,"Seating and door cards");at(e,Ct,0,.251,.07,1.62,.067,3.24),nt(e,Oe,0,.483,.986,1.473,.182,.483,.088),nt(e,Oe,0,.728,1.246,1.457,.601,.207,.082).rotation.x=.22,nt(e,St,0,.933,1.468,1.445,.078,.498,.037),nt(e,t,0,.999,1.578,.336,.035,.039,.014),nt(e,Oe,0,.541,.031,.23,.158,.494,.069),nt(e,St,0,.427,-.343,.249,.192,.63,.046),nt(e,Se,0,.524,-.386,.183,.013,.264,.006),nt(e,hs,0,.533,-.386,.157,.013,.232,.006),Gt(e,yt,[0,.54,-.427],[0,.647,-.441],.019),nt(e,Oe,0,.66,-.441,.071,.067,.092,.027),nt(e,yt,0,.686,-.441,.059,.013,.063,.006);for(let n of Nt){let s=n*.377;nt(e,Oe,s,.448,-.068,.512,.157,.514,.067),nt(e,Oe,s,.773,.214,.472,.659,.163,.079).rotation.x=.19;for(let r of Nt)ee(e,Oe,s+r*.203,.772,.156,.064,.321,.102).rotation.x=.19,Gt(e,yt,[s+r*.074,1.03,.271],[s+r*.074,1.181,.286],.008),bt(e,St,[[s+r*.154,.561,.08],[s+r*.16,.75,.103],[s+r*.123,1.044,.185]],.004);nt(e,Oe,s,1.168,.285,.277,.196,.17,.067).rotation.x=-.109,nt(e,Oe,n*.481,1.058,1.288,.251,.181,.143,.061),nt(e,Ji,n*.818,.612,.113,.125,.565,2.45,.058),nt(e,Oe,n*.78,.633,-.026,.139,.114,1.72,.042);for(let r of[-.469,.683])nt(e,Se,n*.753,.787,r,.018,.044,.931,.008),nt(e,St,n*.745,.746,r-.21,.038,.093,.214,.018),nt(e,yt,n*.719,.76,r-.21,.031,.024,.16,.011);bt(e,St,[[n*.819,.782,.154],[n*.779,1.031,.127],[n*.69,1.387,.081]],.051)}Jt(e)}function kr(i,t,e,n,s){nt(i,yt,t,e,n,s,.083,.034,.014),nt(i,Ct,t,e,n+.006,s-.007,.076,.031,.013);for(let r=-3;r<=3;r++)at(i,St,t,e+r*.009,n+.022,s-.021,.004,.012),at(i,4211012,t,e+r*.009+.002,n+.028,s-.022,.001,.001);for(let r of Nt)at(i,Ct,t+r*.031,e,n+.023,.004,.063,.006);nt(i,Se,t,e,n+.03,.029,.006,.006,.003)}function l3(i){let t=le(i,"Centre stack");t.position.set(.37,-.318,-.645),nt(t,hs,0,-.118,0,.328,.385,.068,.028);for(let s of Nt)kr(t,s*.098,.015,.042,.135),bt(t,yt,[[s*.167,.052,.03],[s*.157,-.139,.034],[s*.141,-.307,.031]],.003);let e=ae(256,256,s=>{s.translate(128,128),s.fillStyle="#07090a",s.fillRect(-128,-128,256,256),s.fillStyle="#fff";for(let r=0;r<12;r++)s.fillRect(-4,-113,8,21),s.rotate(Math.PI/6);s.rotate(-1.03),s.fillRect(-5,-66,10,68),s.rotate(2.1),s.fillRect(-4,-96,8,98)});Ee(t,yt,0,.014,.067,.026,.003),te(t,new Gi(.024,48),new oe({map:e}),0,.014,.067);let n=ae(640,360,(s,r,o)=>{s.fillStyle="#0f131a",s.fillRect(0,0,r,o),s.fillStyle="#9f1b19",s.fillRect(0,0,r,55),s.fillStyle="#fff",s.font="bold 32px Arial",s.fillText("FM",21,41),s.font="bold 61px Arial",s.textAlign="center",s.fillText("98.5 MHz",320,179),s.font="27px Arial",s.fillText("Band      Stations      Seek      Setup",320,334)});ui(t,n,0,-.122,.037,.193,.109);for(let s of Nt){Zt(t,yt,s*.123,-.161,.042,.021,.018),Zt(t,St,s*.123,-.161,.047,.019,.018);for(let r=0;r<3;r++)nt(t,St,s*.123,-.064-r*.026,.037,.044,.023,.006,.003)}for(let s of[-.09,0,.09])Zt(t,Se,s,-.247,.041,.037,.02),Zt(t,Ct,s,-.247,.05,.033,.025),at(t,16316671,s,-.221,.063,.003,.011,.003);Jt(t)}function Ad(i,t,e,n){a3(i,n);let s=le(i,"Cockpit"),r=new N(...Pi(t));s.position.copy(r);let o=-r.x;if(!e){nt(s,St,o,-.438,-.889,1.547,.266,.526,.092),Ee(s,Oe,0,-.297,-.568,.18,.019),Jt(s);return}let a=he("Headliner",7236968,.86),l=Kt(32,u=>{let f=1.64*u-.82,d=.116*Math.exp(-(((f-o)/.238)**4));return[[f+o,-.308,-1.235],[f+o,-.284,-1.036],[f+o,-.31+d*.52,-.897],[f+o,-.319+d,-.796],[f+o,-.336+d,-.723],[f+o,-.371+d,-.689],[f+o,-.469,-.666],[f+o,-.737,-.723]]});for(let u of l)if(Math.abs(u[0][0])<.237)for(let f of u)f[2]=Math.min(f[2],-.796);Yt(s,Ji,l),nt(s,Ji,0,-.301,-.819,.473,.237,.133,.065),nt(s,Ct,0,-.293,-.779,.427,.208,.046,.022);for(let u of Nt){let f=[o+u*.829,-.337,-1.227],d=[o+u*.673,.139,-.329];bt(s,St,[f,[o+u*.77,-.042,-.789],d],.037),bt(s,St,[[f[0],-.282,-1.19],[o+u*.747,-.033,-.765],d],.029),bt(s,St,[[o+u*.812,-.331,-1.206],[o+u*.813,-.307,-.329],[o+u*.812,-.283,.106]],.043)}nt(s,a,o,.134,.218,1.321,.039,1.065,.018),bt(s,St,[[o-.68,.137,-.326],[o,.169,-.351],[o+.68,.137,-.326]],.026);for(let u of Nt){let f=o+u*.367;bt(s,Ct,[[f-.262,-.289,-1.071],[f,-.28,-1.075],[f+.278,-.286,-1.08]],.007)}nt(s,St,o,-.566,-.692,1.573,.349,.148,.061),nt(s,Se,o+.427,-.346,-.657,.491,.069,.054,.013),nt(s,Se,-.316,-.346,-.65,.213,.071,.053,.012),kr(s,-.301,-.337,-.61,.166),kr(s,1.017,-.337,-.61,.153),Zt(s,yt,-.299,-.453,-.604,.043,.024),Zt(s,St,-.299,-.453,-.585,.039,.022),nt(s,Se,-.299,-.453,-.567,.015,.055,.016,.005).rotation.z=.47,l3(s);let c=oc(s),h=ac(s);return Zh(i,s,r,c,h)}function Zh(i,t,e,n,s,r=-.335,o=.166){let a=-e.x,l=le(t,"Rear view mirror");l.position.set(a,.108,Math.min(-.574,r-.043)),l.rotation.y=-.265,nt(l,St,0,0,0,.264,.081,.03,.014),bt(l,St,[[0,.019,-.016],[0,.051,-.033],[0,.059,.064],[0,(o-.122)/.865,(r-l.position.z)/.865]],.009),l.scale.setScalar(.865);let c=he("Mirror glass",8753301,.1,.85),h=nt(l,c,0,0,.014,.246,.066,.005,.002);Jt(t);let u=le(i,"Driver view"),f=ae(16,256,(x,m,p)=>{let v=x.createLinearGradient(0,0,0,p);v.addColorStop(0,"#122838aa"),v.addColorStop(.22,"#34506510"),v.addColorStop(1,"#50607900"),x.fillStyle=v,x.fillRect(0,0,m,p)}),d=ui(u,f,a,.011,-.549,1.46,.291);d.material.depthWrite=!1,u.visible=!1;let g=l.position.x;return n(1,0,0),{group:u,eye:e,screen:h,update(x,m,p,v,S){l.position.x=Math.min(g,Math.max(0,.434*S-.129)),l.rotation.y=-l.position.x*.62,s.rotation.z=-v*1.05,n(x,m,p)}}}var Kh=new oe({color:16733994}),Jh=i=>Math.PI*(.754+1.492*i);function $h(i,t,e,n,s){let r=s==="speed",o=s==="fuel",a=o?4:r?n?120:140:8,l=r?20:1,c=ae(512,512,(u,f,d)=>{u.translate(f/2,d/2);let g=u.createRadialGradient(0,0,12,0,0,251);g.addColorStop(0,n?"#ebece7":"#182339"),g.addColorStop(.88,n?"#bbbdb2":"#0b101d"),g.addColorStop(1,n?"#686864":"#3c6db3"),u.fillStyle=g,u.fillRect(-256,-256,512,512),u.textAlign="center",u.textBaseline="middle";let x=n?"#1a1c1e":"#f0f7ff";for(let m=0;m<=a/l*5;m++){let p=m*l/(5*a),v=Jh(p),S=m%5===0;if(u.fillStyle=s==="tach"&&p>.79?"#e73816":x,u.save(),u.rotate(v),u.fillRect(S?196:214,-3,S?36:16,S?7:4),u.restore(),S){u.font="bold "+(r?39:45)+"px Arial";let b=o?["E","","\xBD","","F"][m/5]:m*l/5;u.fillText(b,153*Math.cos(v),153*Math.sin(v))}}u.font="bold 25px Arial",u.fillStyle=x,u.fillText(r?"MPH":o?"FUEL":"\xD71000",0,-66),r&&(u.fillStyle="#0e1a1f",u.fillRect(-96,91,192,52),u.fillStyle=n?"#ffc850":"#c4eaff",u.font="bold 32px monospace",u.fillText("P R N D",0,118))});Zt(i,Ct,t,0,0,e+.007,.02),Ee(i,n?Se:yt,t,0,.011,e+.002,.0036),te(i,new Gi(e,64),new oe({map:c}),t,0,.012);let h=le(i,r?"Speedometer":o?"Fuel":"Tachometer");return h.position.set(t,0,.016),at(h,Kh,e*.373,0,0,e*.953,.0032,.002),Zt(i,Ct,t,0,.02,.01,.006),h.rotation.z=-Jh(.78),u=>h.rotation.z=-Jh(Math.min(1,u/a))}function c3(i){let t=le(i,"Horizontal speedometer");t.position.set(0,-.28,-.74),nt(t,us,0,0,-.026,.51,.178,.052,.012),nt(t,yt,0,0,.001,.456,.142,.008,.004);let e=ae(1100,320,(s,r,o)=>{s.fillStyle="#10151a",s.fillRect(0,0,r,o),s.textAlign="center",s.fillStyle="#e9e7d0",s.font="bold 42px Arial";for(let a=0;a<=85;a++){let l=80+a*11;s.fillRect(l-1,105,a%5?2:4,a%5?12:27),a%10===0&&s.fillText(a,l,84)}s.fillStyle="#c4b16d",s.fillRect(66,139,964,4),s.font="27px Arial";for(let a=0;a<=130;a+=10)s.fillText(a,80+11*a/1.609,174);s.fillText("km/h",1015,174),s.font="bold 28px Arial",s.fillStyle="#e9e7d0",s.fillText("MPH",550,37),s.fillText("E   \u25B0\u25B0\u25B0\u25B0   F",196,255),s.fillText("P   R   N   D   2   1",546,255),s.fillText("C   \u25B0\u25B0   H",904,255)});ui(t,e,0,0,.007,.361,.132);let n=at(t,Kh,0,.02,.011,.004,.054,.003);return n.name="Speedometer",at(t,Kh,.009,-.045,.011,.014,.003,.002),(s,r)=>{n.position.x=(80+11*Math.min(85,r)-550)*.361/1100}}function Ed(i,t){if(t==="atlas")return{update:oc(i,"ATLAS"),wheel:ac(i)};let e=t==="crown",n=t==="element",s;if(e)s=c3(i);else{let l=le(i,"Instruments");l.position.set(0,-.269,-.756);let c=$h(l,0,.082,n,"speed"),h=$h(l,-.145,.054,n,"tach");$h(l,.145,.054,n,"fuel"),Jt(l),s=(u,f,d)=>{c(f),h(.72+5.71*d)}}let r=le(i,"Column"),o=le(r,"Steering wheel");r.position.set(0,-.308,-.563),r.rotation.x=-.21;let a=e?$n:Oe;Ee(o,a,0,0,0,e?.19:.181,e?.014:.019),Ee(o,Ct,0,0,.009,e?.182:.165,.0015),Zt(r,St,0,-.023,-.083,.046,.114);for(let l of Nt)if(Gt(r,St,[0,0,-.091],[l*.197,.023,-.087],.01),nt(r,St,l*.189,.023,-.087,.059,.025,.026,.011),e)nt(o,$n,l*.119,0,0,.149,.061,.033,.012),at(o,us,l*.134,0,.019,.107,.028,.004);else{nt(o,Oe,l*.128,0,0,.113,.066,.041,.019).rotation.z=l*.12,nt(o,n?$n:Se,l*.126,.004,.021,.069,.045,.013,.006);for(let c=-1;c<=1;c++)nt(o,St,l*(.121+c*.016),.006,.028,.013,.019,.006,.002);bt(o,Oe,[[l*.045,-.018,0],[l*(n?.041:.069),-.103,.002],[l*(n?.024:.093),n?-.173:-.149,0]],.022),bt(o,Se,[[l*.052,-.041,.02],[l*(n?.038:.073),-.101,.021],[l*(n?.023:.088),n?-.154:-.139,.018]],.005)}return e&&(bt(r,yt,[[.041,0,-.137],[.144,.016,-.109],[.237,.052,-.097]],.007),nt(r,$n,.237,.052,-.097,.062,.028,.033,.013).rotation.z=.48),nt(o,a,0,-.008,.012,e?.207:.169,e?.086:.132,.056,.027),e&&nt(o,us,0,-.006,.04,.171,.055,.009,.004),zr(o,t,0,0,.047,e?.04:.026),Jt(r),Jt(o),{wheel:o,update:s}}var h3=Wo("Gray upholstery",7501435,.81),u3=Wo("Blue velour",3360609,.85);function f3(i,t,e,n){let{id:s,width:r}=t,o=s==="crown",a=s==="odyssey",l=s==="element",c=le(i,"Upholstery"),h=o?u3:l||a?h3:Oe,u=r/2-.107,f=n.y-1.23,d=o?[.206,1.136]:l?[.186,1.111]:a?[.011,.927,1.826]:[.191,1.097,1.91];at(c,Ct,0,.274,.274,u*2,.072,3.44);for(let[g,x]of d.entries()){let m=f+.466+(g?.026:0),p=o||g===2||g===1&&s==="atlas";p&&(nt(c,h,0,m,x-.252,1.471,.183,.51,.081),nt(c,h,0,m+.291,x,1.471,.624,.197,.073).rotation.x=.148);for(let v of Nt){let S=v*(g===2?.447:-n.x);if(!p){nt(c,h,S,m,x-.246,.507,.166,.511,.073),nt(c,h,S,m+.301,x,.487,.671,.179,.076).rotation.x=.167;for(let b of Nt)ee(c,l?$n:h,S+b*.21,m+.314,x-.067,.059,.314,.101).rotation.x=.164,bt(c,St,[[S+b*.161,m+.056,x-.118],[S+b*.141,m+.471,x-.067],[S+b*.114,m+.578,x-.021]],.003);nt(c,Ct,S,m-.122,x-.152,.338,.166,.36,.042)}if(!(o&&g)){for(let b of Nt)Gt(c,yt,[S+b*.069,m+.574,x+.052],[S+b*.069,m+.696,x+.052],.008);nt(c,h,S,m+.703,x+.054,.277,.179,.154,.055)}}}for(let g of Nt){nt(c,o?$n:Ji,g*u,e.cowl-.322,.125,.096,.632,2.48,.046),nt(c,h,g*(u-.036),e.cowl-.289,.108,.147,.098,1.914,.041);for(let x of[-.5,.715])nt(c,o?us:Se,g*(u-.053),e.cowl-.099,x,.026,.054,.954,.01),nt(c,Ct,g*(u-.069),e.cowl-.151,x-.146,.027,.068,.221,.012),nt(c,yt,g*(u-.089),e.cowl-.146,x-.146,.021,.024,.149,.01)}!o&&!l&&(nt(c,Oe,0,.484+f,.053,.243,.233,.52,.054),nt(c,St,0,.481+f,-.421,.254,.193,.524,.039),a||(nt(c,Se,0,.586+f,-.389,.173,.022,.206,.011),Gt(c,yt,[0,.592+f,-.377],[0,.699+f,-.391],.018),nt(c,Oe,0,.711+f,-.391,.072,.071,.092,.035))),Jt(c)}function Rd(i,t,e,n){Zt(i,Se,t,e,n,.063,.026),Zt(i,Ct,t,e,n+.013,.056,.014),Ee(i,yt,t,e,n+.022,.054,.003);for(let s=-3;s<=3;s++)at(i,Ji,t,e+s*.013,n+.023,.101-s*s*.004,.005,.01);nt(i,Se,t,e,n+.029,.029,.008,.006,.003)}function d3(i,t,e){let n=le(i,"Radio and climate controls"),s=t==="atlas",r=t==="odyssey",o=t==="crown",a=t==="element";if(n.position.set(e,-.322,-.64),nt(n,o?us:s?hs:a?$n:Se,0,-.092,0,o?.396:.362,.369,.076,o?.009:.03),a)for(let u of Nt)Rd(n,u*.145,.005,.046);else if(s)for(let u of Nt){nt(n,yt,u*.165,-.065,.049,.061,.158,.021,.009),at(n,Ct,u*.165,-.065,.062,.053,.151,.012);for(let f=-5;f<=5;f++)at(n,Ji,u*.165,-.065+f*.012,.071,.046,.004,.006)}else for(let u of Nt)kr(n,u*.087,.009,.042,.154);let c=ae(600,288,(u,f,d)=>{u.fillStyle=s?"#101c30":o?"#0c1616":"#18212b",u.fillRect(0,0,f,d),u.textAlign="center",u.font="bold 88px monospace",u.fillStyle=o?"#74db9a":a?"#ff9844":r?"#95d3ec":"#ecf5ff",u.fillText(o?"FM  98.5":"98.5 MHz",300,143),u.font="bold 32px Arial",u.fillText(s?"Radio        Media        Setup":o?"AM     FM     TAPE":"FM1    1    2    3    4    5    6",300,244)}),h=s?-.06:a?.006:-.094;nt(n,Ct,0,h,.049,a?.163:.253,s?.149:.096,.026,.009),ui(n,c,0,h,.064,a?.137:.199,s?.121:.077);for(let u of Nt)Zt(n,yt,u*(a?.065:.114),h-.039,.071,.016,.016),Zt(n,St,u*(a?.065:.114),h-.039,.081,.014,.017);for(let u of[-.083,0,.083]){let f=a?-.116:-.199;Zt(n,yt,u,f,.045,.032,.021),Zt(n,St,u,f,.057,.029,.022),at(n,14870255,u,f+.021,.07,.004,.011,.003)}if(r||a){let u=r?-.134:0,f=r?-.132:-.213;Gt(n,yt,[u,f,.023],[u,f+.054,.132],.012),nt(n,Oe,u,f+.051,.149,.049,.078,.061,.022)}Jt(n)}function Cd(i,t,e){let{id:n,width:s,height:r}=t,o=n==="crown",a=n==="element",l=new N(...Pi(t)),c=-l.x,h=s/2,u=e.a-l.z,f=l.z-e.front,d=r-l.y-(o?.054:.093),g=le(i,"Cockpit");g.position.copy(l),f3(i,t,e,l);let x=o?$n:Ji,m=o?us:a?$n:Se;Yt(g,x,Kt(44,b=>{let E=h*(b*2-1)+c,R=.112*Math.exp(-((E/.241)**6));return[[E,e.cowl-l.y+.032,-f-.019],[E,-.286,-f*.86],[E,-.277+R*.62,-.921],[E,-.329+R,-.802],[E,-.376,-.788],[E,-.434,-.671]]})),nt(g,x,c,-.549,-.696,s-.151,.324,.173,.05);let p=o?.243:.209;for(let b of Nt){let E=c+b*(h-.085),R=b*p;nt(g,m,(R+E)/2,-.346,-.67,Math.abs(E-R),o?.145:.088,.061,.018)}nt(g,x,0,-.295,-.862,o?.538:.474,.233,.158,o?.021:.066),nt(g,Ct,0,-.277,-.818,.434,.207,.047,.016);for(let b of Nt){let E=[c+b*(h-.068),e.cowl-l.y,-f],R=[c+b*(h*e.roof-.012),d,u],_=E.map((y,M)=>(y+R[M])/2);_[0]+=b*.02,_[2]-=.04,bt(g,x,[E,_,R],o?.03:.041),bt(g,St,[E,[c+b*(h-.095),e.cowl-l.y,.158]],.031);let w=c+b*h*.43;bt(g,Ct,[[w-.238,-.273,-f*.89],[w,-.269,-f*.89],[w+.238,-.273,-f*.89]],.006)}nt(g,o?$n:Ct,c,d+.007,(u+e.b-l.z)/2,h*e.roof*1.96,.034,e.b-e.a,.016),bt(g,x,[[c-h*e.roof,d,u],[c,d+.018,u],[c+h*e.roof,d,u]],.027),a?Rd(g,-.308,-.324,-.604):kr(g,-.319,-.334,-.623,.142),Zt(g,yt,-.315,-.452,-.601,.036,.027),Zt(g,St,-.315,-.452,-.584,.032,.02),d3(g,n,c);let{wheel:v,update:S}=Ed(g,n);return Zh(i,g,l,S,v,u,d)}var p3={atlas:{nose:1.026,cowl:1.104,tail:1.147,front:-1.293,back:2.307,a:-.542,b:2.019,roof:.852,corner:.185,split:.236,post:1.304,base:.226},element:{nose:.892,cowl:1.012,tail:1.048,front:-1.118,back:2.004,a:-.602,b:1.89,roof:.893,corner:.126,split:.398,post:1.09,base:.222},odyssey:{nose:.781,cowl:1.012,tail:1.103,front:-1.674,back:2.29,a:-.646,b:2.079,roof:.81,corner:.248,split:.093,post:1.316,base:.185},crown:{nose:.799,cowl:.849,tail:.894,front:-1.103,back:1.481,a:-.567,b:.973,roof:.84,corner:.124,split:.181,post:.815,base:.176}},m3=new oe({transparent:!0,depthWrite:!1,map:ae(128,256,i=>{i.filter="blur(6px)",i.fillStyle="#000c",i.fillRect(11,14,106,228)})});function Id(i){let t=new ye,e=le(t,"Coachwork"),n=le(t,"Windshields"),{id:s,width:r,length:o,height:a,radius:l}=i;t.name=i.year+" "+i.name;let c=p3[s],{front:h,back:u,a:f,b:d,roof:g,split:x,post:m,corner:p,base:v,cowl:S,tail:b,nose:E}=c,R=s==="atlas",_=s==="element",w=s==="odyssey",y=s==="crown",M=r/2,A=o/2,D=A-p,P=i.base/2,U=l+(R?.054:.046),O=he(i.paint+" enamel",i.color,y?.286:.236,R?.19:.39,{clearcoat:1,clearcoatRoughness:.116}),F=he("Brake lamp",10093841,.177,.18,{emissive:4259841,clearcoat:1}),B=et=>et<h?ve(S,E,((h-et)/(h+D))**(y?1.18:1.79)):ve(S,b,(et-h)/(D-h)),z=et=>M-.014+.015*Math.exp(-((Math.abs(et)-P)**2)/.165)-(w?.074:y?.019:.041)*Math.max(0,(Math.abs(et)-D+.45)/.45)**2,Z=et=>(1-et*et)*(y?.022:.042)+.011*Math.sin(et*Math.PI)**2,$=et=>Math.abs(Math.abs(et)-P)<=U+1e-5?l+Math.sqrt(Math.max(0,U**2-(Math.abs(et)-P)**2)):v,gt=[],ut=new Set([...Kt(72,et=>ve(-D,D,et)),h,u,-D,D]);for(let et of[-P,P]){for(let Q of Kt(36,ot=>Math.cos(Math.PI*ot)))ut.add(et+U*Q);for(let Q of Nt)ut.add(et+Q*(U+.006))}let Ut=[...ut].sort((et,Q)=>et-Q),Ot=te(t,new Pe(r+.71,o+1.02),m3,0,.022,0);Ot.name="Ground shadow",Ot.rotation.x=-Math.PI/2,at(e,Ct,0,v+.021,0,r-.473,.064,o-.31);for(let et of Nt){let Q=(W,K,Pt=0)=>[et*(z(W)-Pt),K,W],ot=Ut.map(W=>{let K=$(W),Pt=B(W),ft=Pt-(y?.055:.105);return[[.229,K],[.021,K],[.008,v+.067],[.017,v+.152],[.012,_?.685:v+.265],[.002,ft-.046],[0,ft],[.014,ft+.016],[.016,Pt-.028],[.033,Pt-.009],[.059,Pt]].map(([ct,ce],Dt)=>Q(W,Dt<2?ce:Math.max(K+Dt*5e-4,ce),ct))});Yt(e,Ct,ot.map(W=>W.slice(0,2))),Yt(e,Ct,Ut.map(W=>[Q(W,v,.229),Q(W,$(W),.229)])),Yt(e,_?fi:O,ot.map(W=>W.slice(1,5))),Yt(e,O,ot.map(W=>W.slice(4,7))),Yt(e,O,ot.map(W=>W.slice(6)));for(let W of[-P,P]){let K=_?.114:R?.063:.029;Yt(e,_?fi:R?St:O,Kt(44,Pt=>{let ft=Pt*Math.PI;return[[0,.021],[.09,-.005],[.53,-.014],[.91,-.006],[1,.012]].map(([ct,ce])=>Q(W+(U+ct*K)*Math.cos(ft),l+(U+ct*K)*Math.sin(ft),ce))})),gt.push(bd(t,et,W,i))}let vt=P-U;if(bt(e,R?St:_?fi:O,[-vt,0,vt].map(W=>Q(W,v+.044,.011)),.043),(R||w)&&bt(e,yt,[-vt,0,vt].map(W=>Q(W,v+.083,-.012)),.008),y)for(let[W,K]of[[-D,-P-U],[-vt,vt],[P+U,D]]){let Pt=Kt(18,ft=>ve(W,K,ft));Yt(e,St,Pt.map(ft=>[Q(ft,.437,-.009),Q(ft,.505,-.008)]));for(let ft of[.433,.51])bt(e,yt,Pt.map(ct=>Q(ct,ft,-.012)),.006)}for(let W of[-vt+.048,x,_?.93:m]){let K=W>vt-.011;bt(e,Ct,[Q(W,B(W),.057),Q(W,B(W)-.038,.012),Q(W,B(W)-.105,-.003),...K?[Q(W-.048,.777,-.004),Q(vt-.012,.609,-.004)]:[],Q(K?vt-.025:W,v+.209,-.001),Q(K?vt-.025:W,v+.071,.005)],.004)}for(let W of _?[x-.151]:[x-.142,w?x+.17:m-.151]){let K=B(W)-.139;ee(e,Ct,et*z(W),K,W,.014,.037,.102),nt(e,_?St:y||w?yt:O,et*(z(W)+.014),K+.005,W,.042,.033,.181,.014),R&&at(e,yt,et*(z(W)+.036),K+.01,W,.004,.006,.149)}if(w&&bt(e,Ct,Kt(16,W=>Q(1.206+W*.977,.958,-.007)),.012),_)for(let W of Nt)Yt(e,fi,Kt(20,K=>{let Pt=W*ve(P-.52,D,K);return[Q(Pt,Math.max(.68,$(Pt)),-.007),Q(Pt,.824+.055*Math.sin(Math.PI*K),-.006)]}));let L=h+(w?.627:.312),tt=B(L)+.087,it=M+.094;bt(e,St,[[et*(M-.091),tt-.104,L],[et*M,tt-.043,L],[et*it,tt,L]],.031),nt(e,y?yt:_?fi:O,et*it,tt,L,.251,R||_?.175:.138,.163,.06),nt(e,St,et*it,tt,L+.076,.228,R||_?.152:.119,.029,.014),ee(e,yt,et*it,tt,L+.086,.106,R||_?.069:.054,.017),(R||w)&&nt(e,Ke,et*it,tt-.014,L-.082,.18,.014,.012,.006)}for(let et of[!1,!0]){let Q=Ut.filter(vt=>et?vt>=u:vt<=h),ot=(vt,L)=>[L*(z(vt)-.059),B(vt)+Z(L),vt];if(Yt(e,O,Q.map(vt=>Kt(36,L=>ot(vt,L*2-1)))),!et||y)for(let vt of Nt)bt(e,Ct,Q.map(L=>ot(L,vt*(et?.78:ve(.68,.9,(L+D)/(h+D))))),.003),et||bt(e,O,Q.map(L=>ot(L,vt*(y?.042:.546))),.006)}let Ht=a-(y?.061:.078),j=(et,Q)=>[et*(M*g+.012*Math.sin(Math.PI*Q)),Ht+.032*Math.sin(Math.PI*Q),ve(f,d,Q)],st=(et,Q,ot)=>{let vt=Q?u:h,[L,tt,it]=j(et,+Q),W=Math.sin(ot*Math.PI);return[ve(et*(z(vt)-.059),L,ot)+et*.018*W,ve(B(vt),tt,ot)+.018*W,ve(vt,it,ot)+(Q?1:-1)*W*(y?.027:.039)]};Yt(e,O,Kt(32,et=>Kt(32,Q=>{let[ot,vt,L]=j(1,et);return[(2*Q-1)*ot,vt+Z(2*Q-1),L]})));for(let et of[!1,!0]){let Q=(ot,vt)=>{let[L,tt,it]=st(1,et,ot);return[vt*L,tt+Z(vt),it+(et?1:-1)*.054*(1-vt*vt)*Math.sin(Math.PI*ot)]};for(let[ot,vt,L]of[[0,.067,Ct],[.067,.941,zs],[.941,1,Ct]])Yt(L===zs?n:e,L,Kt(14,tt=>Kt(28,it=>Q(ve(ot,vt,tt),it*2-1))));if(et){for(let ot=1;ot<=10;ot++)bt(e,St,Kt(16,vt=>Q(.084*ot,1.77*vt-.885)),9e-4);y||(nt(e,O,0,Ht+.014,d+.066,M*g*2,.06,.179,.029),nt(e,F,0,Ht+.009,d+.156,.37,.024,.011,.005),bt(e,St,[Q(.101,0),Q(.153,.31),Q(.193,.652)],.012))}else for(let ot of[-.42,.41])bt(e,St,Kt(9,vt=>Q(.084+.021*vt,ot+vt*.746-.373)),.008)}for(let et of Nt){let Q=Kt(24,ot=>{let[vt,L,tt]=st(et,!1,ot),[it,W,K]=st(et,!0,ot),Pt=ce=>{let Dt=(ce-tt)/(K-tt);return[ve(vt,it,Dt)+et*.011*Math.sin(Math.PI*Dt),ve(L,W,Dt),ce]},ft=K-(y?.189:_?.151:.203)-.061*ot**8-.047*(1-ot)**10,ct=y?ve(.884,.639,ot):m-.045*ot;return[tt,tt+.075+.047*ot**8+.048*(1-ot)**10,x-.054-.062*ot,x+.054-.062*ot,ct-.051,ct+.051,ft,K].map(Pt)});for(let ot=0;ot<7;ot++)Yt(e,ot===0||ot===6?O:ot%2?zs:St,Q.map(vt=>vt.slice(ot,ot+2)));for(let ot of[0,7])bt(e,O,Q.map(vt=>vt[ot]),.021);for(let ot of[1,6])bt(e,y?yt:Ct,Q.map(vt=>vt[ot]),.013);bt(e,O,Kt(22,ot=>j(et,ot)),.023);for(let ot of[Q[0],Q.at(-1)])bt(e,Ct,ot.slice(1,-1),.015),(y||R)&&bt(e,yt,ot.slice(1,-1).map(([vt,L,tt])=>[vt+et*.014,L,tt]),.007);if(w||R){bt(e,R?yt:St,Kt(22,ot=>{let[vt,L,tt]=j(et,ot);return[vt-et*.089,L+.063-.042*(2*ot-1)**10,tt]}),.024);for(let ot of[.085,.51,.915]){let[vt,L,tt]=j(et,ot);nt(e,St,vt-et*.089,L+.029,tt,.062,.064,.117,.026)}}}wd(e,i,O,F,{edge:D,span:z,bow:Z,belt:B,pillar:st,base:v});for(let et of e.children)et.isGroup&&Jt(et);Jt(e);let At=Cd(t,i,c);return{root:t,wheels:gt,dash:At,hide:[n],brake(et){F.emissive.setHex(et?16717842:4259841)}}}var lc=6438.2322,ks=[322054,322082,322110,322138,322166,322195,322225,322256,322288,322320,322352,322383,322412,322439,322465,322489,322511,322532,322551,322570,322587,322603,322618,322633,322647,322661,322675,322690,322705,322720,322736,322752,322767,322782,322797,322810,322824,322836,322847,322858,322869,322880,322890,322900,322911,322922,322934,322945,322957,322970,322982,322995,323007,323019,323031,323041,323051,323060,323068,323075,323081,323087,323091,323095,323098,323100,323102,323103,323103,323103,323103,323102,323101,323100,323099,323098,323098,323097,323097,323096,323096,323096,323097,323097,323098,323099,323099,323099,323098,323096,323093,323088,323083,323075,323066,323056,323044,323031,323017,323003,322987,322971,322955,322939,322922,322904,322886,322869,322852,322834,322818,322801,322783,322766,322748,322729,322709,322690,322670,322649,322629,322608,322587,322567,322547,322527,322508,322490,322472,322455,322438,322422,322407,322392,322377,322362,322347,322332,322318,322303,322289,322276,322263,322250,322239,322228,322217,322207,322197,322188,322179,322171,322163,322156,322151,322146,322143,322141,322139,322139,322139,322140,322141,322143,322146,322149,322152,322156,322161,322166,322172,322179,322187,322195,322203,322211,322220,322227,322234,322241,322248,322254,322261,322267,322274,322281,322287,322294,322299,322304,322308,322311,322313,322315,322317,322319,322321,322323,322324,322325,322324,322323,322321,322319,322318,322317,322316,322317,322318,322320,322322,322324,322326,322328,322329,322330,322331,322332,322333,322333,322334,322335,322337,322339,322341,322345,322349,322355,322361,322367,322375,322382,322390,322397,322404,322411,322417,322422,322427,322430,322432,322432,322432,322430,322427,322424,322422,322419,322418,322417,322417,322418,322418,322419,322420,322421,322420,322419,322417,322412,322407,322400,322391,322380,322368,322354,322339,322322,322305,322286,322267,322246,322226,322205,322184,322162,322141,322118,322095,322071,322046,322020,321992,321963,321933,321902,321870,321836,321802,321766,321729,321691,321653,321615,321577,321540,321504,321471,321440,321411,321385,321361,321338,321316,321295,321274,321254,321235,321216,321199,321183,321167,321153,321139,321127,321115,321104,321094,321084,321075,321066,321059,321052,321046,321041,321036,321031,321027,321023,321019,321016,321013,321011,321008,321005,321002,320999,320996,320994,320992,320992,320992,320993,320996,321e3,321005,321013,321021,321030,321039,321049,321059,321069,321080,321091,321104,321117,321132,321149,321167,321187,321208,321230,321252,321274,321294,321313,321330,321346,321360,321374,321386,321397,321406,321414,321420,321424,321427,321427,321426,321423,321419,321413,321405,321395,321384,321370,321354,321336,321316,321294,321270,321244,321216,321186,321154,321121,321085,321048,321008,320967,320923,320878,320831,320782,320731,320677,320621,320562,320500,320436,320369,320299,320226,320150,320071,319987,319900,319809,319714,319615,319513,319407,319298,319187,319073,318958,318841,318722,318603,318484,318363,318242,318120,317997,317873,317747,317620,317491,317362,317232,317102,316972,316841,316710,316579,316449,316318,316187,316057,315927,315798,315670,315543,315418,315294,315171,315050,314930,314812,314695,314580,314466,314353,314241,314130,314020,313910,313801,313692,313583,313474,313366,313258,313150,313042,312934,312827,312721,312615,312510,312406,312303,312202,312102,312004,311907,311812,311719,311626,311535,311445,311354,311264,311173,311082,310990,310898,310806,310715,310624,310533,310444,310356,310269,310184,310100,310018,309937,309857,309778,309699,309621,309543,309464,309385,309304,309221,309137,309052,308966,308879,308792,308705,308618,308532,308446,308361,308276,308192,308109,308028,307949,307871,307796,307723,307654,307588,307525,307467,307412,307362,307316,307273,307234,307199,307167,307138,307114,307093,307076,307063,307053,307046,307040,307036,307033,307031,307029,307028,307028,307027,307026,307024,307022,307018,307013,307008,307001,306993,306983,306971,306957,306942,306924,306906,306887,306868,306849,306831,306813,306795,306779,306764,306750,306738,306727,306719,306713,306709,306707,306706,306707,306709,306712,306716,306720,306725,306730,306735,306740,306745,306750,306754,306759,306762,306766,306769,306772,306775,306777,306778,306779,306780,306781,306782,306783,306784,306786,306787,306789,306792,306795,306798,306803,306808,306815,306822,306831,306842,306853,306866,306880,306895,306911,306929,306947,306966,306985,307005,307024,307043,307062,307081,307099,307118,307137,307156,307176,307198,307220,307243,307267,307292,307317,307343,307369,307395,307422,307449,307477,307506,307535,307565,307596,307627,307658,307690,307721,307753,307785,307817,307850,307883,307915,307948,307981,308014,308046,308078,308109,308139,308169,308198,308227,308256,308284,308312,308340,308367,308394,308420,308445,308469,308494,308518,308541,308564,308587,308609,308632,308654,308675,308697,308719,308741,308763,308786,308810,308834,308858,308884,308909,308935,308961,308987,309012,309037,309061,309083,309103,309122,309140,309155,309170,309183,309195,309206,309216,309225,309233,309239,309244,309247,309249,309251,309251,309251,309250,309248,309245,309240,309235,309228,309221,309212,309202,309191,309179,309166,309153,309139,309125,309110,309095,309081,309066,309051,309036,309020,309004,308987,308970,308954,308937,308921,308905,308890,308876,308863,308850,308838,308826,308814,308802,308790,308778,308765,308751,308737,308722,308706,308690,308672,308654,308634,308613,308591,308568,308545,308524,308505,308490,308478,308468,308461,308453,308446,308437,308426,308413,308400,308385,308370,308355,308339,308324,308308,308292,308276,308260,308244,308228,308213,308197,308180,308164,308147,308129,308111,308092,308073,308054,308034,308015,307996,307977,307958,307940,307924,307908,307893,307879,307866,307853,307841,307829,307817,307805,307793,307780,307768,307754,307741,307726,307712,307698,307684,307670,307657,307644,307631,307617,307603,307589,307573,307556,307539,307521,307503,307485,307466,307448,307431,307413,307395,307377,307359,307340,307321,307300,307280,307259,307239,307218,307199,307179,307161,307144,307127,307112,307098,307084,307070,307057,307043,307029,307015,307001,306986,306970,306955,306939,306923,306907,306891,306875,306859,306842,306826,306810,306793,306776,306759,306741,306723,306705,306687,306669,306651,306634,306617,306600,306583,306568,306553,306538,306524,306510,306496,306482,306468,306454,306439,306424,306409,306394,306380,306365,306350,306336,306322,306308,306293,306280,306266,306253,306241,306229,306218,306207,306196,306184,306173,306161,306148,306134,306119,306102,306084,306064,306044,306023,306003,305982,305962,305942,305921,305901,305880,305857,305834,305810,305785,305760,305734,305707,305681,305655,305628,305602,305576,305550,305524,305498,305472,305446,305421,305395,305369,305342,305316,305290,305264,305239,305214,305189,305165,305141,305117,305093,305069,305045,305021,304997,304973,304950,304927,304905,304883,304861,304839,304815,304791,304765,304738,304709,304678,304646,304613,304579,304545,304510,304476,304441,304406,304372,304337,304301,304265,304229,304193,304155,304117,304078,304039,303998,303955,303912,303866,303819,303770,303720,303668,303615,303561,303505,303448,303391,303332,303272,303212,303151,303089,303026,302963,302898,302833,302766,302698,302629,302559,302489,302419,302348,302277,302207,302136,302064,301992,301918,301843,301766,301687,301606,301524,301440,301355,301268,301181,301092,301002,300910,300818,300724,300628,300532,300434,300335,300235,300134,300032,299931,299829,299727,299625,299523,299421,299319,299216,299112,299008,298903,298798,298692,298586,298481,298375,298270,298166,298062,297959,297856,297754,297653,297552,297452,297352,297253,297154,297057,296961,296867,296774,296683,296594,296507,296421,296338,296257,296178,296101,296027,295955,295886,295821,295759,295702,295649,295602,295558,295519,295485,295454,295427,295403,295380,295360,295340,295320,295299,295278,295255,295232,295208,295183,295157,295130,295103,295075,295047,295021,294996,294974,294955,294938,294924,294912,294901,294892,294885,294879,294874,294871,294870,294871,294874,294879,294886,294896,294908,294922,294938,294957,294977,295e3,295024,295050,295077,295106,295136,295169,295204,295242,295283,295327,295376,295427,295482,295541,295603,295669,295739,295811,295887,295967,296050,296136,296226,296321,296419,296521,296627,296737,296851,296969,297091,297216,297346,297479,297617,297759,297906,298057,298213,298373,298538,298708,298882,299060,299242,299427,299614,299804,299996,300189,300385,300581,300779,300978,301178,301379,301581,301784,301988,302193,302399,302605,302812,303018,303225,303431,303636,303840,304043,304244,304444,304642,304839,305033,305224,305413,305599,305781,305958,306131,306298,306459,306612,306757,306895,307024,307146,307260,307368,307471,307569,307662,307752,307837,307918,307995,308066,308132,308193,308248,308298,308344,308384,308421,308454,308483,308509,308532,308553,308570,308584,308595,308603,308609,308611,308611,308608,308602,308592,308579,308561,308540,308515,308486,308454,308418,308379,308337,308293,308245,308195,308142,308088,308032,307975,307917,307860,307803,307748,307694,307641,307589,307539,307490,307441,307394,307348,307303,307260,307218,307178,307139,307102,307066,307031,306997,306963,306930,306898,306867,306837,306808,306780,306754,306729,306705,306681,306659,306636,306614,306591,306568,306544,306521,306497,306473,306448,306424,306399,306374,306349,306324,306298,306272,306244,306216,306186,306154,306121,306087,306052,306016,305980,305942,305904,305865,305826,305785,305743,305700,305656,305611,305565,305519,305472,305424,305377,305329,305281,305233,305183,305133,305082,305030,304977,304925,304872,304821,304770,304721,304672,304625,304579,304533,304488,304443,304399,304354,304309,304264,304218,304172,304126,304080,304035,303989,303944,303898,303852,303806,303758,303709,303658,303605,303548,303489,303426,303361,303293,303222,303150,303077,303004,302930,302856,302784,302712,302642,302572,302504,302438,302372,302308,302245,302182,302120,302059,301998,301937,301876,301815,301754,301692,301630,301568,301505,301441,301377,301312,301246,301180,301114,301047,300979,300910,300841,300770,300699,300627,300554,300480,300406,300331,300256,300180,300105,300030,299954,299879,299803,299727,299651,299574,299498,299421,299344,299267,299190,299113,299036,298960,298884,298807,298731,298655,298578,298502,298424,298346,298268,298189,298109,298029,297949,297868,297787,297706,297625,297544,297462,297380,297299,297217,297135,297052,296969,296886,296802,296717,296632,296546,296460,296374,296286,296198,296110,296021,295932,295842,295753,295663,295574,295484,295394,295304,295214,295123,295031,294939,294847,294754,294660,294566,294471,294376,294279,294182,294084,293985,293884,293782,293678,293573,293468,293362,293256,293150,293044,292938,292832,292725,292619,292512,292406,292301,292196,292091,291987,291884,291781,291678,291577,291476,291375,291276,291177,291080,290983,290888,290794,290701,290611,290522,290437,290353,290272,290194,290119,290046,289976,289908,289841,289777,289714,289653,289594,289536,289481,289428,289377,289328,289281,289236,289192,289150,289108,289066,289026,288985,288945,288905,288866,288828,288791,288755,288722,288692,288664,288640,288618,288600,288584,288570,288557,288546,288536,288526,288517,288507,288497,288486,288475,288463,288449,288434,288418,288402,288385,288368,288351,288336,288321,288307,288294,288281,288269,288257,288246,288236,288227,288218,288211,288205,288200,288195,288192,288190,288190,288190,288193,288197,288204,288212,288223,288235,288248,288263,288278,288293,288308,288322,288337,288350,288364,288378,288391,288404,288416,288429,288441,288453,288466,288478,288490,288501,288513,288523,288534,288544,288554,288564,288575,288585,288596,288608,288619,288630,288642,288653,288665,288677,288688,288699,288709,288717,288724,288730,288736,288744,288755,288768,288785,288802,288819,288835,288849,288860,288869,288877,288882,288886,288887,288887,288884,288880,288873,288865,288855,288844,288832,288818,288805,288791,288777,288762,288749,288735,288722,288710,288699,288690,288683,288677,288673,288671,288670,288671,288673,288677,288681,288685,288690,288694,288698,288701,288703,288704,288704,288704,288703,288703,288702,288702,288703,288704,288705,288708,288710,288713,288717,288721,288726,288729,288732,288732,288730,288726,288720,288712,288701,288689,288673,288656,288635,288611,288585,288555,288523,288488,288451,288414,288376,288337,288299,288261,288223,288185,288146,288106,288065,288023,287979,287933,287886,287837,287786,287734,287681,287627,287571,287514,287454,287392,287327,287258,287187,287113,287037,286958,286876,286793,286707,286619,286529,286438,286344,286250,286153,286055,285956,285855,285753,285650,285546,285442,285338,285235,285133,285032,284931,284831,284730,284629,284528,284426,284324,284220,284116,284011,283904,283796,283687,283577,283466,283354,283240,283125,283009,282892,282774,282654,282534,282413,282292,282171,282051,281933,281817,281703,281591,281482,281375,281270,281168,281068,280971,280876,280782,280691,280602,280514,280427,280343,280261,280182,280105,280032,279960,279891,279824,279758,279692,279627,279561,279495,279427,279358,279288,279216,279145,279072,278999,278925,278851,278778,278705,278633,278563,278494,278428,278364,278303,278246,278192,278143,278099,278059,278024,277993,277965,277940,277917,277895,277875,277856,277838,277822,277806,277791,277777,277763,277748,277733,277718,277701,277685,277668,277651,277633,277615,277596,277577,277558,277538,277517,277497,277475,277454,277432,277409,277385,277360,277334,277307,277279,277250,277220,277190,277159,277128,277096,277064,277031,276997,276962,276925,276887,276848,276808,276767,276726,276684,276643,276601,276560,276519,276479,276439,276400,276361,276322,276284,276245,276206,276168,276129,276089,276050,276010,275971,275932,275893,275854,275816,275779,275741,275704,275667,275629,275590,275550,275510,275468,275427,275385,275342,275298,275253,275207,275160,275113,275065,275016,274968,274920,274872,274823,274775,274726,274677,274628,274578,274529,274479,274430,274381,274333,274283,274234,274184,274132,274080,274027,273972,273917,273860,273802,273744,273686,273628,273571,273515,273459,273405,273352,273300,273248,273197,273145,273094,273043,272991,272938,272885,272831,272776,272720,272663,272604,272543,272482,272420,272357,272294,272232,272169,272107,272045,271984,271923,271863,271804,271746,271691,271637,271585,271535,271488,271444,271403,271365,271331,271299,271269,271242,271217,271193,271170,271148,271127,271108,271090,271073,271058,271043,271030,271017,271005,270993,270982,270971,270961,270952,270943,270935,270927,270920,270914,270909,270904,270899,270894,270889,270882,270874,270865,270854,270843,270830,270815,270800,270784,270768,270751,270735,270719,270704,270690,270677,270664,270652,270642,270632,270623,270615,270606,270597,270588,270578,270569,270561,270553,270546,270539,270533,270528,270522,270517,270511,270504,270496,270487,270476,270465,270452,270438,270423,270407,270390,270372,270354,270334,270315,270295,270275,270256,270237,270219,270203,270188,270174,270162,270152,270143,270135,270129,270123,270118,270114,270111,270108,270106,270105,270104,270104,270104,270105,270106,270108,270109,270111,270112,270113,270115,270116,270117,270117,270118,270119,270119,270119,270120,270120,270121,270121,270122,270123,270124,270124,270125,270125,270126,270127,270129,270132,270135,270140,270146,270152,270159,270167,270174,270180,270186,270191,270194,270196,270197,270197,270196,270194,270191,270188,270184,270179,270175,270169,270164,270159,270154,270149,270145,270140,270136,270132,270128,270124,270120,270116,270112,270108,270103,270099,270094,270088,270082,270074,270066,270057,270047,270036,270025,270012,269999,269986,269971,269957,269942,269927,269912,269898,269883,269869,269856,269843,269830,269818,269805,269792,269780,269767,269755,269744,269734,269724,269716,269708,269702,269696,269691,269687,269682,269678,269674,269670,269667,269665,269664,269665,269667,269671,269676,269681,269687,269693,269699,269706,269714,269721,269729,269737,269744,269752,269759,269767,269774,269781,269788,269796,269804,269812,269820,269829,269838,269847,269856,269864,269871,269877,269883,269887,269891,269894,269896,269897,269898,269899,269899,269898,269898,269898,269897,269897,269897,269897,269897,269896,269896,269895,269894,269894,269893,269892,269891,269890,269888,269887,269885,269883,269881,269878,269875,269871,269867,269863,269858,269852,269847,269841,269836,269831,269827,269823,269819,269815,269812,269809,269807,269805,269803,269802,269802,269802,269802,269803,269804,269806,269809,269812,269818,269825,269833,269843,269854,269867,269880,269895,269909,269924,269939,269954,269969,269984,269998,270011,270024,270037,270049,270061,270072,270083,270093,270103,270112,270121,270129,270137,270144,270151,270158,270164,270171,270178,270186,270195,270205,270216,270228,270241,270254,270268,270282,270296,270311,270326,270342,270358,270373,270389,270403,270417,270429,270440,270450,270459,270467,270475,270483,270491,270498,270505,270511,270517,270522,270526,270530,270533,270536,270538,270541,270543,270546,270549,270553,270558,270565,270573,270583,270594,270607,270622,270637,270653,270670,270688,270706,270725,270744,270764,270783,270802,270820,270837,270852,270867,270881,270894,270906,270918,270929,270940,270951,270962,270972,270982,270992,271002,271012,271022,271032,271042,271053,271064,271075,271087,271100,271114,271128,271144,271160,271176,271193,271211,271228,271246,271263,271281,271298,271315,271332,271350,271368,271386,271405,271424,271445,271466,271488,271512,271537,271563,271591,271619,271649,271680,271713,271746,271781,271817,271853,271891,271929,271968,272008,272050,272094,272140,272188,272238,272291,272345,272402,272462,272524,272588,272655,272724,272794,272866,272938,273010,273083,273155,273228,273301,273373,273446,273519,273591,273665,273738,273813,273889,273966,274046,274127,274209,274293,274378,274464,274552,274640,274728,274817,274907,274996,275085,275175,275265,275355,275445,275536,275627,275718,275810,275902,275994,276087,276181,276274,276368,276460,276552,276643,276732,276820,276907,276992,277076,277159,277241,277322,277402,277481,277559,277637,277714,277792,277871,277950,278031,278113,278196,278281,278366,278453,278540,278629,278719,278810,278901,278993,279086,279180,279274,279369,279465,279561,279657,279754,279850,279947,280044,280140,280236,280332,280427,280522,280617,280713,280808,280905,281003,281101,281201,281303,281405,281507,281610,281714,281818,281924,282031,282139,282250,282364,282479,282596,282714,282832,282951,283070,283189,283308,283428,283548,283670,283793,283918,284045,284174,284304,284437,284571,284705,284840,284974,285107,285239,285370,285500,285629,285758,285888,286018,286149,286281,286416,286552,286690,286829,286969,287109,287249,287388,287527,287665,287802,287937,288070,288201,288328,288453,288575,288693,288807,288918,289026,289130,289231,289330,289426,289519,289611,289701,289790,289878,289965,290052,290138,290225,290311,290396,290482,290569,290655,290741,290827,290913,290999,291085,291172,291258,291345,291431,291516,291600,291684,291766,291847,291927,292006,292083,292159,292233,292304,292373,292439,292503,292564,292622,292678,292731,292783,292832,292879,292924,292969,293012,293054,293096,293137,293178,293218,293258,293297,293335,293371,293408,293443,293476,293509,293540,293568,293595,293618,293639,293657,293672,293686,293697,293708,293717,293724,293731,293735,293739,293741,293742,293741,293739,293736,293733,293729,293725,293722,293719,293717,293716,293716,293717,293718,293719,293721,293724,293729,293735,293742,293750,293758,293766,293774,293781,293788,293795,293802,293808,293814,293819,293823,293826,293829,293832,293835,293839,293843,293848,293853,293859,293865,293871,293877,293883,293888,293893,293898,293902,293905,293908,293911,293913,293914,293915,293916,293916,293914,293912,293909,293904,293898,293891,293882,293871,293859,293846,293831,293816,293800,293784,293769,293754,293740,293727,293713,293700,293687,293673,293660,293647,293635,293623,293612,293602,293594,293586,293579,293573,293568,293564,293560,293557,293555,293554,293553,293553,293553,293553,293552,293551,293549,293547,293545,293544,293544,293545,293547,293552,293558,293566,293577,293590,293606,293623,293643,293663,293685,293707,293731,293755,293782,293809,293839,293870,293903,293939,293976,294014,294054,294095,294138,294182,294228,294274,294322,294370,294419,294467,294515,294563,294610,294656,294701,294746,294789,294831,294873,294913,294952,294992,295030,295069,295108,295147,295186,295224,295262,295299,295335,295371,295407,295442,295479,295515,295554,295594,295635,295678,295723,295768,295814,295860,295905,295948,295991,296032,296072,296110,296147,296184,296219,296255,296290,296325,296360,296396,296432,296468,296506,296544,296583,296624,296666,296709,296754,296800,296847,296896,296946,296998,297051,297106,297163,297223,297285,297349,297417,297488,297562,297640,297723,297810,297902,297999,298101,298208,298321,298438,298561,298690,298824,298964,299109,299261,299418,299582,299752,299928,300111,300298,300491,300690,300893,301100,301312,301528,301748,301972,302200,302431,302665,302902,303141,303382,303625,303869,304113,304359,304605,304851,305097,305342,305585,305828,306068,306307,306543,306777,307008,307236,307462,307684,307905,308123,308339,308553,308765,308975,309182,309387,309590,309790,309986,310180,310370,310558,310743,310924,311103,311279,311451,311620,311786,311949,312109,312266,312419,312569,312715,312857,312996,313131,313263,313392,313518,313642,313763,313882,313998,314112,314224,314334,314441,314545,314647,314746,314843,314938,315030,315120,315209,315295,315379,315461,315541,315619,315695,315771,315845,315918,315991,316064,316136,316208,316280,316351,316423,316495,316566,316638,316711,316783,316857,316930,317004,317079,317153,317227,317301,317373,317445,317516,317587,317657,317726,317796,317865,317934,318004,318074,318144,318215,318286,318356,318427,318498,318567,318636,318704,318771,318836,318901,318965,319029,319091,319153,319214,319274,319333,319392,319449,319506,319563,319619,319675,319731,319786,319840,319892,319944,319994,320044,320092,320139,320186,320232,320278,320323,320370,320417,320465,320514,320565,320616,320669,320723,320778,320834,320890,320946,321001,321056,321110,321163,321215,321266,321317,321368,321419,321469,321518,321566,321613,321659,321704,321747,321788,321828,321865,321901,321934,321966,321996,322025];function Pd(i,t){let e=s=>i[s-1].s,n=[[0,0],[e(1),660],[e(3),1107],[e(5),2300],[e(6)-200,2391],[e(6),2591],[e(7),2839],[e(8),3248],[e(11),4262],[e(12),5098],[e(14),5743],[t-520,lc-520],[t,lc]];return s=>{let r=1;for(;s>n[r][0];)r++;let[o,a]=n[r-1],[l,c]=n[r],h=(s-o)/(l-o),u=h*h*(3-2*h);return s+(a-o)*(1-u)+(c-l)*u}}function Ld(i,t,e){let n=ks.length,s=Math.min(...ks);i.forEach((r,o)=>{let l=t(o*e/i.length)*n/lc,c=Math.floor(l),h=l-c,u=ks[(c+n-1)%n],f=ks[c],d=ks[(c+1)%n],g=ks[(c+2)%n],x=(u*(1-h)**3+f*(4-6*h*h+3*h**3)+d*(1+3*h+3*h*h-3*h**3)+g*h**3)/6;r.y=(x-s)/1e3})}var be=4048*1.609344,Rn=i=>(i%be+be)%be,me=(i,t,e)=>Math.max(t,Math.min(i,e)),Kn=(i,t,e)=>i+(t-i)*e,g3=[[630,944],[320,944],[112,944],[78,936],[52,913],[39,878],[18,723],[11,650],[11,578],[17,552],[36,535],[65,531],[300,565],[386,584],[477,618],[758,717],[910,760],[957,764],[977,757],[985,740],[977,543],[974,525],[960,507],[941,503],[810,504],[778,498],[753,482],[567,246],[550,234],[534,235],[518,245],[455,298],[420,316],[379,323],[341,314],[305,292],[282,258],[274,212],[282,170],[307,133],[348,108],[409,93],[614,55],[665,50],[693,55],[726,74],[913,243],[965,283],[1087,353],[1167,381],[1249,405],[1270,416],[1280,439],[1274,466],[1235,562],[1176,628],[1162,663],[1162,707],[1193,813],[1198,878],[1190,915],[1163,940],[1126,947],[883,946]],Qh=new oi(g3.map(([i,t])=>new N(i-630,0,t-944)),!0);Qh.arcLengthDivisions=12e3;var Vr=be/Qh.getLength(),fs=6500,cc=Array.from({length:fs},(i,t)=>Qh.getPointAt(t/fs).multiplyScalar(Vr)),Xo=i=>cc[(i+fs)%fs],Ti=[[55,915,"Turn One"],[15,710,"Turn Two"],[25,542,"Turn Three"],[394,585,"Moraine Sweep"],[978,756,"Turn Five"],[965,511,"Turn Six"],[764,490,"Hurry Downs"],[548,233,"Turn Eight"],[434,311,"Carousel"],[302,136,"Carousel Exit"],[691,55,"The Kink"],[1275,422,"Canada Corner"],[1161,686,"Bill Mitchell Bend"],[1185,924,"Turn Fourteen"]].map(([i,t,e],n)=>{let s=new N(i-630,0,t-944).multiplyScalar(Vr);return{s:cc.reduce((o,a,l)=>a.distanceToSquared(s)<Xo(o).distanceToSquared(s)?l:o,0)*be/fs,name:e,n:n+1}}),Ud=Pd(Ti,be);Ld(cc,Ud,be);var jh=[[0,9.4],[130,9.55],[420,9.55],[515,8.9],[590,8.9],[655,9.3],[720,9],[830,8.9],[1040,9.05],[1107,9.45],[1160,9.4],[1220,8.95],[1350,8.85],[1610,9],[1870,8.8],[2050,8.8],[2130,9],[2240,8.9],[2300,9.35],[2350,9.05],[2470,8.85],[2540,9],[2591,9.4],[2660,9],[2760,8.9],[2839,9.2],[2920,8.9],[3060,8.8],[3170,9],[3248,9.3],[3320,8.9],[3410,9.1],[3580,8.9],[3700,9.05],[3860,9.1],[4040,8.95],[4170,8.95],[4250,9.2],[4350,9.1],[4430,8.85],[4590,8.95],[4670,8.85],[4800,8.95],[4950,8.8],[5050,9.1],[5098,9.35],[5170,9.2],[5250,9],[5400,8.9],[5550,9],[5660,9.15],[5743,9.35],[5830,8.95],[6060,8.85],[6190,9.25],[6300,9.25],[6439,9.4]];function Vs(i){let t=Ud(Rn(i)),e=jh.findIndex(l=>l[0]>t),[n,s]=jh[e-1],[r,o]=jh[e],a=(t-n)/(r-n);return Kn(s,o,a*a*(3-2*a))/2}var ds=i=>Vs(i)+.12,Gs=2.3,Dd=cc.map((i,t)=>{let e=Xo(t+3).clone().sub(Xo(t-3)).normalize(),n=new N(-e.z,0,e.x).normalize(),s=Xo(t+12).clone().add(Xo(t-12)).addScaledVector(i,-2).dot(n)/(12*be/fs)**2;return{p:i,dir:e,right:n,k:s}});function ge(i,t=0){let e=Rn(i)*fs/be,n=Math.floor(e),s=e-n,r=Dd[n],o=Dd[(n+1)%fs],a=r.right.clone().lerp(o.right,s).normalize();return{p:r.p.clone().lerp(o.p,s).addScaledVector(a,t),dir:r.dir.clone().lerp(o.dir,s).normalize(),right:a,k:Kn(r.k,o.k,s)}}function Nd(i){return Ti.find(t=>t.s>Rn(i)-27)||Ti[0]}function qo(i){let{x:t,z:e}=ge(i).p;return[+(t/Vr+630).toFixed(1),+(e/Vr+944).toFixed(1)]}var Fd=i=>[i.x/Vr+630,i.z/Vr+944];var x3=he("Touring tire",1513242,.81),tu=he("Brushed steel",8488074,.39,.68);function Bd(i,t,e){let n=le(i,(t<0?"Left":"Right")+(e<0?" front":" rear"));n.position.set(t*.789,.333,e);let s=le(n,"215/55 R17");s.rotation.y=t*Math.PI/2;let r=[[.214,-.09],[.26,-.106],[.296,-.107],[.322,-.096],[.332,-.08]];for(let a of[-.062,-.024,.024,.062])r.push([.333,a-.004],[.326,a-.003],[.326,a+.003],[.333,a+.004]);r.push([.332,.08],[.322,.096],[.296,.107],[.26,.11],[.222,.102],[.214,.09]),te(s,new ai(r.map(([a,l])=>new wt(a,l)),64),x3).rotation.x=Math.PI/2;for(let a of[.232,.238,.303])Ee(s,Ct,0,0,.106,a,.0019);Zt(s,St,0,0,-.012,.216,.087),Zt(s,tu,0,0,.037,.164,.012);for(let a of[.122,.135,.157])Ee(s,St,0,0,.043,a,.001);Zt(s,St,0,0,.056,.081,.024),Ee(s,Se,0,0,.087,.208,.012),Ee(s,yt,0,0,.097,.213,.004),Zt(s,Se,0,0,.078,.075,.024);for(let a=0;a<5;a++){let l=a*Math.PI*.4,c=(f,d,g)=>[f*Math.sin(l)+d*Math.cos(l),f*Math.cos(l)-d*Math.sin(l),g];for(let f of Nt)Yt(s,Se,[[.052,.018,.017,.09],[.097,.023,.02,.105],[.17,.035,.015,.11],[.207,.047,.018,.096]].map(([g,x,m,p])=>[c(g,f*x-m,p-.031),c(g,f*x-m,p-.004),c(g,f*x-m*.75,p),c(g,f*x+m*.76,p),c(g,f*x+m,p-.005),c(g,f*x+m,p-.031)]));let[h,u]=c(.054,0,0);Zt(s,Ct,h,u,.092,.012,.005),Zt(s,tu,h,u,.095,.007,.004)}Jt(s);let o=$i(s,0,0,.101,.034);return Jt(o),nt(i,tu,t*.838,.333,e+.132,.037,.124,.057,.014),n}var _3=he("Amber side marker",16085268,.24,.22,{clearcoat:1}),y3=new oe({transparent:!0,depthWrite:!1,map:ae(128,256,i=>{i.filter="blur(6px)",i.fillStyle="#000d",i.fillRect(12,15,104,226)})}),Yo=-1.19,eu=1.73,Hs=2.13,Gr=.373,uc=i=>Math.min(1,Math.max(0,i)),Nn=i=>.917+.029*i-.1*uc((Yo-i)/.94)**1.7,wi=i=>.905+.011*Math.exp(-((Math.abs(i)-1.4)**2)/.15)-.057*uc((Math.abs(i)-1.65)/.48)**2,hc=i=>Math.abs(Math.abs(i)-1.4)<=Gr+1e-5?.333+Math.sqrt(Math.max(0,Gr**2-(Math.abs(i)-1.4)**2)):.158,fc=i=>.046*(1-i*i)+.015*Math.sin(Math.PI*i)**2,nu=i=>wi(i)-.067;function v3(i,t){let e=new Set([...Kt(76,r=>ve(-Hs,Hs,r)),Yo,eu,-Hs,Hs]);for(let r of[-1.4,1.4]){for(let o of Kt(32,a=>Math.cos(Math.PI*a)))e.add(r+Gr*o);for(let o of Nt)e.add(r+o*(Gr+.008))}let n=[...e].sort((r,o)=>r-o),s=(r,o)=>[[.205,hc(r)],[.023,hc(r)],[.009,.22],[.019,.315],[.004,.52],[.001,.7],[0,Nn(r)-.101],[.013,Nn(r)-.082],[.018,Nn(r)-.043],[.037,Nn(r)-.014],[.067,Nn(r)]].map(([a,l],c)=>[o*(wi(r)-a),c<2?l:Math.max(hc(r)+.001*c,l),r]);for(let r of Nt){let o=n.map(l=>s(l,r));Yt(i,Ct,o.map(l=>l.slice(0,2))),Yt(i,t,o.map(l=>l.slice(1,7))),Yt(i,t,o.map(l=>l.slice(6))),Yt(i,Ct,n.map(l=>[[r*(wi(l)-.205),.15,l],[r*(wi(l)-.205),hc(l),l]]));for(let l of[-1.4,1.4])Yt(i,t,Kt(40,c=>[[0,.023],[.004,.001],[.019,-.003],[.032,.005]].map(([h,u])=>{let f=l+(Gr+h)*Math.cos(Math.PI*c);return[r*(wi(f)-u),.333+(Gr+h)*Math.sin(Math.PI*c),f]})));let a=(l,c,h)=>[r*(wi(l)-h),c,l];for(let[l,c]of[[-.982,-.976],[.153,.124],[1.178,.974]]){let h=l>1;bt(i,Ct,[a(l,Nn(l),.064),a(l,Nn(l)-.035,.018),a(l,Nn(l)-.1,-.002),...h?[a(1.132,.644,-.003),a(1.034,.53,-.003)]:[],a(c,.38,.008),a(c,.22,.008)],.004)}for(let l of[-.021,1.012]){let c=Nn(l)-.11;ee(i,Ct,r*(wi(l)-.004),c,l,.009,.033,.093),nt(i,t,r*(wi(l)+.012),c,l,.039,.032,.185,.014),nt(i,yt,r*(wi(l)+.031),c+.006,l,.004,.006,.158,.002)}bt(i,t,[a(-1.046,.196,.022),a(-.92,.187,-.006),a(.94,.187,-.006),a(1.054,.196,.024)],.027),bt(i,yt,[a(-1.01,.224,.002),a(0,.217,.003),a(1.01,.224,.002)],.005)}for(let r of Nt){let o=n.filter(a=>r<0?a<=Yo:a>=eu);Yt(i,t,o.map(a=>Kt(32,l=>{let c=l*2-1;return[c*nu(a),Nn(a)+fc(c),a]})));for(let a of Nt)bt(i,Ct,o.map(l=>{let c=a*(r<0?ve(.65,.885,(l+Hs)/(Yo+Hs)):.71);return[nu(l)*c,Nn(l)+fc(c)+.001,l]}),.0032)}at(i,Ct,0,.157,0,1.4,.035,4.31)}function M3(i,t,e){let n=o=>[.699+.016*Math.sin(Math.PI*o),1.396+.048*Math.sin(Math.PI*o)-.018*o,ve(-.305,.786,o)],s=(o,a,l)=>{let c=a?eu:Yo,[h,u,f]=n(+a),d=Math.sin(Math.PI*l);return[o*(ve(nu(c),h,l)+.027*d),ve(Nn(c),u,l)+.037*d,ve(c,f,l)+(a?.055:-.039)*d]},r=(o,a)=>[a*o[0],o[1]+fc(a),o[2]];Yt(i,e,Kt(24,o=>Kt(32,a=>r(n(o),a*2-1))));for(let o of[!1,!0]){let a=(l,c)=>{let h=r(s(1,o,c),l);return h[2]+=(o?1:-1)*.072*(1-l*l)*Math.sin(Math.PI*c),h};Yt(t,zs,Kt(16,l=>Kt(32,c=>a(c*2-1,ve(.057,.956,l)))));for(let[l,c]of[[0,.057],[.956,1]])Yt(i,St,[l,c].map(h=>Kt(32,u=>a(u*2-1,h))));if(o)for(let l=1;l<12;l++)bt(i,St,Kt(12,c=>a(c*1.8-.9,l/13)),9e-4);else for(let l of[-.36,.35])bt(i,St,[[l-.322,.931,-1.15],[l,.946,-1.162],[l+.301,.946,-1.151]],.008)}for(let o of Nt){let a=Kt(24,c=>{let[h,u,f]=s(o,!1,c),[d,g,x]=s(o,!0,c),m=b=>{let E=(b-f)/(x-f);return[ve(h,d,E)+o*.013*Math.sin(E*Math.PI),ve(u,g,E)+.016*Math.sin(E*Math.PI)*Math.sin(c*Math.PI),b]},p=f+.07+.044*c**6+.048*(1-c)**12,v=x-.32+.089*c-.09*c**6-.064*(1-c)**9,S=.156-.078*c;return[m(f),m(p),m(S-.063),m(S+.063),m(v-.237*(1-c)-.029),m(v-.237*(1-c)),m(v),m(x)]});for(let c=0;c<7;c++)Yt(i,c===0||c===6?e:c===2||c===4?St:zs,a.map(u=>u.slice(c,c+2)));for(let c of[0,7])bt(i,e,a.map(h=>h[c]),c?.024:.018);for(let c of[1,6])bt(i,St,a.map(h=>h[c]),.016),bt(i,yt,a.map(h=>[h[c][0]+o*.014,...h[c].slice(1)]),.007);let l=Kt(16,c=>{let[h,u,f]=n(c);return[o*h,u,f]});bt(i,e,l,.023);for(let c of[a[0].slice(1,7),a.at(-1).slice(1,7)])bt(i,St,c,.016),bt(i,yt,c.map(([h,u,f])=>[h+o*.014,u,f]),.007);bt(i,St,[[o*.815,.917,-.845],[o*.886,.954,-.849],[o*.989,.973,-.85]],.03),ee(i,St,o*.982,.993,-.85,.13,.066,.091),ee(i,e,o*.982,1.009,-.859,.129,.061,.088),bt(i,Ke,[[o*.923,.989,-.936],[o*1.038,.987,-.938],[o*1.101,.989,-.893]],.008),ee(i,yt,o*.982,.993,-.785,.106,.052,.024)}}function S3(i,t,e,n){let s=e>0,r=Hs*e,o=Nn(r),a=wi(r),l=d=>.289*Math.sqrt(Math.max(0,1-Math.abs(d)**4)),c=(d,g,x=0)=>{let p=.067*uc((g-o+.098)/.098)**2+.022*uc((.32-g)/.16);return[(a-p+x)*d,g,r+e*(l(d)*(1-.045*Math.cos(g*13))+x)]},h=Kt(56,d=>Math.sin((d-.5)*Math.PI));Yt(i,t,h.map(d=>[.16,.192,.218,.27,.322,.391,.427,.476,o-.097,o-.066,o-.036,o].map(g=>c(d,g))));let u=(d,g)=>[d*(a-.067),o+fc(d)-.034*g*g,r+e*l(d)*g*(1-.045*Math.cos(o*13))];Yt(i,t,h.map(d=>Kt(10,g=>u(d,g)))),Yt(i,t,h.map(d=>[u(d,1),c(d,o)]));let f=(d,g,x,m,p,v)=>Yt(i,d,Kt(30,S=>{let b=ve(g,x,S);return[c(b,m,v),c(b,p,v)]}));if(f(Ct,-.987,.987,.151,.203,.005),s){f(yt,-.539,.539,.645,.658,.02),f(yt,-.922,.922,.272,.283,.014);for(let d of Nt)f(Zi,d*.597,d*.875,.345,.382,.022);$i(i,0,.791,2.446,.064),we(i,"P A S S A T","#eceff3","transparent",-.501,.625,2.423,.198,.032),nt(i,Ct,0,.526,2.432,.355,.185,.031,.014),nt(i,yt,0,.526,2.449,.319,.161,.009,.004),te(i,new Pe(.315,.156),new oe({map:b3()}),0,.526,2.454);for(let d of[-.648,-.547])Zt(i,yt,d,.178,2.345,.046,.142),Zt(i,Ct,d,.178,2.419,.037,.006);bt(i,Ct,[c(-.584,.94,.007),c(-.57,.703,.009),c(-.519,.438,.011),c(-.412,.419,.01),c(0,.418,.01),c(.412,.419,.01),c(.519,.438,.011),c(.57,.703,.009),c(.584,.94,.007)],.004,48)}else{f(St,-.564,.564,.549,.765,.009);for(let d=0;d<10;d++)f(Ct,-.56,.56,.558+d*.021,.566+d*.021,.014);for(let d of[.554,.627,.697,.758])f(yt,-.566,.566,d,d+.015,.021);f(Ct,-.864,.864,.231,.403,.013);for(let d=0;d<5;d++)f(St,-.848,.848,.249+d*.031,.258+d*.031,.018);f(yt,-.845,.845,.391,.401,.026);for(let d of Nt){f(t,d*.504,d*.569,.224,.408,.03);let[g,x,m]=c(d*.711,.315,.023),p=le(i,"Fog lamp");p.position.set(g,x,m),p.rotation.y=Math.PI-d*.323,Zt(p,St,0,0,0,.076,.025),Zt(p,Ke,0,0,.013,.046,.008),Od(p)}$i(i,0,.659,-2.453,.092,Math.PI)}for(let d of Nt){let x=function(m,p,v,S,b,E){Yt(i,m,Kt(28,R=>[S,b].map(_=>g(ve(p,v,R),_,E))))},g=(m,p,v)=>{let S=s?.376+.624*m:.55+.45*m,b=s?.903-.043*m+.014*Math.sin(Math.PI*m):.766+.013*Math.sin(m*Math.PI)-.025*m,E=s?.745-.061*Math.sin(m*Math.PI)+.009*m:.554+.084*m**1.7;return c(d*S,ve(E,b,p),v)};if(x(Ct,0,1,-.05,1.04,.015),x(s?Zi:Ke,.008,.995,0,1,.019),s){x(n,.025,.974,.54,.925,.022),x(Ke,.033,.531,.18,.428,.023),x(Zi,.04,.49,.27,.29,.025),x(Ct,.303,.311,.01,.99,.026);for(let m=0;m<3;m++)x(Zi,.038,.943,.58+m*.119,.61+m*.119,.026)}else{x(St,.024,.855,.115,.88,.023);for(let m of[.195,.563]){let p=g(m,.495,.029),v=le(i,"Headlamp");v.position.set(...p),v.rotation.y=Math.PI-d*(m<.3?.206:.44);let S=m<.3?.065:.061;Zt(v,Ke,0,0,0,S,.022),Zt(v,Se,0,0,.012,S*.83,.004);for(let b=0;b<18;b++){let E=b*Math.PI/9;at(v,Ke,Math.sin(E)*S*.574,Math.cos(E)*S*.574,.015,S*.134,S*.609,.003).rotation.set(.17,.12,-E)}Zt(v,St,0,0,.018,S*.338,.006),ee(v,Yi,0,0,.023,S*.25,S*.25,.012),Od(v,S)}x(_3,.837,.994,.095,.76,.025),x(Yi,.018,.855,.045,.113,.031),x(yt,0,.994,.926,1,.028)}}}function b3(){let i=ae(1024,512,(t,e,n)=>{let s=t.createLinearGradient(0,0,e,n);s.addColorStop(0,"#050609"),s.addColorStop(.76,"#202124"),s.addColorStop(1,"#101113"),t.fillStyle=s,t.fillRect(0,0,e,n),t.lineWidth=5,t.strokeStyle="#adb2b4",t.beginPath(),t.roundRect(4,4,e-8,n-8,21),t.stroke(),t.beginPath();for(let o=0;o<700;o++){let[a,l]=qo(be*o/700);t.lineTo(35+l*.221,111+(1280-a)*.221)}t.closePath(),t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#ffffff",t.stroke();function r(o,a,l,c,h){t.save(),t.font="bold 160px Arial",t.textAlign="center";let u=t.measureText(o);t.translate(a,l),t.scale(c/u.width,h/u.actualBoundingBoxAscent),t.fillStyle="#030407",t.fillText(o,-4,4),t.fillStyle="#abafb3",t.fillText(o,1,2),t.fillStyle="#ffffff",t.fillText(o,0,0),t.restore()}r("WISCONSIN",512,94,528,63),r("HURYDW",629,373,708,243),r("ROAD AMERICA",512,478,492,47);for(let o of[210,814])for(let a of[54,458]){let l=t.createRadialGradient(o-4,a-6,2,o,a,17);l.addColorStop(0,"#f1f1ef"),l.addColorStop(.62,"#93969a"),l.addColorStop(1,"#0b0d10"),t.fillStyle=l,t.beginPath(),t.arc(o,a,17,0,Math.PI*2),t.fill(),t.fillStyle="#575757",t.fillRect(o-7,a-2,14,4)}});return i.name="Wisconsin Road America HURYDW",i}function Od(i,t=.053){te(i,new li(t,.005,6,32),yt,0,0,.016)}function zd(i,t=!0){let e=new ye;e.name="2013 Passat SE";let n=le(e,"Bodywork"),s=le(e,"Glass"),r=he("Black pearl",i.color,.255,.69,{clearcoat:1,clearcoatRoughness:.107}),o=he("Stop lamps",11337744,.17,.23,{emissive:5701893,clearcoat:1}),a=te(e,new Pe(2.57,5.92),y3,0,.02,0);a.name="Ground shadow",a.rotation.x=-Math.PI/2,v3(n,r),M3(n,s,r);for(let h of Nt)S3(n,r,h,o);let l=Nt.flatMap(h=>Nt.map(u=>Bd(e,h,u*i.base/2)));for(let h of n.children)h.isGroup&&Jt(h);Jt(n);let c=Ad(e,i,t,o);return{root:e,wheels:l,hide:[s],dash:c,brake(h){o.emissive.setHex(h?16715792:5701893)}}}var He=1382432,on=12174282,Zo=4211530,kd=new Hi({color:2308425,roughness:.21,metalness:.22,side:Ze}),T3=new oe({transparent:!0,depthWrite:!1,map:ae(128,256,i=>{i.filter="blur(7px)",i.fillStyle="#000c",i.fillRect(14,19,100,218)})});function yn(i,t,e,n,s,r,o,a,l){return te(i,new Or(r,o,a,2,l),Br(t),e,n,s)}function w3(i,t,e,n,s){let r=new ye,o=Math.sign(t);i.add(r),r.position.set(t,n,e);let a=(c,h,u,f)=>Gt(r,c,[o*f,0,0],[o*(f+u),0,0],h),l=te(r,new ai([[0,-.11],[n*.86,-.11],[n,-.086],[n,.086],[n*.93,.108],[n*.75,.116],[0,.11]].map(([c,h])=>new wt(c,h)),40),Br(1250328));l.rotation.z=Math.PI/2,a(on,n*.69,.014,.108),a(He,n*.6,.01,.122),a(on,n*.18,.025,.132);for(let c=0;c<s;c++){let h=c*2*Math.PI/s;at(r,on,o*.14,Math.cos(h)*n*.34,Math.sin(h)*n*.34,.018,n*.56,.042).rotation.x=h}return Jt(r),r}var Vd={passat:[.76,.91,1.01,-1.17,1.72,-.31,.88,.772,.155,.22],atlas:[1.02,1.13,1.17,-1.26,2.37,-.5,2.04,.865,.108,.32],odyssey:[.78,1.01,1.11,-1.68,2.46,-.62,2.12,.846,.185,.16],element:[.89,1.02,1.02,-1.1,2.08,-.62,1.95,.914,.103,.42],camry:[.65,.84,.93,-1.15,1.62,-.33,.79,.761,.202,.16],tempo:[.63,.79,.85,-1.07,1.54,-.38,.78,.795,.165,.52],crown:[.81,.86,.89,-1.07,1.43,-.55,.97,.873,.068,.18]},Fn=(i,t,e)=>i+(t-i)*e;function _n(i,t,e){let n=new ke,s=[],r=e[0].length;for(let o=1;o<e.length;o++)for(let a=1;a<r;a++){let l=o*r+a;s.push(l-r-1,l-r,l,l,l-1,l-r-1)}return n.setAttribute("position",new pe(e.flat(2),3)),n.setIndex(s),n.computeVertexNormals(),te(i,n,t)}var Ai=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i));function Hr(i,t=.42,e=.12){return new Hi({color:i,roughness:t,metalness:e,side:Ze})}var Ws=Hr(He),dc=Hr(Zo),A3=Hr(12109520,.16,.4),E3=Hr(16418074),Xs=new oe({color:16120575,side:Ze});function iu(i,t=!0){if(i.id==="passat")return zd(i,t);if(t&&["atlas","odyssey","element","crown"].includes(i.id))return Id(i);let{id:e,name:n,width:s,height:r,base:o,radius:a}=i,l=s/2,c=i.length/2,h=e==="element",u=e==="atlas",f=e==="odyssey",d=e==="camry",g=e==="tempo",x=e==="crown",m=g||x,p=e==="passat",v=r>1.6,S=Hr(i.color,.24,.31),b=new ye,E=new ye,R=new ye,_=[];b.add(E,R);let[w,y,M,A,D,P,U,O,F,B]=Vd[e],z=l*O,Z=v?.237:.164,$=tt=>Fn(y,M,(tt-A)/(c-A)),gt=tt=>tt<A?Fn(y,w,((A-tt)/(A+c))**(x?1.2:1.8)):$(tt),ut=tt=>l-F*Math.max(0,1-(c-Math.abs(tt))/(x?.23:.52))**2,Ut=a+.049,Ot=tt=>Math.sqrt(Math.max(0,Ut**2-(Math.abs(tt)-o/2)**2)),Ht=tt=>Math.abs(Math.abs(tt)-o/2)>Ut?Z:a+Ot(tt);te(b,new Pe(s+.63,i.length+.95),T3,0,.022,0).rotation.x=-Math.PI/2,at(E,He,0,Z+.025,0,s-.56,.08,i.length-.14);let j=new Set([...Ai(44,tt=>Fn(-c,c,tt)),A,D,-c,c]);for(let tt of[-o/2,o/2]){for(let it of Ai(24,W=>Ut*Math.cos(W*Math.PI)))j.add(tt+it);for(let it of[-1,1])j.add(tt+it*(Ut+.012))}let st=[...j].sort((tt,it)=>tt-it);for(let tt of[-1,1]){let it=(ct,ce,Dt)=>[tt*(ut(ct)-ce),Dt,ct],W=st.map(ct=>{let ce=Ht(ct),Dt=gt(ct),I=Dt-(x?.044:.083);return[it(ct,.25,ce),it(ct,.017,ce),it(ct,.006,Fn(ce,I,.17)),it(ct,.014,Fn(ce,I,.58)),it(ct,0,I),it(ct,.015,Dt-.034),it(ct,.059,Dt)]});_n(E,Ws,W.map(ct=>ct.slice(0,2))),_n(E,h?dc:S,W.map(ct=>ct.slice(1,4))),_n(E,S,W.map(ct=>ct.slice(3))),_n(E,Ws,st.map(ct=>[it(ct,.25,Z),it(ct,.25,Ht(ct))]));for(let ct of[-o/2,o/2]){let ce=h?.085:u?.047:.023;_n(E,h?dc:u?Ws:S,Ai(28,Dt=>{let I=Dt*Math.PI;return[[0,.016],[.4,-.014],[1,.011]].map(([T,G])=>it(ct+(Ut+ce*T)*Math.cos(I),G,a+(Ut+ce*T)*Math.sin(I)))})),_.push(w3(b,tt*(l-.125),ct,a,x?16:g?8:u?10:d?7:5))}let K=m?.54:v?.39:.32;_n(E,h?dc:m||u?Ws:S,st.filter(ct=>Math.abs(ct)<o/2-Ut).map(ct=>[it(ct,.013,K-.04),it(ct,-.006,K),it(ct,.012,K+.032)]));for(let ct of[A+.23,B,...g?[]:[o/2-.32]]){let ce=Math.abs(ct)>o/2-Ut?a+Ot(ct):Z+.07;_n(E,Ws,[[ct-.005,ct+.005].map(Dt=>it(Dt,-.002,ce)),[ct-.005,ct+.005].map(Dt=>it(Dt,-.002,$(ct)-.061))])}for(let ct of g?[B-.16]:[B-.16,f?B+.17:o/2-.49])ee(E,He,tt*(l-.008),$(ct)-.135,ct,.017,.031,.102),yn(E,m||f?on:S,tt*l,$(ct)-.126,ct,.039,.029,.169,.014);f&&at(E,He,tt*(l-.005),.952,1.61,.012,.026,.92);let Pt=A+(f?.59:.34),ft=$(Pt);Gt(E,He,[tt*(l-.088),ft,Pt],[tt*(l+.075),ft+.094,Pt],.029),ee(E,h||m?He:S,tt*(l+.099),ft+.099,Pt,.134,.069,.092),ee(E,on,tt*(l+.099),ft+.099,Pt+.057,.111,.051,.039)}let At=tt=>(1-tt*tt)*(x?.016:.038);for(let tt of[-1,1]){let it=tt>0;_n(E,S,st.filter(W=>it?W>=D:W<=A).map(W=>Ai(16,K=>{let Pt=2*K-1;return[Pt*(ut(W)-.059),gt(W)+At(Pt),W]})))}let et=[0,.055,.27,.55,.78,.9,.96,1],Q=r-.054,ot=(tt,it,W)=>{let K=Fn(it?D:A,it?U:P,W)+(it?1:-1)*Math.sin(W*Math.PI)*(v?.044:.087);return[tt*Fn(ut(it?D:A)-.059,z,W),Fn($(it?D:A),Q,W),K]};for(let tt of[!1,!0]){let it=et.map(W=>Ai(16,K=>{let Pt=2*K-1,[ft,ct,ce]=ot(1,tt,W);return[Pt*ft,ct+At(Pt),ce+(tt?1:-1)*(1-Pt*Pt)*Math.sin(Math.PI*W)*.071]}));_n(R,kd,it),_n(R,S,it.slice(-2).map(W=>W.map(([K,Pt,ft])=>[K,Pt,ft+(tt?.003:-.003)])))}_n(R,S,Ai(12,tt=>Ai(16,it=>{let W=2*it-1;return[z*W,Q+At(W)+Math.sin(tt*Math.PI)*(r-Q-At(0)),Fn(P,U,tt)]})));for(let tt of[-1,1]){let it=et.map(K=>{let[Pt,ft,ct]=ot(tt,!1,K),[,ce,Dt]=ot(tt,!0,K),I=(rt,J=0)=>[Pt+tt*J,Fn(ft,ce,(rt-ct)/(Dt-ct)),rt],T=B-.068*K,G=v?Fn(D-.22,U-.13,K):Fn(D-.46,U-.16,K),X=[I(ct),I(ct+.069),I(T-.048),I(T+.048)];if(v||x){let rt=h?1.05:x?.71:1.27;X.push(I(rt-.04),I(rt+.04))}return X.push(I(Math.max(X.at(-1)[2]+.035,G)),I(Dt)),X});for(let K=1;K<it[0].length;K++){let Pt=K===1||K===it[0].length-1;_n(R,Pt?S:K%2?Ws:kd,it.map(ft=>ft.slice(K-1,K+1)))}let W=h||g?He:on;for(let K of[it[0],it.at(-1)])Gt(R,W,K[0],K.at(-1),.012);for(let K=1;K<et.length;K++)for(let Pt of[0,-1])Gt(R,S,it[K-1].at(Pt),it[K].at(Pt),.019);if(u||f){Gt(R,He,[tt*(z-.09),r+.037,P+.1],[tt*(z-.09),r+.037,U-.11],.024);for(let K of[P+.13,U-.14])at(R,He,tt*(z-.09),r,K,.058,.107,.085)}}let vt=new oe({color:9965852,side:Ze});for(let tt of[-1,1]){let it=tt>0,W=it?M:w,K=ut(c),Pt=(Dt,I,T=0)=>[Dt,I,tt*(c+T)];_n(E,S,Ai(16,Dt=>{let I=2*Dt-1;return[Pt(I*(K-.017),Z),Pt(I*K,W-(x?.044:.083)),Pt(I*(K-.015),W-.034),Pt(I*(K-.059),W+At(I))]}));let ft=Z+(x?.21:.134);if(!x)for(let Dt of[-1,1])_n(E,h?dc:S,Ai(10,I=>{let T=c-.38*I,G=ut(T),X=ft;return[[Dt*(G-.012),X-.115,tt*T],[Dt*(G+.012),X-.079,tt*T],[Dt*(G+.013),X+.082,tt*T],[Dt*(G-.008),X+.129,tt*T]]}));if(yn(E,x?on:h?Zo:S,0,ft,tt*(c-.112),s-F*.68,x?.141:.247,.327,Math.min(.119,F*.76)),(m||h)&&yn(E,He,0,ft,tt*(c-.062),s-F*.58,.052,.246,.024),!it){let Dt=x?.258:u?.267:h?.205:g?.059:f?.118:.149,I=K*(x?.92:u?1.17:f?.86:d?.73:.98),T=W-.127;if(yn(E,He,0,T,-c-.007,I,Dt,.043,.02),x){for(let X=-10;X<=10;X++)at(E,on,X*.041,T,-c-.033,.012,Dt,.015);Gt(E,on,[0,W,-c+.11],[0,W+.105,-c+.11],.01)}let G=x?2:u?3:p?4:1;for(let X=0;X<G;X++)at(E,on,0,T+Dt*(G===1?.32:X/(G-1)-.5),-c-.035,I,u||f?.036:.014,.012);yn(E,He,0,ft,-c-.05,s*(p?.79:d?.52:.64),u?.144:.088,.031,.015);for(let X of[-1,1])at(E,on,0,ft+X*.017,-c-.068,s*.46,.005,.01)}for(let Dt of[-1,1]){let I=it?h?.83:d?.31:f?.38:u?.39:g?.32:.45:u?.585:d?.37:f?.435:.49,T=it?f?.22:g?.119:.165:u||h||x?.174:d?.104:.126,G=x||h||u||g?0:d||f?.065:.03,X=x?.075:p||d?.33:.218,rt=(J,zt,_t,kt)=>{let Xt=[[I*K,0,0],[K-.04,0,.75],[K+.009,.043,.87],[ut(c-X)+.004,X,1]];_n(E,J,Xt.map(([pt,Et,jt])=>[zt,_t].map(qt=>[Dt*(pt+kt*jt),W-.054+G*(jt-.6)-T*qt*(jt===1?.58:1),tt*(c-Et+kt)])))};if(rt(Ws,-.069,1.07,.009),rt(it?vt:A3,0,1,.014),it&&u?(rt(Xs,.24,.38,.018),rt(Xs,.62,.73,.018)):it&&f?rt(Xs,.14,.48,.018):!it&&p?rt(Xs,.72,.82,.018):rt(it?Xs:E3,it?.56:.88,it?.73:1,.018),it){if(h){let J=ot(Dt,!0,.03),zt=ot(Dt,!0,.91);Gt(R,vt,J,zt,.071),Gt(R,Xs,ot(Dt,!0,.35),ot(Dt,!0,.48),.073)}if(x)for(let J of[.55,.7,.85])at(E,on,Dt*K*J,W-.135,c+.024,.012,.171,.016);(u||Dt<0)&&Gt(E,He,[Dt*l*.6,Z,.95*c],[Dt*l*.6,Z,c+.052],.046),at(E,11733261,Dt*l*.66,ft,c+.054,.16,.026,.013)}else for(let J of[.24,.68]){let zt=Dt*K*Fn(I,.95,J);yn(E,Xs,zt,W-.109+G*(J-.6),-c-.022,K*(1-I)*.344,T*.49,.025,.012)}}let ct=u||p?"VW":h||f?"H":m?"Ford":"T",ce=W-.123;ee(E,on,0,ce,tt*(c+.046),.076,.055,.019),we(E,ct,"#15171a","transparent",0,ce,tt*(c+.067),.108,.064).rotation.y=it?0:Math.PI}(u||f||p)&&yn(E,on,0,M-.202,c+.027,ut(c)*(u?1.84:.95),u?.035:.017,.023,.008),(g||d)&&at(E,vt,0,M-.11,c+.008,ut(c)*.94,.083,.037),v&&(yn(R,S,0,Q+.009,U+.063,z*2,.059,.19,.025),Gt(R,He,[0,M+.065,D+.047],[.47,M+.104,D+.033],.014)),at(R,vt,0,Q-.021,U+.065,.35,.024,.026);let L=M-.314;return at(E,He,0,L,c+.059,.395,.18,.025),we(E,"WI  "+i.year,"#18253c","#f5f5ef",0,L,c+.074,.36,.146),we(E,n.split(" ").slice(1).join(" ").toUpperCase(),"#ffffff","transparent",-.46,M-.25,c+.018,x?.48:.259,.046),Jt(E),Jt(R),{root:b,wheels:_,hide:[R],brake(tt){vt.color.setHex(tt?16724004:8918048)}}}function R3(i,t,e){let n=t.id==="crown",s=n?85:t.id==="tempo"?100:140,r=(l,c)=>2.36+4.71*l/c,o=ae(900,360,(l,c,h)=>{if(l.fillStyle="#080c11",l.fillRect(0,0,c,h),l.textAlign="center",l.textBaseline="middle",n){l.fillStyle="#e9e0bc",l.font="bold 35px monospace";for(let u=0;u<=s;u+=5){let f=60+u/s*780;l.fillRect(f,138,4,u%10?20:36),u%10===0&&l.fillText(u,f,99)}l.fillStyle=e,l.fillRect(45,175,810,5),l.fillText("M P H",450,278);return}for(let[u,f,d]of[[207,8,"RPM \xD7 1000"],[693,s,"MPH"]]){let g=f===8?1:20;for(let x=0;x<=f;x+=g/4){let m=r(x,f),p=x%g===0;l.save(),l.translate(u,180),l.rotate(m),l.fillStyle=f===8&&x>=6.5?"#ff4732":p?"#fff":e,l.fillRect(p?132:144,-2,p?25:13,p?6:3),l.restore(),p&&(l.font="bold 30px Arial",l.fillText(x,u+105*Math.cos(m),180+105*Math.sin(m)))}l.lineWidth=6,l.strokeStyle=e,l.beginPath(),l.arc(u,180,164,2.32,7.12),l.stroke(),l.font="bold 20px Arial",l.fillStyle="#d4dfef",l.fillText(d,u,244)}l.fillStyle=e,l.font="bold 31px Arial",l.fillText("P  R  N  D",450,99),l.fillStyle="#25343e",l.fillRect(386,180,128,66),l.fillStyle=e,l.font="bold 25px monospace",l.fillText("E \u25B0\u25B0\u25B0 F",450,213)});te(i,new Pe(.422,.169),new oe({map:o}),0,-.29,-.758);let a=(n?[0]:[-.114,.114]).map(l=>{let c=new ye;c.position.set(l,-.29,-.751),i.add(c);let h=new oe({color:16729895});return n?at(c,h,0,.009,0,.005,.066,.004):(at(c,h,.03,0,0,.071,.003,.003),ee(c,He,0,0,.003,.01,.01,.005)),c});return(l,c)=>{n?a[0].position.x=.366*(Math.min(l/s,1)-.5):(a[0].rotation.z=-r(c,1),a[1].rotation.z=-r(Math.min(l,s),s))}}function Gd(i,t){if(i.dash)return i.dash;let{id:e,width:n}=t,s=new N(...Pi(t)),[,r,,o,,a,,l]=Vd[e],c=e==="crown",h=e==="atlas"||e==="passat",u=e==="element"||e==="odyssey",f=new ye,d=new ye;i.root.add(f),f.position.copy(s);let g=-s.x,x=n/2,m=Hr(c?3616041:e==="odyssey"?4342346:e==="camry"?3356733:u?2698804:1645602,.76,0),p=c?8933422:h?11252406:6317679,v=c?"#fcdfa6":h?"#89ceff":u?"#ff9744":"#96eac7",S=s.z-o;yn(f,m,g,-.557,-.29-S/2,n-.08,.298,S-.48,.068);let b=Math.max(t.height-s.y-.05,(s.z-a)*.515);yn(f,m,g,b+.082,a-s.z,n*.99,.185,.101,.023),_n(f,m,Ai(16,_=>{let w=2*_-1,y=g+w*(x-.033);return[[y,r-s.y+.046,-S-.018],[y,-.284,-.94],[y,-.326,-.81],[y,-.409,-.73]]}));for(let _ of[-1,1])Gt(f,He,[g+_*.08,-.277,-.937],[g+_*.57,-.277,-.937],.009);for(let _ of[-1,1]){let w=[g+_*(x-.06),r-s.y+.036,-S],y=[g+_*x*l,b+.02,a-s.z];Gt(f,m,w,y,.035),Gt(f,He,[g+_*(x-.04),-.27,-S],[g+_*(x-.04),-.27,.23],.064),at(f,m,g+_*(x-.04),-.59,-.36,.086,.56,1.12)}yn(f,m,g,-.53,-.671,n-.06,.286,.225,.052),at(f,p,g,-.421,-.55,n-.1,c?.082:.02,.02),yn(f,m,0,-.303,-.846,.504,.22,.156,c?.023:.068),yn(f,He,0,-.294,-.778,.451,.19,.032,.015);let E=R3(f,t,v);for(let _ of[g-.083,g+.083,-.326]){if(e==="element"){Gt(f,on,[_,-.384,-.59],[_,-.384,-.527],.072),Gt(f,He,[_,-.384,-.528],[_,-.384,-.52],.062);for(let w=-2;w<=2;w++)at(f,Zo,_,-.384+w*.019,-.512,.113-.009*w*w,.009,.009);continue}yn(f,p,_,-.39,-.547,.147,.091,.035,.013),at(f,He,_,-.39,-.525,.136,.078,.014);for(let w=-2;w<=2;w++)at(f,Zo,_,-.39+w*.013,-.515,.125,.005,.009);at(f,on,_,-.39,-.508,.034,.007,.007)}yn(f,He,g,-.482,-.543,.317,.158,.059,.021),we(f,c?"FM  98.5":t.name.split(" ")[1].toUpperCase(),v,"#111822",g,-.463,-.509,.187,.044);for(let _ of[-1,1])Gt(f,on,[g+_*.126,-.465,-.515],[g+_*.126,-.465,-.496],.018);let R=new ye;f.add(R),R.rotation.x=-.21,R.position.set(0,-.297,-.554),R.add(d),te(d,new li(.183,c?.014:.019,12,64),m);for(let _ of[-1,1]){if(at(d,m,_*.115,-.002,0,.128,.052,.036).rotation.z=_*.12,at(d,p,_*.12,-.018,.02,.106,.009,.007).rotation.z=_*.12,h||u)for(let w=-1;w<=1;w++)at(d,Zo,_*(.12+w*.017),.003,.022,.014,.016,.006);Gt(R,He,[_*.036,0,-.106],[_*.214,.035,-.082],.012)}if(!c){let _=h?.031:u?.055:.069;for(let w of[-1,1])at(d,h?p:m,w*_,-.103,0,.036,.141,.03).rotation.z=w*_*5}return yn(d,m,0,-.014,.004,c?.224:.169,c?.068:.122,.057,.026),ee(d,on,0,0,.031,.035,.021,.004),we(d,h?"VW":u?"H":e==="camry"?"T":"Ford","#17212e","transparent",0,0,.036,.056,.025),Jt(d),Jt(f),{group:f,eye:s,update(_,w,y,M){d.rotation.z=-M*.97,E(w,y)}}}var an=5.85,su=[[0,13,an],[310,17,an],[440,16,13],[530,18,21],[625,25,31],[720,49,38],[800,30,27],[920,14,19],[1080,16,25],[1160,46,38],[1240,26,28],[1370,17,28],[1530,13,13],[1640,15,16],[1800,14,12],[2050,13,12],[2250,14,17],[2300,20,22],[2360,17,54],[2430,19,27],[2550,14,17],[2600,12,12],[2660,16,38],[2720,18,28],[2820,19,23],[2930,36,31],[3040,22,24],[3230,16,17],[3315,17,43],[3380,15,27],[3430,12,13],[3510,29,23],[3660,41,32],[3840,39,32],[3980,18,22],[4140,14,14],[4340,23,27],[4450,13,14],[4650,10,11],[4960,11,12],[5100,13,12],[5190,44,16],[5280,22,12],[5420,12,16],[5550,16,34],[5640,20,32],[5750,19,25],[5840,43,30],[5920,22,17],[6030,15,14],[6160,12,an],[6300,12,an],[be,13,an]];function fn(i,t){if(t>0&&ou(di(i)))return an;let e=Rn(i),n=su.findIndex(a=>a[0]>e),s=t<0?1:2,r=su[n-1],o=su[n];return Kn(r[s],o[s],(e-r[0])/(o[0]-r[0]))}var di=i=>Rn(i+be/2)-be/2,Re=i=>(i=me(i,0,1),i*i*(3-2*i)),qd=i=>3+11*Re((i+545)/146)*Re((531-i)/170),ou=i=>i>=-398&&i<=348,au=i=>i>=-541&&i<=520;function Ys(i){let t=ds(i);return Kn(t,20.56,Re((i+545)/146)*Re((529-i)/180))}var Bn=5,ne=521,Ei=-1300,Ri=-1800,Je=new Float32Array(ne*ne),qs=new Float32Array(ne*ne).fill(9999),ru=new Float32Array(ne*ne),Yd=(i,t)=>Math.round((t-Ri)/Bn)*ne+Math.round((i-Ei)/Bn),Hd=(i,t,e,n,s,r)=>Math.exp(-(((i-e)/s)**2+((t-n)/r)**2)),Wd=!1;function C3(){if(Wd)return;Wd=!0;for(let e=0;e<be;e+=4){let{p:n,right:s}=ge(e),r=Yd(n.x,n.z);for(let o=-38;o<=38;o++)for(let a=-38;a<=38;a++){let l=r+o*ne+a,c=Ei+l%ne*Bn-n.x,h=Ri+(l/ne|0)*Bn-n.z,u=c*c+h*h;if(u>=qs[l]**2)continue;let f=Math.sqrt(u),d=Math.sign(c*s.x+h*s.z);qs[l]=f,ru[l]=e;let g=fn(e,d)+6,x=Re((f-g)/37)*3.2;e>2170&&e<2640&&d>0&&(x+=10*Re((f-g)/47)),e>4340&&e<5290&&d>0&&(x+=15*Re((f-g)/60)),e>3400&&e<4e3&&d<0&&(x+=6*Re((f-g)/45)),Math.abs(di(e))<520&&d>0&&(x=0),e>2750&&e<3390&&d>0&&(x*=.25),Je[l]=n.y+x}}let i=new Float32Array(ne*ne),t=Je.slice();for(let e=0;e<ne*ne;e++){let n=Ei+e%ne*Bn,s=Ri+(e/ne|0)*Bn,o=24+(7*Math.sin(n*.021+s*.009)+5*Math.cos(n*.033-s*.018)+7*Math.sin(s*.035))+14*Hd(n,s,-420,-65,450,280)-20*Hd(n,s,350,-896,720,420);Je[e]=Kn(Je[e],o,Re((qs[e]-72)/115)),i[e]=Je[e]}for(let e=0;e<56;e++){for(let n=ne+1;n<ne*(ne-1)-1;n++){let s=Re((qs[n]-9)/38);s&&(i[n]=Kn(Je[n],(Je[n-1]+Je[n+1]+Je[n+ne]+Je[n-ne])*.25,s))}Je.set(i)}for(let e=0;e<ne*ne;e++){if(qs[e]<70){let s=ru[e],r=ge(s),o=Ei+e%ne*Bn-r.p.x,a=Ri+(e/ne|0)*Bn-r.p.z,l=Math.sign(o*r.right.x+a*r.right.z),c=l>0&&au(di(s))?Math.max(22,fn(s,l)):fn(s,l),h=Re((qs[e]-c-3)/14);Je[e]=Kn(t[e]-.37,Je[e]-.12,h)}let n=Math.min(e%ne,ne-e%ne-1,e/ne|0,ne-1-(e/ne|0));Je[e]=Kn(-23,Je[e],Re(n/34))}}function On(i,t){let e=me((i-Ei)/Bn,0,ne-1.001),n=me((t-Ri)/Bn,0,ne-1.001),s=Math.floor(e),r=Math.floor(n),o=r*ne+s,a=e-s,l=n-r;return a+l<=1?Je[o]*(1-a-l)+Je[o+1]*a+Je[o+ne]*l:Je[o+ne+1]*(a+l-1)+Je[o+ne]*(1-a)+Je[o+1]*(1-l)}var Zd=[[[720,-950],[885,-720],[917,-386],[905,100],[858,216],[522,274],[0,283],[-820,278],[-960,162]],[[-980,180],[-954,-390],[-919,-651],[-900,-1240]],[[870,117],[630,113],[378,122],[300,54],[285,-117],[370,-150],[502,-178],[570,-271],[554,-438],[493,-511],[440,-524],[425,-646],[354,-695]],[[-880,-538],[-648,-590],[-423,-564],[-236,-516],[-212,-400],[-188,-268],[-121,-196],[0,-139],[285,-117]],[[-746,-278],[-584,-268],[-432,-211],[-386,-99],[-258,-92],[-60,-123],[160,-145],[283,-201],[318,-295],[372,-330],[418,-450]],[[-236,-516],[-192,-670],[-195,-779],[-193,-913],[-174,-1046],[-193,-1181]],[[-361,-902],[-308,-830],[-194,-854],[-44,-933],[26,-901],[92,-799]],[[-800,88],[-551,114],[-250,126],[-213,57],[-8,64],[124,75],[287,54]],[[-453,95],[-524,27],[-560,-160],[-581,-265]],[[-328,-27],[-329,-121],[-210,-132],[-210,-21]],[[476,-63],[639,-102],[775,-90],[873,29]]],Xd=[[-300,-127,495,102],[-238,-176,235,55],[-57,-203,92,38],[161,-105,101,80],[471,-107,103,68],[511,-302,36,38],[13,-708,145,50]],pc=[[42,-846],[10,-875],[-24,-900],[-51,-918],[-62,-901],[-22,-851],[37,-793],[66,-757],[102,-739],[147,-737],[171,-755],[157,-775],[109,-775],[81,-788],[85,-810],[103,-827],[121,-807],[155,-794],[187,-789],[207,-811],[184,-834],[142,-863],[113,-878],[87,-870],[71,-885],[86,-907],[68,-923],[44,-917],[53,-882],[63,-858],[46,-839],[10,-820]];function I3(i,t){for(let e of Zd)for(let n=1;n<e.length;n++){let[s,r]=e[n-1],o=e[n][0]-s,a=e[n][1]-r,l=me(((i-s)*o+(t-r)*a)/(o*o+a*a),0,1);if((s+l*o-i)**2+(r+l*a-t)**2<81)return!0}return!1}function Jd(i){C3();let t=En(1839),e=[];for(let l=-1430;l<400;l+=9)for(let c=-1070;c<1070;c+=9){let h=c+t()*8,u=l+t()*8,f=Yd(h,u),d=qs[f],g=ru[f],x=t();if(d<fn(g,1)&&d<fn(g,-1))continue;let m=ge(g),p=(h-m.p.x)*m.right.x+(u-m.p.z)*m.right.z>0?1:-1;if(d<fn(g,p)+7||h>-490&&h<306&&u>-240&&u<72||h>260&&h<750&&u>-432&&u<145||h>-160&&h<290&&u<-541&&u>-962||h<-472&&u<-65&&u>-436&&h>-723&&t()>.08||Xd.some(([E,R,_,w])=>h>E-8&&h<E+_+8&&u>R-8&&u<R+w+8))continue;let v=g>4370&&g<5360||g>3490&&g<4230&&p<0||g>1690&&g<2190&&p>0,S=Math.sin(h*.029+u*.018)+Math.sin(u*.047)+Math.cos(h*.056-u*.008),b=d<82&&(g<850||g>5550||g>1040&&g<1630||g>2190&&g<3530||g>3540&&g<4050&&p>0);x>(v&&d<146?.9:b?.035:S>.1?.77:.065)||I3(h,u)||d<62&&[702,1165,2358,2908,3314,5839].some(E=>Math.abs(E-g)<80)||g>5050&&g<5350&&d<fn(g,p)+22||e.push({x:h,z:u,h:10+t()*12,tint:.65+t()*.49})}let n=(ne-1)*Bn,s=ae(3072,3072,(l,c)=>{l.scale(c/n,c/n),l.translate(-Ei,-Ri),l.fillStyle="#849846",l.fillRect(Ei,Ri,n,n);for(let u=0;u<36e3;u++)l.fillStyle=t()<.5?"#62713924":"#b5b96920",l.beginPath(),l.ellipse(Ei+t()*n,Ri+t()*n,5+t()*23,5+t()*18,0,0,6.29),l.fill();l.lineJoin="round",l.lineCap="round";function h(u,f,d){l.lineWidth=f,l.strokeStyle=d,l.beginPath(),u.forEach(([g,x])=>l.lineTo(g,x)),l.stroke()}for(let u of Zd)h(u,9,"#a7a28b"),h(u,6.5,"#797973");for(let[u,f,d,g]of Xd){l.fillStyle="#818182",l.fillRect(u,f,d,g);for(let x=u+5;x<u+d;x+=6)l.fillStyle="#cccac1",l.fillRect(x,f+2,.55,11),l.fillRect(x,f+g-13,.55,11)}h([...pc,pc[0]],10,"#c7baa3"),h([...pc,pc[0]],7,"#545553");for(let{x:u,z:f,h:d}of e)l.fillStyle="#19241169",l.beginPath(),l.ellipse(u+4,f+3,d*.52,d*.37,.5,0,6.29),l.fill()});s.flipY=!1;let r=new Pe(n,n,ne-1,ne-1);r.rotateX(-Math.PI/2),r.translate(Ei+n/2,0,Ri+n/2);for(let l=0;l<ne*ne;l++)r.attributes.position.setY(l,Je[l]),r.attributes.uv.setY(l,(l/ne|0)/(ne-1));r.computeVertexNormals();let o=new Mi({map:s});for(let l=0;l<ne-1;l+=65)for(let c=0;c<ne-1;c+=65){let h=new ke,u=[];for(let f of["position","normal","uv"])h.setAttribute(f,r.attributes[f]);for(let f=l;f<l+65;f++)for(let d=c;d<c+65;d++){let g=f*ne+d;u.push(g,g+ne,g+1,g+ne,g+ne+1,g+1)}h.setIndex(u),h.boundingSphere=new yi(new N(Ei+(c+32.5)*Bn,20,Ri+(l+32.5)*Bn),241),te(i,h,o)}let a=te(i,new Pe(16e3,16e3),new oe({color:7439180}),0,-23,0);return a.rotation.x=-Math.PI/2,a.userData.ground=!0,e}var mc=(i,t)=>[[645,810,-1],[1115,1243,-1],[2298,2416,1],[2614,2724,1],[2890,3e3,-1],[3260,3371,1],[3500,3912,-1],[5140,5260,-1],[5794,5930,-1]].some(([e,n,s])=>s===t&&i>=e&&i<n);var zn=-106,lu=16.35,cu=4.2,P3=22.352;function $d(i,t){let e=i.player;if(i.inPit||e.crash>0||t<-629||t>-480)return;let n=t>=-540&&e.x>Vs(e.s)&&e.steer>.35;!i.pitRequested&&!n||(i.inPit=!0,i.pitRequested=!1,i.entryX=e.x,i.entryAt=t,i.pitShift=0,i.serviced=!1,i.service=0)}function Kd(i,t,e){let n=i.player,s=n.v;t<348&&(n.v=Math.min(n.v,Math.sqrt(P3**2+Math.max(0,-398-t)*46)));let r=zn-t;i.serviced||(n.v=Math.min(n.v,Math.sqrt(20*Math.max(0,r))),r<=n.v*e+.001&&(n.s+=r,n.v=0,i.service+=e,i.service>=cu&&(i.serviced=!0,i.service=0,n.wear=0,n.damage=0,i.stops++))),n.braking=n.braking||s>n.v||i.service>0;let o=Re((t-i.entryAt)/(-420-i.entryAt)),a=Re((t-zn+43)/39)*Re((zn+42-t)/38);i.pitShift=me(i.pitShift+n.steer*e*Math.min(4,n.v*.24),-3.4,2.6);let l=qd(t)+i.pitShift*Re((t+399)/46)*Re((355-t)/46),c=n.x;n.x=Kn(i.entryX,Kn(l,lu,a),o),n.side=(n.x-c)/e,n.steer*=1-a,t>=533&&(i.inPit=!1)}var jd=16740352,dn=1119519,hu=4212304;function Qd(i=!1,t=!1,e=16740352){let n=new ye,s=new ye,r=new ye;n.add(s,r);let o=i?.43:.92;for(let l of[-1,1]){let c=l*.135,h=[c,i?.13:.51,i?.25:.042],u=[c,.09,i?-.21:l*.08];Gt(s,dn,[c,o,0],h,.104),Gt(s,dn,h,u,.087),ee(s,hu,...h,.101,.107,.108),at(s,dn,c,.067,u[2]+.046,.17,.125,.31),at(s,e,c,.044,u[2]+.046,.176,.022,.317)}let a=new ye;a.position.y=o,n.add(a),a.rotation.x=i?.32:.015,ee(a,dn,0,.209,0,.245,.345,.162),ee(a,e,0,.36,0,.269,.214,.179),at(a,dn,0,.15,0,.436,.068,.31);for(let l of[-1,1]){let c=[l*.242,.418,0],h=[l*.307,.16,.107],u=[l*.127,.125,.27];if(i&&(h[1]=.237,h[2]=.23,u[1]=.13,u[2]=.44),t&&l===1){r.position.set(...c),a.add(r),Gt(r,e,[0,0,0],[.24,.08,0],.082),Gt(r,dn,[.24,.08,0],[.32,.375,.05],.065),ee(r,e,.32,.402,.05,.068,.105,.07);continue}Gt(a,e,c,h,.083),ee(a,e,...c,.089,.089,.092),Gt(a,dn,h,u,.071),ee(a,dn,...u,.073,.069,.09)}ee(a,dn,0,.561,0,.126,.12,.12),ee(a,e,0,.719,.014,.166,.192,.175),ee(a,dn,0,.724,.052,.17,.115,.168),ee(a,2576489,0,.743,.082,.151,.065,.145),ee(a,e,0,.623,.094,.137,.064,.111);for(let l of[-1,1])ee(a,dn,l*.16,.703,0,.037,.08,.073);return at(a,dn,0,.898,.018,.055,.024,.126),i&&(at(a,hu,0,.114,.5,.285,.13,.28),Gt(a,dn,[0,.11,.55],[0,.11,.79],.056)),Jt(s),Jt(a),Jt(r),{g:n,arm:r,body:a}}function tp(i,t,e){let n=e.id==="redbull"?1061783:jd,s=new ye;Os(s,ge(zn,lu)),i.add(s);let r=Qd(!1,!0,n);s.add(r.g);let o=new ye;s.add(o),Gt(o,dn,[0,.1,0],[0,2.16,0],.028),at(o,dn,0,2.22,0,1.17,.81,.07);let a=[(e.number||81)+"  PIT","STOP","GO"].map((u,f)=>we(o,u,"#fff",["#dc5300","#c91319","#008e46"][f],0,2.22,.04,1.04,.65)),l=new ye;s.add(l),at(l,hu,0,.05,-2.82,.45,.09,.86),Gt(l,dn,[0,.075,-3.07],[.5,1.02,-4.23],.047);for(let u of[-.24,.24])Gt(l,dn,[u-.055,.104,-3],[u+.055,.104,-3],.106);let c=at(l,jd,0,.08,-2.54,.38,.06,.24),h=t.wheels.map(u=>{let f=Qd(!0,!1,n),d=u.clone(),{x:g,z:x}=u.position,m=Math.sign(g);return f.g.rotation.y=-m*Math.PI/2,s.add(f.g,d),{crew:f,spare:d,wheel:u,x:g,z:x,side:m}});return u=>{if(u.flight){s.visible=!1;return}let f=u.player,d=di(f.s)-zn,g=u.service;if(s.visible=u.inPit&&Math.abs(d)<175,!s.visible){for(let{wheel:v,x:S,z:b}of h)v.position.set(S,v.position.y,b);return}let x=u.serviced?Re(d/5):0,m=u.serviced?1:Re((g-3.15)/.85);r.g.position.set(.63+1.96*m,0,-4.4),r.arm.rotation.z=m?1.15:g?.64:Math.sin(u.time*7)*.85+.44,o.position.set(2.58*m,0,-4),a.forEach((v,S)=>v.visible=S===(m>.95?2:g?1:0));let p=Re((g-.08)/.44)*(1-Re((g-3.1)/.46));t.root.position.y+=p*.14,c.position.y=.08+p*.14,l.position.x=2.57*Re((m-.32)/.68),l.position.z=(u.spec.year?2.54-u.spec.length/2:0)-.58*(1-Re(g/.25)+Re((g-3.41)/.25));for(let{crew:v,spare:S,wheel:b,x:E,z:R,side:_}of h){let w=Re((g-.65)/.74),y=u.serviced?1:Re((g-1.39)/.84),M=Re((g-2.23)/.78),A=w-M;v.g.position.set(_*(1.64+.58*A+.66*m),0,R+.06),v.body.rotation.x=.32+.19*A-.24*m,b.position.x=E+_*.66*A;let D=1.02*Math.min(y,1-y);b.position.z=R+Math.sign(R)*(y<.5?D:-D),S.position.set(E+_*.66,b.position.y+.14*p,R+Math.sign(R)*(y<.5?D-1.02:1.02-D)),S.rotation.x=y*2.76,S.visible=x<.9}}}function uu(i){return Math.asin(me(i.side/Math.max(1,i.v),-.95,.95))+(i.slip??0)}function ep({player:i,inPit:t,spec:e},n,s){let r=ge(i.s,i.x),o=s<1.17,a=!!e?.year,l;if(n){let d=r.right.clone().cross(r.dir),[g,x,m]=a?Pi(e):[0,1.098,-.035];l=r.p.addScaledVector(d,x).addScaledVector(r.dir,-m).addScaledVector(r.right,g)}else{let d=(o?8.6:6.85)+(a?e.height-.76:0);l=ge(i.s-d,i.x*(t?1:.95)).p,l.y+=a?e.height+1.65:2.52}let c=ge(i.s+(n?13:7.8),i.x*(t?1:.91)).p;if(t)c.addScaledVector(r.right,i.side*.058+(a&&n?Pi(e)[0]:0));else{let d=uu(i);n?c.copy(r.p).addScaledVector(r.dir,13*Math.cos(d)).addScaledVector(r.right,13*Math.sin(d)):c.addScaledVector(r.right,7*Math.sin(d))}let h=(ge(i.s+21).p.y-ge(i.s-15).p.y)/36,u=(n?-.095:a?-.193:-.143)+h*(n?.45:.32);c.y=l.y+Math.hypot(c.x-l.x,c.z-l.z)*u;let f=(n?69:51)+(o?10:0)+i.v*.052;return{pos:l,aim:c,fov:f}}var L3=[[521,-34,86,13,6],[558,-370,32,23,8],[524,-331,20,12,5,3234627],[22,-81,34,21,7],[-45,-74,21,14,4,9258289],[-218,-165,32,49,7],[-278,-48,37,14,5],[367,-415,27,16,6,4812359],[722,-181,27,14,5],[714,-272,28,19,6],...Array.from({length:8},(i,t)=>[-99-t*11,48,8,11,4,8869698])];function np(i,t){let e=En(12321),n=6383218,s=12105390,r=2703442,o=15790061,a=2303530,l=[16119016,3164795,13055521,15963928,3749697,4355444,15263713],c=()=>l[Math.floor(e()*l.length)],h=new Map,u=new Qe;function f(_,w,y,M,A,D,P,U=0){let O=Math.floor(_/190)+":"+Math.floor(y/190);h.has(O)||h.set(O,[]),u.position.set(_,w,y),u.rotation.y=U,u.scale.set(M,A,D),u.updateMatrix(),h.get(O).push([u.matrix.clone(),P])}function d(_,w,y,M,A,D,P){let{p:U,right:O}=ge(_,w);f(U.x,U.y+y,U.z,M,A,D,P,Math.atan2(-O.z,O.x))}function g(_,w,y,M,A=27,D=!1){let P=t(_);for(let U of[-1,1]){let O=U*A*.5;at(P,s,O,3,0,2.2,7,8),at(P,s,O+U*3.6,2.68,0,6,7,7.4),at(P,6717753,O+U*8,2.4,0,11,6,10).rotation.z=-U*.4}at(P,n,0,6.66,0,A+7,2.55,8),at(P,o,0,8,0,A+7,.18,8.4);for(let U of[-1,1]){we(P,w,M,y,0,6.67,U*4.03,A+6.98,2.58).rotation.y=U===1?0:Math.PI,at(P,n,0,8.9,3.6*U,A+7,.11,.1);for(let O=-A/2;O<A/2;O+=3)at(P,n,O,8.5,3.6*U,.1,.9,.1)}if(D){at(P,16300580,-1,10.74,0,16,3.52,2.65),we(P,"SARGENTO","#fff0a8","#291710",-1,10.7,1.36,10,2.5),at(P,15381287,8.6,10,0,3.12,3,2.65),at(P,r,9.14,10.64,0,2.11,1.16,2.72);for(let U of[-7.9,-6.6,5.6,6.8,9.52])Gt(P,a,[U,8.68,-1.3],[U,8.68,1.3],.65)}Jt(P)}g(1530,"WE\u2019RE REAL CHEESE PEOPLE","#251c13","#ffda52",30,!0),g(2594,"C O R V E T T E","#19202a","#ffffff",26),g(3432,"ROAD  AMERICA    /    CAROUSEL","#1d4634","#ffffff",27),g(4145,"M I S S I O N","#af2220","#fff3dc",30);let x=t(be-292);for(let _ of[-12,an+.22,24])at(x,s,_,3,0,_===an+.22?.42:1.8,7,6);at(x,n,6,6.82,0,39,2.47,6),at(x,o,6,8.12,0,40,.17,6.1);for(let _ of[-1,1])we(x,"ROAD AMERICA","#191b20","#ffffff",-2.3,6.82,3.02*_,20,2.48).rotation.y=_===1?0:Math.PI,we(x,"RA   /   ELKHART LAKE","#fff","#151619",16,6.82,3.02*_,16.5,2.48).rotation.y=_===1?0:Math.PI;Jt(x);let m=t(-28);at(m,s,-23,5,0,13,11,59);for(let _=0;_<3;_++){at(m,r,-22,4.5+3.7*_,0,15,2.7,61),at(m,14802648,-22,6+3.7*_,0,16,.73,62);for(let w=-29;w<31;w+=4)at(m,n,-14.44,4.5+3.7*_,w,.25,2.7,.16)}at(m,11777459,-22,14,0,17,.53,63),we(m,"ROAD AMERICA","#fafafa","#26262b",-22,9.2,31.14,14,2.4),Jt(m);let p=t(0);for(let _ of[-1.5,1.5])at(p,a,-13,4,_,.56,8,.52),Gt(p,n,[-13,2.3,_],[-6.5,6.25,_],.2);at(p,o,-9.4,6.6,0,10,1.53,4),we(p,"ROAD AMERICA","#222","#eee",-9.4,6.6,2.02,10,1.53),at(p,n,-9.4,8.26,0,10,.08,4.1);for(let _=0;_<=6;_++)at(p,n,-14+_*1.54,7.8,1.99,.082,1,.092);Jt(p);for(let _=-202;_<=265;_+=12){let w=_===zn?16740352:c();if(_!==zn)for(let y=0;y<3;y++){let M=_-2+y*1.8,A=19.35+e()*.3;for(let D of[-1,1])d(M+D*.13,A,.43,.21,.78,.18,w),d(M+D*.13,A-.062,.09,.33,.18,.205,a),d(M+D*.31,A-.04,1.2,.19,.48,.14,w),d(M+D*.31,A-.16,.99,.26,.16,.14,a);d(M,A,1.13,.33,.69,.49,w),d(M,A,1.31,.346,.066,.505,o),d(M,A,1.656,.31,.35,.307,a),d(M,A-.155,1.666,.037,.108,.28,r)}if(_===zn){let y=t(_),M=we(y,"81   /   PIASTRI","#151515","#ff7800",19.14,3.02,0,7.6,.53);M.rotation.y=-Math.PI/2,i.userData.pitBoard=M.material.map;for(let A of[-1,1])at(y,16741888,16,.032,A*3.17,5.7,.025,.14)}d(_,19.42,.015,2.18,.015,8.47,4737358),d(_,23,1.38,4.2,2.82,9.7,a),d(_,22,2.98,5.6,.32,10.46,w),d(_,22.4,1.86,3.55,1.32,8.86,r),d(_,20.51,2.59,.08,.34,9.1,w),d(_+4,20.5,2.16,.1,4.42,.1,n),d(_+4,19.84,4.22,1.58,.61,.18,w);for(let y of[-1,1]){let M=t(_+4*y);for(let A=0;A<3;A++)Gt(M,a,[18.71,A*.295,0],[18.71,A*.295+.28,0],.37),Gt(M,n,[18.71,A*.295+.28,0],[18.71,A*.295+.29,0],.208);Jt(M)}}for(let _ of[-397,346]){let w=t(_);at(w,16222481,an+.22,.59,0,.74,1.18,2.5),at(w,n,20.8,1.9,0,.22,3.8,.22),we(w,_<0?"PIT IN    50":"PIT OUT","#fff","#00653b",20.8,3.24,.2,4.4,1.38),Jt(w)}let v=t(-541);at(v,n,10.7,1,0,.16,2,.16),we(v,"PIT  \u2197","#fff","#167040",10.7,1.97,.15,3.75,1.42),Jt(v);for(let _=-175;_<220;_+=24)d(_,28,5.38,.16,11,.16,n),d(_,28,11,.94,.51,1.05,o);function S(_,w,y,M,A,D=n){let P=On(_,w);f(_,P+A/2-1,w,y,A+2,M,s),f(_,P+A-.99,w,y+.12,1.2,M+.16,r),f(_,P+A,w,y+1,.58,M+1,D);for(let U=0;U<y-5;U+=9)f(_-y/2+U+4,P+1.47,w+M*.5,5.8,3.2,.22,n)}for(let _ of L3)S(..._);function b(_,w,y){let M=On(_,w);for(let A of[-2.4,2.4])for(let D of[-2.4,2.4])f(_+A,M+1.02,w+D,.09,3.35,.09,n);for(let A=0;A<5;A++)f(_,M+2.65+A*.23,w,5.45-A,.24,5.45-A,y);f(_,M+.46,w,1.6,.18,3,n)}for(let[_,w,y,M]of[[70,-1,34,8],[660,1,44,7],[1150,-1,65,6],[2354,1,83,3],[2440,1,49,7],[3320,1,61,6],[5770,-1,64,7]])for(let A=0;A<M;A++){let D=ge(_+10*A,w*(y+e()*3)).p;b(D.x,D.z,e()>.42?o:c())}for(let[_,w,y]of[[2405,-1,7],[2410,1,31],[604,1,7],[220,-1,17]])for(let M=0;M<160;M++){let A=_+e()*95,{p:D}=ge(A,w*(fn(A,w)+y+e()*15)),P=On(D.x,D.z),U=c();for(let O of[-1,1])f(D.x+.123*O,P+.355,D.z,.17,.71,.24,4278617);f(D.x,P+1.054,D.z,.526,.742,.331,U),f(D.x,P+1.55,D.z,.265,.29,.27,12883829),f(D.x,P+1.708,D.z,.29,.094,.32,U)}for(let[_,w,y]of[[-290,-34,78],[-176,-118,58],[-236,-167,26],[166,-71,19],[479,-73,20],[-291,72,44],[154,78,37]])for(let M=0;M<y;M++){if(e()<.33)continue;let A=_+3.57*M,D=w+e(),P=On(A,D),U=c();f(A,P+.5,D,1.94,1.04,4.62,U),f(A,P+1.21,D,1.81,.53,2.64,r),f(A,P+1.52,D,1.8,.1,2.45,U)}function E(_,w,y=o){let M=On(_,w);f(_,M+1.32,w,3.25,3,9,y),f(_,M+1.94,w,3.33,.86,8.79,r),f(_,M+2.98,w,2,.45,2.2,12172472),f(_+2.86,M+2.35,w,2.9,.18,6.35,c())}for(let _=-288;_<186;_+=10)for(let w of[-110,-87,-54])_>-66&&_<49||_<-249&&w===-54||e()<.22||E(_,w,e()<.6?o:c());for(let[_,w,y,M]of[[100,-1,40,13],[610,1,62,10],[1220,-1,56,9],[1420,-1,36,12],[1860,-1,31,13],[2970,1,63,8],[3330,1,78,7],[5870,-1,75,5]])for(let A=0;A<M;A++){let D=ge(_+A*13,w*y).p;E(D.x,D.z)}function R(_,w,y,M,A=8,D=!1){for(let P=0;P<y;P++){let U=_+(P-(y-1)/2)*23,O=fn(U,w)+A,F=ge(U,w*O),B=Math.atan2(-F.right.z,F.right.x),z=On(F.p.x,F.p.z);for(let Z=0;Z<M;Z++){let $=F.p.clone().addScaledVector(F.right,w*Z*.91),gt=Math.max(z+Z*.54,On($.x,$.z)+Z*.25)+.55;f($.x,gt-.12,$.z,.94,.27,21.4,D?12036504:12830406,B);for(let ut=-10;ut<=10;ut+=2.5)f($.x+ut*F.dir.x,gt/2+z/2-1,$.z+ut*F.dir.z,.2,gt-z+2,.16,n,B);for(let ut=-10;ut<10;ut+=.65)if(e()<.73){let Ut=$.x+F.dir.x*ut,Ot=$.z+F.dir.z*ut;f(Ut,gt+.34,Ot,.38,.69,.43,c(),B),f(Ut,gt+.794,Ot,.24,.24,.23,e()<.6?12552553:8805446,B)}}}}R(103,-1,5,7,5),R(229,-1,4,6,6),R(641,-1,2,8,9),R(726,1,2,5,7),R(1112,-1,2,6),R(2279,1,3,10,6),R(2360,1,3,11,9),R(2490,1,4,6,14,!0),R(2884,-1,2,6,7),R(3520,1,2,5,5),R(5127,1,2,7,7,!0),R(5250,1,2,7,6,!0);for(let[_,w]of[[675,-1],[1170,-1],[2352,1],[2488,1],[2930,1],[5184,-1]]){let y=ge(_,w*(fn(_,w)+15)).p,M=new ye;M.position.set(y.x,On(y.x,y.z),y.z),i.add(M);let A=ge(_-62).p;M.rotation.y=Math.atan2(A.x-y.x,A.z-y.z),at(M,n,0,3,0,.73,14,.73),at(M,a,0,9.9,0,10,6,.5),we(M,"RA","#fff","#263846",0,9.9,.26,9.5,5.52),Jt(M)}for(let _ of h.values()){let w=new Es(new An,new Mi,_.length);_.forEach(([y,M],A)=>{w.setMatrixAt(A,y),w.setColorAt(A,new re(M))}),i.add(w)}}function D3(){let i=En(712);function t(n){let s=ae(512,512,(r,o,a)=>{let l=r.createImageData(o,a);for(let c=0;c<o*a;c++){let h=c%o/o,u=(c/o|0)/a,f=i()*17+i()*17-17;n?f+=(h<.5?8:0)+Math.sin(u*80+h*40)*3:f+=10*Math.abs(2*h-1)+Math.sin(h*84)*1.5-14*(Math.exp(-((h-.36)**2)/.002)+Math.exp(-((h-.64)**2)/.002));let d=n?[127,148,67]:[98,98,101];l.data.set([...d.map(g=>g+f),255],c*4)}if(r.putImageData(l,0,0),!n)for(let c=0;c<2200;c++)r.fillStyle="rgba(10,11,13,"+i()*.12+")",r.fillRect(i()*512,i()*512,i()*2,i()*45)});return s.wrapT=s.wrapS=xi,new Mi({map:s,side:Ze})}let e=ae(128,128,(n,s,r)=>{n.strokeStyle="#46474b",n.lineWidth=1.2,n.beginPath();for(let o=-128;o<=256;o+=16)n.moveTo(o,0),n.lineTo(o+128,128),n.moveTo(o,0),n.lineTo(o-128,128);n.stroke(),n.fillStyle="#646569",n.fillRect(0,0,4,r),n.fillRect(0,0,s,3)});return e.wrapT=e.wrapS=xi,{grass:t(!0),road:t(!1),fence:new oe({map:e,side:Ze,transparent:!0,opacity:.69,depthWrite:!1})}}function U3(i){let t=En(i);return ae(384,512,(e,n,s)=>{let r=["#20352a","#26452b","#325830","#416635","#547837","#708f3e","#819e45","#a7b951"];function o(l,c,h,u){e.fillStyle=u,e.beginPath(),e.arc(l,c,h,0,Math.PI*2),e.fill()}e.fillStyle="#473b2b",e.fillRect(184,180,16,332);let a=[];for(let l=0;l<250;l++){let c=t()*6.28,h=Math.sqrt(t()),u=192+Math.sin(c)*h*134,f=202+Math.cos(c)*h*148;a.push({x:u,y:f}),e.strokeStyle="#332e24",e.lineWidth=4,e.beginPath(),e.moveTo(192,240+t()*155),e.lineTo(u,f),e.stroke()}a.sort((l,c)=>c.y-l.y);for(let{x:l,y:c}of a){let h=(1-c/400)*3+l/170+t()*2;for(let u=0;u<105;u++){let f=t()*6.28,d=t()*39,g=Math.sin(f)*d,x=r[me(Math.floor(h-g/17+t()*2-2.5),0,7)];o(l+Math.cos(f)*d,c+g,1.3+t()*5,x)}}})}function N3(i,t){let e=[[],[],[]];for(let{x:n,z:s,h:r,tint:o}of t){let a=new N(n,On(n,s)+r*.5-.55,s);e[Math.floor(r*13)%3].push({p:a,h:r,tint:o})}e.forEach((n,s)=>{let r=new oe({map:U3(409+s),alphaTest:.38,side:Ze});r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <project_vertex>",`
       vec3 center = instanceMatrix[3].xyz;
       vec3 side = vec3(viewMatrix[0].x, 0., viewMatrix[2].x);
       vec3 pos = center + side * position.x * instanceMatrix[0].x +
         mix(vec3(0.,1.,0.), vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y),
           smoothstep(.26,.86,viewMatrix[1].z)) * position.y * instanceMatrix[1].y;
       vec4 mvPosition = viewMatrix * vec4(pos,1.);
       gl_Position = projectionMatrix * mvPosition;
     `)};let o=new Es(new Pe,r,n.length);n.forEach(({p:a,h:l,tint:c},h)=>{o.setMatrixAt(h,new Ie().makeScale(l*.79,l,1).setPosition(a)),o.setColorAt(h,new re(c,c,c))}),i.add(o)})}function F3(i){let{road:t,grass:e,fence:n}=D3(),s=m=>new Mi({color:m,side:Ze}),r=s(16775403),o=s(14166814),a=s(16761895),l=s(12303034),c=s(7501688),h=s(12821115),u=3240,f=be/u,d=[be-292,1530,2594,3432,4145],g=ae(512,512,(m,p,v)=>{let S=En(662);m.fillStyle="white",m.fillRect(0,0,p,v);for(let b=0;b<80;b++){let E=S()*512,R=S()*512;for(let _=0;_<180;_++){let w=S()*6.28,y=S()*44,M=E+Math.cos(w)*y,A=R+Math.sin(w)*y;m.fillStyle="rgba(70,85,116,.26)",m.beginPath(),m.arc(M,A,2+S()*6,0,6.29),m.fill()}}});g.wrapS=g.wrapT=xi;for(let m of[t,e,r,o,a,l,c,h])m.vertexColors=!0,m.onBeforeCompile=p=>{p.uniforms.dapple={value:g},p.vertexShader=`varying vec2 groundPos;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPos=position.xz;`),p.fragmentShader=`varying vec2 groundPos; uniform sampler2D dapple;
`+p.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 d = texture2D(dapple,groundPos*.014).rgb;
      float scale = smoothstep(.2,.8,sin(groundPos.x*.032)+cos(groundPos.y*.071));
      diffuseColor.rgb *= mix(vec3(1.),d,scale*.42);`)};let x=m=>d.some(p=>Math.abs(m-p-3)<3.8)?.52:1;for(let m=0;m<u;m+=81){let p=new Map;for(let v=m;v<m+81;v++){let w=function(B,z,Z,$,gt,ut=12,Ut=1,Ot=z,Ht=$){p.has(B)||p.set(B,{p:[],tex:[],idx:[],rgb:[]});let{p:j,tex:st,idx:At,rgb:et}=p.get(B),Q=j.length/3;for(let[ot,vt,L]of[[b,z,Z],[b,$,gt],[E,Ot,Z],[E,Ht,gt]]){let tt=(ot===b?R:_)*(B===l&&v%3===0?.91:1);et.push(tt,tt,tt);let it=ot.p.x+ot.right.x*vt,W=ot.p.z+ot.right.z*vt;j.push(it,ot.p.y+L,W)}st.push(0,S/ut,Ut,S/ut,0,(S+f)/ut,Ut,(S+f)/ut),At.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)},S=v*f,b=ge(S),E=ge((v+1)*f),R=x(S),_=x(S+f),y=di(S),M=au(y),A=ou(y),D=v%4<2?o:a,P=ds(S),U=ds(S+f),O=Vs(S),F=Vs(S+f);if(w(t,-P,0,P,0,12,1,-U,U),M){let B=Ys(y),z=Ys(y+f);if(w(t,P-.02,.002,B,.002,12,1,U-.02,z),w(r,B-.26,.025,B-.08,.025,12,1,z-.26,z-.08),y>-451&&y<-397){let Z=an-.6+Math.min(3.5,(y+451)*.06);w(e,P,.018,Z,.018,12,1,U,Z+f*.06)}if(A&&(w(l,an,0,an,1.05),w(l,an+.44,0,an+.44,1.05),w(r,an,1.05,an+.44,1.05),w(r,9,.027,9.14,.027),w(r,16,.025,16.16,.025),y>-210&&y<275&&v%6===0)){let Z=p.get(r);w(r,16,.024,20.45,.024);for(let $=Z.p.length-6;$<Z.p.length;$++)Z.p[$]=Z.p[$-6]+(Z.p[$]-Z.p[$-6])*.073}}for(let B of[-1,1]){let z=B*b.k>.004||ge(S-64).k*B<-.007&&Math.abs(b.k)<.006;w(B>0&&M&&!A?a:r,(O-.09)*B,.022,(O+.09)*B,.022,12,1,(F-.09)*B,(F+.09)*B),z&&!(M&&B>0)&&w(D,B*P,.044,B*(P+.92),.09,12,1,B*U,B*(U+.92));let Z=M&&B>0,$=fn(S,B),gt=fn(S+f,B),ut=B*(Z?Ys(y):P-.01),Ut=B*(Z?Ys(y+f):U-.01),Ot=B*(Z?Math.max($,Ys(y)+.26):$),Ht=B*(Z?Math.max(gt,Ys(y+f)+.26):gt),j=!Z&&mc(S,B);j?(w(t,ut,-.009,B*11,-.01,12,1,Ut,B*11),w(h,B*11,-.01,Ot,0,12,1,B*11,Ht)):w(e,ut,-.01,Ot,0,14,Math.abs(Ot-ut)/12,Ut,Ht),w(e,Ot,0,Ot,-1.45,12,1,Ht,Ht),!(Z&&!A)&&(w(l,Ot,-1.06,Ot,1,12,1,Ht,Ht),w(r,Ot,1,Ot+B*.33,1,12,1,Ht,Ht+B*.33),w(l,Ot+B*.33,-.56,Ot+B*.33,1,12,1,Ht+B*.33,Ht+B*.33),w(c,Ot-B*.02,0,Ot-B*.02,.16,12,1,Ht-B*.02,Ht-B*.02),!Z&&(S>1730&&S<2390||S>3080&&S<3320&&B>0||S>5190&&S<5580||S<330&&B<0||j)&&w(n,Ot,1,Ot,3.7,2.7,1,Ht,Ht))}}for(let[v,{p:S,tex:b,idx:E,rgb:R}]of p){let _=new ke;_.setAttribute("position",new pe(S,3)),_.setAttribute("color",new pe(R,3)),_.setAttribute("uv",new pe(b,2)),_.setIndex(E),_.computeVertexNormals(),te(i,_,v)}}}function ip(i){i.background=new re(14280428),i.fog=new _o(14280169,.0026),i.add(new Lo(16775935,11971993,1.85));let t=new Uo(16772306,2.09);t.position.set(-100,120,-60),i.add(t);let e=te(i,new Cs(5500,48,24),new Dn({side:un,depthWrite:!1,vertexShader:"varying vec3 d;void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d;
   float hash(vec2 p){return fract(sin(dot(p,vec2(41.21,9.21)))*12341.1);}
   float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f); vec2 a=floor(p);
   return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),f.x),f.y);}
   void main(){
     vec3 v=normalize(d); float y=max(0.,v.y);
     vec3 c=mix(vec3(.79,.86,.91),vec3(.085,.32,.68),smoothstep(0.,.68,y));
     vec2 p=3.*v.xz/(y+.05);
     float n=noise(p)*.6+noise(2.1*p)*.24+noise(4.3*p)*.11+noise(9.*p)*.05;
     c=mix(c,vec3(1.),smoothstep(.48,.8,n)*smoothstep(.02,.26,y)*.86);
     c+=vec3(1.,.8,.55)*pow(max(0.,dot(v,normalize(vec3(-1.,.42,-.52)))),22.)*.7;
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`}));N3(i,Jd(i)),F3(i);function n(o){let a=new ye;return Os(a,ge(o)),i.add(a),a}np(i,n);for(let o of[0,2,4,5,7,10,11,13]){let{s:a}=Ti[o],l=-Math.sign(ge(a).k);for(let c=1;c<=(o===5?3:5);c++){let h=n(a-42-c*30.48),u=l*Math.min(9.4,fn(a-42-c*30.48,l)-1.3);at(h,7435897,u,.65,-.1,.12,1.3,.12),we(h,String(c),"#111318","#fffdf1",u,1.8,0,1.55,1.67)}}for(let o=0;o<14;o++){let a=Ti[o],l=n(a.s-12);at(l,7040613,-Math.sign(ge(a.s).k)*9.6,.62,-.1,.1,1.3,.1),we(l,"T"+a.n,"white","#006345",-Math.sign(ge(a.s).k)*9.6,1.42,0,2.12,1.16)}let s=n(0),r=Vs(0)/12;for(let o=0;o<3;o++)for(let a=0;a<24;a++)at(s,(o+a)%2?16777215:1579290,(a-11.5)*r,.019,r*o,r,.019,r);for(let o=1;o<=18;o++){let a=o%2?-Gs:Gs,l=n(-o*8);at(l,16777215,a,.023,-2.9,3,.02,.14);for(let c of[-1,1])at(l,16777215,a+1.44*c,.023,-2.24,.12,.02,1.23);Jt(l)}return Jt(s),e}var Zs=1800,fu=be/Zs;function rp(i,t,e){let n=Array.from({length:Zs},(s,r)=>{let o=Math.abs(ge(r*fu).k);return Math.min(i,Math.sqrt(t/(o+1e-4)))});for(let s=Zs*2-1;s>=0;s--)n[s%Zs]=Math.min(n[s%Zs],Math.sqrt(n[(s+1)%Zs]**2+fu*2*e));return s=>n[Math.floor(Rn(s)/fu)%Zs]}var B3=rp(91,54,22),Js=i=>1+[22,32,43,53,63,74,84].filter(t=>i>t).length;function Wr(i){let t=Js(i);return me((i-[0,22,32,43,53,63,74,84][t-1])/(t===1?22:10),0,1)}function ps(i){let t=Math.floor(i*1e3);return Math.floor(t/6e4)+":"+String(Math.floor(t/1e3)%60).padStart(2,"0")+"."+String(t%1e3).padStart(3,"0")}function sp(i,t,e){return{s:i,x:t,pace:e,v:0,side:0,slip:0,steer:0,finish:0,braking:!1,wear:0,damage:0,crash:0,cooldown:0,surface:""}}function op(i,t,e){i.cooldown>0||(i.impactSide=t,i.cooldown=1.6,i.damage=me(i.damage+e*.27,0,1),i.wear=me(i.wear+e*.07,0,1),i.v*=1-.66*e,i.side=-t*Math.min(i.v*.65,3+e*6),i.slip=0,i.crash=e>.55?1.35:0)}var O3={easy:{follow:.9,stability:5,slide:.23},normal:{follow:.6,stability:4.5,slide:.65},hard:{follow:0,stability:0,slide:1}};function z3(i,t){let e=Math.abs(i.x),n=ds(i.s),s=a=>me(.5+(e-a)/t.width,0,1),r=s(n),o=r&&mc(Rn(i.s),Math.sign(i.x))?s(11):0;return i.surface=o>.5?"Gravel":r>.5?"Grass":"",{loose:r,gravel:o,grip:1-.48*r-.18*o}}function k3(i,t,e,n,s,r,o,a,l){let{loose:c,gravel:h}=a,u=(1-.19*i.wear)*a.grip,f=!!r.year,d=i.v,g=(f?12*r.grip+9e-4*d*d:31+.009*d*d)*u,x=t*d*d*Math.cos(l)/me(1-i.x*t,.75,1.35),m=Math.min(d*d*.42/r.base,f?15:o.follow?37+.004*d*d:40+.009*d*d),p=o.follow*x-o.stability*i.side,v=me(i.steer*m+p,-m,m),S=g*(n?.84:e?.93:1),b=g*(n?.58:e?.89:1),E=me(v,-S,S),_=Math.sign(E)*Math.max(0,Math.abs(E)-b)/Math.max(d,6)*o.slide,w=i.steer*i.slip<0?Math.abs(i.steer):0;i.slip=me(i.slip+s*(_-(1.7+w*7+o.stability)*i.slip),-.38,.38);let y=me(E+d*i.slip*1.8,-g,g),M=Math.max(0,Math.abs(v)-S),A=(c*.35+h*.48)*Math.max(0,d-4);i.v=Math.max(0,d-s*(A+M*.09+Math.abs(i.slip)*d*.35));let D=me(l+(y-x)*s/Math.max(d,1),-1.24,1.24);i.side=i.v*Math.sin(D),i.x+=i.side*s,i.wear=Math.min(1,i.wear+i.v*s/be*(.115+.003*Math.abs(y)+.014*M+c*.47));let P=Math.sign(i.x),U=fn(i.s,P)-r.width/2-.12;if(Math.abs(i.x)>U){let O=me((Math.abs(i.side)+i.v*.23)/22,.09,1);op(i,P,O),i.x=P*(U-.08),i.side*P>0&&(i.side=0)}}var gc=class{constructor(t,e=ln,n="normal"){this.difficulty=n,this.spec=e,this.target=e.year?rp(e.top*.94,11*e.grip,11*e.braking):B3,this.race=t,this.pitRequested=!1,this.inPit=!1,this.service=0,this.serviced=!1,this.stops=0,this.player=sp(t?-64:0,t?Gs:0,1),this.bots=t?Array.from({length:7},(s,r)=>sp(-(r+1)*8,r%2?Gs:-Gs,.962-r*.024)):[],this.time=0,this.splits=[],this.lapStart=0,this.last=0,this.flash=""}togglePit(){this.inPit||(this.pitRequested=!this.pitRequested)}get rank(){return this.bots.filter(t=>this.ended?t.finish&&t.finish<this.player.finish:t.s>this.player.s).length+1}get lap(){return this.splits.length+1}get ended(){return!!this.player.finish}update(t,e){if(this.ended)return;this.time+=t;let n=this.player,s=n.s,r=this.spec,o=!!r.year,{k:a,dir:l}=ge(n.s),c=e.gas&&!e.brake,h=di(n.s);n.cooldown=Math.max(0,n.cooldown-t),n.crash=Math.max(0,n.crash-t),$d(this,h),n.braking=!!e.brake;let u=this.inPit?{grip:1}:z3(n,r),f=Math.asin(me(n.side/Math.max(n.v,.1),-.95,.95)),d=(.65+.35*u.grip)*r.power*(1-.79*(n.v/r.top)**2)*(1-.32*n.damage),g=u.grip*(o?13*r.braking:30+5*n.v/93)*(1-.22*n.wear),x=n.crash?-12:c?d:e.brake?-g:o?-1.15-n.v*.02:-3.7-n.v*.035;n.v=me(n.v+(x-l.y*10)*t,0,r.top*(1-.195*n.damage)),n.steer+=((n.crash?0:e.steer)-n.steer)*(1-Math.exp(-t*9)),this.inPit?(n.surface="",n.slip=0,Kd(this,h,t)):k3(n,a,c,e.brake,t,r,O3[this.difficulty],u,f);let m=this.inPit?n.v:Math.sqrt(Math.max(0,n.v*n.v-n.side*n.side));n.s+=m*t/me(1-n.x*a,.75,1.35);for(let[p,v]of this.bots.entries()){let S=v.s-n.s,b=v.pace+me(-S*11e-5,-.045,.055),E=this.target(v.s)*b;v.braking=v.v>E+.1;let R=o?r.power*(.91-p*.014-.72*(v.v/r.top)**2):14.1-p*.26-.0012*v.v*v.v;v.v+=me(E-v.v,-(o?12*r.braking:26)*t,R*t);let _=o?aa(p):ln,w=ds(v.s)-_.width/2-.07,y=(p%2?2.25:-2.25)+Math.sin(v.s*.01+p*1.1)*.93;for(let P of[n,...this.bots]){if(P===v)continue;let U=P.s-v.s;U>0&&U<19&&Math.abs(P.x-v.x)<2.42&&(y=me(P.x+(v.x>=P.x?3:-3),-w,w),U<6&&(v.v=Math.min(v.v,P.v)))}v.x+=me(y-v.x,-3.8*t,3.8*t),v.s+=v.v*t,v.s>=3*be&&!v.finish&&(v.finish=this.time-(v.s-3*be)/v.v);let M=n.x-v.x,A=Rn(n.s-v.s+be/2)-be/2,D=(r.width+_.width)/2+.04;if(!(this.inPit&&h>=-530&&h<=512)&&Math.abs(M)<D-.02&&Math.abs(A)<(r.length+_.length)/2-.16){let P=M<0?-1:1;!this.inPit&&Math.abs(n.v-v.v)>10&&op(n,-P,Math.min(1,Math.abs(n.v-v.v)/34)),v.x=me(v.x-P*(D-Math.abs(M)),-w,w),n.x=v.x+P*D,A<0&&n.v>v.v&&(n.v=Math.max(v.v,n.v-4))}}if(s<0&&n.s>=0&&(this.lapStart=this.time-t*n.s/(n.s-s)),n.s>=this.lap*be){let p=this.time-t*(n.s-this.lap*be)/(n.s-s);this.last=p-this.lapStart,this.splits.push(this.last),this.lapStart=p,this.race&&this.splits.length===3&&(n.finish=p)}}};var Le=he("Carbon composite",1579552,.37,.33),pn=he("Matte black",658449,.66),jn=he("Titanium",8422801,.27,.75),Xr=he("Signal yellow",16763909,.23,.27),ms=he("Racing red",15928370,.24,.25),du=he("Carbon twill",16777215,.39,.36,{map:ae(256,256,i=>{for(let t=-1;t<65;t++)for(let e=-2;e<64;e++)i.fillStyle=(t+e)%4<2?"#18191e":"#2c3036",i.fillRect(t*4,e*4,4,4)})}),ap=he("Slick compound",2236967,.84,0,{map:ae(256,256,i=>{let t=En(891);for(let e=0;e<256;e++){let n=188+38*t();i.fillStyle="rgb("+n+","+n+","+n+")",i.fillRect(0,e,256,1)}})});function Jo(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.fill()}function lp(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n),Jo(i,0,0,142,"#ffcb00");let s=new Path2D("M-264 7 Q-230 28 -201 -3 L-169 -20 Q-155 -70 -104 -74 L-38 -60 Q12 -78 67 -73 L119 -98 L174 -94 L224 -132 L207 -111 L149 -74 L106 -70 L149 -55 L195 -68 L247 -110 Q298 -104 322 -146 Q322 -106 255 -96 L212 -45 L138 -21 L93 14 L28 24 L-24 13 L-3 46 L-22 81 L-65 119 L-103 119 L-91 100 L-47 60 L-57 40 L-102 61 L-144 67 L-200 45 L-181 25 Q-230 49 -264 7 Z");i.lineWidth=8,i.strokeStyle="#ffd84d",i.stroke(s),i.fillStyle="#ed0035",i.fill(s),i.fillStyle="#ffdf55",i.fillRect(-168,12,14,6),i.restore()}function pu(i,t,e){let n=i.id==="redbull",s=ae(1536,512,(r,o,a)=>{r.fillStyle=n?"#1032a0":t?"#ff7100":"#10131a",r.fillRect(0,0,o,a),r.save(),e>0&&(r.translate(o,0),r.scale(-1,1)),n?(r.fillStyle="#081952",r.fill(new Path2D("M0 400 Q430 435 1536 122 L1536 512 H0Z")),r.fillStyle="#ed0036",r.fill(new Path2D("M0 445 Q510 480 1536 137 Q568 506 0 497 Z")),t&&(r.save(),r.translate(608,221),r.scale(1.27,.73),lp(r,0,0,1.33),r.restore())):(r.fillStyle=t?"#12151b":"#ff7100",r.fill(new Path2D(t?"M0 493 Q613 401 1536 52 V512 H0Z":"M0 0 H1536 V356 Q878 146 0 108Z")),r.strokeStyle="#31dfce",r.lineWidth=10,r.stroke(new Path2D(t?"M0 493 Q613 401 1536 52":"M0 108 Q878 146 1536 356")),t&&(r.save(),r.translate(0,69),r.scale(1,.64),Jo(r,415,185,105,"#e81724"),Jo(r,553,185,105,"#ffbe08"),r.fillStyle="#ff6711",r.beginPath(),r.arc(415,185,105,-.855,.855),r.arc(553,185,105,2.287,3.997),r.fill(),r.restore())),r.restore(),r.textAlign="center",r.textBaseline="middle",r.fillStyle="white",t?(r.font="italic 1000 166px Arial",r.fillStyle=n?"#ffffff":"#12151b",r.fillText(i.number,e<0?1017:519,123)):(r.font=n?"bold 171px Arial":"italic bold 156px Arial",r.fillText(n?"O R A C L E":"McLaren",e<0?542:994,254,749))});return he(i.team+" graphics",16777215,n?.235:.31,.29,{map:s,clearcoat:n?.98:.58,clearcoatRoughness:.14})}function cp(){let i=ae(768,768,t=>{t.translate(384,384),t.strokeStyle="#ffcf16",t.lineWidth=6;for(let e of[276,338])t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke();t.fillStyle="#ffcf16",t.textAlign="center",t.font="italic bold 47px Arial";for(let e of["P I R E L L I","P   Z E R O"]){t.save(),t.rotate(-(e.length-1)*.057);for(let n of e)t.fillText(n,0,-291),t.rotate(.114);t.restore(),t.rotate(Math.PI)}});return new oe({map:i,transparent:!0,depthWrite:!1})}function hp(i){let t=i.id==="redbull",e=ae(384,1536,n=>{n.fillStyle=t?"#1235a8":"#ff7100",n.fillRect(0,0,384,1536),n.fillStyle=t?"#ffca00":"#181a23",n.fill(new Path2D("M0 0 H384 V412 L192 554 L0 412 Z")),n.textAlign="center",n.textBaseline="middle",n.fillStyle=t?"#e60132":"#ff7600",n.font="bold italic 96px Arial",n.fillText(t?"Red Bull":"McLaren",192,270,338),n.fillStyle=t?"#fff":"#13151d",n.font="italic bold 315px Arial",n.fillText(i.number,192,806,350),n.font="bold 96px Arial",n.fillText(t?"ORACLE":"OKX",192,1145,339),t?lp(n,184,1360,.47):(Jo(n,142,1366,73,"#ec1029"),Jo(n,241,1366,73,"#ffcf11"))});return he("Nose graphics",16777215,.27,.22,{map:e,clearcoat:.65})}var V3=ae(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ff3018bf"),t.addColorStop(1,"#ff000000"),i.fillStyle=t,i.fillRect(0,0,64,64)}),G3=new oe({map:ae(128,256,(i,t,e)=>{i.fillStyle="black",i.filter="blur(6px)",i.fillRect(15,22,98,212)}),transparent:!0,opacity:.68,depthWrite:!1});function xc(i,t,e,n=!1,s=null){let r=e.map(([c,h,u,f,d])=>new N(h,u,c)),o=new oi(r),a=new oi(e.map(([c,h,u,f,d])=>new N(f,d,c))),l=c=>Math.sign(c)*Math.abs(c)**.72;for(let c of Nt){let h=Kt((e.length-1)*(n?4:1),x=>{let{x:m,y:p,z:v}=o.getPoint(x),S=a.getPoint(x);return Kt(n?18:7,b=>{let E=(b-.5)*Math.PI;return[m+c*S.x*l(Math.cos(E)),p+S.y*l(Math.sin(E)),v]})}),f=Yt(i,s?.(c)||t,h).geometry.attributes.uv,d=e[0][0],g=e.at(-1)[0]-d;for(let x=0;x<h.length;x++)for(let m=0;m<h[0].length;m++){let p=(h[x][m][2]-d)/g,v=m/(h[0].length-1);t.name==="Nose graphics"?f.setXY(x*h[0].length+m,.5-c*Math.min(.5,(1-v)*1.44),p):f.setXY(x*h[0].length+m,c<0?p:1-p,v)}}}var H3=cp();function W3(i,t,e,n){let s=e>0,r=s?.411:.323,o=le(i,(t<0?"Left":"Right")+(s?" rear":" front"));o.position.set(t*(1.003-r/2),.37,e);let a=[[0,-.5],[.241,-.5],[.293,-.516],[.334,-.501],[.361,-.449],[.369,-.389],[.37,-.31],[.37,.31],[.369,.389],[.361,.449],[.334,.501],[.293,.516],[.241,.5],[0,.5]];if(te(o,new ai(a.map(([l,c])=>new wt(l,c*r)),n?64:28),ap).rotation.z=Math.PI/2,n){let l=le(o,"Wheel face");l.rotation.y=t*Math.PI/2,l.position.x=t*r*.5,te(l,new Eo(.247,.337,64),H3,0,0,r*.021),Ee(l,jn,0,0,.001,.232,.006),Ee(l,Le,0,0,.003,.213,.013),Gt(l,pn,[0,0,-.004],[0,0,.001],.21);for(let c=0;c<10;c++){let h=c*Math.PI/5;for(let u of[-.05,.05]){let f=at(l,Le,.133*Math.cos(h+u),.133*Math.sin(h+u),.007,.164,.016,.013);f.rotation.z=h+u*2.8}}Gt(l,jn,[0,0,0],[0,0,.021],.063),Gt(l,t<0?ms:Xr,[0,0,.021],[0,0,.028],.042),Gt(l,pn,[0,0,.028],[0,0,.031],.026),Jt(l)}return o}function qr(i,t,e,n,s,r,o,a,l){let c=[[0,0],[.04,.011],[.22,.015],[.58,.011],[1,.002],[.58,-.009],[.22,-.016],[.04,-.01],[0,0]];Yt(i,t,Kt(26,h=>{let u=2*h-1;return c.map(([f,d])=>[u*e,s+d+f*o+a*u*u,r+f*n+l*u*u])}))}function X3(i,t,e,n,s,r){for(let o=0;o<3;o++)qr(i,o===1?t:Le,.965,.236-o*.022,.087+o*.062,-2.77+o*.156,.044+o*.017,.035+o*.02,.078);for(let o of Nt){let a=Kt(13,l=>{let c=-2.688+l*.617,h=.166+.236*Math.sin(l*Math.PI*.56);return[[o*.969,.085,c],[o*.968,h-.018,c],[o*.956,h,c],[o*.92,h+.012,c]]});if(Yt(i,t,a),s){let l=we(i,r.number,"#ffffff","transparent",o*.975,.213,-2.31,.215,.148);l.rotation.y=o*Math.PI/2}Yt(i,e,a.map(l=>l.slice(-2))),bt(i,Le,[[o*.975,.09,-2.693],[o*.984,.077,-2.327],[o*1.012,.084,-2.07]],.015);for(let l=0;l<3;l++){let c=o*(.312+l*.235);bt(i,Le,[[c,.12,-2.66],[c,.204,-2.47],[c,.296,-2.319]],.008)}Yt(i,Le,Kt(16,l=>{let c=ve(-1.107,1.365,l),h=.706+.182*Math.sin(Math.PI*l)**.47;return[[o*.16,.103,c],[o*h,.104,c],[o*(h+.024),.118,c],[o*(h+.033),.153,c]]})),bt(i,e,[[o*.79,.147,-.96],[o*.902,.16,-.215],[o*.897,.162,.56],[o*.788,.131,1.246]],.009);for(let l=0;l<4;l++){let c=o*(.31+l*.143);bt(i,Le,[[c,.114,-1.041],[c+.046*o,.209,-.75],[c+.104*o,.116,-.55]],.019)}for(let l of[-1.68,1.65]){for(let c of[.241,.503])for(let h of Nt){let u=[o*.183,c+.041*h,l+.475*h],f=[o*.763,c-.034,l];Gt(i,Le,u,f,.021),s&&Gt(i,Le,[u[0],u[1],u[2]+.042],[f[0],f[1],l+.029],.016)}Gt(i,jn,[o*.188,.611,l+.12],[o*.762,.208,l],.016),Gt(i,pn,[o*.266,.365,l+.02],[o*.769,.36,l],.027),s&&nt(i,Le,o*.615,.349,l,.098,.214,.239,.042)}if(Yt(i,t,Kt(18,l=>{let c=1.935+.565*l,h=.745+.314*l**.59;return[[o*.51,.544+.082*l,c],[o*.553,h-.09,c],[o*.55,h-.03,c],[o*.53,h,c],[o*.477,h+.018,c]]})),bt(i,Le,[[o*.185,.399,1.973],[o*.176,.797,2.019],[o*.176,.881,2.212]],.025),s){let l=we(i,n?"FORD":"OKX","#ffffff","transparent",o*.555,.81,2.332,.267,.099);l.rotation.y=o*Math.PI/2}}qr(i,Le,.527,.244,.494,2.018,.12,.023,.024),qr(i,Le,.53,.321,.756,1.959,.101,.017,.019),qr(i,t,.53,.209,.859,2.187,.151,.008,.018),qr(i,e,.535,.1,1.014,2.395,.038,.002,.007),nt(i,n?Le:t,0,.957,2.434,1.055,.192,.061,.03),s&&(we(i,n?"O R A C L E":"McLaren",n?"#ffffff":"#10131a","transparent",-.088,.958,2.466,.734,.148),we(i,r.number,"#ffffff","transparent",.391,.958,2.467,.169,.143));for(let o=-4;o<=4;o++){let a=o*.126;Yt(i,Le,[[[a,.07,1.55],[a,.14,1.55]],[[a,.066,2.349],[a,.278,2.349]]])}qr(i,pn,.561,.73,.099,1.61,.145,0,0),nt(i,Le,0,.317,2.13,.209,.322,.383,.039),Gt(i,jn,[0,.531,1.844],[0,.531,2.287],.073),Gt(i,pn,[0,.531,2.272],[0,.531,2.293],.061)}function q3(i,t,e,n){let s=t.id==="redbull",r=n?hp(t):e;xc(i,r,[[-2.737,0,.164,.069,.056],[-2.686,0,.19,.106,.078],[-2.482,0,.245,.121,.102],[-2.169,0,.341,.146,.124],[-1.738,0,.434,.178,.159],[-1.302,0,.476,.204,.196],[-.996,0,.488,.254,.217],[-.735,0,.492,.326,.235]],n),ee(i,s?Xr:Le,0,.164,-2.736,.069,.057,.032),xc(i,e,[[-.74,0,.492,.326,.235],[-.322,0,.456,.36,.249],[.48,0,.397,.359,.238],[1.36,0,.33,.255,.183],[2.052,0,.312,.144,.121]],n);for(let o of Nt){let a=s?-.552:-.467;if(xc(i,n?pn:e,[[a,.544*o,.572,.211,.087],[-.289,.563*o,.514,.295,.171],[.013,.57*o,.486,.308,.187],[.37,.565*o,.455,.289,.18],[.872,.501*o,s?.355:.396,.257,.158],[1.23,.387*o,.292,.22,.134],[1.603,.267*o,.262,.156,.087],[1.882,.224*o,.249,.058,.033]],n,n?()=>pu(t,!1,o):null),ee(i,pn,o*.544,.569,a,.211,.088,.025),bt(i,s?ms:e,[[o*.321,.581,a+.001],[o*.432,.649,a-.013],[o*.677,.645,a],[o*.778,.593,a+.007]],.016),bt(i,Le,[[o*.35,.529,a-.01],[o*.549,.487,a-.043],[o*.754,.546,a-.013]],.015),n)for(let l=0;l<7;l++){let c=.282+l*.064;nt(i,pn,o*(.512-l*.008),.643-l*(s?.014:.01),c,.224,.013,.033,.006).rotation.y=-o*.24}}if(xc(i,e,[[.255,0,.827,.216,.324],[.378,0,.831,.264,.395],[.51,0,.809,.29,.432],[.824,0,.753,.268,.409],[1.205,0,.653,s?.218:.204,.347],[1.603,0,.534,.166,.259],[2.061,0,.448,.114,.103]],n,n?o=>pu(t,!0,o):null),ee(i,Le,0,1.108,.33,.157,.126,.102),ee(i,pn,0,1.114,.278,.131,.102,.069),Gt(i,jn,[0,1.014,.219],[0,1.207,.219],.009),nt(i,Le,0,1.27,.463,.403,.063,.123,.029),nt(i,s?pn:Xr,0,1.306,.463,.151,.026,.081,.012),n){let o=s?e:Le,a=[[.595,1.182,1.231],[.941,1.039,1.214],[1.34,.855,1.168],[1.597,.764,.995],[1.758,.646,.714]];for(let l of Nt)Yt(i,o,a.map(([c,h,u])=>[[l*.008,h,c],[l*.008,u,c]])),we(i,t.number,"#ffffff","transparent",l*.013,1.097,1.256,.194,.123).rotation.y=l*Math.PI/2;bt(i,s?ms:e,a.map(([l,c,h])=>[0,h,l]),.009)}}function Y3(i,t,e,n,s){let r=n.id==="redbull",o=[],a=le(i,"Helmet and seat");ee(a,pn,0,.713,-.05,.333,.115,.533),ee(a,r?16054010:Xr,0,.954,.048,.177,.199,.207),ee(a,r?ms:e,0,.994,.039,.181,.153,.213),ee(a,pn,0,.972,-.013,.183,.103,.196),ee(a,he("Visor",r?7815971:2317449,.097,.75),0,.977,-.046,.179,.073,.175),ee(a,r?e:Le,0,1.13,.04,.107,.033,.123),Jt(a);let l=le(i,"Halo post");Gt(l,Le,[0,.701,-.699],[0,1.253,-.745],.022);for(let c of Nt){let h=[[c*.345,.728,.349],[c*.315,1.173,.145],[c*.314,1.251,-.058],[c*.25,1.261,-.551],[0,1.253,-.745]];if(bt(t,Le,h,.034,26),s&&bt(t,r?ms:e,h.map(([u,f,d])=>[u,f+.03,d]),.008,26),bt(t,s?du:Le,[[c*.259,.731,.413],[c*.318,.753,.062],[c*.32,.751,-.387],[c*.222,.731,-.638],[0,.714,-.717]],.053,20),Gt(t,Le,[c*.312,.654,-.444],[c*.53,.867,-.839],.018),Gt(t,e,[c*.316,.718,-.524],[c*.557,.889,-.841],.014),nt(t,r?ms:e,c*.545,.899,-.854,.25,.093,.107,.042),s){nt(t,pn,c*.545,.9,-.803,.225,.077,.031,.014);let u=te(i,new Pe(.206,.061),jn,c*.545,.9,-.785);o.push(u),bt(t,jn,[[c*.165,.724,-.792],[c*.152,.775,-.803],[c*.115,.782,-.82]],.004)}}return{hide:[a,l],screens:o}}function _c(i=ln,t=!1){let e=new ye,n=le(e,"Aero and chassis"),s=[];e.name=i.name+" "+(i.number||"");let r=i.id==="redbull",o=he(i.paint||"Paint",i.color,r?.218:.304,.3,{clearcoat:r?.94:.64,clearcoatRoughness:.157}),a=r?ms:o,l=te(e,new Pe(2.95,6.5),G3,0,.037,0);l.name="Ground shadow",l.rotation.x=-Math.PI/2,at(n,Le,0,.115,.18,.615,.084,3.25),q3(n,i,o,t),X3(n,o,a,r,t,i);for(let d of Nt)for(let g of[-1.68,1.65])s.push(W3(e,d,g,t));let{hide:c,screens:h}=Y3(e,n,o,i,t),u=new oe({color:6489364}),f=le(e,"Brake glow");for(let d of[-1,0,1]){let g=new Mo(new wr({map:V3,transparent:!0,depthWrite:!1,blending:No}));g.position.set(d*.538,d?.826:.32,d?2.544:2.399),g.scale.set(d?.32:.64,.68,1),f.add(g);let x=t?7:1;for(let m=0;m<x;m++)at(n,u,d*.538,(d?.826:.32)+.029*(m-(x-1)/2),d?2.512:2.33,d?.025:.127,t?.024:.19,.013)}return f.visible=!1,Jt(n),{root:e,wheels:s,hide:c,screens:h,brake(d){f.visible=d,u.color.setHex(d?16718598:6489364)}}}function up(i=ln){let t=i.id==="redbull",e=t?Xr:he("Papaya controls",16742400,.32),n=new ye;n.name="Formula steering wheel",nt(n,du,0,0,0,.365,.164,.044,.018);for(let l of Nt){nt(n,jn,l*.135,.011,-.035,.136,.099,.012,.006).rotation.z=l*.181,bt(n,e,[[l*.15,.083,.012],[l*.177,.092,.013],[l*.199,.065,.025]],.005);for(let c=0;c<5;c++)at(n,Le,l*.209,.023-c*.02,.014,.02,.006,.038).rotation.z=l*.157}for(let l of[-1,1]){ee(n,pn,l*.185,-.013,0,.039,.112,.045),at(n,Le,l*.147,.004,.022,.067,.155,.026);for(let c=0;c<3;c++){let h=(l===1?[2744784,13962260,16772120]:[2386413,16744960,6610259])[c],u=.057-.049*c;Gt(n,pn,[l*.15,u,.034],[l*.15,u,.042],.019),te(n,new li(.015,.002,6,24),jn,l*.15,u,.042),ee(n,h,l*.15,u,.043,.013,.013,.006),we(n,(l===1?["N","P","R"]:["D","+","\u2212"])[c],"#fff","transparent",l*.15,u,.05,.016,.014)}}for(let l of[-.086,0,.086])Gt(n,jn,[l,-.078,.021],[l,-.078,.033],.022),Gt(n,pn,[l,-.078,.033],[l,-.078,.046],.017),at(n,e,l,-.069,.047,.004,.012,.003);at(n,jn,0,.002,.022,.235,.122,.005),Jt(n);let s=ae(512,256,()=>{}),r=s.image.getContext("2d");te(n,new Pe(.228,.115),new oe({map:s}),0,.002,.026),n.position.set(0,.854,-.49),n.rotation.x=-.27;let o="";function a(l,c,h,u){n.rotation.z=-u*.36;let f=Math.round(h*14),d=[l,c,f].join();if(d!==o){o=d,r.fillStyle=t?"#061e5a":"#101421",r.fillRect(0,0,512,256);for(let g=0;g<14;g++)r.fillStyle=g>f?"#242939":g<5?"#2cff88":g<10?"#ff2245":"#69d7ff",r.beginPath(),r.arc(22+g*36,21,12,0,6.29),r.fill();r.fillStyle=t?"#ffd100":"#fa800a",r.fillRect(185,52,142,167),r.fillStyle="#111217",r.textAlign="center",r.font="bold 158px Arial",r.fillText(l,256,192),r.fillStyle="#9badba",r.font="bold 29px Arial",r.fillText("MPH",88,107),r.fillText("CAR",418,107),r.fillStyle="#fefeff",r.font="bold 68px Arial",r.fillText(c,88,179),r.fillText(i.number,418,179),r.fillStyle=t?"#ffd100":"#fa800a",r.font="bold 24px Arial",r.fillText(i.name.toUpperCase(),256,248),s.needsUpdate=!0}}return a(1,0,0,0),{group:n,eye:new N(0,1.098,-.035),update:a}}function fp(i){let t=new sc({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),e=new yo,n=new cn(63,1,.08,5800),s=ip(e),r=[14555172,1853343,43407,15592947,7288521,1477329,13902905],o=new Map,a=new Map,l=[],c,h,u,f;function d(_){if(f===_)return;for(let F of l)F.root.visible=!1;u&&u({flight:!0}),f=_;let w=!!_.year,y=e.userData.pitBoard,M=y.image.getContext("2d"),A=_===ra,{width:D,height:P}=y.image;if(M.fillStyle=A?"#1032a0":"#ff7800",M.fillRect(0,0,D,P),M.fillStyle=A?"white":"#151515",M.fillText(w?"DRIVERA   /   PIT":_.number+"   /   "+_.driver.split(" ")[1].toUpperCase(),D/2,P*.54,D*.92),y.needsUpdate=!0,!o.has(_)){let F=w?iu(_):_c(_,!0),B=w?Gd(F,_):up(_);w||F.root.add(B.group),e.add(F.root),o.set(_,{car:F,dash:B,team:tp(e,F,_)})}let U=o.get(_);if(c=U.car,h=U.dash,u=U.team,!a.has(w)){let F=w?r.map((B,z)=>iu({...aa(z),color:B},!1)):r.slice(1).map(B=>_c({color:B}));F.forEach(B=>e.add(B.root)),a.set(w,F)}let O=a.get(w).slice();if(!w){let F=_===ln?ra:ln;if(!a.has(F)){let B=_c(F,!0);e.add(B.root),a.set(F,B)}O.unshift(a.get(F))}l=[c,...O]}let g=e.children.filter(_=>_.isGroup||_.isMesh&&!_.isInstancedMesh&&_!==s).filter(_=>!_.userData.ground).map(_=>{let w=_.position.clone();return _.isMesh&&(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),w.copy(_.geometry.boundingSphere.center)),{child:_,center:w}}),x=new ye;e.add(x);for(let _=0;_<24;_++){let w=new rn(new An(.033,.033,.19),new oe({color:_%3?16761166:16775899}));x.add(w)}let m,p,v=-1;function S(_){if(!m){let w=new Sr(128),y=new Mr(.1,5800,w);y.position.copy(_.position),y.position.y+=1.43,_.visible=!1,y.update(t,e),_.visible=!0;let M=new Nr(t);m=M.fromCubemap(w.texture),M.dispose(),w.dispose()}_.traverse(w=>{w.material?.isMeshPhysicalMaterial&&(w.material.envMap=m.texture,w.material.envMapIntensity=.81,w.material.needsUpdate=!0)}),_.userData.lit=!0}function b(){if(!p){let M=new Xn(384,104);M.texture.repeat.x=-1,M.texture.offset.x=1,p={rt:M,cam:new cn(19,384/104,.22,5800)}}if(!h.mirrorBound){let M=h.screen?[h.screen]:c.screens;for(let A of M)if(A.material=new oe({map:p.rt.texture}),M.length===2){let D=A.geometry.attributes.uv;for(let P=0;P<D.count;P++)D.setX(P,D.getX(P)*.61+(A.position.x>0?.39:0));D.needsUpdate=!0}h.mirrorBound=!0}let _=performance.now();if(_-v<67&&v>=0)return;v=_;let{rt:w,cam:y}=p;y.aspect=h.screen?384/104:5.55,y.updateProjectionMatrix(),y.position.copy(c.root.localToWorld(new N(0,h.screen?h.eye.y+.06:.91,.1))),y.lookAt(c.root.localToWorld(new N(0,.77,11))),c.root.visible=!1,t.setRenderTarget(w),t.render(e,y),t.setRenderTarget(null),c.root.visible=!0}let E,R;return(_,w,y)=>{if((E!==innerWidth||R!==innerHeight)&&(E=innerWidth,R=innerHeight,t.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((matchMedia("(pointer:coarse)").matches?105e4:21e5)/E/R))),t.setSize(E,R,!1),n.aspect=E/R),!!_.flight){u&&u(_),x.visible=!1;for(let F of l)F.root.visible=!1;n.position.copy(_.position),n.rotation.set(_.pitch,_.yaw,0,"YXZ"),n.fov=Math.max(62,_.overview?2*Math.atan(.78/n.aspect)*180/Math.PI:62),n.near=.36,n.updateProjectionMatrix(),e.fog.density=41e-5;for(let F of g)F.child.visible=!0;s.position.copy(n.position),t.render(e,n);return}d(_.spec),e.fog.density=.00245,n.near=w?.08:.22;let A=_.player,D=w&&!_.service&&!A.crash;if(l.forEach(({root:F,wheels:B,brake:z},Z)=>{let $=Z?_.bots[Z-1]:A;if(F.visible=!!$&&Math.abs(Rn($.s-A.s+be/2)-be/2)<450,!F.visible)return;let gt=ge($.s,$.x);Os(F,gt),z($.braking),$.crash?F.rotateY($.impactSide*Math.PI*2*Re($.crash/1.35)):Z||_.inPit?F.rotateY(-me($.side/($.v+10),-.16,.16)):F.rotateY(-uu($)),F.rotateZ(-me(gt.k*$.v*$.v*62e-5,-.055,.055));for(let ut of B)ut.rotation.order="YXZ",ut.rotation.x-=y*$.v/ut.position.y,ut.position.z<0&&(ut.rotation.y=Z||_.inPit?-gt.k*2.8:-$.steer*Math.min(.42,65*_.spec.base/Math.max(1,$.v*$.v)))}),u(_),x.visible=A.cooldown>1.02,x.visible){Os(x,ge(A.s,A.x));let F=1.6-A.cooldown;x.children.forEach((B,z)=>{B.position.set(A.impactSide*(.95-F*(z%7)),.23+F*(1+z%5)-5*F*F,F*(4+z*.47)+Math.sin(z)),B.rotation.x=.14*(z%5)-F,B.scale.setScalar(1-F/.59)})}if(h.group.visible=D,w||h.screen){let F=h.screen?A.v*ln.top/_.spec.top:A.v;h.update(Js(F),Math.round(A.v*2.23694),Wr(F),A.steer,D?n.aspect:2)}c.hide.forEach(F=>F.visible=!D);let{pos:P,aim:U,fov:O}=ep(_,D,n.aspect);if(D){let F=c.root.localToWorld(h.eye.clone()).sub(P);P.add(F),U.add(F)}if(_.service){let F=ge(A.s,A.x);P=F.p.clone().addScaledVector(F.right,-6.55).addScaledVector(F.dir,-3.85),P.y+=3.75,U=F.p,U.y+=.65,O=Math.max(49,2*Math.atan(.56/n.aspect)*180/Math.PI)}else A.cooldown>1.2&&(P.y+=.12*(A.cooldown-1.2)*Math.sin(A.cooldown*78));n.position.copy(P);for(let F of g)F.child.visible=F.center.distanceToSquared(P)<660**2;n.lookAt(U),n.fov=O,n.updateProjectionMatrix(),s.position.copy(P),(!_.spec.year||h.screen)&&!c.root.userData.lit&&S(c.root),D&&(h.screen||c.screens)&&b(),t.render(e,n)}}var yc=class{constructor(){this.flight=!0,this.position=new N,this.jump("pits")}jump(t){if(this.overview=t==="overview",this.overview)this.position.set(0,1210,-543),this.yaw=0,this.pitch=-1.565;else{let e=t==="pits",n=e?0:Ti[Number(t)-1].s,s=ge(n-(e?144:90),e?68:-29);this.position.copy(s.p),this.position.y+=e?75:54;let r=ge(n+(e?40:16)).p.sub(this.position);this.yaw=Math.atan2(-r.x,-r.z),this.pitch=Math.atan2(r.y,Math.hypot(r.x,r.z))}}look(t,e){this.yaw-=t,this.pitch=me(this.pitch-e,-1.565,1.55)}update(t,e,n,s){let r=(g,x)=>Number(e.has(g))-Number(e.has(x));this.look(r("ArrowRight","ArrowLeft")*t*1.6,r("ArrowDown","ArrowUp")*t*1.25);let o=me(r("KeyD","KeyA")+n.x,-1,1),a=me(r("KeyW","KeyS")-n.y,-1,1),l=t*(s||e.has("ShiftLeft")||e.has("ShiftRight")?165:40),{position:c,yaw:h}=this,u=Math.sin(h),f=Math.cos(h);c.x=me(c.x+(o*f-a*u)*l,-1060,1060),c.z=me(c.z-(a*f+o*u)*l,-1440,435);let d=On(c.x,c.z)+1.75;c.y=me(c.y+r("KeyE","KeyQ")*l*.8,d,1250),this.altitude=c.y-d+1.75}};var Ue,$o,dp,mu;function gu(){if(window.AudioContext){if(!Ue){Ue=new AudioContext,$o=Ue.createGain(),$o.gain.value=0,$o.connect(Ue.destination);let i=Ue.createBiquadFilter();i.type="lowpass",i.frequency.value=1280,i.connect($o),dp=["sawtooth","triangle","sine"].map(e=>{let n=Ue.createOscillator();return n.type=e,n.connect(i),n.start(),n}),mu=Ue.createBuffer(1,Ue.sampleRate*.45,Ue.sampleRate);let t=mu.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}Ue.resume().catch(()=>{})}}function pp(){if(!Ue)return;let i=Ue.createBufferSource(),t=Ue.createGain(),e=Ue.createBiquadFilter();i.buffer=mu,e.type="lowpass",e.frequency.setValueAtTime(2300,Ue.currentTime),e.frequency.exponentialRampToValueAtTime(95,Ue.currentTime+.35),t.gain.setValueAtTime(.38,Ue.currentTime),t.gain.exponentialRampToValueAtTime(.001,Ue.currentTime+.41),i.connect(e),e.connect(t),t.connect(Ue.destination),i.start()}function vc(i){if(!Ue)return;let t=Ue.createOscillator(),e=Ue.createGain();t.frequency.value=i?1e3:520,e.gain.setValueAtTime(.09,Ue.currentTime),e.gain.exponentialRampToValueAtTime(.001,Ue.currentTime+.21),t.connect(e),e.connect(Ue.destination),t.start(),t.stop(Ue.currentTime+.23)}function Ko(i,t,e){if(!Ue)return;let n=Js(i)===1?58+i*10:210+Wr(i)*85;dp.forEach((s,r)=>s.frequency.setTargetAtTime(n*[1,1.014,2.996][r],Ue.currentTime,.034)),$o.gain.setTargetAtTime(e?t?.048:.021:0,Ue.currentTime,.028)}var ht=i=>document.getElementById(i),Z3=i=>'<svg><use href="#'+i+'"/></svg>',kn=ht("panel"),Ks="race",Vn=!0,Ci=0,Qo=!1,Mc,Lt,je="menu",Qn=0,ta=0,Sc=0,js=new Set,ea=new Map;function Zr(){js.clear(),ea.clear(),document.querySelectorAll(".pressed").forEach(i=>i.classList.remove("pressed"))}var xu={easy:"Strong steering help smooths out turns and catches slides.",normal:"Light cornering help. Steer through bends and brake before turning.",hard:"No steering help. Unwind the wheel on exit and countersteer to catch slides."},jo="normal",ti=ln,mp,gp=()=>ti===ln?"ra-best":"ra-best-"+ti.id;try{let i=localStorage.getItem("ra-handling");Object.hasOwn(xu,i)&&(jo=i);let t=localStorage.getItem("ra-car");ti=oa.find(e=>e.id===(t==="escort"?"tempo":t))||ln,Vn=localStorage.getItem("ra-audio")!=="off"}catch{}function xp(i){ti=i,Ci=0;try{Ci=Number(localStorage.getItem(gp()))||0}catch{}ht("menu").dataset.car=i.id,ht("modelYear").textContent=i.year||i.number,ht("driverName").textContent=i.driver||i.name,ht("driverInfo").textContent=i.year?i.paint+" \xB7 "+i.type:i.team+" \xB7 "+i.name.split(" ").at(-1),na()}function _p(i){mp=i,ht("carPreview").dataset.car=i.id,ht("carYear").textContent=i.year||"No. "+i.number,ht("carName").textContent=i.name,ht("carFinish").textContent=i.paint+"  \xB7  "+(i.driver||i.type);for(let t of ht("carOptions").children)t.setAttribute("aria-pressed",t.dataset.id===i.id)}for(let i of oa){let t=document.createElement("button");t.dataset.id=i.id,t.innerHTML="<i></i><span>"+i.name+"</span><small>"+(i.year||"#"+i.number)+"</small>",t.firstElementChild.style.backgroundColor="#"+i.color.toString(16).padStart(6,"0"),t.onclick=()=>_p(i),ht("carOptions").append(t)}ht("garageBtn").onclick=()=>{_p(ti),ht("garage").showModal(),ht("carOptions").querySelector("[aria-pressed=true]").focus()};ht("closeGarage").onclick=()=>ht("garage").close();ht("chooseCar").onclick=()=>{xp(mp),bc("ra-car",ti.id),ht("garage").close()};function bc(i,t){try{localStorage.setItem(i,t)}catch{}}function na(){for(let i of["race","trial","fly"])ht(i).setAttribute("aria-pressed",Ks===i);ht("start").firstElementChild.textContent=Ks==="fly"?"Start Free Flight":Ks==="race"?"Start Race":"Start Time Trial",ht("pb").textContent=Ci?"Best "+ps(Ci):"Unlimited laps",document.querySelectorAll(".sound").forEach(i=>{i.innerHTML=Z3(Vn?"sound":"mute")+(i.closest("dialog")?"Sound "+(Vn?"on":"off"):""),i.title=Vn?"Mute audio":"Enable audio",i.setAttribute("aria-label",i.title)})}function _u(){Vn=!Vn,bc("ra-audio",Vn?"on":"off"),Vn&&(gu(),vc(!1)),na()}function Tc(i,t,e){kn.innerHTML="<h2>"+i+"</h2>"+t,e.forEach(([n,s,r])=>{let o=document.createElement("button");o.textContent=n,o.onclick=s,o.className=r||"",kn.append(o)}),kn.open||kn.showModal(),kn.scrollTop=0,na()}function yp(){let i=document.createElement("fieldset");i.id="handling",i.innerHTML='<legend>Driving difficulty</legend><div></div><p aria-live="polite"></p>';let t=i.querySelector("div");function e(){for(let n of t.children)n.setAttribute("aria-pressed",n.value===jo);i.querySelector("p").textContent=xu[jo]}for(let n of Object.keys(xu)){let s=document.createElement("button");s.value=n,s.textContent=n[0].toUpperCase()+n.slice(1),s.onclick=()=>{jo=n,je==="paused"&&(Lt.difficulty=n),bc("ra-handling",n),e()},t.append(s)}e(),kn.querySelector("h2").after(i)}function vp(){Tc("Controls",[["Accelerate","W &nbsp; / &nbsp; \u2191"],["Brake","S &nbsp; / &nbsp; \u2193"],["Steer","A D &nbsp; / &nbsp; \u2190 \u2192"],["Change camera","C"],["Request / cancel pit lane","B"],["Pause / resume","Esc &nbsp; / &nbsp; P"],["Sound","M"]].map(([i,t])=>'<div class="row">'+i+"<em>"+t+"</em></div>").join("")+'<p>Press B or tap Pit anytime to book the next stop. Or steer right into the marked lane after Turn 14. Keep accelerating. The crew guides you in, changes all four tires and repairs damage. Wait for the green board.</p><p>In Free Flight, use WASD to move, Q/E to descend or climb, and drag to look around. On touchscreens use the joystick and height arrows.</p><p>On touchscreens, hold the pedals and steering arrows together. Tap the camera to switch views.</p><p>Brake before turning. Grass and gravel reduce grip. Hard impacts cause spins and damage. Watch tire condition beside the speedometer. The numbered boards count down in 100-foot steps.</p><small>Track outline adapted from <a href="https://commons.wikimedia.org/wiki/File:Road_America.svg" target="_blank" rel="noopener">Will Pittenger</a> \xB7 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><br>Elevations from USGS 3DEP along a route by <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\xA9 OpenStreetMap contributors</a>.</small>',[["Back",Sp,"start"]]),yp()}function Mp(){return Lt.player.s<0?0:Lt.time-Lt.lapStart}function Sp(){je==="paused"?bp():kn.close()}function Yr(){kn.close(),Zr(),vu(),je="menu",ht("flight").hidden=!0,ht("hud").hidden=!0,ht("menu").hidden=!1,Ko(0,!1,!1),na()}function wc(){je!=="loading"&&(kn.close(),Zr(),je="loading",ht("start").firstElementChild.textContent="Preparing grid\u2026",Vn&&Ks!=="fly"&&gu(),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{if(Mc??=fp(ht("view")),Ks==="fly"){Lt=new yc,je="flying",ht("menu").hidden=!0,ht("flight").hidden=!1,ht("flight").classList.remove("clean"),ht("boost").setAttribute("aria-pressed","false"),ht("jump").value="",Ep(0),ta=performance.now();return}Lt=new gc(Ks==="race",ti,jo),ht("placeBox").hidden=!Lt.race,ht("dots").innerHTML=Lt.bots.map(()=>'<circle r="30"/>').join(""),Sc=1+Math.random()*1.8,Qn=Lt.race?4.5+Sc:3.2,je="running",Mc(Lt,Qo,0),wp(),ht("menu").hidden=!0,ht("hud").hidden=!1,ta=performance.now()}catch(i){console.error(i),Yr(),Tc("3D unavailable","<p>Enable WebGL 2 and hardware acceleration in your browser, then reload the game.</p>",[["Back",Yr]])}})))}function bp(){Tc("Paused","<p>"+(Lt.race?"Race":"Time Trial")+" &nbsp; / &nbsp; Lap "+Lt.lap+" &nbsp; / &nbsp; "+ps(Mp())+"</p>",[["Resume",yu,"start"],["Restart",wc],["Controls",vp],["Sound",_u,"sound"],["Main menu",Yr]]),yp()}function Ac(){je==="running"&&(je="paused",Ko(0,!1,!1),Zr(),bp())}function yu(){kn.close(),je="running",ta=performance.now(),Zr()}function J3(){je="finished",Ko(0,!1,!1),Zr(),Tc(Lt.rank===1?"Race won":"Race complete",'<div class="row">Position<em>'+Lt.rank+" / 8</em></div>"+Lt.splits.map((i,t)=>'<div class="row">Lap '+(t+1)+"<span>"+ps(i)+"</span></div>").join("")+'<div class="row">Race time<em>'+ps(Lt.player.finish)+"</em></div>",[["Race again",wc,"start"],["Main menu",Yr]])}function Tp(){Qo=!Qo}function wp(){let i=Lt.player,t=Nd(i.s),e=Rn(t.s-i.s);ht("place").innerHTML=Lt.rank+"<em> / 8</em>",ht("lap").innerHTML=(Lt.ended?3:Lt.lap)+(Lt.race?"<em> / 3</em>":""),ht("time").textContent=ps(Mp()),ht("record").textContent=(Lt.last?"Last "+ps(Lt.last)+"  ":"")+(!Lt.race&&Ci?"Best "+ps(Ci):""),ht("speed").textContent=Math.round(i.v*2.23694);let n=i.v*ln.top/ti.top;ht("gear").textContent=Js(n),ht("rpm").style.transform="scaleX("+Wr(n)+")";let s=ge(t.s).k>0?"\u21B1":"\u21B0",r=s+"  "+(t.name.startsWith("Turn ")?t.name:"T"+t.n+" \xB7 "+t.name)+(e<be/2?"  /  "+Math.round(e*3.28084)+" ft":""),o=i.v>Lt.target(i.s+15)*(1-.09*i.wear)+1||!!i.surface||i.cooldown>0;o&&(r=i.surface?i.surface+"  /  LOW GRIP":s+"  BRAKE   /   T"+t.n),i.cooldown>0&&(r=i.crash?"SPIN  /  Recovering":"Contact  /  "+Math.round(i.damage*100)+"% damage"),ht("condition").textContent="Tires "+Math.round(100-i.wear*100)+"%"+(i.damage?"   DMG "+Math.round(i.damage*100)+"%":""),ht("condition").classList.toggle("worn",i.wear>.6||i.damage>.2);let a=di(i.s),l=Lt.inPit?"In pit":Lt.pitRequested?"Pit \u2713":"Pit";ht("pit").textContent=l,ht("pit").setAttribute("aria-label",Lt.inPit?"In pit lane":Lt.pitRequested?"Cancel pit request":"Request pit lane"),ht("pit").setAttribute("aria-pressed",Lt.inPit||Lt.pitRequested),ht("pit").disabled=Lt.inPit;let c=Lt.service;Lt.inPit?r=a<-398?"Pit entry":a>348?"Pit exit  /  Merge":Lt.serviced?a<zn+26?"GO  /  Fresh tires":"Pit lane  /  50 mph":c?"STOP  /  Hold":"Box "+(ti.number||81)+"  /  "+Math.max(0,Math.round((zn-a)*3.28084))+" ft":!o&&Lt.pitRequested&&a<-480&&a>-900?r="Pit booked  /  Next entry":!o&&a>=-732&&a<-480&&(r="Pit lane  /  B or tap Pit"),ht("hint").textContent=r,ht("hint").classList.toggle("warn",o&&!Lt.inPit),ht("service").hidden=!c,ht("hud").classList.toggle("working",!!c),ht("hud").classList.toggle("openSeat",Qo&&!ti.year&&!i.crash),c&&(ht("task").textContent=c<.6?"Jacks up":c<1.7?"Wheels off":c<3?"New tires":c<3.7?"Tightening":"Clear",ht("stopTime").textContent=c.toFixed(2)+" s",ht("service").querySelector("i").style.transform="scaleX("+c/cu+")"),ht("lights").hidden=!(Lt.race&&Qn>0),ht("lights").hidden||Array.from(ht("lights").children).forEach((u,f)=>u.classList.toggle("on",Qn<=Sc+4-f)),ht("center").textContent=Qn>0?Lt.race?"":Math.min(3,Math.ceil(Qn)):Qn>-.82?"GO!":Lt.flash&&Lt.time-Lt.lapStart<1.8?Lt.flash:"";function h(u,f){let[d,g]=qo(f.s);u.setAttribute("cx",d),u.setAttribute("cy",g)}h(ht("me"),i),Lt.bots.forEach((u,f)=>h(ht("dots").children[f],u))}function Ap(i){if(requestAnimationFrame(Ap),je!=="running"&&je!=="flying")return;let t=Math.min(.1,Math.max(0,(i-ta)/1e3));if(ta=i,je==="flying")return Ep(t);let e=(h,u)=>js.has(h)||js.has(u)||[...ea.values()].includes(h),n={gas:e("ArrowUp","KeyW"),brake:e("ArrowDown","KeyS"),steer:+e("ArrowRight","KeyD")-e("ArrowLeft","KeyA")},s=Qn;Qn-=t;let r=h=>Lt.race?Math.max(0,Math.ceil(h-Sc)):Math.ceil(h);Vn&&s>0&&(Qn<=0||r(s)!==r(Qn))&&vc(Qn<=0);let o=Lt.player.cooldown,a=Lt.stops,l=Lt.lap,c=Math.min(t,-Qn);for(;c>0;){let h=Math.min(.01,c);Lt.update(h,n),c-=h}if(Lt.lap>l&&!Lt.race){let h=!Ci||Lt.last<Ci;h&&(Ci=Lt.last,bc(gp(),Ci)),Lt.flash=h?"New best!":"Lap "+l+" complete"}Vn&&Lt.player.cooldown>o&&pp(),Vn&&Lt.stops>a&&vc(!0),Ko(Lt.player.v*ln.top/ti.top,n.gas&&!n.brake&&!Lt.service&&!Lt.player.crash,Vn),wp(),Mc(Lt,Qo,t),Lt.ended&&J3()}ht("track").setAttribute("d","M"+Array.from({length:1300},(i,t)=>qo(t*be/1300)).join("L")+"Z");ht("start").onclick=wc;ht("controls").onclick=vp;ht("cam").onclick=Tp;ht("pauseBtn").onclick=Ac;document.querySelector(".sound").onclick=_u;for(let i of["race","trial","fly"])ht(i).onclick=()=>{Ks=i,na()};document.fullscreenEnabled||(ht("full").hidden=!0);ht("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();kn.oncancel=i=>{i.preventDefault(),je==="paused"&&kn.querySelector(".sound")?yu():je!=="finished"&&Sp()};window.addEventListener("keydown",i=>{if(!ht("garage").open&&!(i.repeat||i.metaKey||i.altKey||i.ctrlKey)){if(je==="flying"){if(i.code==="Escape")return Yr();if(i.code==="KeyH"&&ht("flight").classList.toggle("clean"),i.target===ht("jump")||i.code==="Tab")return;i.code.startsWith("Arrow")&&i.preventDefault(),js.add(i.code);return}if(i.code==="KeyM"&&_u(),i.code==="KeyP"&&je==="paused")return yu();if(je==="menu"&&!kn.open&&i.code==="Enter"&&!i.target.closest("button"))return wc();je==="running"&&(i.code==="Tab"||i.code==="Enter"&&i.target.closest("button")||(i.preventDefault(),i.code==="Escape"||i.code==="KeyP"?Ac():i.code==="KeyC"?Tp():i.code==="KeyB"?Lt.togglePit():js.add(i.code)))}});window.addEventListener("keyup",i=>js.delete(i.code));window.addEventListener("blur",()=>{Zr(),vu(),Ac()});document.addEventListener("visibilitychange",()=>{document.hidden&&Ac()});document.querySelectorAll("[data-key]").forEach(i=>{i.onpointerdown=t=>{t.preventDefault(),i.setPointerCapture(t.pointerId),ea.set(t.pointerId,i.dataset.key),i.classList.add("pressed")},i.onpointerup=i.onpointercancel=i.onlostpointercapture=t=>{ea.delete(t.pointerId),i.classList.remove("pressed")},i.oncontextmenu=t=>t.preventDefault()});ht("pit").onclick=()=>Lt.togglePit();ht("exitFly").onclick=Yr;ht("boost").onclick=()=>ht("boost").setAttribute("aria-pressed",ht("boost").getAttribute("aria-pressed")!=="true");for(let i of Ti)ht("jump").add(new Option("T"+i.n+" \xB7 "+i.name,i.n));ht("jump").onchange=()=>{Lt.jump(ht("jump").value),ht("jump").value="",ht("jump").blur()};var $s={x:0,y:0},gs=null;function vu(){$s.x=$s.y=0,gs=null,ht("stick").firstElementChild.style.transform=""}ht("stick").onpointerdown=i=>{ht("stick").setPointerCapture(i.pointerId),ht("stick").onpointermove(i)};ht("stick").onpointermove=i=>{if(!ht("stick").hasPointerCapture(i.pointerId))return;let t=ht("stick").getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,s=Math.max(34,Math.hypot(e,n));$s.x=e/s,$s.y=n/s,ht("stick").firstElementChild.style.transform="translate("+$s.x*34+"px,"+$s.y*34+"px)"};ht("stick").onlostpointercapture=vu;ht("flight").onpointerdown=i=>{i.target.closest("button,select,#stick,.flightPanel")||(ht("jump").blur(),ht("flight").setPointerCapture(i.pointerId),gs=i)};ht("flight").onpointermove=i=>{if(gs?.pointerId!==i.pointerId)return;let t=2.35/Math.max(460,Math.min(innerWidth,innerHeight));Lt.look((i.clientX-gs.clientX)*t,(i.clientY-gs.clientY)*t),gs=i};ht("flight").onlostpointercapture=i=>{gs?.pointerId===i.pointerId&&(gs=null)};function Ep(i){let t=new Set([...js,...ea.values()]);Lt.update(i,t,$s,ht("boost").getAttribute("aria-pressed")==="true");let[e,n]=Fd(Lt.position);ht("pointer").setAttribute("transform","translate("+e+","+n+") rotate("+-Lt.yaw*180/Math.PI+")"),ht("altitude").textContent=Math.round(Lt.altitude*3.28084)+" ft AGL",Mc(Lt,!1,i)}xp(ti);requestAnimationFrame(Ap);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
