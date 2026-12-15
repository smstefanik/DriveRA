(()=>{var jh={quality:["Performance","Balanced","High","Ultra"],weather:["Sun","Rain"],season:["Summer","Autumn"]},Je={quality:matchMedia("(pointer:coarse)").matches?1:2,weather:0,season:0};for(let n in jh)try{let t=jh[n].indexOf(localStorage.getItem("ra-"+n));t>=0&&(Je[n]=t)}catch{}function dd(n){let t=document.createElement("fieldset");t.id="graphics",t.innerHTML="<legend>Road America graphics</legend>";for(let[e,i]of Object.entries(jh)){let r=document.createElement("label"),s=document.createElement("select");r.textContent=e;for(let o of i)s.add(new Option(o));s.selectedIndex=Je[e],s.onchange=()=>{Je[e]=s.selectedIndex;try{localStorage.setItem("ra-"+e,s.value)}catch{}},r.append(s),t.append(r)}n.querySelector("#handling").after(t)}var Zd=0,Ou=1,Jd=2;var ku=1,gc=2,zi=3,ir=0,an=1,De=2,ar=0,Yr=1,ss=2,zu=3,Vu=4,$d=5,br=100,Kd=101,jd=102,Qd=103,t0=104,e0=200,n0=201,i0=202,r0=203,Vl=204,Gl=205,s0=206,o0=207,a0=208,l0=209,c0=210,h0=211,u0=212,f0=213,d0=214,xc=0,_c=1,yc=2,Zr=3,vc=4,Mc=5,bc=6,Sc=7,wc=0,p0=1,m0=2,Ei=0,g0=1,x0=2,_0=3,y0=4,v0=5,M0=6,Tc=7;var Gu=300,os=301,as=302,Ac=303,Ec=304,Na=306,fn=1e3,Mr=1001,Hl=1002,Fn=1003,b0=1004;var Fa=1005;var bi=1006,Cc=1007;var Tr=1008;var jn=1009,Hu=1010,Wu=1011,po=1012,Rc=1013,Ar=1014,Ci=1015,Vi=1016,Pc=1017,Ic=1018,mo=1020,Xu=35902,qu=35899,Yu=1021,Zu=1022,hi=1023,Ks=1026,go=1027,Lc=1028,Dc=1029,Ju=1030,Uc=1031;var Nc=1033,Ba=33776,Oa=33777,ka=33778,za=33779,Fc=35840,Bc=35841,Oc=35842,kc=35843,zc=36196,Vc=37492,Gc=37496,Hc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Zc=37813,Jc=37814,$c=37815,Kc=37816,jc=37817,Qc=37818,th=37819,eh=37820,nh=37821,ih=36492,rh=36494,sh=36495,oh=36283,ah=36284,lh=36285,ch=36286;var sa=2300,Wl=2301,zl=2302,Au=2400,Eu=2401,Cu=2402;var S0=3200,w0=3201;var hh=0,T0=1,lr="",Ln="srgb",Jr="srgb-linear",oa="linear",ke="srgb";var qr=7680;var Ru=519,A0=512,E0=513,C0=514,$u=515,R0=516,P0=517,I0=518,L0=519,Xl=35044,Ku=35048;var ju="300 es",Mi=2e3,aa=2001;var rr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=1234567,ea=Math.PI/180,$r=180/Math.PI;function Bi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function Qu(n,t){return(n%t+t)%t}function i1(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function r1(n,t,e){return n!==t?(e-n)/(t-n):0}function na(n,t,e){return(1-e)*n+e*t}function s1(n,t,e,i){return na(n,t,1-Math.exp(-e*i))}function o1(n,t=1){return t-Math.abs(Qu(n,t*2)-t)}function a1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function l1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function c1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function h1(n,t){return n+Math.random()*(t-n)}function u1(n){return n*(.5-Math.random())}function f1(n){n!==void 0&&(pd=n);let t=pd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function d1(n){return n*ea}function p1(n){return n*$r}function m1(n){return(n&n-1)===0&&n!==0}function g1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function x1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _1(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),d=o((t-i)/2),f=s((i-t)/2),p=o((i-t)/2);switch(r){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Er={DEG2RAD:ea,RAD2DEG:$r,generateUUID:Bi,clamp:Me,euclideanModulo:Qu,mapLinear:i1,inverseLerp:r1,lerp:na,damp:s1,pingpong:o1,smoothstep:a1,smootherstep:l1,randInt:c1,randFloat:h1,randFloatSpread:u1,seededRandom:f1,degToRad:d1,radToDeg:p1,isPowerOfTwo:m1,ceilPowerOfTwo:g1,floorPowerOfTwo:x1,setQuaternionFromProperEuler:_1,normalize:Oe,denormalize:vi},Mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sr=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let m=1-a,g=l*d+c*f+h*p+u*x,y=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let b=Math.sqrt(M),T=Math.atan2(b,g*y);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}let _=a*y;if(l=l*m+d*_,c=c*m+f*_,h=h*m+p*_,u=u*m+x*_,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qh.copy(this).projectOnVector(t),this.sub(Qh)}reflect(t){return this.sub(Qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qh=new U,md=new sr,pe=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=r[0],m=r[3],g=r[6],y=r[1],M=r[4],_=r[7],b=r[2],T=r[5],E=r[8];return s[0]=o*x+a*y+l*b,s[3]=o*m+a*M+l*T,s[6]=o*g+a*_+l*E,s[1]=c*x+h*y+u*b,s[4]=c*m+h*M+u*T,s[7]=c*g+h*_+u*E,s[2]=d*x+f*y+p*b,s[5]=d*m+f*M+p*T,s[8]=d*g+f*_+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=e*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tu.makeScale(t,e)),this}rotate(t){return this.premultiply(tu.makeRotation(-t)),this}translate(t,e){return this.premultiply(tu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tu=new pe;function tf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function la(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function D0(){let n=la("canvas");return n.style.display="block",n}var gd={};function js(n){n in gd||(gd[n]=!0,console.warn(n))}function U0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var xd=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y1(){let n={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ke&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(r.r=Js(r.r),r.g=Js(r.g),r.b=Js(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===lr?oa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jr]:{primaries:t,whitePoint:i,transfer:oa,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var Le=y1();function nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ls,ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ls===void 0&&(Ls=la("canvas")),Ls.width=t.width,Ls.height=t.height;let r=Ls.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=nr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(nr(e[i]/255)*255):e[i]=nr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},v1=0,Qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(eu(r[o].image)):s.push(eu(r[o]))}else s=eu(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function eu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var M1=0,nu=new U,Dn=class n extends rr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Mr,r=Mr,s=bi,o=Tr,a=hi,l=jn,c=n.DEFAULT_ANISOTROPY,h=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Bi(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case Mr:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case Mr:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Gu;Dn.DEFAULT_ANISOTROPY=1;var Ze=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,b=(g+1)/2,T=(h+d)/4,E=(u+x)/4,C=(p+m)/4;return M>_&&M>b?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=E/i):_>b?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=T/r,s=C/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=E/s,r=C/s),this.set(i,r,s,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends rr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new Dn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Yl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends Dn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends Dn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(s,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ul.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ul.copy(i.boundingBox)),ul.applyMatrix4(t.matrixWorld),this.union(ul)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wo),fl.subVectors(this.max,Wo),Ds.subVectors(t.a,Wo),Us.subVectors(t.b,Wo),Ns.subVectors(t.c,Wo),mr.subVectors(Us,Ds),gr.subVectors(Ns,Us),Gr.subVectors(Ds,Ns);let e=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Gr.z,Gr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Gr.z,0,-Gr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Gr.y,Gr.x,0];return!iu(e,Ds,Us,Ns,fl)||(e=[1,0,0,0,1,0,0,0,1],!iu(e,Ds,Us,Ns,fl))?!1:(dl.crossVectors(mr,gr),e=[dl.x,dl.y,dl.z],iu(e,Ds,Us,Ns,fl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new U,new U,new U,new U,new U,new U,new U,new U],xi=new U,ul=new Oi,Ds=new U,Us=new U,Ns=new U,mr=new U,gr=new U,Gr=new U,Wo=new U,fl=new U,dl=new U,Hr=new U;function iu(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Hr.fromArray(n,s);let a=r.x*Math.abs(Hr.x)+r.y*Math.abs(Hr.y)+r.z*Math.abs(Hr.z),l=t.dot(Hr),c=e.dot(Hr),h=i.dot(Hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var b1=new Oi,Xo=new U,ru=new U,ai=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):b1.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Xo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(ru)),this.expandByPoint(Xo.copy(t.center).sub(ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ki=new U,su=new U,pl=new U,xr=new U,ou=new U,ml=new U,au=new U,to=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){su.copy(t).add(e).multiplyScalar(.5),pl.copy(e).sub(t).normalize(),xr.copy(this.origin).sub(su);let s=t.distanceTo(e)*.5,o=-this.direction.dot(pl),a=xr.dot(this.direction),l=-xr.dot(pl),c=xr.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(su).addScaledVector(pl,d),f}intersectSphere(t,e){Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,r,s){ou.subVectors(e,t),ml.subVectors(i,t),au.crossVectors(ou,ml);let o=this.direction.dot(au),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xr.subVectors(this.origin,t);let l=a*this.direction.dot(ml.crossVectors(xr,ml));if(l<0)return null;let c=a*this.direction.dot(ou.cross(xr));if(c<0||l+c>o)return null;let h=-a*xr.dot(au);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class n{constructor(t,e,i,r,s,o,a,l,c,h,u,d,f,p,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,d,f,p,x,m)}set(t,e,i,r,s,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Fs.setFromMatrixColumn(t,0).length(),s=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S1,t,w1)}lookAt(t,e,i){let r=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),_r.crossVectors(i,Yn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),_r.crossVectors(i,Yn)),_r.normalize(),gl.crossVectors(Yn,_r),r[0]=_r.x,r[4]=gl.x,r[8]=Yn.x,r[1]=_r.y,r[5]=gl.y,r[9]=Yn.y,r[2]=_r.z,r[6]=gl.z,r[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],_=i[11],b=i[15],T=r[0],E=r[4],C=r[8],v=r[12],S=r[1],w=r[5],L=r[9],P=r[13],D=r[2],F=r[6],N=r[10],G=r[14],O=r[3],K=r[7],lt=r[11],et=r[15];return s[0]=o*T+a*S+l*D+c*O,s[4]=o*E+a*w+l*F+c*K,s[8]=o*C+a*L+l*N+c*lt,s[12]=o*v+a*P+l*G+c*et,s[1]=h*T+u*S+d*D+f*O,s[5]=h*E+u*w+d*F+f*K,s[9]=h*C+u*L+d*N+f*lt,s[13]=h*v+u*P+d*G+f*et,s[2]=p*T+x*S+m*D+g*O,s[6]=p*E+x*w+m*F+g*K,s[10]=p*C+x*L+m*N+g*lt,s[14]=p*v+x*P+m*G+g*et,s[3]=y*T+M*S+_*D+b*O,s[7]=y*E+M*w+_*F+b*K,s[11]=y*C+M*L+_*N+b*lt,s[15]=y*v+M*P+_*G+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+s*l*u-r*c*u-s*a*d+i*c*d+r*a*f-i*l*f)+x*(+e*l*f-e*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+g*(-r*a*h-e*l*u+e*a*d+r*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=u*m*c-x*d*c+x*l*f-a*m*f-u*l*g+a*d*g,M=p*d*c-h*m*c-p*l*f+o*m*f+h*l*g-o*d*g,_=h*x*c-p*u*c+p*a*f-o*x*f-h*a*g+o*u*g,b=p*u*l-h*x*l-p*a*d+o*x*d+h*a*m-o*u*m,T=e*y+i*M+r*_+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=y*E,t[1]=(x*d*s-u*m*s-x*r*f+i*m*f+u*r*g-i*d*g)*E,t[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*g+i*l*g)*E,t[3]=(u*l*s-a*d*s-u*r*c+i*d*c+a*r*f-i*l*f)*E,t[4]=M*E,t[5]=(h*m*s-p*d*s+p*r*f-e*m*f-h*r*g+e*d*g)*E,t[6]=(p*l*s-o*m*s-p*r*c+e*m*c+o*r*g-e*l*g)*E,t[7]=(o*d*s-h*l*s+h*r*c-e*d*c-o*r*f+e*l*f)*E,t[8]=_*E,t[9]=(p*u*s-h*x*s-p*i*f+e*x*f+h*i*g-e*u*g)*E,t[10]=(o*x*s-p*a*s+p*i*c-e*x*c-o*i*g+e*a*g)*E,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*f-e*a*f)*E,t[12]=b*E,t[13]=(h*x*r-p*u*r+p*i*d-e*x*d-h*i*m+e*u*m)*E,t[14]=(p*a*r-o*x*r-p*i*l+e*x*l+o*i*m-e*a*m)*E,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*d+e*a*d)*E,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,x=o*h,m=o*u,g=a*u,y=l*c,M=l*h,_=l*u,b=i.x,T=i.y,E=i.z;return r[0]=(1-(x+g))*b,r[1]=(f+_)*b,r[2]=(p-M)*b,r[3]=0,r[4]=(f-_)*T,r[5]=(1-(d+g))*T,r[6]=(m+y)*T,r[7]=0,r[8]=(p+M)*E,r[9]=(m-y)*E,r[10]=(1-(d+x))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Fs.set(r[0],r[1],r[2]).length(),o=Fs.set(r[4],r[5],r[6]).length(),a=Fs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],_i.copy(this);let c=1/s,h=1/o,u=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Mi,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-r),d=(e+t)/(e-t),f=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===Mi)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===aa)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Mi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-r),d=-(e+t)/(e-t),f=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===Mi)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===aa)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Fs=new U,_i=new Pe,S1=new U(0,0,0),w1=new U(1,1,1),_r=new U,gl=new U,Yn=new U,yd=new Pe,vd=new sr,On=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vd.setFromEuler(this),this.setFromQuaternion(vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},T1=0,Md=new U,Bs=new sr,ji=new Pe,xl=new U,qo=new U,A1=new U,E1=new sr,bd=new U(1,0,0),Sd=new U(0,1,0),wd=new U(0,0,1),Td={type:"added"},C1={type:"removed"},Os={type:"childadded",child:null},lu={type:"childremoved",child:null},We=class n extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new On,i=new sr,r=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new pe}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(bd,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(wd,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bd,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xl.copy(t):xl.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(qo,xl,this.up):ji.lookAt(xl,qo,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(ji),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Td),Os.child=t,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(C1),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Td),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,A1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,E1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};We.DEFAULT_UP=new U(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new U,Qi=new U,cu=new U,tr=new U,ks=new U,zs=new U,Ad=new U,hu=new U,uu=new U,fu=new U,du=new Ze,pu=new Ze,mu=new Ze,er=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),yi.subVectors(t,e),r.cross(yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){yi.subVectors(r,e),Qi.subVectors(i,e),cu.subVectors(t,e);let o=yi.dot(yi),a=yi.dot(Qi),l=yi.dot(cu),c=Qi.dot(Qi),h=Qi.dot(cu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,tr.x),l.addScaledVector(o,tr.y),l.addScaledVector(a,tr.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return du.setScalar(0),pu.setScalar(0),mu.setScalar(0),du.fromBufferAttribute(t,e),pu.fromBufferAttribute(t,i),mu.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(du,s.x),o.addScaledVector(pu,s.y),o.addScaledVector(mu,s.z),o}static isFrontFacing(t,e,i,r){return yi.subVectors(i,e),Qi.subVectors(t,e),yi.cross(Qi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),yi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;ks.subVectors(r,i),zs.subVectors(s,i),hu.subVectors(t,i);let l=ks.dot(hu),c=zs.dot(hu);if(l<=0&&c<=0)return e.copy(i);uu.subVectors(t,r);let h=ks.dot(uu),u=zs.dot(uu);if(h>=0&&u<=h)return e.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ks,o);fu.subVectors(t,s);let f=ks.dot(fu),p=zs.dot(fu);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(zs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Ad.subVectors(s,r),a=(u-h)/(u-h+(f-p)),e.copy(r).addScaledVector(Ad,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(i).addScaledVector(ks,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},N0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},_l={h:0,s:0,l:0};function gu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Le.workingColorSpace){if(t=Qu(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=gu(o,s,t+1/3),this.g=gu(o,s,t),this.b=gu(o,s,t-1/3)}return Le.colorSpaceToWorking(this,r),this}setStyle(t,e=Ln){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let i=N0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return Le.workingToColorSpace(wn.copy(this),t),Math.round(Me(wn.r*255,0,255))*65536+Math.round(Me(wn.g*255,0,255))*256+Math.round(Me(wn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(wn.copy(this),e);let i=wn.r,r=wn.g,s=wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Ln){Le.workingToColorSpace(wn.copy(this),t);let e=wn.r,i=wn.g,r=wn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(yr),this.setHSL(yr.h+t,yr.s+e,yr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yr),t.getHSL(_l);let i=na(yr.h,_l.h,e),r=na(yr.s,_l.s,e),s=na(yr.l,_l.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Wt;Wt.NAMES=N0;var R1=0,li=class extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Yr,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Gl,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(i.blending=this.blending),this.side!==ir&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vl&&(i.blendSrc=this.blendSrc),this.blendDst!==Gl&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jt=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new U,yl=new Mt,P1=0,rn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xl,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yl.fromBufferAttribute(this,e),yl.applyMatrix3(t),this.setXY(e,yl.x,yl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),r=Oe(r,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}};var ua=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fa=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},I1=0,oi=new Pe,xu=new We,Vs=new U,Zn=new Oi,Yo=new Oi,hn=new U,Se=class n extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tf(t)?fa:ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new pe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return xu.lookAt(t),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Zn.min,Yo.min),Zn.expandByPoint(hn),hn.addVectors(Zn.max,Yo.max),Zn.expandByPoint(hn)):(Zn.expandByPoint(Yo.min),Zn.expandByPoint(Yo.max))}Zn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)hn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(hn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),hn.add(Vs)),r=Math.max(r,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new U,l[C]=new U;let c=new U,h=new U,u=new U,d=new Mt,f=new Mt,p=new Mt,x=new U,m=new U;function g(C,v,S){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,S),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,v),p.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let w=1/(f.x*p.y-p.x*f.y);isFinite(w)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(w),a[C].add(x),a[v].add(x),a[S].add(x),l[C].add(m),l[v].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,v=y.length;C<v;++C){let S=y[C],w=S.start,L=S.count;for(let P=w,D=w+L;P<D;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new U,_=new U,b=new U,T=new U;function E(C){b.fromBufferAttribute(r,C),T.copy(b);let v=a[C];M.copy(v),M.sub(b.multiplyScalar(b.dot(v))).normalize(),_.crossVectors(T,v);let w=_.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,w)}for(let C=0,v=y.length;C<v;++C){let S=y[C],w=S.start,L=S.count;for(let P=w,D=w+L;P<D;P+=3)E(t.getX(P+0)),E(t.getX(P+1)),E(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new rn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new Pe,Wr=new to,vl=new ai,Cd=new U,Ml=new U,bl=new U,Sl=new U,_u=new U,wl=new U,Rd=new U,Tl=new U,$e=class extends We{constructor(t=new Se,e=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){wl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(_u.fromBufferAttribute(u,t),o?wl.addScaledVector(_u,h):wl.addScaledVector(_u.sub(e),h))}e.add(wl)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(s),Wr.copy(t.ray).recast(t.near),!(vl.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(vl,Cd)===null||Wr.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Ed.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(Ed),!(i.boundingBox!==null&&Wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){let T=a.getX(_),E=a.getX(_+1),C=a.getX(_+2);r=Al(this,g,t,i,c,h,u,T,E,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);r=Al(this,o,t,i,c,h,u,y,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){let T=_,E=_+1,C=_+2;r=Al(this,g,t,i,c,h,u,T,E,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,_=m+2;r=Al(this,o,t,i,c,h,u,y,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function L1(n,t,e,i,r,s,o,a){let l;if(t.side===an?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===ir,a),l===null)return null;Tl.copy(a),Tl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Tl);return c<e.near||c>e.far?null:{distance:c,point:Tl.clone(),object:n}}function Al(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Ml),n.getVertexPosition(l,bl),n.getVertexPosition(c,Sl);let h=L1(n,t,e,i,Ml,bl,Sl,Rd);if(h){let u=new U;er.getBarycoord(Rd,Ml,bl,Sl,u),r&&(h.uv=er.getInterpolatedAttribute(r,a,l,c,u,new Mt)),s&&(h.uv1=er.getInterpolatedAttribute(s,a,l,c,u,new Mt)),o&&(h.normal=er.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};er.getNormal(Ml,bl,Sl,d.normal),h.face=d,h.barycoord=u}return h}var gn=class n extends Se{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function p(x,m,g,y,M,_,b,T,E,C,v){let S=_/E,w=b/C,L=_/2,P=b/2,D=T/2,F=E+1,N=C+1,G=0,O=0,K=new U;for(let lt=0;lt<N;lt++){let et=lt*w-P;for(let mt=0;mt<F;mt++){let Et=mt*S-L;K[x]=Et*y,K[m]=et*M,K[g]=D,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[g]=T>0?1:-1,h.push(K.x,K.y,K.z),u.push(mt/E),u.push(1-lt/C),G+=1}}for(let lt=0;lt<C;lt++)for(let et=0;et<E;et++){let mt=d+et+F*lt,Et=d+et+F*(lt+1),Ht=d+(et+1)+F*(lt+1),Ct=d+(et+1)+F*lt;l.push(mt,Et,Ct),l.push(Et,Ht,Ct),O+=6}a.addGroup(f,O,v),f+=O,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=ls(n[e]);for(let r in i)t[r]=i[r]}return t}function D1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ef(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var F0={clone:ls,merge:An},U1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U1,this.fragmentShader=N1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=D1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},da=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vr=new U,Pd=new Mt,Id=new Mt,un=class extends da{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vr.x,vr.y).multiplyScalar(-t/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-t/vr.z)}getViewSize(t,e){return this.getViewBounds(t,Pd,Id),e.subVectors(Id,Pd)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ea*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Hs=1,eo=class extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new un(Gs,Hs,t,e);r.layers=this.layers,this.add(r);let s=new un(Gs,Hs,t,e);s.layers=this.layers,this.add(s);let o=new un(Gs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new un(Gs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new un(Gs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new un(Gs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},pa=class extends Dn{constructor(t=[],e=os,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},no=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new pa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gn(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:ar});s.uniforms.tEquirect.value=e;let o=new $e(r,s),a=e.minFilter;return e.minFilter===Tr&&(e.minFilter=bi),new eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},he=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},F1={type:"move"},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var jr=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ma=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new U,ro=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),r=Oe(r,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ci=class extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ws,Zo=new U,Xs=new U,qs=new U,Ys=new Mt,Jo=new Mt,B0=new Pe,El=new U,$o=new U,Cl=new U,Ld=new Mt,yu=new Mt,Dd=new Mt,Si=class extends We{constructor(t=new ci){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ma(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new ro(i,3,0,!1)),Ws.setAttribute("uv",new ro(i,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new Mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),B0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Rl(El.set(-.5,-.5,0),qs,o,Xs,r,s),Rl($o.set(.5,-.5,0),qs,o,Xs,r,s),Rl(Cl.set(.5,.5,0),qs,o,Xs,r,s),Ld.set(0,0),yu.set(1,0),Dd.set(1,1);let a=t.ray.intersectTriangle(El,$o,Cl,!1,Zo);if(a===null&&(Rl($o.set(-.5,.5,0),qs,o,Xs,r,s),yu.set(0,1),a=t.ray.intersectTriangle(El,Cl,$o,!1,Zo),a===null))return;let l=t.ray.origin.distanceTo(Zo);l<t.near||l>t.far||e.push({distance:l,point:Zo.clone(),uv:er.getInterpolation(Zo,El,$o,Cl,Ld,yu,Dd,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Rl(n,t,e,i,r,s){Ys.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Jo.x=s*Ys.x-r*Ys.y,Jo.y=r*Ys.x+s*Ys.y):Jo.copy(Ys),n.copy(t),n.x+=Jo.x,n.y+=Jo.y,n.applyMatrix4(B0)}var Jl=class extends Dn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=Fn,h=Fn,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var so=class extends rn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Pe,Ud=new Pe,Pl=[],Nd=new Oi,B1=new Pe,Ko=new $e,jo=new ai,kn=class extends $e{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new so(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,B1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),Nd.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),jo.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),t.ray.intersectsSphere(jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Zs),Ud.multiplyMatrices(i,Zs),Ko.matrixWorld=Ud,Ko.raycast(t,Pl);for(let o=0,a=Pl.length;o<a;o++){let l=Pl[o];l.instanceId=s,l.object=this,e.push(l)}Pl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new so(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jl(new Float32Array(r*this.count),r,this.count,Lc,Ci));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vu=new U,O1=new U,k1=new pe,Fi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=vu.subVectors(i,e).cross(O1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(vu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||k1.getNormalMatrix(t),r=this.coplanarPoint(vu).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xr=new ai,z1=new Mt(.5,.5),Il=new U,oo=class{constructor(t=new Fi,e=new Fi,i=new Fi,r=new Fi,s=new Fi,o=new Fi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],y=s[12],M=s[13],_=s[14],b=s[15];if(r[0].setComponents(c-o,f-h,g-p,b-y).normalize(),r[1].setComponents(c+o,f+h,g+p,b+y).normalize(),r[2].setComponents(c+a,f+u,g+x,b+M).normalize(),r[3].setComponents(c-a,f-u,g-x,b-M).normalize(),i)r[4].setComponents(l,d,m,_).normalize(),r[5].setComponents(c-l,f-d,g-m,b-_).normalize();else if(r[4].setComponents(c-l,f-d,g-m,b-_).normalize(),e===Mi)r[5].setComponents(c+l,f+d,g+m,b+_).normalize();else if(e===aa)r[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(t){Xr.center.set(0,0,0);let e=z1.distanceTo(t.center);return Xr.radius=.7071067811865476+e,Xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Il.x=r.normal.x>0?t.max.x:t.min.x,Il.y=r.normal.y>0?t.max.y:t.min.y,Il.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ao=class extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$l=new U,Kl=new U,Fd=new Pe,Qo=new to,Ll=new ai,Mu=new U,Bd=new U,jl=class extends We{constructor(t=new Se,e=new ao){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)$l.fromBufferAttribute(e,r-1),Kl.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=$l.distanceTo(Kl);t.setAttribute("lineDistance",new oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(r),Ll.radius+=s,t.ray.intersectsSphere(Ll)===!1)return;Fd.copy(r).invert(),Qo.copy(t.ray).applyMatrix4(Fd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),M=Dl(this,t,Qo,l,g,y,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Dl(this,t,Qo,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=Dl(this,t,Qo,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Dl(this,t,Qo,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Dl(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if($l.fromBufferAttribute(a,r),Kl.fromBufferAttribute(a,s),e.distanceSqToSegment($l,Kl,Mu,Bd)>i)return;Mu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Mu);if(!(c<t.near||c>t.far))return{distance:c,point:Bd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Od=new U,kd=new U,ga=class extends jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)Od.fromBufferAttribute(e,r),kd.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Od.distanceTo(kd);t.setAttribute("lineDistance",new oe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lo=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zd=new Pe,Pu=new to,Ul=new ai,Nl=new U,xa=class extends We{constructor(t=new Se,e=new lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=s,t.ray.intersectsSphere(Ul)===!1)return;zd.copy(r).invert(),Pu.copy(t.ray).applyMatrix4(zd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Nl.fromBufferAttribute(u,m),Vd(Nl,m,l,r,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Nl.fromBufferAttribute(u,p),Vd(Nl,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Vd(n,t,e,i,r,s,o){let a=Pu.distanceSqToPoint(n);if(a<e){let l=new U;Pu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _a=class extends Dn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends Dn{constructor(t,e,i=Ar,r,s,o,a=Fn,l=Fn,c,h=Ks,u=1){if(h!==Ks&&h!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ya=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ki=class n extends Se{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new U,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jn=class n extends Se{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function y(){let _=new U,b=new U,T=0,E=(e-t)/i;for(let C=0;C<=s;C++){let v=[],S=C/s,w=S*(e-t)+t;for(let L=0;L<=r;L++){let P=L/r,D=P*l+a,F=Math.sin(D),N=Math.cos(D);b.x=w*F,b.y=-S*i+m,b.z=w*N,u.push(b.x,b.y,b.z),_.set(F,E,N).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-S),v.push(p++)}x.push(v)}for(let C=0;C<r;C++)for(let v=0;v<s;v++){let S=x[v][C],w=x[v+1][C],L=x[v+1][C+1],P=x[v][C+1];(t>0||v!==0)&&(h.push(S,w,P),T+=3),(e>0||v!==s-1)&&(h.push(w,L,P),T+=3)}c.addGroup(g,T,0),g+=T}function M(_){let b=p,T=new Mt,E=new U,C=0,v=_===!0?t:e,S=_===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),p++;let w=p;for(let L=0;L<=r;L++){let D=L/r*l+a,F=Math.cos(D),N=Math.sin(D);E.x=v*N,E.y=m*S,E.z=v*F,u.push(E.x,E.y,E.z),d.push(0,S,0),T.x=F*.5+.5,T.y=N*.5*S+.5,f.push(T.x,T.y),p++}for(let L=0;L<r;L++){let P=b+L,D=w+L;_===!0?h.push(D,D+1,P):h.push(D+1,D,P),C+=3}c.addGroup(g,C,_===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new Mt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,r=[],s=[],o=[],a=new U,l=new Pe;for(let f=0;f<=t;f++){let p=f/t;r[f]=this.getTangentAt(p,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Me(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Me(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},co=class extends $n{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ql=class extends co{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Fl=new U,bu=new nf,Su=new nf,wu=new nf,wi=class extends $n{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new U){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Fl.subVectors(r[0],r[1]).add(r[0]),c=Fl);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Fl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Fl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),bu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Su.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),wu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Su.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(bu.calc(l),Su.calc(l),wu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new U().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gd(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function V1(n,t){let e=1-n;return e*e*t}function G1(n,t){return 2*(1-n)*n*t}function H1(n,t){return n*n*t}function ia(n,t,e,i){return V1(n,t)+G1(n,e)+H1(n,i)}function W1(n,t){let e=1-n;return e*e*e*t}function X1(n,t){let e=1-n;return 3*e*e*n*t}function q1(n,t){return 3*(1-n)*n*n*t}function Y1(n,t){return n*n*n*t}function ra(n,t,e,i,r){return W1(n,t)+X1(n,e)+q1(n,i)+Y1(n,r)}var va=class extends $n{constructor(t=new Mt,e=new Mt,i=new Mt,r=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Mt){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ra(t,r.x,s.x,o.x,a.x),ra(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends $n{constructor(t=new U,e=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new U){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ra(t,r.x,s.x,o.x,a.x),ra(t,r.y,s.y,o.y,a.y),ra(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends $n{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends $n{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends $n{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ia(t,r.x,s.x,o.x),ia(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends $n{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ia(t,r.x,s.x,o.x),ia(t,r.y,s.y,o.y),ia(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Gd(a,l.x,c.x,h.x,u.x),Gd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Mt().fromArray(r))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:wi,CubicBezierCurve:va,CubicBezierCurve3:tc,EllipseCurve:co,LineCurve:Ma,LineCurve3:ec,QuadraticBezierCurve:ba,QuadraticBezierCurve3:Sa,SplineCurve:wa}),nc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Iu[r.type]().fromJSON(r))}return this}},Ta=class extends nc{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ma(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new ba(this.currentPoint.clone(),new Mt(t,e),new Mt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new va(this.currentPoint.clone(),new Mt(t,e),new Mt(i,r),new Mt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new co(t,e,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ho=class extends Ta{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Ta().fromJSON(r))}return this}};function Z1(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=O0(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Q1(n,t,s,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<r;d+=e){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Aa(s,o,e,a,l,c,0),o}function O0(n,t,e,i,r){let s;if(r===h2(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Hd(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Hd(o/i|0,n[o],n[o+1],s);return s&&uo(s,s.next)&&(Ca(s),s=s.next),s}function ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(uo(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Ca(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Aa(n,t,e,i,r,s,o){if(!n)return;!o&&s&&r2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?$1(n,i,r,s):J1(n)){t.push(l.i,n.i,c.i),Ca(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=K1(ts(n),t),Aa(n,t,e,i,r,s,2)):o===2&&j1(n,t,e,i,r,s):Aa(ts(n),t,e,i,r,s,1);break}}}function J1(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),d=Math.max(r,s,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ta(r,a,s,l,o,c,p.x,p.y)&&Qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $1(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Qe(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=Lu(f,p,t,e,i),y=Lu(x,m,t,e,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&ta(a,h,l,u,c,d,M.x,M.y)&&Qe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==r&&_!==o&&ta(a,h,l,u,c,d,_.x,_.y)&&Qe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&ta(a,h,l,u,c,d,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==r&&_!==o&&ta(a,h,l,u,c,d,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function K1(n,t){let e=n;do{let i=e.prev,r=e.next.next;!uo(i,r)&&z0(i,e,e.next,r)&&Ea(i,r)&&Ea(r,i)&&(t.push(i.i,e.i,r.i),Ca(e),Ca(e.next),e=n=r),e=e.next}while(e!==n);return ts(e)}function j1(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a2(o,a)){let l=V0(o,a);o=ts(o,o.next),l=ts(l,l.next),Aa(o,t,e,i,r,s,0),Aa(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Q1(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=O0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(o2(c))}r.sort(t2);for(let s=0;s<r.length;s++)e=e2(r[s],e);return e}function t2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function e2(n,t){let e=n2(n,t);if(!e)return t;let i=V0(e,n);return ts(i,i.next),ts(e,e.next)}function n2(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(uo(n,e))return e;do{if(uo(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&k0(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let u=Math.abs(r-e.y)/(i-e.x);Ea(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&i2(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function i2(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function r2(n,t,e,i){let r=n;do r.z===0&&(r.z=Lu(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,s2(r)}function s2(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Lu(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function o2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function k0(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function ta(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&k0(n,t,e,i,r,s,o,a)}function a2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!l2(n,t)&&(Ea(n,t)&&Ea(t,n)&&c2(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||uo(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function uo(n,t){return n.x===t.x&&n.y===t.y}function z0(n,t,e,i){let r=Ol(Qe(n,t,e)),s=Ol(Qe(n,t,i)),o=Ol(Qe(e,i,n)),a=Ol(Qe(e,i,t));return!!(r!==s&&o!==a||r===0&&Bl(n,e,t)||s===0&&Bl(n,i,t)||o===0&&Bl(e,n,i)||a===0&&Bl(e,t,i))}function Bl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ol(n){return n>0?1:n<0?-1:0}function l2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&z0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ea(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function c2(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function V0(n,t){let e=Du(n.i,n.x,n.y),i=Du(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Hd(n,t,e,i){let r=Du(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ca(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Du(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h2(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Uu=class{static triangulate(t,e,i=2){return Z1(t,e,i)}},$s=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Wd(t),Xd(i,t);let o=t.length;e.forEach(Wd);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Xd(i,e[l]);let a=Uu.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Wd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ti=class n extends Se{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Me(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,d=new Mt,f=new U,p=new U,x=new U,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let M=i+y*h*r,_=Math.sin(M),b=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*b,o.push(u.x,u.y,u.z),d.x=y/e,d.y=T/(t.length-1),a.push(d.x,d.y);let E=l[3*T+0]*_,C=l[3*T+1],v=l[3*T+0]*b;c.push(E,C,v)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,b=_,T=_+t.length,E=_+t.length+1,C=_+1;s.push(b,T,C),s.push(E,C,T)}this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var we=class n extends Se{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let M=0;M<c;M++){let _=M*u-s;p.push(_,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,_=y+c*(g+1),b=y+1+c*(g+1),T=y+1+c*g;f.push(M,_,T),f.push(_,b,T)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ra=class n extends Se{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/r,f=new U,p=new Mt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let g=s+m/i*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let g=0;g<i;g++){let y=g+m,M=y,_=y+i+1,b=y+i+2,T=y+1;a.push(M,_,T),a.push(_,b,T)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Pa=class n extends Se{constructor(t=new ho([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(s,3)),this.setAttribute("uv",new oe(o,2));function c(h){let u=r.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;$s.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];$s.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=$s.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],M=y[0]+u,_=y[1]+u,b=y[2]+u;i.push(M,_,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return u2(e,t)}static fromJSON(t,e){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];i.push(o)}return new n(i,t.curveSegments)}};function u2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}var Ai=class n extends Se{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],M=g/i,_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let T=b/e;u.x=-t*Math.cos(r+T*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(r+T*s)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+_,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],b=h[g+1][y],T=h[g+1][y+1];(g!==0||o>0)&&f.push(M,_,T),(g!==i-1||l<Math.PI)&&f.push(_,b,T)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class n extends Se{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let p=0;p<=r;p++){let x=p/r*s,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=r;p++){let x=(r+1)*f+p-1,m=(r+1)*(f-1)+p-1,g=(r+1)*(f-1)+p,y=(r+1)*f+p;o.push(x,m,y),o.push(m,g,y)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ia=class n extends Se{constructor(t=new Sa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Mt,h=new U,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function x(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),y(),g()}function m(M){h=t.getPointAt(M/e,h);let _=o.normals[M],b=o.binormals[M];for(let T=0;T<=r;T++){let E=T/r*Math.PI*2,C=Math.sin(E),v=-Math.cos(E);l.x=v*_.x+C*b.x,l.y=v*_.y+C*b.y,l.z=v*_.z+C*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=r;_++){let b=(r+1)*(M-1)+(_-1),T=(r+1)*M+(_-1),E=(r+1)*M+_,C=(r+1)*(M-1)+_;p.push(b,T,C),p.push(T,E,C)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=r;_++)c.x=M/e,c.y=_/r,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Iu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var _n=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},La=class extends _n{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Tn=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ic=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function f2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var es=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sc=class extends es{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eu:s=t,a=2*e-i;break;case Cu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eu:o=t,l=2*i-e;break;case Cu:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(r-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let b=0;b!==a;++b)s[b]=g*o[h+b]+y*o[c+b]+M*o[l+b]+_*o[u+b];return s}},oc=class extends es{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},ac=class extends es{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kl(e,this.TimeBufferType),this.values=kl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:kl(t.times,Array),values:kl(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case zl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&f2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Wl;var Sr=class extends Kn{constructor(t,e,i){super(t,e,i)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=sa;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Kn{constructor(t,e,i,r){super(t,e,i,r)}};lc.prototype.ValueTypeName="color";var cc=class extends Kn{constructor(t,e,i,r){super(t,e,i,r)}};cc.prototype.ValueTypeName="number";var hc=class extends es{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)sr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Da=class extends Kn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Kn{constructor(t,e,i){super(t,e,i)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=sa;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Kn{constructor(t,e,i,r){super(t,e,i,r)}};uc.prototype.ValueTypeName="vector";var fc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},G0=new fc,dc=class{constructor(t){this.manager=t!==void 0?t:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ns=class extends fo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tu=new Pe,qd=new U,Yd=new U,pc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oo,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(qd),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Nu=class extends pc{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=$r*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ua=class extends fo{constructor(t,e,i=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Nu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var is=class extends da{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fu=class extends pc{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Fu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mc=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rf="\\[\\]\\.:\\/",d2=new RegExp("["+rf+"]","g"),sf="[^"+rf+"]",p2="[^"+rf.replace("\\.","")+"]",m2=/((?:WC+[\/:])*)/.source.replace("WC",sf),g2=/(WCOD+)?/.source.replace("WCOD",p2),x2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),_2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),y2=new RegExp("^"+m2+g2+x2+_2+"$"),v2=["material","materials","bones","map"],Bu=class{constructor(t,e,i){let r=i||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d2,"")}static parseTrackName(t){let e=y2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);v2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Bu;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bv=new Float32Array(1);function of(n,t,e,i){let r=M2(i);switch(e){case Yu:return n*t;case Lc:return n*t/r.components*r.byteLength;case Dc:return n*t/r.components*r.byteLength;case Ju:return n*t*2/r.components*r.byteLength;case Uc:return n*t*2/r.components*r.byteLength;case Zu:return n*t*3/r.components*r.byteLength;case hi:return n*t*4/r.components*r.byteLength;case Nc:return n*t*4/r.components*r.byteLength;case Ba:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ka:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bc:case kc:return Math.max(n,16)*Math.max(t,8)/4;case Fc:case Oc:return Math.max(n,8)*Math.max(t,8)/2;case zc:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ih:case rh:case sh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case oh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*8;case lh:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M2(n){switch(n){case jn:case Hu:return{byteLength:1,components:1};case po:case Wu:case Vi:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case Ar:case Rc:case Ci:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fp(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function A2(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var E2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C2=`#ifdef USE_ALPHAHASH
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
#endif`,R2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D2=`#ifdef USE_AOMAP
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
#endif`,U2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N2=`#ifdef USE_BATCHING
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
#endif`,F2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z2=`#ifdef USE_IRIDESCENCE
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
#endif`,V2=`#ifdef USE_BUMPMAP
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
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$2=`#define PI 3.141592653589793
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
} // validated`,K2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j2=`vec3 transformedNormal = objectNormal;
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
#endif`,Q2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Tg=`struct PhysicalMaterial {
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
}`,Ag=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u3=`float getShadowMask() {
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
}`,f3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d3=`#ifdef USE_SKINNING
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
#endif`,p3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m3=`#ifdef USE_SKINNING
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
#endif`,g3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v3=`#ifdef USE_TRANSMISSION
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
#endif`,M3=`#ifdef USE_TRANSMISSION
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
#endif`,b3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E3=`uniform sampler2D t2D;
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
}`,C3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L3=`#include <common>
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
}`,D3=`#if DEPTH_PACKING == 3200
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
}`,U3=`#define DISTANCE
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
}`,N3=`#define DISTANCE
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
}`,F3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O3=`uniform float scale;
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
}`,k3=`uniform vec3 diffuse;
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
}`,z3=`#include <common>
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
}`,V3=`uniform vec3 diffuse;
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
}`,G3=`#define LAMBERT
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
}`,H3=`#define LAMBERT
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
}`,W3=`#define MATCAP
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
}`,X3=`#define MATCAP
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
}`,q3=`#define NORMAL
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
}`,Y3=`#define NORMAL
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
}`,Z3=`#define PHONG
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
}`,J3=`#define PHONG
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
}`,$3=`#define STANDARD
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
}`,K3=`#define STANDARD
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
}`,j3=`#define TOON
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
}`,Q3=`#define TOON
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
}`,tx=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:E2,alphahash_pars_fragment:C2,alphamap_fragment:R2,alphamap_pars_fragment:P2,alphatest_fragment:I2,alphatest_pars_fragment:L2,aomap_fragment:D2,aomap_pars_fragment:U2,batching_pars_vertex:N2,batching_vertex:F2,begin_vertex:B2,beginnormal_vertex:O2,bsdfs:k2,iridescence_fragment:z2,bumpmap_pars_fragment:V2,clipping_planes_fragment:G2,clipping_planes_pars_fragment:H2,clipping_planes_pars_vertex:W2,clipping_planes_vertex:X2,color_fragment:q2,color_pars_fragment:Y2,color_pars_vertex:Z2,color_vertex:J2,common:$2,cube_uv_reflection_fragment:K2,defaultnormal_vertex:j2,displacementmap_pars_vertex:Q2,displacementmap_vertex:tg,emissivemap_fragment:eg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:rg,envmap_fragment:sg,envmap_common_pars_fragment:og,envmap_pars_fragment:ag,envmap_pars_vertex:lg,envmap_physical_pars_fragment:yg,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:fg,fog_pars_fragment:dg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:xg,lights_pars_begin:_g,lights_toon_fragment:vg,lights_toon_pars_fragment:Mg,lights_phong_fragment:bg,lights_phong_pars_fragment:Sg,lights_physical_fragment:wg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Eg,lights_fragment_end:Cg,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Lg,map_fragment:Dg,map_pars_fragment:Ug,map_particle_fragment:Ng,map_particle_pars_fragment:Fg,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:Og,morphinstance_vertex:kg,morphcolor_vertex:zg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Hg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:Zg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:Qg,opaque_fragment:t3,packing:e3,premultiplied_alpha_fragment:n3,project_vertex:i3,dithering_fragment:r3,dithering_pars_fragment:s3,roughnessmap_fragment:o3,roughnessmap_pars_fragment:a3,shadowmap_pars_fragment:l3,shadowmap_pars_vertex:c3,shadowmap_vertex:h3,shadowmask_pars_fragment:u3,skinbase_vertex:f3,skinning_pars_vertex:d3,skinning_vertex:p3,skinnormal_vertex:m3,specularmap_fragment:g3,specularmap_pars_fragment:x3,tonemapping_fragment:_3,tonemapping_pars_fragment:y3,transmission_fragment:v3,transmission_pars_fragment:M3,uv_pars_fragment:b3,uv_pars_vertex:S3,uv_vertex:w3,worldpos_vertex:T3,background_vert:A3,background_frag:E3,backgroundCube_vert:C3,backgroundCube_frag:R3,cube_vert:P3,cube_frag:I3,depth_vert:L3,depth_frag:D3,distanceRGBA_vert:U3,distanceRGBA_frag:N3,equirect_vert:F3,equirect_frag:B3,linedashed_vert:O3,linedashed_frag:k3,meshbasic_vert:z3,meshbasic_frag:V3,meshlambert_vert:G3,meshlambert_frag:H3,meshmatcap_vert:W3,meshmatcap_frag:X3,meshnormal_vert:q3,meshnormal_frag:Y3,meshphong_vert:Z3,meshphong_frag:J3,meshphysical_vert:$3,meshphysical_frag:K3,meshtoon_vert:j3,meshtoon_frag:Q3,points_vert:tx,points_frag:ex,shadow_vert:nx,shadow_frag:ix,sprite_vert:rx,sprite_frag:sx},Lt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Gi={basic:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:An([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:An([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:An([Lt.points,Lt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:An([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:An([Lt.common,Lt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:An([Lt.sprite,Lt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:An([Lt.common,Lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:An([Lt.lights,Lt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Gi.physical={uniforms:An([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var uh={r:0,b:0,g:0},cs=new On,ox=new Pe;function ax(n,t,e,i,r,s,o){let a=new Wt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,b=p(M);b===null?g(a,l):b&&b.isColor&&(g(b,1),_=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){let b=p(_);b&&(b.isCubeTexture||b.mapping===Na)?(h===void 0&&(h=new $e(new gn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ls(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),cs.copy(_.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(cs)),h.material.toneMapped=Le.getTransfer(b.colorSpace)!==ke,(u!==b||d!==b.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new $e(new we(2,2),new xn({name:"BackgroundMaterial",uniforms:ls(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Le.getTransfer(b.colorSpace)!==ke,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,_){M.getRGB(uh,ef(n)),i.buffers.color.setClear(uh.r,uh.g,uh.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:x,addToRenderList:m,dispose:y}}function lx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(S,w,L,P,D){let F=!1,N=u(P,L,w);s!==N&&(s=N,c(s.object)),F=f(S,P,L,D),F&&p(S,P,L,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(S,w,L,P),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,w,L){let P=L.wireframe===!0,D=i[S.id];D===void 0&&(D={},i[S.id]=D);let F=D[w.id];F===void 0&&(F={},D[w.id]=F);let N=F[P];return N===void 0&&(N=d(l()),F[P]=N),N}function d(S){let w=[],L=[],P=[];for(let D=0;D<e;D++)w[D]=0,L[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:P,object:S,attributes:{},index:null}}function f(S,w,L,P){let D=s.attributes,F=w.attributes,N=0,G=L.getAttributes();for(let O in G)if(G[O].location>=0){let lt=D[O],et=F[O];if(et===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),lt===void 0||lt.attribute!==et||et&&lt.data!==et.data)return!0;N++}return s.attributesNum!==N||s.index!==P}function p(S,w,L,P){let D={},F=w.attributes,N=0,G=L.getAttributes();for(let O in G)if(G[O].location>=0){let lt=F[O];lt===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));let et={};et.attribute=lt,lt&&lt.data&&(et.data=lt.data),D[O]=et,N++}s.attributes=D,s.attributesNum=N,s.index=P}function x(){let S=s.newAttributes;for(let w=0,L=S.length;w<L;w++)S[w]=0}function m(S){g(S,0)}function g(S,w){let L=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;L[S]=1,P[S]===0&&(n.enableVertexAttribArray(S),P[S]=1),D[S]!==w&&(n.vertexAttribDivisor(S,w),D[S]=w)}function y(){let S=s.newAttributes,w=s.enabledAttributes;for(let L=0,P=w.length;L<P;L++)w[L]!==S[L]&&(n.disableVertexAttribArray(L),w[L]=0)}function M(S,w,L,P,D,F,N){N===!0?n.vertexAttribIPointer(S,w,L,D,F):n.vertexAttribPointer(S,w,L,P,D,F)}function _(S,w,L,P){x();let D=P.attributes,F=L.getAttributes(),N=w.defaultAttributeValues;for(let G in F){let O=F[G];if(O.location>=0){let K=D[G];if(K===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){let lt=K.normalized,et=K.itemSize,mt=t.get(K);if(mt===void 0)continue;let Et=mt.buffer,Ht=mt.type,Ct=mt.bytesPerElement,V=Ht===n.INT||Ht===n.UNSIGNED_INT||K.gpuType===Rc;if(K.isInterleavedBufferAttribute){let rt=K.data,ct=rt.stride,Rt=K.offset;if(rt.isInstancedInterleavedBuffer){for(let It=0;It<O.locationSize;It++)g(O.location+It,rt.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let It=0;It<O.locationSize;It++)m(O.location+It);n.bindBuffer(n.ARRAY_BUFFER,Et);for(let It=0;It<O.locationSize;It++)M(O.location+It,et/O.locationSize,Ht,lt,ct*Ct,(Rt+et/O.locationSize*It)*Ct,V)}else{if(K.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)g(O.location+rt,K.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let rt=0;rt<O.locationSize;rt++)m(O.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Et);for(let rt=0;rt<O.locationSize;rt++)M(O.location+rt,et/O.locationSize,Ht,lt,et*Ct,et/O.locationSize*rt*Ct,V)}}else if(N!==void 0){let lt=N[G];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(O.location,lt);break;case 3:n.vertexAttrib3fv(O.location,lt);break;case 4:n.vertexAttrib4fv(O.location,lt);break;default:n.vertexAttrib1fv(O.location,lt)}}}}y()}function b(){C();for(let S in i){let w=i[S];for(let L in w){let P=w[L];for(let D in P)h(P[D].object),delete P[D];delete w[L]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let w=i[S.id];for(let L in w){let P=w[L];for(let D in P)h(P[D].object),delete P[D];delete w[L]}delete i[S.id]}function E(S){for(let w in i){let L=i[w];if(L[S.id]===void 0)continue;let P=L[S.id];for(let D in P)h(P[D].object),delete P[D];delete L[S.id]}}function C(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:v,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function cx(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hx(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==hi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==jn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ci&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function ux(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Fi,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!r||p===null||p.length===0||s&&!m)s?h(null):c();else{let y=s?0:i,M=y*4,_=g.clippingState||null;l.value=_,_=h(p,d,M,f);for(let b=0;b!==M;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function fx(n){let t=new WeakMap;function e(o,a){return a===Ac?o.mapping=os:a===Ec&&(o.mapping=as),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ac||a===Ec)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new no(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var _o=4,H0=[.125,.215,.35,.446,.526,.582],fs=20,af=new is,W0=new Wt,lf=null,cf=0,hf=0,uf=!1,us=(1+Math.sqrt(5))/2,xo=1/us,X0=[new U(-us,xo,0),new U(us,xo,0),new U(-xo,0,us),new U(xo,0,us),new U(0,us,-xo),new U(0,us,xo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],dx=new U,vo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=dx}=s;lf=this._renderer.getRenderTarget(),cf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lf,cf,hf),this._renderer.xr.enabled=uf,t.scissorTest=!1,fh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lf=this._renderer.getRenderTarget(),cf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Vi,format:hi,colorSpace:Jr,depthBuffer:!1},r=q0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=q0(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=px(s)),this._blurMaterial=mx(s,t,e)}return r}_compileMaterial(t){let e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,af)}_sceneToCubeUV(t,e,i,r,s){let l=new un(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(W0),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Jt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new $e(new gn,x),g=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,g=!0):(x.color.copy(W0),g=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let b=this._cubeSize;fh(r,_*b,M>2?b:0,b,b),u.setRenderTarget(r),g&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===os||t.mapping===as;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Y0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;fh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,af)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=X0[(r-s-1)%X0.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*fs-1),x=s/p,m=isFinite(s)?1+Math.floor(h*x):fs;m>fs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);let g=[],y=0;for(let E=0;E<fs;++E){let C=E/x,v=Math.exp(-C*C/2);g.push(v),E===0?y+=v:E<m&&(y+=2*v)}for(let E=0;E<g.length;E++)g[E]=g[E]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-i;let _=this._sizeLods[r],b=3*_*(r>M-_o?r-M+_o:0),T=4*(this._cubeSize-_);fh(e,b,T,3*_,2*_),l.setRenderTarget(e),l.render(u,af)}};function px(n){let t=[],e=[],i=[],r=n,s=n-_o+1+H0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-_o?l=H0[o-n+_o-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*f),M=new Float32Array(m*p*f),_=new Float32Array(g*p*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,C=T>2?0:-1,v=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];y.set(v,x*p*T),M.set(d,m*p*T);let S=[T,T,T,T,T,T];_.set(S,g*p*T)}let b=new Se;b.setAttribute("position",new rn(y,x)),b.setAttribute("uv",new rn(M,m)),b.setAttribute("faceIndex",new rn(_,g)),t.push(b),r>_o&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function q0(n,t,e){let i=new Bn(n,t,e);return i.texture.mapping=Na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fh(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function mx(n,t,e){let i=new Float32Array(fs),r=new U(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mf(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function Y0(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mf(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function Z0(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function Mf(){return`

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
	`}function gx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ac||l===Ec,h=l===os||l===as;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new vo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new vo(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function xx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&js("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function _x(n,t,e,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let M=0,_=y.length;M<_;M+=3){let b=y[M+0],T=y[M+1],E=y[M+2];d.push(b,T,T,E,E,b)}}else if(p!==void 0){let y=p.array;x=p.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let b=M+0,T=M+1,E=M+2;d.push(b,T,T,E,E,b)}}else return;let m=new(tf(d)?fa:ua)(d,1);m.version=x;let g=s.get(u);g&&t.remove(g),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function yx(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*o),e.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,d*o,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,i,1)}function u(d,f,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,p);let g=0;for(let y=0;y<p;y++)g+=f[y]*x[y];e.update(g,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Mx(n,t,e){let i=new WeakMap,r=new Ze;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let v=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*b*4*u),E=new ca(T,_,b,u);E.type=Ci,E.needsUpdate=!0;let C=M*4;for(let S=0;S<u;S++){let w=m[S],L=g[S],P=y[S],D=_*b*4*S;for(let F=0;F<w.count;F++){let N=F*C;f===!0&&(r.fromBufferAttribute(w,F),T[D+N+0]=r.x,T[D+N+1]=r.y,T[D+N+2]=r.z,T[D+N+3]=0),p===!0&&(r.fromBufferAttribute(L,F),T[D+N+4]=r.x,T[D+N+5]=r.y,T[D+N+6]=r.z,T[D+N+7]=0),x===!0&&(r.fromBufferAttribute(P,F),T[D+N+8]=r.x,T[D+N+9]=r.y,T[D+N+10]=r.z,T[D+N+11]=P.itemSize===4?r.w:1)}}d={count:u,texture:E,size:new Mt(_,b)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function bx(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var dp=new Dn,J0=new Qr(1,1),pp=new ca,mp=new Zl,gp=new pa,$0=[],K0=[],j0=new Float32Array(16),Q0=new Float32Array(9),tp=new Float32Array(4);function Mo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=$0[r];if(s===void 0&&(s=new Float32Array(r),$0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mh(n,t){let e=K0[t];e===void 0&&(e=new Int32Array(t),K0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function Ex(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),cn(e,i)}}function Cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Q0.set(i),n.uniformMatrix3fv(this.addr,!1,Q0),cn(e,i)}}function Rx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;j0.set(i),n.uniformMatrix4fv(this.addr,!1,j0),cn(e,i)}}function Px(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function Ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function Ox(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(J0.compareFunction=$u,s=J0):s=dp,e.setTexture2D(t||s,r)}function kx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||mp,r)}function zx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||gp,r)}function Vx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||pp,r)}function Gx(n){switch(n){case 5126:return Sx;case 35664:return wx;case 35665:return Tx;case 35666:return Ax;case 35674:return Ex;case 35675:return Cx;case 35676:return Rx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Ux;case 36294:return Nx;case 36295:return Fx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Vx}}function Hx(n,t){n.uniform1fv(this.addr,t)}function Wx(n,t){let e=Mo(t,this.size,2);n.uniform2fv(this.addr,e)}function Xx(n,t){let e=Mo(t,this.size,3);n.uniform3fv(this.addr,e)}function qx(n,t){let e=Mo(t,this.size,4);n.uniform4fv(this.addr,e)}function Yx(n,t){let e=Mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Zx(n,t){let e=Mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jx(n,t){let e=Mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $x(n,t){n.uniform1iv(this.addr,t)}function Kx(n,t){n.uniform2iv(this.addr,t)}function jx(n,t){n.uniform3iv(this.addr,t)}function Qx(n,t){n.uniform4iv(this.addr,t)}function t_(n,t){n.uniform1uiv(this.addr,t)}function e_(n,t){n.uniform2uiv(this.addr,t)}function n_(n,t){n.uniform3uiv(this.addr,t)}function i_(n,t){n.uniform4uiv(this.addr,t)}function r_(n,t,e){let i=this.cache,r=t.length,s=mh(e,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||dp,s[o])}function s_(n,t,e){let i=this.cache,r=t.length,s=mh(e,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||mp,s[o])}function o_(n,t,e){let i=this.cache,r=t.length,s=mh(e,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||gp,s[o])}function a_(n,t,e){let i=this.cache,r=t.length,s=mh(e,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||pp,s[o])}function l_(n){switch(n){case 5126:return Hx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return $x;case 35667:case 35671:return Kx;case 35668:case 35672:return jx;case 35669:case 35673:return Qx;case 5125:return t_;case 36294:return e_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}var df=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Gx(e.type)}},pf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l_(e.type)}},mf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},ff=/(\w+)(\])?(\[|\.)?/g;function ep(n,t){n.seq.push(t),n.map[t.id]=t}function c_(n,t,e){let i=n.name,r=i.length;for(ff.lastIndex=0;;){let s=ff.exec(i),o=ff.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ep(e,c===void 0?new df(a,n,t):new pf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new mf(a),ep(e,u)),e=u}}}var yo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);c_(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function np(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var h_=37297,u_=0;function f_(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ip=new pe;function d_(n){Le._getMatrix(ip,Le.workingColorSpace,n);let t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case oa:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function rp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+f_(n.getShaderSource(t),a)}else return s}function p_(n,t){let e=d_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function m_(n,t){let e;switch(t){case g0:e="Linear";break;case x0:e="Reinhard";break;case _0:e="Cineon";break;case y0:e="ACESFilmic";break;case M0:e="AgX";break;case Tc:e="Neutral";break;case v0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dh=new U;function g_(){Le.getLuminanceCoefficients(dh);let n=dh.x.toFixed(4),t=dh.y.toFixed(4),e=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function __(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function y_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Va(n){return n!==""}function sp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function op(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(n){return n.replace(v_,b_)}var M_=new Map;function b_(n,t){let e=be[t];if(e===void 0){let i=M_.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gf(e)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(n){return n.replace(S_,w_)}function w_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function lp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function T_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ku?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function A_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case os:case as:t="ENVMAP_TYPE_CUBE";break;case Na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===as&&(t="ENVMAP_MODE_REFRACTION"),t}function C_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wc:t="ENVMAP_BLENDING_MULTIPLY";break;case p0:t="ENVMAP_BLENDING_MIX";break;case m0:t="ENVMAP_BLENDING_ADD";break}return t}function R_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function P_(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=T_(e),c=A_(e),h=E_(e),u=C_(e),d=R_(e),f=x_(e),p=__(s),x=r.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Va).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Va).join(`
`),g.length>0&&(g+=`
`)):(m=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),g=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?be.tonemapping_pars_fragment:"",e.toneMapping!==Ei?m_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,p_("linearToOutputTexel",e.outputColorSpace),g_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),o=gf(o),o=sp(o,e),o=op(o,e),a=gf(a),a=sp(a,e),a=op(a,e),o=ap(o),a=ap(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=y+m+o,_=y+g+a,b=np(r,r.VERTEX_SHADER,M),T=np(r,r.FRAGMENT_SHADER,_);r.attachShader(x,b),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(w){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",P=r.getShaderInfoLog(b)||"",D=r.getShaderInfoLog(T)||"",F=L.trim(),N=P.trim(),G=D.trim(),O=!0,K=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,T);else{let lt=rp(r,b,"vertex"),et=rp(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+lt+`
`+et)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||G==="")&&(K=!1);K&&(w.diagnostics={runnable:O,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:g}})}r.deleteShader(b),r.deleteShader(T),C=new yo(r,x),v=y_(r,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,h_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var I_=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _f(t),e.set(t,i)),i}},_f=class{constructor(t){this.id=I_++,this.code=t,this.usedTimes=0}};function L_(n,t,e,i,r,s,o){let a=new ha,l=new xf,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,w,L,P){let D=L.fog,F=P.geometry,N=v.isMeshStandardMaterial?L.environment:null,G=(v.isMeshStandardMaterial?e:t).get(v.envMap||N),O=G&&G.mapping===Na?G.image.height:null,K=p[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let lt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,et=lt!==void 0?lt.length:0,mt=0;F.morphAttributes.position!==void 0&&(mt=1),F.morphAttributes.normal!==void 0&&(mt=2),F.morphAttributes.color!==void 0&&(mt=3);let Et,Ht,Ct,V;if(K){let Fe=Gi[K];Et=Fe.vertexShader,Ht=Fe.fragmentShader}else Et=v.vertexShader,Ht=v.fragmentShader,l.update(v),Ct=l.getVertexShaderID(v),V=l.getFragmentShaderID(v);let rt=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),Rt=P.isInstancedMesh===!0,It=P.isBatchedMesh===!0,jt=!!v.map,Ae=!!v.matcap,B=!!G,X=!!v.aoMap,Z=!!v.lightMap,it=!!v.bumpMap,z=!!v.normalMap,pt=!!v.displacementMap,ot=!!v.emissiveMap,nt=!!v.metalnessMap,dt=!!v.roughnessMap,bt=v.anisotropy>0,I=v.clearcoat>0,A=v.dispersion>0,H=v.iridescence>0,J=v.sheen>0,st=v.transmission>0,$=bt&&!!v.anisotropyMap,Ft=I&&!!v.clearcoatMap,Tt=I&&!!v.clearcoatNormalMap,qt=I&&!!v.clearcoatRoughnessMap,Qt=H&&!!v.iridescenceMap,yt=H&&!!v.iridescenceThicknessMap,Ut=J&&!!v.sheenColorMap,se=J&&!!v.sheenRoughnessMap,te=!!v.specularMap,Nt=!!v.specularColorMap,ye=!!v.specularIntensityMap,W=st&&!!v.transmissionMap,St=st&&!!v.thicknessMap,At=!!v.gradientMap,Vt=!!v.alphaMap,xt=v.alphaTest>0,ht=!!v.alphaHash,Zt=!!v.extensions,ge=Ei;v.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ge=n.toneMapping);let Xe={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Et,fragmentShader:Ht,defines:v.defines,customVertexShaderID:Ct,customFragmentShaderID:V,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:It,batchingColor:It&&P._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&P.instanceColor!==null,instancingMorph:Rt&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Jr,alphaToCoverage:!!v.alphaToCoverage,map:jt,matcap:Ae,envMap:B,envMapMode:B&&G.mapping,envMapCubeUVHeight:O,aoMap:X,lightMap:Z,bumpMap:it,normalMap:z,displacementMap:d&&pt,emissiveMap:ot,normalMapObjectSpace:z&&v.normalMapType===T0,normalMapTangentSpace:z&&v.normalMapType===hh,metalnessMap:nt,roughnessMap:dt,anisotropy:bt,anisotropyMap:$,clearcoat:I,clearcoatMap:Ft,clearcoatNormalMap:Tt,clearcoatRoughnessMap:qt,dispersion:A,iridescence:H,iridescenceMap:Qt,iridescenceThicknessMap:yt,sheen:J,sheenColorMap:Ut,sheenRoughnessMap:se,specularMap:te,specularColorMap:Nt,specularIntensityMap:ye,transmission:st,transmissionMap:W,thicknessMap:St,gradientMap:At,opaque:v.transparent===!1&&v.blending===Yr&&v.alphaToCoverage===!1,alphaMap:Vt,alphaTest:xt,alphaHash:ht,combine:v.combine,mapUv:jt&&x(v.map.channel),aoMapUv:X&&x(v.aoMap.channel),lightMapUv:Z&&x(v.lightMap.channel),bumpMapUv:it&&x(v.bumpMap.channel),normalMapUv:z&&x(v.normalMap.channel),displacementMapUv:pt&&x(v.displacementMap.channel),emissiveMapUv:ot&&x(v.emissiveMap.channel),metalnessMapUv:nt&&x(v.metalnessMap.channel),roughnessMapUv:dt&&x(v.roughnessMap.channel),anisotropyMapUv:$&&x(v.anisotropyMap.channel),clearcoatMapUv:Ft&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:se&&x(v.sheenRoughnessMap.channel),specularMapUv:te&&x(v.specularMap.channel),specularColorMapUv:Nt&&x(v.specularColorMap.channel),specularIntensityMapUv:ye&&x(v.specularIntensityMap.channel),transmissionMapUv:W&&x(v.transmissionMap.channel),thicknessMapUv:St&&x(v.thicknessMap.channel),alphaMapUv:Vt&&x(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(z||bt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(jt||Vt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:jt&&v.map.isVideoTexture===!0&&Le.getTransfer(v.map.colorSpace)===ke,decodeVideoTextureEmissive:ot&&v.emissiveMap.isVideoTexture===!0&&Le.getTransfer(v.emissiveMap.colorSpace)===ke,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===De,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function g(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)S.push(w),S.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(y(S,v),M(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function M(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let S=p[v.type],w;if(S){let L=Gi[S];w=F0.clone(L.uniforms)}else w=v.uniforms;return w}function b(v,S){let w;for(let L=0,P=h.length;L<P;L++){let D=h[L];if(D.cacheKey===S){w=D,++w.usedTimes;break}}return w===void 0&&(w=new P_(n,S,v,s),h.push(w)),w}function T(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function E(v){l.remove(v)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:C}}function D_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function U_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hp(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,d,f,p,x,m){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},n[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function a(u,d,f,p,x,m){let g=o(u,d,f,p,x,m);f.transmission>0?i.push(g):f.transparent===!0?r.push(g):e.push(g)}function l(u,d,f,p,x,m){let g=o(u,d,f,p,x,m);f.transmission>0?i.unshift(g):f.transparent===!0?r.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||U_),i.length>1&&i.sort(d||cp),r.length>1&&r.sort(d||cp)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function N_(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new hp,n.set(i,[o])):r>=s.length?(o=new hp,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function F_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Wt};break;case"SpotLight":e={position:new U,direction:new U,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function B_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var O_=0;function k_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function z_(n){let t=new F_,e=B_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let r=new U,s=new Pe,o=new Pe;function a(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,b=0,T=0,E=0;c.sort(k_);for(let v=0,S=c.length;v<S;v++){let w=c[v],L=w.color,P=w.intensity,D=w.distance,F=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*P,u+=L.g*P,d+=L.b*P;else if(w.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(w.sh.coefficients[N],P);E++}else if(w.isDirectionalLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,O=e.get(w);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=w.shadow.matrix,y++}i.directional[f]=N,f++}else if(w.isSpotLight){let N=t.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(L).multiplyScalar(P),N.distance=D,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,i.spot[x]=N;let G=w.shadow;if(w.map&&(i.spotLightMap[b]=w.map,b++,G.updateMatrices(w),w.castShadow&&T++),i.spotLightMatrix[x]=G.matrix,w.castShadow){let O=e.get(w);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=F,_++}x++}else if(w.isRectAreaLight){let N=t.get(w);N.color.copy(L).multiplyScalar(P),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=N,m++}else if(w.isPointLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){let G=w.shadow,O=e.get(w);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,i.pointShadow[p]=O,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=w.shadow.matrix,M++}i.point[p]=N,p++}else if(w.isHemisphereLight){let N=t.get(w);N.skyColor.copy(w.color).multiplyScalar(P),N.groundColor.copy(w.groundColor).multiplyScalar(P),i.hemi[g]=N,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==y||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,C.directionalLength=f,C.pointLength=p,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=y,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=E,i.version=O_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let M=c[g];if(M.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function up(n){let t=new z_(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function V_(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new up(n),t.set(r,[a])):s>=o.length?(a=new up(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`;function W_(n,t,e){let i=new oo,r=new Mt,s=new Mt,o=new Ze,a=new ic({depthPacking:w0}),l=new rc,c={},h=e.maxTextureSize,u={[ir]:an,[an]:ir,[De]:De},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:G_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let g=this.type;this.render=function(T,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ar),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==zi&&this.type===zi,D=g===zi&&this.type!==zi;for(let F=0,N=T.length;F<N;F++){let G=T[F],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let K=O.getFrameExtents();if(r.multiply(K),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,O.mapSize.y=s.y)),O.map===null||P===!0||D===!0){let et=this.type!==zi?{minFilter:Fn,magFilter:Fn}:{};O.map!==null&&O.map.dispose(),O.map=new Bn(r.x,r.y,et),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let lt=O.getViewportCount();for(let et=0;et<lt;et++){let mt=O.getViewport(et);o.set(s.x*mt.x,s.y*mt.y,s.x*mt.z,s.y*mt.w),L.viewport(o),O.updateMatrices(G,et),i=O.getFrustum(),_(E,C,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===zi&&y(O,C),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(v,S,w)};function y(T,E){let C=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bn(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,C,f,x,null)}function M(T,E,C,v){let S=null,w=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)S=w;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=S.uuid,P=E.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let F=D[P];F===void 0&&(F=S.clone(),D[P]=F,E.addEventListener("dispose",b)),S=F}if(S.visible=E.visible,S.wireframe=E.wireframe,v===zi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=n.properties.get(S);L.light=C}return S}function _(T,E,C,v,S){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===zi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let P=t.update(T),D=T.material;if(Array.isArray(D)){let F=P.groups;for(let N=0,G=F.length;N<G;N++){let O=F[N],K=D[O.materialIndex];if(K&&K.visible){let lt=M(T,K,v,S);T.onBeforeShadow(n,T,E,C,P,lt,O),n.renderBufferDirect(C,null,P,lt,T,O),T.onAfterShadow(n,T,E,C,P,lt,O)}}}else if(D.visible){let F=M(T,D,v,S);T.onBeforeShadow(n,T,E,C,P,F,null),n.renderBufferDirect(C,null,P,F,T,null),T.onAfterShadow(n,T,E,C,P,F,null)}}let L=T.children;for(let P=0,D=L.length;P<D;P++)_(L[P],E,C,v,S)}function b(T){T.target.removeEventListener("dispose",b);for(let C in c){let v=c[C],S=T.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var X_={[xc]:_c,[yc]:bc,[vc]:Sc,[Zr]:Mc,[_c]:xc,[bc]:yc,[Sc]:vc,[Mc]:Zr};function q_(n,t){function e(){let W=!1,St=new Ze,At=null,Vt=new Ze(0,0,0,0);return{setMask:function(xt){At!==xt&&!W&&(n.colorMask(xt,xt,xt,xt),At=xt)},setLocked:function(xt){W=xt},setClear:function(xt,ht,Zt,ge,Xe){Xe===!0&&(xt*=ge,ht*=ge,Zt*=ge),St.set(xt,ht,Zt,ge),Vt.equals(St)===!1&&(n.clearColor(xt,ht,Zt,ge),Vt.copy(St))},reset:function(){W=!1,At=null,Vt.set(-1,0,0,0)}}}function i(){let W=!1,St=!1,At=null,Vt=null,xt=null;return{setReversed:function(ht){if(St!==ht){let Zt=t.get("EXT_clip_control");ht?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),St=ht;let ge=xt;xt=null,this.setClear(ge)}},getReversed:function(){return St},setTest:function(ht){ht?rt(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(ht){At!==ht&&!W&&(n.depthMask(ht),At=ht)},setFunc:function(ht){if(St&&(ht=X_[ht]),Vt!==ht){switch(ht){case xc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case Mc:n.depthFunc(n.GEQUAL);break;case bc:n.depthFunc(n.GREATER);break;case Sc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Vt=ht}},setLocked:function(ht){W=ht},setClear:function(ht){xt!==ht&&(St&&(ht=1-ht),n.clearDepth(ht),xt=ht)},reset:function(){W=!1,At=null,Vt=null,xt=null,St=!1}}}function r(){let W=!1,St=null,At=null,Vt=null,xt=null,ht=null,Zt=null,ge=null,Xe=null;return{setTest:function(Fe){W||(Fe?rt(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(Fe){St!==Fe&&!W&&(n.stencilMask(Fe),St=Fe)},setFunc:function(Fe,Ji,Ni){(At!==Fe||Vt!==Ji||xt!==Ni)&&(n.stencilFunc(Fe,Ji,Ni),At=Fe,Vt=Ji,xt=Ni)},setOp:function(Fe,Ji,Ni){(ht!==Fe||Zt!==Ji||ge!==Ni)&&(n.stencilOp(Fe,Ji,Ni),ht=Fe,Zt=Ji,ge=Ni)},setLocked:function(Fe){W=Fe},setClear:function(Fe){Xe!==Fe&&(n.clearStencil(Fe),Xe=Fe)},reset:function(){W=!1,St=null,At=null,Vt=null,xt=null,ht=null,Zt=null,ge=null,Xe=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,y=null,M=null,_=null,b=null,T=null,E=new Wt(0,0,0),C=0,v=!1,S=null,w=null,L=null,P=null,D=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=G>=2);let K=null,lt={},et=n.getParameter(n.SCISSOR_BOX),mt=n.getParameter(n.VIEWPORT),Et=new Ze().fromArray(et),Ht=new Ze().fromArray(mt);function Ct(W,St,At,Vt){let xt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(W,ht),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<At;Zt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,Vt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(St+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return ht}let V={};V[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(Zr),it(!1),z(Ou),rt(n.CULL_FACE),X(ar);function rt(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function ct(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Rt(W,St){return u[W]!==St?(n.bindFramebuffer(W,St),u[W]=St,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=St),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=St),!0):!1}function It(W,St){let At=f,Vt=!1;if(W){At=d.get(St),At===void 0&&(At=[],d.set(St,At));let xt=W.textures;if(At.length!==xt.length||At[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Zt=xt.length;ht<Zt;ht++)At[ht]=n.COLOR_ATTACHMENT0+ht;At.length=xt.length,Vt=!0}}else At[0]!==n.BACK&&(At[0]=n.BACK,Vt=!0);Vt&&n.drawBuffers(At)}function jt(W){return p!==W?(n.useProgram(W),p=W,!0):!1}let Ae={[br]:n.FUNC_ADD,[Kd]:n.FUNC_SUBTRACT,[jd]:n.FUNC_REVERSE_SUBTRACT};Ae[Qd]=n.MIN,Ae[t0]=n.MAX;let B={[e0]:n.ZERO,[n0]:n.ONE,[i0]:n.SRC_COLOR,[Vl]:n.SRC_ALPHA,[c0]:n.SRC_ALPHA_SATURATE,[a0]:n.DST_COLOR,[s0]:n.DST_ALPHA,[r0]:n.ONE_MINUS_SRC_COLOR,[Gl]:n.ONE_MINUS_SRC_ALPHA,[l0]:n.ONE_MINUS_DST_COLOR,[o0]:n.ONE_MINUS_DST_ALPHA,[h0]:n.CONSTANT_COLOR,[u0]:n.ONE_MINUS_CONSTANT_COLOR,[f0]:n.CONSTANT_ALPHA,[d0]:n.ONE_MINUS_CONSTANT_ALPHA};function X(W,St,At,Vt,xt,ht,Zt,ge,Xe,Fe){if(W===ar){x===!0&&(ct(n.BLEND),x=!1);return}if(x===!1&&(rt(n.BLEND),x=!0),W!==$d){if(W!==m||Fe!==v){if((g!==br||_!==br)&&(n.blendEquation(n.FUNC_ADD),g=br,_=br),Fe)switch(W){case Yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFunc(n.ONE,n.ONE);break;case zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,M=null,b=null,T=null,E.set(0,0,0),C=0,m=W,v=Fe}return}xt=xt||St,ht=ht||At,Zt=Zt||Vt,(St!==g||xt!==_)&&(n.blendEquationSeparate(Ae[St],Ae[xt]),g=St,_=xt),(At!==y||Vt!==M||ht!==b||Zt!==T)&&(n.blendFuncSeparate(B[At],B[Vt],B[ht],B[Zt]),y=At,M=Vt,b=ht,T=Zt),(ge.equals(E)===!1||Xe!==C)&&(n.blendColor(ge.r,ge.g,ge.b,Xe),E.copy(ge),C=Xe),m=W,v=!1}function Z(W,St){W.side===De?ct(n.CULL_FACE):rt(n.CULL_FACE);let At=W.side===an;St&&(At=!At),it(At),W.blending===Yr&&W.transparent===!1?X(ar):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let Vt=W.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ot(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(W){S!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),S=W)}function z(W){W!==Zd?(rt(n.CULL_FACE),W!==w&&(W===Ou?n.cullFace(n.BACK):W===Jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),w=W}function pt(W){W!==L&&(N&&n.lineWidth(W),L=W)}function ot(W,St,At){W?(rt(n.POLYGON_OFFSET_FILL),(P!==St||D!==At)&&(n.polygonOffset(St,At),P=St,D=At)):ct(n.POLYGON_OFFSET_FILL)}function nt(W){W?rt(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function dt(W){W===void 0&&(W=n.TEXTURE0+F-1),K!==W&&(n.activeTexture(W),K=W)}function bt(W,St,At){At===void 0&&(K===null?At=n.TEXTURE0+F-1:At=K);let Vt=lt[At];Vt===void 0&&(Vt={type:void 0,texture:void 0},lt[At]=Vt),(Vt.type!==W||Vt.texture!==St)&&(K!==At&&(n.activeTexture(At),K=At),n.bindTexture(W,St||V[W]),Vt.type=W,Vt.texture=St)}function I(){let W=lt[K];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qt(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(W){Et.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Et.copy(W))}function se(W){Ht.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Ht.copy(W))}function te(W,St){let At=c.get(St);At===void 0&&(At=new WeakMap,c.set(St,At));let Vt=At.get(W);Vt===void 0&&(Vt=n.getUniformBlockIndex(St,W.name),At.set(W,Vt))}function Nt(W,St){let Vt=c.get(St).get(W);l.get(St)!==Vt&&(n.uniformBlockBinding(St,Vt,W.__bindingPointIndex),l.set(St,Vt))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,lt={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,y=null,M=null,_=null,b=null,T=null,E=new Wt(0,0,0),C=0,v=!1,S=null,w=null,L=null,P=null,D=null,Et.set(0,0,n.canvas.width,n.canvas.height),Ht.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:rt,disable:ct,bindFramebuffer:Rt,drawBuffers:It,useProgram:jt,setBlending:X,setMaterial:Z,setFlipSided:it,setCullFace:z,setLineWidth:pt,setPolygonOffset:ot,setScissorTest:nt,activeTexture:dt,bindTexture:bt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:Qt,texImage3D:yt,updateUBOMapping:te,uniformBlockBinding:Nt,texStorage2D:Tt,texStorage3D:qt,texSubImage2D:J,texSubImage3D:st,compressedTexSubImage2D:$,compressedTexSubImage3D:Ft,scissor:Ut,viewport:se,reset:ye}}function Y_(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,A){return f?new OffscreenCanvas(I,A):la("canvas")}function x(I,A,H){let J=1,st=bt(I);if((st.width>H||st.height>H)&&(J=H/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(J*st.width),Ft=Math.floor(J*st.height);u===void 0&&(u=p($,Ft));let Tt=A?p($,Ft):u;return Tt.width=$,Tt.height=Ft,Tt.getContext("2d").drawImage(I,0,0,$,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+$+"x"+Ft+")."),Tt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function m(I){return I.generateMipmaps}function g(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,A,H,J,st=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=A;if(A===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),A===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),A===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),A===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),A===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),A===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),A===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),A===n.RGBA){let Ft=st?oa:Le.getTransfer(J);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Ft===ke?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(I,A){let H;return I?A===null||A===Ar||A===mo?H=n.DEPTH24_STENCIL8:A===Ci?H=n.DEPTH32F_STENCIL8:A===po&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ar||A===mo?H=n.DEPTH_COMPONENT24:A===Ci?H=n.DEPTH_COMPONENT32F:A===po&&(H=n.DEPTH_COMPONENT16),H}function b(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Fn&&I.minFilter!==bi?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function T(I){let A=I.target;A.removeEventListener("dispose",T),C(A),A.isVideoTexture&&h.delete(A)}function E(I){let A=I.target;A.removeEventListener("dispose",E),S(A)}function C(I){let A=i.get(I);if(A.__webglInit===void 0)return;let H=I.source,J=d.get(H);if(J){let st=J[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&v(I),Object.keys(J).length===0&&d.delete(H)}i.remove(I)}function v(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let H=I.source,J=d.get(H);delete J[A.__cacheKey],o.memory.textures--}function S(I){let A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let st=0;st<A.__webglFramebuffer[J].length;st++)n.deleteFramebuffer(A.__webglFramebuffer[J][st]);else n.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)n.deleteFramebuffer(A.__webglFramebuffer[J]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=I.textures;for(let J=0,st=H.length;J<st;J++){let $=i.get(H[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[J])}i.remove(I)}let w=0;function L(){w=0}function P(){let I=w;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),w+=1,I}function D(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function F(I,A){let H=i.get(I);if(I.isVideoTexture&&nt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(H,I,A);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+A)}function N(I,A){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){V(H,I,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+A)}function G(I,A){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){V(H,I,A);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+A)}function O(I,A){let H=i.get(I);if(I.version>0&&H.__version!==I.version){rt(H,I,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+A)}let K={[fn]:n.REPEAT,[Mr]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},lt={[Fn]:n.NEAREST,[b0]:n.NEAREST_MIPMAP_NEAREST,[Fa]:n.NEAREST_MIPMAP_LINEAR,[bi]:n.LINEAR,[Cc]:n.LINEAR_MIPMAP_NEAREST,[Tr]:n.LINEAR_MIPMAP_LINEAR},et={[A0]:n.NEVER,[L0]:n.ALWAYS,[E0]:n.LESS,[$u]:n.LEQUAL,[C0]:n.EQUAL,[I0]:n.GEQUAL,[R0]:n.GREATER,[P0]:n.NOTEQUAL};function mt(I,A){if(A.type===Ci&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===bi||A.magFilter===Cc||A.magFilter===Fa||A.magFilter===Tr||A.minFilter===bi||A.minFilter===Cc||A.minFilter===Fa||A.minFilter===Tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,K[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,K[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,K[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,lt[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,lt[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,et[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Fn||A.minFilter!==Fa&&A.minFilter!==Tr||A.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Et(I,A){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",T));let J=A.source,st=d.get(J);st===void 0&&(st={},d.set(J,st));let $=D(A);if($!==I.__cacheKey){st[$]===void 0&&(st[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),st[$].usedTimes++;let Ft=st[I.__cacheKey];Ft!==void 0&&(st[I.__cacheKey].usedTimes--,Ft.usedTimes===0&&v(A)),I.__cacheKey=$,I.__webglTexture=st[$].texture}return H}function Ht(I,A,H){return Math.floor(Math.floor(I/H)/A)}function Ct(I,A,H,J){let $=I.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,H,J,A.data);else{$.sort((yt,Ut)=>yt.start-Ut.start);let Ft=0;for(let yt=1;yt<$.length;yt++){let Ut=$[Ft],se=$[yt],te=Ut.start+Ut.count,Nt=Ht(se.start,A.width,4),ye=Ht(Ut.start,A.width,4);se.start<=te+1&&Nt===ye&&Ht(se.start+se.count-1,A.width,4)===Nt?Ut.count=Math.max(Ut.count,se.start+se.count-Ut.start):(++Ft,$[Ft]=se)}$.length=Ft+1;let Tt=n.getParameter(n.UNPACK_ROW_LENGTH),qt=n.getParameter(n.UNPACK_SKIP_PIXELS),Qt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let yt=0,Ut=$.length;yt<Ut;yt++){let se=$[yt],te=Math.floor(se.start/4),Nt=Math.ceil(se.count/4),ye=te%A.width,W=Math.floor(te/A.width),St=Nt,At=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,ye,W,St,At,H,J,A.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Tt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Qt)}}function V(I,A,H){let J=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=n.TEXTURE_3D);let st=Et(I,A),$=A.source;e.bindTexture(J,I.__webglTexture,n.TEXTURE0+H);let Ft=i.get($);if($.version!==Ft.__version||st===!0){e.activeTexture(n.TEXTURE0+H);let Tt=Le.getPrimaries(Le.workingColorSpace),qt=A.colorSpace===lr?null:Le.getPrimaries(A.colorSpace),Qt=A.colorSpace===lr||Tt===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let yt=x(A.image,!1,r.maxTextureSize);yt=dt(A,yt);let Ut=s.convert(A.format,A.colorSpace),se=s.convert(A.type),te=M(A.internalFormat,Ut,se,A.colorSpace,A.isVideoTexture);mt(J,A);let Nt,ye=A.mipmaps,W=A.isVideoTexture!==!0,St=Ft.__version===void 0||st===!0,At=$.dataReady,Vt=b(A,yt);if(A.isDepthTexture)te=_(A.format===go,A.type),St&&(W?e.texStorage2D(n.TEXTURE_2D,1,te,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,te,yt.width,yt.height,0,Ut,se,null));else if(A.isDataTexture)if(ye.length>0){W&&St&&e.texStorage2D(n.TEXTURE_2D,Vt,te,ye[0].width,ye[0].height);for(let xt=0,ht=ye.length;xt<ht;xt++)Nt=ye[xt],W?At&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Nt.width,Nt.height,Ut,se,Nt.data):e.texImage2D(n.TEXTURE_2D,xt,te,Nt.width,Nt.height,0,Ut,se,Nt.data);A.generateMipmaps=!1}else W?(St&&e.texStorage2D(n.TEXTURE_2D,Vt,te,yt.width,yt.height),At&&Ct(A,yt,Ut,se)):e.texImage2D(n.TEXTURE_2D,0,te,yt.width,yt.height,0,Ut,se,yt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){W&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,te,ye[0].width,ye[0].height,yt.depth);for(let xt=0,ht=ye.length;xt<ht;xt++)if(Nt=ye[xt],A.format!==hi)if(Ut!==null)if(W){if(At)if(A.layerUpdates.size>0){let Zt=of(Nt.width,Nt.height,A.format,A.type);for(let ge of A.layerUpdates){let Xe=Nt.data.subarray(ge*Zt/Nt.data.BYTES_PER_ELEMENT,(ge+1)*Zt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,ge,Nt.width,Nt.height,1,Ut,Xe)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Nt.width,Nt.height,yt.depth,Ut,Nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,te,Nt.width,Nt.height,yt.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?At&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Nt.width,Nt.height,yt.depth,Ut,se,Nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,te,Nt.width,Nt.height,yt.depth,0,Ut,se,Nt.data)}else{W&&St&&e.texStorage2D(n.TEXTURE_2D,Vt,te,ye[0].width,ye[0].height);for(let xt=0,ht=ye.length;xt<ht;xt++)Nt=ye[xt],A.format!==hi?Ut!==null?W?At&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Nt.width,Nt.height,Ut,Nt.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,te,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?At&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Nt.width,Nt.height,Ut,se,Nt.data):e.texImage2D(n.TEXTURE_2D,xt,te,Nt.width,Nt.height,0,Ut,se,Nt.data)}else if(A.isDataArrayTexture)if(W){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,te,yt.width,yt.height,yt.depth),At)if(A.layerUpdates.size>0){let xt=of(yt.width,yt.height,A.format,A.type);for(let ht of A.layerUpdates){let Zt=yt.data.subarray(ht*xt/yt.data.BYTES_PER_ELEMENT,(ht+1)*xt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,yt.width,yt.height,1,Ut,se,Zt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ut,se,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,te,yt.width,yt.height,yt.depth,0,Ut,se,yt.data);else if(A.isData3DTexture)W?(St&&e.texStorage3D(n.TEXTURE_3D,Vt,te,yt.width,yt.height,yt.depth),At&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ut,se,yt.data)):e.texImage3D(n.TEXTURE_3D,0,te,yt.width,yt.height,yt.depth,0,Ut,se,yt.data);else if(A.isFramebufferTexture){if(St)if(W)e.texStorage2D(n.TEXTURE_2D,Vt,te,yt.width,yt.height);else{let xt=yt.width,ht=yt.height;for(let Zt=0;Zt<Vt;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,te,xt,ht,0,Ut,se,null),xt>>=1,ht>>=1}}else if(ye.length>0){if(W&&St){let xt=bt(ye[0]);e.texStorage2D(n.TEXTURE_2D,Vt,te,xt.width,xt.height)}for(let xt=0,ht=ye.length;xt<ht;xt++)Nt=ye[xt],W?At&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Ut,se,Nt):e.texImage2D(n.TEXTURE_2D,xt,te,Ut,se,Nt);A.generateMipmaps=!1}else if(W){if(St){let xt=bt(yt);e.texStorage2D(n.TEXTURE_2D,Vt,te,xt.width,xt.height)}At&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,se,yt)}else e.texImage2D(n.TEXTURE_2D,0,te,Ut,se,yt);m(A)&&g(J),Ft.__version=$.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function rt(I,A,H){if(A.image.length!==6)return;let J=Et(I,A),st=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let $=i.get(st);if(st.version!==$.__version||J===!0){e.activeTexture(n.TEXTURE0+H);let Ft=Le.getPrimaries(Le.workingColorSpace),Tt=A.colorSpace===lr?null:Le.getPrimaries(A.colorSpace),qt=A.colorSpace===lr||Ft===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Qt=A.isCompressedTexture||A.image[0].isCompressedTexture,yt=A.image[0]&&A.image[0].isDataTexture,Ut=[];for(let ht=0;ht<6;ht++)!Qt&&!yt?Ut[ht]=x(A.image[ht],!0,r.maxCubemapSize):Ut[ht]=yt?A.image[ht].image:A.image[ht],Ut[ht]=dt(A,Ut[ht]);let se=Ut[0],te=s.convert(A.format,A.colorSpace),Nt=s.convert(A.type),ye=M(A.internalFormat,te,Nt,A.colorSpace),W=A.isVideoTexture!==!0,St=$.__version===void 0||J===!0,At=st.dataReady,Vt=b(A,se);mt(n.TEXTURE_CUBE_MAP,A);let xt;if(Qt){W&&St&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,ye,se.width,se.height);for(let ht=0;ht<6;ht++){xt=Ut[ht].mipmaps;for(let Zt=0;Zt<xt.length;Zt++){let ge=xt[Zt];A.format!==hi?te!==null?W?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,0,0,ge.width,ge.height,te,ge.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,ye,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,0,0,ge.width,ge.height,te,Nt,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,ye,ge.width,ge.height,0,te,Nt,ge.data)}}}else{if(xt=A.mipmaps,W&&St){xt.length>0&&Vt++;let ht=bt(Ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,ye,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(yt){W?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ut[ht].width,Ut[ht].height,te,Nt,Ut[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ye,Ut[ht].width,Ut[ht].height,0,te,Nt,Ut[ht].data);for(let Zt=0;Zt<xt.length;Zt++){let Xe=xt[Zt].image[ht].image;W?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,0,0,Xe.width,Xe.height,te,Nt,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,ye,Xe.width,Xe.height,0,te,Nt,Xe.data)}}else{W?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,te,Nt,Ut[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ye,te,Nt,Ut[ht]);for(let Zt=0;Zt<xt.length;Zt++){let ge=xt[Zt];W?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,0,0,te,Nt,ge.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,ye,te,Nt,ge.image[ht])}}}m(A)&&g(n.TEXTURE_CUBE_MAP),$.__version=st.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ct(I,A,H,J,st,$){let Ft=s.convert(H.format,H.colorSpace),Tt=s.convert(H.type),qt=M(H.internalFormat,Ft,Tt,H.colorSpace),Qt=i.get(A),yt=i.get(H);if(yt.__renderTarget=A,!Qt.__hasExternalTextures){let Ut=Math.max(1,A.width>>$),se=Math.max(1,A.height>>$);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,$,qt,Ut,se,A.depth,0,Ft,Tt,null):e.texImage2D(st,$,qt,Ut,se,0,Ft,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ot(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,st,yt.__webglTexture,0,pt(A)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,st,yt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(I,A,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let J=A.depthTexture,st=J&&J.isDepthTexture?J.type:null,$=_(A.stencilBuffer,st),Ft=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=pt(A);ot(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,$,A.width,A.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,$,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,$,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,I)}else{let J=A.textures;for(let st=0;st<J.length;st++){let $=J[st],Ft=s.convert($.format,$.colorSpace),Tt=s.convert($.type),qt=M($.internalFormat,Ft,Tt,$.colorSpace),Qt=pt(A);H&&ot(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,qt,A.width,A.height):ot(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,qt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,qt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let st=J.__webglTexture,$=pt(A);if(A.depthTexture.format===Ks)ot(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(A.depthTexture.format===go)ot(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function jt(I){let A=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=J}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?It(A.__webglFramebuffer[0],I):It(A.__webglFramebuffer,I)}else if(H){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=n.createRenderbuffer(),Rt(A.__webglDepthbuffer[J],I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,$)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Rt(A.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(I,A,H){let J=i.get(I);A!==void 0&&ct(J.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&jt(I)}function B(I){let A=I.texture,H=i.get(I),J=i.get(A);I.addEventListener("dispose",E);let st=I.textures,$=I.isWebGLCubeRenderTarget===!0,Ft=st.length>1;if(Ft||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=A.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[Tt]=[];for(let qt=0;qt<A.mipmaps.length;qt++)H.__webglFramebuffer[Tt][qt]=n.createFramebuffer()}else H.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)H.__webglFramebuffer[Tt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let Tt=0,qt=st.length;Tt<qt;Tt++){let Qt=i.get(st[Tt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ot(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Tt=0;Tt<st.length;Tt++){let qt=st[Tt];H.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Tt]);let Qt=s.convert(qt.format,qt.colorSpace),yt=s.convert(qt.type),Ut=M(qt.internalFormat,Qt,yt,qt.colorSpace,I.isXRRenderTarget===!0),se=pt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,Ut,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,H.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),mt(n.TEXTURE_CUBE_MAP,A);for(let Tt=0;Tt<6;Tt++)if(A.mipmaps&&A.mipmaps.length>0)for(let qt=0;qt<A.mipmaps.length;qt++)ct(H.__webglFramebuffer[Tt][qt],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,qt);else ct(H.__webglFramebuffer[Tt],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(A)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let Tt=0,qt=st.length;Tt<qt;Tt++){let Qt=st[Tt],yt=i.get(Qt),Ut=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ut=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ut,yt.__webglTexture),mt(Ut,Qt),ct(H.__webglFramebuffer,I,Qt,n.COLOR_ATTACHMENT0+Tt,Ut,0),m(Qt)&&g(Ut)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,J.__webglTexture),mt(Tt,A),A.mipmaps&&A.mipmaps.length>0)for(let qt=0;qt<A.mipmaps.length;qt++)ct(H.__webglFramebuffer[qt],I,A,n.COLOR_ATTACHMENT0,Tt,qt);else ct(H.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,Tt,0);m(A)&&g(Tt),e.unbindTexture()}I.depthBuffer&&jt(I)}function X(I){let A=I.textures;for(let H=0,J=A.length;H<J;H++){let st=A[H];if(m(st)){let $=y(I),Ft=i.get(st).__webglTexture;e.bindTexture($,Ft),g($),e.unbindTexture()}}}let Z=[],it=[];function z(I){if(I.samples>0){if(ot(I)===!1){let A=I.textures,H=I.width,J=I.height,st=n.COLOR_BUFFER_BIT,$=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(I),Tt=A.length>1;if(Tt)for(let Qt=0;Qt<A.length;Qt++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let qt=I.texture.mipmaps;qt&&qt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Qt=0;Qt<A.length;Qt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Qt]);let yt=i.get(A[Qt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,st,n.NEAREST),l===!0&&(Z.length=0,it.length=0,Z.push(n.COLOR_ATTACHMENT0+Qt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Z.push($),it.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,it)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Qt=0;Qt<A.length;Qt++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Qt]);let yt=i.get(A[Qt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qt,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function pt(I){return Math.min(r.maxSamples,I.samples)}function ot(I){let A=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function nt(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function dt(I,A){let H=I.colorSpace,J=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Jr&&H!==lr&&(Le.getTransfer(H)===ke?(J!==hi||st!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=Ae,this.setupRenderTarget=B,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=ot}function Z_(n,t){function e(i,r=lr){let s,o=Le.getTransfer(r);if(i===jn)return n.UNSIGNED_BYTE;if(i===Pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hu)return n.BYTE;if(i===Wu)return n.SHORT;if(i===po)return n.UNSIGNED_SHORT;if(i===Rc)return n.INT;if(i===Ar)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Vi)return n.HALF_FLOAT;if(i===Yu)return n.ALPHA;if(i===Zu)return n.RGB;if(i===hi)return n.RGBA;if(i===Ks)return n.DEPTH_COMPONENT;if(i===go)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===Ju)return n.RG;if(i===Uc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===Ba||i===Oa||i===ka||i===za)if(o===ke)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fc||i===Bc||i===Oc||i===kc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Fc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Vc||i===Gc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zc||i===Vc)return o===ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===jc||i===Qc||i===th||i===eh||i===nh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qc)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===th)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ih||i===rh||i===sh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ih)return o===ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===ah||i===lh||i===ch)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===oh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xn({vertexShader:J_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new we(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vf=class extends rr{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new yf,g={},y=e.getContextAttributes(),M=null,_=null,b=[],T=[],E=new Mt,C=null,v=new un;v.viewport=new Ze;let S=new un;S.viewport=new Ze;let w=[v,S],L=new mc,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let rt=b[V];return rt===void 0&&(rt=new io,b[V]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(V){let rt=b[V];return rt===void 0&&(rt=new io,b[V]=rt),rt.getGripSpace()},this.getHand=function(V){let rt=b[V];return rt===void 0&&(rt=new io,b[V]=rt),rt.getHandSpace()};function F(V){let rt=T.indexOf(V.inputSource);if(rt===-1)return;let ct=b[rt];ct!==void 0&&(ct.update(V.inputSource,V.frame,c||o),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",G);for(let V=0;V<b.length;V++){let rt=T[V];rt!==null&&(T[V]=null,b[V].disconnect(rt))}P=null,D=null,m.reset();for(let V in g)delete g[V];t.setRenderTarget(M),f=null,d=null,u=null,r=null,_=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",N),r.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Rt=null,It=null;y.depth&&(It=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?go:Ks,Rt=y.stencil?mo:Ar);let jt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(jt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Bn(d.textureWidth,d.textureHeight,{format:hi,type:jn,depthTexture:new Qr(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,ct),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Bn(f.framebufferWidth,f.framebufferHeight,{format:hi,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ct.setContext(r),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(V){for(let rt=0;rt<V.removed.length;rt++){let ct=V.removed[rt],Rt=T.indexOf(ct);Rt>=0&&(T[Rt]=null,b[Rt].disconnect(ct))}for(let rt=0;rt<V.added.length;rt++){let ct=V.added[rt],Rt=T.indexOf(ct);if(Rt===-1){for(let jt=0;jt<b.length;jt++)if(jt>=T.length){T.push(ct),Rt=jt;break}else if(T[jt]===null){T[jt]=ct,Rt=jt;break}if(Rt===-1)break}let It=b[Rt];It&&It.connect(ct)}}let O=new U,K=new U;function lt(V,rt,ct){O.setFromMatrixPosition(rt.matrixWorld),K.setFromMatrixPosition(ct.matrixWorld);let Rt=O.distanceTo(K),It=rt.projectionMatrix.elements,jt=ct.projectionMatrix.elements,Ae=It[14]/(It[10]-1),B=It[14]/(It[10]+1),X=(It[9]+1)/It[5],Z=(It[9]-1)/It[5],it=(It[8]-1)/It[0],z=(jt[8]+1)/jt[0],pt=Ae*it,ot=Ae*z,nt=Rt/(-it+z),dt=nt*-it;if(rt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(dt),V.translateZ(nt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),It[10]===-1)V.projectionMatrix.copy(rt.projectionMatrix),V.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let bt=Ae+nt,I=B+nt,A=pt-dt,H=ot+(Rt-dt),J=X*B/I*bt,st=Z*B/I*bt;V.projectionMatrix.makePerspective(A,H,J,st,bt,I),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function et(V,rt){rt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(rt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let rt=V.near,ct=V.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),L.near=S.near=v.near=rt,L.far=S.far=v.far=ct,(P!==L.near||D!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,D=L.far),L.layers.mask=V.layers.mask|6,v.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let Rt=V.parent,It=L.cameras;et(L,Rt);for(let jt=0;jt<It.length;jt++)et(It[jt],Rt);It.length===2?lt(L,v,S):L.projectionMatrix.copy(v.projectionMatrix),mt(V,L,Rt)};function mt(V,rt,ct){ct===null?V.matrix.copy(rt.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply(rt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(rt.projectionMatrix),V.projectionMatrixInverse.copy(rt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=$r*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(V){return g[V]};let Et=null;function Ht(V,rt){if(h=rt.getViewerPose(c||o),p=rt,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Rt=!1;ct.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let B=0;B<ct.length;B++){let X=ct[B],Z=null;if(f!==null)Z=f.getViewport(X);else{let z=u.getViewSubImage(d,X);Z=z.viewport,B===0&&(t.setRenderTargetTextures(_,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(_))}let it=w[B];it===void 0&&(it=new un,it.layers.enable(B),it.viewport=new Ze,w[B]=it),it.matrix.fromArray(X.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(X.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Z.x,Z.y,Z.width,Z.height),B===0&&(L.matrix.copy(it.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push(it)}let It=r.enabledFeatures;if(It&&It.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let B=u.getDepthInformation(ct[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(It&&It.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let B=0;B<ct.length;B++){let X=ct[B].camera;if(X){let Z=g[X];Z||(Z=new ya,g[X]=Z);let it=u.getCameraImage(X);Z.sourceTexture=it}}}}for(let ct=0;ct<b.length;ct++){let Rt=T[ct],It=b[ct];Rt!==null&&It!==void 0&&It.update(Rt,rt,c||o)}Et&&Et(V,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}let Ct=new fp;Ct.setAnimationLoop(Ht),this.setAnimationLoop=function(V){Et=V},this.dispose=function(){}}},hs=new On,K_=new Pe;function j_(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ef(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,y,M,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===an&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===an&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,hs.copy(_),hs.x*=-1,hs.y*=-1,hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(hs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Q_(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let _=M.program;i.uniformBlockBinding(y,_)}function c(y,M){let _=r[y.id];_===void 0&&(p(y),_=h(y),r[y.id]=_,y.addEventListener("dispose",m));let b=M.program;i.updateUBOMapping(y,b);let T=t.render.frame;s[y.id]!==T&&(d(y),s[y.id]=T)}function h(y){let M=u();y.__bindingPointIndex=M;let _=n.createBuffer(),b=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=r[y.id],_=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,E=_.length;T<E;T++){let C=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,S=C.length;v<S;v++){let w=C[v];if(f(w,T,v,b)===!0){let L=w.__offset,P=Array.isArray(w.value)?w.value:[w.value],D=0;for(let F=0;F<P.length;F++){let N=P[F],G=x(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,L+D,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,M,_,b){let T=y.value,E=M+"_"+_;if(b[E]===void 0)return typeof T=="number"||typeof T=="boolean"?b[E]=T:b[E]=T.clone(),!0;{let C=b[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return b[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function p(y){let M=y.uniforms,_=0,b=16;for(let E=0,C=M.length;E<C;E++){let v=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,w=v.length;S<w;S++){let L=v[S],P=Array.isArray(L.value)?L.value:[L.value];for(let D=0,F=P.length;D<F;D++){let N=P[D],G=x(N),O=_%b,K=O%G.boundary,lt=O+K;_+=K,lt!==0&&b-lt<G.storage&&(_+=b-lt),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=G.storage}}}let T=_%b;return T>0&&(_+=b-T),y.__size=_,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}var ph=class{constructor(t={}){let{canvas:e=D0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=Ln;let T=0,E=0,C=null,v=-1,S=null,w=new Ze,L=new Ze,P=null,D=new Wt(0),F=0,N=e.width,G=e.height,O=1,K=null,lt=null,et=new Ze(0,0,N,G),mt=new Ze(0,0,N,G),Et=!1,Ht=new oo,Ct=!1,V=!1,rt=new Pe,ct=new U,Rt=new Ze,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Ae(){return C===null?O:1}let B=i;function X(R,q){return e.getContext(R,q)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),B===null){let q="webgl2";if(B=X(q,R),B===null)throw X(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Z,it,z,pt,ot,nt,dt,bt,I,A,H,J,st,$,Ft,Tt,qt,Qt,yt,Ut,se,te,Nt,ye;function W(){Z=new xx(B),Z.init(),te=new Z_(B,Z),it=new hx(B,Z,t,te),z=new q_(B,Z),it.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),pt=new vx(B),ot=new D_,nt=new Y_(B,Z,z,ot,it,te,pt),dt=new fx(_),bt=new gx(_),I=new A2(B),Nt=new lx(B,I),A=new _x(B,I,pt,Nt),H=new bx(B,A,I,pt),yt=new Mx(B,it,nt),Tt=new ux(ot),J=new L_(_,dt,bt,Z,it,Nt,Tt),st=new j_(_,ot),$=new N_,Ft=new V_(Z),Qt=new ax(_,dt,bt,z,H,f,l),qt=new W_(_,H,it),ye=new Q_(B,pt,it,z),Ut=new cx(B,Z,pt),se=new yx(B,Z,pt),pt.programs=J.programs,_.capabilities=it,_.extensions=Z,_.properties=ot,_.renderLists=$,_.shadowMap=qt,_.state=z,_.info=pt}W();let St=new vf(_,B);this.xr=St,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(N,G,!1))},this.getSize=function(R){return R.set(N,G)},this.setSize=function(R,q,j=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,G=q,e.width=Math.floor(R*O),e.height=Math.floor(q*O),j===!0&&(e.style.width=R+"px",e.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(N*O,G*O).floor()},this.setDrawingBufferSize=function(R,q,j){N=R,G=q,O=j,e.width=Math.floor(R*j),e.height=Math.floor(q*j),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,q,j,Q){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,q,j,Q),z.viewport(w.copy(et).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(mt)},this.setScissor=function(R,q,j,Q){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,q,j,Q),z.scissor(L.copy(mt).multiplyScalar(O).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(R){z.setScissorTest(Et=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){lt=R},this.getClearColor=function(R){return R.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,j=!0){let Q=0;if(R){let Y=!1;if(C!==null){let vt=C.texture.format;Y=vt===Nc||vt===Uc||vt===Dc}if(Y){let vt=C.texture.type,Bt=vt===jn||vt===Ar||vt===po||vt===mo||vt===Pc||vt===Ic,Yt=Qt.getClearColor(),zt=Qt.getClearAlpha(),ce=Yt.r,fe=Yt.g,ie=Yt.b;Bt?(p[0]=ce,p[1]=fe,p[2]=ie,p[3]=zt,B.clearBufferuiv(B.COLOR,0,p)):(x[0]=ce,x[1]=fe,x[2]=ie,x[3]=zt,B.clearBufferiv(B.COLOR,0,x))}else Q|=B.COLOR_BUFFER_BIT}q&&(Q|=B.DEPTH_BUFFER_BIT),j&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Qt.dispose(),$.dispose(),Ft.dispose(),ot.dispose(),dt.dispose(),bt.dispose(),H.dispose(),Nt.dispose(),ye.dispose(),J.dispose(),St.dispose(),St.removeEventListener("sessionstart",Ni),St.removeEventListener("sessionend",ad),zr.stop()};function At(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=pt.autoReset,q=qt.enabled,j=qt.autoUpdate,Q=qt.needsUpdate,Y=qt.type;W(),pt.autoReset=R,qt.enabled=q,qt.autoUpdate=j,qt.needsUpdate=Q,qt.type=Y}function xt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ht(R){let q=R.target;q.removeEventListener("dispose",ht),Zt(q)}function Zt(R){ge(R),ot.remove(R)}function ge(R){let q=ot.get(R).programs;q!==void 0&&(q.forEach(function(j){J.releaseProgram(j)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,j,Q,Y,vt){q===null&&(q=It);let Bt=Y.isMesh&&Y.matrixWorld.determinant()<0,Yt=Km(R,q,j,Q,Y);z.setMaterial(Q,Bt);let zt=j.index,ce=1;if(Q.wireframe===!0){if(zt=A.getWireframeAttribute(j),zt===void 0)return;ce=2}let fe=j.drawRange,ie=j.attributes.position,Ce=fe.start*ce,Ge=(fe.start+fe.count)*ce;vt!==null&&(Ce=Math.max(Ce,vt.start*ce),Ge=Math.min(Ge,(vt.start+vt.count)*ce)),zt!==null?(Ce=Math.max(Ce,0),Ge=Math.min(Ge,zt.count)):ie!=null&&(Ce=Math.max(Ce,0),Ge=Math.min(Ge,ie.count));let tn=Ge-Ce;if(tn<0||tn===1/0)return;Nt.setup(Y,Q,Yt,j,zt);let qe,He=Ut;if(zt!==null&&(qe=I.get(zt),He=se,He.setIndex(qe)),Y.isMesh)Q.wireframe===!0?(z.setLineWidth(Q.wireframeLinewidth*Ae()),He.setMode(B.LINES)):He.setMode(B.TRIANGLES);else if(Y.isLine){let ae=Q.linewidth;ae===void 0&&(ae=1),z.setLineWidth(ae*Ae()),Y.isLineSegments?He.setMode(B.LINES):Y.isLineLoop?He.setMode(B.LINE_LOOP):He.setMode(B.LINE_STRIP)}else Y.isPoints?He.setMode(B.POINTS):Y.isSprite&&He.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),He.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))He.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ae=Y._multiDrawStarts,Ke=Y._multiDrawCounts,Ue=Y._multiDrawCount,Xn=zt?I.get(zt).bytesPerElement:1,Is=ot.get(Q).currentProgram.getUniforms();for(let qn=0;qn<Ue;qn++)Is.setValue(B,"_gl_DrawID",qn),He.render(ae[qn]/Xn,Ke[qn])}else if(Y.isInstancedMesh)He.renderInstances(Ce,tn,Y.count);else if(j.isInstancedBufferGeometry){let ae=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ke=Math.min(j.instanceCount,ae);He.renderInstances(Ce,tn,Ke)}else He.render(Ce,tn)};function Xe(R,q,j){R.transparent===!0&&R.side===De&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,hl(R,q,j),R.side=ir,R.needsUpdate=!0,hl(R,q,j),R.side=De):hl(R,q,j)}this.compile=function(R,q,j=null){j===null&&(j=R),g=Ft.get(j),g.init(q),M.push(g),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),R!==j&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights();let Q=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let vt=Y.material;if(vt)if(Array.isArray(vt))for(let Bt=0;Bt<vt.length;Bt++){let Yt=vt[Bt];Xe(Yt,j,Y),Q.add(Yt)}else Xe(vt,j,Y),Q.add(vt)}),g=M.pop(),Q},this.compileAsync=function(R,q,j=null){let Q=this.compile(R,q,j);return new Promise(Y=>{function vt(){if(Q.forEach(function(Bt){ot.get(Bt).currentProgram.isReady()&&Q.delete(Bt)}),Q.size===0){Y(R);return}setTimeout(vt,10)}Z.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Fe=null;function Ji(R){Fe&&Fe(R)}function Ni(){zr.stop()}function ad(){zr.start()}let zr=new fp;zr.setAnimationLoop(Ji),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(R){Fe=R,St.setAnimationLoop(R),R===null?zr.stop():zr.start()},St.addEventListener("sessionstart",Ni),St.addEventListener("sessionend",ad),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(q),q=St.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,q,C),g=Ft.get(R,M.length),g.init(q),M.push(g),rt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ht.setFromProjectionMatrix(rt,Mi,q.reversedDepth),V=this.localClippingEnabled,Ct=Tt.init(this.clippingPlanes,V),m=$.get(R,y.length),m.init(),y.push(m),St.enabled===!0&&St.isPresenting===!0){let vt=_.xr.getDepthSensingMesh();vt!==null&&$h(vt,q,-1/0,_.sortObjects)}$h(R,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,lt),jt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,jt&&Qt.addToRenderList(m,R),this.info.render.frame++,Ct===!0&&Tt.beginShadows();let j=g.state.shadowsArray;qt.render(j,R,q),Ct===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,Y=m.transmissive;if(g.setupLights(),q.isArrayCamera){let vt=q.cameras;if(Y.length>0)for(let Bt=0,Yt=vt.length;Bt<Yt;Bt++){let zt=vt[Bt];cd(Q,Y,R,zt)}jt&&Qt.render(R);for(let Bt=0,Yt=vt.length;Bt<Yt;Bt++){let zt=vt[Bt];ld(m,R,zt,zt.viewport)}}else Y.length>0&&cd(Q,Y,R,q),jt&&Qt.render(R),ld(m,R,q);C!==null&&E===0&&(nt.updateMultisampleRenderTarget(C),nt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,q),Nt.resetDefaultState(),v=-1,S=null,M.pop(),M.length>0?(g=M[M.length-1],Ct===!0&&Tt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function $h(R,q,j,Q){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ht.intersectsSprite(R)){Q&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(rt);let Bt=H.update(R),Yt=R.material;Yt.visible&&m.push(R,Bt,Yt,j,Rt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ht.intersectsObject(R))){let Bt=H.update(R),Yt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Rt.copy(Bt.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(rt)),Array.isArray(Yt)){let zt=Bt.groups;for(let ce=0,fe=zt.length;ce<fe;ce++){let ie=zt[ce],Ce=Yt[ie.materialIndex];Ce&&Ce.visible&&m.push(R,Bt,Ce,j,Rt.z,ie)}}else Yt.visible&&m.push(R,Bt,Yt,j,Rt.z,null)}}let vt=R.children;for(let Bt=0,Yt=vt.length;Bt<Yt;Bt++)$h(vt[Bt],q,j,Q)}function ld(R,q,j,Q){let Y=R.opaque,vt=R.transmissive,Bt=R.transparent;g.setupLightsView(j),Ct===!0&&Tt.setGlobalState(_.clippingPlanes,j),Q&&z.viewport(w.copy(Q)),Y.length>0&&cl(Y,q,j),vt.length>0&&cl(vt,q,j),Bt.length>0&&cl(Bt,q,j),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function cd(R,q,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new Bn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Vi:jn,minFilter:Tr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));let vt=g.state.transmissionRenderTarget[Q.id],Bt=Q.viewport||w;vt.setSize(Bt.z*_.transmissionResolutionScale,Bt.w*_.transmissionResolutionScale);let Yt=_.getRenderTarget(),zt=_.getActiveCubeFace(),ce=_.getActiveMipmapLevel();_.setRenderTarget(vt),_.getClearColor(D),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),jt&&Qt.render(j);let fe=_.toneMapping;_.toneMapping=Ei;let ie=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),Ct===!0&&Tt.setGlobalState(_.clippingPlanes,Q),cl(R,j,Q),nt.updateMultisampleRenderTarget(vt),nt.updateRenderTargetMipmap(vt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Ge=0,tn=q.length;Ge<tn;Ge++){let qe=q[Ge],He=qe.object,ae=qe.geometry,Ke=qe.material,Ue=qe.group;if(Ke.side===De&&He.layers.test(Q.layers)){let Xn=Ke.side;Ke.side=an,Ke.needsUpdate=!0,hd(He,j,Q,ae,Ke,Ue),Ke.side=Xn,Ke.needsUpdate=!0,Ce=!0}}Ce===!0&&(nt.updateMultisampleRenderTarget(vt),nt.updateRenderTargetMipmap(vt))}_.setRenderTarget(Yt,zt,ce),_.setClearColor(D,F),ie!==void 0&&(Q.viewport=ie),_.toneMapping=fe}function cl(R,q,j){let Q=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,vt=R.length;Y<vt;Y++){let Bt=R[Y],Yt=Bt.object,zt=Bt.geometry,ce=Bt.group,fe=Bt.material;fe.allowOverride===!0&&Q!==null&&(fe=Q),Yt.layers.test(j.layers)&&hd(Yt,q,j,zt,fe,ce)}}function hd(R,q,j,Q,Y,vt){R.onBeforeRender(_,q,j,Q,Y,vt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(_,q,j,Q,R,vt),Y.transparent===!0&&Y.side===De&&Y.forceSinglePass===!1?(Y.side=an,Y.needsUpdate=!0,_.renderBufferDirect(j,q,Q,Y,R,vt),Y.side=ir,Y.needsUpdate=!0,_.renderBufferDirect(j,q,Q,Y,R,vt),Y.side=De):_.renderBufferDirect(j,q,Q,Y,R,vt),R.onAfterRender(_,q,j,Q,Y,vt)}function hl(R,q,j){q.isScene!==!0&&(q=It);let Q=ot.get(R),Y=g.state.lights,vt=g.state.shadowsArray,Bt=Y.state.version,Yt=J.getParameters(R,Y.state,vt,q,j),zt=J.getProgramCacheKey(Yt),ce=Q.programs;Q.environment=R.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(R.isMeshStandardMaterial?bt:dt).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,ce===void 0&&(R.addEventListener("dispose",ht),ce=new Map,Q.programs=ce);let fe=ce.get(zt);if(fe!==void 0){if(Q.currentProgram===fe&&Q.lightsStateVersion===Bt)return fd(R,Yt),fe}else Yt.uniforms=J.getUniforms(R),R.onBeforeCompile(Yt,_),fe=J.acquireProgram(Yt,zt),ce.set(zt,fe),Q.uniforms=Yt.uniforms;let ie=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ie.clippingPlanes=Tt.uniform),fd(R,Yt),Q.needsLights=Qm(R),Q.lightsStateVersion=Bt,Q.needsLights&&(ie.ambientLightColor.value=Y.state.ambient,ie.lightProbe.value=Y.state.probe,ie.directionalLights.value=Y.state.directional,ie.directionalLightShadows.value=Y.state.directionalShadow,ie.spotLights.value=Y.state.spot,ie.spotLightShadows.value=Y.state.spotShadow,ie.rectAreaLights.value=Y.state.rectArea,ie.ltc_1.value=Y.state.rectAreaLTC1,ie.ltc_2.value=Y.state.rectAreaLTC2,ie.pointLights.value=Y.state.point,ie.pointLightShadows.value=Y.state.pointShadow,ie.hemisphereLights.value=Y.state.hemi,ie.directionalShadowMap.value=Y.state.directionalShadowMap,ie.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ie.spotShadowMap.value=Y.state.spotShadowMap,ie.spotLightMatrix.value=Y.state.spotLightMatrix,ie.spotLightMap.value=Y.state.spotLightMap,ie.pointShadowMap.value=Y.state.pointShadowMap,ie.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=fe,Q.uniformsList=null,fe}function ud(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=yo.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function fd(R,q){let j=ot.get(R);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function Km(R,q,j,Q,Y){q.isScene!==!0&&(q=It),nt.resetTextureUnits();let vt=q.fog,Bt=Q.isMeshStandardMaterial?q.environment:null,Yt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Jr,zt=(Q.isMeshStandardMaterial?bt:dt).get(Q.envMap||Bt),ce=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,fe=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ie=!!j.morphAttributes.position,Ce=!!j.morphAttributes.normal,Ge=!!j.morphAttributes.color,tn=Ei;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(tn=_.toneMapping);let qe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,He=qe!==void 0?qe.length:0,ae=ot.get(Q),Ke=g.state.lights;if(Ct===!0&&(V===!0||R!==S)){let Pn=R===S&&Q.id===v;Tt.setState(Q,R,Pn)}let Ue=!1;Q.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==Ke.state.version||ae.outputColorSpace!==Yt||Y.isBatchedMesh&&ae.batching===!1||!Y.isBatchedMesh&&ae.batching===!0||Y.isBatchedMesh&&ae.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ae.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ae.instancing===!1||!Y.isInstancedMesh&&ae.instancing===!0||Y.isSkinnedMesh&&ae.skinning===!1||!Y.isSkinnedMesh&&ae.skinning===!0||Y.isInstancedMesh&&ae.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ae.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ae.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ae.instancingMorph===!1&&Y.morphTexture!==null||ae.envMap!==zt||Q.fog===!0&&ae.fog!==vt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==Tt.numPlanes||ae.numIntersection!==Tt.numIntersection)||ae.vertexAlphas!==ce||ae.vertexTangents!==fe||ae.morphTargets!==ie||ae.morphNormals!==Ce||ae.morphColors!==Ge||ae.toneMapping!==tn||ae.morphTargetsCount!==He)&&(Ue=!0):(Ue=!0,ae.__version=Q.version);let Xn=ae.currentProgram;Ue===!0&&(Xn=hl(Q,q,Y));let Is=!1,qn=!1,Ho=!1,je=Xn.getUniforms(),ri=ae.uniforms;if(z.useProgram(Xn.program)&&(Is=!0,qn=!0,Ho=!0),Q.id!==v&&(v=Q.id,qn=!0),Is||S!==R){z.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),je.setValue(B,"projectionMatrix",R.projectionMatrix),je.setValue(B,"viewMatrix",R.matrixWorldInverse);let Nn=je.map.cameraPosition;Nn!==void 0&&Nn.setValue(B,ct.setFromMatrixPosition(R.matrixWorld)),it.logarithmicDepthBuffer&&je.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&je.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,qn=!0,Ho=!0)}if(Y.isSkinnedMesh){je.setOptional(B,Y,"bindMatrix"),je.setOptional(B,Y,"bindMatrixInverse");let Pn=Y.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),je.setValue(B,"boneTexture",Pn.boneTexture,nt))}Y.isBatchedMesh&&(je.setOptional(B,Y,"batchingTexture"),je.setValue(B,"batchingTexture",Y._matricesTexture,nt),je.setOptional(B,Y,"batchingIdTexture"),je.setValue(B,"batchingIdTexture",Y._indirectTexture,nt),je.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&je.setValue(B,"batchingColorTexture",Y._colorsTexture,nt));let si=j.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&yt.update(Y,j,Xn),(qn||ae.receiveShadow!==Y.receiveShadow)&&(ae.receiveShadow=Y.receiveShadow,je.setValue(B,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(ri.envMap.value=zt,ri.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(ri.envMapIntensity.value=q.environmentIntensity),qn&&(je.setValue(B,"toneMappingExposure",_.toneMappingExposure),ae.needsLights&&jm(ri,Ho),vt&&Q.fog===!0&&st.refreshFogUniforms(ri,vt),st.refreshMaterialUniforms(ri,Q,O,G,g.state.transmissionRenderTarget[R.id]),yo.upload(B,ud(ae),ri,nt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(yo.upload(B,ud(ae),ri,nt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&je.setValue(B,"center",Y.center),je.setValue(B,"modelViewMatrix",Y.modelViewMatrix),je.setValue(B,"normalMatrix",Y.normalMatrix),je.setValue(B,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Pn=Q.uniformsGroups;for(let Nn=0,Kh=Pn.length;Nn<Kh;Nn++){let Vr=Pn[Nn];ye.update(Vr,Xn),ye.bind(Vr,Xn)}}return Xn}function jm(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Qm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,q,j){let Q=ot.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ot.get(R.texture).__webglTexture=q,ot.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let j=ot.get(R);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0};let t1=B.createFramebuffer();this.setRenderTarget=function(R,q=0,j=0){C=R,T=q,E=j;let Q=!0,Y=null,vt=!1,Bt=!1;if(R){let zt=ot.get(R);if(zt.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(B.FRAMEBUFFER,null),Q=!1;else if(zt.__webglFramebuffer===void 0)nt.setupRenderTarget(R);else if(zt.__hasExternalTextures)nt.rebindTextures(R,ot.get(R.texture).__webglTexture,ot.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ie=R.depthTexture;if(zt.__boundDepthTexture!==ie){if(ie!==null&&ot.has(ie)&&(R.width!==ie.image.width||R.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(R)}}let ce=R.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(Bt=!0);let fe=ot.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(fe[q])?Y=fe[q][j]:Y=fe[q],vt=!0):R.samples>0&&nt.useMultisampledRTT(R)===!1?Y=ot.get(R).__webglMultisampledFramebuffer:Array.isArray(fe)?Y=fe[j]:Y=fe,w.copy(R.viewport),L.copy(R.scissor),P=R.scissorTest}else w.copy(et).multiplyScalar(O).floor(),L.copy(mt).multiplyScalar(O).floor(),P=Et;if(j!==0&&(Y=t1),z.bindFramebuffer(B.FRAMEBUFFER,Y)&&Q&&z.drawBuffers(R,Y),z.viewport(w),z.scissor(L),z.setScissorTest(P),vt){let zt=ot.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,zt.__webglTexture,j)}else if(Bt){let zt=q;for(let ce=0;ce<R.textures.length;ce++){let fe=ot.get(R.textures[ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ce,fe.__webglTexture,j,zt)}}else if(R!==null&&j!==0){let zt=ot.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zt.__webglTexture,j)}v=-1},this.readRenderTargetPixels=function(R,q,j,Q,Y,vt,Bt,Yt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(zt=zt[Bt]),zt){z.bindFramebuffer(B.FRAMEBUFFER,zt);try{let ce=R.textures[Yt],fe=ce.format,ie=ce.type;if(!it.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-Q&&j>=0&&j<=R.height-Y&&(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Yt),B.readPixels(q,j,Q,Y,te.convert(fe),te.convert(ie),vt))}finally{let ce=C!==null?ot.get(C).__webglFramebuffer:null;z.bindFramebuffer(B.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(R,q,j,Q,Y,vt,Bt,Yt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(zt=zt[Bt]),zt)if(q>=0&&q<=R.width-Q&&j>=0&&j<=R.height-Y){z.bindFramebuffer(B.FRAMEBUFFER,zt);let ce=R.textures[Yt],fe=ce.format,ie=ce.type;if(!it.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ce),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Yt),B.readPixels(q,j,Q,Y,te.convert(fe),te.convert(ie),0);let Ge=C!==null?ot.get(C).__webglFramebuffer:null;z.bindFramebuffer(B.FRAMEBUFFER,Ge);let tn=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await U0(B,tn,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.deleteBuffer(Ce),B.deleteSync(tn),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,j=0){let Q=Math.pow(2,-j),Y=Math.floor(R.image.width*Q),vt=Math.floor(R.image.height*Q),Bt=q!==null?q.x:0,Yt=q!==null?q.y:0;nt.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Bt,Yt,Y,vt),z.unbindTexture()};let e1=B.createFramebuffer(),n1=B.createFramebuffer();this.copyTextureToTexture=function(R,q,j=null,Q=null,Y=0,vt=null){vt===null&&(Y!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=Y,Y=0):vt=0);let Bt,Yt,zt,ce,fe,ie,Ce,Ge,tn,qe=R.isCompressedTexture?R.mipmaps[vt]:R.image;if(j!==null)Bt=j.max.x-j.min.x,Yt=j.max.y-j.min.y,zt=j.isBox3?j.max.z-j.min.z:1,ce=j.min.x,fe=j.min.y,ie=j.isBox3?j.min.z:0;else{let si=Math.pow(2,-Y);Bt=Math.floor(qe.width*si),Yt=Math.floor(qe.height*si),R.isDataArrayTexture?zt=qe.depth:R.isData3DTexture?zt=Math.floor(qe.depth*si):zt=1,ce=0,fe=0,ie=0}Q!==null?(Ce=Q.x,Ge=Q.y,tn=Q.z):(Ce=0,Ge=0,tn=0);let He=te.convert(q.format),ae=te.convert(q.type),Ke;q.isData3DTexture?(nt.setTexture3D(q,0),Ke=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(nt.setTexture2DArray(q,0),Ke=B.TEXTURE_2D_ARRAY):(nt.setTexture2D(q,0),Ke=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);let Ue=B.getParameter(B.UNPACK_ROW_LENGTH),Xn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Is=B.getParameter(B.UNPACK_SKIP_PIXELS),qn=B.getParameter(B.UNPACK_SKIP_ROWS),Ho=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,qe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ce),B.pixelStorei(B.UNPACK_SKIP_ROWS,fe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ie);let je=R.isDataArrayTexture||R.isData3DTexture,ri=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let si=ot.get(R),Pn=ot.get(q),Nn=ot.get(si.__renderTarget),Kh=ot.get(Pn.__renderTarget);z.bindFramebuffer(B.READ_FRAMEBUFFER,Nn.__webglFramebuffer),z.bindFramebuffer(B.DRAW_FRAMEBUFFER,Kh.__webglFramebuffer);for(let Vr=0;Vr<zt;Vr++)je&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ot.get(R).__webglTexture,Y,ie+Vr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ot.get(q).__webglTexture,vt,tn+Vr)),B.blitFramebuffer(ce,fe,Bt,Yt,Ce,Ge,Bt,Yt,B.DEPTH_BUFFER_BIT,B.NEAREST);z.bindFramebuffer(B.READ_FRAMEBUFFER,null),z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||ot.has(R)){let si=ot.get(R),Pn=ot.get(q);z.bindFramebuffer(B.READ_FRAMEBUFFER,e1),z.bindFramebuffer(B.DRAW_FRAMEBUFFER,n1);for(let Nn=0;Nn<zt;Nn++)je?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,si.__webglTexture,Y,ie+Nn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,si.__webglTexture,Y),ri?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pn.__webglTexture,vt,tn+Nn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pn.__webglTexture,vt),Y!==0?B.blitFramebuffer(ce,fe,Bt,Yt,Ce,Ge,Bt,Yt,B.COLOR_BUFFER_BIT,B.NEAREST):ri?B.copyTexSubImage3D(Ke,vt,Ce,Ge,tn+Nn,ce,fe,Bt,Yt):B.copyTexSubImage2D(Ke,vt,Ce,Ge,ce,fe,Bt,Yt);z.bindFramebuffer(B.READ_FRAMEBUFFER,null),z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ri?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ke,vt,Ce,Ge,tn,Bt,Yt,zt,He,ae,qe.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(Ke,vt,Ce,Ge,tn,Bt,Yt,zt,He,qe.data):B.texSubImage3D(Ke,vt,Ce,Ge,tn,Bt,Yt,zt,He,ae,qe):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,Ce,Ge,Bt,Yt,He,ae,qe.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,Ce,Ge,qe.width,qe.height,He,qe.data):B.texSubImage2D(B.TEXTURE_2D,vt,Ce,Ge,Bt,Yt,He,ae,qe);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ue),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Is),B.pixelStorei(B.UNPACK_SKIP_ROWS,qn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ho),vt===0&&q.generateMipmaps&&B.generateMipmap(Ke),z.unbindTexture()},this.initRenderTarget=function(R){ot.get(R).__webglFramebuffer===void 0&&nt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?nt.setTextureCube(R,0):R.isData3DTexture?nt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?nt.setTexture2DArray(R,0):nt.setTexture2D(R,0),z.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,z.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var gh=6438.2322,ds=[322054,322082,322110,322138,322166,322195,322225,322256,322288,322320,322352,322383,322412,322439,322465,322489,322511,322532,322551,322570,322587,322603,322618,322633,322647,322661,322675,322690,322705,322720,322736,322752,322767,322782,322797,322810,322824,322836,322847,322858,322869,322880,322890,322900,322911,322922,322934,322945,322957,322970,322982,322995,323007,323019,323031,323041,323051,323060,323068,323075,323081,323087,323091,323095,323098,323100,323102,323103,323103,323103,323103,323102,323101,323100,323099,323098,323098,323097,323097,323096,323096,323096,323097,323097,323098,323099,323099,323099,323098,323096,323093,323088,323083,323075,323066,323056,323044,323031,323017,323003,322987,322971,322955,322939,322922,322904,322886,322869,322852,322834,322818,322801,322783,322766,322748,322729,322709,322690,322670,322649,322629,322608,322587,322567,322547,322527,322508,322490,322472,322455,322438,322422,322407,322392,322377,322362,322347,322332,322318,322303,322289,322276,322263,322250,322239,322228,322217,322207,322197,322188,322179,322171,322163,322156,322151,322146,322143,322141,322139,322139,322139,322140,322141,322143,322146,322149,322152,322156,322161,322166,322172,322179,322187,322195,322203,322211,322220,322227,322234,322241,322248,322254,322261,322267,322274,322281,322287,322294,322299,322304,322308,322311,322313,322315,322317,322319,322321,322323,322324,322325,322324,322323,322321,322319,322318,322317,322316,322317,322318,322320,322322,322324,322326,322328,322329,322330,322331,322332,322333,322333,322334,322335,322337,322339,322341,322345,322349,322355,322361,322367,322375,322382,322390,322397,322404,322411,322417,322422,322427,322430,322432,322432,322432,322430,322427,322424,322422,322419,322418,322417,322417,322418,322418,322419,322420,322421,322420,322419,322417,322412,322407,322400,322391,322380,322368,322354,322339,322322,322305,322286,322267,322246,322226,322205,322184,322162,322141,322118,322095,322071,322046,322020,321992,321963,321933,321902,321870,321836,321802,321766,321729,321691,321653,321615,321577,321540,321504,321471,321440,321411,321385,321361,321338,321316,321295,321274,321254,321235,321216,321199,321183,321167,321153,321139,321127,321115,321104,321094,321084,321075,321066,321059,321052,321046,321041,321036,321031,321027,321023,321019,321016,321013,321011,321008,321005,321002,320999,320996,320994,320992,320992,320992,320993,320996,321e3,321005,321013,321021,321030,321039,321049,321059,321069,321080,321091,321104,321117,321132,321149,321167,321187,321208,321230,321252,321274,321294,321313,321330,321346,321360,321374,321386,321397,321406,321414,321420,321424,321427,321427,321426,321423,321419,321413,321405,321395,321384,321370,321354,321336,321316,321294,321270,321244,321216,321186,321154,321121,321085,321048,321008,320967,320923,320878,320831,320782,320731,320677,320621,320562,320500,320436,320369,320299,320226,320150,320071,319987,319900,319809,319714,319615,319513,319407,319298,319187,319073,318958,318841,318722,318603,318484,318363,318242,318120,317997,317873,317747,317620,317491,317362,317232,317102,316972,316841,316710,316579,316449,316318,316187,316057,315927,315798,315670,315543,315418,315294,315171,315050,314930,314812,314695,314580,314466,314353,314241,314130,314020,313910,313801,313692,313583,313474,313366,313258,313150,313042,312934,312827,312721,312615,312510,312406,312303,312202,312102,312004,311907,311812,311719,311626,311535,311445,311354,311264,311173,311082,310990,310898,310806,310715,310624,310533,310444,310356,310269,310184,310100,310018,309937,309857,309778,309699,309621,309543,309464,309385,309304,309221,309137,309052,308966,308879,308792,308705,308618,308532,308446,308361,308276,308192,308109,308028,307949,307871,307796,307723,307654,307588,307525,307467,307412,307362,307316,307273,307234,307199,307167,307138,307114,307093,307076,307063,307053,307046,307040,307036,307033,307031,307029,307028,307028,307027,307026,307024,307022,307018,307013,307008,307001,306993,306983,306971,306957,306942,306924,306906,306887,306868,306849,306831,306813,306795,306779,306764,306750,306738,306727,306719,306713,306709,306707,306706,306707,306709,306712,306716,306720,306725,306730,306735,306740,306745,306750,306754,306759,306762,306766,306769,306772,306775,306777,306778,306779,306780,306781,306782,306783,306784,306786,306787,306789,306792,306795,306798,306803,306808,306815,306822,306831,306842,306853,306866,306880,306895,306911,306929,306947,306966,306985,307005,307024,307043,307062,307081,307099,307118,307137,307156,307176,307198,307220,307243,307267,307292,307317,307343,307369,307395,307422,307449,307477,307506,307535,307565,307596,307627,307658,307690,307721,307753,307785,307817,307850,307883,307915,307948,307981,308014,308046,308078,308109,308139,308169,308198,308227,308256,308284,308312,308340,308367,308394,308420,308445,308469,308494,308518,308541,308564,308587,308609,308632,308654,308675,308697,308719,308741,308763,308786,308810,308834,308858,308884,308909,308935,308961,308987,309012,309037,309061,309083,309103,309122,309140,309155,309170,309183,309195,309206,309216,309225,309233,309239,309244,309247,309249,309251,309251,309251,309250,309248,309245,309240,309235,309228,309221,309212,309202,309191,309179,309166,309153,309139,309125,309110,309095,309081,309066,309051,309036,309020,309004,308987,308970,308954,308937,308921,308905,308890,308876,308863,308850,308838,308826,308814,308802,308790,308778,308765,308751,308737,308722,308706,308690,308672,308654,308634,308613,308591,308568,308545,308524,308505,308490,308478,308468,308461,308453,308446,308437,308426,308413,308400,308385,308370,308355,308339,308324,308308,308292,308276,308260,308244,308228,308213,308197,308180,308164,308147,308129,308111,308092,308073,308054,308034,308015,307996,307977,307958,307940,307924,307908,307893,307879,307866,307853,307841,307829,307817,307805,307793,307780,307768,307754,307741,307726,307712,307698,307684,307670,307657,307644,307631,307617,307603,307589,307573,307556,307539,307521,307503,307485,307466,307448,307431,307413,307395,307377,307359,307340,307321,307300,307280,307259,307239,307218,307199,307179,307161,307144,307127,307112,307098,307084,307070,307057,307043,307029,307015,307001,306986,306970,306955,306939,306923,306907,306891,306875,306859,306842,306826,306810,306793,306776,306759,306741,306723,306705,306687,306669,306651,306634,306617,306600,306583,306568,306553,306538,306524,306510,306496,306482,306468,306454,306439,306424,306409,306394,306380,306365,306350,306336,306322,306308,306293,306280,306266,306253,306241,306229,306218,306207,306196,306184,306173,306161,306148,306134,306119,306102,306084,306064,306044,306023,306003,305982,305962,305942,305921,305901,305880,305857,305834,305810,305785,305760,305734,305707,305681,305655,305628,305602,305576,305550,305524,305498,305472,305446,305421,305395,305369,305342,305316,305290,305264,305239,305214,305189,305165,305141,305117,305093,305069,305045,305021,304997,304973,304950,304927,304905,304883,304861,304839,304815,304791,304765,304738,304709,304678,304646,304613,304579,304545,304510,304476,304441,304406,304372,304337,304301,304265,304229,304193,304155,304117,304078,304039,303998,303955,303912,303866,303819,303770,303720,303668,303615,303561,303505,303448,303391,303332,303272,303212,303151,303089,303026,302963,302898,302833,302766,302698,302629,302559,302489,302419,302348,302277,302207,302136,302064,301992,301918,301843,301766,301687,301606,301524,301440,301355,301268,301181,301092,301002,300910,300818,300724,300628,300532,300434,300335,300235,300134,300032,299931,299829,299727,299625,299523,299421,299319,299216,299112,299008,298903,298798,298692,298586,298481,298375,298270,298166,298062,297959,297856,297754,297653,297552,297452,297352,297253,297154,297057,296961,296867,296774,296683,296594,296507,296421,296338,296257,296178,296101,296027,295955,295886,295821,295759,295702,295649,295602,295558,295519,295485,295454,295427,295403,295380,295360,295340,295320,295299,295278,295255,295232,295208,295183,295157,295130,295103,295075,295047,295021,294996,294974,294955,294938,294924,294912,294901,294892,294885,294879,294874,294871,294870,294871,294874,294879,294886,294896,294908,294922,294938,294957,294977,295e3,295024,295050,295077,295106,295136,295169,295204,295242,295283,295327,295376,295427,295482,295541,295603,295669,295739,295811,295887,295967,296050,296136,296226,296321,296419,296521,296627,296737,296851,296969,297091,297216,297346,297479,297617,297759,297906,298057,298213,298373,298538,298708,298882,299060,299242,299427,299614,299804,299996,300189,300385,300581,300779,300978,301178,301379,301581,301784,301988,302193,302399,302605,302812,303018,303225,303431,303636,303840,304043,304244,304444,304642,304839,305033,305224,305413,305599,305781,305958,306131,306298,306459,306612,306757,306895,307024,307146,307260,307368,307471,307569,307662,307752,307837,307918,307995,308066,308132,308193,308248,308298,308344,308384,308421,308454,308483,308509,308532,308553,308570,308584,308595,308603,308609,308611,308611,308608,308602,308592,308579,308561,308540,308515,308486,308454,308418,308379,308337,308293,308245,308195,308142,308088,308032,307975,307917,307860,307803,307748,307694,307641,307589,307539,307490,307441,307394,307348,307303,307260,307218,307178,307139,307102,307066,307031,306997,306963,306930,306898,306867,306837,306808,306780,306754,306729,306705,306681,306659,306636,306614,306591,306568,306544,306521,306497,306473,306448,306424,306399,306374,306349,306324,306298,306272,306244,306216,306186,306154,306121,306087,306052,306016,305980,305942,305904,305865,305826,305785,305743,305700,305656,305611,305565,305519,305472,305424,305377,305329,305281,305233,305183,305133,305082,305030,304977,304925,304872,304821,304770,304721,304672,304625,304579,304533,304488,304443,304399,304354,304309,304264,304218,304172,304126,304080,304035,303989,303944,303898,303852,303806,303758,303709,303658,303605,303548,303489,303426,303361,303293,303222,303150,303077,303004,302930,302856,302784,302712,302642,302572,302504,302438,302372,302308,302245,302182,302120,302059,301998,301937,301876,301815,301754,301692,301630,301568,301505,301441,301377,301312,301246,301180,301114,301047,300979,300910,300841,300770,300699,300627,300554,300480,300406,300331,300256,300180,300105,300030,299954,299879,299803,299727,299651,299574,299498,299421,299344,299267,299190,299113,299036,298960,298884,298807,298731,298655,298578,298502,298424,298346,298268,298189,298109,298029,297949,297868,297787,297706,297625,297544,297462,297380,297299,297217,297135,297052,296969,296886,296802,296717,296632,296546,296460,296374,296286,296198,296110,296021,295932,295842,295753,295663,295574,295484,295394,295304,295214,295123,295031,294939,294847,294754,294660,294566,294471,294376,294279,294182,294084,293985,293884,293782,293678,293573,293468,293362,293256,293150,293044,292938,292832,292725,292619,292512,292406,292301,292196,292091,291987,291884,291781,291678,291577,291476,291375,291276,291177,291080,290983,290888,290794,290701,290611,290522,290437,290353,290272,290194,290119,290046,289976,289908,289841,289777,289714,289653,289594,289536,289481,289428,289377,289328,289281,289236,289192,289150,289108,289066,289026,288985,288945,288905,288866,288828,288791,288755,288722,288692,288664,288640,288618,288600,288584,288570,288557,288546,288536,288526,288517,288507,288497,288486,288475,288463,288449,288434,288418,288402,288385,288368,288351,288336,288321,288307,288294,288281,288269,288257,288246,288236,288227,288218,288211,288205,288200,288195,288192,288190,288190,288190,288193,288197,288204,288212,288223,288235,288248,288263,288278,288293,288308,288322,288337,288350,288364,288378,288391,288404,288416,288429,288441,288453,288466,288478,288490,288501,288513,288523,288534,288544,288554,288564,288575,288585,288596,288608,288619,288630,288642,288653,288665,288677,288688,288699,288709,288717,288724,288730,288736,288744,288755,288768,288785,288802,288819,288835,288849,288860,288869,288877,288882,288886,288887,288887,288884,288880,288873,288865,288855,288844,288832,288818,288805,288791,288777,288762,288749,288735,288722,288710,288699,288690,288683,288677,288673,288671,288670,288671,288673,288677,288681,288685,288690,288694,288698,288701,288703,288704,288704,288704,288703,288703,288702,288702,288703,288704,288705,288708,288710,288713,288717,288721,288726,288729,288732,288732,288730,288726,288720,288712,288701,288689,288673,288656,288635,288611,288585,288555,288523,288488,288451,288414,288376,288337,288299,288261,288223,288185,288146,288106,288065,288023,287979,287933,287886,287837,287786,287734,287681,287627,287571,287514,287454,287392,287327,287258,287187,287113,287037,286958,286876,286793,286707,286619,286529,286438,286344,286250,286153,286055,285956,285855,285753,285650,285546,285442,285338,285235,285133,285032,284931,284831,284730,284629,284528,284426,284324,284220,284116,284011,283904,283796,283687,283577,283466,283354,283240,283125,283009,282892,282774,282654,282534,282413,282292,282171,282051,281933,281817,281703,281591,281482,281375,281270,281168,281068,280971,280876,280782,280691,280602,280514,280427,280343,280261,280182,280105,280032,279960,279891,279824,279758,279692,279627,279561,279495,279427,279358,279288,279216,279145,279072,278999,278925,278851,278778,278705,278633,278563,278494,278428,278364,278303,278246,278192,278143,278099,278059,278024,277993,277965,277940,277917,277895,277875,277856,277838,277822,277806,277791,277777,277763,277748,277733,277718,277701,277685,277668,277651,277633,277615,277596,277577,277558,277538,277517,277497,277475,277454,277432,277409,277385,277360,277334,277307,277279,277250,277220,277190,277159,277128,277096,277064,277031,276997,276962,276925,276887,276848,276808,276767,276726,276684,276643,276601,276560,276519,276479,276439,276400,276361,276322,276284,276245,276206,276168,276129,276089,276050,276010,275971,275932,275893,275854,275816,275779,275741,275704,275667,275629,275590,275550,275510,275468,275427,275385,275342,275298,275253,275207,275160,275113,275065,275016,274968,274920,274872,274823,274775,274726,274677,274628,274578,274529,274479,274430,274381,274333,274283,274234,274184,274132,274080,274027,273972,273917,273860,273802,273744,273686,273628,273571,273515,273459,273405,273352,273300,273248,273197,273145,273094,273043,272991,272938,272885,272831,272776,272720,272663,272604,272543,272482,272420,272357,272294,272232,272169,272107,272045,271984,271923,271863,271804,271746,271691,271637,271585,271535,271488,271444,271403,271365,271331,271299,271269,271242,271217,271193,271170,271148,271127,271108,271090,271073,271058,271043,271030,271017,271005,270993,270982,270971,270961,270952,270943,270935,270927,270920,270914,270909,270904,270899,270894,270889,270882,270874,270865,270854,270843,270830,270815,270800,270784,270768,270751,270735,270719,270704,270690,270677,270664,270652,270642,270632,270623,270615,270606,270597,270588,270578,270569,270561,270553,270546,270539,270533,270528,270522,270517,270511,270504,270496,270487,270476,270465,270452,270438,270423,270407,270390,270372,270354,270334,270315,270295,270275,270256,270237,270219,270203,270188,270174,270162,270152,270143,270135,270129,270123,270118,270114,270111,270108,270106,270105,270104,270104,270104,270105,270106,270108,270109,270111,270112,270113,270115,270116,270117,270117,270118,270119,270119,270119,270120,270120,270121,270121,270122,270123,270124,270124,270125,270125,270126,270127,270129,270132,270135,270140,270146,270152,270159,270167,270174,270180,270186,270191,270194,270196,270197,270197,270196,270194,270191,270188,270184,270179,270175,270169,270164,270159,270154,270149,270145,270140,270136,270132,270128,270124,270120,270116,270112,270108,270103,270099,270094,270088,270082,270074,270066,270057,270047,270036,270025,270012,269999,269986,269971,269957,269942,269927,269912,269898,269883,269869,269856,269843,269830,269818,269805,269792,269780,269767,269755,269744,269734,269724,269716,269708,269702,269696,269691,269687,269682,269678,269674,269670,269667,269665,269664,269665,269667,269671,269676,269681,269687,269693,269699,269706,269714,269721,269729,269737,269744,269752,269759,269767,269774,269781,269788,269796,269804,269812,269820,269829,269838,269847,269856,269864,269871,269877,269883,269887,269891,269894,269896,269897,269898,269899,269899,269898,269898,269898,269897,269897,269897,269897,269897,269896,269896,269895,269894,269894,269893,269892,269891,269890,269888,269887,269885,269883,269881,269878,269875,269871,269867,269863,269858,269852,269847,269841,269836,269831,269827,269823,269819,269815,269812,269809,269807,269805,269803,269802,269802,269802,269802,269803,269804,269806,269809,269812,269818,269825,269833,269843,269854,269867,269880,269895,269909,269924,269939,269954,269969,269984,269998,270011,270024,270037,270049,270061,270072,270083,270093,270103,270112,270121,270129,270137,270144,270151,270158,270164,270171,270178,270186,270195,270205,270216,270228,270241,270254,270268,270282,270296,270311,270326,270342,270358,270373,270389,270403,270417,270429,270440,270450,270459,270467,270475,270483,270491,270498,270505,270511,270517,270522,270526,270530,270533,270536,270538,270541,270543,270546,270549,270553,270558,270565,270573,270583,270594,270607,270622,270637,270653,270670,270688,270706,270725,270744,270764,270783,270802,270820,270837,270852,270867,270881,270894,270906,270918,270929,270940,270951,270962,270972,270982,270992,271002,271012,271022,271032,271042,271053,271064,271075,271087,271100,271114,271128,271144,271160,271176,271193,271211,271228,271246,271263,271281,271298,271315,271332,271350,271368,271386,271405,271424,271445,271466,271488,271512,271537,271563,271591,271619,271649,271680,271713,271746,271781,271817,271853,271891,271929,271968,272008,272050,272094,272140,272188,272238,272291,272345,272402,272462,272524,272588,272655,272724,272794,272866,272938,273010,273083,273155,273228,273301,273373,273446,273519,273591,273665,273738,273813,273889,273966,274046,274127,274209,274293,274378,274464,274552,274640,274728,274817,274907,274996,275085,275175,275265,275355,275445,275536,275627,275718,275810,275902,275994,276087,276181,276274,276368,276460,276552,276643,276732,276820,276907,276992,277076,277159,277241,277322,277402,277481,277559,277637,277714,277792,277871,277950,278031,278113,278196,278281,278366,278453,278540,278629,278719,278810,278901,278993,279086,279180,279274,279369,279465,279561,279657,279754,279850,279947,280044,280140,280236,280332,280427,280522,280617,280713,280808,280905,281003,281101,281201,281303,281405,281507,281610,281714,281818,281924,282031,282139,282250,282364,282479,282596,282714,282832,282951,283070,283189,283308,283428,283548,283670,283793,283918,284045,284174,284304,284437,284571,284705,284840,284974,285107,285239,285370,285500,285629,285758,285888,286018,286149,286281,286416,286552,286690,286829,286969,287109,287249,287388,287527,287665,287802,287937,288070,288201,288328,288453,288575,288693,288807,288918,289026,289130,289231,289330,289426,289519,289611,289701,289790,289878,289965,290052,290138,290225,290311,290396,290482,290569,290655,290741,290827,290913,290999,291085,291172,291258,291345,291431,291516,291600,291684,291766,291847,291927,292006,292083,292159,292233,292304,292373,292439,292503,292564,292622,292678,292731,292783,292832,292879,292924,292969,293012,293054,293096,293137,293178,293218,293258,293297,293335,293371,293408,293443,293476,293509,293540,293568,293595,293618,293639,293657,293672,293686,293697,293708,293717,293724,293731,293735,293739,293741,293742,293741,293739,293736,293733,293729,293725,293722,293719,293717,293716,293716,293717,293718,293719,293721,293724,293729,293735,293742,293750,293758,293766,293774,293781,293788,293795,293802,293808,293814,293819,293823,293826,293829,293832,293835,293839,293843,293848,293853,293859,293865,293871,293877,293883,293888,293893,293898,293902,293905,293908,293911,293913,293914,293915,293916,293916,293914,293912,293909,293904,293898,293891,293882,293871,293859,293846,293831,293816,293800,293784,293769,293754,293740,293727,293713,293700,293687,293673,293660,293647,293635,293623,293612,293602,293594,293586,293579,293573,293568,293564,293560,293557,293555,293554,293553,293553,293553,293553,293552,293551,293549,293547,293545,293544,293544,293545,293547,293552,293558,293566,293577,293590,293606,293623,293643,293663,293685,293707,293731,293755,293782,293809,293839,293870,293903,293939,293976,294014,294054,294095,294138,294182,294228,294274,294322,294370,294419,294467,294515,294563,294610,294656,294701,294746,294789,294831,294873,294913,294952,294992,295030,295069,295108,295147,295186,295224,295262,295299,295335,295371,295407,295442,295479,295515,295554,295594,295635,295678,295723,295768,295814,295860,295905,295948,295991,296032,296072,296110,296147,296184,296219,296255,296290,296325,296360,296396,296432,296468,296506,296544,296583,296624,296666,296709,296754,296800,296847,296896,296946,296998,297051,297106,297163,297223,297285,297349,297417,297488,297562,297640,297723,297810,297902,297999,298101,298208,298321,298438,298561,298690,298824,298964,299109,299261,299418,299582,299752,299928,300111,300298,300491,300690,300893,301100,301312,301528,301748,301972,302200,302431,302665,302902,303141,303382,303625,303869,304113,304359,304605,304851,305097,305342,305585,305828,306068,306307,306543,306777,307008,307236,307462,307684,307905,308123,308339,308553,308765,308975,309182,309387,309590,309790,309986,310180,310370,310558,310743,310924,311103,311279,311451,311620,311786,311949,312109,312266,312419,312569,312715,312857,312996,313131,313263,313392,313518,313642,313763,313882,313998,314112,314224,314334,314441,314545,314647,314746,314843,314938,315030,315120,315209,315295,315379,315461,315541,315619,315695,315771,315845,315918,315991,316064,316136,316208,316280,316351,316423,316495,316566,316638,316711,316783,316857,316930,317004,317079,317153,317227,317301,317373,317445,317516,317587,317657,317726,317796,317865,317934,318004,318074,318144,318215,318286,318356,318427,318498,318567,318636,318704,318771,318836,318901,318965,319029,319091,319153,319214,319274,319333,319392,319449,319506,319563,319619,319675,319731,319786,319840,319892,319944,319994,320044,320092,320139,320186,320232,320278,320323,320370,320417,320465,320514,320565,320616,320669,320723,320778,320834,320890,320946,321001,321056,321110,321163,321215,321266,321317,321368,321419,321469,321518,321566,321613,321659,321704,321747,321788,321828,321865,321901,321934,321966,321996,322025];function xp(n,t){let e=r=>n[r-1].s,i=[[0,0],[e(1),660],[e(3),1107],[e(5),2300],[e(6)-200,2391],[e(6),2591],[e(7),2839],[e(8),3248],[e(11),4262],[e(12),5098],[e(14),5743],[t-520,gh-520],[t,gh]];return r=>{let s=1;for(;r>i[s][0];)s++;let[o,a]=i[s-1],[l,c]=i[s],h=(r-o)/(l-o),u=h*h*(3-2*h);return r+(a-o)*(1-u)+(c-l)*u}}function _p(n,t,e){let i=ds.length,r=Math.min(...ds);n.forEach((s,o)=>{let l=t(o*e/n.length)*i/gh,c=Math.floor(l),h=l-c,u=ds[(c+i-1)%i],d=ds[c],f=ds[(c+1)%i],p=ds[(c+2)%i],x=(u*(1-h)**3+d*(4-6*h*h+3*h**3)+f*(1+3*h+3*h*h-3*h**3)+p*h**3)/6;s.y=(x-r)/1e3})}var ve=4048*1.609344,dn=n=>(n%ve+ve)%ve,ee=(n,t,e)=>Math.max(t,Math.min(n,e)),zn=(n,t,e)=>n+(t-n)*e,ty=[[630,944],[320,944],[112,944],[78,936],[52,913],[39,878],[18,723],[11,650],[11,578],[17,552],[36,535],[65,531],[300,565],[386,584],[477,618],[758,717],[910,760],[957,764],[977,757],[985,740],[977,543],[974,525],[960,507],[941,503],[810,504],[778,498],[753,482],[567,246],[550,234],[534,235],[518,245],[455,298],[420,316],[379,323],[341,314],[305,292],[282,258],[274,212],[282,170],[307,133],[348,108],[409,93],[614,55],[665,50],[693,55],[726,74],[913,243],[965,283],[1087,353],[1167,381],[1249,405],[1270,416],[1280,439],[1274,466],[1235,562],[1176,628],[1162,663],[1162,707],[1193,813],[1198,878],[1190,915],[1163,940],[1126,947],[883,946]],Sf=new wi(ty.map(([n,t])=>new U(n-630,0,t-944)),!0);Sf.arcLengthDivisions=12e3;var bo=ve/Sf.getLength(),Cr=6500,xh=Array.from({length:Cr},(n,t)=>Sf.getPointAt(t/Cr).multiplyScalar(bo)),Ga=n=>xh[(n+Cr)%Cr],Ri=[[55,915,"Turn One"],[15,710,"Turn Two"],[25,542,"Turn Three"],[394,585,"Moraine Sweep"],[978,756,"Turn Five"],[965,511,"Turn Six"],[764,490,"Hurry Downs"],[548,233,"Turn Eight"],[434,311,"Carousel"],[302,136,"Carousel Exit"],[691,55,"The Kink"],[1275,422,"Canada Corner"],[1161,686,"Bill Mitchell Bend"],[1185,924,"Turn Fourteen"]].map(([n,t,e],i)=>{let r=new U(n-630,0,t-944).multiplyScalar(bo);return{s:xh.reduce((o,a,l)=>a.distanceToSquared(r)<Ga(o).distanceToSquared(r)?l:o,0)*ve/Cr,name:e,n:i+1}}),vp=xp(Ri,ve);_p(xh,vp,ve);var bf=[[0,9.4],[130,9.55],[420,9.55],[515,8.9],[590,8.9],[655,9.3],[720,9],[830,8.9],[1040,9.05],[1107,9.45],[1160,9.4],[1220,8.95],[1350,8.85],[1610,9],[1870,8.8],[2050,8.8],[2130,9],[2240,8.9],[2300,9.35],[2350,9.05],[2470,8.85],[2540,9],[2591,9.4],[2660,9],[2760,8.9],[2839,9.2],[2920,8.9],[3060,8.8],[3170,9],[3248,9.3],[3320,8.9],[3410,9.1],[3580,8.9],[3700,9.05],[3860,9.1],[4040,8.95],[4170,8.95],[4250,9.2],[4350,9.1],[4430,8.85],[4590,8.95],[4670,8.85],[4800,8.95],[4950,8.8],[5050,9.1],[5098,9.35],[5170,9.2],[5250,9],[5400,8.9],[5550,9],[5660,9.15],[5743,9.35],[5830,8.95],[6060,8.85],[6190,9.25],[6300,9.25],[6439,9.4]];function ps(n){let t=vp(dn(n)),e=bf.findIndex(l=>l[0]>t),[i,r]=bf[e-1],[s,o]=bf[e],a=(t-i)/(s-i);return zn(r,o,a*a*(3-2*a))/2}var En=n=>ps(n)+.12,ms=2.3,yp=xh.map((n,t)=>{let e=Ga(t+3).clone().sub(Ga(t-3)).normalize(),i=new U(-e.z,0,e.x).normalize(),r=Ga(t+12).clone().add(Ga(t-12)).addScaledVector(n,-2).dot(i)/(12*ve/Cr)**2;return{p:n,dir:e,right:i,k:r}});function de(n,t=0){let e=dn(n)*Cr/ve,i=Math.floor(e),r=e-i,s=yp[i],o=yp[(i+1)%Cr],a=s.right.clone().lerp(o.right,r).normalize();return{p:s.p.clone().lerp(o.p,r).addScaledVector(a,t),dir:s.dir.clone().lerp(o.dir,r).normalize(),right:a,k:zn(s.k,o.k,r)}}function Mp(n){return Ri.find(t=>t.s>dn(n)-27)||Ri[0]}function Ha(n){let{x:t,z:e}=de(n).p;return[+(t/bo+630).toFixed(1),+(e/bo+944).toFixed(1)]}var bp=n=>[n.x/bo+630,n.z/bo+944];function _h(n,t,e,i,r,s){let o=ee((n.v-5)/10,0,1),a=i?.48:e?.66:1,l=ee((Math.abs(t)-a)/(1.04-a),0,1),c=Math.max(0,-Math.sign(n.slip)*n.steer),h=Math.sign(t)*l*o*r*(i?.33:.24),u=(h*n.slip>=0&&Math.abs(h)>Math.abs(n.slip)?5:3.3)+c*10;n.slip+=(h-n.slip)*(1-Math.exp(-u*s)),n.skid=o*ee(Math.max((Math.abs(n.slip)-.035)*6,i?.24+.65*l:0),0,1)}var cr=[[64,-63],[64,34],[57,39],[30,39],[30,65],[-70,121],[-74,48],[-77,49],[-77,119],[-91,141],[-128,141],[-135,130],[-135,78],[-113,73],[-113,54],[-230,54],[-230,37],[-222,37],[-222,-46],[-230,-46],[-230,-65],[-78,-65]],Wa=[[-158,35,114,5],[-181,-49,70,4],[-73,80,4,66],[42,17,10,25],[30,24,6,6],[-64,13,7,3]],wf=[[21,8,0,2634564],[-18,8,2,15000542],[11,34,4,7876648],[-31,52,1,3424593],[-102.5,-24.75,3,12174027],[-180.5,-1.25,5,2573147]],Tf=[];for(let n of[-10,-46])for(let t of[34,70])(n!==-10||t<65)&&Tf.push([n,t]);for(let n of[-106,-151,-198])for(let t of[-37,14])Tf.push([n,t]);var hr=[...Tf.map(([n,t])=>({kind:"lot",x:n,z:t,height:11,radius:.33})),...[-1,1].flatMap(n=>[{kind:"globe",x:n*5.6,z:5,height:6.13,radius:.19},...[9,13,17,21,25,29].map(t=>({kind:"sign",x:n*t,z:3.7,height:3.1,radius:.055}))])],gs=[{x:0,z:.65,nx:0,nz:1,panels:4},{x:-72.3,z:-17,nx:-1,nz:0,panels:10},{x:45.8,z:-17,nx:1,nz:0,panels:10}],Af=[[-11,-38,114,28],[-61,-39,23,30],[-61,-5,23,10],[-31.25,-7,36.5,6],[29.5,-7,33,6],...[-1,1].flatMap(n=>[[n*9,-4.25,8,.5],[n*3.82,-2,2.36,5]])],ey=[...Af,[0,-22,16,4],...gs.slice(1).flatMap(({x:n})=>[[n,-10.2,.4,.4],[n,-23.8,.4,.4]]),[24,-3,20,4],[-24,-3,20,4],...[-1,1].flatMap(n=>[[n*24,-.25,13,.8],[n*4,1.6,1.1,1.1]]),...wf.map(([n,t])=>[n,t,1.95,5,t>20?-.31:0])],ny=cr.map(([n,t],e)=>{let[i,r]=cr[(e+1)%cr.length];return[n,t,i-n,r-t]});function Sp(n,t,e){for(let[i,r,s,o,a=0]of ey){let l=Math.cos(a),c=Math.sin(a),h=Math.max(0,Math.abs((n-i)*l-(t-r)*c)-s/2),u=Math.max(0,Math.abs((t-r)*l+(n-i)*c)-o/2);if(h*h+u*u<e*e)return!0}return!1}function wp(n,t,e){for(let i=.5;i<=e;i+=.2)if(Sp(n.x-t.x*i,n.z-t.z*i,.38))return Math.max(.45,i-.25);return e}function vh(n,t){let e=!1,i=1/0;for(let[r,s,o,a]of ny){let l=ee(((n-r)*o+(t-s)*a)/(o*o+a*a),0,1);i=Math.min(i,(n-r-o*l)**2+(t-s-a*l)**2),s>t!=s+a>t&&n<r+o*(t-s)/a&&(e=!e)}return Math.sqrt(i)*(e?-1:1)}function Ef(n,t){if(t>=-24&&t<=-10&&n>=-72.5&&n<=46||t>=-10&&t<=-4&&Math.abs(n)<13||Math.abs(n)<2.65&&t>=-4&&t<=1)return .13;let e=vh(n,t),i=.15*ee(1-Math.abs(e)/.49,0,1)-.075*ee(e/.49,0,1);for(let[r,s,o,a]of iy){let l=Math.min(o/2-Math.abs(r-n),a/2-Math.abs(s-t));i=Math.max(i,.17*ee(.5+l/.64,0,1))}return i}var iy=[...Wa,[0,3,16,6],[-21,1.7,26,5],[21,1.7,26,5]];function Mh({x:n,z:t,yaw:e},i){let r=Math.sin(e),s=-Math.cos(e),o=i.base,a=i.width*.84,l=(x,m)=>Ef(n+(x*r*o-m*s*a)/2,t+(x*s*o+m*r*a)/2),c=l(1,-1),h=l(1,1),u=l(-1,-1),d=l(-1,1),f=new U(r,(c+h-u-d)/(2*o),s).normalize(),p=new U(-s,(h+d-c-u)/(2*a),r);return p.addScaledVector(f,-f.dot(p)).normalize(),{p:new U(n,(c+h+u+d)/4,t),dir:f,right:p,k:0}}function ry(n,t,e,i,r,s,o){let a=(e.length-e.width)/2;for(let l=0;l<hr.length;l++){if(n[l])continue;let{x:c,z:h,radius:u,height:d,kind:f}=hr[l],p=ee((c-i)*s+(h-r)*o,-a,a),x=c-i-p*s,m=h-r-p*o;if(Math.hypot(x,m)>u+e.width/2)continue;let y=Math.atan2(x,m);n[l]={angle:y,tilt:0,omega:Math.min(7,(6+t.v*1.4)/d)},t.v*=f==="sign"?.94:f==="globe"?.8:.65,t.cooldown=1}}function sy(n,t){for(let e=0;e<n.length;e++){let i=n[e];!i||i.omega===0||(i.omega+=t*14.715*Math.sin(i.tilt)/hr[e].height,i.tilt+=t*i.omega,i.tilt>=Math.PI/2&&(i.tilt=Math.PI/2,i.omega=i.omega>.7?-i.omega*.13:0))}}var yh=class{free=!0;fallen=hr.map(()=>null);doors=gs.map(()=>({age:null,direction:1}));brokenCount=0;bots=[];player={x:0,z:41,yaw:0,slip:0,skid:0,v:0,steer:0,cooldown:0,reverse:!1};constructor(t){this.spec=t}update(t,{gas:e,brake:i,steer:r}){let s=this.player,o=this.spec;sy(this.fallen,t);for(let M of this.doors)M.age!==null&&(M.age=Math.min(2,M.age+t));s.cooldown=Math.max(0,s.cooldown-t),s.steer+=(r-s.steer)*(1-Math.exp(-t*8)),s.v||(s.reverse=i&&!e),s.braking=s.reverse?e:i;let a=s.reverse?i:e,l=s.braking?-12*o.braking:a?s.reverse?3:o.power:-1.1-.03*s.v;s.v=ee(s.v+t*l,0,s.reverse?7:o.top);let c=s.yaw-s.slip,h=s.reverse?0:s.steer*Math.min(1,s.v*s.v*.59/(o.base*11*o.grip));_h(s,h,a,s.braking,.8,t),s.v*=1-t*Math.abs(s.slip)*.35;let u=t*s.v*(s.reverse?-1:1),d=c+u*s.steer*Math.min(.59/o.base,11*o.grip/Math.max(1,s.v*s.v)),f=d+s.slip,p=Math.sin(f),x=-Math.cos(f),m=s.x+Math.sin(d)*u,g=s.z-Math.cos(d)*u;if(vh(m,g)>8){s.v=0;return}let y=-1;for(let M=-2;M<=2;M++){let _=M*(o.length-o.width)/4,b=m+_*p,T=g+_*x;for(let E=0;E<gs.length;E++){if(this.doors[E].age!==null)continue;let{x:C,z:v,nx:S,nz:w,panels:L}=gs[E],P=(b-C)*S+(T-v)*w,D=(b-C)*w-(T-v)*S;Math.abs(D)<L*.66&&Math.abs(P)<o.width/2&&(y=E)}if(Sp(b,T,o.width/2)){s.v>2&&(s.cooldown=1),s.v=0;return}}if(u&&ry(this.fallen,s,o,m,g,p,x),y!==-1){let M=gs[y],_=(s.x-M.x)*M.nx+(s.z-M.z)*M.nz;this.doors[y]={age:0,direction:_>0?-1:1},this.brokenCount++,s.v=Math.min(7,s.v*.72)}Object.assign(s,{x:m,z:g,yaw:f})}};var Tp={type:"Open-wheel",length:5.3,width:2.06,height:1.33,base:3.33,radius:.37,top:93,power:16,grip:1,braking:1},yn={...Tp,id:"formula",name:"McLaren MCL40",team:"McLaren",driver:"Oscar Piastri",number:"81",paint:"Papaya",color:16740608},bh={...Tp,id:"redbull",name:"Red Bull RB22",team:"Red Bull Racing",driver:"Max Verstappen",number:"3",paint:"Racing blue",color:1193643},Sh=[yn,bh,{id:"passat",name:"Volkswagen Passat",year:2013,paint:"Black",color:1382432,type:"Sedan",length:4.87,width:1.83,height:1.49,base:2.8,radius:.33,top:59,power:5.8,grip:.87,braking:.85},{id:"atlas",name:"Volkswagen Atlas",year:2018,paint:"White",color:15987953,type:"SUV",length:5.04,width:1.99,height:1.77,base:2.98,radius:.38,top:53,power:5.3,grip:.73,braking:.74},{id:"odyssey",name:"Honda Odyssey",year:2009,paint:"Light blue",color:8896229,type:"Minivan",length:5.13,width:1.96,height:1.75,base:3,radius:.35,top:51,power:5,grip:.71,braking:.72},{id:"element",name:"Honda Element",year:2003,paint:"Gray",color:9541275,type:"SUV",length:4.3,width:1.82,height:1.79,base:2.58,radius:.35,top:48,power:4.6,grip:.75,braking:.76},{id:"camry",name:"Toyota Camry",year:1999,paint:"Gray",color:8554643,type:"Sedan",length:4.79,width:1.78,height:1.41,base:2.67,radius:.31,top:55,power:5.1,grip:.82,braking:.8},{id:"tempo",name:"Ford Tempo",year:1992,paint:"White",color:16184812,type:"2-door coupe",length:4.49,width:1.73,height:1.34,base:2.54,radius:.3,top:49,power:4.6,grip:.81,braking:.76},{id:"prizm",name:"Geo Prizm",year:1992,paint:"Mauve",color:11829143,type:"4-door sedan",plate:"MIKYFOO",length:4.335,width:1.655,height:1.33,base:2.43,radius:.287,top:48,power:4.45,grip:.81,braking:.77},{id:"crown",plate:"GETOCRZR",name:"Ford Crown Victoria",year:1989,paint:"Light gray",color:12501444,type:"Sedan",length:5.36,width:1.97,height:1.41,base:2.9,radius:.34,top:54,power:4.9,grip:.7,braking:.7}],Cf=Sh.filter(n=>n.year);function So(n,t){let e=Cf[n%Cf.length];return e.id===t?.id?Cf.at(-1):e}function xs(n){let t={passat:.26,atlas:.32,odyssey:.36,element:.34,camry:.25,tempo:.235,prizm:.23,crown:.24};return[-n.width*.202,n.height-t[n.id],n.id==="odyssey"?-.21:n.id==="atlas"?-.07:.035]}function Ap(n,t,e){let i=new Mt,r=new jr,s=new is(-1,1,1,-1,0,1),o=new U(-1,.85,-.6).normalize(),a,l={image:{value:null},depthMap:{value:null},pixel:{value:new Mt},sunUV:{value:new Mt},nearPlane:{value:0},farPlane:{value:0},speed:{value:0},dry:{value:1},clock:{value:0},exhaust:{value:0}},c=new xn({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 v;
     void main(){ v=uv;gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
   varying vec2 v;
   uniform sampler2D image,depthMap;
   uniform vec2 pixel,sunUV;
   uniform float speed,dry,clock,nearPlane,farPlane,exhaust;
   float depth(vec2 uv){
     return nearPlane*farPlane/(farPlane-texture2D(depthMap,uv).x*(farPlane-nearPlane));
   }
   void main(){
     vec2 uv=v,d=v-.5;
     float z=depth(v);
     float heat=smoothstep(34.,90.,z)*(1.-smoothstep(250.,460.,z))*(1.-smoothstep(.015,.1,abs(d.y)));
     float plume=exhaust*exp(-dot((d+vec2(0.,.17))*vec2(17.,10.),(d+vec2(0.,.17))*vec2(17.,10.)));
     uv.y+=dry*(heat+plume)*pixel.y*.74*sin(uv.x*171.+clock*7.)*sin(uv.y*234.+clock*11.);
     vec3 c=texture2D(image,uv).rgb;
     float blur=speed*smoothstep(.28,.66,length(d))*.023;
     if(blur>0.){
       for(int i=1;i<=4;i++)c+=texture2D(image,uv-d*blur*float(i)*.25).rgb;
       c*=.2;
     }
     if(z<46.){
       float shade=0.;
       for(int i=0;i<6;i++){
         float a=float(i)*1.0472;
         vec2 delta=pixel*vec2(cos(a),sin(a))*clamp(42./z,2.,9.);
         float stepZ=z-depth(v+delta);
         shade+=smoothstep(.018,.11,stepZ)*(1.-smoothstep(.13,.64,stepZ));
       }
       c*=1.-.057*shade;
     }
     if(dry>.5&&all(greaterThan(sunUV,vec2(0.)))&&all(lessThan(sunUV,vec2(1.)))&&depth(sunUV)>1000.){
       float glare=.11*exp(-length(uv-sunUV)*6.);
       float ghost=.034*(1.-smoothstep(.034,.055,length(d+(sunUV-.5)*.75)));
       c+=vec3(1.,.7,.38)*(glare+ghost);
     }
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`});return r.add(new $e(new we(2,2),c)),(h,u,d)=>{if(Je.quality!==3||!n.extensions.has("EXT_color_buffer_float")){a&&(a.dispose(),a=null),n.render(t,e);return}n.getDrawingBufferSize(i),a||(a=new Bn(i.x,i.y,{type:Vi,samples:2,depthTexture:new Qr(i.x,i.y)}),l.image.value=a.texture,l.depthMap.value=a.depthTexture),a.setSize(i.x,i.y),l.pixel.value.set(1/i.x,1/i.y),l.nearPlane.value=e.near,l.farPlane.value=e.far,l.clock.value+=h,l.dry.value=1-Je.weather,l.speed.value=Math.min(1,Math.max(0,(u.v-28)/56)),l.exhaust.value=d?0:l.speed.value;let f=o.clone().multiplyScalar(1500).add(e.position).project(e);l.sunUV.value.set(f.z>1?-1:f.x*.5+.5,f.y*.5+.5),n.setRenderTarget(a),n.render(t,e),n.setRenderTarget(null),n.render(r,s)}}function Cp(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Se,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Ep(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Ep(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Ep(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new rn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}function kt(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let r=i.getContext("2d");e(r,n,t);let s=new _a(i);return s.colorSpace=Ln,s.anisotropy=4,s}function Gt(n,t,e,i=0,r=0,s=0){let o=new $e(t,e);return o.position.set(i,r,s),n.add(o),o}var Rf=new Map;function Pi(n){return n.isMaterial?n:(Rf.has(n)||Rf.set(n,new _n({color:n,roughness:.63})),Rf.get(n))}var oy=new gn,ay=new Ai(1,20,14);function k(n,t,e,i,r,s,o,a){let l=Gt(n,oy,Pi(t),e,i,r);return l.scale.set(s,o,a),l}function $t(n,t,e,i,r,s,o,a){let l=Gt(n,ay,Pi(t),e,i,r);return l.scale.set(s,o,a),l}var ly=new Jn(1,1,1,10);function Ot(n,t,e,i,r){let s=new U(...e),o=new U(...i),a=o.clone().sub(s),l=Gt(n,ly,Pi(t),...s.lerp(o,.5).toArray());return l.scale.set(r,a.length(),r),l.quaternion.setFromUnitVectors(new U(0,1,0),a.normalize()),l}function me(n,t,e,i,r,s,o,a,l){let c=kt(768,Math.max(64,Math.round(768*l/a)),(h,u,d)=>{h.fillStyle=i,h.fillRect(0,0,u,d),h.fillStyle=e,h.textAlign="center",h.textBaseline="middle",h.font="italic 900 "+d*.78+"px Arial",h.fillText(t,u/2,d*.54,u*.92)});return Gt(n,new we(a,l),new Jt({map:c,transparent:i==="transparent"}),r,s,o)}function Xt(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.material.transparent)continue;e.updateMatrix();let i=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();i.applyMatrix4(e.matrix),e.material.map||i.deleteAttribute("uv"),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(i),n.remove(e)}for(let[e,i]of t)Gt(n,Cp(i),e)}function _s(n,t){n.position.copy(t.p),n.quaternion.setFromRotationMatrix(new Pe().makeBasis(t.right,t.right.clone().cross(t.dir),t.dir.clone().negate()))}function Re(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var Pf=new Map;function Rr(n,t){let e=t.year?t.id:"formula",{width:i=2.06,length:r=5.3,base:s=3.33}=t,o=i+.8,a=r+1.1;if(!Pf.has(e)){let c=kt(192,384,(h,u,d)=>{h.translate(u/2,d/2),h.scale(u/o,d/a);function f(p,x,m,g,y){h.save(),h.translate(p,x),h.scale(m,g);let M=h.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,"rgba(0,0,0,"+y+")"),M.addColorStop(.53,"rgba(0,0,0,"+y*.84+")"),M.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=M,h.fillRect(-1,-1,2,2),h.restore()}f(0,0,i*.68,r*.6,.77);for(let p of[-1,1]){f(0,p*r*.27,i*(t.year?.61:.47),r*.31,.58);for(let x of[-1,1]){let m=p*(i/2-(t.year?.14:.21));f(m,x*s/2,.42,.51,.6),f(m,x*s/2,t.year?.19:.255,.19,.96)}}});Pf.set(e,new Jt({map:c,transparent:!0,depthWrite:!1}))}let l=Gt(n,new we(o,a),Pf.get(e),0,.023,0);l.name="Ground shadow",l.rotation.x=-Math.PI/2}function cy(n,t){let e={value:new Ze},i=new Map;return n.traverse(r=>{let s=r.material;if(!s?.isMeshPhysicalMaterial)return;let o=["Touring tire","Slick compound"].includes(s.name);if(!(!o&&s.name!==t.paint+" enamel"&&s.name!=="Black pearl"&&s.name!==t.paint)){if(!i.has(s)){let a=s.clone();a.customProgramCacheKey=()=>o?"tireWear":"paintWear",a.onBeforeCompile=l=>{l.uniforms.condition=e,l.vertexShader=`varying vec3 panelPos;
`+l.vertexShader.replace("#include <begin_vertex>",`
         #include <begin_vertex>
         panelPos=position;
       `),l.fragmentShader=`varying vec3 panelPos; uniform vec4 condition;
`+l.fragmentShader.replace("#include <color_fragment>",`
         #include <color_fragment>
         vec3 cell=floor(panelPos*vec3(105.,230.,49.));
         float noiseVal=fract(sin(dot(cell,vec3(17.73,5.33,13.11)))*4375.41);
         ${o?`
         diffuseColor.rgb+=vec3(.038*condition.w*noiseVal);
         `:`
         float dust=condition.x*(1.-smoothstep(.2,.84,panelPos.y))*noiseVal;
         float scrape=condition.y*smoothstep(.24,.65,condition.z*panelPos.x)
           *(1.-smoothstep(.05,.26,abs(panelPos.y-.45)))*step(.68,noiseVal);
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.13,.073),dust);
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.145,.134),min(1.,scrape*2.));
         `}
       `)},i.set(s,a)}r.material=i.get(s)}}),e.value}function Rp(n,t,e,i,r,s){let{root:o,wheels:a}=n,l=n.ride??={pitch:0,rotation:new On};r&&(l.finish??=cy(o,e),l.driver!==t&&(l.driver=t,l.dirt=0,l.pitch=0),l.dirt=Math.min(.85,l.dirt+i*t.v*(t.surface?.009:14e-6)),l.finish.set(l.dirt,t.damage||0,t.impactSide||1,t.wear||0));let c=t.s!=null&&Math.abs(Math.abs(t.x)-En(t.s))<1,h=t.v>1&&t.s!=null?Math.sin(t.s*2.5)*(c?.017:t.surface?.012:.002):0;l.pitch+=((t.braking&&t.v>1?-.012:0)-l.pitch)*(1-Math.exp(-i*9)),o.rotateX(l.pitch),o.position.y+=h;for(let d of a)d.userData.radius??=d.position.y,d.position.y=d.userData.radius-h-s*d.position.x+l.pitch*d.position.z;let u=l.shadow??=o.getObjectByName("Ground shadow")||!1;return u&&(u.position.y=.023-h,u.quaternion.setFromEuler(l.rotation.set(l.pitch,0,s,"ZXY")).invert(),u.rotateX(-Math.PI/2)),h}function Pp(n){let t=Re(912),e=kt(64,64,a=>{let l=a.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fff"),l.addColorStop(.52,"#ffffff7a"),l.addColorStop(1,"#ffffff00"),a.fillStyle=l,a.fillRect(0,0,64,64)}),i=Array.from({length:56},()=>{let a=new Si(new ci({map:e,transparent:!0,depthWrite:!1}));return a.visible=!1,n.add(a),{m:a,age:1,v:new U}}),r,s=0,o=0;return(a,l,c)=>{let h=a.player;if(h!==r){r=h,o=0;for(let p of i)p.age=1,p.m.visible=!1}if(!h||!Je.quality){for(let p of i)p.m.visible=!1;return}let u=!!h.surface,d=Je.weather&&!u,f=u||d?Math.min(1,h.v/24):Math.max(h.skid||0,h.burnout||0,h.crash||0);for(f>.12&&(o+=Math.min(.06,c)*f*47);o>=1;){o--;let p=i[s++%i.length];p.age=0,p.m.visible=!0,p.stone=h.surface==="Gravel"&&t()<.36,p.m.material.color.setHex(p.stone?7560778:u?11901042:d?10072002:13882584),p.m.position.set((s%2?1:-1)*a.spec.width*.4,.13,a.spec.base*.5),l.localToWorld(p.m.position),p.v.set(t()*3-1.5,p.stone?3+t()*2:1+t(),1+t()*2).applyQuaternion(l.quaternion)}for(let p of i)p.age>=1||(p.age=Math.min(1,p.age+c*1.3),p.stone&&(p.v.y-=c*10),p.m.position.addScaledVector(p.v,c),p.m.scale.setScalar(p.stone?.064:.32+2.4*p.age),p.m.material.opacity=(p.stone?1:.38)*(1-p.age),p.m.visible=p.age<1)}}function If(n){if(n.userData.canopy){n.castShadow=!0;return}!n.isMesh||n.material.transparent||n.material.isShaderMaterial||n.material.isMeshBasicMaterial||(n.receiveShadow=!0,n.castShadow=n.isInstancedMesh||n.userData.barrier||!n.material.vertexColors&&n.geometry.attributes.position.count<45e3)}function hy(n){let t=Re(922),e=[];for(let s=0;s<3500;s++){let o=t()*40-20,a=t()*20-10,l=t()*40-20;e.push(o,a,l,o+.042,a-.39,l+.012)}let i=new Se;i.setAttribute("position",new oe(e,3));let r=new ga(i,new ao({color:12440797,transparent:!0,opacity:.33,depthWrite:!1}));return r.visible=!1,n.add(r),r}function Ip(n,t,e){let{sun:i,fill:r,asphalt:s,trees:o,woodland:a}=t.userData;t.traverse(If);let l=hy(t),c=new U,h=new U(-100,85,-60).normalize(),u=e.material.uniforms,d="",f=0;return i.shadow.normalBias=.032,i.shadow.bias=-22e-5,(p,x,m)=>{let{weather:g,quality:y,season:M}=Je;f+=x;let _=y>=2&&!m&&!g;i.castShadow=n.shadowMap.enabled=_;let b=[y,g,M].join();if(b!==d){d=b;let T=y===3?3072:1536;i.shadow.mapSize.x!==T&&(i.shadow.dispose(),i.shadow.map=null,i.shadow.mapSize.set(T,T));let E=y===3?48:32;Object.assign(i.shadow.camera,{left:-E,right:E,bottom:-E,top:E,near:1,far:180}),i.shadow.camera.updateProjectionMatrix(),i.intensity=g?.48:2.72,r.intensity=g?2.03:1.5,u.rain.value=g,u.volume.value=y===3?1:0,t.fog.color.setHex(g?11254213:14280169),s.roughness=g?.21:.84,s.color.setHex(g?9673892:16777215),s.envMapIntensity=g?1.12:.16;for(let C=0;C<o.length;C++)o[C].color.setHex(M?[16750660,16763968,14837288,16777215][C]:16777215),o[C].userData.fall.value=M&&C!==3?1:0}t.fog.density=m?41e-5:g?.0048:.00195,u.clock.value=f,t.userData.cheer(f),a(p.position,x),p.getWorldDirection(c).multiplyScalar(12).add(p.position),i.target.position.copy(c),i.position.copy(c).addScaledVector(h,90),n.shadowMap.needsUpdate=!1,l.visible=!!g&&!m,l.position.copy(p.position),l.position.y-=f*19%5}}function Lp(n,t,e){let i=new no(128,{type:n.extensions.has("EXT_color_buffer_float")?Vi:jn}),r=new eo(.2,5800,i),s=new vo(n),o=new U,a,l=0,c=0,h="";return u=>{let d=e?"night":Je.weather+"-"+Je.season,f=!a||h!==d,p=performance.now(),x=Je.quality===3?33:86;(f||!e&&Je.quality>=2&&p-c>x&&(l||o.distanceToSquared(u.position)>225))&&(u.visible=!1,(f||!l)&&(o.copy(u.position),r.position.copy(o),r.position.y+=1.43,r.updateMatrixWorld()),f?(h=d,r.update(n,t),l=0):(n.setRenderTarget(i,l),n.render(t,r.children[l]),n.setRenderTarget(null),l=(l+1)%6),u.visible=!0,c=p,l||(a=s.fromCubemap(i.texture,a))),!u.userData.lit&&(e||(t.userData.asphalt.envMap=a.texture,t.userData.asphalt.needsUpdate=!0),u.traverse(m=>{m.material?.isMeshPhysicalMaterial&&(m.material.envMap=a.texture,m.material.envMapIntensity=.81,m.material.needsUpdate=!0)}),u.userData.lit=!0)}}var pn=5.85,Lf=[[0,13,pn],[310,17,pn],[440,16,13],[530,18,21],[625,25,31],[720,49,38],[800,30,27],[920,14,19],[1080,16,25],[1160,46,38],[1240,26,28],[1370,17,28],[1530,13,13],[1640,15,16],[1800,14,12],[2050,13,12],[2250,14,17],[2300,20,22],[2360,17,54],[2430,19,27],[2550,14,17],[2600,12,12],[2660,16,38],[2720,18,28],[2820,19,23],[2930,36,31],[3040,22,24],[3230,16,17],[3315,17,43],[3380,15,27],[3430,12,13],[3510,29,23],[3660,41,32],[3840,39,32],[3980,18,22],[4140,14,14],[4340,23,27],[4450,13,14],[4650,10,11],[4960,11,12],[5100,13,12],[5190,44,16],[5280,22,12],[5420,12,16],[5550,16,34],[5640,20,32],[5750,19,25],[5840,43,30],[5920,22,17],[6030,15,14],[6160,12,pn],[6300,12,pn],[ve,13,pn]];function mn(n,t){if(t>0&&Nf(Cn(n)))return pn;let e=dn(n),i=Lf.findIndex(a=>a[0]>e),r=t<0?1:2,s=Lf[i-1],o=Lf[i];return zn(s[r],o[r],(e-s[0])/(o[0]-s[0]))}var Cn=n=>dn(n+ve/2)-ve/2,Ee=n=>(n=ee(n,0,1),n*n*(3-2*n)),Uf=n=>3+11*Ee((n+545)/146)*Ee((531-n)/170),Nf=n=>n>=-398&&n<=348,vs=n=>n>=-541&&n<=520;function ur(n){let t=En(n);return zn(t,20.56,Ee((n+545)/146)*Ee((529-n)/180))}var Qn=5,le=521,Hi=-1300,Wi=-1800,en=new Float32Array(le*le),ys=new Float32Array(le*le).fill(9999),Df=new Float32Array(le*le),Fp=(n,t)=>Math.round((t-Wi)/Qn)*le+Math.round((n-Hi)/Qn),Dp=(n,t,e,i,r,s)=>Math.exp(-(((n-e)/r)**2+((t-i)/s)**2)),Up=!1;function uy(){if(Up)return;Up=!0;for(let e=0;e<ve;e+=4){let{p:i,right:r}=de(e),s=Fp(i.x,i.z);for(let o=-38;o<=38;o++)for(let a=-38;a<=38;a++){let l=s+o*le+a,c=Hi+l%le*Qn-i.x,h=Wi+(l/le|0)*Qn-i.z,u=c*c+h*h;if(u>=ys[l]**2)continue;let d=Math.sqrt(u),f=Math.sign(c*r.x+h*r.z);ys[l]=d,Df[l]=e;let p=mn(e,f)+6,x=Ee((d-p)/37)*3.2;e>2170&&e<2640&&f>0&&(x+=10*Ee((d-p)/47)),e>4340&&e<5290&&f>0&&(x+=15*Ee((d-p)/60)),e>3400&&e<4e3&&f<0&&(x+=6*Ee((d-p)/45)),Math.abs(Cn(e))<520&&f>0&&(x=0),e>2750&&e<3390&&f>0&&(x*=.25),en[l]=i.y+x}}let n=new Float32Array(le*le),t=en.slice();for(let e=0;e<le*le;e++){let i=Hi+e%le*Qn,r=Wi+(e/le|0)*Qn,o=24+(7*Math.sin(i*.021+r*.009)+5*Math.cos(i*.033-r*.018)+7*Math.sin(r*.035))+14*Dp(i,r,-420,-65,450,280)-20*Dp(i,r,350,-896,720,420);en[e]=zn(en[e],o,Ee((ys[e]-72)/115)),n[e]=en[e]}for(let e=0;e<56;e++){for(let i=le+1;i<le*(le-1)-1;i++){let r=Ee((ys[i]-9)/38);r&&(n[i]=zn(en[i],(en[i-1]+en[i+1]+en[i+le]+en[i-le])*.25,r))}en.set(n)}for(let e=0;e<le*le;e++){if(ys[e]<70){let r=Df[e],s=de(r),o=Hi+e%le*Qn-s.p.x,a=Wi+(e/le|0)*Qn-s.p.z,l=Math.sign(o*s.right.x+a*s.right.z),c=l>0&&vs(Cn(r))?Math.max(22,mn(r,l)):mn(r,l),h=Ee((ys[e]-c-3)/14);en[e]=zn(t[e]-.37,en[e]-.12,h)}let i=Math.min(e%le,le-e%le-1,e/le|0,le-1-(e/le|0));en[e]=zn(-23,en[e],Ee(i/34))}}function vn(n,t){let e=ee((n-Hi)/Qn,0,le-1.001),i=ee((t-Wi)/Qn,0,le-1.001),r=Math.floor(e),s=Math.floor(i),o=s*le+r,a=e-r,l=i-s;return a+l<=1?en[o]*(1-a-l)+en[o+1]*a+en[o+le]*l:en[o+le+1]*(a+l-1)+en[o+le]*(1-a)+en[o+1]*(1-l)}var Bp=[[[720,-950],[885,-720],[917,-386],[905,100],[858,216],[522,274],[0,283],[-820,278],[-960,162]],[[-980,180],[-954,-390],[-919,-651],[-900,-1240]],[[870,117],[630,113],[378,122],[300,54],[285,-117],[370,-150],[502,-178],[570,-271],[554,-438],[493,-511],[440,-524],[425,-646],[354,-695]],[[-880,-538],[-648,-590],[-423,-564],[-236,-516],[-212,-400],[-188,-268],[-121,-196],[0,-139],[285,-117]],[[-746,-278],[-584,-268],[-432,-211],[-386,-99],[-258,-92],[-60,-123],[160,-145],[283,-201],[318,-295],[372,-330],[418,-450]],[[-236,-516],[-192,-670],[-195,-779],[-193,-913],[-174,-1046],[-193,-1181]],[[-361,-902],[-308,-830],[-194,-854],[-44,-933],[26,-901],[92,-799]],[[-800,88],[-551,114],[-250,126],[-213,57],[-8,64],[124,75],[287,54]],[[-453,95],[-524,27],[-560,-160],[-581,-265]],[[-328,-27],[-329,-121],[-210,-132],[-210,-21]],[[476,-63],[639,-102],[775,-90],[873,29]]],Np=[[-300,-127,495,102],[-238,-176,235,55],[-57,-203,92,38],[161,-105,101,80],[471,-107,103,68],[511,-302,36,38],[13,-708,145,50]],wh=[[42,-846],[10,-875],[-24,-900],[-51,-918],[-62,-901],[-22,-851],[37,-793],[66,-757],[102,-739],[147,-737],[171,-755],[157,-775],[109,-775],[81,-788],[85,-810],[103,-827],[121,-807],[155,-794],[187,-789],[207,-811],[184,-834],[142,-863],[113,-878],[87,-870],[71,-885],[86,-907],[68,-923],[44,-917],[53,-882],[63,-858],[46,-839],[10,-820]];function fy(n,t){for(let e of Bp)for(let i=1;i<e.length;i++){let[r,s]=e[i-1],o=e[i][0]-r,a=e[i][1]-s,l=ee(((n-r)*o+(t-s)*a)/(o*o+a*a),0,1);if((r+l*o-n)**2+(s+l*a-t)**2<81)return!0}return!1}function Op(n){uy();let t=Re(1839),e=[];for(let l=-1430;l<400;l+=9)for(let c=-1070;c<1070;c+=9){let h=c+t()*8,u=l+t()*8,d=Fp(h,u),f=ys[d],p=Df[d],x=t();if(f<mn(p,1)&&f<mn(p,-1))continue;let m=de(p),g=(h-m.p.x)*m.right.x+(u-m.p.z)*m.right.z>0?1:-1;if(f<mn(p,g)+7||h>-490&&h<306&&u>-240&&u<72||h>260&&h<750&&u>-432&&u<145||h>-160&&h<290&&u<-541&&u>-962||h<-472&&u<-65&&u>-436&&h>-723&&t()>.08||Np.some(([b,T,E,C])=>h>b-8&&h<b+E+8&&u>T-8&&u<T+C+8))continue;let y=p>4370&&p<5360||p>3490&&p<4230&&g<0||p>1690&&p<2190&&g>0,M=Math.sin(h*.029+u*.018)+Math.sin(u*.047)+Math.cos(h*.056-u*.008),_=f<82&&(p<850||p>5550||p>1040&&p<1630||p>2190&&p<3530||p>3540&&p<4050&&g>0);x>(y&&f<146?.9:_?.035:M>.1?.77:.065)||fy(h,u)||f<62&&[702,1165,2358,2908,3314,5839].some(b=>Math.abs(b-p)<80)||p>5050&&p<5350&&f<mn(p,g)+22||e.push({x:h,z:u,h:10+t()*12,tint:.65+t()*.49})}let i=(le-1)*Qn,r=kt(3072,3072,(l,c)=>{l.scale(c/i,c/i),l.translate(-Hi,-Wi),l.fillStyle="#849846",l.fillRect(Hi,Wi,i,i);for(let u=0;u<36e3;u++)l.fillStyle=t()<.5?"#62713924":"#b5b96920",l.beginPath(),l.ellipse(Hi+t()*i,Wi+t()*i,5+t()*23,5+t()*18,0,0,6.29),l.fill();l.lineJoin="round",l.lineCap="round";function h(u,d,f){l.lineWidth=d,l.strokeStyle=f,l.beginPath(),u.forEach(([p,x])=>l.lineTo(p,x)),l.stroke()}for(let u of Bp)h(u,9,"#a7a28b"),h(u,6.5,"#797973");for(let[u,d,f,p]of Np){l.fillStyle="#818182",l.fillRect(u,d,f,p);for(let x=u+5;x<u+f;x+=6)l.fillStyle="#cccac1",l.fillRect(x,d+2,.55,11),l.fillRect(x,d+p-13,.55,11)}h([...wh,wh[0]],10,"#c7baa3"),h([...wh,wh[0]],7,"#545553");for(let{x:u,z:d,h:f}of e)l.fillStyle="#19241169",l.beginPath(),l.ellipse(u+4,d+3,f*.52,f*.37,.5,0,6.29),l.fill()});r.flipY=!1;let s=new we(i,i,le-1,le-1);s.rotateX(-Math.PI/2),s.translate(Hi+i/2,0,Wi+i/2);for(let l=0;l<le*le;l++)s.attributes.position.setY(l,en[l]),s.attributes.uv.setY(l,(l/le|0)/(le-1));s.computeVertexNormals();let o=new Tn({map:r});for(let l=0;l<le-1;l+=65)for(let c=0;c<le-1;c+=65){let h=new Se,u=[];for(let d of["position","normal","uv"])h.setAttribute(d,s.attributes[d]);for(let d=l;d<l+65;d++)for(let f=c;f<c+65;f++){let p=d*le+f;u.push(p,p+le,p+1,p+le,p+le+1,p+1)}h.setIndex(u),h.boundingSphere=new ai(new U(Hi+(c+32.5)*Qn,20,Wi+(l+32.5)*Qn),241),Gt(n,h,o)}let a=Gt(n,new we(16e3,16e3),new Jt({color:7439180}),0,-23,0);return a.rotation.x=-Math.PI/2,a.userData.ground=!0,e}var Pr=(n,t)=>[[645,810,-1],[1115,1243,-1],[2298,2416,1],[2614,2724,1],[2890,3e3,-1],[3260,3371,1],[3500,3912,-1],[5140,5260,-1],[5794,5930,-1]].some(([e,i,r])=>r===t&&n>=e&&n<i);function Ms(n){return(n.heading??0)+(n.slip??0)}function kp({player:n,inPit:t,spec:e,free:i},r,s){if(i){let{p:g,dir:y}=Mh(n,e),M=r?0:wp(n,y,s<1?9:7.5),_=g.clone().addScaledVector(y,-M);_.y=g.y+(r?1.15:Math.min(3.16,e.height+1.85));let b=g.addScaledVector(y,12);return b.y=_.y-(r?1.15-6*y.y:2.25+Math.max(0,6-M)*1.25),{pos:_,aim:b,fov:(r?69:55)+(s<1?12:0)}}let o=de(n.s,n.x),a=s<1.17,l=!!e?.year,c=t?0:Ms(n),h=o.dir.clone().multiplyScalar(Math.cos(c)).addScaledVector(o.right,Math.sin(c)),u=o.right.clone().multiplyScalar(Math.cos(c)).addScaledVector(o.dir,-Math.sin(c)),d;if(r){let g=o.right.clone().cross(o.dir),[y,M,_]=l?xs(e):[0,1.098,-.035];d=o.p.clone().addScaledVector(g,M).addScaledVector(h,-_).addScaledVector(u,y)}else{let g=(a?8.6:6.85)+(l?e.height-.76:0);d=t?de(n.s-g,n.x).p:o.p.clone().addScaledVector(h,-g),d.y+=l?e.height+1.65:2.52}let f=t?de(n.s+(r?13:7.8),n.x).p:(r?d:o.p).clone().addScaledVector(h,13);t&&f.addScaledVector(o.right,n.side*.058+(l&&r?xs(e)[0]:0));let p=(de(n.s+21).p.y-de(n.s-15).p.y)/36,x=(r?-.095:l?-.193:-.143)+p*Math.cos(c)*(r?.45:.32);f.y=d.y+Math.hypot(f.x-d.x,f.z-d.z)*x;let m=(r?69:51)+(a?10:0)+n.v*.052;return{pos:d,aim:f,fov:m}}function dy(n,t){let e=Cn(n);return Math.abs(t)<=En(n)||t>0&&vs(e)&&t<=ur(e)?"rubber":Pr(dn(n),Math.sign(t))?Math.abs(t)>=11?"gravel":"rubber":"grass"}function py(n,t){let{player:e,spec:i,free:r}=n,s=r?e.yaw:Ms(e),o=Math.sin(s),a=Math.cos(s),l=i.base/2,c=t*i.width*.41,h=c*a-l*o,u=l*a+c*o,d,f,p;if(r){let g=e.x+h,y=e.z+u;d=new U(g,Ef(g,y),y),f=new U(a,0,o),p=vh(g,y)>0||Wa.some(([M,_,b,T])=>Math.abs(g-M)<b/2&&Math.abs(y-_)<T/2)?"grass":"rubber"}else{let g=e.s-u,y=e.x+h,M=de(g,y);d=M.p,f=M.right.multiplyScalar(a).addScaledVector(M.dir,-o),p=dy(g,y)}d.y+=.026;let x=p!=="rubber",m=x?.78:e.crash?.92:e.skid;return f.multiplyScalar((i.year?.127:.195)*(x?1.22:1)),{point:d,right:f,kind:p,strength:m}}function zp(n){let e=new Se;function i(_,b){let T=new rn(new Float32Array(16384*b),b);return T.setUsage(Ku),e.setAttribute(_,T),T}let r=i("position",3),s=i("color",4),o=i("uv",2),a=[];for(let _=0;_<4096*4;_+=4)a.push(_,_+1,_+2,_+2,_+1,_+3);e.setIndex(a),e.setDrawRange(0,0);let l=kt(64,128,_=>{for(let b=0;b<64;b++)for(let T=0;T<128;T++){let E=Math.min(b,63-b),C=Math.abs(b-17)<2||Math.abs(b-46)<2;_.fillStyle="rgba(255,255,255,"+Math.min(1,E/6)*(C?.36:.64+Math.random()*.36)+")",_.fillRect(b,T,1,1)}});l.wrapT=fn;let c=new $e(e,new Jt({map:l,vertexColors:!0,transparent:!0,depthWrite:!1,side:De,forceSinglePass:!0}));c.frustumCulled=!1,n.add(c);let h={rubber:new Wt(1118223),grass:new Wt(4795927),gravel:new Wt(7886905)},u=0;function d(_,b,T){let E=u*4;for(let C=0;C<4;C++){let v=C<2?_:b,S=E+C,w=h[v.kind],L=v.point.clone().addScaledVector(v.right,C%2?1:-1);r.setXYZ(S,L.x,L.y,L.z),s.setXYZW(S,w.r,w.g,w.b,v.strength),o.setXY(S,C%2,C<2?0:T)}for(let C of[r,s,o])C.addUpdateRange(E*C.itemSize,4*C.itemSize),C.needsUpdate=!0;e.setDrawRange(0,Math.max(e.drawRange.count,(u+1)*6)),u=(u+1)%4096}let f=kt(64,64,_=>{let b=_.createRadialGradient(32,32,0,32,32,32);b.addColorStop(0,"white"),b.addColorStop(1,"#ffffff00"),_.fillStyle=b,_.fillRect(0,0,64,64)}),p=Array.from({length:64},()=>{let _=new Si(new ci({map:f,depthWrite:!1}));return n.add(_),_.visible=!1,_}),x=0;function m(_,b){let T=p[x++%p.length];T.position.copy(_.point),T.position.y+=.16,T.material.color.set(_.kind==="rubber"?15922687:_.kind==="grass"?11898974:14599324),T.visible=!0,T.userData={age:0,drift:Math.random()*2-1,lift:.6+Math.random(),power:ee(b/28,.2,1)}}let g,y=[],M=0;return(_,b)=>{if(g!==_){g=_,M=0,y=[],e.setDrawRange(0,0),u=0;for(let C of p)C.visible=!1}let{player:T}=_,E=T?.burnout&&_.time>=M;if(E&&(M=_.time+.04),!T||!T.burnout&&(_.inPit||T.v<.5))y=[];else for(let C of[-1,1]){let v=py(_,C),S=y[(C+1)/2];E&&m(v,28*T.burnout);let w=S?.point.distanceTo(v.point)??1/0;w<.32||(y[(C+1)/2]=v,!(w>12||!S.strength&&!v.strength)&&(d(S,v,w),v.kind!=="rubber"&&T.v>2&&m(v,T.v)))}for(let C of p)if(C.visible){let v=C.userData;v.age+=b,C.position.y+=b*v.lift,C.position.x+=b*v.drift,C.scale.setScalar(.52+v.power*(.52+3.1*v.age)),C.material.opacity=.42*v.power*Math.max(0,1-v.age)**2,C.visible=v.age<1}}}var Th=1381920,my=3158075,wo=16775921,Vp=9966901,Gp=15382880,Hp=[15049849,10838850,15777685,8472367,13009235],Wp=[3351068,1512730,12351804,2693404,7223075],Xp=[3708322,14983225,5667504,12276064,5862732,9794988],gy=new Ai(1,10,8),xy=new Jn(.225,.176,.47,12),_y=new Jn(.19,.185,.135,16),yy=new Jn(.116,.085,.19,12),nn=(n,t,e,i,r,s,o,a)=>{let l=Gt(n,gy,Pi(t),e,i,r);return l.scale.set(s,o,a),l};function vy(n,t,e){let i=t==="usher",r=t!=="guest",s=Hp[e%Hp.length],o=Wp[e%Wp.length],a=i?Th:r?wo:Xp[(e+Math.floor(e/6))%Xp.length],l=r?Th:e%2?2701133:4473680,c=!r&&e%2===0;nn(n,2167583,0,.005,0,.36,.009,.24);for(let h of[-1,1]){let u=h*.106,d=h*.045;Ot(n,l,[u,.88,0],[u,.48,d+.025],.088),Ot(n,l,[u,.49,d+.025],[u*1.2,.087,d],.076),nn(n,r?1184279:14866892,u*1.2,.061,d+.048,.082,.061,.146);let f=[h*.208,1.379,0],p=[h*.262,1.111,.048],x=c?[h*.133,1.19,.285]:t==="counter"?[h*.18,1.13,.286]:i?[h*.214,.87,.132]:[h*.269,.857,.054];Ot(n,a,f,p,.073),nn(n,a,...f,.08,.077,.086),nn(n,a,...p,.073,.074,.07),Ot(n,a,p,x,.061),i&&nn(n,wo,...x,.056,.041,.052),nn(n,s,x[0],x[1]-.048,x[2]+.016,.047,.079,.053)}if(nn(n,l,0,.89,0,.194,.14,.132),Gt(n,xy,Pi(a),0,1.172,0).scale.z=.69,nn(n,a,0,1.373,0,.241,.092,.151),Ot(n,s,[0,1.4,0],[0,1.58,0],.077),r){k(n,wo,0,1.249,.134,.225,.388,.042);for(let h=0;h<4;h++)nn(n,Th,0,1.105+h*.067,.16,.009,.009,.006);for(let h of[-1,1])k(n,wo,h*.063,1.414,.132,.115,.073,.055).rotation.z=h*.39,i&&(k(n,Th,h*.145,1.216,.124,.121,.46,.054).rotation.z=-h*.21,k(n,my,h*.092,1.257,.16,.055,.387,.02).rotation.z=-h*.4),nn(n,Vp,h*.047,1.388,.18,.049,.044,.027).rotation.z=h*.21;if(nn(n,6426666,0,1.388,.199,.023,.026,.021),k(n,Gp,.157,1.301,.161,.083,.035,.013),i){Gt(n,_y,Pi(Vp),0,1.014,.015).scale.z=.85;for(let h of[.982,1.017,1.052])k(n,7212841,0,h,.178,.249,.008,.01)}}nn(n,s,0,1.619,.011,.121,.156,.124),nn(n,o,0,1.719,-.01,.135,.099,.137),nn(n,o,0,1.647,-.067,.129,.134,.083),e%3===0&&nn(n,o,0,1.707,-.158,.088,.085,.099),e%3===1&&(nn(n,o,-.051,1.73,.071,.084,.052,.067).rotation.z=.32),e%3===2&&nn(n,o,0,1.56,-.093,.143,.192,.065);for(let h of[-1,1])nn(n,s,h*.118,1.61,0,.023,.038,.022),nn(n,2562081,h*.048,1.632,.124,.011,.014,.009),k(n,o,h*.049,1.661,.123,.042,.008,.007);if(nn(n,s,0,1.602,.133,.017,.025,.019),nn(n,8994363,0,1.563,.126,.029,.006,.005),c){Gt(n,yy,Pi(13313071),0,1.197,.294);for(let h=-2;h<=2;h++)k(n,wo,h*.037,1.197,.401-.009*h*h,.016,.174,.009);for(let h=0;h<12;h++)nn(n,h%2?Gp:wo,.072*Math.cos(h*2.4),1.3+.019*(h%3),.294+.063*Math.sin(h*2.4),.035,.033,.034)}}function qp(n){let t=new he;n.add(t);let e=new Map,i=0;function r(o,a,l,c,h=1){let u=new he;vy(u,o,i++),u.position.set(a,o==="counter"?.245:.132,l),u.rotation.y=c,u.scale.setScalar(h),u.updateMatrixWorld();for(let d of u.children)e.has(d.geometry)||e.set(d.geometry,[]),e.get(d.geometry).push(d)}for(let o of[-3.68,-1.22,1.22,3.68])r("counter",o,-21.51,-o*.046,1.02);for(let o of[-1,1])r("usher",o*8.86,-20.45,-o*.44,1.05),r("usher",o*6.2,-6.1,-o*.92),r("guest",o*10.3,-7.3,-o*1.92,.97),r("guest",o*9.3,-7.6,o*1.23,1.04),r("guest",o*5.3,-18.78,-o*2.81,o<0?1.04:.95),o<0?r("guest",-4.26,-18.95,-2.34,.94):r("guest",6.31,-18.17,-1.81,1.02),r("usher",o*15,-21.93,-o*.81),r("guest",o*20,-11.66,-o*2.18),r("guest",o*18.88,-12.03,o*1.59,1.04),r("guest",o*26,-21.98,-o*.6,.97),r("usher",o*34,-11.57,-o*1.95,1.03),r("guest",o*37,-21.9,o*.85);r("guest",-49,-11.52,-2.08),r("guest",-50,-12.01,1.2,.95),r("usher",-60,-22.47,.8);let s=new _n({roughness:.8});for(let[o,a]of e){let l=new kn(o,s,a.length);a.forEach((c,h)=>{l.setMatrixAt(h,c.matrixWorld),l.setColorAt(h,c.material.color)}),t.add(l)}}var Ir=2300197,Ff=10165042,Lr=15381088,To=new Jt({color:16769956});function Yp(n){let t=gs.map(e=>My(n,e));return e=>t.forEach((i,r)=>i(e.doors[r]))}function My(n,{x:t,z:e,nx:i,nz:r,panels:s}){let o=new he;o.position.set(t,0,e),o.rotation.y=Math.atan2(i,r),n.add(o);let a=new he,l=new he,c=Re(42);o.add(a,l);let h=new _n({color:2638928,transparent:!0,opacity:.76,roughness:.19});for(let x=0;x<s;x++){let m=(x-(s-1)/2)*1.32;k(a,h,m,1.88,0,1.29,3.5,.065);for(let g of[-1,1])k(a,15326672,m+g*.63,1.89,0,.06,3.6,.16),k(a,15326672,m,1.89+g*1.7,0,1.32,.21,.16);k(a,Lr,m,1.41,0,1.3,.076,.19)}Xt(a);let u=new Se;u.setAttribute("position",new oe([-.6,-.5,0,.6,-.35,0,.2,.7,0],3));let d=new kn(u,new Jt({side:De,color:13890815,transparent:!0,opacity:.78}),s*38);l.add(d);let f=Array.from({length:d.count},()=>({x:(c()-.5)*s*1.32,y:.3+c()*3.25,vx:(c()-.5)*s*1.32,vy:c()*4,vz:1+c()*8,spin:c()*18,size:.05+c()*.34})),p=new We;return({age:x,direction:m})=>{a.visible=x===null,l.visible=x!==null&&x<1.65,l.visible&&(f.forEach(({x:g,y,vx:M,vy:_,vz:b,spin:T,size:E},C)=>{p.position.set(g+x*M,y+_*x-6*x*x,m*x*b),p.rotation.set(x*T,C+x*7,x*13),p.scale.setScalar(p.position.y<.15?0:E),p.updateMatrix(),d.setMatrixAt(C,p.matrix)}),d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere())}}function by(n){k(n,Ir,0,2.72,-23.8,17,5.4,.35),k(n,Ff,0,.59,-20.61,16,.93,1.2),k(n,Ir,0,1.11,-20.6,16.2,.16,1.4);for(let i of[.3,.97])k(n,Lr,0,i,-19.99,16,.066,.06);for(let i=-7;i<=7;i++)k(n,Lr,i,.63,-19.98,.028,.64,.04);k(n,Ff,0,4.64,-21.65,17,1.18,4);for(let i of[4.09,5.18])k(n,To,0,i,-19.62,17,.07,.07);me(n,"C O N C E S S I O N S","#fff3d2","#97172c",0,4.62,-19.61,9.7,.91);for(let i of[-1,1]){for(let r=0;r<6;r++)$t(n,To,i*(5.35+r*.5),4.62,-19.59,.085,.085,.085);k(n,5707562,i*10.75,2.7,-23.94,4.5,5.22,.12);for(let r of[.39,3.52,4.95])k(n,Lr,i*10.75,r,-23.84,4.5,.09,.1);me(n,i<0?"\u2190  THEATERS  1 \u2013 8":"THEATERS  9 \u2013 14  \u2192","#ffda87","#351e28",i*12.3,2.74,-23.78,5.65,.78)}["POPCORN","CANDY","COMBOS","DRINKS","PIZZA"].forEach((i,r)=>{let s=(r-2)*3.12,o=kt(512,288,(a,l,c)=>{a.fillStyle=["#ad2733","#0a5c68","#b64718","#186483","#a32136"][r],a.fillRect(0,0,l,c),a.fillStyle="#fff1c6",a.font="900 64px Arial",a.fillText(i,26,76),a.font="bold 34px Arial",[["Classic","Caramel","Kettle"],["Chocolate","Gummies","Licorice"],["Matinee","Double feature","Family"],["Soda","Lemonade","Iced tea"],["Cheese","Pepperoni","Deluxe"]][r].forEach((u,d)=>{a.fillText(u,28,143+d*54),a.fillText("$"+([5,3,9,3,6][r]+d)+".00",382,143+d*54)})});Gt(n,new we(2.98,1.68),new Jt({map:o}),s,3.04,-22.6)});let e=Re(8);for(let i of[-1,1]){let r=i*6.65;k(n,Ff,r,2.87,-20.61,1.9,.37,1),me(n,"POPCORN","#ffe393","#aa1725",r,2.88,-20.09,1.72,.3);for(let s of[-1,1])k(n,Lr,r+s*.85,2.12,-20.17,.065,1.35,.065);k(n,16760130,r,1.47,-20.55,1.62,.58,.78);for(let s=0;s<65;s++)$t(n,s%3?16768118:16773301,r+e()*1.48-.74,1.74+e()*.25,-20.8+e()*.52,.11,.11,.11);for(let s of[2,4.5])k(n,Ir,s*i,1.31,-20.6,.18,.3,.22),k(n,Ir,s*i,1.55,-20.6,.67,.4,.12),k(n,2716548,s*i,1.55,-20.52,.57,.3,.05)}}function Zp(n,t){let e=kt(256,256,(s,o,a)=>{s.fillStyle="#361d32",s.fillRect(0,0,o,a);for(let l=0;l<4;l++)for(let c=0;c<4;c++)s.save(),s.translate(32+64*l,32+64*c),s.rotate(Math.PI/4),s.strokeStyle=(l+c)%2?"#793742":"#592b47",s.lineWidth=4,s.strokeRect(-20,-20,40,40),s.fillStyle="#c07e50",s.fillRect(-3,-3,6,6),s.restore()});e.wrapS=e.wrapT=fn;let i=new Jt({map:e});function r(s,o,a,l){let c=new we(a,l),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*a/3,h.getY(u)*l/3);Gt(n,c,i,s,.131,o).rotation.x=-Math.PI/2,k(n,Ir,s,5.38,o,a,.2,l)}r(-13.25,-17,118.5,14),r(0,-7.25,26,5.5),r(0,-2,5.28,5);for(let s=-70;s<=44;s+=4)for(let o of[-12,-17,-22])k(n,To,s,5.24,o,1.65,.09,.42);for(let s of[-1,-4,-7])k(n,To,0,3.65,s,3,.05,.15);for(let s of[-1,1]){let o=s<0?-72.5:46,a=Math.abs(o)-13,l=s*(13+a/2);for(let c of[-10,-24]){let h=c===-10?-1:1;k(n,5707562,l,2.7,c+h*.04,a,5.22,.08);for(let u of[.39,3.52,4.95])k(n,Lr,l,u,c+h*.11,a,.09,.09);k(n,To,l,4.81,c+h*.11,a,.045,.1)}k(n,Ir,o-s*.2,4.57,-17,.42,1.8,14);for(let c of[-10.2,-23.8])k(n,Ir,o-s*.2,1.85,c,.42,3.7,.4);me(n,"EXIT","#fff","#0a704c",o-s*.46,4.58,-17,3.3,1).rotation.y=-s*Math.PI/2;for(let c=0;c<(s<0?8:6);c++){let h=s*(18+Math.floor(c/2)*(s<0?15:11)),u=c%2?-1:1,d=u>0?-24:-10;k(n,Ir,h,1.79,d+u*.17,3.8,3.32,.18);for(let m of[-1,1])k(n,8790585,h+m*.83,1.68,d+u*.28,1.6,3.04,.09),k(n,Lr,h+m*.83,1.48,d+u*.37,1.43,.095,.12),k(n,To,h+m*2.35,2.34,d+u*.21,.17,1.4,.18);let f=(s<0?1:9)+c,p=h+s*3.65;k(n,Lr,p,1.91,d+u*.13,1.6,2.32,.16);let x=Gt(n,new we(1.46,2.19),new Jt({map:t[f-1]}),p,1.91,d+u*.23);x.rotation.y=u>0?0:Math.PI,me(n,"THEATER  "+f,"#ffe3a4","#251621",h,4.15,d+u*.24,4.3,.96).rotation.y=u>0?0:Math.PI}}by(n),qp(n)}var Sy=[["American History X","#ddd9ce","#fff"],["Fight Club","#250d24","#ffd7ec"],["The Matrix","#010e12","#aeffcd"],["Office Space","#fffaf0","#262222"],["A Night at the Roxbury","#180933","#64f9ff"],["Gladiator","#e8b361","#ffe8b0"],["There's Something About Mary","#fff6eb","#ab1536"],["Blade","#110e18","#ddd"],["Rush Hour","#f5251e","#ffe051"],["American Pie","#fff1cc","#492629"],["Eyes Wide Shut","#220d40","#ffda93"],["Mission: Impossible 2","#211619","#ffdeaf"],["American Psycho","#e6e5de","#1b2532"],["Snatch","#ffd321","#181716"]];function Jp(n){let[t,e,i]=Sy[n],r=Re(272+n),s=kt(400,600,o=>{o.scale(4/3,4/3);let a=(d,f,p,x,m,g=0)=>{o.fillStyle=d,o.beginPath(),o.roundRect(f,p,x,m,g),o.fill()},l=(d,f)=>{o.fillStyle=d,o.fill(new Path2D(f))},c=(d,f,p,x)=>{o.fillStyle=d,o.beginPath(),o.arc(f,p,x,0,Math.PI*2),o.fill()};function h(d,f,p,x=i,m="Arial",g=268){o.fillStyle=x,o.font="900 "+p+"px "+m,o.textAlign="center",o.fillText(d,150,f,g)}function u(d,f,p=195){o.save(),o.translate(150,p),o.rotate(d),o.translate(-150,-p),f(),o.restore()}switch(a(e,0,0,300,450),t){case"American History X":for(let d=0;d<12;d++)a("#66635e",0,20+d*24,300,1);l("#191919","M0 0H90L150 97 217 0H300L199 151 300 284H202L146 207 91 284H0L99 144Z"),a("#181818",0,284,300,166),h("AMERICAN",339,48),h("HISTORY",391,54,"#ece9df","Arial",196),u(-.12,()=>h("X",265,230,"#b4181d"));break;case"Fight Club":for(let d=0;d<120;d++){let f=r()*300,p=r()*450,x=r()*17;c("#ff8abe38",f,p,x),c(e,f+1,p+1,x*.87)}u(-.28,()=>{a("#9b245e",21,112,258,186,37),a("#fd61ad",21,94,258,182,37),a("#ff96cc",32,104,236,160,28),a("#ee509e",36,110,228,150,25),h("FIGHT",181,75,"#ffe1ee","Arial",202),h("CLUB",244,75,"#ffe1ee","Arial",202)});break;case"The Matrix":o.font="bold 14px monospace";for(let d=0;d<300;d+=13){let f=r()*260+36;for(let p=f;p>0;p-=14)o.fillStyle=p===f?"white":"rgba(35,253,134,"+r()+")",o.fillText(r()>.5?"1":"0",d,p)}h("T H E",313,24),h("MATRIX",384,74,i,"Georgia");break;case"Office Space":a("#222838",102,85,96,172,42);for(let d=0;d<43;d++){let f=81+r()*99,p=68+r()*190;u(r()*.4-.2,()=>{a("#241b1c33",f+2,p+4,43,43),a(d%2?"#ffdc27":"#ffed65",f,p,43,43),a("#a7752566",f+6,p+11,27,1)})}h("office",351,69,"#cb241c"),h("space",397,67);break;case"A Night at the Roxbury":for(let d=0;d<24;d++)u(d*Math.PI/12,()=>a("#c028912e",149,-90,13,285));c("#ff40b1",150,163,102);for(let d=-9;d<=9;d++)for(let f=-9;f<=9;f++)d*d+f*f<80&&a(["#70f5ff","#fbf7ff","#525dcf","#d42bad"][Math.floor(r()*4)],144+d*11,157+f*11,10,10);h("A NIGHT AT THE",319,29),h("ROXBURY",383,69,"#ff5cca");break;case"Gladiator":c("#fff0be",151,135,89),l("#995726","M0 160L300 82V450H0Z");for(let d=0;d<8;d++){let f=145-10*d;a("#492c1d",d*40,f+60,29,180,15),a("#492c1d",d*40,f+10,29,44,14)}l("#221d1a","M0 273L300 222V450H0Z"),h("GLADIATOR",359,48,i,"Georgia");break;case"There's Something About Mary":for(let d=0;d<12;d++)u(d*Math.PI/6,()=>a("#ffc527",132,29,36,108,18),160);c("#e94157",150,160,51),o.save(),o.translate(0,-35),l("#fff","M150 228C74 171 139 151 150 181C161 151 226 171 150 228"),o.restore(),h("there\u2019s something",304,29),h("about",333,30),h("Mary",399,83,"#eb324a","Georgia");break;case"Blade":c("#b21426",150,158,111);for(let d=0;d<4;d++)l(d%2?"#181520":"#fff3ec","M"+(d*60+80)+" 0l32 0 -127 316Z");h("B L A D E",377,65);break;case"Rush Hour":for(let d=0;d<17;d++)u(-.55,()=>a("#ffad28",-100,20+d*19,r()*420,5));o.save(),o.translate(0,-27),c("#191418",150,157,111),c("#ffdd42",150,157,99),l("#15151a","M141 73H159V151L223 180 216 196 141 165Z"),o.restore(),u(-.1,()=>{h("RUSH",324,78,"#15151a"),h("HOUR",392,83,"white")});break;case"American Pie":c("#774335",150,161,119),c("#eb9b37",150,155,117),c("#af3b22",150,155,99);for(let d of[-.72,.72])u(d,()=>{for(let f=-3;f<=3;f++){let p=Math.sqrt(1e4-(f*29)**2);a("#ffca6a",143+f*29,155-p,14,p*2,6)}},155);h("AMERICAN",331,46,"#234e89"),h("PIE",398,83,"#c62428");break;case"Eyes Wide Shut":for(let d=0;d<9;d++)c("#4f1d64",d*39,0,83);l("#e4ad54","M15 111Q105 98 150 150Q195 98 285 111Q274 223 186 204L150 244 114 204Q26 223 15 111");for(let d of[-1,1])u(d*.23,()=>a(e,150+d*69-38,151,76,33,17));h("EYES",294,51,i,"Georgia"),h("WIDE",345,51,i,"Georgia"),h("SHUT",395,51,i,"Georgia");break;case"Mission: Impossible 2":for(let d=0;d<165;d++)u(-.48,()=>a(d%2?"#ff4113":"#ff9d13",r()*330,r()*299,r()*164,r()*6));h("2",269,280,"#ff5411"),h("MISSION:",340,51),h("IMPOSSIBLE",387,47,"white");break;case"American Psycho":l("#202635","M0 36L150 283 300 36V450H0Z"),l("#ab1627","M117 54H183L162 94 182 239 150 286 118 239 138 94Z");for(let d=0;d<51;d++)c("#b01a29",r()*150,r()*172,r()**3*10);h("AMERICAN",333,47,"white","Georgia"),h("PSYCHO",384,55,"#ff393c","Georgia");break;case"Snatch":u(-.17,()=>{l(i,"M25 133L75 76H225L275 133 150 278Z"),l(e,"M53 126L78 95 103 126ZM119 126L150 94 181 126ZM197 126L222 95 247 126ZM54 142H101L131 233ZM117 142H183L150 249ZM199 142H246L169 233Z")}),h("snatch.",374,92)}for(let d=0;d<9500;d++)a(d%2?"#ffffff1a":"#00000015",r()*300,r()*450,1,1);for(let d=0;d<3;d++)for(let f=49;f<250;f+=4)a(i,f,417+d*5,r()*3,3)});return s.name=t,s}function $p(n){n.background=new Wt(1054764),n.fog=new Kr(1515833,.004);let t=new ns(10733311,7955590,.46),e=new rs(9812735,.34);e.position.set(50,70,-100),n.add(t,e);let i=Gt(n,new Ai(5200,48,24),new xn({side:an,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
     varying vec3 d;
     void main(){
       vec3 v=normalize(d);
       float h=max(v.y,0.);
       vec3 col=mix(vec3(.023,.026,.065),vec3(.001,.003,.016),smoothstep(0.,.48,h));
       col+=vec3(.055,.018,.007)*exp(-h*13.);
       float r=distance(v,normalize(vec3(.51,.31,-1.)));
       col+=vec3(.47,.66,1.)*(.19*exp(-r*25.)+.025*exp(-r*6.));
       col=mix(col,vec3(.87,.92,1.),1.-smoothstep(.017,.019,r));
       gl_FragColor=vec4(col,1.);
       #include <colorspace_fragment>
     }`})),r=Re(918),s=[];for(let l=0;l<1600;l++){let c=r()*2*Math.PI,h=.08+r()*.92,u=Math.sqrt(1-h*h);s.push(new U(u*Math.cos(c),h,u*Math.sin(c)).multiplyScalar(4800))}i.add(new xa(new Se().setFromPoints(s),new lo({color:12902143,size:1.25,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.52})));let o=new Wt(16772047),a=[-1,1].map(l=>{let c=new Ua(16774103,210,53,.47,.79,1.45);return n.add(c,c.target),{side:l,light:c}});return n.userData.updateLights=({player:l,spec:c})=>{let h=Math.sin(l.yaw),u=-Math.cos(l.yaw),d=Math.min(l.x+72.5,46-l.x,-l.z,l.z+24),f=Er.smoothstep(d,-2,5),p=1-Er.smoothstep(Math.hypot(l.x,l.z),1,18);t.intensity=Er.lerp(.46+p,2.3,f),t.color.setHex(10733311).lerp(o,f);for(let{side:x,light:m}of a){let g=x*c.width*.34,y=c.length*.5+.08;m.position.set(l.x+h*y-u*g,c.height*.43+f*.13,l.z+u*y+h*g),m.target.position.set(l.x+h*16-u*g*2,0,l.z+u*16+h*g*2),m.intensity=Er.lerp(210,12,Math.max(f,p*.89))}},i}function Kp(n){function t(i,r){i.save(),i.fillStyle="#000",i.fillRect(0,0,1024,1024),i.scale(3,3),i.translate(240,100),i.globalCompositeOperation="lighter";function s(o,a,l,c,h){i.save(),i.translate(o,a),i.scale(l,c);let u=i.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,h),u.addColorStop(1,"transparent"),i.fillStyle=u,i.fillRect(-1,-1,2,2),i.restore()}hr.forEach(({kind:o,x:a,z:l},c)=>{r?.[c]||(o==="lot"&&s(a,l,24,24,"#aabde3"),o==="globe"&&s(a,l,10,10,"#ffcc91"))});for(let o of[-1,1])s(o*24,0,17,11,"#ffc181");s(0,0,10,16,"#ffbd75");for(let o of[-72,46])s(o,-17,11,9,"#cd925a");i.restore()}let e=kt(1024,1024,i=>t(i));e.channel=1;for(let i of n.children){if(!i.isMesh||i.material.transparent||!i.material.isMeshStandardMaterial&&!i.material.isMeshLambertMaterial)continue;let r=i.geometry.attributes.position,s=new Float32Array(r.count*2);for(let o=0;o<r.count;o++)s[o*2]=(r.getX(o)+240)*3/1024,s[o*2+1]=1-(r.getZ(o)+100)*3/1024;i.geometry.setAttribute("uv1",new rn(s,2)),i.material=i.material.clone(),i.material.lightMap=e,i.material.lightMapIntensity=3.1}return i=>{t(e.image.getContext("2d"),i),e.needsUpdate=!0}}function jp(n){let t=kt(128,128,e=>{let i=e.createRadialGradient(64,64,0,64,64,64);for(let[r,s]of[[0,1],[.1,.61],[.26,.18],[.57,.05],[1,0]])i.addColorStop(r,"rgba(255,255,255,"+s+")");e.fillStyle=i,e.fillRect(0,0,128,128)});return(e,i,r,s,o)=>{let a=new Si(new ci({map:t,color:o,blending:ss,depthWrite:!1}));return a.position.set(e,i,r),a.scale.set(s,s,1),n.add(a),a}}function wy(){let n=Re(487),t=[];for(let e=0;e<ve;e+=1.8){let i=n()>.5?1:-1;if(Pr(e,i)||i>0&&vs(Cn(e)))continue;let r=En(e)+1.15,s=mn(e,i)-r-.5;if(s<.1)continue;let{p:o}=de(e,i*(r+n()*s));t.push(o)}return t}function Ty(){return kt(256,128,(n,t,e)=>{let i=Re(541);for(let r=0;r<235;r++){let s=t*i(),o=e*(.15+.8*i()),a=40*i()-20;n.fillStyle=["#77914c","#a6b65a","#506c31","#b0ac63"][r%4],n.beginPath(),n.moveTo(s-2,e),n.quadraticCurveTo(s,o+19,s+a,o),n.lineTo(s+2,e),n.fill(),r%31===0&&(n.fillStyle=r%2?"#f9e9bb":"#efbc33",n.beginPath(),n.arc(s+a,o,3,0,7),n.fill())}})}function Qp(n,t,e){let i=wy(),r={value:0},s=new We,o=new U(1/0,0,0),a=[];function l(m,g,y){let M=new kn(m,g,y);return M.userData.canopy=g.isMeshBasicMaterial,M.setColorAt(0,new Wt),M.frustumCulled=!1,M.count=0,n.add(M),a.push(M),(_,b,T,E,C,v,S,w)=>{M.count>=y||(s.position.set(_,b,T),s.scale.set(E,C,v),s.rotation.y=S,s.updateMatrix(),M.setMatrixAt(M.count,s.matrix),M.setColorAt(M.count++,w))}}function c(m,g,y=!1){let M=y?Jt:Tn,_=new M({map:m,side:De,alphaTest:.41});return _.customProgramCacheKey=()=>y?"canopy":"meadow",_.onBeforeCompile=b=>{b.uniforms.time=r,y&&(b.fragmentShader=b.fragmentShader.replace("#include <map_fragment>",`
         #include <map_fragment>
         if(vMapUv.y<.24)discard;
         #ifdef USE_COLOR
         diffuseColor.r+=max(0.,vColor.r-vColor.g)*diffuseColor.g*.83;
         #endif
       `)),b.vertexShader=`uniform float time;
`+b.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       transformed.x += .026 * uv.y * sin(time*1.6 + instanceMatrix[3].x + uv.x*2.);
     `)},l(new we(1,1,3,3),_,g)}let h=l(new Jn(.16,.29,1,7),new Tn,600),u=e.map(m=>c(m,1800,!0)),d=c(Ty(),4500),f=new Wt(5850677),p=new Wt(16777215),x="";return(m,g)=>{r.value+=g;let y=Je.quality+"-"+Je.season;if(o.distanceToSquared(m)<144&&y===x)return;o.copy(m),x=y;for(let _ of a)_.count=0;if(!Je.quality)return;let M=[0,65,103,143][Je.quality];for(let{x:_,z:b,h:T,tint:E}of t){if((_-m.x)**2+(b-m.z)**2>M**2)continue;let C=vn(_,b)-.55,v=Math.floor(T*13)%e.length,S=new Wt(Je.season?[15305538,16499506,12076072,6718295][v]:16777215).multiplyScalar(E);h(_,C+T*.22,b,T*.069,T*.46,T*.069,T,f);for(let w=0;w<3;w++){let L=T+w*Math.PI/3;u[v](_+Math.sin(L)*.058*T,C+T*.48,b+Math.cos(L)*.058*T,T*.76,T*.97,1,L,S)}v===0&&u[1](_+2,vn(_+2,b)+.49,b,5,2.8,1,T,p)}for(let _ of i)if(!(_.distanceToSquared(m)>M**2))for(let b=0;b<5;b++)d(_.x+.62*Math.sin(b*5),_.y+.045,_.z+.62*Math.cos(b*5),.96,.19+.083*Math.sin(_.z+b),1,_.z+b,p);for(let _ of a)_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0)}}var Ao=1.55,Ah=1.67,Eh=[];for(let n of[0,2,4,5,7,10,11,13]){let t=Ri[n],e=-Math.sign(de(t.s).k);for(let i=1;i<=(n===5?3:5);i++){let r=t.s-42-i*30.48;Eh.push({number:i,s:r,x:e*(En(r)+.75+Ao/2)})}}function tm({player:n,spec:t,time:e,brokenMarkers:i}){if(!n.v||Math.abs(n.x)<2)return;let r=dn(n.s),s=Ao/2,o=t.length/2,a=t.width/2;for(let l of Eh){let c=l.s-r,h=l.x-n.x;if(Math.abs(c)>o+a||Math.abs(h)>s+o+a||i.has(l))continue;let u=Ms(n),d=Math.cos(u),f=Math.sin(u);Math.abs(c)>o*Math.abs(d)+a*Math.abs(f)||Math.abs(h*d-c*f)>a+s*Math.abs(d)||Math.abs(c*d+h*f)>o+s*Math.abs(f)||i.set(l,{time:e,speed:n.v,side:n.side})}}function Ay(){let n=new we(Ao,Ah,3,4),{position:t,uv:e}=n.attributes,i=Re(836);for(let o=0;o<t.count;o++)o%4!==0&&o%4!==3&&t.setX(o,t.getX(o)+(i()-.5)*.29),o>=4&&o<16&&t.setY(o,t.getY(o)+(i()-.5)*.28),e.setXY(o,.5+t.getX(o)/Ao,.5+t.getY(o)/Ah);let r=[];for(let o=0;o<n.index.count;o+=3){let a=[],l=[];for(let u=0;u<3;u++){let d=n.index.getX(o+u);a.push(new U().fromBufferAttribute(t,d)),l.push(e.getX(d),e.getY(d))}let c=a[0].clone().add(a[1]).add(a[2]).divideScalar(3),h=new Se().setFromPoints(a.map(u=>u.sub(c)));h.setAttribute("uv",new oe(l,2)),r.push({geo:h,center:c.setY(c.y+1.46)})}let s=new gn(.12,.25,.12);for(let o=0;o<3;o++)r.push({geo:s,center:new U(0,.125+.25*o,-.1),post:!0});return r}function em(n){let t=Ay(),e=new Map,i=new U,r=Eh.map((s,o)=>{let a=n(s.s),{x:l,number:c}=s,h=k(a,7435897,l,.375,-.1,.12,.75,.12),u=e.get(c)?.clone();u?a.add(u):(u=me(a,String(c),"#111318","#fffdf1",l,1.46,0,Ao,Ah),u.material.side=De,e.set(c,u)),u.position.x=l;let d;return(f,p)=>{let x=f.brokenMarkers?.get(s);u.visible=h.visible=!x;let m=x?f.time-x.time:1/0;if(m>1.8){d&&(d.visible=!1);return}if(!d){d=new he,a.add(d),d.position.x=l;let M=Re(o+784);for(let _ of t){let b=new $e(_.geo,_.post?h.material:u.material);b.userData={part:_,dx:_.center.x*6+M()*9-4.5,up:2+M()*6,forward:.48+M()*.65,spin:new U(M()-.5,M()-.5,M()-.5).multiplyScalar(31)},d.add(b)}}d.visible=!0,d.worldToLocal(i.copy(p.position));let g=(1-Math.exp(-2*m))/2,y=Math.min(1,(1.8-m)*3);for(let M of d.children){let{part:_,dx:b,up:T,forward:E,spin:C}=M.userData,v=_.center,S=T*Math.min(1,.45+x.speed/50),w=Math.sqrt(S*S+19.62*v.y),L=m-(S+w)/9.81,P=L<0?v.y+S*m-4.905*m*m:L*(w*.34-4.905*L);M.position.set((b+x.side*.6)*g+v.x,Math.max(.05,P),v.z-(3+x.speed*E)*g),M.rotation.set(C.x*m,C.y*m,C.z*m),M.scale.setScalar(y*Er.smoothstep(M.position.distanceTo(i),.7,2.8))}}});return(s,o)=>{for(let a of r)a(s,o)}}var ti=-106,Ch=16.35,Xa=4.2,qa=70,Ey=qa*.44704,Eo=1.25,Rh=60,Cy=10;function im(n,t){let e=n.player;if(n.inPit||e.crash>0||t<-629||t>-480)return;let i=t>=-540&&e.x>ps(e.s)&&e.steer>.35;!n.pitRequested&&!i||(n.inPit=!0,n.pitRequested=!1,n.entryX=e.x,n.entryAt=t,n.pitShift=0,n.serviced=!1,n.service=n.delay=0,n.troubleWheel=-1,n.launchAt=null,e.burnout=0,e.reverse=!1)}function Ph(n){let t=n.service;return t-ee(t-2.6,0,n.delay)}function nm(n,t,e){let i=n.player;n.service||(n.random()<.15&&(n.troubleWheel=Math.floor(n.random()*4),n.delay=1+Math.round(n.random()*200)/100),i.s+=e),i.v=0,i.reverse=!1,n.service+=t,!(n.service+1e-9<Xa+n.delay)&&(n.lastStop=Xa+n.delay,n.service=0,n.serviced=!0,n.stops++,n.race&&n.lap===2&&(n.requiredStop=!0),i.wear=i.damage=0)}function rm(n){return Math.sqrt(Ey**2+Math.max(0,-398-n)*46)}function sm(n,t,e,i,r){let s=n.player,o=ti-t;if(t<348&&(s.v=Math.min(s.v,rm(t))),!n.serviced)if(n.service)nm(n,e,o);else{if(o<12)if(!r&&o<-Eo&&i.brake&&(s.reverse=!0),s.reverse)s.v=i.brake&&!i.gas?Math.min(3,r+e*4):Math.max(0,r-e*9),(!s.v||o>=6)&&(s.reverse=!1,s.v=0);else{let u=i.brake?-Cy:i.gas?4:-3;s.v=ee(r+u*e,0,Math.sqrt(20*Math.max(0,8+o)))}s.reverse||(s.v=Math.min(s.v,Math.sqrt(36+30*Math.max(0,o-10)))),!s.v&&Math.abs(o)<=Eo&&nm(n,e,o)}n.serviced&&(n.launchAt===null&&(i.gas&&!i.brake&&s.v>0?n.launchAt=n.time:s.v=0),n.launchAt!==null&&(i.brake&&(n.launchAt=-1/0),s.burnout=1-Ee((n.time-n.launchAt-.45)/.75),s.skid=s.burnout)),s.braking=!s.reverse&&i.brake||r>s.v||n.service>0;let a=Ee((t-n.entryAt)/(-420-n.entryAt)),l=Ee((t-ti+43)/39)*Ee((ti+42-t)/38);n.pitShift=ee(n.pitShift+s.steer*e*Math.min(4,s.v*.24),-3.4,2.6);let c=Uf(t)+n.pitShift*Ee((t+399)/46)*Ee((355-t)/46),h=s.x;s.x=zn(n.entryX,zn(c,Ch,l),a),s.side=(s.x-h)/e,s.steer*=1-l,t>=533&&(n.inPit=!1)}function om(n,t,e,i){let r=n.s-2*ve;if(r<-629||r>=533)return n.inPit=!1,!1;n.inPit||(n.entryX=n.x,n.inPit=!0,n.service=0);let s=ti-12*(t+1)-r,o=n.v;n.v=Math.min(n.v+i.power*e,i.top,rm(r)),n.service<Xa&&(n.v=Math.min(n.v,Math.sqrt(20*Math.max(0,s))),s<=n.v*e+.001&&(n.s+=s,n.v=0,n.service+=e)),n.braking=o>n.v||!n.v;let a=Uf(r)-3.3*Ee((r+410)/55)*Ee((365-r)/55);return n.x=zn(n.entryX,zn(a,Ch,Ee(1-Math.abs(s)/32)),Ee((r+629)/209)),n.s+=n.v*e,!0}var Ry=[[521,-34,86,13,6],[558,-370,32,23,8],[524,-331,20,12,5,3234627],[22,-81,34,21,7],[-45,-74,21,14,4,9258289],[-218,-165,32,49,7],[-278,-48,37,14,5],[367,-415,27,16,6,4812359],[722,-181,27,14,5],[714,-272,28,19,6],...Array.from({length:8},(n,t)=>[-99-t*11,48,8,11,4,8869698])];function am(n,t){let e=Re(12321),i=6383218,r=12105390,s=2703442,o=15790061,a=2303530,l=[16119016,3164795,13055521,15963928,3749697,4355444,15263713],c=()=>l[Math.floor(e()*l.length)],h=[],u=new Map,d=new We;function f(v,S,w,L,P,D,F,N=0){let G=Math.floor(v/190)+":"+Math.floor(w/190);u.has(G)||u.set(G,[]),d.position.set(v,S,w),d.rotation.y=N,d.scale.set(L,P,D),d.updateMatrix(),u.get(G).push([d.matrix.clone(),F])}function p(v,S,w,L,P,D,F){let{p:N,right:G}=de(v,S);f(N.x,N.y+w,N.z,L,P,D,F,Math.atan2(-G.z,G.x))}function x(v,S,w,L,P=27,D=!1){let F=t(v);for(let N of[-1,1]){let G=N*P*.5;k(F,r,G,3,0,2.2,7,8),k(F,r,G+N*3.6,2.68,0,6,7,7.4),k(F,6717753,G+N*8,2.4,0,11,6,10).rotation.z=-N*.4}k(F,i,0,6.66,0,P+7,2.55,8),k(F,o,0,8,0,P+7,.18,8.4);for(let N=-P*.45;N<P*.48;N+=2.4)k(F,i,N,5.22,0,.16,.45,7.94),k(F,a,N,5.01,0,.39,.07,7.94);for(let N of[-1,1]){me(F,S,L,w,0,6.67,N*4.03,P+6.98,2.58).rotation.y=N===1?0:Math.PI,k(F,i,0,8.9,3.6*N,P+7,.11,.1);for(let G=-P/2;G<P/2;G+=3)k(F,i,G,8.5,3.6*N,.1,.9,.1)}if(D){k(F,16300580,-1,10.74,0,16,3.52,2.65),me(F,"SARGENTO","#fff0a8","#291710",-1,10.7,1.36,10,2.5),k(F,15381287,8.6,10,0,3.12,3,2.65),k(F,s,9.14,10.64,0,2.11,1.16,2.72);for(let N of[-7.9,-6.6,5.6,6.8,9.52])Ot(F,a,[N,8.68,-1.3],[N,8.68,1.3],.65)}Xt(F)}x(1530,"WE\u2019RE REAL CHEESE PEOPLE","#251c13","#ffda52",30,!0),x(2594,"C O R V E T T E","#19202a","#ffffff",26),x(3432,"ROAD  AMERICA    /    CAROUSEL","#1d4634","#ffffff",27),x(4145,"M I S S I O N","#af2220","#fff3dc",30);let m=t(ve-292);for(let v of[-12,pn+.22,24])k(m,r,v,3,0,v===pn+.22?.42:1.8,7,6);k(m,i,6,6.82,0,39,2.47,6),k(m,o,6,8.12,0,40,.17,6.1);for(let v of[-1,1])me(m,"ROAD AMERICA","#191b20","#ffffff",-2.3,6.82,3.02*v,20,2.48).rotation.y=v===1?0:Math.PI,me(m,"RA   /   ELKHART LAKE","#fff","#151619",16,6.82,3.02*v,16.5,2.48).rotation.y=v===1?0:Math.PI;Xt(m);let g=t(-28);k(g,r,-23,5,0,13,11,59);for(let v=0;v<3;v++){k(g,s,-22,4.5+3.7*v,0,15,2.7,61),k(g,14802648,-22,6+3.7*v,0,16,.73,62);for(let S=-29;S<31;S+=4)k(g,i,-14.44,4.5+3.7*v,S,.25,2.7,.16)}for(let v=-28;v<=28;v+=4)k(g,i,-16.4,1.54,v,.24,3.08,.27),k(g,s,-16.48,1.69,v+1.9,.16,1.91,3.64),k(g,i,-14.34,14.89,v,.08,1.41,.08);for(let v of[14.77,15.54])k(g,i,-14.34,v,0,.08,.086,56);for(let v=-24;v<=24;v+=12)k(g,i,-23,14.59,v,4,.89,5.8);k(g,11777459,-22,14,0,17,.53,63),me(g,"ROAD AMERICA","#fafafa","#26262b",-22,9.2,31.14,14,2.4),Xt(g);let y=t(0);for(let v of[-1.5,1.5])k(y,a,-13,4,v,.56,8,.52),Ot(y,i,[-13,2.3,v],[-6.5,6.25,v],.2);k(y,o,-9.4,6.6,0,10,1.53,4),me(y,"ROAD AMERICA","#222","#eee",-9.4,6.6,2.02,10,1.53),k(y,i,-9.4,8.26,0,10,.08,4.1);for(let v=0;v<=6;v++)k(y,i,-14+v*1.54,7.8,1.99,.082,1,.092);Xt(y);for(let v=-202;v<=265;v+=12){let S=v===ti?16740352:c();if(v!==ti)for(let w=0;w<3;w++){let L=v-2+w*1.8,P=19.35+e()*.3;for(let D of[-1,1])p(L+D*.13,P,.43,.21,.78,.18,S),p(L+D*.13,P-.062,.09,.33,.18,.205,a),p(L+D*.31,P-.04,1.2,.19,.48,.14,S),p(L+D*.31,P-.16,.99,.26,.16,.14,a);p(L,P,1.13,.33,.69,.49,S),p(L,P,1.31,.346,.066,.505,o),p(L,P,1.656,.31,.35,.307,a),p(L,P-.155,1.666,.037,.108,.28,s)}if(v===ti){let w=t(v),L=me(w,"81   /   PIASTRI","#151515","#ff7800",19.14,3.02,0,7.6,.53);L.rotation.y=-Math.PI/2,n.userData.pitBoard=L.material.map;for(let P of[-1,1])k(w,16741888,16,.032,P*3.17,5.7,.025,.14)}p(v,19.42,.015,2.18,.015,8.47,4737358),p(v,23,1.38,4.2,2.82,9.7,a),p(v,22,2.98,5.6,.32,10.46,S),p(v,22.4,1.86,3.55,1.32,8.86,s),p(v,20.51,2.59,.08,.34,9.1,S),p(v+4,20.5,2.16,.1,4.42,.1,i),p(v+4,19.84,4.22,1.58,.61,.18,S);for(let w of[-1,1]){let L=t(v+4*w);for(let P=0;P<3;P++)Ot(L,a,[18.71,P*.295,0],[18.71,P*.295+.28,0],.37),Ot(L,i,[18.71,P*.295+.28,0],[18.71,P*.295+.29,0],.208);Xt(L)}}for(let v of[-397,346]){let S=t(v);k(S,16222481,pn+.22,.59,0,.74,1.18,2.5),k(S,i,20.8,1.9,0,.22,3.8,.22),me(S,v<0?"PIT IN    "+qa:"PIT OUT","#fff","#00653b",20.8,3.24,.2,4.4,1.38),Xt(S)}let M=t(-541);k(M,i,10.7,1,0,.16,2,.16),me(M,"PIT  \u2197","#fff","#167040",10.7,1.97,.15,3.75,1.42),Xt(M);for(let v=-175;v<220;v+=24)p(v,28,5.38,.16,11,.16,i),p(v,28,11,.94,.51,1.05,o);function _(v,S,w,L,P,D=i){let F=vn(v,S);f(v,F+P/2-1,S,w,P+2,L,r),f(v,F+P-.99,S,w+.12,1.2,L+.16,s),f(v,F+P,S,w+1,.58,L+1,D);for(let N=0;N<w-5;N+=9){let G=v-w/2+N+4;f(G,F+1.47,S+L*.5,5.8,3.2,.22,i);for(let O=1;O<7;O++)f(G,F+O*.43,S+L*.5+.12,5.8,.025,.05,a);f(G,F+3.23,S+L*.5+.16,6.1,.12,.61,D)}for(let N=-w/2;N<w/2;N+=3.5)f(v+N,F+P-.99,S+L*.5,.14,1.23,.3,i);f(v+w*.22,F+P+.61,S,2.6,.78,2.2,i)}for(let v of Ry)_(...v);function b(v,S,w){let L=vn(v,S);for(let P of[-2.4,2.4])for(let D of[-2.4,2.4])f(v+P,L+1.02,S+D,.09,3.35,.09,i);for(let P=0;P<5;P++)f(v,L+2.65+P*.23,S,5.45-P,.24,5.45-P,w);f(v,L+.46,S,1.6,.18,3,i)}for(let[v,S,w,L]of[[70,-1,34,8],[660,1,44,7],[1150,-1,65,6],[2354,1,83,3],[2440,1,49,7],[3320,1,61,6],[5770,-1,64,7]])for(let P=0;P<L;P++){let D=de(v+10*P,S*(w+e()*3)).p;b(D.x,D.z,e()>.42?o:c())}for(let[v,S,w]of[[2405,-1,7],[2410,1,31],[604,1,7],[220,-1,17]])for(let L=0;L<160;L++){let P=v+e()*95,{p:D}=de(P,S*(mn(P,S)+w+e()*15)),F=vn(D.x,D.z),N=c();for(let O of[-1,1])f(D.x+.123*O,F+.355,D.z,.17,.71,.24,4278617);f(D.x,F+1.054,D.z,.526,.742,.331,N);let G=L%4===0;f(D.x-.305,F+1.04,D.z,.105,.6,.157,N),G?h.push([D.x+.29,F+1.36,D.z,N]):f(D.x+.305,F+1.04,D.z,.105,.6,.157,N),f(D.x,F+1.55,D.z,.265,.29,.27,12883829),f(D.x,F+1.708,D.z,.29,.094,.32,N)}for(let[v,S,w]of[[-290,-34,78],[-176,-118,58],[-236,-167,26],[166,-71,19],[479,-73,20],[-291,72,44],[154,78,37]])for(let L=0;L<w;L++){if(e()<.33)continue;let P=v+3.57*L,D=S+e(),F=vn(P,D),N=c();f(P,F+.5,D,1.94,1.04,4.62,N),f(P,F+1.21,D,1.81,.53,2.64,s),f(P,F+1.52,D,1.8,.1,2.45,N);for(let G of[-1,1]){f(P+G*.64,F+.71,D+2.32,.43,.19,.08,11280919);for(let O of[-1,1])f(P+G*.91,F+.34,D+O*1.43,.19,.63,.67,a)}}function T(v,S,w=o){let L=vn(v,S);f(v,L+1.32,S,3.25,3,9,w),f(v,L+1.94,S,3.33,.86,8.79,s),f(v,L+2.98,S,2,.45,2.2,12172472),f(v+2.86,L+2.35,S,2.9,.18,6.35,c());for(let P of[-1,1]){f(v+4.17,L+1.12,S+P*3,.08,2.4,.08,i),f(v+P*1.65,L+1.13,S,.06,.23,8.82,i);for(let D of[-1,1])f(v+P*1.57,L+.42,S+D*2.85,.29,.91,.96,a)}}for(let v=-288;v<186;v+=10)for(let S of[-110,-87,-54])v>-66&&v<49||v<-249&&S===-54||e()<.22||T(v,S,e()<.6?o:c());for(let[v,S,w,L]of[[100,-1,40,13],[610,1,62,10],[1220,-1,56,9],[1420,-1,36,12],[1860,-1,31,13],[2970,1,63,8],[3330,1,78,7],[5870,-1,75,5]])for(let P=0;P<L;P++){let D=de(v+P*13,S*w).p;T(D.x,D.z)}function E(v,S,w,L,P=8,D=!1){for(let F=0;F<w;F++){let N=v+(F-(w-1)/2)*23,G=mn(N,S)+P,O=de(N,S*G),K=Math.atan2(-O.right.z,O.right.x),lt=vn(O.p.x,O.p.z);for(let et=0;et<L;et++){let mt=O.p.clone().addScaledVector(O.right,S*et*.91),Et=Math.max(lt+et*.54,vn(mt.x,mt.z)+et*.25)+.55;f(mt.x,Et-.12,mt.z,.94,.27,21.4,D?12036504:12830406,K);for(let Ht=-10;Ht<=10;Ht+=2.5)f(mt.x+Ht*O.dir.x,Et/2+lt/2-1,mt.z+Ht*O.dir.z,.2,Et-lt+2,.16,i,K);for(let Ht=-10;Ht<10;Ht+=.65)if(e()<.73){let Ct=mt.x+O.dir.x*Ht,V=mt.z+O.dir.z*Ht;f(Ct,Et+.34,V,.38,.69,.43,c(),K),f(Ct,Et+.794,V,.24,.24,.23,e()<.6?12552553:8805446,K)}}}}E(103,-1,5,7,5),E(229,-1,4,6,6),E(641,-1,2,8,9),E(726,1,2,5,7),E(1112,-1,2,6),E(2279,1,3,10,6),E(2360,1,3,11,9),E(2490,1,4,6,14,!0),E(2884,-1,2,6,7),E(3520,1,2,5,5),E(5127,1,2,7,7,!0),E(5250,1,2,7,6,!0);for(let[v,S]of[[675,-1],[1170,-1],[2352,1],[2488,1],[2930,1],[5184,-1]]){let w=de(v,S*(mn(v,S)+15)).p,L=new he;L.position.set(w.x,vn(w.x,w.z),w.z),n.add(L);let P=de(v-62).p;L.rotation.y=Math.atan2(P.x-w.x,P.z-w.z),k(L,i,0,3,0,.73,14,.73),k(L,a,0,9.9,0,10,6,.5),me(L,"RA","#fff","#263846",0,9.9,.26,9.5,5.52),Xt(L)}let C=new kn(new gn,new Tn,h.length);C.frustumCulled=!1,n.add(C),h.forEach((v,S)=>C.setColorAt(S,new Wt(v[3]))),n.userData.cheer=v=>{h.forEach(([S,w,L],P)=>{let D=.44*Math.sin(4*v+P*17)+.36;d.rotation.set(0,0,-D),d.position.set(S+.285*Math.sin(D),w+.285*Math.cos(D),L),d.scale.set(.112,.57,.14),d.updateMatrix(),C.setMatrixAt(P,d.matrix)}),C.instanceMatrix.needsUpdate=!0};for(let v of u.values()){let S=new kn(new gn,new Tn,v.length);v.forEach(([w,L],P)=>{S.setMatrixAt(P,w),S.setColorAt(P,new Wt(L))}),n.add(S)}}function Py(n){let t=Re(712);function e(r){let s=kt(1024,1024,(a,l,c)=>{let h=a.createImageData(l,c);for(let u=0;u<l*c;u++){let d=u%l/l,f=(u/l|0)/c,p=t()*36+t()*36-36;r?p+=Math.sin(d*12.566)*6+Math.sin(f*80+d*40)*4+Math.sin(f*31-d*23)*5:p+=11*Math.abs(2*d-1)+Math.sin(d*84)*1.5;let x=r?[103,132,64]:[103,102,101];h.data.set([...x.map(m=>m+p),255],u*4)}if(a.putImageData(h,0,0),!r)for(let u=0;u<2200;u++)a.fillStyle="rgba(10,11,13,"+t()*.12+")",a.fillRect(t()*l,t()*c,t()*2,t()*62)});if(s.wrapT=s.wrapS=fn,r)return new Tn({map:s,side:De});let o=new _n({map:s,side:De,roughness:.85,bumpMap:s,bumpScale:.0016});return n.userData.asphalt=o,o}let i=kt(128,128,(r,s,o)=>{r.strokeStyle="#46474b",r.lineWidth=1.2,r.beginPath();for(let a=-128;a<=256;a+=16)r.moveTo(a,0),r.lineTo(a+128,128),r.moveTo(a,0),r.lineTo(a-128,128);r.stroke(),r.fillStyle="#646569",r.fillRect(0,0,4,o),r.fillRect(0,0,s,3)});return i.wrapT=i.wrapS=fn,{grass:e(!0),road:e(!1),fence:new Jt({map:i,side:De,transparent:!0,opacity:.69,depthWrite:!1})}}function Iy(n){let t=Re(n);return kt(384,512,(e,i,r)=>{let s=["#20352a","#26452b","#325830","#416635","#547837","#708f3e","#819e45","#a7b951"];function o(l,c,h,u){e.fillStyle=u,e.beginPath(),e.arc(l,c,h,0,Math.PI*2),e.fill()}e.fillStyle="#473b2b",e.fillRect(184,180,16,332);let a=[];for(let l=0;l<250;l++){let c=t()*6.28,h=Math.sqrt(t()),u=n-409,d=201+Math.cos(c)*h*[129,149,169,172][u],f=[149,126,88,18+d*.28][u],p=192+Math.sin(c)*h*f+Math.sin(d*.053+n)*11;a.push({x:p,y:d}),e.strokeStyle="#332e24",e.lineWidth=4,e.beginPath(),e.moveTo(192,240+t()*155),e.lineTo(p,d),e.stroke()}a.sort((l,c)=>c.y-l.y);for(let{x:l,y:c}of a){let h=(1-c/400)*3+l/170+t()*2;for(let u=0;u<105;u++){let d=t()*6.28,f=t()*(n===412?22:35),p=Math.sin(d)*f,x=s[ee(Math.floor(h-p/17+t()*2-2.5),0,7)];o(l+Math.cos(d)*f,c+p,1.3+t()*5,x)}}})}function Bf(n,t,e=vn){let i=[[],[],[],[]],r=i.map((s,o)=>Iy(409+o));n.userData.trees=[];for(let{x:s,z:o,h:a,tint:l}of t){let c=new U(s,e(s,o)+a*.5-.55,o);i[Math.floor(a*13)%4].push({p:c,h:a,tint:l})}i.forEach((s,o)=>{let a=new Jt({map:r[o],alphaTest:.38,side:De});a.userData.fall={value:0},n.userData.trees.push(a),a.onBeforeCompile=c=>{c.uniforms.fall=a.userData.fall,c.fragmentShader=`uniform float fall;
`+c.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       diffuseColor.r += fall*diffuseColor.g*.64;
     `),c.vertexShader=c.vertexShader.replace("#include <project_vertex>",`
       vec3 center = instanceMatrix[3].xyz;
       vec3 side = vec3(viewMatrix[0].x, 0., viewMatrix[2].x);
       vec3 pos = center + side * position.x * instanceMatrix[0].x +
         mix(vec3(0.,1.,0.), vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y),
           smoothstep(.26,.86,viewMatrix[1].z)) * position.y * instanceMatrix[1].y;
       vec4 mvPosition = viewMatrix * vec4(pos,1.);
       gl_Position = projectionMatrix * mvPosition;
     `)};let l=new kn(new we,a,s.length);s.forEach(({p:c,h,tint:u},d)=>{l.setMatrixAt(d,new Pe().makeScale(h*.79,h,1).setPosition(c)),l.setColorAt(d,new Wt(u,u,u))}),n.add(l)}),e===vn&&(n.userData.woodland=Qp(n,t,r))}function Ly(n){let{road:t,grass:e,fence:i}=Py(n),r=y=>new Tn({color:y,side:De}),s=r(16775403),o=r(14166814),a=r(16761895),l=r(12303034),c=r(7501688),h=r(12821115),u=3240,d=ve/u,f=[ve-292,1530,2594,3432,4145],p=kt(512,512,(y,M,_)=>{let b=Re(773),T=y.createImageData(M,_);for(let E=0;E<M*_;E++){let C=65+b()*172;T.data.set([C,C,C,255],E*4)}y.putImageData(T,0,0);for(let E=0;E<2300;E++){let C=b()*M,v=b()*_,S=b()*2+.5;y.fillStyle="#382b22aa",y.beginPath(),y.arc(C,v,S,0,6.29),y.fill(),y.fillStyle="#fff4d6aa",y.beginPath(),y.arc(C-.5,v-.7,S*.84,0,6.29),y.fill()}});p.wrapS=p.wrapT=fn;let x=kt(1024,1024,(y,M,_)=>{let b=Re(414);y.fillStyle="white",y.fillRect(0,0,M,_);for(let T=0;T<28;T++){let E=b()*M,C=b()*_;T%6===0&&(y.fillStyle="#dbdbdb",y.fillRect(E,C,17+b()*37,61+b()*88)),y.beginPath(),y.moveTo(E,C);for(let v=0;v<24;v++)E+=b()*6-3,C+=b()*4,y.lineTo(E,C);y.strokeStyle="#777",y.lineWidth=.4+b()*.62,y.stroke()}});x.wrapS=x.wrapT=fn;let m=kt(512,512,(y,M,_)=>{let b=Re(662);y.fillStyle="white",y.fillRect(0,0,M,_);for(let T=0;T<80;T++){let E=b()*512,C=b()*512;for(let v=0;v<180;v++){let S=b()*6.28,w=b()*44,L=E+Math.cos(S)*w,P=C+Math.sin(S)*w;y.fillStyle="rgba(70,85,116,.26)",y.beginPath(),y.arc(L,P,2+b()*6,0,6.29),y.fill()}}});m.wrapS=m.wrapT=fn;for(let y of[t,e,s,o,a,l,c,h]){y.vertexColors=!0;let M=y===h?"gravel":y===t?"road":y===e?"grass":y===l||y===c?"wall":"paint";y.customProgramCacheKey=()=>M,y.onBeforeCompile=_=>{_.uniforms.dapple={value:m},_.uniforms.grain={value:p},_.uniforms.repairs={value:x},_.vertexShader=`varying vec3 groundPos;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPos=position;`),_.fragmentShader=`varying vec3 groundPos; uniform sampler2D dapple,grain,repairs;
`+_.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 d = texture2D(dapple,groundPos.xz*.014).rgb;
      float scale = smoothstep(.2,.8,sin(groundPos.x*.032)+cos(groundPos.z*.071));
      float fleck=texture2D(grain,groundPos.xz*.35+groundPos.y*.18).r;
      float stain=texture2D(dapple,groundPos.xz*.022).r;
      diffuseColor.rgb *= mix(vec3(1.),d,scale*.14);
      ${{gravel:"diffuseColor.rgb *= .48+1.32*fleck;",grass:"diffuseColor.rgb *= (.65+.81*fleck)*(.74+.26*stain);",wall:"diffuseColor.rgb *= .79+.45*fleck;",paint:"diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.066),.12*(1.-stain)+.52*(1.-smoothstep(.03,.11,fleck)));",road:"diffuseColor.rgb *= (.85+.38*fleck)*(.88+.12*stain)*texture2D(repairs,groundPos.xz*.033).r;"}[M]}`)}}let g=y=>f.some(M=>Math.abs(y-M-3)<3.8)?.52:1;for(let y=0;y<u;y+=81){let M=new Map;for(let _=y;_<y+81;_++){let S=function(V,rt,ct,Rt,It,jt=12,Ae=1,B=rt,X=Rt){M.has(V)||M.set(V,{p:[],tex:[],idx:[],rgb:[]});let{p:Z,tex:it,idx:z,rgb:pt}=M.get(V),ot=Z.length/3;for(let[nt,dt,bt]of[[T,rt,ct],[T,Rt,It],[E,B,ct],[E,X,It]]){let I=(nt===T?C:v)*(V===l&&_%3===0?.91:1);pt.push(I,I,I);let A=nt.p.x+nt.right.x*dt,H=nt.p.z+nt.right.z*dt;Z.push(A,nt.p.y+bt,H)}it.push(0,b/jt,Ae,b/jt,0,(b+d)/jt,Ae,(b+d)/jt),z.push(ot,ot+1,ot+2,ot+1,ot+3,ot+2)},b=_*d,T=de(b),E=de((_+1)*d),C=g(b),v=g(b+d),w=Cn(b),L=vs(w),P=Nf(w),D=_%4<2?o:a,F=En(b),N=En(b+d),G=ps(b),O=ps(b+d),K=V=>ee(V.k*145,-.69,.69),lt=K(T),et=K(E),mt=ee(Math.abs(de(b+46).k)*95,0,1),Et=[-1,...[-.27,-.17,-.12,-.055,.055,.12,.17,.27].map(V=>lt+V),1],Ht=[1,.96,.81,.68,.83,.83,.68,.81,.96,1],Ct=(V,rt)=>V===0||V===9?Et[V]:Et[V]+(rt?et-lt:0);for(let V=0;V<9;V++){S(t,F*Ct(V),0,F*Ct(V+1),0,12,1,N*Ct(V,!0),N*Ct(V+1,!0));let{tex:rt,rgb:ct}=M.get(t);for(let Rt=0;Rt<4;Rt++){let It=V+Rt%2;rt[rt.length-8+Rt*2]=(1+Ct(It,Rt>1))*.5;let jt=1-(1-Ht[It])*(.44+.56*mt);for(let Ae=0;Ae<3;Ae++)ct[ct.length-12+Rt*3+Ae]*=jt}}if(L){let V=ur(w),rt=ur(w+d);if(S(t,F-.02,.002,V,.002,12,1,N-.02,rt),S(s,V-.26,.025,V-.08,.025,12,1,rt-.26,rt-.08),w>-451&&w<-397){let ct=pn-.6+Math.min(3.5,(w+451)*.06);S(e,F,.018,ct,.018,12,1,N,ct+d*.06)}if(P&&(S(l,pn,0,pn,1.05),S(l,pn+.44,0,pn+.44,1.05),S(s,pn,1.05,pn+.44,1.05),S(s,9,.027,9.14,.027),S(s,16,.025,16.16,.025),w>-210&&w<275&&_%6===0)){let ct=M.get(s);S(s,16,.024,20.45,.024);for(let Rt=ct.p.length-6;Rt<ct.p.length;Rt++)ct.p[Rt]=ct.p[Rt-6]+(ct.p[Rt]-ct.p[Rt-6])*.073}}for(let V of[-1,1]){let rt=V*T.k>.004||de(b-64).k*V<-.007&&Math.abs(T.k)<.006;if(S(V>0&&L&&!P?a:s,(G-.09)*V,.022,(G+.09)*V,.022,12,1,(O-.09)*V,(O+.09)*V),rt&&!(L&&V>0)){let it=[[0,.013],[.12,.042],[.72,.091],[.9,.073],[.92,-.014]];for(let z=1;z<it.length;z++){let[pt,ot]=it[z-1],[nt,dt]=it[z];S(D,V*(F+pt),ot,V*(F+nt),dt,12,1,V*(N+pt),V*(N+nt))}}let ct=L&&V>0,Rt=mn(b,V),It=mn(b+d,V),jt=V*(ct?ur(w):F-.01),Ae=V*(ct?ur(w+d):N-.01),B=V*(ct?Math.max(Rt,ur(w)+.26):Rt),X=V*(ct?Math.max(It,ur(w+d)+.26):It),Z=!ct&&Pr(b,V);if(Z?(S(t,jt,-.009,V*11,-.01,12,1,Ae,V*11),S(h,V*11,-.01,B,0,12,1,V*11,X)):S(e,jt,-.01,B,0,14,Math.abs(B-jt)/12,Ae,X),S(e,B,0,B,-1.45,12,1,X,X),!(ct&&!P)&&(S(l,B,-1.06,B,1,12,1,X,X),S(s,B,1,B+V*.33,1,12,1,X,X+V*.33),S(l,B+V*.33,-.56,B+V*.33,1,12,1,X+V*.33,X+V*.33),S(c,B-V*.02,0,B-V*.02,.16,12,1,X-V*.02,X-V*.02),!ct&&(b>1730&&b<2390||b>3080&&b<3320&&V>0||b>5190&&b<5580||b<330&&V<0||Z))){S(i,B,1,B,3.7,2.7,1,X,X),S(c,B,3.68,B,3.75,3,1,X,X);for(let it of[.26,.55])S(c,B,it,B-V*.084,it+.079,3,1,X,X-V*.084),S(c,B-V*.084,it+.079,B,it+.184,3,1,X-V*.084,X)}}}for(let[_,{p:b,tex:T,idx:E,rgb:C}]of M){let v=new Se;v.setAttribute("position",new oe(b,3)),v.setAttribute("color",new oe(C,3)),v.setAttribute("uv",new oe(T,2)),v.setIndex(E),v.computeVertexNormals();let S=Gt(n,v,_);S.userData.barrier=_===l||_===c}}}function Dy(n){n.background=new Wt(14280428),n.fog=new Kr(14280169,.0026);let t=new ns(14478079,11114371,1.45);n.add(t),n.userData.fill=t;let e=new rs(16772306,2.09);return e.position.set(-100,85,-60),n.add(e,e.target),n.userData.sun=e,Gt(n,new Ai(5500,48,24),new xn({side:an,depthWrite:!1,uniforms:{rain:{value:0},clock:{value:0},volume:{value:0}},vertexShader:"varying vec3 d;void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform float rain,clock,volume;
   float hash(vec2 p){return fract(sin(dot(p,vec2(41.21,9.21)))*12341.1);}
   float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f); vec2 a=floor(p);
   return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),f.x),f.y);}
   void main(){
     vec3 v=normalize(d); float y=max(0.,v.y);
     vec3 c=mix(vec3(.79,.86,.91),vec3(.085,.32,.68),smoothstep(0.,.68,y));
     vec2 p=3.*v.xz/(y+.05)+vec2(clock*.003,0.);
     float n=noise(p)*.6+noise(2.1*p)*.24+noise(4.3*p)*.11+noise(9.*p)*.05;
     float billow=noise(17.*p)*.035+noise(32.*p)*.017;
     float cloud=smoothstep(.47,.69,n+billow)*smoothstep(.02,.22,y);
     c=mix(c,mix(vec3(.57,.64,.74),vec3(1.28,1.24,1.19),smoothstep(.43,.68,n+noise(p+.07)*.11)),cloud);
     // Sample through a shallow cloud layer and attenuate the sky behind it.
     if(volume>.5&&y>.05){
       float transmission=1.;
       vec3 light=vec3(0.);
       for(int i=0;i<8;i++){
         float t=(float(i)+.5)/8.;
         vec2 q=p*(.94+.13*t);
         float cell=.61*noise(q)+.26*noise(2.1*q)+.13*noise(4.3*q+t*.23);
         float density=smoothstep(.43,.66,cell+.052*noise(q*14.)-.42*(t-.5)*(t-.5));
         float absorbed=1.-exp(-density*.47);
         float lit=clamp(.31+t+.86*(cell-noise(q-.093)),0.,1.);
         light+=transmission*absorbed*mix(vec3(.53,.61,.74),vec3(1.44,1.35,1.19),lit);
         transmission*=1.-absorbed;
       }
       c=mix(c,c*transmission+light,smoothstep(.05,.21,y));
     }
     float sun=max(0.,dot(v,normalize(vec3(-1.,.85,-.6))));
     c+=vec3(1.,.84,.58)*(pow(sun,240.)*.94+smoothstep(.99984,.99996,sun)*5.);
     c+=vec3(1.,.8,.55)*pow(max(0.,dot(v,normalize(vec3(-1.,.85,-.6)))),22.)*.7;
     c=mix(c,vec3(.36,.42,.49)*(.52+.52*n+.24*(1.-y)),rain);
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}))}function lm(n){let t=Dy(n);Bf(n,Op(n)),Ly(n);function e(s){let o=new he;return _s(o,de(s)),n.add(o),o}am(n,e),n.userData.updateMarkers=em(e);for(let s=0;s<14;s++){let o=Ri[s],a=e(o.s-12);k(a,7040613,-Math.sign(de(o.s).k)*9.6,.62,-.1,.1,1.3,.1),me(a,"T"+o.n,"white","#006345",-Math.sign(de(o.s).k)*9.6,1.42,0,2.12,1.16)}let i=e(0),r=ps(0)/12;for(let s=0;s<3;s++)for(let o=0;o<24;o++)k(i,(s+o)%2?16777215:1579290,(o-11.5)*r,.019,r*s,r,.019,r);for(let s=1;s<=18;s++){let o=s%2?-ms:ms,a=e(-s*8);k(a,16777215,o,.023,-2.9,3,.02,.14);for(let l of[-1,1])k(a,16777215,o+1.44*l,.023,-2.24,.12,.02,1.23);Xt(a)}return Xt(i),t}var Uy={atlas:[.083,.054,.025,.024,.021,.012,.018],element:[.048,.032,.016,.012,.018,.005,.008],odyssey:[.164,.093,.056,.029,.012,.016,.035],passat:[.122,.091,.035,.031,.014,.017,.027],crown:[.042,.038,.012,.014,.009,.006,.011],tempo:[.116,.085,.031,.024,.012,.016,.021],prizm:[.144,.122,.042,.032,.012,.019,.025],camry:[.173,.127,.051,.035,.015,.021,.033]};function Ya(n){return n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)}function Co(n,...t){let[e,i,r,s,o,a,l]=Uy[n.id],{width:c,height:h,length:u,base:d,radius:f}=n,p=c/2;function x(C,v,S,w){let L=Math.abs(C)/p,P=Math.abs(S),D=Ya((L-.55)/.41),F=Ya((P-u/2+.82)/.83),N=Math.hypot(P-d/2,v-f)-f-.05,G=Ya((v/h-.54)/.45),O=o*Math.exp(-N*N/.024)-s*Ya((.48-v)/.3)-a*Math.exp(-(((v/h-.37)*9)**2))*(1-F)-l*G*P/(u*.5),K=(S<0?e:-i)*L*L*F,lt=r*F*(S<0?1:.54)*Ya((v-.36)/.36)*(.38+.62*L*L);return w.set(C+Math.sign(C)*D*O,v-lt,S+K)}let m=new U,g=m.clone(),y=m.clone(),M=m.clone(),_=m.clone(),b=m.clone(),T=new Pe,E=new pe;for(let C of t)C.updateMatrixWorld(!0),C.traverse(v=>{if(!v.isMesh)return;let S=v.matrixWorld,w=S.clone().invert(),L=new pe().getNormalMatrix(S),P=new pe().getNormalMatrix(w),D=v.geometry=v.geometry.clone(),{position:F,normal:N}=D.attributes;for(let G=0;G<F.count;G++){let{x:O,y:K,z:lt}=m.fromBufferAttribute(F,G).applyMatrix4(S);x(O,K,lt,g);let et=1e-4;x(O+et,K,lt,y).sub(g),x(O,K+et,lt,M).sub(g),x(O,K,lt+et,_).sub(g),E.getNormalMatrix(T.makeBasis(y,M,_)),b.fromBufferAttribute(N,G).applyMatrix3(L).applyMatrix3(E).applyMatrix3(P).normalize(),N.setXYZ(G,b.x,b.y,b.z),g.applyMatrix4(w),F.setXYZ(G,g.x,g.y,g.z)}D.boundingBox=D.boundingSphere=null})}var Za=new U;function ui(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Za.copy(t),Za[i]=0,Za.normalize();let c=.5*o/(o+a),h=1-Za.angleTo(n)/l;return Math.sign(Za[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ro=class n extends gn{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new U,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*s,u[g+1]=h.y*Math.sign(l.y)+c.y*s,u[g+2]=h.z*Math.sign(l.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[y+0]=ui(x,c,"z","y",s,i),f[y+1]=1-ui(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),f[y+0]=1-ui(x,c,"z","y",s,i),f[y+1]=1-ui(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),f[y+0]=1-ui(x,c,"x","z",s,t),f[y+1]=ui(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),f[y+0]=1-ui(x,c,"x","z",s,t),f[y+1]=1-ui(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),f[y+0]=1-ui(x,c,"x","y",s,t),f[y+1]=1-ui(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),f[y+0]=ui(x,c,"x","y",s,t),f[y+1]=1-ui(x,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var xe=(n,t,e)=>n+(t-n)*e,ne=(n,t)=>Array.from({length:n+1},(e,i)=>t(i/n)),Pt=[-1,1];function ue(n,t,e,i=0,r={}){let s=new La({color:t,roughness:e,metalness:i,side:De,...r});return s.name=n,s}var _t=ue("Brightwork",15002095,.17,.89),_e=ue("Satin aluminium",13883097,.3,.62),ft=ue("Black ABS",1184793,.48),gt=ue("Rubber",526603,.76),Dr=ue("Piano black",1053465,.18,.25,{clearcoat:1}),ze=ue("Reflector",13884390,.14,.64,{clearcoat:1}),fi=ue("Running lights",14741247,.21,.3,{emissive:12244731}),ei=ue("Red lens",8979220,.19,.27,{clearcoat:1,emissive:3538945}),bs=ue("Tinted safety glass",4546677,.085,.24,{transparent:!0,opacity:.44,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04});function Ii(n,t,e){let i=Re(301),r=kt(256,256,(s,o,a)=>{let l=s.createImageData(o,a);for(let c=0;c<o*a;c++){let h=208+i()*47;l.data.set([h,h,h,255],4*c)}s.putImageData(l,0,0)});return r.wrapS=r.wrapT=fn,ue(n,t,e,0,{map:r,bumpMap:r,bumpScale:19e-5})}var Ve=Ii("Anthracite leatherette",2631985,.61),di=Ii("Soft touch dash",3158326,.76);function re(n,t){let e=new he;return e.name=t,n.add(e),e}function tt(n,t,e,i,r,s,o,a,l){return Gt(n,new Ro(s,o,a,2,l),t,e,i,r)}function Kt(n,t,e){let i=new Se,r=e[0].length,s=[],o=[];for(let a=0;a<e.length;a++)for(let l=0;l<r;l++){let c=a*r+l;o.push(l/(r-1),a/(e.length-1)),a&&l&&s.push(c-r-1,c-r,c,c,c-1,c-r-1)}return i.setAttribute("position",new oe(e.flat(2),3)),i.setAttribute("uv",new oe(o,2)),i.setIndex(s),i.computeVertexNormals(),Gt(n,i,t)}function wt(n,t,e,i,r=e.length*2){let s=new wi(e.map(o=>new U(...o)));return Gt(n,new Ia(s,r,i,6),t)}function Te(n,t,e,i,r,s,o){return Gt(n,new or(s,o,8,56),t,e,i,r)}function Dt(n,t,e,i,r,s,o){let a=Gt(n,new Jn(s,s,o,48),t,e,i,r);return a.rotation.x=Math.PI/2,a}function pi(n,t,e,i,r,s,o){return Gt(n,new we(s,o),new Jt({map:t,transparent:!0}),e,i,r)}function fr(n,t,e,i,r,s=0){let o=re(n,"Volkswagen roundel");o.position.set(t,e,i),o.rotation.y=s,Dt(o,Dr,0,0,0,r,.13*r),Te(o,_t,0,0,.09*r,.93*r,.075*r);for(let a of Pt)for(let[l,c,h,u]of[[.45,.79,.045,.08],[.02,-.1,.34,-.8],[.34,-.8,.84,.27]]){let d=tt(o,_t,a*(l+h)*r/2,(c+u)*r/2,.119*r,.13*r,Math.hypot(h-l,u-c)*r,.088*r,.02*r);d.rotation.z=-a*Math.atan2(h-l,u-c)}return o}var Li=ue("Textured graphite",4540753,.62,.09),Ur=Ii("Burgundy vinyl",7610668,.62),Po=ue("Light gray vinyl",11249826,.64),Io=ue("Slate blue",3163738,.65),Lo=ue("Walnut",16777215,.32,.07,{clearcoat:.75,map:kt(512,128,n=>{let t=Re(66);n.fillStyle="#733d22",n.fillRect(0,0,512,128);for(let e=0;e<500;e++){let i=t()*148-10;n.beginPath(),n.moveTo(0,i),n.bezierCurveTo(143,i-9,328,i+17,512,i-2),n.strokeStyle=e%3?"#32160533":"#f4994d42",n.stroke()}})});function Di(n,t,e,i,r,s,o=!1){let a=o?Math.PI:0;if(t==="atlas")return fr(n,e,i,r,s,a);let l=re(n,"Emblem");if(l.position.set(e,i,r),l.rotation.y=a,l.scale.setScalar(s),t==="prizm"){let c=kt(320,132,h=>{h.fillStyle="#e2e5ed",h.font="italic bold 128px Arial",h.textAlign="center",h.fillText("Ge",107,111,182),h.strokeStyle=h.fillStyle,h.lineWidth=8,h.beginPath(),h.arc(246,71,45,0,Math.PI*2),h.stroke(),h.lineWidth=4,h.beginPath(),h.ellipse(246,71,20,45,0,0,Math.PI*2),h.stroke(),h.fillRect(203,68,86,6),h.fillRect(208,49,76,4),h.fillRect(208,90,76,4)});Gt(l,new we(2,.825),new Jt({map:c,transparent:!0}),0,0,.1)}else if(t==="camry"){$t(l,gt,0,0,0,1,.666,.093);for(let[c,h,u]of[[.944,.61,0],[.32,.56,-.018],[.804,.293,.238]])Te(l,_t,0,u,.097,1,.081).scale.set(c,h,1)}else if(t==="crown"||t==="tempo"){$t(l,_t,0,0,0,1,.441,.132),$t(l,468311,0,0,.049,.919,.373,.11);let c=kt(256,108,h=>{h.font="italic bold 83px Georgia",h.textAlign="center",h.fillStyle="white",h.fillText("Ford",128,83,203)});Gt(l,new we(1.66,.68),new Jt({map:c,transparent:!0}),0,0,.17)}else{tt(l,_t,0,0,0,2,1.645,.19,.09),tt(l,gt,0,0,.084,1.78,1.45,.094,.045);for(let c of Pt)wt(l,_t,[[c*.607,.736,.143],[c*.48,.54,.143],[c*.332,-.016,.143],[c*.443,-.695,.143]],.129);k(l,_t,0,0,.137,.713,.258,.229)}return l}var Ny=ue("Touring tire",1513242,.83),Ja=ue("Turned steel",8685195,.39,.69);function cm(n,t,e,i){let{id:r,radius:s,width:o}=i,a=r==="crown",l=r==="atlas",c=re(n,(t<0?"Left":"Right")+(e<0?" front":" rear")),h=r==="prizm",u=h||r==="tempo",d=r==="camry",f=l?.123:u?.091:d?.098:.106,p=o/2-f-.018,x=l?.241:h?.17:u?.178:a||d?.191:.203;c.position.set(t*p,s,e);let m=re(c,"Rim and tire");m.rotation.y=t*Math.PI/2;let g=[[x,-f],[s*.84,-f],[s*.973,-f*.86],[s,-f*.7]];for(let M of[-.5,-.18,.18,.5])g.push([s,M*f-.004],[s-.007,M*f-.002],[s-.007,M*f+.002],[s,M*f+.004]);g.push([s,f*.7],[s*.98,f*.863],[s*.921,f],[s*.81,f+.005],[x,f],[x,-f]),Gt(m,new Ti(g.map(([M,_])=>new Mt(M,_)),64),Ny).rotation.x=Math.PI/2;for(let M of[.76,.79,.879])Te(m,gt,0,0,f+.004,s*M,.0016);Dt(m,gt,0,0,0,x,.064),Dt(m,Ja,0,0,.041,x*.753,.014);for(let M of[.53,.64,.72])Te(m,ft,0,0,.049,x*M,.0011);Te(m,_e,0,0,f-.012,x-.01,.014),Te(m,_t,0,0,f+.001,x,.004);let y=a?30:h?16:u?12:d?8:l?5:r==="odyssey"?7:5;u&&(Dt(m,_e,0,0,f-.009,x-.014,.013),Te(m,_t,0,0,f,.089,.004)),Dt(m,a?_t:_e,0,0,f-.019,a?.106:.072,.029);for(let M=0;M<y;M++){let _=M*Math.PI*2/y,b=(T,E,C)=>[T*Math.sin(_)+E*Math.cos(_),T*Math.cos(_)-E*Math.sin(_),C];if(u){let[T,E]=b(.128,0,0);if($t(m,ft,T,E,f-.002,.019,.026,.006).rotation.z=-_,M%(y/4)===0){let[C,v]=b(.054,0,0);Dt(m,Ja,C,v,f,.009,.009)}}else if(a)for(let T of Pt)wt(m,_t,[b(.065,0,f),b(.129,T*.024,f-.021),b(.179,T*.039,f-.006)],.003,4);else{for(let C of l?Pt:[0])Kt(m,_e,[[.058,.021],[.102,.03],[x*.84,.023],[x-.009,.028]].map(([v,S])=>{let w=C*(v-.043)*.247,L=f+.014*Math.sin(Math.PI*v/x);return[b(v,w-S,L-.036),b(v,w-S,L-.005),b(v,w-S*.75,L),b(v,w+S*.75,L),b(v,w+S,L-.005),b(v,w+S,L-.036)]}));let[T,E]=b(.052,0,0);Dt(m,gt,T,E,f,.01,.006),Dt(m,Ja,T,E,f+.005,.006,.005)}}if(d)for(let M=0;M<5;M++){let _=M*2*Math.PI/5;Dt(m,Ja,.052*Math.sin(_),.052*Math.cos(_),f,.008,.011)}return a&&Te(m,_t,0,0,f+.002,.097,.008),Xt(m),Xt(Di(m,r,0,0,f+.007,a?.061:.032)),tt(n,Ja,t*(p+.056),s,e+.127,.035,.117,.055,.012),c}var Nr=ue("Amber reflector",16746260,.23,.17,{clearcoat:1});function Fy(n){let t=kt(1024,512,(e,i,r)=>{e.fillStyle="#fafaf6",e.fillRect(0,0,i,r),e.strokeStyle="#acafb2",e.lineWidth=5,e.beginPath(),e.roundRect(5,5,i-10,r-10,26),e.stroke(),e.textAlign="center",e.fillStyle="#be2229",e.font="bold 78px Arial",e.fillText("WISCONSIN",512,98,484),e.font="bold 48px Arial",e.fillText("America\u2019s Dairyland",512,475),e.fillStyle="#ca302a",e.fillRect(112,69,80,39),e.fillRect(81,52,23,56),e.fill(new Path2D("M104 70 L132 45 L166 45 L201 70 Z M81 52 Q92 28 104 52 Z")),e.fillStyle="white",e.fillRect(143,83,19,25),e.fillStyle="#f2b631",e.beginPath(),e.arc(868,69,30,0,2*Math.PI),e.fill(),e.strokeStyle="#183863",e.lineWidth=5,e.stroke(new Path2D("M794 55 Q807 51 817 63 Q822 49 838 47 M897 77 Q910 71 919 84 Q928 72 942 74")),e.fillStyle="#183863",e.fillRect(41,109,942,6),e.fillRect(41,120,942,3),e.font="bold 281px Arial",e.fillStyle="#101216",e.fillText(n,512,374,936);for(let s of[194,830])for(let o of[28,484])e.fillStyle="#55595e",e.beginPath(),e.arc(s,o,11,0,2*Math.PI),e.fill(),e.fillStyle="#c1c3c5",e.fillRect(s-7,o-2,14,4)});return t.name="Wisconsin "+n,t}function Of(n,t,e,i){tt(n,gt,0,e,i,.352,.185,.021,.01),tt(n,_t,0,e,i+.011,.326,.166,.011,.005);let r=t.plate?Fy(t.plate):kt(512,256,(s,o,a)=>{s.fillStyle="#f6f6ed",s.fillRect(0,0,o,a),s.textAlign="center",s.fillStyle="#a62d27",s.font="bold 38px Arial",s.fillText("WISCONSIN",256,49),s.fillStyle="#1e2736",s.font="bold 111px Arial",s.fillText("WI \u2022 "+t.year,256,174,472),s.font="bold 25px Arial",s.fillText("America\u2019s Dairyland",256,222)});Gt(n,new we(.315,.156),new Jt({map:r}),0,e,i+.018)}function hm(n,t,e,i,{edge:r,span:s,bow:o,belt:a,pillar:l,base:c}){let{id:h,length:u}=t,d=h==="atlas",f=h==="odyssey",p=h==="element",x=h==="crown",m=u/2-.065,g=s(r);for(let y of Pt){let M=y>0,_=y*r,b=a(_),T=P=>(m-r)*Math.sqrt(Math.max(0,1-Math.abs(P)**(x?9:f?3.6:5))),E=(P,D,F=0)=>{let N=.059*Math.max(0,Math.min(1,(D-b+.091)/.091))**2+.02*Math.max(0,1-(D-c)/.106);return[P*(g-N+F*.36),D,_+y*(T(P)+F)]},C=(P,D,F,N,G,O)=>Kt(n,P,ne(40,K=>{let lt=xe(D,F,K);return[E(lt,N,O),E(lt,G,O)]})),v=ne(60,P=>Math.sin((P-.5)*Math.PI)),S=(P,D)=>[P*(g-.059),b+o(P)-.019*D*D,_+y*D*T(P)];Kt(n,e,v.map(P=>[c,c+.09,c+.18,b-.129,b-.086,b-.035,b].map(D=>E(P,D)))),Kt(n,e,v.map(P=>ne(8,D=>S(P,D)))),Kt(n,e,v.map(P=>[S(P,1),E(P,b)])),C(gt,-.994,.994,c-.012,c+.051,.007);let w=x?.38:c+.134,L=x?_t:p?Li:e;Kt(n,L,v.map(P=>[[w-.109,.005],[w-.091,.037],[w-.075,.046],[w+.072,.046],[w+.104,.026],[w+.12,.001]].map(([D,F])=>E(P,D,F)))),(x||p)&&C(ft,-.999,.999,w-.031,w+.031,.051),d&&(C(ft,-.986,.986,c+.028,w+.068,.049),C(_e,-.691,.691,c+.035,c+.106,.054));for(let P of Pt){let D=ne(20,F=>xe(r,t.base/2+t.radius+.045,F));Kt(n,L,D.map((F,N)=>[[w-.109,.005],[w-.091,.037],[w-.075,.046],[w+.072,.046],[w+.104,.026],[w+.12,.001]].map(([G,O])=>{let K=Math.min(1,N/5);return[P*(s(F)+O*.36-.02*Math.max(0,1-(G-c)/.106)),G,y*(F+O*(1-K))]}))),(x||p)&&Kt(n,ft,D.map((F,N)=>[w-.031,w+.031].map(G=>[P*(s(F)+.019),G,y*(F+.051*Math.max(0,1-N/5))]))),d&&Kt(n,ft,D.map((F,N)=>[c+.028,w+.068].map(G=>[P*(s(F)+.019),G,y*(F+.049*Math.max(0,1-N/5))])))}if(M&&(d||f||p||x)){let P=x?.56:p?.88:f?.72:.68;for(let D of Pt)wt(n,gt,[E(D*P,b-.02,.006),E(D*P,b-.28,.006),E(D*(P-.04),w+.18,.006),E(D*(P-.12),w+.14,.006),E(0,w+.14,.006)],.004)}if(h==="prizm"){Oy(n,t,i,{face:E,strip:C,rear:M,d:b,l:m,y:w});continue}if(h==="camry"||h==="tempo"){By(n,t,e,i,{face:E,strip:C,rear:M,d:b,l:m,y:w,w:g});continue}if(M){let P=d?.986:f?.936:x?.748:.835;for(let F of Pt){if(p){let N=G=>{let[O,K,lt]=l(F,!0,G);return[O,K,lt+.027]};for(let[G,O,K]of[[-.14,.95,gt],[-.127,.275,i],[.28,.433,ze],[.44,.94,i]])wt(n,K,ne(12,lt=>{let[et,mt,Et]=N(xe(G,O,lt));return[et,mt,Et+(K===gt?0:.025)]}),K===gt?.083:.073)}else{let N=x?.431:f?.37:.333,G=(O,K,lt,et,mt,Et)=>Kt(n,O,ne(36,Ht=>{let Ct=xe(K,lt,Ht),V=f?.083*Ct:d?.021*Ct:0;return[et,mt].map(rt=>E(F*xe(N,1,Ct),P+V+rt*(f?.198+.062*Ct:d?.154+.057*Ct:.19),Et))}));if(G(x?_t:gt,0,1,-.57,.557,.015),G(ei,.014,.984,-.5,.5,.021),G(i,.026,.968,-.402,.421,.025),x){for(let O=1;O<=6;O++)G(_t,O/7-.009,O/7+.009,-.493,.497,.029);G(ze,.02,.137,-.412,.416,.031)}else{G(ze,.041,.565,f?.025:-.253,f?.383:-.086,.03),G(gt,.501,.511,-.51,.512,.034);for(let O of[0,1,2])G(ei,.592,.959,-.33+.23*O,-.271+.23*O,.031)}}x||C(ei,F*.689,F*.884,w+.084,w+.119,.046),d&&tt(n,_t,F*.706,w,m-.018,.233,.081,.138,.035),d&&tt(n,gt,F*.706,w,m+.039,.202,.063,.041,.02),F<0&&!d&&(Dt(n,_t,F*.597,c,m-.048,.042,.162),Dt(n,gt,F*.597,c,m+.035,.035,.005))}x||C(p?Li:_t,-.748,.748,P-.101,P-.063,.034),p&&C(gt,-.946,.946,.675,.689,.023),Di(n,h,0,P+.019,m+.031,d?.077:x?.052:.058),me(n,d?"A T L A S":f?"ODYSSEY":x?"LTD CROWN VICTORIA":"ELEMENT","#f2f2f2","transparent",-.485,P-.166,m+.034,x?.362:.219,.032),Of(n,t,P-.228,m+.048)}else{let P=d?.6:f?.418:x?.441:.498,D=d?.851:f?.651:x?.628:.724,F=d?.269:f?.151:x?.263:.203;if(C(gt,-P,P,D-F/2,D+F/2,.011),x){for(let N=-15;N<=15;N++)C(_t,N*.027-.005,N*.027+.005,D-.127,D+.127,.022);for(let N of Pt)C(_t,-P,P,D+N*.131-.01,D+N*.131+.01,.029),C(_t,N*P-.014,N*P+.014,D-.14,D+.14,.03);wt(n,_t,[[0,b,-m+.093],[0,b+.106,-m+.093]],.009),Te(n,_t,0,b+.107,-m+.093,.027,.004)}else{for(let G=-4;G<=4;G++)C(ft,-P,P,D+G*F/10-.005,D+G*F/10+.005,.017);let N=d?[-.116,-.009,.107]:f?[.054]:[-.088,.092];for(let G of N)C(p?Li:_t,-P,P,D+G-.017,D+G+.017,.027);C(gt,-.798,.798,w-.049,w+.071,.056);for(let G=-1;G<=1;G++)C(ft,-.593,.593,w+G*.033,w+G*.033+.008,.06);for(let G of Pt){C(p?Li:e,G*.538,G*.622,w-.053,w+.076,.061);let O=re(n,"Lower lamp");O.position.set(...E(G*.714,w+.013,.064)),O.rotation.y=Math.PI-G*.254,d?tt(O,ze,0,0,0,.141,.043,.018,.009):(Dt(O,ze,0,0,0,.042,.015),Te(O,_t,0,0,.009,.045,.006))}}Di(n,h,0,D,-m-.039,d?.103:x?.058:.074,!0);for(let N of Pt){let G=d?.981:f?.746:x?.739:.848,O=d?.769:f?.574:x?.548:.615,K=(et,mt,Et)=>E(N*xe(P,1,et),xe(O,G,mt)+(f?.067:d?.028:0)*et,Et),lt=(et,mt,Et,Ht,Ct,V)=>Kt(n,et,ne(36,rt=>[Ht,Ct].map(ct=>K(xe(mt,Et,rt),ct,V))));lt(gt,0,1,-.047,1.037,.014),lt(ze,.012,.995,0,1,.019),lt(ft,.043,.87,.106,.897,.022);for(let et of[.243,.638]){let mt=re(n,"Headlamp");if(mt.position.set(...K(et,.507,.029)),mt.rotation.y=Math.PI-N*(x?.049:et<.5?.084:.311),x||d){let Et=(1-P)*g*.359;if(tt(mt,_t,0,0,0,Et,.145,.028,.013),tt(mt,x?ze:ft,0,0,.013,Et-.017,.127,.014,.007),x)for(let Ht=-6;Ht<=6;Ht++)k(mt,Ht%2?_e:ze,Ht*Et/15,0,.022,.005,.114,.004);else{Dt(mt,ze,0,0,.024,.052,.016),Dt(mt,ft,0,0,.032,.038,.008),Dt(mt,fi,0,0,.039,.022,.007);for(let Ht of Pt)k(mt,fi,Ht*(Et-.026)/2,-.017,.036,.008,.096,.006);k(mt,fi,0,-.063,.036,Et-.018,.008,.006)}}else{let Et=p?.082:.067;Dt(mt,ze,0,0,0,Et,.018),Te(mt,_t,0,0,.013,Et,.006),Dt(mt,_e,0,0,.013,Et*.69,.009),Dt(mt,fi,0,0,.021,Et*.43,.008)}}lt(Nr,.858,.996,.073,.897,.032),lt(d?fi:_t,.016,.87,.021,.095,.033),p&&lt(Nr,.034,.86,.793,.944,.034)}}}}function By(n,t,e,i,{face:r,strip:s,rear:o,d:a,l,y:c,w:h}){let u=t.id==="tempo",d=(m,g,y,M,_,b,T)=>{Kt(n,g,ne(32,E=>{let C=xe(y,M,E),v=(u?.019:o?.026:.065)*C*C;return[r(m*C,_+v,T),r(m*C,b+v,T)]}))};if(u&&s(ft,-.993,.993,.389,.433,.021),!o){let m=u?.434:.393,g=a-.098,y=u?.037:.061;s(gt,-m,m,g-y,g+y,.019);for(let M=-1;M<=1;M++)s(u?ft:_e,-m,m,g+M*y*.56-.004,g+M*y*.56+.004,.023);if(!u)for(let M of Pt)s(_t,-m,m,g+M*y-.005,g+M*y+.005,.021);Di(n,t.id,0,g,-l-.033,u?.061:.067,!0),s(gt,-.65,.65,c-.044,c+.061,.052);for(let M of[-.023,.004,.031])s(ft,-.641,.641,c+M,c+M+.008,.058);for(let M of Pt){let _=g-(u?.079:.093),b=g+.06;d(M,gt,m,1,_-.008,b+.006,.013),d(M,ze,m+.007,.996,_,b,.019);for(let T of[m+.113,m+.329]){let E=re(n,"Halogen reflector");E.position.set(...r(T*M,g+(u?.008:.063)*T*T-.016,.023)),E.rotation.y=Math.PI-M*(T<.65?.086:u?.239:.403);let C=h*.194;tt(E,_e,0,0,0,C,.109,.024,.011),Dt(E,ze,0,0,.013,.049,.009),Dt(E,fi,0,0,.019,.022,.006);for(let v=-5;v<=5;v++)k(E,ze,v*C/12,0,.023,.003,.092,.003)}d(M,Nr,u?.855:.921,.995,_+.007,b-.009,.027),u?(d(M,fi,m,.854,_,_+.02,.031),s(Nr,M*.69,M*.896,c-.013,c+.031,.057)):(d(M,_t,m,.921,b-.011,b,.028),s(ft,M*.68,M*.816,c-.035,c+.052,.055),s(ze,M*.701,M*.797,c-.018,c+.034,.06))}return}let f=a-(u?.13:.144),p=u?.413:.391;s(u?ft:ei,-p,p,f-.073,f+.061,.013),s(ei,-p,p,f-.017,f+.046,.017),u||s(_t,-.477,.477,f-.089,f-.08,.019);for(let m of Pt){d(m,gt,p,1,f-.094,f+.084,.014),d(m,ei,p+.004,.996,f-.085,f+.078,.019),d(m,i,p+.026,.971,f-.072,f+.05,.025),d(m,u?Nr:ze,u?.803:p+.029,u?.989:.644,f-.067,f-.012,.029),u&&d(m,ze,p+.011,.527,f-.061,f+.025,.03);for(let g of[-.048,-.024,0,.024,.048])d(m,ei,u?.537:.642,.986,f+g,f+g+.004,.032);d(m,gt,.627,.635,f-.088,f+.082,.034),wt(n,gt,[r(m*.63,a-.038,.007),r(m*.632,f-.081,.008),r(m*.567,f-.13,.007),r(m*.533,f-.296,.008),r(m*.401,f-.31,.008),r(0,f-.314,.008)],.003)}let x=u?.252:0;Di(n,t.id,x,f+.002,l+.034,u?.066:.064),me(n,u?"TEMPO GL":"CAMRY","#f5f5f5","transparent",-.487,f-.147,l+.031,.167,.031),Of(n,t,f-.205,l+.047),Dt(n,_t,-.478,.158,l-.031,.038,.109),Dt(n,gt,-.478,.158,l+.026,.031,.007)}function Oy(n,t,e,{face:i,strip:r,rear:s,d:o,l:a,y:l}){if(r(ft,-.998,.998,.379,.41,.033),!s){let h=o-.087;r(gt,-.361,.361,h-.047,h+.049,.015);for(let u of[-.026,0,.026])r(ft,-.36,.36,h+u,h+u+.008,.022);Di(n,t.id,0,h,-a-.029,.062,!0),r(gt,-.577,.577,l-.05,l+.046,.051);for(let u of[-.031,-.004,.023])r(ft,-.574,.574,l+u,l+u+.008,.057);for(let u of Pt){let d=(f,p,x,m,g,y)=>r(f,u*p,u*x,h+m,h+g,y);d(ft,.361,.997,-.078,.064,.014),d(ze,.372,.865,-.067,.055,.02),d(Nr,.87,.992,-.064,.053,.021);for(let f of[.48,.719]){let p=re(n,"Halogen reflector");p.position.set(...i(u*f,h-.006,.024)),p.rotation.y=Math.PI-u*(f<.6?.037:.19),Dt(p,_t,0,0,0,.052,.011),Dt(p,fi,0,0,.008,.026,.005)}for(let f=0;f<24;f++)d(ze,.38+f*.02,.384+f*.02,-.061,.05,.038);r(gt,u*.655,u*.916,l-.036,l+.038,.052),r(Nr,u*.667,u*.907,l-.026,l+.029,.057)}return}let c=o-.128;r(ft,-.994,.994,c-.087,c+.077,.012);for(let h of Pt){r(e,h*.409,h*.987,c-.078,c+.068,.02),r(Nr,h*.69,h*.986,c+.005,c+.067,.025),r(ze,h*.416,h*.565,c-.073,c-.018,.026);for(let u=-3;u<=3;u++)r(gt,h*.406,h*.989,c+u*.02,c+u*.02+.002,.029);wt(n,gt,[i(h*.664,o-.014,.007),i(h*.664,c-.091,.031),i(h*.567,c-.287,.009),i(0,c-.29,.009)],.003)}Di(n,t.id,-.236,c,a+.023,.064),me(n,"P R I Z M","#ededee","transparent",.17,c,a+.024,.204,.035),Of(n,t,c-.19,a+.016),Dt(n,_t,-.47,.153,a-.027,.032,.093),Dt(n,gt,-.47,.153,a+.021,.027,.005)}var ky=new Jt({color:16449535}),zy=new Jt({color:16724e3}),kf=n=>Math.PI*(.737+1.526*n);function Vy(n){return kt(768,768,(t,e,i)=>{t.translate(e/2,i/2);let r=t.createRadialGradient(0,0,10,0,0,380);r.addColorStop(0,"#2d3137"),r.addColorStop(.7,"#171b21"),r.addColorStop(1,"#030609"),t.fillStyle=r,t.fillRect(-384,-384,e,i),t.textAlign="center",t.textBaseline="middle";for(let s=0;s<=40;s++){let o=kf(s/40),a=s%5===0;t.fillStyle=n&&s>=32?"#ff3724":"#fcfcff",t.save(),t.rotate(o),t.fillRect(a?300:332,-5,a?56:23,a?13:7),t.restore(),a&&(t.font="bold 60px Arial",t.fillText(s/5*(n?1:20),244*Math.cos(o),244*Math.sin(o)))}t.fillStyle="#e1e4ea",t.font="bold 31px Arial",t.fillText(n?"1/min x1000":"mph",0,-113),t.translate(0,209),t.fillStyle="#111418",t.beginPath(),t.arc(0,0,132,0,Math.PI*2),t.fill(),t.lineWidth=5,t.strokeStyle="#777f89",t.stroke();for(let s=0;s<=8;s++)t.save(),t.rotate(Math.PI*(1+s/8)),t.fillStyle=s===0&&!n?"#f32212":"#eee",t.fillRect(88,-3,25,6),t.restore();t.font="bold 27px Arial",t.fillText(n?"\xB0F":"FUEL",0,55),t.rotate(n?-1.57:-.72),t.fillStyle="#ff2812",t.fillRect(-9,-5,111,10)})}function Ih(n,t="PASSAT"){let e=re(n,"Instruments");e.position.set(0,-.271,-.755),tt(e,ft,0,0,-.023,.409,.204,.041,.02);let i=Pt.map(o=>{let a=o*.112;Dt(e,gt,a,0,0,.081,.021),Te(e,_t,a,0,.014,.077,.003),Gt(e,new ki(.074,64),new Jt({map:Vy(o<0)}),a,0,.013);let l=re(e,"Needle");l.position.set(a,0,.016);let c=k(l,zy,.029,0,0,.078,.003,.002);return c.name=o<0?"Tachometer":"Speedometer",Dt(e,_e,a,0,.018,.013,.005),Dt(e,gt,a,0,.022,.01,.004),l}),r=kt(320,448,()=>{});pi(e,r,0,0,.014,.074,.104),Xt(e);let s="";return(o,a,l)=>{if(i[0].rotation.z=-kf((.8+5.7*l)/8),i[1].rotation.z=-kf(Math.min(1,a/160)),s===o+" "+a)return;s=o+" "+a;let c=r.image.getContext("2d");c.fillStyle="#0c1016",c.fillRect(0,0,320,448),c.textAlign="center",c.fillStyle="#f3f6ff",c.font="bold 46px Arial",c.fillText("D"+o,160,57);for(let h of[80,353])c.fillRect(13,h,294,4);c.font="bold 116px Arial",c.fillText(a,160,233),c.font="bold 43px Arial",c.fillText("mph",160,303),c.font="34px Arial",c.fillText(t,160,412),r.needsUpdate=!0}}function Lh(n){let t=re(n,"Steering column");t.position.set(0,-.306,-.568),t.rotation.x=-.235;let e=re(t,"Steering wheel");Dt(t,ft,0,-.022,-.097,.038,.133),Te(e,Ve,0,0,0,.18,.019),Te(e,ft,0,0,.01,.165,.0015);for(let r of Pt){$t(e,Ve,r*.163,.044,.002,.021,.037,.02);let s=tt(e,Ve,r*.12,.005,0,.109,.065,.045,.021);s.rotation.z=r*.139;let o=tt(e,Dr,r*.122,.007,.021,.068,.047,.011,.005);o.rotation.z=r*.139;let a=kt(320,224,l=>{l.fillStyle="#151619",l.fillRect(0,0,320,224),l.textAlign="center",l.font="bold 51px Arial",l.fillStyle="#f6f6fa",l.fillText(r<0?"+":"\u25B2",160,55),l.fillText(r<0?"\u2212":"\u25BC",160,209),l.fillText(r<0?"\u25C0  \u266A  \u25B6":"\u25C0 OK \u25B6",160,131),l.strokeStyle="#696971",l.lineWidth=4,l.strokeRect(98,72,124,76)});pi(e,a,r*.122,.007,.027,.06,.042).rotation.z=r*.139,wt(e,_t,[[r*.165,-.01,.019],[r*.092,-.028,.024],[r*.061,-.072,.022],[r*.027,-.162,.016]],.0045),wt(e,Ve,[[r*.055,-.049,0],[r*.037,-.098,0],[r*.016,-.17,0]],.021),wt(e,_e,[[r*.057,-.059,.019],[r*.037,-.104,.02],[r*.014,-.159,.02]],.007),wt(t,ft,[[r*.064,.009,-.094],[r*.154,.028,-.09],[r*.209,.046,-.072]],.009),tt(t,ft,r*.193,.044,-.077,.062,.022,.027,.01).rotation.z=r*.23;for(let l=0;l<4;l++)k(t,ky,r*(.185+l*.006),.044,-.062,.003,.004,.001)}tt(e,Ve,0,-.007,.009,.18,.127,.05,.025),fr(e,0,.001,.036,.035);let i=kt(256,48,r=>{r.fillStyle="#797a7e",r.font="bold 36px Arial",r.textAlign="center",r.fillText("AIRBAG",128,38)});return pi(e,i,0,-.048,.035,.047,.008),Xt(e),Xt(t),e}function Gy(n,t){let e=re(n,"Seating and door cards");k(e,gt,0,.251,.07,1.62,.067,3.24),tt(e,Ve,0,.483,.986,1.473,.182,.483,.088),tt(e,Ve,0,.728,1.246,1.457,.601,.207,.082).rotation.x=.22,tt(e,ft,0,.933,1.468,1.445,.078,.498,.037),tt(e,t,0,.999,1.578,.336,.035,.039,.014),tt(e,Ve,0,.541,.031,.23,.158,.494,.069),tt(e,ft,0,.427,-.343,.249,.192,.63,.046),tt(e,_e,0,.524,-.386,.183,.013,.264,.006),tt(e,Dr,0,.533,-.386,.157,.013,.232,.006),Ot(e,_t,[0,.54,-.427],[0,.647,-.441],.019),tt(e,Ve,0,.66,-.441,.071,.067,.092,.027),tt(e,_t,0,.686,-.441,.059,.013,.063,.006);for(let i of Pt){let r=i*.377;tt(e,Ve,r,.448,-.068,.512,.157,.514,.067),tt(e,Ve,r,.773,.214,.472,.659,.163,.079).rotation.x=.19;for(let s of Pt)$t(e,Ve,r+s*.203,.772,.156,.064,.321,.102).rotation.x=.19,Ot(e,_t,[r+s*.074,1.03,.271],[r+s*.074,1.181,.286],.008),wt(e,ft,[[r+s*.154,.561,.08],[r+s*.16,.75,.103],[r+s*.123,1.044,.185]],.004);tt(e,Ve,r,1.168,.285,.277,.196,.17,.067).rotation.x=-.109,tt(e,Ve,i*.481,1.058,1.288,.251,.181,.143,.061),tt(e,di,i*.818,.612,.113,.125,.565,2.45,.058),tt(e,Ve,i*.78,.633,-.026,.139,.114,1.72,.042);for(let s of[-.469,.683])tt(e,_e,i*.753,.787,s,.018,.044,.931,.008),tt(e,ft,i*.745,.746,s-.21,.038,.093,.214,.018),tt(e,_t,i*.719,.76,s-.21,.031,.024,.16,.011);wt(e,ft,[[i*.819,.782,.154],[i*.779,1.031,.127],[i*.69,1.387,.081]],.051)}Xt(e)}function Do(n,t,e,i,r){tt(n,_t,t,e,i,r,.083,.034,.014),tt(n,gt,t,e,i+.006,r-.007,.076,.031,.013);for(let s=-3;s<=3;s++)k(n,ft,t,e+s*.009,i+.022,r-.021,.004,.012),k(n,4211012,t,e+s*.009+.002,i+.028,r-.022,.001,.001);for(let s of Pt)k(n,gt,t+s*.031,e,i+.023,.004,.063,.006);tt(n,_e,t,e,i+.03,.029,.006,.006,.003)}function Hy(n){let t=re(n,"Centre stack");t.position.set(.37,-.318,-.645),tt(t,Dr,0,-.118,0,.328,.385,.068,.028);for(let r of Pt)Do(t,r*.098,.015,.042,.135),wt(t,_t,[[r*.167,.052,.03],[r*.157,-.139,.034],[r*.141,-.307,.031]],.003);let e=kt(256,256,r=>{r.translate(128,128),r.fillStyle="#07090a",r.fillRect(-128,-128,256,256),r.fillStyle="#fff";for(let s=0;s<12;s++)r.fillRect(-4,-113,8,21),r.rotate(Math.PI/6);r.rotate(-1.03),r.fillRect(-5,-66,10,68),r.rotate(2.1),r.fillRect(-4,-96,8,98)});Te(t,_t,0,.014,.067,.026,.003),Gt(t,new ki(.024,48),new Jt({map:e}),0,.014,.067);let i=kt(640,360,(r,s,o)=>{r.fillStyle="#0f131a",r.fillRect(0,0,s,o),r.fillStyle="#9f1b19",r.fillRect(0,0,s,55),r.fillStyle="#fff",r.font="bold 32px Arial",r.fillText("FM",21,41),r.font="bold 61px Arial",r.textAlign="center",r.fillText("98.5 MHz",320,179),r.font="27px Arial",r.fillText("Band      Stations      Seek      Setup",320,334)});pi(t,i,0,-.122,.037,.193,.109);for(let r of Pt){Dt(t,_t,r*.123,-.161,.042,.021,.018),Dt(t,ft,r*.123,-.161,.047,.019,.018);for(let s=0;s<3;s++)tt(t,ft,r*.123,-.064-s*.026,.037,.044,.023,.006,.003)}for(let r of[-.09,0,.09])Dt(t,_e,r,-.247,.041,.037,.02),Dt(t,gt,r,-.247,.05,.033,.025),k(t,16316671,r,-.221,.063,.003,.011,.003);Xt(t)}function um(n,t,e,i){Gy(n,i);let r=re(n,"Cockpit"),s=new U(...xs(t));r.position.copy(s);let o=-s.x;if(!e){tt(r,ft,o,-.438,-.889,1.547,.266,.526,.092),Te(r,Ve,0,-.297,-.568,.18,.019),Xt(r);return}let a=ue("Headliner",7236968,.86),l=ne(32,u=>{let d=1.64*u-.82,f=.116*Math.exp(-(((d-o)/.238)**4));return[[d+o,-.308,-1.235],[d+o,-.284,-1.036],[d+o,-.31+f*.52,-.897],[d+o,-.319+f,-.796],[d+o,-.336+f,-.723],[d+o,-.371+f,-.689],[d+o,-.469,-.666],[d+o,-.737,-.723]]});for(let u of l)if(Math.abs(u[0][0])<.237)for(let d of u)d[2]=Math.min(d[2],-.796);Kt(r,di,l),tt(r,di,0,-.301,-.819,.473,.237,.133,.065),tt(r,gt,0,-.293,-.779,.427,.208,.046,.022);for(let u of Pt){let d=[o+u*.829,-.337,-1.227],f=[o+u*.673,.139,-.329];wt(r,ft,[d,[o+u*.77,-.042,-.789],f],.037),wt(r,ft,[[d[0],-.282,-1.19],[o+u*.747,-.033,-.765],f],.029),wt(r,ft,[[o+u*.812,-.331,-1.206],[o+u*.813,-.307,-.329],[o+u*.812,-.283,.106]],.043)}tt(r,a,o,.134,.218,1.321,.039,1.065,.018),wt(r,ft,[[o-.68,.137,-.326],[o,.169,-.351],[o+.68,.137,-.326]],.026);for(let u of Pt){let d=o+u*.367;wt(r,gt,[[d-.262,-.289,-1.071],[d,-.28,-1.075],[d+.278,-.286,-1.08]],.007)}tt(r,ft,o,-.566,-.692,1.573,.349,.148,.061),tt(r,_e,o+.427,-.346,-.657,.491,.069,.054,.013),tt(r,_e,-.316,-.346,-.65,.213,.071,.053,.012),Do(r,-.301,-.337,-.61,.166),Do(r,1.017,-.337,-.61,.153),Dt(r,_t,-.299,-.453,-.604,.043,.024),Dt(r,ft,-.299,-.453,-.585,.039,.022),tt(r,_e,-.299,-.453,-.567,.015,.055,.016,.005).rotation.z=.47,Hy(r);let c=Ih(r),h=Lh(r);return zf(n,r,s,c,h)}function zf(n,t,e,i,r,s=-.335,o=.166){let a=-e.x,l=re(t,"Rear view mirror");l.position.set(a,.108,Math.min(-.574,s-.043)),l.rotation.y=-.265,tt(l,ft,0,0,0,.264,.081,.03,.014),wt(l,ft,[[0,.019,-.016],[0,.051,-.033],[0,.059,.064],[0,(o-.122)/.865,(s-l.position.z)/.865]],.009),l.scale.setScalar(.865);let c=ue("Mirror glass",8753301,.1,.85),h=tt(l,c,0,0,.014,.246,.066,.005,.002);Xt(t);let u=re(n,"Driver view"),d=kt(16,256,(x,m,g)=>{let y=x.createLinearGradient(0,0,0,g);y.addColorStop(0,"#122838aa"),y.addColorStop(.22,"#34506510"),y.addColorStop(1,"#50607900"),x.fillStyle=y,x.fillRect(0,0,m,g)}),f=pi(u,d,a,.011,-.549,1.46,.291);f.material.depthWrite=!1,u.visible=!1;let p=l.position.x;return i(1,0,0),{group:u,eye:e,screen:h,update(x,m,g,y,M){l.position.x=Math.min(p,Math.max(0,.434*M-.129)),l.rotation.y=-l.position.x*.62,r.rotation.z=-y*1.05,i(x,m,g)}}}var Dh=new Jt({color:16733994}),$a=n=>Math.PI*(.754+1.492*n);function Vf(n,t,e,i,r){let s=r==="speed",o=r==="fuel",a=o?4:s?i?120:140:8,l=s?20:1,c=kt(512,512,(u,d,f)=>{u.translate(d/2,f/2);let p=u.createRadialGradient(0,0,12,0,0,251);p.addColorStop(0,i?"#ebece7":"#182339"),p.addColorStop(.88,i?"#bbbdb2":"#0b101d"),p.addColorStop(1,i?"#686864":"#3c6db3"),u.fillStyle=p,u.fillRect(-256,-256,512,512),u.textAlign="center",u.textBaseline="middle";let x=i?"#1a1c1e":"#f0f7ff";for(let m=0;m<=a/l*5;m++){let g=m*l/(5*a),y=$a(g),M=m%5===0;if(u.fillStyle=r==="tach"&&g>.79?"#e73816":x,u.save(),u.rotate(y),u.fillRect(M?196:214,-3,M?36:16,M?7:4),u.restore(),M){u.font="bold "+(s?39:45)+"px Arial";let _=o?["E","","\xBD","","F"][m/5]:m*l/5;u.fillText(_,153*Math.cos(y),153*Math.sin(y))}}u.font="bold 25px Arial",u.fillStyle=x,u.fillText(s?"MPH":o?"FUEL":"\xD71000",0,-66),s&&(u.fillStyle="#0e1a1f",u.fillRect(-96,91,192,52),u.fillStyle=i?"#ffc850":"#c4eaff",u.font="bold 32px monospace",u.fillText("P R N D",0,118))});Dt(n,gt,t,0,0,e+.007,.02),Te(n,i?_e:_t,t,0,.011,e+.002,.0036),Gt(n,new ki(e,64),new Jt({map:c}),t,0,.012);let h=re(n,s?"Speedometer":o?"Fuel":"Tachometer");return h.position.set(t,0,.016),k(h,Dh,e*.373,0,0,e*.953,.0032,.002),Dt(n,gt,t,0,.02,.01,.006),h.rotation.z=-$a(.78),u=>h.rotation.z=-$a(Math.min(1,u/a))}function Wy(n){let t=re(n,"Horizontal speedometer");t.position.set(0,-.28,-.74),tt(t,Lo,0,0,-.026,.51,.178,.052,.012),tt(t,_t,0,0,.001,.456,.142,.008,.004);let e=kt(1100,320,(r,s,o)=>{r.fillStyle="#10151a",r.fillRect(0,0,s,o),r.textAlign="center",r.fillStyle="#e9e7d0",r.font="bold 42px Arial";for(let a=0;a<=85;a++){let l=80+a*11;r.fillRect(l-1,105,a%5?2:4,a%5?12:27),a%10===0&&r.fillText(a,l,84)}r.fillStyle="#c4b16d",r.fillRect(66,139,964,4),r.font="27px Arial";for(let a=0;a<=130;a+=10)r.fillText(a,80+11*a/1.609,174);r.fillText("km/h",1015,174),r.font="bold 28px Arial",r.fillStyle="#e9e7d0",r.fillText("MPH",550,37),r.fillText("E   \u25B0\u25B0\u25B0\u25B0   F",196,255),r.fillText("P   R   N   D   2   1",546,255),r.fillText("C   \u25B0\u25B0   H",904,255)});pi(t,e,0,0,.007,.361,.132);let i=k(t,Dh,0,.02,.011,.004,.054,.003);return i.name="Speedometer",k(t,Dh,.009,-.045,.011,.014,.003,.002),(r,s)=>{i.position.x=(80+11*Math.min(85,s)-550)*.361/1100}}function fm(n,t){if(t==="atlas")return{update:Ih(n,"ATLAS"),wheel:Lh(n)};if(t==="prizm"||t==="camry"||t==="tempo")return Xy(n,t);let e=t==="crown",i=t==="element",r;if(e)r=Wy(n);else{let l=re(n,"Instruments");l.position.set(0,-.269,-.756);let c=Vf(l,0,.082,i,"speed"),h=Vf(l,-.145,.054,i,"tach");Vf(l,.145,.054,i,"fuel"),Xt(l),r=(u,d,f)=>{c(d),h(.72+5.71*f)}}let s=re(n,"Column"),o=re(s,"Steering wheel");s.position.set(0,-.308,-.563),s.rotation.x=-.21;let a=e?Po:Ve;Te(o,a,0,0,0,e?.19:.181,e?.014:.019),Te(o,e?Po:gt,0,0,.009,e?.182:.165,.0015),Dt(s,ft,0,-.023,-.083,.046,.114);for(let l of Pt)if(Ot(s,ft,[0,0,-.091],[l*.197,.023,-.087],.01),tt(s,ft,l*.189,.023,-.087,.059,.025,.026,.011),e)tt(o,a,l*.125,.011,0,.138,.048,.033,.012).rotation.z=l*.17,tt(o,a,l*.091,-.098,0,.039,.137,.031,.012).rotation.z=l*.49;else{tt(o,Ve,l*.128,0,0,.113,.066,.041,.019).rotation.z=l*.12,tt(o,i?Io:_e,l*.126,.004,.021,.069,.045,.013,.006);for(let c=-1;c<=1;c++)tt(o,ft,l*(.121+c*.016),.006,.028,.013,.019,.006,.002);wt(o,Ve,[[l*.045,-.018,0],[l*(i?.041:.069),-.103,.002],[l*(i?.024:.093),i?-.173:-.149,0]],.022),wt(o,_e,[[l*.052,-.041,.02],[l*(i?.038:.073),-.101,.021],[l*(i?.023:.088),i?-.154:-.139,.018]],.005)}return e&&(wt(s,_t,[[.041,0,-.137],[.144,.016,-.109],[.237,.052,-.097]],.007),tt(s,_t,.237,.052,-.097,.062,.028,.033,.013).rotation.z=.48),tt(o,a,0,-.008,.012,e?.207:.169,e?.12:.132,.056,.027),e&&(tt(o,ue("Horn pad piping",8947329,.64),0,-.006,.04,.176,.088,.009,.004),tt(o,a,0,-.006,.044,.172,.084,.009,.004)),Di(o,t,0,0,e?.05:.047,e?.023:.026),Xt(s),Xt(o),{wheel:o,update:r}}function Xy(n,t){let e=t==="tempo"?Ur:Ve,i=t==="prizm",r=i||t==="tempo",s=i?"#ffefd4":r?"#c2f6db":"#eff4e6",o=re(n,"Analog instruments");o.position.set(0,-.266,-.754);let a=(d,f,p,x,m)=>{let g=d==="Speedometer",y=d==="Tachometer",M=kt(512,512,b=>{b.translate(256,256),b.textAlign="center",b.textBaseline="middle",b.fillStyle=r?"#101619":"#111216",b.fillRect(-256,-256,512,512);let T=5*x/m;for(let E=0;E<=T;E++){let C=$a(E/T),v=E%5===0;if(b.fillStyle=y&&E/T>=.8?"#ed5427":s,b.save(),b.rotate(C),b.fillRect(v?199:219,-2,v?39:17,v?6:4),b.restore(),v){let S=E/5*m,w=g||y?S:S===0?d==="Fuel"?"E":"C":S===x?d==="Fuel"?"F":"H":"";b.font="bold "+(g?36:41)+"px Arial",b.fillText(w,157*Math.cos(C),157*Math.sin(C))}}b.font="bold 26px Arial",b.fillStyle=s,b.fillText(g?"MPH":y?"\xD71000 r/min":d.toUpperCase(),0,g&&!r?57:-68),g&&(r||(b.strokeStyle=s,b.lineWidth=4,b.beginPath(),b.arc(0,-45,51,Math.PI,2*Math.PI),b.stroke(),b.fillText("E",-65,-49),b.fillText("F",65,-49),b.strokeStyle="#ff6930",b.lineWidth=6,b.beginPath(),b.moveTo(0,-45),b.lineTo(32,-75),b.stroke()),b.fillStyle="#040505",b.fillRect(-105,87,210,49),b.font="bold 35px monospace",b.fillStyle=s,b.fillText(r?"0 1 9 9 2":"0 1 9 9 9",0,112))});Dt(o,gt,f,0,0,p+.005,.015),Te(o,r?ft:Ve,f,0,.009,p+.001,.003),Gt(o,new ki(p,64),new Jt({map:M}),f,0,.011);let _=re(o,d);return _.position.set(f,0,.016),k(_,Dh,p*.38,0,0,p*.985,.003,.002),Dt(o,ft,f,0,.018,.009,.005),b=>_.rotation.z=-$a(Math.min(1,b/x))},l=a("Speedometer",r?0:.069,r?.084:.072,i?110:r?100:140,r?10:20),c=r?null:a("Tachometer",-.084,.066,8,1);r&&a("Fuel",.138,.041,4,1)(3),r&&a("Temp",-.138,.041,4,1)(1.9),Xt(o);let h=re(n,"Column"),u=re(h,"Steering wheel");h.position.set(0,-.307,-.566),h.rotation.x=-.205,Te(u,e,0,0,0,.184,r?.015:.018),Te(u,gt,0,0,.009,.17,.0017),Dt(h,ft,0,-.023,-.089,.047,.125);for(let d of Pt)if(Ot(h,ft,[0,0,-.089],[d*.206,.032,-.079],.009),tt(h,ft,d*.193,.031,-.079,.066,.024,.026,.01).rotation.z=d*.151,tt(u,e,d*.126,.002,0,.119,r?.059:.048,.042,.018).rotation.z=d*(r?.065:.173),r){tt(u,ft,d*.134,.001,.019,.048,.039,.009,.004);for(let f of[-.009,.009])k(u,e,d*.134,f,.024,.041,.014,.005)}else wt(u,e,[[d*.053,-.046,0],[d*.048,-.099,.002],[d*.026,-.173,0]],.02);return tt(u,e,0,-.007,.01,r?.211:.181,r?.122:.137,.059,r?.015:.029),tt(u,ft,0,-.005,.04,r?.182:.166,r?.099:.111,.009,.004),tt(u,e,0,-.005,.044,r?.178:.162,r?.095:.107,.009,.004),Di(u,t,0,0,.052,r?.036:.029),Xt(u),Xt(h),{wheel:u,update(d,f,p){l(f),c&&c(.78+5.65*p)}}}var qy=Ii("Gray upholstery",7501435,.81),Gf=Ii("Burgundy cloth",9513784,.86),Ka=Ii("Dark red dash pad",6035490,.79),Uo=Ii("Graphite cloth",4343892,.83),Hf=Ii("Light gray velour",12368308,.85),Wf=Ii("Warm gray dash pad",10000016,.78);function Yy(n,t,e,i){let{id:r,width:s}=t,o=r==="crown",a=r==="odyssey",l=r==="element",c=r==="camry"||r==="prizm"||r==="tempo",h=r==="tempo",u=re(n,"Upholstery"),d=o?Hf:h?Gf:c||l||a?qy:Ve,f=s/2-.107,p=i.y-1.23,x=c?[.205,r==="prizm"?.91:h?.957:1.026]:o?[.206,1.136]:l?[.186,1.111]:a?[.011,.927,1.826]:[.191,1.097,1.91];k(u,h?Ka:gt,0,.274,.274,f*2,.072,3.44);for(let[m,g]of x.entries()){let y=p+.466+(m?.026:0),M=o||c&&m===1||m===2||m===1&&r==="atlas";M&&(tt(u,d,0,y,g-.252,Math.min(1.471,2*f),.183,.51,.081),tt(u,d,0,y+.291,g,Math.min(1.471,2*f),.624,.197,.073).rotation.x=.148);for(let _ of Pt){let b=_*(m===2?.447:-i.x);if(o){for(let T=-3;T<=3;T++){let E=b+T*.068;wt(u,Wf,[[E,y+.109,g-.128],[E,y+.326,g-.095],[E,y+.531,g-.064]],.002),wt(u,Wf,[[E,y+.085,g-.446],[E,y+.092,g-.352],[E,y+.092,g-.128]],.002)}!m&&_===1&&tt(u,Hf,0,y+.156,g-.24,.209,.135,.408,.052)}if(!M){tt(u,d,b,y,g-.246,.507,.166,.511,.073),tt(u,d,b,y+.301,g,.487,.671,.179,.076).rotation.x=.167;for(let T of Pt)$t(u,l?Io:d,b+T*.21,y+.314,g-.067,.059,.314,.101).rotation.x=.164,wt(u,ft,[[b+T*.161,y+.056,g-.118],[b+T*.141,y+.471,g-.067],[b+T*.114,y+.578,g-.021]],.003);tt(u,gt,b,y-.122,g-.152,.338,.166,.36,.042)}if(c)for(let T=-2;T<=2;T++){let E=b+T*.057;wt(u,h?Ka:di,[[E,y+.101,g-.122],[E,y+.4,g-.071],[E,y+.539,g-.053]],.0026)}if(!((o||h)&&m)){for(let T of Pt)Ot(u,_t,[b+T*.069,y+.574,g+.052],[b+T*.069,y+.696,g+.052],.008);tt(u,d,b,y+.703,g+.054,.277,.179,.154,.055)}}}for(let m of Pt){tt(u,o?Po:h?Ur:di,m*f,e.cowl-.322,.125,.096,.632,2.48,.046),tt(u,d,m*(f-.036),e.cowl-.289,.108,.147,.098,1.914,.041);for(let g of h?[-.34]:[-.5,.715])tt(u,o?Lo:h?Ka:c?Uo:_e,m*(f-.053),e.cowl-.099,g,.026,.054,.954,.01),tt(u,gt,m*(f-.069),e.cowl-.151,g-.146,.027,.068,.221,.012),tt(u,_t,m*(f-.089),e.cowl-.146,g-.146,.021,.024,.149,.01)}if(c){let m=e.tail-.04;tt(u,h?Gf:di,0,m,1.323,1.287,.047,.43,.022);for(let g of Pt)Dt(u,ft,g*.465,m+.026,1.332,.083,.008).rotation.x=0}!o&&!l&&(tt(u,h?Ur:Ve,0,.484+p,.053,.243,.233,.52,.054),tt(u,h?Ka:ft,0,.481+p,-.421,.254,.193,.524,.039),a||(tt(u,_e,0,.586+p,-.389,.173,.022,.206,.011),Ot(u,_t,[0,.592+p,-.377],[0,.699+p,-.391],.018),tt(u,h?Ur:Ve,0,.711+p,-.391,.072,.071,.092,.035))),Xt(u)}function dm(n,t,e,i){Dt(n,_e,t,e,i,.063,.026),Dt(n,gt,t,e,i+.013,.056,.014),Te(n,_t,t,e,i+.022,.054,.003);for(let r=-3;r<=3;r++)k(n,di,t,e+r*.013,i+.023,.101-r*r*.004,.005,.01);tt(n,_e,t,e,i+.029,.029,.008,.006,.003)}function Zy(n,t,e){let i=re(n,"Radio and climate controls"),r=t==="atlas",s=t==="odyssey",o=t==="crown",a=t==="element";if(i.position.set(e,-.322,-.64),t==="tempo"||t==="camry"||t==="prizm"){let u=t==="tempo";tt(i,u?Ur:di,0,-.108,0,.325,.359,.079,u?.012:.032);for(let f of Pt){let p=f*.078;tt(i,gt,p,.006,.041,.137,.07,.017,.008);for(let x=-3;x<=3;x++)k(i,Uo,p,.006+x*.009,.053,.129,.004,.014);k(i,ft,p,.006,.065,.025,.01,.007)}let d=kt(800,244,(f,p,x)=>{f.fillStyle="#121416",f.fillRect(0,0,p,x),f.fillStyle="#081914",f.fillRect(52,22,p-104,82),f.font="bold 55px monospace",f.textAlign="center",f.fillStyle=u?"#76e7bd":"#b5eda1",f.fillText("FM  98.5   ST",400,81),f.fillStyle="#030303",f.fillRect(165,119,470,31),f.font="bold 25px Arial",f.fillStyle="#d7d8d7",f.fillText("AM   FM    1    2    3    4    5    6    TAPE",400,212)});tt(i,ft,0,-.093,.045,.292,.111,.032,.008),pi(i,d,0,-.093,.063,.237,.093);for(let f of Pt)Dt(i,gt,f*.126,-.103,.067,.018,.019),k(i,_e,f*.126,-.092,.078,.002,.009,.003);if(u)for(let f=0;f<2;f++){let p=-.188-f*.04;tt(i,ft,0,p,.048,.252,.033,.014,.004);for(let x=-6;x<=6;x++)k(i,f?_e:x<0?4492484:13455418,x*.018,p+.009,.056,.013,.003,.002);tt(i,Uo,f?.04:-.04,p,.065,.026,.031,.024,.005)}else for(let f of[-.085,0,.085])Dt(i,gt,f,-.209,.046,.034,.023),Te(i,u?ft:Uo,f,-.209,.064,.034,.004),k(i,_e,f,-.185,.063,.004,.012,.003);Xt(i);return}if(tt(i,o?Lo:r?Dr:a?Io:_e,0,-.092,0,o?.396:.362,.369,.076,o?.009:.03),a)for(let u of Pt)dm(i,u*.145,.005,.046);else if(r)for(let u of Pt){tt(i,_t,u*.165,-.065,.049,.061,.158,.021,.009),k(i,gt,u*.165,-.065,.062,.053,.151,.012);for(let d=-5;d<=5;d++)k(i,di,u*.165,-.065+d*.012,.071,.046,.004,.006)}else for(let u of Pt)Do(i,u*.087,.009,.042,.154);let c=kt(600,288,(u,d,f)=>{u.fillStyle=r?"#101c30":o?"#0c1616":"#18212b",u.fillRect(0,0,d,f),u.textAlign="center",u.font="bold 88px monospace",u.fillStyle=o?"#74db9a":a?"#ff9844":s?"#95d3ec":"#ecf5ff",u.fillText(o?"FM  98.5":"98.5 MHz",300,143),u.font="bold 32px Arial",u.fillText(r?"Radio        Media        Setup":o?"AM     FM     TAPE":"FM1    1    2    3    4    5    6",300,244)}),h=r?-.06:a?.006:-.094;tt(i,gt,0,h,.049,a?.163:.253,r?.149:.096,.026,.009),pi(i,c,0,h,.064,a?.137:.199,r?.121:.077);for(let u of Pt)Dt(i,_t,u*(a?.065:.114),h-.039,.071,.016,.016),Dt(i,ft,u*(a?.065:.114),h-.039,.081,.014,.017);for(let u of[-.083,0,.083]){let d=a?-.116:-.199;Dt(i,_t,u,d,.045,.032,.021),Dt(i,ft,u,d,.057,.029,.022),k(i,14870255,u,d+.021,.07,.004,.011,.003)}if(s||a){let u=s?-.134:0,d=s?-.132:-.213;Ot(i,_t,[u,d,.023],[u,d+.054,.132],.012),tt(i,Ve,u,d+.051,.149,.049,.078,.061,.022)}Xt(i)}function pm(n,t,e){let{id:i,width:r,height:s}=t,o=i==="crown",a=i==="element",l=new U(...xs(t)),c=-l.x,h=r/2,u=e.a-l.z,d=l.z-e.front,f=s-l.y-(o?.054:.093),p=re(n,"Cockpit");p.position.copy(l),Yy(n,t,e,l);let x=i==="tempo"||i==="camry"||i==="prizm",m=o?Wf:i==="tempo"?Ka:di,g=i==="tempo"?Ur:x?Uo:o?Lo:a?Io:_e;Kt(p,m,ne(44,b=>{let T=h*(b*2-1)+c,E=.112*Math.exp(-((T/.241)**6));return[[T,e.cowl-l.y+.032,-d-.019],[T,-.286,-d*.86],[T,-.277+E*.62,-.921],[T,-.329+E,-.802],[T,-.376,-.788],[T,-.434,-.671]]})),tt(p,o?Po:m,c,-.549,-.696,r-.151,.324,.173,.05);let y=o?.243:.209;for(let b of Pt){let T=c+b*(h-.085),E=b*y;tt(p,g,(E+T)/2,-.346,-.67,Math.abs(T-E),o?.145:.088,.061,.018)}tt(p,m,0,-.295,-.862,o?.538:.474,.233,.158,o||i==="tempo"?.021:.066),tt(p,gt,0,-.277,-.818,.434,.207,.047,.016);for(let b of Pt){let T=[c+b*(h-.068),e.cowl-l.y,-d],E=[c+b*(h*e.roof-.012),f,u],C=T.map((S,w)=>(S+E[w])/2);C[0]+=b*.02,C[2]-=.04,wt(p,m,[T,C,E],o?.03:.041),wt(p,ft,[T,[c+b*(h-.095),e.cowl-l.y,.158]],.031);let v=c+b*h*.43;wt(p,gt,[[v-.238,-.273,-d*.89],[v,-.269,-d*.89],[v+.238,-.273,-d*.89]],.006)}if(tt(p,o?Hf:i==="tempo"?Gf:gt,c,f+.007,(u+e.b-l.z)/2,h*e.roof*1.96,.034,e.b-e.a,.016),wt(p,m,[[c-h*e.roof,f,u],[c,f+.018,u],[c+h*e.roof,f,u]],.027),a)dm(p,-.308,-.324,-.604);else if(x){tt(p,gt,-.294,-.331,-.616,.121,.076,.026,.009);for(let b=-3;b<=3;b++)k(p,Uo,-.294,-.331+b*.009,-.599,.112,.004,.012);tt(p,ft,-.294,-.331,-.59,.028,.012,.009,.004)}else Do(p,-.319,-.334,-.623,.142);Dt(p,_t,-.315,-.452,-.601,.036,.027),Dt(p,ft,-.315,-.452,-.584,.032,.02),Zy(p,i,c);let{wheel:M,update:_}=fm(p,i);return zf(n,p,l,_,M,u,x?f+.024:f)}var Jy={prizm:{nose:.624,cowl:.77,tail:.84,front:-1.013,back:1.44,a:-.384,b:.725,roof:.784,corner:.211,split:.117,post:.969,base:.149},camry:{nose:.675,cowl:.828,tail:.912,front:-1.162,back:1.638,a:-.323,b:.818,roof:.763,corner:.292,split:.154,post:1.113,base:.152},tempo:{nose:.642,cowl:.794,tail:.869,front:-1.039,back:1.521,a:-.368,b:.743,roof:.779,corner:.218,split:.477,base:.159},atlas:{nose:1.026,cowl:1.104,tail:1.147,front:-1.293,back:2.307,a:-.542,b:2.019,roof:.852,corner:.185,split:.236,post:1.304,base:.226},element:{nose:.892,cowl:1.012,tail:1.048,front:-1.118,back:2.004,a:-.602,b:1.89,roof:.893,corner:.126,split:.398,post:1.09,base:.222},odyssey:{nose:.781,cowl:1.012,tail:1.103,front:-1.674,back:2.29,a:-.646,b:2.079,roof:.81,corner:.248,split:.093,post:1.316,base:.185},crown:{nose:.799,cowl:.849,tail:.894,front:-1.103,back:1.481,a:-.567,b:.973,roof:.84,corner:.124,split:.181,post:.815,base:.176}};function mm(n){let t=new he,e=re(t,"Coachwork"),i=re(t,"Windshields"),{id:r,width:s,length:o,height:a,radius:l}=n;t.name=n.year+" "+n.name;let c=Jy[r],{front:h,back:u,a:d,b:f,roof:p,split:x,post:m,corner:g,base:y,cowl:M,tail:_,nose:b}=c,T=r==="atlas",E=r==="element",C=r==="odyssey",v=r==="crown",S=r==="camry",w=r==="tempo",L=r==="prizm",P=S||w||L,D=s/2,F=o/2,N=F-g,G=n.base/2,O=l+(T?.054:.046),K=ue(n.paint+" enamel",n.color,v?.286:.236,T?.19:.39,{clearcoat:1,clearcoatRoughness:.116}),lt=ue("Brake lamp",10093841,.177,.18,{emissive:4259841,clearcoat:1}),et=X=>X<h?xe(M,b,((h-X)/(h+N))**(v?1.18:1.79)):xe(M,_,(X-h)/(N-h)),mt=X=>D-.014+.015*Math.exp(-((Math.abs(X)-G)**2)/.165)-(S?.092:L?.073:w?.065:C?.074:v?.019:.041)*Math.max(0,(Math.abs(X)-N+.45)/.45)**2,Et=X=>(1-X*X)*(v?.022:.042)+.011*Math.sin(X*Math.PI)**2,Ht=X=>Math.abs(Math.abs(X)-G)<=O+1e-5?l+Math.sqrt(Math.max(0,O**2-(Math.abs(X)-G)**2)):y,Ct=[],V=new Set([...ne(72,X=>xe(-N,N,X)),h,u,-N,N]);for(let X of[-G,G]){for(let Z of ne(36,it=>Math.cos(Math.PI*it)))V.add(X+O*Z);for(let Z of Pt)V.add(X+Z*(O+.006))}let rt=[...V].sort((X,Z)=>X-Z);Rr(t,n),k(e,gt,0,y+.021,0,s-.473,.064,o-.31);for(let X of Pt){let Z=(dt,bt,I=0)=>[X*(mt(dt)-I),bt,dt],it=rt.map(dt=>{let bt=Ht(dt),I=et(dt),A=I-(v?.055:P?.073:.105);return[[.229,bt],[.021,bt],[.008,y+.067],[.017,y+.152],[.012,E?.685:y+.265],[.002,A-.046],[0,A],[.014,A+.016],[.016,I-.028],[.033,I-.009],[.059,I]].map(([H,J],st)=>Z(dt,st<2?J:Math.max(bt+st*5e-4,J),H))});Kt(e,gt,it.map(dt=>dt.slice(0,2))),Kt(e,gt,rt.map(dt=>[Z(dt,y,.229),Z(dt,Ht(dt),.229)])),Kt(e,E?Li:K,it.map(dt=>dt.slice(1,5))),Kt(e,K,it.map(dt=>dt.slice(4,7))),Kt(e,K,it.map(dt=>dt.slice(6)));for(let dt of[-G,G]){let bt=E?.114:T?.063:.029;Kt(e,E?Li:T?ft:K,ne(44,I=>{let A=I*Math.PI;return[[0,.021],[.09,-.005],[.53,-.014],[.91,-.006],[1,.012]].map(([H,J])=>Z(dt+(O+H*bt)*Math.cos(A),l+(O+H*bt)*Math.sin(A),J))})),Ct.push(cm(t,X,dt,n))}let z=G-O;if(wt(e,T?ft:E?Li:K,[-z,0,z].map(dt=>Z(dt,y+.044,.011)),.043),(T||C)&&wt(e,_t,[-z,0,z].map(dt=>Z(dt,y+.083,-.012)),.008),v||P)for(let[dt,bt]of[[-N,-G-O],[-z,z],[G+O,N]]){let I=ne(18,A=>xe(dt,bt,A));if(P){let A=L?.397:w?.413:.449;Kt(e,w||L?ft:K,I.map(H=>[Z(H,A-.032,.009),Z(H,A-.022,-.005),Z(H,A+.019,-.006),Z(H,A+.028,.008)])),w&&wt(e,K,I.map(H=>Z(H,.583,-.004)),.003);continue}Kt(e,ft,I.map(A=>[Z(A,.437,-.009),Z(A,.505,-.008)]));for(let A of[.433,.51])wt(e,_t,I.map(H=>Z(H,A,-.012)),.006)}for(let dt of[-z+.048,x,...w?[]:[E?.93:m]]){let bt=dt>z-.011;wt(e,gt,[Z(dt,et(dt),.057),Z(dt,et(dt)-.038,.012),Z(dt,et(dt)-.105,-.003),...bt?[Z(dt-.048,S||L?.669:.777,-.004),Z(z-.012,S||L?.514:.609,-.004)]:[],Z(bt?z-.025:dt,y+.209,-.001),Z(bt?z-.025:dt,y+.071,.005)],.004)}for(let dt of E||w?[x-.151]:[x-.142,C?x+.17:m-.151]){let bt=et(dt)-.139;$t(e,gt,X*mt(dt),bt,dt,.014,.037,.102),tt(e,E||w||L?ft:v||C?_t:K,X*(mt(dt)+.014),bt+.005,dt,.042,.033,.181,.014),T&&k(e,_t,X*(mt(dt)+.036),bt+.01,dt,.004,.006,.149)}if(C&&wt(e,gt,ne(16,dt=>Z(1.206+dt*.977,.958,-.007)),.012),E)for(let dt of Pt)Kt(e,Li,ne(20,bt=>{let I=dt*xe(G-.52,N,bt);return[Z(I,Math.max(.68,Ht(I)),-.007),Z(I,.824+.055*Math.sin(Math.PI*bt),-.006)]}));let pt=h+(C?.627:.312),ot=et(pt)+.087,nt=D+.094;wt(e,ft,[[X*(D-.091),ot-.104,pt],[X*D,ot-.043,pt],[X*nt,ot,pt]],.031),tt(e,v?_t:w||L?ft:E?Li:K,X*nt,ot,pt,.251,T||E?.175:.138,.163,.06),tt(e,ft,X*nt,ot,pt+.076,.228,T||E?.152:.119,.029,.014),$t(e,_t,X*nt,ot,pt+.086,.106,T||E?.069:.054,.017),(T||C)&&tt(e,ze,X*nt,ot-.014,pt-.082,.18,.014,.012,.006)}for(let X of[!1,!0]){let Z=rt.filter(z=>X?z>=u:z<=h),it=(z,pt)=>{let ot=X?(z-u)/(N-u):(z+N)/(h+N),nt=xe(T?.51:.38,v?.68:.82,ot),dt=Math.exp(-(((Math.abs(pt)-nt)*13)**2)),bt=Math.sin(Math.PI*ot)*(X?.012:E?.014:T?.034:.023);return[pt*(mt(z)-.059),et(z)+Et(pt)+bt*(1-pt*pt)*(.56+dt),z]};if(Kt(e,K,Z.map(z=>ne(36,pt=>it(z,pt*2-1)))),!X||v||P)for(let z of Pt)wt(e,gt,Z.map(pt=>it(pt,z*(X?.78:xe(.68,.9,(pt+N)/(h+N))))),.003)}let ct={atlas:.026,element:.016,odyssey:.052,crown:.024,camry:.072,tempo:.055,prizm:.064}[r],Rt={atlas:.015,element:.004,odyssey:.038,crown:.009,camry:.045,tempo:.028,prizm:.035}[r],It=a-Et(0)-ct+Rt*.42-(T||C?.021:0),jt=(X,Z)=>[X*(D*p+(P?.032:.016)*Math.sin(Math.PI*Z)),It+ct*Math.sin(Math.PI*Z)-Rt*Z,xe(d,f,Z)],Ae=(X,Z,it)=>{let z=Z?u:h,[pt,ot,nt]=jt(X,+Z),dt=Math.sin(it*Math.PI);return[xe(X*(mt(z)-.059),pt,it)+X*(E?.012:.033)*dt,xe(et(z),ot,it)+(P?.053:v?.022:.034)*dt,xe(z,nt,it)+(Z?1:-1)*dt*(P?.076:v?.027:.039)]};Kt(e,K,ne(32,X=>ne(32,Z=>{let[it,z,pt]=jt(1,X);return[(2*Z-1)*it,z+Et(2*Z-1),pt]})));for(let X of[!1,!0]){let Z=(it,z)=>{let[pt,ot,nt]=Ae(1,X,it);return[z*pt,ot+Et(z),nt+(X?1:-1)*.054*(1-z*z)*Math.sin(Math.PI*it)]};for(let[it,z,pt]of[[0,.067,gt],[.067,.941,bs],[.941,1,gt]])Kt(pt===bs?i:e,pt,ne(14,ot=>ne(28,nt=>Z(xe(it,z,ot),nt*2-1))));if(X){for(let it=1;it<=10;it++)wt(e,ft,ne(16,z=>Z(.084*it,1.77*z-.885)),9e-4);P?(tt(e,ft,0,_+.028,u-.154,.341,.061,.16,.028),tt(e,lt,0,_+.033,u-.073,.293,.026,.009,.004)):v||(tt(e,K,0,It-Rt+.014,f+.066,D*p*2,.06,.179,.029),tt(e,lt,0,It-Rt+.009,f+.156,.37,.024,.011,.005),wt(e,ft,[Z(.101,0),Z(.153,.31),Z(.193,.652)],.012))}else for(let it of[-.42,.41])wt(e,ft,ne(9,z=>Z(.084+.021*z,it+z*.746-.373)),.008)}for(let X of Pt){let Z=ne(24,z=>{let[pt,ot,nt]=Ae(X,!1,z),[dt,bt,I]=Ae(X,!0,z),A=st=>{let $=(st-nt)/(I-nt),Ft=Math.sin(Math.PI*$)*z;return[xe(pt,dt,$)+X*(P?.032:.016)*Ft,xe(ot,bt,$)+ct*Ft,st]},H=I-(P?xe(w?.291:.346,.137,z):v?.189:E?.151:.203)-.061*z**8-.047*(1-z)**10;if(P){let st=x-z*(w?.107:.066),$=nt+.069+.051*z**7+.034*(1-z)**7,Ft=[nt,$,st-.051,st+.051];return(S||L)&&Ft.push(H-.215*(1-z)-.056,H-.215*(1-z)-.026),[...Ft,H,I].map(A)}let J=v?xe(.884,.639,z):m-.045*z;return[nt,nt+.075+.047*z**8+.048*(1-z)**10,x-.054-.062*z,x+.054-.062*z,J-.051,J+.051,H,I].map(A)}),it=Z[0].length-1;for(let z=0;z<it;z++)Kt(e,z===0||z===it-1?K:z%2?bs:ft,Z.map(pt=>pt.slice(z,z+2)));for(let z of[0,it])wt(e,K,Z.map(pt=>pt[z]),.021);for(let z of[1,it-1])wt(e,v?_t:gt,Z.map(pt=>pt[z]),.013);wt(e,K,ne(22,z=>jt(X,z)),.023);for(let z of[Z[0],Z.at(-1)])wt(e,gt,z.slice(1,-1),.015),(v||T||S)&&wt(e,_t,z.slice(1,-1).map(([pt,ot,nt])=>[pt+X*.014,ot,nt]),.007);if(C||T){wt(e,T?_t:ft,ne(22,z=>{let[pt,ot,nt]=jt(X,z);return[pt-X*.089,ot+.054-.038*(2*z-1)**10,nt]}),.024);for(let z of[.085,.51,.915]){let[pt,ot,nt]=jt(X,z);tt(e,ft,pt-X*.089,ot+.029,nt,.062,.064,.117,.026)}}}hm(e,n,K,lt,{edge:N,span:mt,bow:Et,belt:et,pillar:Ae,base:y});for(let X of e.children)X.isGroup&&Xt(X);Xt(e),Co(n,e,i);let B=pm(t,n,c);return{root:t,wheels:Ct,dash:B,hide:[i],brake(X){lt.emissive.setHex(X?16717842:4259841)}}}var $y=ue("Touring tire",1513242,.81),Xf=ue("Brushed steel",8488074,.39,.68);function gm(n,t,e){let i=re(n,(t<0?"Left":"Right")+(e<0?" front":" rear"));i.position.set(t*.789,.333,e);let r=re(i,"215/55 R17");r.rotation.y=t*Math.PI/2;let s=[[.214,-.09],[.26,-.106],[.296,-.107],[.322,-.096],[.332,-.08]];for(let a of[-.062,-.024,.024,.062])s.push([.333,a-.004],[.326,a-.003],[.326,a+.003],[.333,a+.004]);s.push([.332,.08],[.322,.096],[.296,.107],[.26,.11],[.222,.102],[.214,.09]),Gt(r,new Ti(s.map(([a,l])=>new Mt(a,l)),64),$y).rotation.x=Math.PI/2;for(let a of[.232,.238,.303])Te(r,gt,0,0,.106,a,.0019);Dt(r,ft,0,0,-.012,.216,.087),Dt(r,Xf,0,0,.037,.164,.012);for(let a of[.122,.135,.157])Te(r,ft,0,0,.043,a,.001);Dt(r,ft,0,0,.056,.081,.024),Te(r,_e,0,0,.087,.208,.012),Te(r,_t,0,0,.097,.213,.004),Dt(r,_e,0,0,.078,.075,.024);for(let a=0;a<5;a++){let l=a*Math.PI*.4,c=(d,f,p)=>[d*Math.sin(l)+f*Math.cos(l),d*Math.cos(l)-f*Math.sin(l),p];for(let d of Pt)Kt(r,_e,[[.052,.018,.017,.09],[.097,.023,.02,.105],[.17,.035,.015,.11],[.207,.047,.018,.096]].map(([p,x,m,g])=>[c(p,d*x-m,g-.031),c(p,d*x-m,g-.004),c(p,d*x-m*.75,g),c(p,d*x+m*.76,g),c(p,d*x+m,g-.005),c(p,d*x+m,g-.031)]));let[h,u]=c(.054,0,0);Dt(r,gt,h,u,.092,.012,.005),Dt(r,Xf,h,u,.095,.007,.004)}Xt(r);let o=fr(r,0,0,.101,.034);return Xt(o),tt(n,Xf,t*.838,.333,e+.132,.037,.124,.057,.014),i}var Ky=ue("Amber side marker",16085268,.24,.22,{clearcoat:1}),ja=-1.19,qf=1.73,Ss=2.13,No=.373,Nh=n=>Math.min(1,Math.max(0,n)),ni=n=>.917+.029*n-.1*Nh((ja-n)/.94)**1.7,Xi=n=>.905+.011*Math.exp(-((Math.abs(n)-1.4)**2)/.15)-.057*Nh((Math.abs(n)-1.65)/.48)**2,Uh=n=>Math.abs(Math.abs(n)-1.4)<=No+1e-5?.333+Math.sqrt(Math.max(0,No**2-(Math.abs(n)-1.4)**2)):.158,Fh=n=>.046*(1-n*n)+.015*Math.sin(Math.PI*n)**2,Yf=n=>Xi(n)-.067;function jy(n,t){let e=new Set([...ne(76,s=>xe(-Ss,Ss,s)),ja,qf,-Ss,Ss]);for(let s of[-1.4,1.4]){for(let o of ne(32,a=>Math.cos(Math.PI*a)))e.add(s+No*o);for(let o of Pt)e.add(s+o*(No+.008))}let i=[...e].sort((s,o)=>s-o),r=(s,o)=>[[.205,Uh(s)],[.023,Uh(s)],[.009,.22],[.019,.315],[.004,.52],[.001,.7],[0,ni(s)-.101],[.013,ni(s)-.082],[.018,ni(s)-.043],[.037,ni(s)-.014],[.067,ni(s)]].map(([a,l],c)=>[o*(Xi(s)-a),c<2?l:Math.max(Uh(s)+.001*c,l),s]);for(let s of Pt){let o=i.map(l=>r(l,s));Kt(n,gt,o.map(l=>l.slice(0,2))),Kt(n,t,o.map(l=>l.slice(1,7))),Kt(n,t,o.map(l=>l.slice(6))),Kt(n,gt,i.map(l=>[[s*(Xi(l)-.205),.15,l],[s*(Xi(l)-.205),Uh(l),l]]));for(let l of[-1.4,1.4])Kt(n,t,ne(40,c=>[[0,.023],[.004,.001],[.019,-.003],[.032,.005]].map(([h,u])=>{let d=l+(No+h)*Math.cos(Math.PI*c);return[s*(Xi(d)-u),.333+(No+h)*Math.sin(Math.PI*c),d]})));let a=(l,c,h)=>[s*(Xi(l)-h),c,l];for(let[l,c]of[[-.982,-.976],[.153,.124],[1.178,.974]]){let h=l>1;wt(n,gt,[a(l,ni(l),.064),a(l,ni(l)-.035,.018),a(l,ni(l)-.1,-.002),...h?[a(1.132,.644,-.003),a(1.034,.53,-.003)]:[],a(c,.38,.008),a(c,.22,.008)],.004)}for(let l of[-.021,1.012]){let c=ni(l)-.11;$t(n,gt,s*(Xi(l)-.004),c,l,.009,.033,.093),tt(n,t,s*(Xi(l)+.012),c,l,.039,.032,.185,.014),tt(n,_t,s*(Xi(l)+.031),c+.006,l,.004,.006,.158,.002)}wt(n,t,[a(-1.046,.196,.022),a(-.92,.187,-.006),a(.94,.187,-.006),a(1.054,.196,.024)],.027),wt(n,_t,[a(-1.01,.224,.002),a(0,.217,.003),a(1.01,.224,.002)],.005)}for(let s of Pt){let o=i.filter(a=>s<0?a<=ja:a>=qf);Kt(n,t,o.map(a=>ne(32,l=>{let c=l*2-1;return[c*Yf(a),ni(a)+Fh(c),a]})));for(let a of Pt)wt(n,gt,o.map(l=>{let c=a*(s<0?xe(.65,.885,(l+Ss)/(ja+Ss)):.71);return[Yf(l)*c,ni(l)+Fh(c)+.001,l]}),.0032)}k(n,gt,0,.157,0,1.4,.035,4.31)}function Qy(n,t,e){let i=o=>[.699+.016*Math.sin(Math.PI*o),1.389+.068*Math.sin(Math.PI*o)-.029*o,xe(-.351,.824,o)],r=(o,a,l)=>{let c=a?qf:ja,[h,u,d]=i(+a),f=Math.sin(Math.PI*l);return[o*(xe(Yf(c),h,l)+.027*f),xe(ni(c),u,l)+.057*f,xe(c,d,l)+(a?.055:-.039)*f]},s=(o,a)=>[a*o[0],o[1]+Fh(a),o[2]];Kt(n,e,ne(24,o=>ne(32,a=>s(i(o),a*2-1))));for(let o of[!1,!0]){let a=(l,c)=>{let h=s(r(1,o,c),l);return h[2]+=(o?1:-1)*.072*(1-l*l)*Math.sin(Math.PI*c),h};Kt(t,bs,ne(16,l=>ne(32,c=>a(c*2-1,xe(.057,.956,l)))));for(let[l,c]of[[0,.057],[.956,1]])Kt(n,ft,[l,c].map(h=>ne(32,u=>a(u*2-1,h))));if(o)for(let l=1;l<12;l++)wt(n,ft,ne(12,c=>a(c*1.8-.9,l/13)),9e-4);else for(let l of[-.36,.35])wt(n,ft,[[l-.322,.931,-1.15],[l,.946,-1.162],[l+.301,.946,-1.151]],.008)}for(let o of Pt){let a=ne(24,c=>{let[h,u,d]=r(o,!1,c),[f,p,x]=r(o,!0,c),m=_=>{let b=(_-d)/(x-d);return[xe(h,f,b)+o*.016*Math.sin(b*Math.PI)*c,xe(u,p,b)+.068*Math.sin(b*Math.PI)*c,_]},g=d+.07+.044*c**6+.048*(1-c)**12,y=x-.32+.089*c-.09*c**6-.064*(1-c)**9,M=.156-.078*c;return[m(d),m(g),m(M-.063),m(M+.063),m(y-.237*(1-c)-.029),m(y-.237*(1-c)),m(y),m(x)]});for(let c=0;c<7;c++)Kt(n,c===0||c===6?e:c===2||c===4?ft:bs,a.map(u=>u.slice(c,c+2)));for(let c of[0,7])wt(n,e,a.map(h=>h[c]),c?.024:.018);for(let c of[1,6])wt(n,ft,a.map(h=>h[c]),.016),wt(n,_t,a.map(h=>[h[c][0]+o*.014,...h[c].slice(1)]),.007);let l=ne(16,c=>{let[h,u,d]=i(c);return[o*h,u,d]});wt(n,e,l,.023);for(let c of[a[0].slice(1,7),a.at(-1).slice(1,7)])wt(n,ft,c,.016),wt(n,_t,c.map(([h,u,d])=>[h+o*.014,u,d]),.007);wt(n,ft,[[o*.815,.917,-.845],[o*.886,.954,-.849],[o*.989,.973,-.85]],.03),$t(n,ft,o*.982,.993,-.85,.13,.066,.091),$t(n,e,o*.982,1.009,-.859,.129,.061,.088),wt(n,ze,[[o*.923,.989,-.936],[o*1.038,.987,-.938],[o*1.101,.989,-.893]],.008),$t(n,_t,o*.982,.993,-.785,.106,.052,.024)}}function tv(n,t,e,i){let r=e>0,s=Ss*e,o=ni(s),a=Xi(s),l=f=>.289*Math.sqrt(Math.max(0,1-Math.abs(f)**4)),c=(f,p,x=0)=>{let g=.067*Nh((p-o+.098)/.098)**2+.022*Nh((.32-p)/.16);return[(a-g+x)*f,p,s+e*(l(f)*(1-.045*Math.cos(p*13))+x)]},h=ne(56,f=>Math.sin((f-.5)*Math.PI));Kt(n,t,h.map(f=>[.16,.192,.218,.27,.322,.391,.427,.476,o-.097,o-.066,o-.036,o].map(p=>c(f,p))));let u=(f,p)=>[f*(a-.067),o+Fh(f)-.034*p*p,s+e*l(f)*p*(1-.045*Math.cos(o*13))];Kt(n,t,h.map(f=>ne(10,p=>u(f,p)))),Kt(n,t,h.map(f=>[u(f,1),c(f,o)]));let d=(f,p,x,m,g,y)=>Kt(n,f,ne(30,M=>{let _=xe(p,x,M);return[c(_,m,y),c(_,g,y)]}));if(d(gt,-.987,.987,.151,.203,.005),r){d(_t,-.539,.539,.645,.658,.02),d(_t,-.922,.922,.272,.283,.014);for(let f of Pt)d(ei,f*.597,f*.875,.345,.382,.022);fr(n,0,.791,2.446,.064),me(n,"P A S S A T","#eceff3","transparent",-.501,.625,2.423,.198,.032),tt(n,gt,0,.526,2.432,.355,.185,.031,.014),tt(n,_t,0,.526,2.449,.319,.161,.009,.004),Gt(n,new we(.315,.156),new Jt({map:ev()}),0,.526,2.454);for(let f of[-.648,-.547])Dt(n,_t,f,.178,2.345,.046,.142),Dt(n,gt,f,.178,2.419,.037,.006);wt(n,gt,[c(-.584,.94,.007),c(-.57,.703,.009),c(-.519,.438,.011),c(-.412,.419,.01),c(0,.418,.01),c(.412,.419,.01),c(.519,.438,.011),c(.57,.703,.009),c(.584,.94,.007)],.004,48)}else{d(ft,-.564,.564,.549,.765,.009);for(let f=0;f<10;f++)d(gt,-.56,.56,.558+f*.021,.566+f*.021,.014);for(let f of[.554,.627,.697,.758])d(_t,-.566,.566,f,f+.015,.021);d(gt,-.864,.864,.231,.403,.013);for(let f=0;f<5;f++)d(ft,-.848,.848,.249+f*.031,.258+f*.031,.018);d(_t,-.845,.845,.391,.401,.026);for(let f of Pt){d(t,f*.504,f*.569,.224,.408,.03);let[p,x,m]=c(f*.711,.315,.023),g=re(n,"Fog lamp");g.position.set(p,x,m),g.rotation.y=Math.PI-f*.323,Dt(g,ft,0,0,0,.076,.025),Dt(g,ze,0,0,.013,.046,.008),xm(g)}fr(n,0,.659,-2.453,.092,Math.PI)}for(let f of Pt){let x=function(m,g,y,M,_,b){Kt(n,m,ne(28,T=>[M,_].map(E=>p(xe(g,y,T),E,b))))},p=(m,g,y)=>{let M=r?.376+.624*m:.55+.45*m,_=r?.903-.043*m+.014*Math.sin(Math.PI*m):.766+.013*Math.sin(m*Math.PI)-.025*m,b=r?.745-.061*Math.sin(m*Math.PI)+.009*m:.554+.084*m**1.7;return c(f*M,xe(b,_,g),y)};if(x(gt,0,1,-.05,1.04,.015),x(r?ei:ze,.008,.995,0,1,.019),r){x(i,.025,.974,.54,.925,.022),x(ze,.033,.531,.18,.428,.023),x(ei,.04,.49,.27,.29,.025),x(gt,.303,.311,.01,.99,.026);for(let m=0;m<3;m++)x(ei,.038,.943,.58+m*.119,.61+m*.119,.026)}else{x(ft,.024,.855,.115,.88,.023);for(let m of[.195,.563]){let g=p(m,.495,.029),y=re(n,"Headlamp");y.position.set(...g),y.rotation.y=Math.PI-f*(m<.3?.206:.44);let M=m<.3?.065:.061;Dt(y,ze,0,0,0,M,.022),Dt(y,_e,0,0,.012,M*.83,.004);for(let _=0;_<18;_++){let b=_*Math.PI/9;k(y,ze,Math.sin(b)*M*.574,Math.cos(b)*M*.574,.015,M*.134,M*.609,.003).rotation.set(.17,.12,-b)}Dt(y,ft,0,0,.018,M*.338,.006),$t(y,fi,0,0,.023,M*.25,M*.25,.012),xm(y,M)}x(Ky,.837,.994,.095,.76,.025),x(fi,.018,.855,.045,.113,.031),x(_t,0,.994,.926,1,.028)}}}function ev(){let n=kt(1024,512,(t,e,i)=>{let r=t.createLinearGradient(0,0,e,i);r.addColorStop(0,"#050609"),r.addColorStop(.76,"#202124"),r.addColorStop(1,"#101113"),t.fillStyle=r,t.fillRect(0,0,e,i),t.lineWidth=5,t.strokeStyle="#adb2b4",t.beginPath(),t.roundRect(4,4,e-8,i-8,21),t.stroke(),t.beginPath();for(let o=0;o<700;o++){let[a,l]=Ha(ve*o/700);t.lineTo(35+l*.221,111+(1280-a)*.221)}t.closePath(),t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#ffffff",t.stroke();function s(o,a,l,c,h){t.save(),t.font="bold 160px Arial",t.textAlign="center";let u=t.measureText(o);t.translate(a,l),t.scale(c/u.width,h/u.actualBoundingBoxAscent),t.fillStyle="#030407",t.fillText(o,-4,4),t.fillStyle="#abafb3",t.fillText(o,1,2),t.fillStyle="#ffffff",t.fillText(o,0,0),t.restore()}s("WISCONSIN",512,94,528,63),s("HURYDW",629,373,708,243),s("ROAD AMERICA",512,478,492,47);for(let o of[210,814])for(let a of[54,458]){let l=t.createRadialGradient(o-4,a-6,2,o,a,17);l.addColorStop(0,"#f1f1ef"),l.addColorStop(.62,"#93969a"),l.addColorStop(1,"#0b0d10"),t.fillStyle=l,t.beginPath(),t.arc(o,a,17,0,Math.PI*2),t.fill(),t.fillStyle="#575757",t.fillRect(o-7,a-2,14,4)}});return n.name="Wisconsin Road America HURYDW",n}function xm(n,t=.053){Gt(n,new or(t,.005,6,32),_t,0,0,.016)}function _m(n,t=!0){let e=new he;e.name="2013 Passat SE";let i=re(e,"Bodywork"),r=re(e,"Glass"),s=ue("Black pearl",n.color,.255,.69,{clearcoat:1,clearcoatRoughness:.107}),o=ue("Stop lamps",11337744,.17,.23,{emissive:5701893,clearcoat:1});Rr(e,n),jy(i,s),Qy(i,r,s);for(let c of Pt)tv(i,s,c,o);let a=Pt.flatMap(c=>Pt.map(h=>gm(e,c,h*n.base/2)));for(let c of i.children)c.isGroup&&Xt(c);Xt(i),Co(n,i,r);let l=um(e,n,t,o);return{root:e,wheels:a,hide:[r],dash:l,brake(c){o.emissive.setHex(c?16715792:5701893)}}}var Rn=1382432,Gn=12174282,vm=4211530,ym=new _n({color:2308425,roughness:.21,metalness:.22,side:De});function Fr(n,t,e,i,r,s,o,a,l){return Gt(n,new Ro(s,o,a,2,l),Pi(t),e,i,r)}function nv(n,t,e,i,r){let s=new he,o=Math.sign(t);n.add(s),s.position.set(t,i,e);let a=(c,h,u,d)=>Ot(s,c,[o*d,0,0],[o*(d+u),0,0],h),l=Gt(s,new Ti([[0,-.11],[i*.86,-.11],[i,-.086],[i,.086],[i*.93,.108],[i*.75,.116],[0,.11]].map(([c,h])=>new Mt(c,h)),40),Pi(1250328));l.rotation.z=Math.PI/2,a(Gn,i*.69,.014,.108),a(Rn,i*.6,.01,.122),a(Gn,i*.18,.025,.132);for(let c=0;c<r;c++){let h=c*2*Math.PI/r;k(s,Gn,o*.14,Math.cos(h)*i*.34,Math.sin(h)*i*.34,.018,i*.56,.042).rotation.x=h}return Xt(s),s}var iv={passat:[.76,.91,1.01,-1.17,1.72,-.31,.88,.772,.155,.22],atlas:[1.02,1.13,1.17,-1.26,2.37,-.5,2.04,.865,.108,.32],odyssey:[.78,1.01,1.11,-1.68,2.46,-.62,2.12,.846,.185,.16],element:[.89,1.02,1.02,-1.1,2.08,-.62,1.95,.914,.103,.42],camry:[.65,.84,.93,-1.15,1.62,-.33,.79,.761,.202,.16],tempo:[.63,.79,.85,-1.07,1.54,-.38,.78,.795,.165,.52],prizm:[.624,.77,.84,-1.013,1.44,-.384,.725,.784,.146,.117],crown:[.81,.86,.89,-1.07,1.43,-.55,.97,.873,.068,.18]},Vn=(n,t,e)=>n+(t-n)*e;function Un(n,t,e){let i=new Se,r=[],s=e[0].length;for(let o=1;o<e.length;o++)for(let a=1;a<s;a++){let l=o*s+a;r.push(l-s-1,l-s,l,l,l-1,l-s-1)}return i.setAttribute("position",new oe(e.flat(2),3)),i.setIndex(r),i.computeVertexNormals(),Gt(n,i,t)}var dr=(n,t)=>Array.from({length:n+1},(e,i)=>t(i/n));function Qa(n,t=.42,e=.12){return new _n({color:n,roughness:t,metalness:e,side:De})}var ws=Qa(Rn),Bh=Qa(vm),rv=Qa(12109520,.16,.4),sv=Qa(16418074),Ts=new Jt({color:16120575,side:De});function tl(n,t=!0){if(n.id==="passat")return _m(n,t);if(t)return mm(n);let{id:e,name:i,width:r,height:s,base:o,radius:a}=n,l=r/2,c=n.length/2,h=e==="element",u=e==="atlas",d=e==="odyssey",f=e==="camry",p=e==="tempo",x=e==="crown",m=p||x,g=e==="passat",y=s>1.6,M=Qa(n.color,.24,.31),_=new he,b=new he,T=new he,E=[];_.add(b,T);let[C,v,S,w,L,P,D,F,N,G]=iv[e],O=l*F,K=y?.237:.164,lt=X=>Vn(v,S,(X-w)/(c-w)),et=X=>X<w?Vn(v,C,((w-X)/(w+c))**(x?1.2:1.8)):lt(X),mt=X=>l-N*Math.max(0,1-(c-Math.abs(X))/(x?.23:.52))**2,Et=a+.049,Ht=X=>Math.sqrt(Math.max(0,Et**2-(Math.abs(X)-o/2)**2)),Ct=X=>Math.abs(Math.abs(X)-o/2)>Et?K:a+Ht(X);Rr(_,n),k(b,Rn,0,K+.025,0,r-.56,.08,n.length-.14);let V=new Set([...dr(44,X=>Vn(-c,c,X)),w,L,-c,c]);for(let X of[-o/2,o/2]){for(let Z of dr(24,it=>Et*Math.cos(it*Math.PI)))V.add(X+Z);for(let Z of[-1,1])V.add(X+Z*(Et+.012))}let rt=[...V].sort((X,Z)=>X-Z);for(let X of[-1,1]){let Z=(nt,dt,bt)=>[X*(mt(nt)-dt),bt,nt],it=rt.map(nt=>{let dt=Ct(nt),bt=et(nt),I=bt-(x?.044:.083);return[Z(nt,.25,dt),Z(nt,.017,dt),Z(nt,.006,Vn(dt,I,.17)),Z(nt,.014,Vn(dt,I,.58)),Z(nt,0,I),Z(nt,.015,bt-.034),Z(nt,.059,bt)]});Un(b,ws,it.map(nt=>nt.slice(0,2))),Un(b,h?Bh:M,it.map(nt=>nt.slice(1,4))),Un(b,M,it.map(nt=>nt.slice(3))),Un(b,ws,rt.map(nt=>[Z(nt,.25,K),Z(nt,.25,Ct(nt))]));for(let nt of[-o/2,o/2]){let dt=h?.085:u?.047:.023;Un(b,h?Bh:u?ws:M,dr(28,bt=>{let I=bt*Math.PI;return[[0,.016],[.4,-.014],[1,.011]].map(([A,H])=>Z(nt+(Et+dt*A)*Math.cos(I),H,a+(Et+dt*A)*Math.sin(I)))})),E.push(nv(_,X*(l-.125),nt,a,x?16:p?8:u?10:f?7:5))}let z=m?.54:y?.39:.32;Un(b,h?Bh:m||u?ws:M,rt.filter(nt=>Math.abs(nt)<o/2-Et).map(nt=>[Z(nt,.013,z-.04),Z(nt,-.006,z),Z(nt,.012,z+.032)]));for(let nt of[w+.23,G,...p?[]:[o/2-.32]]){let dt=Math.abs(nt)>o/2-Et?a+Ht(nt):K+.07;Un(b,ws,[[nt-.005,nt+.005].map(bt=>Z(bt,-.002,dt)),[nt-.005,nt+.005].map(bt=>Z(bt,-.002,lt(nt)-.061))])}for(let nt of p?[G-.16]:[G-.16,d?G+.17:o/2-.49])$t(b,Rn,X*(l-.008),lt(nt)-.135,nt,.017,.031,.102),Fr(b,m||d?Gn:M,X*l,lt(nt)-.126,nt,.039,.029,.169,.014);d&&k(b,Rn,X*(l-.005),.952,1.61,.012,.026,.92);let pt=w+(d?.59:.34),ot=lt(pt);Ot(b,Rn,[X*(l-.088),ot,pt],[X*(l+.075),ot+.094,pt],.029),$t(b,h||m?Rn:M,X*(l+.099),ot+.099,pt,.134,.069,.092),$t(b,Gn,X*(l+.099),ot+.099,pt+.057,.111,.051,.039)}let ct=X=>(1-X*X)*(x?.016:.038);for(let X of[-1,1]){let Z=X>0;Un(b,M,rt.filter(it=>Z?it>=L:it<=w).map(it=>dr(16,z=>{let pt=2*z-1;return[pt*(mt(it)-.059),et(it)+ct(pt),it]})))}let Rt=[0,.055,.27,.55,.78,.9,.96,1],It=s-.054,jt=(X,Z,it)=>{let z=Vn(Z?L:w,Z?D:P,it)+(Z?1:-1)*Math.sin(it*Math.PI)*(y?.044:.087);return[X*Vn(mt(Z?L:w)-.059,O,it),Vn(lt(Z?L:w),It,it),z]};for(let X of[!1,!0]){let Z=Rt.map(it=>dr(16,z=>{let pt=2*z-1,[ot,nt,dt]=jt(1,X,it);return[pt*ot,nt+ct(pt),dt+(X?1:-1)*(1-pt*pt)*Math.sin(Math.PI*it)*.071]}));Un(T,ym,Z),Un(T,M,Z.slice(-2).map(it=>it.map(([z,pt,ot])=>[z,pt,ot+(X?.003:-.003)])))}Un(T,M,dr(12,X=>dr(16,Z=>{let it=2*Z-1;return[O*it,It+ct(it)+Math.sin(X*Math.PI)*(s-It-ct(0)),Vn(P,D,X)]})));for(let X of[-1,1]){let Z=Rt.map(z=>{let[pt,ot,nt]=jt(X,!1,z),[dt,bt,I]=jt(X,!0,z),A=$=>{let Ft=($-nt)/(I-nt);return[Vn(pt,dt,Ft),Vn(ot,bt,Ft)+Math.sin(Math.PI*Ft)*z*(s-It-ct(0)),$]},H=G-.068*z,J=y?Vn(L-.22,D-.13,z):Vn(L-.46,D-.16,z),st=[A(nt),A(nt+.069),A(H-.048),A(H+.048)];if(y||x){let $=h?1.05:x?.71:1.27;st.push(A($-.04),A($+.04))}return st.push(A(Math.max(st.at(-1)[2]+.035,J)),A(I)),st});for(let z=1;z<Z[0].length;z++){let pt=z===1||z===Z[0].length-1;Un(T,pt?M:z%2?ws:ym,Z.map(ot=>ot.slice(z-1,z+1)))}let it=h||p?Rn:Gn;for(let z of[Z[0],Z.at(-1)])Ot(T,it,z[0],z.at(-1),.012);for(let z=1;z<Rt.length;z++)for(let pt of[0,-1])Ot(T,M,Z[z-1].at(pt),Z[z].at(pt),.019);if(u||d){Ot(T,Rn,[X*(O-.09),s+.037,P+.1],[X*(O-.09),s+.037,D-.11],.024);for(let z of[P+.13,D-.14])k(T,Rn,X*(O-.09),s,z,.058,.107,.085)}}let Ae=new Jt({color:9965852,side:De});for(let X of[-1,1]){let Z=X>0,it=Z?S:C,z=mt(c),pt=(bt,I,A=0)=>[bt,I,X*(c+A)];Un(b,M,dr(16,bt=>{let I=2*bt-1;return[pt(I*(z-.017),K),pt(I*z,it-(x?.044:.083)),pt(I*(z-.015),it-.034),pt(I*(z-.059),it+ct(I))]}));let ot=K+(x?.21:.134);if(!x)for(let bt of[-1,1])Un(b,h?Bh:M,dr(10,I=>{let A=c-.38*I,H=mt(A),J=ot;return[[bt*(H-.012),J-.115,X*A],[bt*(H+.012),J-.079,X*A],[bt*(H+.013),J+.082,X*A],[bt*(H-.008),J+.129,X*A]]}));if(Fr(b,x?Gn:h?vm:M,0,ot,X*(c-.112),r-N*.68,x?.141:.247,.327,Math.min(.119,N*.76)),(m||h)&&Fr(b,Rn,0,ot,X*(c-.062),r-N*.58,.052,.246,.024),!Z){let bt=x?.258:u?.267:h?.205:p?.059:d?.118:.149,I=z*(x?.92:u?1.17:d?.86:f?.73:.98),A=it-.127;if(Fr(b,Rn,0,A,-c-.007,I,bt,.043,.02),x){for(let J=-10;J<=10;J++)k(b,Gn,J*.041,A,-c-.033,.012,bt,.015);Ot(b,Gn,[0,it,-c+.11],[0,it+.105,-c+.11],.01)}let H=x?2:u?3:g?4:1;for(let J=0;J<H;J++)k(b,Gn,0,A+bt*(H===1?.32:J/(H-1)-.5),-c-.035,I,u||d?.036:.014,.012);Fr(b,Rn,0,ot,-c-.05,r*(g?.79:f?.52:.64),u?.144:.088,.031,.015);for(let J of[-1,1])k(b,Gn,0,ot+J*.017,-c-.068,r*.46,.005,.01)}for(let bt of[-1,1]){let I=Z?h?.83:f?.31:d?.38:u?.39:p?.32:.45:u?.585:f?.37:d?.435:.49,A=Z?d?.22:p?.119:.165:u||h||x?.174:f?.104:.126,H=x||h||u||p?0:f||d?.065:.03,J=x?.075:g||f?.33:.218,st=($,Ft,Tt,qt)=>{let Qt=[[I*z,0,0],[z-.04,0,.75],[z+.009,.043,.87],[mt(c-J)+.004,J,1]];Un(b,$,Qt.map(([yt,Ut,se])=>[Ft,Tt].map(te=>[bt*(yt+qt*se),it-.054+H*(se-.6)-A*te*(se===1?.58:1),X*(c-Ut+qt)])))};if(st(ws,-.069,1.07,.009),st(Z?Ae:rv,0,1,.014),Z&&u?(st(Ts,.24,.38,.018),st(Ts,.62,.73,.018)):Z&&d?st(Ts,.14,.48,.018):!Z&&g?st(Ts,.72,.82,.018):st(Z?Ts:sv,Z?.56:.88,Z?.73:1,.018),Z){if(h){let $=jt(bt,!0,.03),Ft=jt(bt,!0,.91);Ot(T,Ae,$,Ft,.071),Ot(T,Ts,jt(bt,!0,.35),jt(bt,!0,.48),.073)}if(x)for(let $ of[.55,.7,.85])k(b,Gn,bt*z*$,it-.135,c+.024,.012,.171,.016);(u||bt<0)&&Ot(b,Rn,[bt*l*.6,K,.95*c],[bt*l*.6,K,c+.052],.046),k(b,11733261,bt*l*.66,ot,c+.054,.16,.026,.013)}else for(let $ of[.24,.68]){let Ft=bt*z*Vn(I,.95,$);Fr(b,Ts,Ft,it-.109+H*($-.6),-c-.022,z*(1-I)*.344,A*.49,.025,.012)}}let nt=u||g?"VW":h||d?"H":m?"Ford":"T",dt=it-.123;$t(b,Gn,0,dt,X*(c+.046),.076,.055,.019),me(b,nt,"#15171a","transparent",0,dt,X*(c+.067),.108,.064).rotation.y=Z?0:Math.PI}(u||d||g)&&Fr(b,Gn,0,S-.202,c+.027,mt(c)*(u?1.84:.95),u?.035:.017,.023,.008),(p||f)&&k(b,Ae,0,S-.11,c+.008,mt(c)*.94,.083,.037),y&&(Fr(T,M,0,It+.009,D+.063,O*2,.059,.19,.025),Ot(T,Rn,[0,S+.065,L+.047],[.47,S+.104,L+.033],.014)),k(T,Ae,0,It-.021,D+.065,.35,.024,.026);let B=S-.314;return k(b,Rn,0,B,c+.059,.395,.18,.025),me(b,n.plate||"WI  "+n.year,"#18253c","#f5f5ef",0,B,c+.074,.36,.146),me(b,i.split(" ").slice(1).join(" ").toUpperCase(),"#ffffff","transparent",-.46,S-.25,c+.018,x?.48:.259,.046),Xt(b),Xt(T),Co(n,b,T),{root:_,wheels:E,hide:[T],brake(X){Ae.color.setHex(X?16724004:8918048)}}}var qi=14337706,Ui=11704448,Fo=16772305,Yi=3157810,Oh=15308089,kh=new Jt({color:16772543}),Mm=new Jt({color:14808063});function ov(n,t){let e=(i,r,s,o,a,l)=>k(n,l,i,a/2,r,s,a,o);for(let[i,r,s,o]of Af)e(i,r,s,o,5.5,Math.abs(i)<5?qi:Ui);k(n,Ui,-11,5.925,-28,114,.85,48),k(n,Ui,-11,7.275,-38,114,1.85,28);for(let i of[-1,1])for(let r=0;r<5;r++){if(r===1)continue;let s=i>0?46.05:-72.55,o=-6-r*10;k(n,qi,s,i>0?3.15:5,o,.24,i>0?6.3:10,1.05),r!==0&&(k(n,Yi,s+i*.16,1.28,o-3,.15,2.55,2.35),k(n,Fo,s+i*.34,2.73,o-3,.53,.14,2.66))}for(let i=0;i<8;i++){let r=40-i*13;k(n,qi,r,4,-52.12,.73,8,.34),k(n,Yi,r-3,1.36,-52.08,2.5,2.72,.18),k(n,Fo,r-3,2.86,-52.29,2.8,.18,.62)}k(n,11439475,-61,8.75,-27,23,6.5,54),k(n,qi,-41,6.8,-27,14,2.6,44);for(let i=0;i<4;i++)k(n,qi,0,4+i*.48,-3.96,29,.14,.1);k(n,qi,0,7.65,-2,10,7.9,5),k(n,Fo,0,11.62,-2,10.2,.22,5.2);for(let i of[-1,1]){let r=i*24;e(r,-3,20,4,8.1,qi),k(n,Fo,r,8.1,-3,20.2,.22,4.1);for(let s=-1;s<=1;s++){let o=r+s*6.4;k(n,9465689,o,4,-.94,5.45,6.3,.17),k(n,qi,o,4,-.83,4.77,5.6,.14),k(n,13138754,o+2.98,4,-.89,.52,6.35,.24),k(n,kh,o+2.98,4,-.7,.2,1.2,.22)}me(n,i<0?"Take Five":"ZAFFIRO\u2019S","#302f32","#ead4ac",r,5.3,.12,4,1.3),i<0&&me(n,"SuperScreen DLX","#341c21","#d7bfa4",r,7.63,-.64,7,.84),k(n,9451564,r,.53,-.24,13,1,.7);for(let s=0;s<7;s++){let o=r+(s-3)*1.77;k(n,Fo,o,2.2,-.28,1.72,2.5,.54),k(n,Yi,o,2.2,.01,1.43,2.09,.07);let a=t[(i<0?0:7)+s];Gt(n,new we(1.32,1.98),new Jt({map:a}),o,2.2,.06),Ot(n,Yi,[o,3.6,-.9],[o,3.8,.21],.045),$t(n,Yi,o,3.77,.21,.18,.09,.18)}for(let s=0;s<3;s++)k(n,Ui,i*4,7+s*1.4,.56,2,.28,.16);for(let s=0;s<6;s++)$t(n,s%2?6584631:4413483,i*(6+s*1.32),.62,-.9,.95,.48+s%3*.23,1);Ot(n,Ui,[i*4,0,1.6],[i*4,.85,1.6],.56),$t(n,6320184,i*4,.98,1.6,.66,.4,.66),k(n,kh,i*3.65,2.55,.63,.3,1.2,.22)}for(let i of[-1,1])for(let r=0;r<5;r++){let s=i*(6+r*1.56);k(n,3030336,s,1.69,-3.89,1.49,3.31,.12),k(n,Ui,s,1.44,-3.79,1.51,.065,.1)}k(n,Fo,0,5.28,1.54,13.6,1.72,4.35),k(n,new Jt({color:14908192}),0,5.28,3.75,13.4,1.49,.12);for(let[i,r,s,o,a]of[["MARCUS",10.21,.61,5.6,1.32],["SOUTH",8.78,.61,5.6,1.65],["SHORE",7.4,.61,5.6,1.65],["CINEMA",5.28,3.84,5.7,1.47]]){let l=kt(768,192,(c,h,u)=>{c.textAlign="center",c.font="900 167px Arial",c.shadowColor="#8c150f",c.shadowBlur=10,c.shadowOffsetY=6,c.fillStyle=i==="CINEMA"?"#fff9e9":"#ff3927",c.fillText(i,h/2,150,h-24)});Gt(n,new we(o,a),new Jt({map:l,transparent:!0}),0,r,s)}}function av(n,t,e){let i=new _n({color:4474193}),r=hr.map(({kind:s,x:o,z:a,radius:l,height:c})=>{let h=new he,u=[],d=[],f=s==="lot"?0:.12;if(n.add(h),h.position.set(o,f,a),Ot(h,Yi,[0,0,0],[0,c-f,0],s==="sign"?l:.09),s==="sign"){let p=me(h,"\u267F","white","#153675",0,2.6,.09,.48,.68);p.material.side=De}else if(s==="globe")Ot(h,Yi,[0,0,0],[0,.82,0],l),u.push($t(h,kh,0,6.01,0,.35,.49,.35)),$t(h,Yi,0,6.5,0,.1,.12,.1),d.push(t(o,6.13,a+.36,5,16760690));else{Ot(h,Ui,[0,0,0],[0,.92,0],l),k(h,Yi,0,11,0,2.7,.1,.1);for(let p of[-1,1])k(h,Yi,p*1.18,11,0,.75,.27,.52),u.push(k(h,Mm,p*1.18,10.84,0,.72,.07,.5)),d.push(t(o+p*1.18,10.78,a,5,12311551))}return{pivot:h,bulbs:u,glows:d,base:f,down:!1}});return({fallen:s})=>{let o=!1;r.forEach((a,l)=>{let{pivot:c,bulbs:h,glows:u,base:d,down:f}=a,p=s[l],{kind:x,radius:m}=hr[l];if(!f&&!p)return;if(f!==!!p&&(a.down=!!p,h.length)){for(let M of h)M.material=p?i:x==="lot"?Mm:kh;for(let M of u)M.visible=!p;o=!0}let g=p?.tilt??0,y=p?.angle??0;if(c.quaternion.setFromAxisAngle(new U(Math.cos(y),0,-Math.sin(y)),g),x==="lot"){let M=Math.atan2(Math.sin(2*y),Math.cos(2*y))/2;c.rotateY(M*g/(Math.PI/2))}c.position.y=d+Math.sin(g)*(x==="globe"?.35:m)}),o&&e(s)}}function bm(n){let t=$p(n),e=jp(n),i=new he,r=Re(712);n.add(i),k(i,7833670,0,-.3,0,1800,.45,1800);let s=kt(512,512,(p,x,m)=>{p.fillStyle="#898681",p.fillRect(0,0,x,m);for(let g=0;g<62e3;g++)p.fillStyle=g%2?"#241f2530":"#fff6e42a",p.fillRect(r()*x,r()*m,2,2);for(let g=0;g<13;g++){let y=r()*x,M=r()*m;p.strokeStyle="#39333088",p.lineWidth=1+r()*2,p.beginPath(),p.moveTo(y,M);for(let _=0;_<22;_++)p.lineTo(y+=r()*15-6,M+=r()*12-2);p.stroke()}});s.wrapS=s.wrapT=fn,s.repeat.set(1/18,1/18);let o=new ho(cr.map(([p,x])=>new Mt(p,-x)));Gt(i,new Pa(o),new Tn({map:s})).rotation.x=-Math.PI/2;let a=15657178,l=new Jt({map:kt(256,128,p=>{p.filter="blur(7px)",p.fillStyle="#241e1acc",p.fillRect(9,9,238,110)}),transparent:!0,depthWrite:!1});function c(p,x,m,g,y){Gt(i,new we(g,y),l,p,x,m).rotation.x=-Math.PI/2}c(.85,.137,1.68,15,4.4);for(let p of[-1,1])c(p*24,.122,.95,16,2.65),c(p*5.6,.136,5,1.02,.87),c(p*10,.122,0,9,3);for(let p=0;p<cr.length;p++){let[x,m]=cr[p],[g,y]=cr[(p+1)%cr.length];k(i,Ui,(x+g)/2,.06,(m+y)/2,Math.hypot(g-x,y-m),.18,.26).rotation.y=Math.atan2(m-y,g-x)}for(let[p,x,m,g]of Wa)k(i,Ui,p,.055,x,m,.18,g),k(i,8557133,p,.15,x,m-.45,.04,g-.45);for(let p of[-1,1]){k(i,qi,p*21,.052,1.68,26,.13,5),k(i,Oh,p*21,.09,4.22,26,.17,.14);for(let x=0;x<=6;x++)k(i,Oh,p*(8+x*4),.006,7.5,.13,.012,6.3);for(let x=0;x<12;x++)k(i,Oh,p*(8.83+x*.015),.008,4.8+x*.48,1.8,.012,.094).rotation.y=p*.6}k(i,qi,0,.06,3,16,.14,6),k(i,Oh,0,.07,6,16,.16,.17);for(let p=0;p<5;p++){let x=34+p*18;for(let m=-65.5;m<=26;m+=3)x+6>80-m*.56||Math.abs(m)<5||(k(i,a,m,.004,x,.098,.008,11).rotation.y=-.31)}for(let[p,x,m]of[[-215,-86,-40],[-215,-86,-22],[-215,-86,-4],[-215,-86,14],[-121,-86,76],[-121,-86,94],[-121,-86,112]]){for(let g=p;g<=x;g+=3)k(i,a,g,.004,m,.093,.008,11);k(i,a,(p+x)/2,.005,m,x-p,.01,.1)}for(let[p,x,m,g]of wf){let{root:y}=tl({...So(m),color:g},!1);y.position.set(p,0,x),y.rotation.y=(m%2?Math.PI:0)+(x>20?-.31:0),n.add(y)}let h=Array.from({length:14},(p,x)=>Jp(x));ov(i,h);let u=new he;n.add(u),Zp(u,h),Xt(u),n.userData.updateDoors=Yp(n);let d=[];function f(p,x){d.push({x:p,z:x,h:6+r()*11,tint:.035+r()*.035})}for(let p=0;p<180;p++)f(r()*340-252,-73-r()*11),f(24-p*.55,78+p*.31+r()*14),f(129+r()*25,r()*360-180);for(let p=0;p<35;p++)f(71+r()*5,r()*102-62);for(let p=0;p<8;p++)f(-110-p*14,35);Bf(n,d,()=>0);for(let p of[96,116]){k(i,8618627,p,-.05,0,17,.12,850);for(let x=-200;x<200;x+=11)k(i,a,p,.02,x,.15,.02,4)}for(let p=0;p<4;p++)k(i,Ui,-170-p*38,4,101,32,8,43);return k(i,Ui,-256,5,0,36,10,135),Xt(i),n.userData.updatePosts=av(n,e,Kp(i)),t}var Sm=16740352,Mn=1119519,Zf=4212304;function wm(n=!1,t=!1,e=16740352){let i=new he,r=new he,s=new he;i.add(r,s);let o=n?.43:.92;for(let l of[-1,1]){let c=l*.135,h=[c,n?.13:.51,n?.25:.042],u=[c,.09,n?-.21:l*.08];Ot(r,Mn,[c,o,0],h,.104),Ot(r,Mn,h,u,.087),$t(r,Zf,...h,.101,.107,.108),k(r,Mn,c,.067,u[2]+.046,.17,.125,.31),k(r,e,c,.044,u[2]+.046,.176,.022,.317)}let a=new he;a.position.y=o,i.add(a),a.rotation.x=n?.32:.015,$t(a,Mn,0,.209,0,.245,.345,.162),$t(a,e,0,.36,0,.269,.214,.179),k(a,Mn,0,.15,0,.436,.068,.31);for(let l of[-1,1]){let c=[l*.242,.418,0],h=[l*.307,.16,.107],u=[l*.127,.125,.27];if(n&&(h[1]=.237,h[2]=.23,u[1]=.13,u[2]=.44),t&&l===1){s.position.set(...c),a.add(s),Ot(s,e,[0,0,0],[.24,.08,0],.082),Ot(s,Mn,[.24,.08,0],[.32,.375,.05],.065),$t(s,e,.32,.402,.05,.068,.105,.07);continue}Ot(a,e,c,h,.083),$t(a,e,...c,.089,.089,.092),Ot(a,Mn,h,u,.071),$t(a,Mn,...u,.073,.069,.09)}$t(a,Mn,0,.561,0,.126,.12,.12),$t(a,e,0,.719,.014,.166,.192,.175),$t(a,Mn,0,.724,.052,.17,.115,.168),$t(a,2576489,0,.743,.082,.151,.065,.145),$t(a,e,0,.623,.094,.137,.064,.111);for(let l of[-1,1])$t(a,Mn,l*.16,.703,0,.037,.08,.073);return k(a,Mn,0,.898,.018,.055,.024,.126),n&&(k(a,Zf,0,.114,.5,.285,.13,.28),Ot(a,Mn,[0,.11,.55],[0,.11,.79],.056)),Xt(r),Xt(a),Xt(s),{g:i,arm:s,body:a}}function Tm(n,t,e){let i=e.id==="redbull"?1061783:Sm,r=new he;_s(r,de(ti,Ch)),n.add(r);let s=wm(!1,!0,i);r.add(s.g);let o=new he;r.add(o),Ot(o,Mn,[0,.1,0],[0,2.16,0],.028),k(o,Mn,0,2.22,0,1.17,.81,.07);let a=[(e.number||81)+"  PIT","STOP","GO"].map((u,d)=>me(o,u,"#fff",["#dc5300","#c91319","#008e46"][d],0,2.22,.04,1.04,.65)),l=new he;r.add(l),k(l,Zf,0,.05,-2.82,.45,.09,.86),Ot(l,Mn,[0,.075,-3.07],[.5,1.02,-4.23],.047);for(let u of[-.24,.24])Ot(l,Mn,[u-.055,.104,-3],[u+.055,.104,-3],.106);let c=k(l,Sm,0,.08,-2.54,.38,.06,.24),h=t.wheels.map(u=>{let d=wm(!0,!1,i),f=u.clone(),{x:p,z:x}=u.position,m=Math.sign(p);return d.g.rotation.y=-m*Math.PI/2,r.add(d.g,f),{crew:d,spare:f,wheel:u,x:p,z:x,side:m}});return u=>{if(u.flight){r.visible=!1;return}let d=u.player,f=Cn(d.s)-ti,p=Ph(u);if(r.visible=u.inPit&&Math.abs(f)<175,!r.visible){for(let{wheel:y,x:M,z:_}of h)y.position.set(M,y.position.y,_);return}let x=u.serviced?Ee(f/5):0,m=u.serviced?1:p?Ee((p-3.15)/.85):Ee((f+.65)/1.35);s.g.position.set(.63+1.96*m,0,-4.4),s.arm.rotation.z=m?1.15:p?.64:Math.sin(u.time*7)*.85+.44,o.position.set(2.58*m,0,-4),a.forEach((y,M)=>y.visible=M===(u.serviced?2:p||f>-3?1:0));let g=Ee((p-.08)/.44)*(1-Ee((p-3.1)/.46));t.root.position.y+=g*.14,c.position.y=.08+g*.14,l.position.x=2.57*Ee((m-.32)/.68),l.position.z=(u.spec.year?2.54-u.spec.length/2:0)-.58*(1-Ee(p/.25)+Ee((p-3.41)/.25));for(let[y,{crew:M,spare:_,wheel:b,x:T,z:E,side:C}]of h.entries()){let v=y===u.troubleWheel?p:u.service,S=Ee((p-.65)/.74),w=u.serviced?1:Ee((p-1.39)/.84),L=Ee((v-2.23)/.78),P=S-L;M.g.position.set(C*(1.64+.58*P+.66*m),0,E+.06),M.body.rotation.x=.32+.19*P-.24*m,b.position.x=T+C*.66*P;let D=1.02*Math.min(w,1-w);b.position.z=E+Math.sign(E)*(w<.5?D:-D),_.position.set(T+C*.66,b.position.y+.14*g,E+Math.sign(E)*(w<.5?D-1.02:1.02-D)),_.rotation.x=w*2.76,_.visible=x<.9}}}var As=1800,Jf=ve/As;function Em(n,t,e){let i=Array.from({length:As},(r,s)=>{let o=Math.abs(de(s*Jf).k);return Math.min(n,Math.sqrt(t/(o+1e-4)))});for(let r=As*2-1;r>=0;r--)i[r%As]=Math.min(i[r%As],Math.sqrt(i[(r+1)%As]**2+Jf*2*e));return r=>i[Math.floor(dn(r)/Jf)%As]}var lv=Em(91,54,22),Es=n=>1+[22,32,43,53,63,74,84].filter(t=>n>t).length;function Bo(n){let t=Es(n);return ee((n-[0,22,32,43,53,63,74,84][t-1])/(t===1?22:10),0,1)}function Br(n){let t=Math.floor(n*1e3);return Math.floor(t/6e4)+":"+String(Math.floor(t/1e3)%60).padStart(2,"0")+"."+String(t%1e3).padStart(3,"0")}function Am(n,t,e){return{s:n,x:t,pace:e,v:0,side:0,lightUntil:0,skid:0,slip:0,steer:0,finish:0,braking:!1,wear:0,damage:0,crash:0,cooldown:0,surface:""}}function $f(n){let t=Math.asin(ee(n.side/Math.max(.01,n.v),-1,1));n.heading=Math.cos(n.heading)<0?Math.PI-t:t}function Cm(n,t){return n.free?t.braking:(t===n.player?n.inPit:t.inPit)?n.time%.6<.3:n.spec.year?t.braking:t.v>1&&n.time<t.lightUntil&&n.time%.36<.18}function Rm(n,t,e){n.cooldown>0||(n.impactSide=t,n.cooldown=1.6,n.damage=ee(n.damage+e*.27,0,1),n.wear=ee(n.wear+e*.07,0,1),n.v*=1-.66*e,n.side=-t*Math.min(n.v*.65,3+e*6),$f(n),n.slip=n.skid=0,n.crash=e>.55?1.35:0)}var cv={easy:{follow:.9,stability:5,slide:.23},normal:{follow:.6,stability:4.5,slide:.65},hard:{follow:0,stability:0,slide:1}};function hv(n,t){let e=Math.abs(n.x),i=En(n.s),r=a=>ee(.5+(e-a)/t.width,0,1),s=r(i),o=s&&Pr(dn(n.s),Math.sign(n.x))?r(11):0;return n.surface=o>.5?"Gravel":s>.5?"Grass":"",{loose:s,gravel:o,grip:1-.48*s-.18*o}}function uv(n,t,e,i,r,s,o,a,l){let{loose:c,gravel:h}=a,u=(1-.19*n.wear)*a.grip,d=!!s.year,f=n.v,p=(d?12*s.grip+9e-4*f*f:31+.009*f*f)*u,x=t*f*f*Math.cos(l)/ee(1-n.x*t,.75,1.35),m=.42+.34*ee((16-f)/8,0,1),g=Math.min(f*f*m/s.base,d?15:o.follow?37+.004*f*f:40+.009*f*f),M=(1-ee((24-f)/10,0,1)*Math.abs(n.steer))*(o.follow*x-o.stability*n.side*Math.cos(l)),_=ee(n.steer*g+M,-g,g),b=p*(i?.92:1),T=ee(_,-b,b),E=n.steer*Math.min(1,f*f*.42/(s.base*b));_h(n,E,e,i,o.slide,r);let C=ee(T+f*n.slip*.85,-p,p),v=Math.max(0,Math.abs(_)-b),S=(c*.35+h*.48)*Math.max(0,f-4);n.v=Math.max(0,f-r*(S+v*.09+Math.abs(n.slip)*f*.24)),n.heading=l+(C-x)*r/Math.max(f,1),n.side=n.v*Math.sin(n.heading),n.x+=n.side*r,n.wear=Math.min(1,n.wear+n.v*r/ve*(.115+.003*Math.abs(C)+.46*Math.abs(n.slip)+.014*v+c*.47));let w=Math.sign(n.x),L=mn(n.s,w)-s.width/2-.12;if(Math.abs(n.x)>L){let P=ee((Math.abs(n.side)+n.v*.23)/22,.09,1);Rm(n,w,P),n.x=w*(L-.08),n.side*w>0&&(n.side=0,$f(n))}}var zh=class{constructor(t,e=yn,i="normal",r=Math.random){this.random=r,this.penalty=0,this.requiredStop=!1,this.brokenMarkers=new Map,this.difficulty=i,this.spec=e,this.target=e.year?Em(e.top*.94,11*e.grip,11*e.braking):lv,this.race=t,this.started=!t,this.wrongWay=!1,this.pitRequested=!1,this.inPit=!1,this.service=0,this.serviced=!1,this.stops=0,this.delay=0,this.lastStop=0,this.player=Am(t?-64:0,t?ms:0,1),this.bots=t?Array.from({length:7},(s,o)=>Am(-(o+1)*8,o%2?ms:-ms,.962-o*.024)):[],this.time=0,this.splits=[],this.lapStart=0,this.last=0,this.flash=""}togglePit(){this.inPit||(this.pitRequested=!this.pitRequested)}get rank(){return this.bots.filter(t=>this.ended?t.finish&&t.finish<this.player.finish:t.s>this.player.s).length+1}get lap(){return this.splits.length+1}get ended(){return!!this.player.finish}update(t,e){if(this.ended)return;this.time+=t;let i=this.player,r=i.s,s=this.spec,o=!!s.year,{k:a,dir:l}=de(i.s),c=e.gas&&!e.brake,h=Cn(i.s);i.cooldown=Math.max(0,i.cooldown-t),i.crash=Math.max(0,i.crash-t),i.heading==null&&$f(i),Math.cos(i.heading)>.5&&im(this,h),i.braking=!!e.brake;let u=this.inPit?{grip:1}:hv(i,s),d=this.inPit?0:i.heading,f=(.65+.35*u.grip)*s.power*(1-.79*(i.v/s.top)**2)*(1-.32*i.damage),p=u.grip*(o?13*s.braking:30+5*i.v/93)*(1-.22*i.wear),x=i.v,m=i.crash?-12:c?f:e.brake?-p:o?-1.15-i.v*.02:-3.7-i.v*.035;i.v=ee(i.v+(m-l.y*10*Math.cos(d))*t,0,s.top*(1-.195*i.damage)),i.steer+=((i.crash?0:e.steer)-i.steer)*(1-Math.exp(-t*9)),this.inPit?(i.heading=0,i.surface="",i.slip=i.skid=0,sm(this,h,t,e,x)):uv(i,a,c,e.brake,t,s,cv[this.difficulty],u,d);let g=i.reverse?-i.v:i.v*Math.cos(i.heading);if(this.wrongWay=!this.inPit&&g<-(this.wrongWay?.2:1),!o&&x-i.v>t&&(i.lightUntil=this.time+.25),i.s+=g*t/ee(1-i.x*a,.75,1.35),this.inPit||tm(this),this.advanceBots(t,this.time),!this.started&&r<0&&i.s>=0&&(this.started=!0,this.lapStart=this.time-t*i.s/(i.s-r)),i.s>=this.lap*ve){let y=this.time-t*(i.s-this.lap*ve)/(i.s-r);if(this.last=y-this.lapStart,this.splits.push(this.last),this.lapStart=y,this.race&&this.splits.length===2&&!this.requiredStop&&(this.penalty=Rh),this.race&&this.splits.length===3){i.finish=y+this.penalty;for(let M=this.time;M<i.finish;){let _=Math.min(.02,i.finish-M);M+=_,this.advanceBots(_,M)}}}}advanceBots(t,e){let i=this.player,r=this.spec,s=!!r.year,o=Cn(i.s);for(let[a,l]of this.bots.entries()){if(om(l,a,t,r))continue;let c=l.s-i.s,h=l.pace+ee(-c*11e-5,-.045,.055),u=this.target(l.s)*h,d=l.v,f=s?r.power*(.91-a*.014-.72*(l.v/r.top)**2):14.1-a*.26-.0012*l.v*l.v;l.v+=ee(u-l.v,-(s?12*r.braking:26)*t,f*t);let p=s?So(a,r):yn,x=En(l.s)-p.width/2-.07,m=(a%2?2.25:-2.25)+Math.sin(l.s*.01+a*1.1)*.93;for(let _ of[i,...this.bots]){if(_===l||_.inPit||_===i&&(this.inPit||this.ended))continue;let b=_.s-l.s;b>0&&b<19&&Math.abs(_.x-l.x)<2.42&&(m=ee(_.x+(l.x>=_.x?3:-3),-x,x),b<6&&(l.v=Math.min(l.v,_.v)))}if(d-l.v>t&&(l.lightUntil=e+.32),l.braking=e<l.lightUntil,l.x+=ee(m-l.x,-3.8*t,3.8*t),l.s+=l.v*t,l.s>=3*ve&&!l.finish&&(l.finish=e-(l.s-3*ve)/l.v),this.ended)continue;let g=i.x-l.x,y=dn(i.s-l.s+ve/2)-ve/2,M=(r.width+p.width)/2+.04;if(!(this.inPit&&o>=-530&&o<=512)&&Math.abs(g)<M-.02&&Math.abs(y)<(r.length+p.length)/2-.16){let _=g<0?-1:1,b=Math.abs(i.v*Math.cos(i.heading)-l.v);!this.inPit&&b>10&&Rm(i,-_,Math.min(1,b/34)),l.x=ee(l.x-_*(M-Math.abs(g)),-x,x),i.x=l.x+_*M,y<0&&i.v>l.v&&(i.v=Math.max(l.v,i.v-4))}}}};var Ne=ue("Carbon composite",1579552,.37,.33),bn=ue("Matte black",658449,.66),mi=ue("Titanium",8422801,.27,.75),Oo=ue("Signal yellow",16763909,.23,.27),Or=ue("Racing red",15928370,.24,.25),Kf=ue("Carbon twill",16777215,.39,.36,{map:kt(256,256,n=>{for(let t=-1;t<65;t++)for(let e=-2;e<64;e++)n.fillStyle=(t+e)%4<2?"#18191e":"#2c3036",n.fillRect(t*4,e*4,4,4)})}),Pm=ue("Slick compound",2236967,.84,0,{map:kt(256,256,n=>{let t=Re(891);for(let e=0;e<256;e++){let i=188+38*t();n.fillStyle="rgb("+i+","+i+","+i+")",n.fillRect(0,e,256,1)}})});function el(n,t,e,i,r){n.fillStyle=r,n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fill()}function Im(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),el(n,0,0,142,"#ffcb00");let r=new Path2D("M-264 7 Q-230 28 -201 -3 L-169 -20 Q-155 -70 -104 -74 L-38 -60 Q12 -78 67 -73 L119 -98 L174 -94 L224 -132 L207 -111 L149 -74 L106 -70 L149 -55 L195 -68 L247 -110 Q298 -104 322 -146 Q322 -106 255 -96 L212 -45 L138 -21 L93 14 L28 24 L-24 13 L-3 46 L-22 81 L-65 119 L-103 119 L-91 100 L-47 60 L-57 40 L-102 61 L-144 67 L-200 45 L-181 25 Q-230 49 -264 7 Z");n.lineWidth=8,n.strokeStyle="#ffd84d",n.stroke(r),n.fillStyle="#ed0035",n.fill(r),n.fillStyle="#ffdf55",n.fillRect(-168,12,14,6),n.restore()}function jf(n,t,e){let i=n.id==="redbull",r=kt(1536,512,(s,o,a)=>{s.fillStyle=i?"#1032a0":t?"#ff7100":"#10131a",s.fillRect(0,0,o,a),s.save(),e>0&&(s.translate(o,0),s.scale(-1,1)),i?(s.fillStyle="#081952",s.fill(new Path2D("M0 400 Q430 435 1536 122 L1536 512 H0Z")),s.fillStyle="#ed0036",s.fill(new Path2D("M0 445 Q510 480 1536 137 Q568 506 0 497 Z")),t&&(s.save(),s.translate(608,221),s.scale(1.27,.73),Im(s,0,0,1.33),s.restore())):(s.fillStyle=t?"#12151b":"#ff7100",s.fill(new Path2D(t?"M0 493 Q613 401 1536 52 V512 H0Z":"M0 0 H1536 V356 Q878 146 0 108Z")),s.strokeStyle="#31dfce",s.lineWidth=10,s.stroke(new Path2D(t?"M0 493 Q613 401 1536 52":"M0 108 Q878 146 1536 356")),t&&(s.save(),s.translate(0,69),s.scale(1,.64),el(s,415,185,105,"#e81724"),el(s,553,185,105,"#ffbe08"),s.fillStyle="#ff6711",s.beginPath(),s.arc(415,185,105,-.855,.855),s.arc(553,185,105,2.287,3.997),s.fill(),s.restore())),s.restore(),s.textAlign="center",s.textBaseline="middle",s.fillStyle="white",t?(s.font="italic 1000 166px Arial",s.fillStyle=i?"#ffffff":"#12151b",s.fillText(n.number,e<0?1017:519,123)):(s.font=i?"bold 171px Arial":"italic bold 156px Arial",s.fillText(i?"O R A C L E":"McLaren",e<0?542:994,254,749))});return ue(n.team+" graphics",16777215,i?.235:.31,.29,{map:r,clearcoat:i?.98:.58,clearcoatRoughness:.14})}function Lm(){let n=kt(768,768,t=>{t.translate(384,384),t.strokeStyle="#ffcf16",t.lineWidth=6;for(let e of[276,338])t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke();t.fillStyle="#ffcf16",t.textAlign="center",t.font="italic bold 47px Arial";for(let e of["P I R E L L I","P   Z E R O"]){t.save(),t.rotate(-(e.length-1)*.057);for(let i of e)t.fillText(i,0,-291),t.rotate(.114);t.restore(),t.rotate(Math.PI)}});return new Jt({map:n,transparent:!0,depthWrite:!1})}function Dm(n){let t=n.id==="redbull",e=kt(384,1536,i=>{i.fillStyle=t?"#1235a8":"#ff7100",i.fillRect(0,0,384,1536),i.fillStyle=t?"#ffca00":"#181a23",i.fill(new Path2D("M0 0 H384 V412 L192 554 L0 412 Z")),i.textAlign="center",i.textBaseline="middle",i.fillStyle=t?"#e60132":"#ff7600",i.font="bold italic 96px Arial",i.fillText(t?"Red Bull":"McLaren",192,270,338),i.fillStyle=t?"#fff":"#13151d",i.font="italic bold 315px Arial",i.fillText(n.number,192,806,350),i.font="bold 96px Arial",i.fillText(t?"ORACLE":"OKX",192,1145,339),t?Im(i,184,1360,.47):(el(i,142,1366,73,"#ec1029"),el(i,241,1366,73,"#ffcf11"))});return ue("Nose graphics",16777215,.27,.22,{map:e,clearcoat:.65})}var fv=kt(64,64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ff3018bf"),t.addColorStop(1,"#ff000000"),n.fillStyle=t,n.fillRect(0,0,64,64)});function Vh(n,t,e,i=!1,r=null){let s=e.map(([c,h,u,d,f])=>new U(h,u,c)),o=new wi(s),a=new wi(e.map(([c,h,u,d,f])=>new U(d,f,c))),l=c=>Math.sign(c)*Math.abs(c)**.72;for(let c of Pt){let h=ne((e.length-1)*(i?4:1),x=>{let{x:m,y:g,z:y}=o.getPoint(x),M=a.getPoint(x);return ne(i?18:7,_=>{let b=(_-.5)*Math.PI;return[m+c*M.x*l(Math.cos(b)),g+M.y*l(Math.sin(b)),y]})}),d=Kt(n,r?.(c)||t,h).geometry.attributes.uv,f=e[0][0],p=e.at(-1)[0]-f;for(let x=0;x<h.length;x++)for(let m=0;m<h[0].length;m++){let g=(h[x][m][2]-f)/p,y=m/(h[0].length-1);t.name==="Nose graphics"?d.setXY(x*h[0].length+m,.5-c*Math.min(.5,(1-y)*1.44),g):d.setXY(x*h[0].length+m,c<0?g:1-g,y)}}}var dv=Lm();function pv(n,t,e,i){let r=e>0,s=r?.411:.323,o=re(n,(t<0?"Left":"Right")+(r?" rear":" front"));o.position.set(t*(1.003-s/2),.37,e);let a=[[0,-.5],[.241,-.5],[.293,-.516],[.334,-.501],[.361,-.449],[.369,-.389],[.37,-.31],[.37,.31],[.369,.389],[.361,.449],[.334,.501],[.293,.516],[.241,.5],[0,.5]];if(Gt(o,new Ti(a.map(([l,c])=>new Mt(l,c*s)),i?64:28),Pm).rotation.z=Math.PI/2,i){let l=re(o,"Wheel face");l.rotation.y=t*Math.PI/2,l.position.x=t*s*.5,Gt(l,new Ra(.247,.337,64),dv,0,0,s*.021),Te(l,mi,0,0,.001,.232,.006),Te(l,Ne,0,0,.003,.213,.013),Ot(l,bn,[0,0,-.004],[0,0,.001],.21);for(let c=0;c<10;c++){let h=c*Math.PI/5;for(let u of[-.05,.05]){let d=k(l,Ne,.133*Math.cos(h+u),.133*Math.sin(h+u),.007,.164,.016,.013);d.rotation.z=h+u*2.8}}Ot(l,mi,[0,0,0],[0,0,.021],.063),Ot(l,t<0?Or:Oo,[0,0,.021],[0,0,.028],.042),Ot(l,bn,[0,0,.028],[0,0,.031],.026),Xt(l)}return o}function ko(n,t,e,i,r,s,o,a,l){let c=[[0,0],[.04,.011],[.22,.015],[.58,.011],[1,.002],[.58,-.009],[.22,-.016],[.04,-.01],[0,0]];Kt(n,t,ne(26,h=>{let u=2*h-1;return c.map(([d,f])=>[u*e,r+f+d*o+a*u*u,s+d*i+l*u*u])}))}function mv(n,t,e,i,r,s){for(let o=0;o<3;o++)ko(n,o===1?t:Ne,.965,.236-o*.022,.087+o*.062,-2.77+o*.156,.044+o*.017,i?.041+o*.025:.029+o*.017,i?.118:.072);for(let o of Pt){let a=ne(13,l=>{let c=-2.688+l*.617,h=.166+.236*Math.sin(l*Math.PI*.56);return[[o*.969,.085,c],[o*.968,h-.018,c],[o*.956,h,c],[o*.92,h+.012,c]]});if(Kt(n,t,a),r){let l=me(n,s.number,"#ffffff","transparent",o*.975,.213,-2.31,.215,.148);l.rotation.y=o*Math.PI/2}Kt(n,e,a.map(l=>l.slice(-2))),wt(n,Ne,[[o*.975,.09,-2.693],[o*.984,.077,-2.327],[o*1.012,.084,-2.07]],.015);for(let l=0;l<3;l++){let c=o*(.312+l*.235);wt(n,Ne,[[c,.12,-2.66],[c,.204,-2.47],[c,.296,-2.319]],.008)}Kt(n,Ne,ne(16,l=>{let c=xe(-1.107,1.365,l),h=.706+.182*Math.sin(Math.PI*l)**.47;return[[o*.16,.103,c],[o*h,.104,c],[o*(h+.024),.118,c],[o*(h+.033),.153,c]]})),wt(n,e,[[o*.79,.147,-.96],[o*.902,.16,-.215],[o*.897,.162,.56],[o*.788,.131,1.246]],.009);for(let l=0;l<4;l++){let c=o*(.31+l*.143);wt(n,Ne,[[c,.114,-1.041],[c+.046*o,.209,-.75],[c+.104*o,.116,-.55]],.019)}for(let l of[-1.68,1.65]){for(let c of[.241,.503])for(let h of Pt){let u=[o*.183,c+.041*h,l+.475*h],d=[o*.763,c-.034,l];Ot(n,Ne,u,d,.021),r&&Ot(n,Ne,[u[0],u[1],u[2]+.042],[d[0],d[1],l+.029],.016)}Ot(n,mi,[o*.188,.611,l+.12],[o*.762,.208,l],.016),Ot(n,bn,[o*.266,.365,l+.02],[o*.769,.36,l],.027),r&&tt(n,Ne,o*.615,.349,l,.098,.214,.239,.042)}if(Kt(n,t,ne(18,l=>{let c=1.935+.565*l,h=.745+.314*l**.59;return[[o*.51,.544+.082*l,c],[o*.553,h-.09,c],[o*.55,h-.03,c],[o*.53,h,c],[o*.477,h+.018,c]]})),wt(n,Ne,[[o*.185,.399,1.973],[o*.176,.797,2.019],[o*.176,.881,2.212]],.025),r){let l=me(n,i?"FORD":"OKX","#ffffff","transparent",o*.555,.81,2.332,.267,.099);l.rotation.y=o*Math.PI/2}}ko(n,Ne,.527,.244,.494,2.018,.12,.023,.024),ko(n,Ne,.53,.321,.756,1.959,.101,.017,.019),ko(n,t,.53,.209,.859,2.187,.151,.008,.018),ko(n,e,.535,.1,1.014,2.395,.038,.002,.007),tt(n,i?Ne:t,0,.957,2.434,1.055,.192,.061,.03),r&&(me(n,i?"O R A C L E":"McLaren",i?"#ffffff":"#10131a","transparent",-.088,.958,2.466,.734,.148),me(n,s.number,"#ffffff","transparent",.391,.958,2.467,.169,.143));for(let o=-4;o<=4;o++){let a=o*.126;Kt(n,Ne,[[[a,.07,1.55],[a,.14,1.55]],[[a,.066,2.349],[a,.278,2.349]]])}ko(n,bn,.561,.73,.099,1.61,.145,0,0),tt(n,Ne,0,.317,2.13,.209,.322,.383,.039),Ot(n,mi,[0,.531,1.844],[0,.531,2.287],.073),Ot(n,bn,[0,.531,2.272],[0,.531,2.293],.061)}function gv(n,t,e,i){let r=t.id==="redbull",s=i?Dm(t):e;Vh(n,s,[[-2.737,0,.164,.069,.056],[-2.686,0,.19,.106,.078],[-2.482,0,r?.226:.258,r?.106:.136,r?.088:.109],[-2.169,0,r?.313:.356,r?.127:.159,.124],[-1.738,0,.434,.178,.159],[-1.302,0,.476,.204,.196],[-.996,0,.488,.254,.217],[-.735,0,.492,.326,.235]],i),$t(n,r?Oo:Ne,0,.164,-2.736,.069,.057,.032),Vh(n,e,[[-.74,0,.492,.326,.235],[-.322,0,.456,.36,.249],[.48,0,.397,.359,.238],[1.36,0,.33,.255,.183],[2.052,0,.312,.144,.121]],i);for(let o of Pt){let a=r?-.552:-.467;if(Vh(n,i?bn:e,[[a,.544*o,.572,.211,.087],[-.289,.563*o,.514,.295,.171],[.013,.57*o,r?.518:.482,r?.29:.32,r?.157:.196],[.37,.565*o,r?.478:.448,r?.267:.302,r?.151:.19],[.872,.501*o,r?.355:.396,r?.214:.266,.158],[1.23,.387*o,.292,.22,.134],[1.603,.267*o,.262,.156,.087],[1.882,.224*o,.249,.058,.033]],i,i?()=>jf(t,!1,o):null),Kt(n,Ne,ne(22,l=>{let c=a+.16+1.81*l,h=.768-.41*l*l+(r?-.06:.025)*Math.sin(Math.PI*l);return[[o*(h-.07),.43-.21*l,c],[o*(h-.13),.28-.08*l,c],[o*(h-.08),.179,c],[o*(h+.039),.146,c]]})),$t(n,bn,o*.544,.569,a,.211,.088,.025),wt(n,r?Or:e,[[o*.321,.581,a+.001],[o*.432,.649,a-.013],[o*.677,.645,a],[o*.778,.593,a+.007]],.016),wt(n,Ne,[[o*.35,.529,a-.01],[o*.549,.487,a-.043],[o*.754,.546,a-.013]],.015),i)for(let l=0;l<7;l++){let c=.282+l*.064;tt(n,bn,o*(.512-l*.008),.643-l*(r?.014:.01),c,.224,.013,.033,.006).rotation.y=-o*.24}}if(Vh(n,e,[[.255,0,.827,.216,.324],[.378,0,.831,.264,.395],[.51,0,.809,.29,.432],[.824,0,r?.78:.736,r?.238:.275,r?.426:.387],[1.205,0,.653,r?.218:.204,.347],[1.603,0,.534,.166,.259],[2.061,0,.448,.114,.103]],i,i?o=>jf(t,!0,o):null),$t(n,Ne,0,1.108,.33,.157,.126,.102),$t(n,bn,0,1.114,.278,.131,.102,.069),Ot(n,mi,[0,1.014,.219],[0,1.207,.219],.009),tt(n,Ne,0,1.27,.463,.403,.063,.123,.029),tt(n,r?bn:Oo,0,1.306,.463,.151,.026,.081,.012),i){let o=r?e:Ne,a=[[.595,1.182,1.231],[.941,1.039,1.214],[1.34,.855,1.168],[1.597,.764,.995],[1.758,.646,.714]];for(let l of Pt)Kt(n,o,a.map(([c,h,u])=>[[l*.008,h,c],[l*.008,u,c]])),me(n,t.number,"#ffffff","transparent",l*.013,1.097,1.256,.194,.123).rotation.y=l*Math.PI/2;wt(n,r?Or:e,a.map(([l,c,h])=>[0,h,l]),.009)}}function xv(n,t,e,i,r){let s=i.id==="redbull",o=[],a=re(n,"Helmet and seat");$t(a,bn,0,.713,-.05,.333,.115,.533),$t(a,s?16054010:Oo,0,.954,.048,.177,.199,.207),$t(a,s?Or:e,0,.994,.039,.181,.153,.213),$t(a,bn,0,.972,-.013,.183,.103,.196),$t(a,ue("Visor",s?7815971:2317449,.097,.75),0,.977,-.046,.179,.073,.175),$t(a,s?e:Ne,0,1.13,.04,.107,.033,.123),Xt(a);let l=re(n,"Halo post");Ot(l,Ne,[0,.701,-.699],[0,1.253,-.745],.022);for(let c of Pt){let h=[[c*.345,.728,.349],[c*.315,1.173,.145],[c*.314,1.251,-.058],[c*.25,1.261,-.551],[0,1.253,-.745]];if(wt(t,Ne,h,.034,26),r&&wt(t,s?Or:e,h.map(([u,d,f])=>[u,d+.03,f]),.008,26),wt(t,r?Kf:Ne,[[c*.259,.731,.413],[c*.318,.753,.062],[c*.32,.751,-.387],[c*.222,.731,-.638],[0,.714,-.717]],.053,20),Ot(t,Ne,[c*.312,.654,-.444],[c*.53,.867,-.839],.018),Ot(t,e,[c*.316,.718,-.524],[c*.557,.889,-.841],.014),tt(t,s?Or:e,c*.545,.899,-.854,.25,.093,.107,.042),r){tt(t,bn,c*.545,.9,-.803,.225,.077,.031,.014);let u=Gt(n,new we(.206,.061),mi,c*.545,.9,-.785);o.push(u),wt(t,mi,[[c*.165,.724,-.792],[c*.152,.775,-.803],[c*.115,.782,-.82]],.004)}}return{hide:[a,l],screens:o}}function Gh(n=yn,t=!1){let e=new he,i=re(e,"Aero and chassis"),r=[];e.name=n.name+" "+(n.number||"");let s=n.id==="redbull",o=ue(n.paint||"Paint",n.color,s?.218:.304,.3,{clearcoat:s?.94:.64,clearcoatRoughness:.157}),a=s?Or:o;Rr(e,n),k(i,Ne,0,.115,.18,.615,.084,3.25),gv(i,n,o,t),mv(i,o,a,s,t,n);for(let d of Pt)for(let f of[-1.68,1.65])r.push(pv(e,d,f,t));let{hide:l,screens:c}=xv(e,i,o,n,t),h=new Jt({color:6489364}),u=re(e,"Brake glow");for(let d of[-1,0,1]){let f=new Si(new ci({map:fv,transparent:!0,depthWrite:!1,blending:ss}));f.position.set(d*.538,d?.826:.32,d?2.544:2.399),f.scale.set(d?.32:.64,.68,1),u.add(f);let p=t?7:1;for(let x=0;x<p;x++)k(i,h,d*.538,(d?.826:.32)+.029*(x-(p-1)/2),d?2.512:2.33,d?.025:.127,t?.024:.19,.013)}return u.visible=!1,Xt(i),{root:e,wheels:r,hide:l,screens:c,brake(d){u.visible=d,h.color.setHex(d?16718598:6489364)}}}function Um(n=yn){let t=n.id==="redbull",e=t?Oo:ue("Papaya controls",16742400,.32),i=new he;i.name="Formula steering wheel",tt(i,Kf,0,0,0,.365,.164,.044,.018);for(let l of Pt){tt(i,mi,l*.135,.011,-.035,.136,.099,.012,.006).rotation.z=l*.181,wt(i,e,[[l*.15,.083,.012],[l*.177,.092,.013],[l*.199,.065,.025]],.005);for(let c=0;c<5;c++)k(i,Ne,l*.209,.023-c*.02,.014,.02,.006,.038).rotation.z=l*.157}for(let l of[-1,1]){$t(i,bn,l*.185,-.013,0,.039,.112,.045),k(i,Ne,l*.147,.004,.022,.067,.155,.026);for(let c=0;c<3;c++){let h=(l===1?[2744784,13962260,16772120]:[2386413,16744960,6610259])[c],u=.057-.049*c;Ot(i,bn,[l*.15,u,.034],[l*.15,u,.042],.019),Gt(i,new or(.015,.002,6,24),mi,l*.15,u,.042),$t(i,h,l*.15,u,.043,.013,.013,.006),me(i,(l===1?["N","P","R"]:["D","+","\u2212"])[c],"#fff","transparent",l*.15,u,.05,.016,.014)}}for(let l of[-.086,0,.086])Ot(i,mi,[l,-.078,.021],[l,-.078,.033],.022),Ot(i,bn,[l,-.078,.033],[l,-.078,.046],.017),k(i,e,l,-.069,.047,.004,.012,.003);k(i,mi,0,.002,.022,.235,.122,.005),Xt(i);let r=kt(512,256,()=>{}),s=r.image.getContext("2d");Gt(i,new we(.228,.115),new Jt({map:r}),0,.002,.026),i.position.set(0,.854,-.49),i.rotation.x=-.27;let o="";function a(l,c,h,u){i.rotation.z=-u*.36;let d=Math.round(h*14),f=[l,c,d].join();if(f!==o){o=f,s.fillStyle=t?"#061e5a":"#101421",s.fillRect(0,0,512,256);for(let p=0;p<14;p++)s.fillStyle=p>d?"#242939":p<5?"#2cff88":p<10?"#ff2245":"#69d7ff",s.beginPath(),s.arc(22+p*36,21,12,0,6.29),s.fill();s.fillStyle=t?"#ffd100":"#fa800a",s.fillRect(185,52,142,167),s.fillStyle="#111217",s.textAlign="center",s.font="bold 158px Arial",s.fillText(l,256,192),s.fillStyle="#9badba",s.font="bold 29px Arial",s.fillText("MPH",88,107),s.fillText("CAR",418,107),s.fillStyle="#fefeff",s.font="bold 68px Arial",s.fillText(c,88,179),s.fillText(n.number,418,179),s.fillStyle=t?"#ffd100":"#fa800a",s.font="bold 24px Arial",s.fillText(n.name.toUpperCase(),256,248),r.needsUpdate=!0}}return a(1,0,0,0),{group:i,eye:new U(0,1.098,-.035),update:a}}function Fm(n){let t=new ph({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});t.shadowMap.type=gc,t.shadowMap.autoUpdate=!1;let e,i;return(r,s,o)=>{t.toneMapping=r.free?Ei:Tc,t.toneMappingExposure=1.05,r.free&&(t.shadowMap.enabled=!1),(r.free?i??=Nm(t,!0):e??=Nm(t,!1))(r,s,o)}}function Nm(n,t){let e=new jr,i=new un(63,1,.08,5800),r=t?bm(e):lm(e),s=[14555172,1853343,43407,15592947,7288521,1477329,13902905],o=new Map,a=new Map,l=[],c,h,u,d;function f(w){if(d===w)return;for(let F of l)F.root.visible=!1;u&&u({flight:!0}),d=w;let L=!!w.year;if(!t){let F=e.userData.pitBoard,N=F.image.getContext("2d"),G=w===bh,{width:O,height:K}=F.image;N.fillStyle=G?"#1032a0":"#ff7800",N.fillRect(0,0,O,K),N.fillStyle=G?"white":"#151515",N.fillText(L?"DRIVERA   /   PIT":w.number+"   /   "+w.driver.split(" ")[1].toUpperCase(),O/2,K*.54,O*.92),F.needsUpdate=!0}if(!o.has(w)){let F=L?tl(w):Gh(w,!0),N=L?F.dash:Um(w);L||F.root.add(N.group),e.add(F.root),o.set(w,{car:F,dash:N,team:!t&&Tm(e,F,w)})}let P=o.get(w);if(c=P.car,h=P.dash,u=P.team,t){l=[c];return}if(L){let F=s.map((N,G)=>{let O=So(G,w);if(!a.has(O)){let K=tl({...O,color:O.id==="prizm"?O.color:N},!1);e.add(K.root),a.set(O,K)}return a.get(O)});l=[c,...F];return}if(!a.has(s)){let F=s.slice(1).map(N=>Gh({color:N}));F.forEach(N=>e.add(N.root)),a.set(s,F)}let D=w===yn?bh:yn;if(!a.has(D)){let F=Gh(D,!0);e.add(F.root),a.set(D,F)}l=[c,a.get(D),...a.get(s)]}let p=t?[]:e.children.filter(w=>w.isGroup||w.isMesh&&!w.isInstancedMesh&&w!==r).filter(w=>!w.userData.ground).map(w=>{let L=w.position.clone();return w.isMesh&&(w.geometry.boundingSphere||w.geometry.computeBoundingSphere(),L.copy(w.geometry.boundingSphere.center)),{child:w,center:L}}),x=zp(e),m=new he;e.add(m);for(let w=0;w<24;w++){let L=new $e(new gn(.033,.033,.19),new Jt({color:w%3?16761166:16775899}));m.add(L)}let g=Lp(n,e,t),y=t?null:Ap(n,e,i),M=t?null:Pp(e),_=t?null:Ip(n,e,r),b,T=-1;function E(){if(!b){let D=new Bn(384,104);D.texture.repeat.x=-1,D.texture.offset.x=1,b={rt:D,cam:new un(19,384/104,.22,5800)}}if(!h.mirrorBound){let D=h.screen?[h.screen]:c.screens;for(let F of D)if(F.material=new Jt({map:b.rt.texture}),D.length===2){let N=F.geometry.attributes.uv;for(let G=0;G<N.count;G++)N.setX(G,N.getX(G)*.61+(F.position.x>0?.39:0));N.needsUpdate=!0}h.mirrorBound=!0}let w=performance.now();if(w-T<67&&T>=0)return;T=w;let{rt:L,cam:P}=b;P.aspect=h.screen?384/104:5.55,P.updateProjectionMatrix(),P.position.copy(c.root.localToWorld(new U(0,h.screen?h.eye.y+.06:.91,.1))),P.lookAt(c.root.localToWorld(new U(0,.77,11))),c.root.visible=!1,n.setRenderTarget(L),n.render(e,P),n.setRenderTarget(null),c.root.visible=!0}let C,v,S;return(w,L,P)=>{if(C!==innerWidth||v!==innerHeight||S!==Je.quality){S=Je.quality,C=innerWidth,v=innerHeight;let et=[68e4,105e4,21e5,42e5][S];n.setPixelRatio(Math.min(devicePixelRatio,S===3?2:1.55,Math.sqrt(et/C/v))),n.setSize(C,v,!1),i.aspect=C/v}let D=!!w.flight;if(x(w,P),D){e.userData.updateMarkers(w,i),u&&u(w),m.visible=!1;for(let et of l)et.root.visible=!1;i.position.copy(w.position),i.rotation.set(w.pitch,w.yaw,0,"YXZ"),i.fov=Math.max(62,w.overview?2*Math.atan(.78/i.aspect)*180/Math.PI:62),i.near=.36,i.updateProjectionMatrix(),M(w,null,P),_(i,P,!0);for(let et of p)et.child.visible=!0;r.position.copy(i.position),n.render(e,i);return}t&&(e.userData.updateDoors(w),e.userData.updateLights(w),e.userData.updatePosts(w)),f(w.spec),i.near=L?.08:.22;let F=w.player,N=L&&!w.service&&!F.crash,G=0;if(l.forEach(({root:et,wheels:mt,brake:Et},Ht)=>{let Ct=Ht?w.bots[Ht-1]:F;if(et.visible=t||!!Ct&&Math.abs(dn(Ct.s-F.s+ve/2)-ve/2)<450,!et.visible)return;!t&&!et.userData.casters&&(et.traverse(If),et.userData.casters=!0);let V=t?Mh(Ct,w.spec):de(Ct.s,Ct.x);_s(et,V),Et(Cm(w,Ct)),Ht||w.inPit?et.rotateY(-ee(Ct.side/(Ct.v+10),-.16,.16)):t||et.rotateY(-Ms(Ct)),Ct.crash&&et.rotateY(Ct.impactSide*Math.PI*2*Ee(Ct.crash/1.35));let rt=-ee(V.k*Ct.v*Ct.v*62e-5,-.055,.055);if(et.rotateZ(rt),!t){let ct=Rp(l[Ht],Ct,w.spec,P,!Ht,rt);Ht||(G=ct)}for(let ct of mt){ct.rotation.order="YXZ";let Rt=ct.position.z>0&&Ct.burnout?24*Ct.burnout:0;ct.rotation.x-=P*((Ct.reverse?-1:1)*Ct.v+Rt)/(ct.userData.radius||ct.position.y),ct.position.z<0&&(ct.rotation.y=Ht||w.inPit?-V.k*2.8:-Ct.steer*Math.min(.42,65*w.spec.base/Math.max(1,Ct.v*Ct.v)))}}),u&&u(w),m.visible=F.cooldown>1.02,m.visible){_s(m,de(F.s,F.x));let et=1.6-F.cooldown;m.children.forEach((mt,Et)=>{mt.position.set(F.impactSide*(.95-et*(Et%7)),.23+et*(1+Et%5)-5*et*et,et*(4+Et*.47)+Math.sin(Et)),mt.rotation.x=.14*(Et%5)-et,mt.scale.setScalar(1-et/.59)})}if(h.group.visible=N,L||h.screen){let et=h.screen?F.v*yn.top/w.spec.top:F.v;h.update(F.reverse?"R":Es(et),Math.round(F.v*2.23694),Bo(et),F.steer,N?i.aspect:2)}c.hide.forEach(et=>et.visible=!N);let{pos:O,aim:K,fov:lt}=kp(w,N,i.aspect);if(N){let et=c.root.localToWorld(h.eye.clone()).sub(O);O.add(et),K.add(et)}if(w.service){let et=de(F.s,F.x);O=et.p.clone().addScaledVector(et.right,-6.55).addScaledVector(et.dir,-3.85),O.y+=3.75,K=et.p,K.y+=.65,lt=Math.max(49,2*Math.atan(.56/i.aspect)*180/Math.PI)}else F.cooldown>1.2&&(O.y+=.12*(F.cooldown-1.2)*Math.sin(F.cooldown*78));!N&&!w.service&&(O.y+=G*.45),i.position.copy(O),t||e.userData.updateMarkers(w,i);for(let et of p)et.child.visible=et.center.distanceToSquared(O)<660**2;i.lookAt(K),i.fov=lt,i.updateProjectionMatrix(),r.position.copy(O),t||_(i,P,!1),(!w.spec.year||h.screen)&&g(c.root),N&&(h.screen||c.screens)&&E(),t||(M(w,c.root,P),n.shadowMap.needsUpdate=n.shadowMap.enabled),t?n.render(e,i):y(P,F,N)}}var Hh=class{constructor(){this.flight=!0,this.position=new U,this.jump("pits")}jump(t){if(this.overview=t==="overview",this.overview)this.position.set(0,1210,-543),this.yaw=0,this.pitch=-1.565;else{let e=t==="pits",i=e?0:Ri[Number(t)-1].s,r=de(i-(e?144:90),e?68:-29);this.position.copy(r.p),this.position.y+=e?75:54;let s=de(i+(e?40:16)).p.sub(this.position);this.yaw=Math.atan2(-s.x,-s.z),this.pitch=Math.atan2(s.y,Math.hypot(s.x,s.z))}}look(t,e){this.yaw-=t,this.pitch=ee(this.pitch-e,-1.565,1.55)}update(t,e,i,r){let s=(p,x)=>Number(e.has(p))-Number(e.has(x));this.look(s("ArrowRight","ArrowLeft")*t*1.6,s("ArrowDown","ArrowUp")*t*1.25);let o=ee(s("KeyD","KeyA")+i.x,-1,1),a=ee(s("KeyW","KeyS")-i.y,-1,1),l=t*(r||e.has("ShiftLeft")||e.has("ShiftRight")?165:40),{position:c,yaw:h}=this,u=Math.sin(h),d=Math.cos(h);c.x=ee(c.x+(o*d-a*u)*l,-1060,1060),c.z=ee(c.z-(a*d+o*u)*l,-1440,435);let f=vn(c.x,c.z)+1.75;c.y=ee(c.y+s("KeyE","KeyQ")*l*.8,f,1250),this.altitude=c.y-f+1.75}};var Ie,nl,Bm,Qf;function td(){if(window.AudioContext){if(!Ie){Ie=new AudioContext,nl=Ie.createGain(),nl.gain.value=0,nl.connect(Ie.destination);let n=Ie.createBiquadFilter();n.type="lowpass",n.frequency.value=1280,n.connect(nl),Bm=["sawtooth","triangle","sine"].map(e=>{let i=Ie.createOscillator();return i.type=e,i.connect(n),i.start(),i}),Qf=Ie.createBuffer(1,Ie.sampleRate*.45,Ie.sampleRate);let t=Qf.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}Ie.resume().catch(()=>{})}}function ed(){if(!Ie)return;let n=Ie.createBufferSource(),t=Ie.createGain(),e=Ie.createBiquadFilter();n.buffer=Qf,e.type="lowpass",e.frequency.setValueAtTime(2300,Ie.currentTime),e.frequency.exponentialRampToValueAtTime(95,Ie.currentTime+.35),t.gain.setValueAtTime(.38,Ie.currentTime),t.gain.exponentialRampToValueAtTime(.001,Ie.currentTime+.41),n.connect(e),e.connect(t),t.connect(Ie.destination),n.start()}function Wh(n){if(!Ie)return;let t=Ie.createOscillator(),e=Ie.createGain();t.frequency.value=n?1e3:520,e.gain.setValueAtTime(.09,Ie.currentTime),e.gain.exponentialRampToValueAtTime(.001,Ie.currentTime+.21),t.connect(e),e.connect(Ie.destination),t.start(),t.stop(Ie.currentTime+.23)}function il(n,t,e){if(!Ie)return;let i=Es(n)===1?58+n*10:210+Bo(n)*85;Bm.forEach((r,s)=>r.frequency.setTargetAtTime(i*[1,1.014,2.996][s],Ie.currentTime,.034)),nl.gain.setTargetAtTime(e?t?.048:.021:0,Ie.currentTime,.028)}function Om(){if(Ie){ed();for(let n=0;n<18;n++){let t=Ie.currentTime+.015+n*n*.002,e=Ie.createOscillator(),i=Ie.createGain();e.frequency.value=1350+Math.random()*5100,i.gain.setValueAtTime(.038/(1+n*.2),t),i.gain.exponentialRampToValueAtTime(1e-4,t+.22),e.connect(i),i.connect(Ie.destination),e.start(t),e.stop(t+.23)}}}var at=n=>document.getElementById(n),_v=n=>'<svg><use href="#'+n+'"/></svg>',Hn=at("panel"),Rs="race",Wn=!0,Zi=0,sl=!1,Xh,ut,on="menu",gi=0,ol=0,qh=0,Ps=new Set,al=new Map;function Vo(){Ps.clear(),al.clear(),document.querySelectorAll(".pressed").forEach(n=>n.classList.remove("pressed"))}var nd={easy:"Strong steering help smooths out turns and catches slides.",normal:"Brake before turning for a clean line. Stay on the gas to slide, then countersteer to catch it.",hard:"No steering help. Unwind the wheel on exit and countersteer to catch slides."},rl="normal",ii=yn,km,zm=()=>ii===yn?"ra-best":"ra-best-"+ii.id;try{let n=localStorage.getItem("ra-handling");Object.hasOwn(nd,n)&&(rl=n);let t=localStorage.getItem("ra-car");ii=Sh.find(e=>e.id===(t==="escort"?"tempo":t))||yn,Wn=localStorage.getItem("ra-audio")!=="off"}catch{}function Vm(n){ii=n,Zi=0;try{Zi=Number(localStorage.getItem(zm()))||0}catch{}at("menu").dataset.car=n.id,at("modelYear").textContent=n.year||n.number,at("driverName").textContent=n.driver||n.name,at("driverInfo").textContent=n.year?n.paint+" \xB7 "+n.type:n.team+" \xB7 "+n.name.split(" ").at(-1),Go()}function Gm(n){km=n,at("carPreview").dataset.car=n.id,at("carYear").textContent=n.year||"No. "+n.number,at("carName").textContent=n.name,at("carFinish").textContent=n.paint+"  \xB7  "+(n.driver||n.type);for(let t of at("carOptions").children)t.setAttribute("aria-pressed",t.dataset.id===n.id)}for(let n of Sh){let t=document.createElement("button");t.dataset.id=n.id,t.innerHTML="<i></i><span>"+n.name+"</span><small>"+(n.year||"#"+n.number)+"</small>",t.firstElementChild.style.backgroundColor="#"+n.color.toString(16).padStart(6,"0"),t.onclick=()=>Gm(n),at("carOptions").append(t)}at("garageBtn").onclick=()=>{Gm(ii),at("garage").showModal(),at("carOptions").querySelector("[aria-pressed=true]").focus()};at("closeGarage").onclick=()=>at("garage").close();at("chooseCar").onclick=()=>{Vm(km),Yh("ra-car",ii.id),at("garage").close()};function Yh(n,t){try{localStorage.setItem(n,t)}catch{}}var pr=()=>at("venue").value==="cinema";at("venue").onchange=Go;function Go(){let n=pr();at("menu").classList.toggle("cinema",n),at("town").textContent=n?"Oak Creek, WI":"Elkhart Lake, WI",document.querySelector("h1").innerHTML=n?"South Shore<br><em>Cinema</em>":"Road<br><em>America</em>",document.querySelector(".stats").innerHTML=n?"Marcus Theatres<i></i>7261 S 13th St":"4.048 miles<i></i>14 turns<i></i>172 ft drop",document.querySelector(".modes").hidden=n,document.querySelector(".circuit").hidden=n,at("freeInfo").hidden=!n;for(let t of["race","trial","fly"])at(t).setAttribute("aria-pressed",Rs===t);at("start").firstElementChild.textContent=n?"Start Free Drive":Rs==="fly"?"Start Free Flight":Rs==="race"?"Start Race":"Start Time Trial",at("pb").textContent=Zi?"Best "+Br(Zi):"Unlimited laps",document.querySelectorAll(".sound").forEach(t=>{t.innerHTML=_v(Wn?"sound":"mute")+(t.closest("dialog")?"Sound "+(Wn?"on":"off"):""),t.title=Wn?"Mute audio":"Enable audio",t.setAttribute("aria-label",t.title)})}function rd(){Wn=!Wn,Yh("ra-audio",Wn?"on":"off"),Wn&&(td(),Wh(!1)),Go()}function ll(n,t,e){Hn.innerHTML="<h2>"+n+"</h2>"+t,e.forEach(([i,r,s])=>{let o=document.createElement("button");o.textContent=i,o.onclick=r,o.className=s||"",Hn.append(o)}),Hn.open||Hn.showModal(),Hn.scrollTop=0,Go()}function Hm(){let n=document.createElement("fieldset");n.id="handling",n.innerHTML='<legend>Driving difficulty</legend><div></div><p aria-live="polite"></p>';let t=n.querySelector("div");function e(){for(let i of t.children)i.setAttribute("aria-pressed",i.value===rl);n.querySelector("p").textContent=nd[rl]}for(let i of Object.keys(nd)){let r=document.createElement("button");r.value=i,r.textContent=i[0].toUpperCase()+i.slice(1),r.onclick=()=>{rl=i,on==="paused"&&(ut.difficulty=i),Yh("ra-handling",i),e()},t.append(r)}e(),Hn.querySelector("h2").after(n)}function Wm(){if(pr()){ll("Controls","<p>W / \u2191 accelerates. Hold S / \u2193 or the brake pedal to stop and reverse. A / D or \u2190 / \u2192 steers.</p><p>C switches cameras. P or Esc pauses. Restart returns you to the entrance aisle.</p>",[["Back",id,"start"]]);return}ll("Controls",[["Accelerate","W &nbsp; / &nbsp; \u2191"],["Brake","S &nbsp; / &nbsp; \u2193"],["Steer","A D &nbsp; / &nbsp; \u2190 \u2192"],["Change camera","C"],["Request / cancel pit lane","B"],["Pause / resume","Esc &nbsp; / &nbsp; P"],["Sound","M"]].map(([n,t])=>'<div class="row">'+n+"<em>"+t+"</em></div>").join("")+'<p>Press B or tap Pit anytime to book the next stop. Or steer right into the marked lane after Turn 14. In races, stop on lap 2 or take a 60-second penalty. The limiter holds 70 mph. Brake on the marks. If you pass them, hold S / \u2193 or Brake to reverse and release to stop. Accelerate on green.</p><p>In Free Flight, use WASD to move, Q/E to descend or climb, and drag to look around. On touchscreens use the joystick and height arrows.</p><p>On touchscreens, hold the pedals and steering arrows together. Tap the camera to switch views.</p><p>Brake before turning. Grass and gravel reduce grip. Hard impacts cause spins and damage. Watch tire condition beside the speedometer. The numbered boards count down in 100-foot steps.</p><small>Track outline adapted from <a href="https://commons.wikimedia.org/wiki/File:Road_America.svg" target="_blank" rel="noopener">Will Pittenger</a> \xB7 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><br>Elevations from USGS 3DEP along a route by <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\xA9 OpenStreetMap contributors</a>.</small>',[["Back",id,"start"]]),Hm(),dd(Hn)}function Xm(){return ut.started?ut.time-ut.lapStart:0}function id(){on==="paused"?qm():Hn.close()}function zo(){Hn.close(),Vo(),od(),on="menu",at("flight").hidden=!0,at("hud").hidden=!0,at("menu").hidden=!1,il(0,!1,!1),Go()}function Zh(){on!=="loading"&&(Hn.close(),Vo(),on="loading",at("start").firstElementChild.textContent=pr()?"Loading cinema\u2026":"Preparing grid\u2026",Wn&&(pr()||Rs!=="fly")&&td(),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{if(Xh??=Fm(at("view")),!pr()&&Rs==="fly"){ut=new Hh,on="flying",at("menu").hidden=!0,at("flight").hidden=!1,at("flight").classList.remove("clean"),at("boost").setAttribute("aria-pressed","false"),at("jump").value="",$m(0),ol=performance.now();return}ut=pr()?new yh(ii):new zh(Rs==="race",ii,rl);for(let n of document.querySelectorAll(".readouts,#record,#map,#pit,#hint,#center,#condition"))n.hidden=pr();at("hud").querySelector('[data-key="ArrowDown"]').textContent=pr()?"Brake / R":"Brake",at("placeBox").hidden=!ut.race,at("dots").innerHTML=ut.bots.map(()=>'<circle r="30"/>').join(""),qh=1+Math.random()*1.8,gi=pr()?-1:ut.race?4.5+qh:3.2,on="running",Xh(ut,sl,0),Zm(),at("menu").hidden=!0,at("hud").hidden=!1,ol=performance.now()}catch(n){console.error(n),zo(),ll("3D unavailable","<p>Enable WebGL 2 and hardware acceleration in your browser, then reload the game.</p>",[["Back",zo]])}})))}function qm(){ll("Paused",ut.free?"<p>South Shore Cinema \xB7 Free Drive</p>":"<p>"+(ut.race?"Race":"Time Trial")+" &nbsp; / &nbsp; Lap "+ut.lap+" &nbsp; / &nbsp; "+Br(Xm())+"</p>",[["Resume",sd,"start"],["Restart",Zh],["Controls",Wm],["Sound",rd,"sound"],["Main menu",zo]]),ut.free||Hm()}function Jh(){on==="running"&&(on="paused",il(0,!1,!1),Vo(),qm())}function sd(){Hn.close(),on="running",ol=performance.now(),Vo()}function yv(){on="finished",il(0,!1,!1),Vo(),ll(ut.rank===1?"Race won":"Race complete",'<div class="row">Position<em>'+ut.rank+" / 8</em></div>"+ut.splits.map((n,t)=>'<div class="row">Lap '+(t+1)+"<span>"+Br(n)+"</span></div>").join("")+(ut.penalty?'<div class="row">Missed lap 2 stop<em>+'+ut.penalty+" s</em></div>":"")+'<div class="row">Race time<em>'+Br(ut.player.finish)+"</em></div>",[["Race again",Zh,"start"],["Main menu",zo]])}function Ym(){sl=!sl}function vv(){let n=at("radio"),t=2*ve-ut.player.s,e=ut.time-ut.lapStart,i=ut.race&&ut.lap===2&&!ut.inPit&&!ut.requiredStop&&(e<6||t<1350&&t>480),r=ut.penalty&&e<6;if(n.hidden=!i&&!r,n.hidden)return;n.classList.toggle("penalty",!!r);let s=r?"+"+Rh+" s penalty":"Box box box!";n.querySelector("strong").textContent!==s&&(n.querySelector("strong").textContent=s);let o=r?"Missed lap 2 stop":ut.pitRequested?"Pit confirmed \xB7 Stop on the marks":"Lap 2 \xB7 Press B or tap Pit";n.querySelector("span").textContent!==o&&(n.querySelector("span").textContent=o)}function Zm(){let n=ut.player;at("speed").textContent=Math.round(n.v*2.23694);let t=n.v*yn.top/ii.top;if(at("gear").textContent=n.reverse?"R":Es(t),at("rpm").style.transform="scaleX("+Bo(t)+")",at("hud").classList.toggle("openSeat",sl&&!ii.year&&!n.crash),ut.free){at("lights").hidden=!0,at("radio").hidden=!0,at("service").hidden=!0,at("hud").classList.remove("working");return}let e=Mp(n.s),i=dn(e.s-n.s);at("place").innerHTML=ut.rank+"<em> / 8</em>",at("lap").innerHTML=(ut.ended?3:ut.lap)+(ut.race?"<em> / 3</em>":""),at("time").textContent=Br(Xm());let r=ut.race&&ut.lap===2&&!ut.requiredStop,s=ut.penalty?"+"+ut.penalty+" s penalty   ":r?"Pit due \xB7 +60 s if missed   ":"";at("record").textContent=s+(ut.last?"Last "+Br(ut.last)+"  ":"")+(!ut.race&&Zi?"Best "+Br(Zi):"");let o=de(e.s).k>0?"\u21B1":"\u21B0",a=o+"  "+(e.name.startsWith("Turn ")?e.name:"T"+e.n+" \xB7 "+e.name)+(i<ve/2?"  /  "+Math.round(i*3.28084)+" ft":""),l=n.v>ut.target(n.s+15)*(1-.09*n.wear)+1||!!n.surface||n.cooldown>0;l&&(a=n.surface?n.surface+"  /  LOW GRIP":o+"  BRAKE   /   T"+e.n),n.cooldown>0&&(a=n.crash?"SPIN  /  Recovering":"Contact  /  "+Math.round(n.damage*100)+"% damage"),at("condition").textContent="Tires "+Math.round(100-n.wear*100)+"%"+(n.damage?"   DMG "+Math.round(n.damage*100)+"%":""),at("condition").classList.toggle("worn",n.wear>.6||n.damage>.2);let c=Cn(n.s),h=ut.inPit?"In pit":ut.pitRequested?"Pit \u2713":"Pit";at("pit").textContent=h,at("pit").setAttribute("aria-label",ut.inPit?"In pit lane":ut.pitRequested?"Cancel pit request":"Request pit lane"),at("pit").setAttribute("aria-pressed",ut.inPit||ut.pitRequested),at("pit").disabled=ut.inPit;let u=ti-c,d=ut.inPit&&!ut.serviced&&u<45,f=ut.inPit&&ut.serviced&&u>-36,p=ut.service,x=at("hud").querySelector('[data-key="ArrowDown"]');x.textContent=d&&u<-Eo?"Brake / R":"Brake",ut.inPit?a=c<-398?"Pit entry":c>348?"Pit exit  /  Merge":f?"GO  /  Fresh tires":p?"Pit stop  /  Hold":d?"Box "+(ii.number||81)+"  /  Stop on marks":"Pit lane  /  "+qa+" mph"+(ut.serviced?"":"  /  "+Math.round(u*3.28084)+" ft"):!l&&ut.pitRequested&&c<-480&&c>-900?a="Pit booked  /  Next entry":!l&&c>=-732&&c<-480&&(a="Pit lane  /  B or tap Pit"),at("hint").textContent=ut.wrongWay?"\u26A0  WRONG WAY":a,at("hint").classList.toggle("warn",ut.wrongWay||l&&!ut.inPit),vv();let m=at("service");if(m.hidden=!d&&!f,at("hud").classList.toggle("working",!!p),!m.hidden){let y=Ph(ut),M=ut.delay&&p>=2.6&&p<2.6+ut.delay,_=u<-Eo,b=!_&&u<10&&u<=Eo+n.v*n.v/20;m.className=f?"go":p?"hold":b||_?"braking":"approach",at("task").textContent=f?"GO":p?M?"Tire stuck":y<.6?"Jacks up":y<1.7?"Wheels off":y<3?"New tires":y<3.7?"Tightening":"Lowering":n.reverse?_?"Reversing":"Release brake":_?"Hold brake to reverse":n.v<.1?"Roll forward":b?"Brake now":"To marks",at("stopTime").textContent=p||f?(p||ut.lastStop).toFixed(2)+" s":(Math.abs(u)*3.28084).toFixed(1)+" ft";let T=m.querySelector("i");T.style.transform=p||f?"scaleX("+(f?1:y/Xa)+")":"translateX("+Math.max(-48,Math.min(48,-u*4))+"%)"}at("lights").hidden=!(ut.race&&gi>0),at("lights").hidden||Array.from(at("lights").children).forEach((y,M)=>y.classList.toggle("on",gi<=qh+4-M)),at("center").textContent=gi>0?ut.race?"":Math.min(3,Math.ceil(gi)):gi>-.82?"GO!":ut.flash&&ut.time-ut.lapStart<1.8?ut.flash:"";function g(y,M){let[_,b]=Ha(M.s);y.setAttribute("cx",_),y.setAttribute("cy",b)}g(at("me"),n),ut.bots.forEach((y,M)=>g(at("dots").children[M],y))}function Jm(n){if(requestAnimationFrame(Jm),on!=="running"&&on!=="flying")return;let t=Math.min(.1,Math.max(0,(n-ol)/1e3));if(ol=n,on==="flying")return $m(t);let e=(d,f)=>Ps.has(d)||Ps.has(f)||[...al.values()].includes(d),i={gas:e("ArrowUp","KeyW"),brake:e("ArrowDown","KeyS"),steer:+e("ArrowRight","KeyD")-e("ArrowLeft","KeyA")},r=gi;gi-=t;let s=d=>ut.race?Math.max(0,Math.ceil(d-qh)):Math.ceil(d);Wn&&r>0&&(gi<=0||s(r)!==s(gi))&&Wh(gi<=0);let o=ut.brokenCount,a=ut.brokenMarkers?.size,l=ut.player.cooldown,c=ut.stops,h=ut.lap,u=Math.min(t,-gi);for(;u>0;){let d=Math.min(.01,u);ut.update(d,i),u-=d}if(!ut.free&&ut.lap>h&&!ut.race){let d=!Zi||ut.last<Zi;d&&(Zi=ut.last,Yh(zm(),Zi)),ut.flash=d?"New best!":"Lap "+h+" complete"}Wn&&ut.brokenCount>o&&Om(),Wn&&(ut.player.cooldown>l||ut.brokenMarkers?.size>a)&&ed(),Wn&&ut.stops>c&&Wh(!0),il(Math.max(ut.player.v*yn.top/ii.top,21*(ut.player.burnout||0)),(ut.player.reverse?i.brake:i.gas)&&!ut.player.braking&&!ut.service&&!ut.player.crash,Wn),Zm(),Xh(ut,sl,t),ut.ended&&yv()}at("track").setAttribute("d","M"+Array.from({length:1300},(n,t)=>Ha(t*ve/1300)).join("L")+"Z");at("start").onclick=Zh;at("controls").onclick=Wm;at("cam").onclick=Ym;at("pauseBtn").onclick=Jh;document.querySelector(".sound").onclick=rd;for(let n of["race","trial","fly"])at(n).onclick=()=>{Rs=n,Go()};document.fullscreenEnabled||(at("full").hidden=!0);at("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Hn.oncancel=n=>{n.preventDefault(),on==="paused"&&Hn.querySelector(".sound")?sd():on!=="finished"&&id()};window.addEventListener("keydown",n=>{if(!(at("garage").open||n.target===at("venue"))&&!(n.repeat||n.metaKey||n.altKey||n.ctrlKey)){if(on==="flying"){if(n.code==="Escape")return zo();if(n.code==="KeyH"&&at("flight").classList.toggle("clean"),n.target===at("jump")||n.code==="Tab")return;n.code.startsWith("Arrow")&&n.preventDefault(),Ps.add(n.code);return}if(n.code==="KeyM"&&rd(),n.code==="KeyP"&&on==="paused")return sd();if(on==="menu"&&!Hn.open&&n.code==="Enter"&&!n.target.closest("button"))return Zh();on==="running"&&(n.code==="Tab"||n.code==="Enter"&&n.target.closest("button")||(n.preventDefault(),n.code==="Escape"||n.code==="KeyP"?Jh():n.code==="KeyC"?Ym():n.code==="KeyB"&&!ut.free?ut.togglePit():Ps.add(n.code)))}});window.addEventListener("keyup",n=>Ps.delete(n.code));window.addEventListener("blur",()=>{Vo(),od(),Jh()});document.addEventListener("visibilitychange",()=>{document.hidden&&Jh()});document.querySelectorAll("[data-key]").forEach(n=>{n.onpointerdown=t=>{t.preventDefault(),n.setPointerCapture(t.pointerId),al.set(t.pointerId,n.dataset.key),n.classList.add("pressed")},n.onpointerup=n.onpointercancel=n.onlostpointercapture=t=>{al.delete(t.pointerId),n.classList.remove("pressed")},n.oncontextmenu=t=>t.preventDefault()});at("pit").onclick=()=>ut.togglePit();at("exitFly").onclick=zo;at("boost").onclick=()=>at("boost").setAttribute("aria-pressed",at("boost").getAttribute("aria-pressed")!=="true");for(let n of Ri)at("jump").add(new Option("T"+n.n+" \xB7 "+n.name,n.n));at("jump").onchange=()=>{ut.jump(at("jump").value),at("jump").value="",at("jump").blur()};var Cs={x:0,y:0},kr=null;function od(){Cs.x=Cs.y=0,kr=null,at("stick").firstElementChild.style.transform=""}at("stick").onpointerdown=n=>{at("stick").setPointerCapture(n.pointerId),at("stick").onpointermove(n)};at("stick").onpointermove=n=>{if(!at("stick").hasPointerCapture(n.pointerId))return;let t=at("stick").getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,r=Math.max(34,Math.hypot(e,i));Cs.x=e/r,Cs.y=i/r,at("stick").firstElementChild.style.transform="translate("+Cs.x*34+"px,"+Cs.y*34+"px)"};at("stick").onlostpointercapture=od;at("flight").onpointerdown=n=>{n.target.closest("button,select,#stick,.flightPanel")||(at("jump").blur(),at("flight").setPointerCapture(n.pointerId),kr=n)};at("flight").onpointermove=n=>{if(kr?.pointerId!==n.pointerId)return;let t=2.35/Math.max(460,Math.min(innerWidth,innerHeight));ut.look((n.clientX-kr.clientX)*t,(n.clientY-kr.clientY)*t),kr=n};at("flight").onlostpointercapture=n=>{kr?.pointerId===n.pointerId&&(kr=null)};function $m(n){let t=new Set([...Ps,...al.values()]);ut.update(n,t,Cs,at("boost").getAttribute("aria-pressed")==="true");let[e,i]=bp(ut.position);at("pointer").setAttribute("transform","translate("+e+","+i+") rotate("+-ut.yaw*180/Math.PI+")"),at("altitude").textContent=Math.round(ut.altitude*3.28084)+" ft AGL",Xh(ut,!1,n)}Vm(ii);requestAnimationFrame(Jm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
