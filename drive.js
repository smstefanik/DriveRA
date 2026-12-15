(()=>{var hd=0,au=1,ud=2;var lu=1,fd=2,Fi=3,Ki=0,fn=1,ze=2,ns=0,Vs=1,va=2,cu=3,hu=4,dd=5,_s=100,pd=101,md=102,gd=103,xd=104,_d=200,yd=201,vd=202,Md=203,Sl=204,Tl=205,bd=206,Sd=207,Td=208,wd=209,Ad=210,Ed=211,Rd=212,Cd=213,Id=214,Jl=0,$l=1,Kl=2,Gs=3,jl=4,Ql=5,tc=6,ec=7,nc=0,Pd=1,Ld=2,is=0,Dd=1,Ud=2,Nd=3,Fd=4,Bd=5,Od=6,zd=7;var uu=300,Ys=301,Zs=302,ic=303,sc=304,Ma=306,_n=1e3,xs=1001,wl=1002,Cn=1003,kd=1004;var ba=1005;var gi=1006,rc=1007;var bs=1008;var Mi=1009,fu=1010,du=1011,$r=1012,oc=1013,Ss=1014,bi=1015,Kr=1016,ac=1017,lc=1018,jr=1020,pu=35902,mu=35899,gu=1021,xu=1022,ei=1023,Br=1026,Qr=1027,cc=1028,hc=1029,_u=1030,uc=1031;var fc=1033,Sa=33776,Ta=33777,wa=33778,Aa=33779,dc=35840,pc=35841,mc=35842,gc=35843,xc=36196,_c=37492,yc=37496,vc=37808,Mc=37809,bc=37810,Sc=37811,Tc=37812,wc=37813,Ac=37814,Ec=37815,Rc=37816,Cc=37817,Ic=37818,Pc=37819,Lc=37820,Dc=37821,Uc=36492,Nc=36494,Fc=36495,Bc=36283,Oc=36284,zc=36285,kc=36286;var ko=2300,Al=2301,bl=2302,$h=2400,Kh=2401,jh=2402;var Vd=3200,Gd=3201;var Vc=0,Hd=1,ss="",wn="srgb",Hs="srgb-linear",Vo="linear",Ne="srgb";var ks=7680;var Qh=519,Wd=512,Xd=513,qd=514,yu=515,Yd=516,Zd=517,Jd=518,$d=519,El=35044,vu=35048;var Mu="300 es",mi=2e3,Go=2001;var ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,Fo=Math.PI/180,Or=180/Math.PI;function Pi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function bu(n,t){return(n%t+t)%t}function lm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function cm(n,t,e){return n!==t?(e-n)/(t-n):0}function Bo(n,t,e){return(1-e)*n+e*t}function hm(n,t,e,i){return Bo(n,t,1-Math.exp(-e*i))}function um(n,t=1){return t-Math.abs(bu(n,t*2)-t)}function fm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function dm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function pm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function mm(n,t){return n+Math.random()*(t-n)}function gm(n){return n*(.5-Math.random())}function xm(n){n!==void 0&&(Ff=n);let t=Ff+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _m(n){return n*Fo}function ym(n){return n*Or}function vm(n){return(n&n-1)===0&&n!==0}function Mm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Su={DEG2RAD:Fo,RAD2DEG:Or,generateUUID:Pi,clamp:ve,euclideanModulo:bu,mapLinear:lm,inverseLerp:cm,lerp:Bo,damp:hm,pingpong:um,smoothstep:fm,smootherstep:dm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:xm,degToRad:_m,radToDeg:ym,isPowerOfTwo:vm,ceilPowerOfTwo:Mm,floorPowerOfTwo:bm,setQuaternionFromProperEuler:Sm,normalize:Ue,denormalize:pi},_t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let p=1-a,g=l*f+c*d+h*m+u*x,y=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let S=Math.sqrt(_),A=Math.atan2(S,g*y);p=Math.sin(p*A)/S,a=Math.sin(a*A)/S}let M=a*y;if(l=l*p+f*M,c=c*p+d*M,h=h*p+m*M,u=u*p+x*M,p===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Th.copy(this).projectOnVector(t),this.sub(Th)}reflect(t){return this.sub(Th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new N,Bf=new Qi,ge=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],p=s[3],g=s[6],y=s[1],_=s[4],M=s[7],S=s[2],A=s[5],b=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*p+a*_+l*A,r[6]=o*g+a*M+l*b,r[1]=c*x+h*y+u*S,r[4]=c*p+h*_+u*A,r[7]=c*g+h*M+u*b,r[2]=f*x+d*y+m*S,r[5]=f*p+d*_+m*A,r[8]=f*g+d*M+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wh.makeScale(t,e)),this}rotate(t){return this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wh=new ge;function Tu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kd(){let n=Ho("canvas");return n.style.display="block",n}var Of={};function zr(n){n in Of||(Of[n]=!0,console.warn(n))}function jd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var zf=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let n={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hs]:{primaries:t,whitePoint:i,transfer:Vo,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}var Ee=Tm();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_r===void 0&&(_r=Ho("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wm=0,kr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ah(s[o].image)):r.push(Ah(s[o]))}else r=Ah(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Am=0,Eh=new N,An=class n extends ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=xs,s=xs,r=gi,o=bs,a=ei,l=Mi,c=n.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Pi(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=uu;An.DEFAULT_ANISOTROPY=1;var $e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,S=(g+1)/2,A=(h+f)/4,b=(u+x)/4,w=(m+p)/4;return _>M&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=b/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=b/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new An(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wo=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ka.copy(i.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ao),ja.subVectors(this.max,Ao),yr.subVectors(t.a,Ao),vr.subVectors(t.b,Ao),Mr.subVectors(t.c,Ao),us.subVectors(vr,yr),fs.subVectors(Mr,vr),Fs.subVectors(yr,Mr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Fs.z,Fs.y,us.z,0,-us.x,fs.z,0,-fs.x,Fs.z,0,-Fs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Fs.y,Fs.x,0];return!Rh(e,yr,vr,Mr,ja)||(e=[1,0,0,0,1,0,0,0,1],!Rh(e,yr,vr,Mr,ja))?!1:(Qa.crossVectors(us,fs),e=[Qa.x,Qa.y,Qa.z],Rh(e,yr,vr,Mr,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new N,new N,new N,new N,new N,new N,new N,new N],ui=new N,Ka=new Li,yr=new N,vr=new N,Mr=new N,us=new N,fs=new N,Fs=new N,Ao=new N,ja=new N,Qa=new N,Bs=new N;function Rh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bs.fromArray(n,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Em=new Li,Eo=new N,Ch=new N,Di=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Em.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);let e=Eo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Eo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add(Ch)),this.expandByPoint(Eo.copy(t.center).sub(Ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xi=new N,Ih=new N,tl=new N,ds=new N,Ph=new N,el=new N,Lh=new N,Pl=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ih.copy(t).add(e).multiplyScalar(.5),tl.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(Ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(tl),a=ds.dot(this.direction),l=-ds.dot(tl),c=ds.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ih).addScaledVector(tl,f),d}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,i,s,r){Ph.subVectors(e,t),el.subVectors(i,t),Lh.crossVectors(Ph,el);let o=this.direction.dot(Lh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,t);let l=a*this.direction.dot(el.crossVectors(ds,el));if(l<0)return null;let c=a*this.direction.dot(Ph.cross(ds));if(c<0||l+c>o)return null;let h=-a*ds.dot(Lh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,p)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),o=1/br.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rm,t,Cm)}lookAt(t,e,i){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ps.crossVectors(i,Un),ps.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ps.crossVectors(i,Un)),ps.normalize(),nl.crossVectors(Un,ps),s[0]=ps.x,s[4]=nl.x,s[8]=Un.x,s[1]=ps.y,s[5]=nl.y,s[9]=Un.y,s[2]=ps.z,s[6]=nl.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],y=i[3],_=i[7],M=i[11],S=i[15],A=s[0],b=s[4],w=s[8],v=s[12],T=s[1],R=s[5],L=s[9],D=s[13],U=s[2],V=s[6],O=s[10],F=s[14],k=s[3],Y=s[7],it=s[11],ot=s[15];return r[0]=o*A+a*T+l*U+c*k,r[4]=o*b+a*R+l*V+c*Y,r[8]=o*w+a*L+l*O+c*it,r[12]=o*v+a*D+l*F+c*ot,r[1]=h*A+u*T+f*U+d*k,r[5]=h*b+u*R+f*V+d*Y,r[9]=h*w+u*L+f*O+d*it,r[13]=h*v+u*D+f*F+d*ot,r[2]=m*A+x*T+p*U+g*k,r[6]=m*b+x*R+p*V+g*Y,r[10]=m*w+x*L+p*O+g*it,r[14]=m*v+x*D+p*F+g*ot,r[3]=y*A+_*T+M*U+S*k,r[7]=y*b+_*R+M*V+S*Y,r[11]=y*w+_*L+M*O+S*it,r[15]=y*v+_*D+M*F+S*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+g*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=u*p*c-x*f*c+x*l*d-a*p*d-u*l*g+a*f*g,_=m*f*c-h*p*c-m*l*d+o*p*d+h*l*g-o*f*g,M=h*x*c-m*u*c+m*a*d-o*x*d-h*a*g+o*u*g,S=m*u*l-h*x*l-m*a*f+o*x*f+h*a*p-o*u*p,A=e*y+i*_+s*M+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return t[0]=y*b,t[1]=(x*f*r-u*p*r-x*s*d+i*p*d+u*s*g-i*f*g)*b,t[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*g+i*l*g)*b,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*b,t[4]=_*b,t[5]=(h*p*r-m*f*r+m*s*d-e*p*d-h*s*g+e*f*g)*b,t[6]=(m*l*r-o*p*r-m*s*c+e*p*c+o*s*g-e*l*g)*b,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*b,t[8]=M*b,t[9]=(m*u*r-h*x*r-m*i*d+e*x*d+h*i*g-e*u*g)*b,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*g+e*a*g)*b,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*b,t[12]=S*b,t[13]=(h*x*s-m*u*s+m*i*f-e*x*f-h*i*p+e*u*p)*b,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*p-e*a*p)*b,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*b,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,p=o*u,g=a*u,y=l*c,_=l*h,M=l*u,S=i.x,A=i.y,b=i.z;return s[0]=(1-(x+g))*S,s[1]=(d+M)*S,s[2]=(m-_)*S,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(f+g))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(m+_)*b,s[9]=(p-y)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fi.copy(this);let c=1/r,h=1/o,u=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===mi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Go)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===mi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Go)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},br=new N,fi=new Le,Rm=new N(0,0,0),Cm=new N(1,1,1),ps=new N,nl=new N,Un=new N,Vf=new Le,Gf=new Qi,Qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,Hf=new N,Sr=new Qi,qi=new Le,il=new N,Ro=new N,Pm=new N,Lm=new Qi,Wf=new N(1,0,0),Xf=new N(0,1,0),qf=new N(0,0,1),Yf={type:"added"},Dm={type:"removed"},Tr={type:"childadded",child:null},Dh={type:"childremoved",child:null},en=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Qn,i=new Qi,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new ge}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Hf.copy(t).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?il.copy(t):il.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ro,il,this.up):qi.lookAt(il,Ro,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(qi),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,t,Pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};en.DEFAULT_UP=new N(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new N,Yi=new N,Uh=new N,Zi=new N,wr=new N,Ar=new N,Zf=new N,Nh=new N,Fh=new N,Bh=new N,Oh=new $e,zh=new $e,kh=new $e,Ji=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),Yi.subVectors(i,e),Uh.subVectors(t,e);let o=di.dot(di),a=di.dot(Yi),l=di.dot(Uh),c=Yi.dot(Yi),h=Yi.dot(Uh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Oh.setScalar(0),zh.setScalar(0),kh.setScalar(0),Oh.fromBufferAttribute(t,e),zh.fromBufferAttribute(t,i),kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Oh,r.x),o.addScaledVector(zh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Yi.subVectors(t,e),di.cross(Yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),di.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,i),Ar.subVectors(r,i),Nh.subVectors(t,i);let l=wr.dot(Nh),c=Ar.dot(Nh);if(l<=0&&c<=0)return e.copy(i);Fh.subVectors(t,s);let h=wr.dot(Fh),u=Ar.dot(Fh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(wr,o);Bh.subVectors(t,r);let d=wr.dot(Bh),m=Ar.dot(Bh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Ar,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Zf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Zf,a);let g=1/(p+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(wr,o).addScaledVector(Ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Vh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=bu(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Vh(o,r,t+1/3),this.g=Vh(o,r,t),this.b=Vh(o,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let i=Qd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Ee.workingToColorSpace(xn.copy(this),t),Math.round(ve(xn.r*255,0,255))*65536+Math.round(ve(xn.g*255,0,255))*256+Math.round(ve(xn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=wn){Ee.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(sl);let i=Bo(ms.h,sl.h,e),s=Bo(ms.s,sl.s,e),r=Bo(ms.l,sl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new oe;oe.NAMES=Qd;var Um=0,Ui=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Vs,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=Tl,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sl&&(i.blendSrc=this.blendSrc),this.blendDst!==Tl&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$t=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new N,rl=new _t,Nm=0,rn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=El,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==El&&(t.usage=this.usage),t}};var qo=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Yo=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fm=0,Kn=new Le,Gh=new en,Er=new N,Nn=new Li,Co=new Li,ln=new N,Re=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tu(t)?Yo:qo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,i){return Kn.makeTranslation(t,e,i),this.applyMatrix4(Kn),this}scale(t,e,i){return Kn.makeScale(t,e,i),this.applyMatrix4(Kn),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Nn.min,Co.min),Nn.expandByPoint(ln),ln.addVectors(Nn.max,Co.max),Nn.expandByPoint(ln)):(Nn.expandByPoint(Co.min),Nn.expandByPoint(Co.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(t,c),ln.add(Er)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new N,l[w]=new N;let c=new N,h=new N,u=new N,f=new _t,d=new _t,m=new _t,x=new N,p=new N;function g(w,v,T){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,T),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,T),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[w].add(x),a[v].add(x),a[T].add(x),l[w].add(p),l[v].add(p),l[T].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,v=y.length;w<v;++w){let T=y[w],R=T.start,L=T.count;for(let D=R,U=R+L;D<U;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new N,M=new N,S=new N,A=new N;function b(w){S.fromBufferAttribute(s,w),A.copy(S);let v=a[w];_.copy(v),_.sub(S.multiplyScalar(S.dot(v))).normalize(),M.crossVectors(A,v);let R=M.dot(l[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,R)}for(let w=0,v=y.length;w<v;++w){let T=y[w],R=T.start,L=T.count;for(let D=R,U=R+L;D<U;D+=3)b(t.getX(D+0)),b(t.getX(D+1)),b(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new rn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new Le,Os=new Pl,ol=new Di,$f=new N,al=new N,ll=new N,cl=new N,Hh=new N,hl=new N,Kf=new N,ul=new N,je=class extends en{constructor(t=new Re,e=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Hh.fromBufferAttribute(u,t),o?hl.addScaledVector(Hh,h):hl.addScaledVector(Hh.sub(e),h))}e.add(hl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(ol.containsPoint(Os.origin)===!1&&(Os.intersectSphere(ol,$f)===null||Os.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Jf.copy(r).invert(),Os.copy(t.ray).applyMatrix4(Jf),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,S=_;M<S;M+=3){let A=a.getX(M),b=a.getX(M+1),w=a.getX(M+2);s=fl(this,g,t,i,c,h,u,A,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),_=a.getX(p+1),M=a.getX(p+2);s=fl(this,o,t,i,c,h,u,y,_,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,S=_;M<S;M+=3){let A=M,b=M+1,w=M+2;s=fl(this,g,t,i,c,h,u,A,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=p,_=p+1,M=p+2;s=fl(this,o,t,i,c,h,u,y,_,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Bm(n,t,e,i,s,r,o,a){let l;if(t.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ki,a),l===null)return null;ul.copy(a),ul.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ul);return c<e.near||c>e.far?null:{distance:c,point:ul.clone(),object:n}}function fl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,al),n.getVertexPosition(l,ll),n.getVertexPosition(c,cl);let h=Bm(n,t,e,i,al,ll,cl,Kf);if(h){let u=new N;Ji.getBarycoord(Kf,al,ll,cl,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,u,new _t)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,l,c,u,new _t)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Ji.getNormal(al,ll,cl,f.normal),h.face=f,h.barycoord=u}return h}var yn=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function m(x,p,g,y,_,M,S,A,b,w,v){let T=M/b,R=S/w,L=M/2,D=S/2,U=A/2,V=b+1,O=w+1,F=0,k=0,Y=new N;for(let it=0;it<O;it++){let ot=it*R-D;for(let ut=0;ut<V;ut++){let At=ut*T-L;Y[x]=At*y,Y[p]=ot*_,Y[g]=U,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[g]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ut/b),u.push(1-it/w),F+=1}}for(let it=0;it<w;it++)for(let ot=0;ot<b;ot++){let ut=f+ot+V*it,At=f+ot+V*(it+1),Bt=f+(ot+1)+V*(it+1),Yt=f+(ot+1)+V*it;l.push(ut,At,Yt),l.push(At,Bt,Yt),k+=6}a.addGroup(d,k,v),d+=k,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=Js(n[e]);for(let s in i)t[s]=i[s]}return t}function Om(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var t0={clone:Js,merge:vn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Zo=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new N,jf=new _t,Qf=new _t,un=class extends Zo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,jf,Qf),e.subVectors(Qf,jf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rr=-90,Cr=1,Vr=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new un(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let o=new un(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let a=new un(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let l=new un(Rr,Cr,t,e);l.layers=this.layers,this.add(l);let c=new un(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Jo=class extends An{constructor(t=[],e=Ys,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gr=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:ns});r.uniforms.tEquirect.value=e;let o=new je(s,r),a=e.minFilter;return e.minFilter===bs&&(e.minFilter=gi),new Vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},fe=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$o=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ko=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new N,Wr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ue(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ys=class extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ir,Io=new N,Pr=new N,Lr=new N,Dr=new _t,Po=new _t,e0=new Le,dl=new N,Lo=new N,pl=new N,td=new _t,Wh=new _t,ed=new _t,Ws=class extends en{constructor(t=new ys){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jo(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Wr(i,3,0,!1)),Ir.setAttribute("uv",new Wr(i,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),e0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Lr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ml(dl.set(-.5,-.5,0),Lr,o,Pr,s,r),ml(Lo.set(.5,-.5,0),Lr,o,Pr,s,r),ml(pl.set(.5,.5,0),Lr,o,Pr,s,r),td.set(0,0),Wh.set(1,0),ed.set(1,1);let a=t.ray.intersectTriangle(dl,Lo,pl,!1,Io);if(a===null&&(ml(Lo.set(-.5,.5,0),Lr,o,Pr,s,r),Wh.set(0,1),a=t.ray.intersectTriangle(dl,pl,Lo,!1,Io),a===null))return;let l=t.ray.origin.distanceTo(Io);l<t.near||l>t.far||e.push({distance:l,point:Io.clone(),uv:Ji.getInterpolation(Io,dl,Lo,pl,td,Wh,ed,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ml(n,t,e,i,s,r){Dr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Po.x=r*Dr.x-s*Dr.y,Po.y=s*Dr.x+r*Dr.y):Po.copy(Dr),n.copy(t),n.x+=Po.x,n.y+=Po.y,n.applyMatrix4(e0)}var Ll=class extends An{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Cn,h=Cn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ur=new Le,nd=new Le,gl=[],id=new Li,Gm=new Le,Do=new je,Uo=new Di,xi=class extends je{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ur),id.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ur),Uo.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),t.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),nd.multiplyMatrices(i,Ur),Do.matrixWorld=nd,Do.raycast(t,gl);for(let o=0,a=gl.length;o<a;o++){let l=gl[o];l.instanceId=r,l.object=this,e.push(l)}gl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(s*this.count),s,this.count,cc,bi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xh=new N,Hm=new N,Wm=new ge,Ii=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Xh.subVectors(i,e).cross(Hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Xh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wm.getNormalMatrix(t),s=this.coplanarPoint(Xh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new Di,Xm=new _t(.5,.5),xl=new N,qr=class{constructor(t=new Ii,e=new Ii,i=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,g-m,S-y).normalize(),s[1].setComponents(c+o,d+h,g+m,S+y).normalize(),s[2].setComponents(c+a,d+u,g+x,S+_).normalize(),s[3].setComponents(c-a,d-u,g-x,S-_).normalize(),i)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,g-p,S-M).normalize();else if(s[4].setComponents(c-l,d-f,g-p,S-M).normalize(),e===mi)s[5].setComponents(c+l,d+f,g+p,S+M).normalize();else if(e===Go)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=Xm.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xl.x=s.normal.x>0?t.max.x:t.min.x,xl.y=s.normal.y>0?t.max.y:t.min.y,xl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qo=class extends An{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ta=class extends An{constructor(t,e,i=Ss,s,r,o,a=Cn,l=Cn,c,h=Br,u=1){if(h!==Br&&h!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ea=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ni=class n extends Re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_i=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=i/2,g=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function y(){let M=new N,S=new N,A=0,b=(e-t)/i;for(let w=0;w<=r;w++){let v=[],T=w/r,R=T*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,U=D*l+a,V=Math.sin(U),O=Math.cos(U);S.x=R*V,S.y=-T*i+p,S.z=R*O,u.push(S.x,S.y,S.z),M.set(V,b,O).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-T),v.push(m++)}x.push(v)}for(let w=0;w<s;w++)for(let v=0;v<r;v++){let T=x[v][w],R=x[v+1][w],L=x[v+1][w+1],D=x[v][w+1];(t>0||v!==0)&&(h.push(T,R,D),A+=3),(e>0||v!==r-1)&&(h.push(R,L,D),A+=3)}c.addGroup(g,A,0),g+=A}function _(M){let S=m,A=new _t,b=new N,w=0,v=M===!0?t:e,T=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*T,0),f.push(0,T,0),d.push(.5,.5),m++;let R=m;for(let L=0;L<=s;L++){let U=L/s*l+a,V=Math.cos(U),O=Math.sin(U);b.x=v*O,b.y=p*T,b.z=v*V,u.push(b.x,b.y,b.z),f.push(0,T,0),A.x=V*.5+.5,A.y=O*.5*T+.5,d.push(A.x,A.y),m++}for(let L=0;L<s;L++){let D=S+L,U=R+L;M===!0?h.push(U,U+1,D):h.push(U+1,U,D),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],o=[],a=new N,l=new Le;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Yr=class extends Bn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dl=class extends Yr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var _l=new N,qh=new Au,Yh=new Au,Zh=new Au,yi=class extends Bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(_l.subVectors(s[0],s[1]).add(s[0]),c=_l);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_l.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_l),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),qh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),Yh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),Zh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Yh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(qh.calc(l),Yh.calc(l),Zh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function qm(n,t){let e=1-n;return e*e*t}function Ym(n,t){return 2*(1-n)*n*t}function Zm(n,t){return n*n*t}function Oo(n,t,e,i){return qm(n,t)+Ym(n,e)+Zm(n,i)}function Jm(n,t){let e=1-n;return e*e*e*t}function $m(n,t){let e=1-n;return 3*e*e*n*t}function Km(n,t){return 3*(1-n)*n*n*t}function jm(n,t){return n*n*n*t}function zo(n,t,e,i,s){return Jm(n,t)+$m(n,e)+Km(n,i)+jm(n,s)}var na=class extends Bn{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends Bn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y),zo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends Bn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Bn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Bn{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Bn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y),Oo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(sd(a,l.x,c.x,h.x,u.x),sd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},tu=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:yi,CubicBezierCurve:na,CubicBezierCurve3:Ul,EllipseCurve:Yr,LineCurve:ia,LineCurve3:Nl,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:oa}),Fl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new tu[s.type]().fromJSON(s))}return this}},aa=class extends Fl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ia(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new sa(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new na(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new oa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Yr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zr=class extends aa{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new aa().fromJSON(s))}return this}};function Qm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=n0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=s1(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return la(r,o,e,a,l,c,0),o}function n0(n,t,e,i,s){let r;if(s===m1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=rd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=rd(o/i|0,n[o],n[o+1],r);return r&&Jr(r,r.next)&&(ha(r),r=r.next),r}function Xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Jr(e,e.next)||Je(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function la(n,t,e,i,s,r,o){if(!n)return;!o&&r&&c1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?e1(n,i,s,r):t1(n)){t.push(l.i,n.i,c.i),ha(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=n1(Xs(n),t),la(n,t,e,i,s,r,2)):o===2&&i1(n,t,e,i,s,r):la(Xs(n),t,e,i,s,r,1);break}}}function t1(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&No(s,a,r,l,o,c,m.x,m.y)&&Je(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function e1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),p=Math.max(h,u,f),g=eu(d,m,t,e,i),y=eu(x,p,t,e,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=g&&M&&M.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&No(a,h,l,u,c,f,_.x,_.y)&&Je(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&No(a,h,l,u,c,f,M.x,M.y)&&Je(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&No(a,h,l,u,c,f,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&No(a,h,l,u,c,f,M.x,M.y)&&Je(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function n1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Jr(i,s)&&s0(i,e,e.next,s)&&ca(i,s)&&ca(s,i)&&(t.push(i.i,e.i,s.i),ha(e),ha(e.next),e=n=s),e=e.next}while(e!==n);return Xs(e)}function i1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&f1(o,a)){let l=r0(o,a);o=Xs(o,o.next),l=Xs(l,l.next),la(o,t,e,i,s,r,0),la(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function s1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=n0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(u1(c))}s.sort(r1);for(let r=0;r<s.length;r++)e=o1(s[r],e);return e}function r1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function o1(n,t){let e=a1(n,t);if(!e)return t;let i=r0(e,n);return Xs(i,i.next),Xs(e,e.next)}function a1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Jr(n,e))return e;do{if(Jr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&i0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ca(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&l1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function l1(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function c1(n,t,e,i){let s=n;do s.z===0&&(s.z=eu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,h1(s)}function h1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function eu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function u1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function i0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function No(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&i0(n,t,e,i,s,r,o,a)}function f1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!d1(n,t)&&(ca(n,t)&&ca(t,n)&&p1(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||Jr(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Jr(n,t){return n.x===t.x&&n.y===t.y}function s0(n,t,e,i){let s=vl(Je(n,t,e)),r=vl(Je(n,t,i)),o=vl(Je(e,i,n)),a=vl(Je(e,i,t));return!!(s!==r&&o!==a||s===0&&yl(n,e,t)||r===0&&yl(n,i,t)||o===0&&yl(e,n,i)||a===0&&yl(e,t,i))}function yl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function vl(n){return n>0?1:n<0?-1:0}function d1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&s0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ca(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function p1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function r0(n,t){let e=nu(n.i,n.x,n.y),i=nu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function rd(n,t,e,i){let s=nu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var iu=class{static triangulate(t,e,i=2){return Qm(t,e,i)}},Fr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];od(t),ad(i,t);let o=t.length;e.forEach(od);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ad(i,e[l]);let a=iu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function od(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ad(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var vi=class n extends Re{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,f=new _t,d=new N,m=new N,x=new N,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=e;y++){let _=i+y*h*s,M=Math.sin(_),S=Math.cos(_);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*M,u.y=t[A].y,u.z=t[A].x*S,o.push(u.x,u.y,u.z),f.x=y/e,f.y=A/(t.length-1),a.push(f.x,f.y);let b=l[3*A+0]*M,w=l[3*A+1],v=l[3*A+0]*S;c.push(b,w,v)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,S=M,A=M+t.length,b=M+t.length+1,w=M+1;r.push(S,A,w),r.push(b,w,A)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Me=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*f-o;for(let _=0;_<c;_++){let M=_*u-r;m.push(M,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+c*g,M=y+c*(g+1),S=y+1+c*(g+1),A=y+1+c*g;d.push(_,M,A),d.push(M,S,A)}this.setIndex(d),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ua=class n extends Re{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new N,m=new _t;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let g=r+p/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let p=x*(i+1);for(let g=0;g<i;g++){let y=g+p,_=y,M=y+i+1,S=y+i+2,A=y+1;a.push(_,M,A),a.push(M,S,A)}}this.setIndex(a),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fa=class n extends Re{constructor(t=new Zr([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Fr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Fr.isClockWise(y)===!0&&(m[p]=y.reverse())}let x=Fr.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];d=d.concat(y)}for(let p=0,g=d.length;p<g;p++){let y=d[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],_=y[0]+u,M=y[1]+u,S=y[2]+u;i.push(_,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return g1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function g1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ts=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let y=[],_=g/i,M=0;g===0&&o===0?M=.5/e:g===i&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let A=S/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(A+M,1-_),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let _=h[g][y+1],M=h[g][y],S=h[g+1][y],A=h[g+1][y+1];(g!==0||o>0)&&d.push(_,M,A),(g!==i-1||l<Math.PI)&&d.push(M,S,A)}this.setIndex(d),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var es=class n extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,p=d/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,p=(s+1)*(d-1)+m-1,g=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,p,y),o.push(p,g,y)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var da=class n extends Re{constructor(t=new ra(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new _t,h=new N,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function x(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),y(),g()}function p(_){h=t.getPointAt(_/e,h);let M=o.normals[_],S=o.binormals[_];for(let A=0;A<=s;A++){let b=A/s*Math.PI*2,w=Math.sin(b),v=-Math.cos(b);l.x=v*M.x+w*S.x,l.y=v*M.y+w*S.y,l.z=v*M.z+w*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){let S=(s+1)*(_-1)+(M-1),A=(s+1)*_+(M-1),b=(s+1)*_+M,w=(s+1)*(_-1)+M;m.push(S,A,w),m.push(A,b,w)}}function y(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)c.x=_/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new tu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var On=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pa=class extends On{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ti=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bl=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ol=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ml(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function x1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,a=2*e-i;break;case jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:o=t,l=2*i-e;break;case jh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+_*o[l+S]+M*o[u+S];return r}},kl=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Vl=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ml(e,this.TimeBufferType),this.values=Ml(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ml(t.times,Array),values:Ml(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&x1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Al;var vs=class extends zn{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ko;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Gl.prototype.ValueTypeName="color";var Hl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Hl.prototype.ValueTypeName="number";var Wl=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Qi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ma=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends zn{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ko;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Xl.prototype.ValueTypeName="vector";var ql=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},o0=new ql,Yl=class{constructor(t){this.manager=t!==void 0?t:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xa=class extends ga{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jh=new Le,ld=new N,cd=new N,su=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),Jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _a=class extends Zo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ru=class extends su{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new ru}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zl=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Eu="\\[\\]\\.:\\/",_1=new RegExp("["+Eu+"]","g"),Ru="[^"+Eu+"]",y1="[^"+Eu.replace("\\.","")+"]",v1=/((?:WC+[\/:])*)/.source.replace("WC",Ru),M1=/(WCOD+)?/.source.replace("WCOD",y1),b1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),T1=new RegExp("^"+v1+M1+b1+S1+"$"),w1=["material","materials","bones","map"],ou=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_1,"")}static parseTrackName(t){let e=T1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);w1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=ou;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);function Cu(n,t,e,i){let s=A1(i);switch(e){case gu:return n*t;case cc:return n*t/s.components*s.byteLength;case hc:return n*t/s.components*s.byteLength;case _u:return n*t*2/s.components*s.byteLength;case uc:return n*t*2/s.components*s.byteLength;case xu:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case fc:return n*t*4/s.components*s.byteLength;case Sa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wa:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:case gc:return Math.max(n,16)*Math.max(t,8)/4;case dc:case mc:return Math.max(n,8)*Math.max(t,8)/2;case xc:case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Uc:case Nc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zc:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A1(n){switch(n){case Mi:case fu:return{byteLength:1,components:1};case $r:case du:case Kr:return{byteLength:2,components:1};case ac:case lc:return{byteLength:2,components:4};case Ss:case oc:case bi:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function I0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function P1(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D1=`#ifdef USE_ALPHAHASH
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
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O1=`#ifdef USE_AOMAP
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
#endif`,z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k1=`#ifdef USE_BATCHING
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
#endif`,V1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e2=`#define PI 3.141592653589793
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
} // validated`,n2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i2=`vec3 transformedNormal = objectNormal;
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
#endif`,s2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l2="gl_FragColor = linearToOutputTexel( gl_FragColor );",c2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h2=`#ifdef USE_ENVMAP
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
#endif`,u2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f2=`#ifdef USE_ENVMAP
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
#endif`,d2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p2=`#ifdef USE_ENVMAP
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
#endif`,m2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y2=`#ifdef USE_GRADIENTMAP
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
}`,v2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S2=`uniform bool receiveShadow;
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
#endif`,T2=`#ifdef USE_ENVMAP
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
#endif`,w2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C2=`PhysicalMaterial material;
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
#endif`,I2=`struct PhysicalMaterial {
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
}`,P2=`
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
#endif`,L2=`#if defined( RE_IndirectDiffuse )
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
#endif`,D2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V2=`#if defined( USE_POINTS_UV )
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
#endif`,G2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`#ifdef USE_MORPHTARGETS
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
#endif`,Z2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Kg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,t3=`#define PHONG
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
}`,e3=`#define STANDARD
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
}`,n3=`#define STANDARD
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
}`,i3=`#define TOON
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
}`,s3=`#define TOON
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
}`,r3=`uniform float size;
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
}`,o3=`uniform vec3 diffuse;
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
}`,a3=`#include <common>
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
}`,l3=`uniform vec3 color;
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
}`,c3=`uniform float rotation;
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
}`,h3=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:L1,alphahash_pars_fragment:D1,alphamap_fragment:U1,alphamap_pars_fragment:N1,alphatest_fragment:F1,alphatest_pars_fragment:B1,aomap_fragment:O1,aomap_pars_fragment:z1,batching_pars_vertex:k1,batching_vertex:V1,begin_vertex:G1,beginnormal_vertex:H1,bsdfs:W1,iridescence_fragment:X1,bumpmap_pars_fragment:q1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:J1,clipping_planes_vertex:$1,color_fragment:K1,color_pars_fragment:j1,color_pars_vertex:Q1,color_vertex:t2,common:e2,cube_uv_reflection_fragment:n2,defaultnormal_vertex:i2,displacementmap_pars_vertex:s2,displacementmap_vertex:r2,emissivemap_fragment:o2,emissivemap_pars_fragment:a2,colorspace_fragment:l2,colorspace_pars_fragment:c2,envmap_fragment:h2,envmap_common_pars_fragment:u2,envmap_pars_fragment:f2,envmap_pars_vertex:d2,envmap_physical_pars_fragment:T2,envmap_vertex:p2,fog_vertex:m2,fog_pars_vertex:g2,fog_fragment:x2,fog_pars_fragment:_2,gradientmap_pars_fragment:y2,lightmap_pars_fragment:v2,lights_lambert_fragment:M2,lights_lambert_pars_fragment:b2,lights_pars_begin:S2,lights_toon_fragment:w2,lights_toon_pars_fragment:A2,lights_phong_fragment:E2,lights_phong_pars_fragment:R2,lights_physical_fragment:C2,lights_physical_pars_fragment:I2,lights_fragment_begin:P2,lights_fragment_maps:L2,lights_fragment_end:D2,logdepthbuf_fragment:U2,logdepthbuf_pars_fragment:N2,logdepthbuf_pars_vertex:F2,logdepthbuf_vertex:B2,map_fragment:O2,map_pars_fragment:z2,map_particle_fragment:k2,map_particle_pars_fragment:V2,metalnessmap_fragment:G2,metalnessmap_pars_fragment:H2,morphinstance_vertex:W2,morphcolor_vertex:X2,morphnormal_vertex:q2,morphtarget_pars_vertex:Y2,morphtarget_vertex:Z2,normal_fragment_begin:J2,normal_fragment_maps:$2,normal_pars_fragment:K2,normal_pars_vertex:j2,normal_vertex:Q2,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:og,premultiplied_alpha_fragment:ag,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:xg,skinning_pars_vertex:_g,skinning_vertex:yg,skinnormal_vertex:vg,specularmap_fragment:Mg,specularmap_pars_fragment:bg,tonemapping_fragment:Sg,tonemapping_pars_fragment:Tg,transmission_fragment:wg,transmission_pars_fragment:Ag,uv_pars_fragment:Eg,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Ig,background_vert:Pg,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ug,cube_vert:Ng,cube_frag:Fg,depth_vert:Bg,depth_frag:Og,distanceRGBA_vert:zg,distanceRGBA_frag:kg,equirect_vert:Vg,equirect_frag:Gg,linedashed_vert:Hg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:$g,meshnormal_vert:Kg,meshnormal_frag:jg,meshphong_vert:Qg,meshphong_frag:t3,meshphysical_vert:e3,meshphysical_frag:n3,meshtoon_vert:i3,meshtoon_frag:s3,points_vert:r3,points_frag:o3,shadow_vert:a3,shadow_frag:l3,sprite_vert:c3,sprite_frag:h3},Tt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Bi={basic:{uniforms:vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new oe(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:vn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:vn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new oe(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:vn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:vn([Tt.points,Tt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:vn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:vn([Tt.common,Tt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:vn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:vn([Tt.sprite,Tt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:vn([Tt.common,Tt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:vn([Tt.lights,Tt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Bi.physical={uniforms:vn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Gc={r:0,b:0,g:0},$s=new Qn,u3=new Le;function f3(n,t,e,i,s,r,o){let a=new oe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function x(_){let M=!1,S=m(_);S===null?g(a,l):S&&S.isColor&&(g(S,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,M){let S=m(M);S&&(S.isCubeTexture||S.mapping===Ma)?(h===void 0&&(h=new je(new yn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Js(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$s.copy(M.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u3.makeRotationFromEuler($s)),h.material.toneMapped=Ee.getTransfer(S.colorSpace)!==Ne,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new je(new Me(2,2),new Fn({name:"BackgroundMaterial",uniforms:Js(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(S.colorSpace)!==Ne,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,M){_.getRGB(Gc,wu(n)),i.buffers.color.setClear(Gc.r,Gc.g,Gc.b,M,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,g(a,l)},render:x,addToRenderList:p,dispose:y}}function d3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(T,R,L,D,U){let V=!1,O=u(D,L,R);r!==O&&(r=O,c(r.object)),V=d(T,D,L,U),V&&m(T,D,L,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(T,R,L,D),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function u(T,R,L){let D=L.wireframe===!0,U=i[T.id];U===void 0&&(U={},i[T.id]=U);let V=U[R.id];V===void 0&&(V={},U[R.id]=V);let O=V[D];return O===void 0&&(O=f(l()),V[D]=O),O}function f(T){let R=[],L=[],D=[];for(let U=0;U<e;U++)R[U]=0,L[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:T,attributes:{},index:null}}function d(T,R,L,D){let U=r.attributes,V=R.attributes,O=0,F=L.getAttributes();for(let k in F)if(F[k].location>=0){let it=U[k],ot=V[k];if(ot===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(ot=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(ot=T.instanceColor)),it===void 0||it.attribute!==ot||ot&&it.data!==ot.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function m(T,R,L,D){let U={},V=R.attributes,O=0,F=L.getAttributes();for(let k in F)if(F[k].location>=0){let it=V[k];it===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(it=T.instanceColor));let ot={};ot.attribute=it,it&&it.data&&(ot.data=it.data),U[k]=ot,O++}r.attributes=U,r.attributesNum=O,r.index=D}function x(){let T=r.newAttributes;for(let R=0,L=T.length;R<L;R++)T[R]=0}function p(T){g(T,0)}function g(T,R){let L=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;L[T]=1,D[T]===0&&(n.enableVertexAttribArray(T),D[T]=1),U[T]!==R&&(n.vertexAttribDivisor(T,R),U[T]=R)}function y(){let T=r.newAttributes,R=r.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==T[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function _(T,R,L,D,U,V,O){O===!0?n.vertexAttribIPointer(T,R,L,U,V):n.vertexAttribPointer(T,R,L,D,U,V)}function M(T,R,L,D){x();let U=D.attributes,V=L.getAttributes(),O=R.defaultAttributeValues;for(let F in V){let k=V[F];if(k.location>=0){let Y=U[F];if(Y===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),Y!==void 0){let it=Y.normalized,ot=Y.itemSize,ut=t.get(Y);if(ut===void 0)continue;let At=ut.buffer,Bt=ut.type,Yt=ut.bytesPerElement,nt=Bt===n.INT||Bt===n.UNSIGNED_INT||Y.gpuType===oc;if(Y.isInterleavedBufferAttribute){let rt=Y.data,Et=rt.stride,jt=Y.offset;if(rt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<k.locationSize;Rt++)g(k.location+Rt,rt.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<k.locationSize;Rt++)p(k.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,At);for(let Rt=0;Rt<k.locationSize;Rt++)_(k.location+Rt,ot/k.locationSize,Bt,it,Et*Yt,(jt+ot/k.locationSize*Rt)*Yt,nt)}else{if(Y.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)g(k.location+rt,Y.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let rt=0;rt<k.locationSize;rt++)p(k.location+rt);n.bindBuffer(n.ARRAY_BUFFER,At);for(let rt=0;rt<k.locationSize;rt++)_(k.location+rt,ot/k.locationSize,Bt,it,ot*Yt,ot/k.locationSize*rt*Yt,nt)}}else if(O!==void 0){let it=O[F];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(k.location,it);break;case 3:n.vertexAttrib3fv(k.location,it);break;case 4:n.vertexAttrib4fv(k.location,it);break;default:n.vertexAttrib1fv(k.location,it)}}}}y()}function S(){w();for(let T in i){let R=i[T];for(let L in R){let D=R[L];for(let U in D)h(D[U].object),delete D[U];delete R[L]}delete i[T]}}function A(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let L in R){let D=R[L];for(let U in D)h(D[U].object),delete D[U];delete R[L]}delete i[T.id]}function b(T){for(let R in i){let L=i[R];if(L[T.id]===void 0)continue;let D=L[T.id];for(let U in D)h(D[U].object),delete D[U];delete L[T.id]}}function w(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function p3(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function m3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==ei&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===Kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Mi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==bi&&!w)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:S,maxSamples:A}}function g3(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ii,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,_=y*4,M=g.clippingState||null;l.value=M,M=h(m,f,_,d);for(let S=0;S!==_;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function x3(n){let t=new WeakMap;function e(o,a){return a===ic?o.mapping=Ys:a===sc&&(o.mapping=Zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ic||a===sc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gr(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var eo=4,a0=[.125,.215,.35,.446,.526,.582],Qs=20,Iu=new _a,l0=new oe,Pu=null,Lu=0,Du=0,Uu=!1,js=(1+Math.sqrt(5))/2,to=1/js,c0=[new N(-js,to,0),new N(js,to,0),new N(-to,0,js),new N(to,0,js),new N(0,js,-to),new N(0,js,to),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],_3=new N,io=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=_3}=r;Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pu,Lu,Du),this._renderer.xr.enabled=Uu,t.scissorTest=!1,Hc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Kr,format:ei,colorSpace:Hs,depthBuffer:!1},s=h0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=h0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y3(r)),this._blurMaterial=v3(r,t,e)}return s}_compileMaterial(t){let e=new je(this._lodPlanes[0],t);this._renderer.compile(e,Iu)}_sceneToCubeUV(t,e,i,s,r){let l=new un(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(l0),u.toneMapping=is,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new $t({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),p=new je(new yn,x),g=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,g=!0):(x.color.copy(l0),g=!0);for(let _=0;_<6;_++){let M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let S=this._cubeSize;Hc(s,M*S,_>2?S:0,S,S),u.setRenderTarget(s),g&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ys||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=u0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Hc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Iu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=c0[(s-r-1)%c0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Qs-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):Qs;p>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Qs}`);let g=[],y=0;for(let b=0;b<Qs;++b){let w=b/x,v=Math.exp(-w*w/2);g.push(v),b===0?y+=v:b<p&&(y+=2*v)}for(let b=0;b<g.length;b++)g[b]=g[b]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-i;let M=this._sizeLods[s],S=3*M*(s>_-eo?s-_+eo:0),A=4*(this._cubeSize-M);Hc(e,S,A,3*M,2*M),l.setRenderTarget(e),l.render(u,Iu)}};function y3(n){let t=[],e=[],i=[],s=n,r=n-eo+1+a0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-eo?l=a0[o-n+eo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,p=2,g=1,y=new Float32Array(x*m*d),_=new Float32Array(p*m*d),M=new Float32Array(g*m*d);for(let A=0;A<d;A++){let b=A%3*2/3-1,w=A>2?0:-1,v=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];y.set(v,x*m*A),_.set(f,p*m*A);let T=[A,A,A,A,A,A];M.set(T,g*m*A)}let S=new Re;S.setAttribute("position",new rn(y,x)),S.setAttribute("uv",new rn(_,p)),S.setAttribute("faceIndex",new rn(M,g)),t.push(S),s>eo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function h0(n,t,e){let i=new jn(n,t,e);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function v3(n,t,e){let i=new Float32Array(Qs),s=new N(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function u0(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function f0(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Wu(){return`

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
	`}function M3(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ic||l===sc,h=l===Ys||l===Zs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new io(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new io(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function b3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function S3(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,M=y.length;_<M;_+=3){let S=y[_+0],A=y[_+1],b=y[_+2];f.push(S,A,A,b,b,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let S=_+0,A=_+1,b=_+2;f.push(S,A,A,b,b,S)}}else return;let p=new(Tu(f)?Yo:qo)(f,1);p.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function T3(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];e.update(p,i,1)}function u(f,d,m,x){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)c(f[g]/o,d[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let g=0;for(let y=0;y<m;y++)g+=d[y]*x[y];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function A3(n,t,e){let i=new WeakMap,s=new $e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let v=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=a.attributes.position.count*_,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*S*4*u),b=new Wo(A,M,S,u);b.type=bi,b.needsUpdate=!0;let w=_*4;for(let T=0;T<u;T++){let R=p[T],L=g[T],D=y[T],U=M*S*4*T;for(let V=0;V<R.count;V++){let O=V*w;d===!0&&(s.fromBufferAttribute(R,V),A[U+O+0]=s.x,A[U+O+1]=s.y,A[U+O+2]=s.z,A[U+O+3]=0),m===!0&&(s.fromBufferAttribute(L,V),A[U+O+4]=s.x,A[U+O+5]=s.y,A[U+O+6]=s.z,A[U+O+7]=0),x===!0&&(s.fromBufferAttribute(D,V),A[U+O+8]=s.x,A[U+O+9]=s.y,A[U+O+10]=s.z,A[U+O+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new _t(M,S)},i.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function E3(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var P0=new An,d0=new ta(1,1),L0=new Wo,D0=new Il,U0=new Jo,p0=[],m0=[],g0=new Float32Array(16),x0=new Float32Array(9),_0=new Float32Array(4);function so(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=p0[s];if(r===void 0&&(r=new Float32Array(s),p0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function qc(n,t){let e=m0[t];e===void 0&&(e=new Int32Array(t),m0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function R3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function C3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function I3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function P3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function L3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;_0.set(i),n.uniformMatrix2fv(this.addr,!1,_0),an(e,i)}}function D3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;x0.set(i),n.uniformMatrix3fv(this.addr,!1,x0),an(e,i)}}function U3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;g0.set(i),n.uniformMatrix4fv(this.addr,!1,g0),an(e,i)}}function N3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function F3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function B3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function O3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function z3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function k3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function V3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function G3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function H3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(d0.compareFunction=yu,r=d0):r=P0,e.setTexture2D(t||r,s)}function W3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||D0,s)}function X3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||U0,s)}function q3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||L0,s)}function Y3(n){switch(n){case 5126:return R3;case 35664:return C3;case 35665:return I3;case 35666:return P3;case 35674:return L3;case 35675:return D3;case 35676:return U3;case 5124:case 35670:return N3;case 35667:case 35671:return F3;case 35668:case 35672:return B3;case 35669:case 35673:return O3;case 5125:return z3;case 36294:return k3;case 36295:return V3;case 36296:return G3;case 35678:case 36198:case 36298:case 36306:case 35682:return H3;case 35679:case 36299:case 36307:return W3;case 35680:case 36300:case 36308:case 36293:return X3;case 36289:case 36303:case 36311:case 36292:return q3}}function Z3(n,t){n.uniform1fv(this.addr,t)}function J3(n,t){let e=so(t,this.size,2);n.uniform2fv(this.addr,e)}function $3(n,t){let e=so(t,this.size,3);n.uniform3fv(this.addr,e)}function K3(n,t){let e=so(t,this.size,4);n.uniform4fv(this.addr,e)}function j3(n,t){let e=so(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Q3(n,t){let e=so(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function tx(n,t){let e=so(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ex(n,t){n.uniform1iv(this.addr,t)}function nx(n,t){n.uniform2iv(this.addr,t)}function ix(n,t){n.uniform3iv(this.addr,t)}function sx(n,t){n.uniform4iv(this.addr,t)}function rx(n,t){n.uniform1uiv(this.addr,t)}function ox(n,t){n.uniform2uiv(this.addr,t)}function ax(n,t){n.uniform3uiv(this.addr,t)}function lx(n,t){n.uniform4uiv(this.addr,t)}function cx(n,t,e){let i=this.cache,s=t.length,r=qc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||P0,r[o])}function hx(n,t,e){let i=this.cache,s=t.length,r=qc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||D0,r[o])}function ux(n,t,e){let i=this.cache,s=t.length,r=qc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||U0,r[o])}function fx(n,t,e){let i=this.cache,s=t.length,r=qc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||L0,r[o])}function dx(n){switch(n){case 5126:return Z3;case 35664:return J3;case 35665:return $3;case 35666:return K3;case 35674:return j3;case 35675:return Q3;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}var Fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Y3(e.type)}},Bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dx(e.type)}},Ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function y0(n,t){n.seq.push(t),n.map[t.id]=t}function px(n,t,e){let i=n.name,s=i.length;for(Nu.lastIndex=0;;){let r=Nu.exec(i),o=Nu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){y0(e,c===void 0?new Fu(a,n,t):new Bu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ou(a),y0(e,u)),e=u}}}var no=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);px(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function v0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var mx=37297,gx=0;function xx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var M0=new ge;function _x(n){Ee._getMatrix(M0,Ee.workingColorSpace,n);let t=`mat3( ${M0.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Vo:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function b0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+xx(n.getShaderSource(t),a)}else return r}function yx(n,t){let e=_x(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vx(n,t){let e;switch(t){case Dd:e="Linear";break;case Ud:e="Reinhard";break;case Nd:e="Cineon";break;case Fd:e="ACESFilmic";break;case Od:e="AgX";break;case zd:e="Neutral";break;case Bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new N;function Mx(){Ee.getLuminanceCoefficients(Wc);let n=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Sx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ea(n){return n!==""}function S0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function T0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(n){return n.replace(wx,Ex)}var Ax=new Map;function Ex(n,t){let e=be[t];if(e===void 0){let i=Ax.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zu(e)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(n){return n.replace(Rx,Cx)}function Cx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function A0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ix(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Px(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ys:case Zs:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Lx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function Dx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nc:t="ENVMAP_BLENDING_MULTIPLY";break;case Pd:t="ENVMAP_BLENDING_MIX";break;case Ld:t="ENVMAP_BLENDING_ADD";break}return t}function Ux(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Nx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ix(e),c=Px(e),h=Lx(e),u=Dx(e),f=Ux(e),d=bx(e),m=Sx(r),x=s.createProgram(),p,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ea).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ea).join(`
`),g.length>0&&(g+=`
`)):(p=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),g=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?be.tonemapping_pars_fragment:"",e.toneMapping!==is?vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,yx("linearToOutputTexel",e.outputColorSpace),Mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=zu(o),o=S0(o,e),o=T0(o,e),a=zu(a),a=S0(a,e),a=T0(a,e),o=w0(o),a=w0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=y+p+o,M=y+g+a,S=v0(s,s.VERTEX_SHADER,_),A=v0(s,s.FRAGMENT_SHADER,M);s.attachShader(x,S),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(A)||"",V=L.trim(),O=D.trim(),F=U.trim(),k=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,A);else{let it=b0(s,S,"vertex"),ot=b0(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+it+`
`+ot)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||F==="")&&(Y=!1);Y&&(R.diagnostics={runnable:k,programLog:V,vertexShader:{log:O,prefix:p},fragmentShader:{log:F,prefix:g}})}s.deleteShader(S),s.deleteShader(A),w=new no(s,x),v=Tx(s,x)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,mx)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}var Fx=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vu(t),e.set(t,i)),i}},Vu=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Bx(n,t,e,i,s,r,o){let a=new Xo,l=new ku,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,T,R,L,D){let U=L.fog,V=D.geometry,O=v.isMeshStandardMaterial?L.environment:null,F=(v.isMeshStandardMaterial?e:t).get(v.envMap||O),k=F&&F.mapping===Ma?F.image.height:null,Y=m[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ot=it!==void 0?it.length:0,ut=0;V.morphAttributes.position!==void 0&&(ut=1),V.morphAttributes.normal!==void 0&&(ut=2),V.morphAttributes.color!==void 0&&(ut=3);let At,Bt,Yt,nt;if(Y){let Pe=Bi[Y];At=Pe.vertexShader,Bt=Pe.fragmentShader}else At=v.vertexShader,Bt=v.fragmentShader,l.update(v),Yt=l.getVertexShaderID(v),nt=l.getFragmentShaderID(v);let rt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),jt=D.isInstancedMesh===!0,Rt=D.isBatchedMesh===!0,Qt=!!v.map,ke=!!v.matcap,P=!!F,q=!!v.aoMap,et=!!v.lightMap,W=!!v.bumpMap,$=!!v.normalMap,Ct=!!v.displacementMap,ht=!!v.emissiveMap,Z=!!v.metalnessMap,Vt=!!v.roughnessMap,vt=v.anisotropy>0,I=v.clearcoat>0,E=v.dispersion>0,G=v.iridescence>0,J=v.sheen>0,st=v.transmission>0,Q=vt&&!!v.anisotropyMap,zt=I&&!!v.clearcoatMap,Mt=I&&!!v.clearcoatNormalMap,Gt=I&&!!v.clearcoatRoughnessMap,Zt=G&&!!v.iridescenceMap,mt=G&&!!v.iridescenceThicknessMap,Pt=J&&!!v.sheenColorMap,ie=J&&!!v.sheenRoughnessMap,Jt=!!v.specularMap,Lt=!!v.specularColorMap,_e=!!v.specularIntensityMap,z=st&&!!v.transmissionMap,xt=st&&!!v.thicknessMap,St=!!v.gradientMap,Ot=!!v.alphaMap,dt=v.alphaTest>0,lt=!!v.alphaHash,Xt=!!v.extensions,me=is;v.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(me=n.toneMapping);let Ge={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:At,fragmentShader:Bt,defines:v.defines,customVertexShaderID:Yt,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&D._colorsTexture!==null,instancing:jt,instancingColor:jt&&D.instanceColor!==null,instancingMorph:jt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Hs,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:ke,envMap:P,envMapMode:P&&F.mapping,envMapCubeUVHeight:k,aoMap:q,lightMap:et,bumpMap:W,normalMap:$,displacementMap:f&&Ct,emissiveMap:ht,normalMapObjectSpace:$&&v.normalMapType===Hd,normalMapTangentSpace:$&&v.normalMapType===Vc,metalnessMap:Z,roughnessMap:Vt,anisotropy:vt,anisotropyMap:Q,clearcoat:I,clearcoatMap:zt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Gt,dispersion:E,iridescence:G,iridescenceMap:Zt,iridescenceThicknessMap:mt,sheen:J,sheenColorMap:Pt,sheenRoughnessMap:ie,specularMap:Jt,specularColorMap:Lt,specularIntensityMap:_e,transmission:st,transmissionMap:z,thicknessMap:xt,gradientMap:St,opaque:v.transparent===!1&&v.blending===Vs&&v.alphaToCoverage===!1,alphaMap:Ot,alphaTest:dt,alphaHash:lt,combine:v.combine,mapUv:Qt&&x(v.map.channel),aoMapUv:q&&x(v.aoMap.channel),lightMapUv:et&&x(v.lightMap.channel),bumpMapUv:W&&x(v.bumpMap.channel),normalMapUv:$&&x(v.normalMap.channel),displacementMapUv:Ct&&x(v.displacementMap.channel),emissiveMapUv:ht&&x(v.emissiveMap.channel),metalnessMapUv:Z&&x(v.metalnessMap.channel),roughnessMapUv:Vt&&x(v.roughnessMap.channel),anisotropyMapUv:Q&&x(v.anisotropyMap.channel),clearcoatMapUv:zt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Zt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ie&&x(v.sheenRoughnessMap.channel),specularMapUv:Jt&&x(v.specularMap.channel),specularColorMapUv:Lt&&x(v.specularColorMap.channel),specularIntensityMapUv:_e&&x(v.specularIntensityMap.channel),transmissionMapUv:z&&x(v.transmissionMap.channel),thicknessMapUv:xt&&x(v.thicknessMap.channel),alphaMapUv:Ot&&x(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&($||vt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Qt||Ot),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ut,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&Ee.getTransfer(v.map.colorSpace)===Ne,decodeVideoTextureEmissive:ht&&v.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(v.emissiveMap.colorSpace)===Ne,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ze,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&v.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function g(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)T.push(R),T.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(y(T,v),_(T,v),T.push(n.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function y(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function _(v,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let T=m[v.type],R;if(T){let L=Bi[T];R=t0.clone(L.uniforms)}else R=v.uniforms;return R}function S(v,T){let R;for(let L=0,D=h.length;L<D;L++){let U=h[L];if(U.cacheKey===T){R=U,++R.usedTimes;break}}return R===void 0&&(R=new Nx(n,T,v,r),h.push(R)),R}function A(v){if(--v.usedTimes===0){let T=h.indexOf(v);h[T]=h[h.length-1],h.pop(),v.destroy()}}function b(v){l.remove(v)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:M,acquireProgram:S,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:w}}function Ox(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function E0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function R0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,p){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},n[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),t++,g}function a(u,f,d,m,x,p){let g=o(u,f,d,m,x,p);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(u,f,d,m,x,p){let g=o(u,f,d,m,x,p);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||zx),i.length>1&&i.sort(f||E0),s.length>1&&s.sort(f||E0)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function kx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new R0,n.set(i,[o])):s>=r.length?(o=new R0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Vx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new oe};break;case"SpotLight":e={position:new N,direction:new N,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Gx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hx=0;function Wx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Xx(n){let t=new Vx,e=Gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new Le,o=new Le;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,y=0,_=0,M=0,S=0,A=0,b=0;c.sort(Wx);for(let v=0,T=c.length;v<T;v++){let R=c[v],L=R.color,D=R.intensity,U=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*D,u+=L.g*D,f+=L.b*D;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],D);b++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let F=R.shadow,k=e.get(R);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=R.shadow.matrix,y++}i.directional[d]=O,d++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(L).multiplyScalar(D),O.distance=U,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[x]=O;let F=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,F.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[x]=F.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=V,M++}x++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(L).multiplyScalar(D),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=O,p++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let F=R.shadow,k=e.get(R);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=R.shadow.matrix,_++}i.point[m]=O,m++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(D),O.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[g]=O,g++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let w=i.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==p||w.hemiLength!==g||w.numDirectionalShadows!==y||w.numPointShadows!==_||w.numSpotShadows!==M||w.numSpotMaps!==S||w.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,w.directionalLength=d,w.pointLength=m,w.spotLength=x,w.rectAreaLength=p,w.hemiLength=g,w.numDirectionalShadows=y,w.numPointShadows=_,w.numSpotShadows=M,w.numSpotMaps=S,w.numLightProbes=b,i.version=Hx++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,p=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let _=c[g];if(_.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(_.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let M=i.rectArea[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function C0(n){let t=new Xx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function qx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new C0(n),t.set(s,[a])):r>=o.length?(a=new C0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`;function Jx(n,t,e){let i=new qr,s=new _t,r=new _t,o=new $e,a=new Bl({depthPacking:Gd}),l=new Ol,c={},h=e.maxTextureSize,u={[Ki]:fn,[fn]:Ki,[ze]:ze},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Yx,fragmentShader:Zx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Re;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let g=this.type;this.render=function(A,b,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let v=n.getRenderTarget(),T=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ns),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=g!==Fi&&this.type===Fi,U=g===Fi&&this.type!==Fi;for(let V=0,O=A.length;V<O;V++){let F=A[V],k=F.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||D===!0||U===!0){let ot=this.type!==Fi?{minFilter:Cn,magFilter:Cn}:{};k.map!==null&&k.map.dispose(),k.map=new jn(s.x,s.y,ot),k.map.texture.name=F.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let it=k.getViewportCount();for(let ot=0;ot<it;ot++){let ut=k.getViewport(ot);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),L.viewport(o),k.updateMatrices(F,ot),i=k.getFrustum(),M(b,w,k.camera,F,this.type)}k.isPointLightShadow!==!0&&this.type===Fi&&y(k,w),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(v,T,R)};function y(A,b){let w=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new jn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,w,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,w,d,x,null)}function _(A,b,w,v){let T=null,R=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)T=R;else if(T=w.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=T.uuid,D=b.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let V=U[D];V===void 0&&(V=T.clone(),U[D]=V,b.addEventListener("dispose",S)),T=V}if(T.visible=b.visible,T.wireframe=b.wireframe,v===Fi?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:u[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=w}return T}function M(A,b,w,v,T){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===Fi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let D=t.update(A),U=A.material;if(Array.isArray(U)){let V=D.groups;for(let O=0,F=V.length;O<F;O++){let k=V[O],Y=U[k.materialIndex];if(Y&&Y.visible){let it=_(A,Y,v,T);A.onBeforeShadow(n,A,b,w,D,it,k),n.renderBufferDirect(w,null,D,it,A,k),A.onAfterShadow(n,A,b,w,D,it,k)}}}else if(U.visible){let V=_(A,U,v,T);A.onBeforeShadow(n,A,b,w,D,V,null),n.renderBufferDirect(w,null,D,V,A,null),A.onAfterShadow(n,A,b,w,D,V,null)}}let L=A.children;for(let D=0,U=L.length;D<U;D++)M(L[D],b,w,v,T)}function S(A){A.target.removeEventListener("dispose",S);for(let w in c){let v=c[w],T=A.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}var $x={[Jl]:$l,[Kl]:tc,[jl]:ec,[Gs]:Ql,[$l]:Jl,[tc]:Kl,[ec]:jl,[Ql]:Gs};function Kx(n,t){function e(){let z=!1,xt=new $e,St=null,Ot=new $e(0,0,0,0);return{setMask:function(dt){St!==dt&&!z&&(n.colorMask(dt,dt,dt,dt),St=dt)},setLocked:function(dt){z=dt},setClear:function(dt,lt,Xt,me,Ge){Ge===!0&&(dt*=me,lt*=me,Xt*=me),xt.set(dt,lt,Xt,me),Ot.equals(xt)===!1&&(n.clearColor(dt,lt,Xt,me),Ot.copy(xt))},reset:function(){z=!1,St=null,Ot.set(-1,0,0,0)}}}function i(){let z=!1,xt=!1,St=null,Ot=null,dt=null;return{setReversed:function(lt){if(xt!==lt){let Xt=t.get("EXT_clip_control");lt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),xt=lt;let me=dt;dt=null,this.setClear(me)}},getReversed:function(){return xt},setTest:function(lt){lt?rt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(lt){St!==lt&&!z&&(n.depthMask(lt),St=lt)},setFunc:function(lt){if(xt&&(lt=$x[lt]),Ot!==lt){switch(lt){case Jl:n.depthFunc(n.NEVER);break;case $l:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case jl:n.depthFunc(n.EQUAL);break;case Ql:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ot=lt}},setLocked:function(lt){z=lt},setClear:function(lt){dt!==lt&&(xt&&(lt=1-lt),n.clearDepth(lt),dt=lt)},reset:function(){z=!1,St=null,Ot=null,dt=null,xt=!1}}}function s(){let z=!1,xt=null,St=null,Ot=null,dt=null,lt=null,Xt=null,me=null,Ge=null;return{setTest:function(Pe){z||(Pe?rt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(Pe){xt!==Pe&&!z&&(n.stencilMask(Pe),xt=Pe)},setFunc:function(Pe,Hi,Ci){(St!==Pe||Ot!==Hi||dt!==Ci)&&(n.stencilFunc(Pe,Hi,Ci),St=Pe,Ot=Hi,dt=Ci)},setOp:function(Pe,Hi,Ci){(lt!==Pe||Xt!==Hi||me!==Ci)&&(n.stencilOp(Pe,Hi,Ci),lt=Pe,Xt=Hi,me=Ci)},setLocked:function(Pe){z=Pe},setClear:function(Pe){Ge!==Pe&&(n.clearStencil(Pe),Ge=Pe)},reset:function(){z=!1,xt=null,St=null,Ot=null,dt=null,lt=null,Xt=null,me=null,Ge=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,p=null,g=null,y=null,_=null,M=null,S=null,A=null,b=new oe(0,0,0),w=0,v=!1,T=null,R=null,L=null,D=null,U=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,F=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=F>=2);let Y=null,it={},ot=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),At=new $e().fromArray(ot),Bt=new $e().fromArray(ut);function Yt(z,xt,St,Ot){let dt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(z,lt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<St;Xt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(xt+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return lt}let nt={};nt[n.TEXTURE_2D]=Yt(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=Yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=Yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=Yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(Gs),W(!1),$(au),rt(n.CULL_FACE),q(ns);function rt(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Et(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function jt(z,xt){return u[z]!==xt?(n.bindFramebuffer(z,xt),u[z]=xt,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=xt),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function Rt(z,xt){let St=d,Ot=!1;if(z){St=f.get(xt),St===void 0&&(St=[],f.set(xt,St));let dt=z.textures;if(St.length!==dt.length||St[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Xt=dt.length;lt<Xt;lt++)St[lt]=n.COLOR_ATTACHMENT0+lt;St.length=dt.length,Ot=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,Ot=!0);Ot&&n.drawBuffers(St)}function Qt(z){return m!==z?(n.useProgram(z),m=z,!0):!1}let ke={[_s]:n.FUNC_ADD,[pd]:n.FUNC_SUBTRACT,[md]:n.FUNC_REVERSE_SUBTRACT};ke[gd]=n.MIN,ke[xd]=n.MAX;let P={[_d]:n.ZERO,[yd]:n.ONE,[vd]:n.SRC_COLOR,[Sl]:n.SRC_ALPHA,[Ad]:n.SRC_ALPHA_SATURATE,[Td]:n.DST_COLOR,[bd]:n.DST_ALPHA,[Md]:n.ONE_MINUS_SRC_COLOR,[Tl]:n.ONE_MINUS_SRC_ALPHA,[wd]:n.ONE_MINUS_DST_COLOR,[Sd]:n.ONE_MINUS_DST_ALPHA,[Ed]:n.CONSTANT_COLOR,[Rd]:n.ONE_MINUS_CONSTANT_COLOR,[Cd]:n.CONSTANT_ALPHA,[Id]:n.ONE_MINUS_CONSTANT_ALPHA};function q(z,xt,St,Ot,dt,lt,Xt,me,Ge,Pe){if(z===ns){x===!0&&(Et(n.BLEND),x=!1);return}if(x===!1&&(rt(n.BLEND),x=!0),z!==dd){if(z!==p||Pe!==v){if((g!==_s||M!==_s)&&(n.blendEquation(n.FUNC_ADD),g=_s,M=_s),Pe)switch(z){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case va:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,_=null,S=null,A=null,b.set(0,0,0),w=0,p=z,v=Pe}return}dt=dt||xt,lt=lt||St,Xt=Xt||Ot,(xt!==g||dt!==M)&&(n.blendEquationSeparate(ke[xt],ke[dt]),g=xt,M=dt),(St!==y||Ot!==_||lt!==S||Xt!==A)&&(n.blendFuncSeparate(P[St],P[Ot],P[lt],P[Xt]),y=St,_=Ot,S=lt,A=Xt),(me.equals(b)===!1||Ge!==w)&&(n.blendColor(me.r,me.g,me.b,Ge),b.copy(me),w=Ge),p=z,v=!1}function et(z,xt){z.side===ze?Et(n.CULL_FACE):rt(n.CULL_FACE);let St=z.side===fn;xt&&(St=!St),W(St),z.blending===Vs&&z.transparent===!1?q(ns):q(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ot=z.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ht(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function W(z){T!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),T=z)}function $(z){z!==hd?(rt(n.CULL_FACE),z!==R&&(z===au?n.cullFace(n.BACK):z===ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),R=z}function Ct(z){z!==L&&(O&&n.lineWidth(z),L=z)}function ht(z,xt,St){z?(rt(n.POLYGON_OFFSET_FILL),(D!==xt||U!==St)&&(n.polygonOffset(xt,St),D=xt,U=St)):Et(n.POLYGON_OFFSET_FILL)}function Z(z){z?rt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function Vt(z){z===void 0&&(z=n.TEXTURE0+V-1),Y!==z&&(n.activeTexture(z),Y=z)}function vt(z,xt,St){St===void 0&&(Y===null?St=n.TEXTURE0+V-1:St=Y);let Ot=it[St];Ot===void 0&&(Ot={type:void 0,texture:void 0},it[St]=Ot),(Ot.type!==z||Ot.texture!==xt)&&(Y!==St&&(n.activeTexture(St),Y=St),n.bindTexture(z,xt||nt[z]),Ot.type=z,Ot.texture=xt)}function I(){let z=it[Y];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Gt(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Zt(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(z){At.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),At.copy(z))}function ie(z){Bt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Bt.copy(z))}function Jt(z,xt){let St=c.get(xt);St===void 0&&(St=new WeakMap,c.set(xt,St));let Ot=St.get(z);Ot===void 0&&(Ot=n.getUniformBlockIndex(xt,z.name),St.set(z,Ot))}function Lt(z,xt){let Ot=c.get(xt).get(z);l.get(xt)!==Ot&&(n.uniformBlockBinding(xt,Ot,z.__bindingPointIndex),l.set(xt,Ot))}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Y=null,it={},u={},f=new WeakMap,d=[],m=null,x=!1,p=null,g=null,y=null,_=null,M=null,S=null,A=null,b=new oe(0,0,0),w=0,v=!1,T=null,R=null,L=null,D=null,U=null,At.set(0,0,n.canvas.width,n.canvas.height),Bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Et,bindFramebuffer:jt,drawBuffers:Rt,useProgram:Qt,setBlending:q,setMaterial:et,setFlipSided:W,setCullFace:$,setLineWidth:Ct,setPolygonOffset:ht,setScissorTest:Z,activeTexture:Vt,bindTexture:vt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Zt,texImage3D:mt,updateUBOMapping:Jt,uniformBlockBinding:Lt,texStorage2D:Mt,texStorage3D:Gt,texSubImage2D:J,texSubImage3D:st,compressedTexSubImage2D:Q,compressedTexSubImage3D:zt,scissor:Pt,viewport:ie,reset:_e}}function jx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return d?new OffscreenCanvas(I,E):Ho("canvas")}function x(I,E,G){let J=1,st=vt(I);if((st.width>G||st.height>G)&&(J=G/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(J*st.width),zt=Math.floor(J*st.height);u===void 0&&(u=m(Q,zt));let Mt=E?m(Q,zt):u;return Mt.width=Q,Mt.height=zt,Mt.getContext("2d").drawImage(I,0,0,Q,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+zt+")."),Mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function p(I){return I.generateMipmaps}function g(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,E,G,J,st=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=E;if(E===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),E===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),E===n.RGBA){let zt=st?Vo:Ee.getTransfer(J);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=zt===Ne?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(I,E){let G;return I?E===null||E===Ss||E===jr?G=n.DEPTH24_STENCIL8:E===bi?G=n.DEPTH32F_STENCIL8:E===$r&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ss||E===jr?G=n.DEPTH_COMPONENT24:E===bi?G=n.DEPTH_COMPONENT32F:E===$r&&(G=n.DEPTH_COMPONENT16),G}function S(I,E){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Cn&&I.minFilter!==gi?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=I.target;E.removeEventListener("dispose",A),w(E),E.isVideoTexture&&h.delete(E)}function b(I){let E=I.target;E.removeEventListener("dispose",b),T(E)}function w(I){let E=i.get(I);if(E.__webglInit===void 0)return;let G=I.source,J=f.get(G);if(J){let st=J[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&v(I),Object.keys(J).length===0&&f.delete(G)}i.remove(I)}function v(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let G=I.source,J=f.get(G);delete J[E.__cacheKey],o.memory.textures--}function T(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let st=0;st<E.__webglFramebuffer[J].length;st++)n.deleteFramebuffer(E.__webglFramebuffer[J][st]);else n.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)n.deleteFramebuffer(E.__webglFramebuffer[J]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=I.textures;for(let J=0,st=G.length;J<st;J++){let Q=i.get(G[J]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(G[J])}i.remove(I)}let R=0;function L(){R=0}function D(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function U(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function V(I,E){let G=i.get(I);if(I.isVideoTexture&&Z(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function O(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){nt(G,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function F(I,E){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){nt(G,I,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function k(I,E){let G=i.get(I);if(I.version>0&&G.__version!==I.version){rt(G,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let Y={[_n]:n.REPEAT,[xs]:n.CLAMP_TO_EDGE,[wl]:n.MIRRORED_REPEAT},it={[Cn]:n.NEAREST,[kd]:n.NEAREST_MIPMAP_NEAREST,[ba]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[rc]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},ot={[Wd]:n.NEVER,[$d]:n.ALWAYS,[Xd]:n.LESS,[yu]:n.LEQUAL,[qd]:n.EQUAL,[Jd]:n.GEQUAL,[Yd]:n.GREATER,[Zd]:n.NOTEQUAL};function ut(I,E){if(E.type===bi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===gi||E.magFilter===rc||E.magFilter===ba||E.magFilter===bs||E.minFilter===gi||E.minFilter===rc||E.minFilter===ba||E.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Y[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Y[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Y[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,it[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Cn||E.minFilter!==ba&&E.minFilter!==bs||E.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function At(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",A));let J=E.source,st=f.get(J);st===void 0&&(st={},f.set(J,st));let Q=U(E);if(Q!==I.__cacheKey){st[Q]===void 0&&(st[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[Q].usedTimes++;let zt=st[I.__cacheKey];zt!==void 0&&(st[I.__cacheKey].usedTimes--,zt.usedTimes===0&&v(E)),I.__cacheKey=Q,I.__webglTexture=st[Q].texture}return G}function Bt(I,E,G){return Math.floor(Math.floor(I/G)/E)}function Yt(I,E,G,J){let Q=I.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,J,E.data);else{Q.sort((mt,Pt)=>mt.start-Pt.start);let zt=0;for(let mt=1;mt<Q.length;mt++){let Pt=Q[zt],ie=Q[mt],Jt=Pt.start+Pt.count,Lt=Bt(ie.start,E.width,4),_e=Bt(Pt.start,E.width,4);ie.start<=Jt+1&&Lt===_e&&Bt(ie.start+ie.count-1,E.width,4)===Lt?Pt.count=Math.max(Pt.count,ie.start+ie.count-Pt.start):(++zt,Q[zt]=ie)}Q.length=zt+1;let Mt=n.getParameter(n.UNPACK_ROW_LENGTH),Gt=n.getParameter(n.UNPACK_SKIP_PIXELS),Zt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let mt=0,Pt=Q.length;mt<Pt;mt++){let ie=Q[mt],Jt=Math.floor(ie.start/4),Lt=Math.ceil(ie.count/4),_e=Jt%E.width,z=Math.floor(Jt/E.width),xt=Lt,St=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,_e,z,xt,St,G,J,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Zt)}}function nt(I,E,G){let J=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=n.TEXTURE_3D);let st=At(I,E),Q=E.source;e.bindTexture(J,I.__webglTexture,n.TEXTURE0+G);let zt=i.get(Q);if(Q.version!==zt.__version||st===!0){e.activeTexture(n.TEXTURE0+G);let Mt=Ee.getPrimaries(Ee.workingColorSpace),Gt=E.colorSpace===ss?null:Ee.getPrimaries(E.colorSpace),Zt=E.colorSpace===ss||Mt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let mt=x(E.image,!1,s.maxTextureSize);mt=Vt(E,mt);let Pt=r.convert(E.format,E.colorSpace),ie=r.convert(E.type),Jt=_(E.internalFormat,Pt,ie,E.colorSpace,E.isVideoTexture);ut(J,E);let Lt,_e=E.mipmaps,z=E.isVideoTexture!==!0,xt=zt.__version===void 0||st===!0,St=Q.dataReady,Ot=S(E,mt);if(E.isDepthTexture)Jt=M(E.format===Qr,E.type),xt&&(z?e.texStorage2D(n.TEXTURE_2D,1,Jt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Jt,mt.width,mt.height,0,Pt,ie,null));else if(E.isDataTexture)if(_e.length>0){z&&xt&&e.texStorage2D(n.TEXTURE_2D,Ot,Jt,_e[0].width,_e[0].height);for(let dt=0,lt=_e.length;dt<lt;dt++)Lt=_e[dt],z?St&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,Pt,ie,Lt.data):e.texImage2D(n.TEXTURE_2D,dt,Jt,Lt.width,Lt.height,0,Pt,ie,Lt.data);E.generateMipmaps=!1}else z?(xt&&e.texStorage2D(n.TEXTURE_2D,Ot,Jt,mt.width,mt.height),St&&Yt(E,mt,Pt,ie)):e.texImage2D(n.TEXTURE_2D,0,Jt,mt.width,mt.height,0,Pt,ie,mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Jt,_e[0].width,_e[0].height,mt.depth);for(let dt=0,lt=_e.length;dt<lt;dt++)if(Lt=_e[dt],E.format!==ei)if(Pt!==null)if(z){if(St)if(E.layerUpdates.size>0){let Xt=Cu(Lt.width,Lt.height,E.format,E.type);for(let me of E.layerUpdates){let Ge=Lt.data.subarray(me*Xt/Lt.data.BYTES_PER_ELEMENT,(me+1)*Xt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,me,Lt.width,Lt.height,1,Pt,Ge)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,mt.depth,Pt,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,Jt,Lt.width,Lt.height,mt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,mt.depth,Pt,ie,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,Jt,Lt.width,Lt.height,mt.depth,0,Pt,ie,Lt.data)}else{z&&xt&&e.texStorage2D(n.TEXTURE_2D,Ot,Jt,_e[0].width,_e[0].height);for(let dt=0,lt=_e.length;dt<lt;dt++)Lt=_e[dt],E.format!==ei?Pt!==null?z?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,Jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?St&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,Pt,ie,Lt.data):e.texImage2D(n.TEXTURE_2D,dt,Jt,Lt.width,Lt.height,0,Pt,ie,Lt.data)}else if(E.isDataArrayTexture)if(z){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Jt,mt.width,mt.height,mt.depth),St)if(E.layerUpdates.size>0){let dt=Cu(mt.width,mt.height,E.format,E.type);for(let lt of E.layerUpdates){let Xt=mt.data.subarray(lt*dt/mt.data.BYTES_PER_ELEMENT,(lt+1)*dt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,mt.width,mt.height,1,Pt,ie,Xt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Pt,ie,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Jt,mt.width,mt.height,mt.depth,0,Pt,ie,mt.data);else if(E.isData3DTexture)z?(xt&&e.texStorage3D(n.TEXTURE_3D,Ot,Jt,mt.width,mt.height,mt.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Pt,ie,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Jt,mt.width,mt.height,mt.depth,0,Pt,ie,mt.data);else if(E.isFramebufferTexture){if(xt)if(z)e.texStorage2D(n.TEXTURE_2D,Ot,Jt,mt.width,mt.height);else{let dt=mt.width,lt=mt.height;for(let Xt=0;Xt<Ot;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,Jt,dt,lt,0,Pt,ie,null),dt>>=1,lt>>=1}}else if(_e.length>0){if(z&&xt){let dt=vt(_e[0]);e.texStorage2D(n.TEXTURE_2D,Ot,Jt,dt.width,dt.height)}for(let dt=0,lt=_e.length;dt<lt;dt++)Lt=_e[dt],z?St&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Pt,ie,Lt):e.texImage2D(n.TEXTURE_2D,dt,Jt,Pt,ie,Lt);E.generateMipmaps=!1}else if(z){if(xt){let dt=vt(mt);e.texStorage2D(n.TEXTURE_2D,Ot,Jt,dt.width,dt.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,ie,mt)}else e.texImage2D(n.TEXTURE_2D,0,Jt,Pt,ie,mt);p(E)&&g(J),zt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function rt(I,E,G){if(E.image.length!==6)return;let J=At(I,E),st=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let Q=i.get(st);if(st.version!==Q.__version||J===!0){e.activeTexture(n.TEXTURE0+G);let zt=Ee.getPrimaries(Ee.workingColorSpace),Mt=E.colorSpace===ss?null:Ee.getPrimaries(E.colorSpace),Gt=E.colorSpace===ss||zt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Zt=E.isCompressedTexture||E.image[0].isCompressedTexture,mt=E.image[0]&&E.image[0].isDataTexture,Pt=[];for(let lt=0;lt<6;lt++)!Zt&&!mt?Pt[lt]=x(E.image[lt],!0,s.maxCubemapSize):Pt[lt]=mt?E.image[lt].image:E.image[lt],Pt[lt]=Vt(E,Pt[lt]);let ie=Pt[0],Jt=r.convert(E.format,E.colorSpace),Lt=r.convert(E.type),_e=_(E.internalFormat,Jt,Lt,E.colorSpace),z=E.isVideoTexture!==!0,xt=Q.__version===void 0||J===!0,St=st.dataReady,Ot=S(E,ie);ut(n.TEXTURE_CUBE_MAP,E);let dt;if(Zt){z&&xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,_e,ie.width,ie.height);for(let lt=0;lt<6;lt++){dt=Pt[lt].mipmaps;for(let Xt=0;Xt<dt.length;Xt++){let me=dt[Xt];E.format!==ei?Jt!==null?z?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt,0,0,me.width,me.height,Jt,me.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt,_e,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt,0,0,me.width,me.height,Jt,Lt,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt,_e,me.width,me.height,0,Jt,Lt,me.data)}}}else{if(dt=E.mipmaps,z&&xt){dt.length>0&&Ot++;let lt=vt(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,_e,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(mt){z?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Pt[lt].width,Pt[lt].height,Jt,Lt,Pt[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,_e,Pt[lt].width,Pt[lt].height,0,Jt,Lt,Pt[lt].data);for(let Xt=0;Xt<dt.length;Xt++){let Ge=dt[Xt].image[lt].image;z?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt+1,0,0,Ge.width,Ge.height,Jt,Lt,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt+1,_e,Ge.width,Ge.height,0,Jt,Lt,Ge.data)}}else{z?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Jt,Lt,Pt[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,_e,Jt,Lt,Pt[lt]);for(let Xt=0;Xt<dt.length;Xt++){let me=dt[Xt];z?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt+1,0,0,Jt,Lt,me.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt+1,_e,Jt,Lt,me.image[lt])}}}p(E)&&g(n.TEXTURE_CUBE_MAP),Q.__version=st.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Et(I,E,G,J,st,Q){let zt=r.convert(G.format,G.colorSpace),Mt=r.convert(G.type),Gt=_(G.internalFormat,zt,Mt,G.colorSpace),Zt=i.get(E),mt=i.get(G);if(mt.__renderTarget=E,!Zt.__hasExternalTextures){let Pt=Math.max(1,E.width>>Q),ie=Math.max(1,E.height>>Q);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,Gt,Pt,ie,E.depth,0,zt,Mt,null):e.texImage2D(st,Q,Gt,Pt,ie,0,zt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ht(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,st,mt.__webglTexture,0,Ct(E)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,st,mt.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(I,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let J=E.depthTexture,st=J&&J.isDepthTexture?J.type:null,Q=M(E.stencilBuffer,st),zt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=Ct(E);ht(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,Q,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,I)}else{let J=E.textures;for(let st=0;st<J.length;st++){let Q=J[st],zt=r.convert(Q.format,Q.colorSpace),Mt=r.convert(Q.type),Gt=_(Q.internalFormat,zt,Mt,Q.colorSpace),Zt=Ct(E);G&&ht(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,Gt,E.width,E.height):ht(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt,Gt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let st=J.__webglTexture,Q=Ct(E);if(E.depthTexture.format===Br)ht(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(E.depthTexture.format===Qr)ht(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Qt(I){let E=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=J}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?Rt(E.__webglFramebuffer[0],I):Rt(E.__webglFramebuffer,I)}else if(G){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=n.createRenderbuffer(),jt(E.__webglDepthbuffer[J],I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Q)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),jt(E.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(I,E,G){let J=i.get(I);E!==void 0&&Et(J.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Qt(I)}function P(I){let E=I.texture,G=i.get(I),J=i.get(E);I.addEventListener("dispose",b);let st=I.textures,Q=I.isWebGLCubeRenderTarget===!0,zt=st.length>1;if(zt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=E.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[Mt]=[];for(let Gt=0;Gt<E.mipmaps.length;Gt++)G.__webglFramebuffer[Mt][Gt]=n.createFramebuffer()}else G.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)G.__webglFramebuffer[Mt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(zt)for(let Mt=0,Gt=st.length;Mt<Gt;Mt++){let Zt=i.get(st[Mt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ht(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Mt=0;Mt<st.length;Mt++){let Gt=st[Mt];G.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Mt]);let Zt=r.convert(Gt.format,Gt.colorSpace),mt=r.convert(Gt.type),Pt=_(Gt.internalFormat,Zt,mt,Gt.colorSpace,I.isXRRenderTarget===!0),ie=Ct(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Pt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,G.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),jt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ut(n.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)Et(G.__webglFramebuffer[Mt][Gt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Gt);else Et(G.__webglFramebuffer[Mt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);p(E)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Mt=0,Gt=st.length;Mt<Gt;Mt++){let Zt=st[Mt],mt=i.get(Zt),Pt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Pt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,mt.__webglTexture),ut(Pt,Zt),Et(G.__webglFramebuffer,I,Zt,n.COLOR_ATTACHMENT0+Mt,Pt,0),p(Zt)&&g(Pt)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,J.__webglTexture),ut(Mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)Et(G.__webglFramebuffer[Gt],I,E,n.COLOR_ATTACHMENT0,Mt,Gt);else Et(G.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,Mt,0);p(E)&&g(Mt),e.unbindTexture()}I.depthBuffer&&Qt(I)}function q(I){let E=I.textures;for(let G=0,J=E.length;G<J;G++){let st=E[G];if(p(st)){let Q=y(I),zt=i.get(st).__webglTexture;e.bindTexture(Q,zt),g(Q),e.unbindTexture()}}}let et=[],W=[];function $(I){if(I.samples>0){if(ht(I)===!1){let E=I.textures,G=I.width,J=I.height,st=n.COLOR_BUFFER_BIT,Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(I),Mt=E.length>1;if(Mt)for(let Zt=0;Zt<E.length;Zt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let Gt=I.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Zt=0;Zt<E.length;Zt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Zt]);let mt=i.get(E[Zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,st,n.NEAREST),l===!0&&(et.length=0,W.length=0,et.push(n.COLOR_ATTACHMENT0+Zt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(et.push(Q),W.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let Zt=0;Zt<E.length;Zt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Zt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Zt]);let mt=i.get(E[Zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Zt,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ct(I){return Math.min(s.maxSamples,I.samples)}function ht(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Z(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Vt(I,E){let G=I.colorSpace,J=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Hs&&G!==ss&&(Ee.getTransfer(G)===Ne?(J!==ei||st!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=ke,this.setupRenderTarget=P,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ht}function Qx(n,t){function e(i,s=ss){let r,o=Ee.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fu)return n.BYTE;if(i===du)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===oc)return n.INT;if(i===Ss)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Kr)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===xu)return n.RGB;if(i===ei)return n.RGBA;if(i===Br)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===cc)return n.RED;if(i===hc)return n.RED_INTEGER;if(i===_u)return n.RG;if(i===uc)return n.RG_INTEGER;if(i===fc)return n.RGBA_INTEGER;if(i===Sa||i===Ta||i===wa||i===Aa)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xc||i===_c||i===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xc||i===_c)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vc||i===Mc||i===bc||i===Sc||i===Tc||i===wc||i===Ac||i===Ec||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ac)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ec)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ic)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uc||i===Nc||i===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Uc)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bc||i===Oc||i===zc||i===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fn({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new Me(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends ji{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Gu,g={},y=e.getContextAttributes(),_=null,M=null,S=[],A=[],b=new _t,w=null,v=new un;v.viewport=new $e;let T=new un;T.viewport=new $e;let R=[v,T],L=new Zl,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let rt=S[nt];return rt===void 0&&(rt=new Hr,S[nt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(nt){let rt=S[nt];return rt===void 0&&(rt=new Hr,S[nt]=rt),rt.getGripSpace()},this.getHand=function(nt){let rt=S[nt];return rt===void 0&&(rt=new Hr,S[nt]=rt),rt.getHandSpace()};function V(nt){let rt=A.indexOf(nt.inputSource);if(rt===-1)return;let Et=S[rt];Et!==void 0&&(Et.update(nt.inputSource,nt.frame,c||o),Et.dispatchEvent({type:nt.type,data:nt.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",F);for(let nt=0;nt<S.length;nt++){let rt=A[nt];rt!==null&&(A[nt]=null,S[nt].disconnect(rt))}D=null,U=null,p.reset();for(let nt in g)delete g[nt];t.setRenderTarget(_),d=null,f=null,u=null,s=null,M=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,jt=null,Rt=null;y.depth&&(Rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?Qr:Br,jt=y.stencil?jr:Ss);let Qt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new jn(f.textureWidth,f.textureHeight,{format:ei,type:Mi,depthTexture:new ta(f.textureWidth,f.textureHeight,jt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new jn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(nt){for(let rt=0;rt<nt.removed.length;rt++){let Et=nt.removed[rt],jt=A.indexOf(Et);jt>=0&&(A[jt]=null,S[jt].disconnect(Et))}for(let rt=0;rt<nt.added.length;rt++){let Et=nt.added[rt],jt=A.indexOf(Et);if(jt===-1){for(let Qt=0;Qt<S.length;Qt++)if(Qt>=A.length){A.push(Et),jt=Qt;break}else if(A[Qt]===null){A[Qt]=Et,jt=Qt;break}if(jt===-1)break}let Rt=S[jt];Rt&&Rt.connect(Et)}}let k=new N,Y=new N;function it(nt,rt,Et){k.setFromMatrixPosition(rt.matrixWorld),Y.setFromMatrixPosition(Et.matrixWorld);let jt=k.distanceTo(Y),Rt=rt.projectionMatrix.elements,Qt=Et.projectionMatrix.elements,ke=Rt[14]/(Rt[10]-1),P=Rt[14]/(Rt[10]+1),q=(Rt[9]+1)/Rt[5],et=(Rt[9]-1)/Rt[5],W=(Rt[8]-1)/Rt[0],$=(Qt[8]+1)/Qt[0],Ct=ke*W,ht=ke*$,Z=jt/(-W+$),Vt=Z*-W;if(rt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Vt),nt.translateZ(Z),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Rt[10]===-1)nt.projectionMatrix.copy(rt.projectionMatrix),nt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let vt=ke+Z,I=P+Z,E=Ct-Vt,G=ht+(jt-Vt),J=q*P/I*vt,st=et*P/I*vt;nt.projectionMatrix.makePerspective(E,G,J,st,vt,I),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function ot(nt,rt){rt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(rt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let rt=nt.near,Et=nt.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(Et=p.depthFar)),L.near=T.near=v.near=rt,L.far=T.far=v.far=Et,(D!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,U=L.far),L.layers.mask=nt.layers.mask|6,v.layers.mask=L.layers.mask&3,T.layers.mask=L.layers.mask&5;let jt=nt.parent,Rt=L.cameras;ot(L,jt);for(let Qt=0;Qt<Rt.length;Qt++)ot(Rt[Qt],jt);Rt.length===2?it(L,v,T):L.projectionMatrix.copy(v.projectionMatrix),ut(nt,L,jt)};function ut(nt,rt,Et){Et===null?nt.matrix.copy(rt.matrixWorld):(nt.matrix.copy(Et.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(rt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(rt.projectionMatrix),nt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Or*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(nt){return g[nt]};let At=null;function Bt(nt,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let jt=!1;Et.length!==L.cameras.length&&(L.cameras.length=0,jt=!0);for(let P=0;P<Et.length;P++){let q=Et[P],et=null;if(d!==null)et=d.getViewport(q);else{let $=u.getViewSubImage(f,q);et=$.viewport,P===0&&(t.setRenderTargetTextures(M,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(M))}let W=R[P];W===void 0&&(W=new un,W.layers.enable(P),W.viewport=new $e,R[P]=W),W.matrix.fromArray(q.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(q.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(et.x,et.y,et.width,et.height),P===0&&(L.matrix.copy(W.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),jt===!0&&L.cameras.push(W)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let P=u.getDepthInformation(Et[0]);P&&P.isValid&&P.texture&&p.init(P,s.renderState)}if(Rt&&Rt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<Et.length;P++){let q=Et[P].camera;if(q){let et=g[q];et||(et=new ea,g[q]=et);let W=u.getCameraImage(q);et.sourceTexture=W}}}}for(let Et=0;Et<S.length;Et++){let jt=A[Et],Rt=S[Et];jt!==null&&Rt!==void 0&&Rt.update(jt,rt,c||o)}At&&At(nt,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Yt=new I0;Yt.setAnimationLoop(Bt),this.setAnimationLoop=function(nt){At=nt},this.dispose=function(){}}},Ks=new Qn,n_=new Le;function i_(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,wu(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,_,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===fn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===fn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,M=y.envMapRotation;_&&(p.envMap.value=_,Ks.copy(M),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),p.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(Ks)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let M=_.program;i.uniformBlockBinding(y,M)}function c(y,_){let M=s[y.id];M===void 0&&(m(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",p));let S=_.program;i.updateUBOMapping(y,S);let A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let _=u();y.__bindingPointIndex=_;let M=n.createBuffer(),S=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],M=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,b=M.length;A<b;A++){let w=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,T=w.length;v<T;v++){let R=w[v];if(d(R,A,v,S)===!0){let L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],U=0;for(let V=0;V<D.length;V++){let O=D[V],F=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,L+U,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,U),U+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,_,M,S){let A=y.value,b=_+"_"+M;if(S[b]===void 0)return typeof A=="number"||typeof A=="boolean"?S[b]=A:S[b]=A.clone(),!0;{let w=S[b];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return S[b]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function m(y){let _=y.uniforms,M=0,S=16;for(let b=0,w=_.length;b<w;b++){let v=Array.isArray(_[b])?_[b]:[_[b]];for(let T=0,R=v.length;T<R;T++){let L=v[T],D=Array.isArray(L.value)?L.value:[L.value];for(let U=0,V=D.length;U<V;U++){let O=D[U],F=x(O),k=M%S,Y=k%F.boundary,it=k+Y;M+=Y,it!==0&&S-it<F.storage&&(M+=S-it),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=F.storage}}}let A=M%S;return A>0&&(M+=S-A),y.__size=M,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Xc=class{constructor(t={}){let{canvas:e=Kd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),p=null,g=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,S=!1;this._outputColorSpace=wn;let A=0,b=0,w=null,v=-1,T=null,R=new $e,L=new $e,D=null,U=new oe(0),V=0,O=e.width,F=e.height,k=1,Y=null,it=null,ot=new $e(0,0,O,F),ut=new $e(0,0,O,F),At=!1,Bt=new qr,Yt=!1,nt=!1,rt=new Le,Et=new N,jt=new $e,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ke(){return w===null?k:1}let P=i;function q(C,H){return e.getContext(C,H)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",dt,!1),P===null){let H="webgl2";if(P=q(H,C),P===null)throw q(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let et,W,$,Ct,ht,Z,Vt,vt,I,E,G,J,st,Q,zt,Mt,Gt,Zt,mt,Pt,ie,Jt,Lt,_e;function z(){et=new b3(P),et.init(),Jt=new Qx(P,et),W=new m3(P,et,t,Jt),$=new Kx(P,et),W.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),Ct=new w3(P),ht=new Ox,Z=new jx(P,et,$,ht,W,Jt,Ct),Vt=new x3(M),vt=new M3(M),I=new P1(P),Lt=new d3(P,I),E=new S3(P,I,Ct,Lt),G=new E3(P,E,I,Ct),mt=new A3(P,W,Z),Mt=new g3(ht),J=new Bx(M,Vt,vt,et,W,Lt,Mt),st=new i_(M,ht),Q=new kx,zt=new qx(et),Zt=new f3(M,Vt,vt,$,G,d,l),Gt=new Jx(M,G,W),_e=new s_(P,Ct,W,$),Pt=new p3(P,et,Ct),ie=new T3(P,et,Ct),Ct.programs=J.programs,M.capabilities=W,M.extensions=et,M.properties=ht,M.renderLists=Q,M.shadowMap=Gt,M.state=$,M.info=Ct}z();let xt=new Hu(M,P);this.xr=xt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(O,F,!1))},this.getSize=function(C){return C.set(O,F)},this.setSize=function(C,H,K=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,F=H,e.width=Math.floor(C*k),e.height=Math.floor(H*k),K===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(O*k,F*k).floor()},this.setDrawingBufferSize=function(C,H,K){O=C,F=H,k=K,e.width=Math.floor(C*K),e.height=Math.floor(H*K),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,H,K,j){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,H,K,j),$.viewport(R.copy(ot).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,H,K,j){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,H,K,j),$.scissor(L.copy(ut).multiplyScalar(k).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(C){$.setScissorTest(At=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){it=C},this.getClearColor=function(C){return C.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,K=!0){let j=0;if(C){let X=!1;if(w!==null){let gt=w.texture.format;X=gt===fc||gt===uc||gt===hc}if(X){let gt=w.texture.type,Dt=gt===Mi||gt===Ss||gt===$r||gt===jr||gt===ac||gt===lc,Ht=Zt.getClearColor(),Nt=Zt.getClearAlpha(),le=Ht.r,ue=Ht.g,ee=Ht.b;Dt?(m[0]=le,m[1]=ue,m[2]=ee,m[3]=Nt,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=le,x[1]=ue,x[2]=ee,x[3]=Nt,P.clearBufferiv(P.COLOR,0,x))}else j|=P.COLOR_BUFFER_BIT}H&&(j|=P.DEPTH_BUFFER_BIT),K&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Zt.dispose(),Q.dispose(),zt.dispose(),ht.dispose(),Vt.dispose(),vt.dispose(),G.dispose(),Lt.dispose(),_e.dispose(),J.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Ci),xt.removeEventListener("sessionend",If),Us.stop()};function St(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Ct.autoReset,H=Gt.enabled,K=Gt.autoUpdate,j=Gt.needsUpdate,X=Gt.type;z(),Ct.autoReset=C,Gt.enabled=H,Gt.autoUpdate=K,Gt.needsUpdate=j,Gt.type=X}function dt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function lt(C){let H=C.target;H.removeEventListener("dispose",lt),Xt(H)}function Xt(C){me(C),ht.remove(C)}function me(C){let H=ht.get(C).programs;H!==void 0&&(H.forEach(function(K){J.releaseProgram(K)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,K,j,X,gt){H===null&&(H=Rt);let Dt=X.isMesh&&X.matrixWorld.determinant()<0,Ht=nm(C,H,K,j,X);$.setMaterial(j,Dt);let Nt=K.index,le=1;if(j.wireframe===!0){if(Nt=E.getWireframeAttribute(K),Nt===void 0)return;le=2}let ue=K.drawRange,ee=K.attributes.position,Te=ue.start*le,Oe=(ue.start+ue.count)*le;gt!==null&&(Te=Math.max(Te,gt.start*le),Oe=Math.min(Oe,(gt.start+gt.count)*le)),Nt!==null?(Te=Math.max(Te,0),Oe=Math.min(Oe,Nt.count)):ee!=null&&(Te=Math.max(Te,0),Oe=Math.min(Oe,ee.count));let Ke=Oe-Te;if(Ke<0||Ke===1/0)return;Lt.setup(X,j,Ht,K,Nt);let He,Ve=Pt;if(Nt!==null&&(He=I.get(Nt),Ve=ie,Ve.setIndex(He)),X.isMesh)j.wireframe===!0?($.setLineWidth(j.wireframeLinewidth*ke()),Ve.setMode(P.LINES)):Ve.setMode(P.TRIANGLES);else if(X.isLine){let re=j.linewidth;re===void 0&&(re=1),$.setLineWidth(re*ke()),X.isLineSegments?Ve.setMode(P.LINES):X.isLineLoop?Ve.setMode(P.LINE_LOOP):Ve.setMode(P.LINE_STRIP)}else X.isPoints?Ve.setMode(P.POINTS):X.isSprite&&Ve.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ve.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let re=X._multiDrawStarts,Ye=X._multiDrawCounts,Ce=X._multiDrawCount,Ln=Nt?I.get(Nt).bytesPerElement:1,xr=ht.get(j).currentProgram.getUniforms();for(let Dn=0;Dn<Ce;Dn++)xr.setValue(P,"_gl_DrawID",Dn),Ve.render(re[Dn]/Ln,Ye[Dn])}else if(X.isInstancedMesh)Ve.renderInstances(Te,Ke,X.count);else if(K.isInstancedBufferGeometry){let re=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ye=Math.min(K.instanceCount,re);Ve.renderInstances(Te,Ke,Ye)}else Ve.render(Te,Ke)};function Ge(C,H,K){C.transparent===!0&&C.side===ze&&C.forceSinglePass===!1?(C.side=fn,C.needsUpdate=!0,$a(C,H,K),C.side=Ki,C.needsUpdate=!0,$a(C,H,K),C.side=ze):$a(C,H,K)}this.compile=function(C,H,K=null){K===null&&(K=C),g=zt.get(K),g.init(H),_.push(g),K.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),C!==K&&C.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let j=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let Dt=0;Dt<gt.length;Dt++){let Ht=gt[Dt];Ge(Ht,K,X),j.add(Ht)}else Ge(gt,K,X),j.add(gt)}),g=_.pop(),j},this.compileAsync=function(C,H,K=null){let j=this.compile(C,H,K);return new Promise(X=>{function gt(){if(j.forEach(function(Dt){ht.get(Dt).currentProgram.isReady()&&j.delete(Dt)}),j.size===0){X(C);return}setTimeout(gt,10)}et.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Pe=null;function Hi(C){Pe&&Pe(C)}function Ci(){Us.stop()}function If(){Us.start()}let Us=new I0;Us.setAnimationLoop(Hi),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(C){Pe=C,xt.setAnimationLoop(C),C===null?Us.stop():Us.start()},xt.addEventListener("sessionstart",Ci),xt.addEventListener("sessionend",If),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(H),H=xt.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,H,w),g=zt.get(C,_.length),g.init(H),_.push(g),rt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Bt.setFromProjectionMatrix(rt,mi,H.reversedDepth),nt=this.localClippingEnabled,Yt=Mt.init(this.clippingPlanes,nt),p=Q.get(C,y.length),p.init(),y.push(p),xt.enabled===!0&&xt.isPresenting===!0){let gt=M.xr.getDepthSensingMesh();gt!==null&&bh(gt,H,-1/0,M.sortObjects)}bh(C,H,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(Y,it),Qt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Qt&&Zt.addToRenderList(p,C),this.info.render.frame++,Yt===!0&&Mt.beginShadows();let K=g.state.shadowsArray;Gt.render(K,C,H),Yt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,X=p.transmissive;if(g.setupLights(),H.isArrayCamera){let gt=H.cameras;if(X.length>0)for(let Dt=0,Ht=gt.length;Dt<Ht;Dt++){let Nt=gt[Dt];Lf(j,X,C,Nt)}Qt&&Zt.render(C);for(let Dt=0,Ht=gt.length;Dt<Ht;Dt++){let Nt=gt[Dt];Pf(p,C,Nt,Nt.viewport)}}else X.length>0&&Lf(j,X,C,H),Qt&&Zt.render(C),Pf(p,C,H);w!==null&&b===0&&(Z.updateMultisampleRenderTarget(w),Z.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(M,C,H),Lt.resetDefaultState(),v=-1,T=null,_.pop(),_.length>0?(g=_[_.length-1],Yt===!0&&Mt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function bh(C,H,K,j){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Bt.intersectsSprite(C)){j&&jt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(rt);let Dt=G.update(C),Ht=C.material;Ht.visible&&p.push(C,Dt,Ht,K,jt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Bt.intersectsObject(C))){let Dt=G.update(C),Ht=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),jt.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),jt.copy(Dt.boundingSphere.center)),jt.applyMatrix4(C.matrixWorld).applyMatrix4(rt)),Array.isArray(Ht)){let Nt=Dt.groups;for(let le=0,ue=Nt.length;le<ue;le++){let ee=Nt[le],Te=Ht[ee.materialIndex];Te&&Te.visible&&p.push(C,Dt,Te,K,jt.z,ee)}}else Ht.visible&&p.push(C,Dt,Ht,K,jt.z,null)}}let gt=C.children;for(let Dt=0,Ht=gt.length;Dt<Ht;Dt++)bh(gt[Dt],H,K,j)}function Pf(C,H,K,j){let X=C.opaque,gt=C.transmissive,Dt=C.transparent;g.setupLightsView(K),Yt===!0&&Mt.setGlobalState(M.clippingPlanes,K),j&&$.viewport(R.copy(j)),X.length>0&&Ja(X,H,K),gt.length>0&&Ja(gt,H,K),Dt.length>0&&Ja(Dt,H,K),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Lf(C,H,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new jn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Kr:Mi,minFilter:bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));let gt=g.state.transmissionRenderTarget[j.id],Dt=j.viewport||R;gt.setSize(Dt.z*M.transmissionResolutionScale,Dt.w*M.transmissionResolutionScale);let Ht=M.getRenderTarget(),Nt=M.getActiveCubeFace(),le=M.getActiveMipmapLevel();M.setRenderTarget(gt),M.getClearColor(U),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),Qt&&Zt.render(K);let ue=M.toneMapping;M.toneMapping=is;let ee=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),Yt===!0&&Mt.setGlobalState(M.clippingPlanes,j),Ja(C,K,j),Z.updateMultisampleRenderTarget(gt),Z.updateRenderTargetMipmap(gt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Oe=0,Ke=H.length;Oe<Ke;Oe++){let He=H[Oe],Ve=He.object,re=He.geometry,Ye=He.material,Ce=He.group;if(Ye.side===ze&&Ve.layers.test(j.layers)){let Ln=Ye.side;Ye.side=fn,Ye.needsUpdate=!0,Df(Ve,K,j,re,Ye,Ce),Ye.side=Ln,Ye.needsUpdate=!0,Te=!0}}Te===!0&&(Z.updateMultisampleRenderTarget(gt),Z.updateRenderTargetMipmap(gt))}M.setRenderTarget(Ht,Nt,le),M.setClearColor(U,V),ee!==void 0&&(j.viewport=ee),M.toneMapping=ue}function Ja(C,H,K){let j=H.isScene===!0?H.overrideMaterial:null;for(let X=0,gt=C.length;X<gt;X++){let Dt=C[X],Ht=Dt.object,Nt=Dt.geometry,le=Dt.group,ue=Dt.material;ue.allowOverride===!0&&j!==null&&(ue=j),Ht.layers.test(K.layers)&&Df(Ht,H,K,Nt,ue,le)}}function Df(C,H,K,j,X,gt){C.onBeforeRender(M,H,K,j,X,gt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(M,H,K,j,C,gt),X.transparent===!0&&X.side===ze&&X.forceSinglePass===!1?(X.side=fn,X.needsUpdate=!0,M.renderBufferDirect(K,H,j,X,C,gt),X.side=Ki,X.needsUpdate=!0,M.renderBufferDirect(K,H,j,X,C,gt),X.side=ze):M.renderBufferDirect(K,H,j,X,C,gt),C.onAfterRender(M,H,K,j,X,gt)}function $a(C,H,K){H.isScene!==!0&&(H=Rt);let j=ht.get(C),X=g.state.lights,gt=g.state.shadowsArray,Dt=X.state.version,Ht=J.getParameters(C,X.state,gt,H,K),Nt=J.getProgramCacheKey(Ht),le=j.programs;j.environment=C.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(C.isMeshStandardMaterial?vt:Vt).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,le===void 0&&(C.addEventListener("dispose",lt),le=new Map,j.programs=le);let ue=le.get(Nt);if(ue!==void 0){if(j.currentProgram===ue&&j.lightsStateVersion===Dt)return Nf(C,Ht),ue}else Ht.uniforms=J.getUniforms(C),C.onBeforeCompile(Ht,M),ue=J.acquireProgram(Ht,Nt),le.set(Nt,ue),j.uniforms=Ht.uniforms;let ee=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ee.clippingPlanes=Mt.uniform),Nf(C,Ht),j.needsLights=sm(C),j.lightsStateVersion=Dt,j.needsLights&&(ee.ambientLightColor.value=X.state.ambient,ee.lightProbe.value=X.state.probe,ee.directionalLights.value=X.state.directional,ee.directionalLightShadows.value=X.state.directionalShadow,ee.spotLights.value=X.state.spot,ee.spotLightShadows.value=X.state.spotShadow,ee.rectAreaLights.value=X.state.rectArea,ee.ltc_1.value=X.state.rectAreaLTC1,ee.ltc_2.value=X.state.rectAreaLTC2,ee.pointLights.value=X.state.point,ee.pointLightShadows.value=X.state.pointShadow,ee.hemisphereLights.value=X.state.hemi,ee.directionalShadowMap.value=X.state.directionalShadowMap,ee.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ee.spotShadowMap.value=X.state.spotShadowMap,ee.spotLightMatrix.value=X.state.spotLightMatrix,ee.spotLightMap.value=X.state.spotLightMap,ee.pointShadowMap.value=X.state.pointShadowMap,ee.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=ue,j.uniformsList=null,ue}function Uf(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=no.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Nf(C,H){let K=ht.get(C);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function nm(C,H,K,j,X){H.isScene!==!0&&(H=Rt),Z.resetTextureUnits();let gt=H.fog,Dt=j.isMeshStandardMaterial?H.environment:null,Ht=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Hs,Nt=(j.isMeshStandardMaterial?vt:Vt).get(j.envMap||Dt),le=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ue=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ee=!!K.morphAttributes.position,Te=!!K.morphAttributes.normal,Oe=!!K.morphAttributes.color,Ke=is;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ke=M.toneMapping);let He=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ve=He!==void 0?He.length:0,re=ht.get(j),Ye=g.state.lights;if(Yt===!0&&(nt===!0||C!==T)){let Sn=C===T&&j.id===v;Mt.setState(j,C,Sn)}let Ce=!1;j.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Ye.state.version||re.outputColorSpace!==Ht||X.isBatchedMesh&&re.batching===!1||!X.isBatchedMesh&&re.batching===!0||X.isBatchedMesh&&re.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&re.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&re.instancing===!1||!X.isInstancedMesh&&re.instancing===!0||X.isSkinnedMesh&&re.skinning===!1||!X.isSkinnedMesh&&re.skinning===!0||X.isInstancedMesh&&re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&re.instancingMorph===!1&&X.morphTexture!==null||re.envMap!==Nt||j.fog===!0&&re.fog!==gt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Mt.numPlanes||re.numIntersection!==Mt.numIntersection)||re.vertexAlphas!==le||re.vertexTangents!==ue||re.morphTargets!==ee||re.morphNormals!==Te||re.morphColors!==Oe||re.toneMapping!==Ke||re.morphTargetsCount!==Ve)&&(Ce=!0):(Ce=!0,re.__version=j.version);let Ln=re.currentProgram;Ce===!0&&(Ln=$a(j,H,X));let xr=!1,Dn=!1,wo=!1,Ze=Ln.getUniforms(),Jn=re.uniforms;if($.useProgram(Ln.program)&&(xr=!0,Dn=!0,wo=!0),j.id!==v&&(v=j.id,Dn=!0),xr||T!==C){$.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ze.setValue(P,"projectionMatrix",C.projectionMatrix),Ze.setValue(P,"viewMatrix",C.matrixWorldInverse);let Rn=Ze.map.cameraPosition;Rn!==void 0&&Rn.setValue(P,Et.setFromMatrixPosition(C.matrixWorld)),W.logarithmicDepthBuffer&&Ze.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ze.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Dn=!0,wo=!0)}if(X.isSkinnedMesh){Ze.setOptional(P,X,"bindMatrix"),Ze.setOptional(P,X,"bindMatrixInverse");let Sn=X.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ze.setValue(P,"boneTexture",Sn.boneTexture,Z))}X.isBatchedMesh&&(Ze.setOptional(P,X,"batchingTexture"),Ze.setValue(P,"batchingTexture",X._matricesTexture,Z),Ze.setOptional(P,X,"batchingIdTexture"),Ze.setValue(P,"batchingIdTexture",X._indirectTexture,Z),Ze.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&Ze.setValue(P,"batchingColorTexture",X._colorsTexture,Z));let $n=K.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&mt.update(X,K,Ln),(Dn||re.receiveShadow!==X.receiveShadow)&&(re.receiveShadow=X.receiveShadow,Ze.setValue(P,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Jn.envMap.value=Nt,Jn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Jn.envMapIntensity.value=H.environmentIntensity),Dn&&(Ze.setValue(P,"toneMappingExposure",M.toneMappingExposure),re.needsLights&&im(Jn,wo),gt&&j.fog===!0&&st.refreshFogUniforms(Jn,gt),st.refreshMaterialUniforms(Jn,j,k,F,g.state.transmissionRenderTarget[C.id]),no.upload(P,Uf(re),Jn,Z)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(no.upload(P,Uf(re),Jn,Z),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ze.setValue(P,"center",X.center),Ze.setValue(P,"modelViewMatrix",X.modelViewMatrix),Ze.setValue(P,"normalMatrix",X.normalMatrix),Ze.setValue(P,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Sn=j.uniformsGroups;for(let Rn=0,Sh=Sn.length;Rn<Sh;Rn++){let Ns=Sn[Rn];_e.update(Ns,Ln),_e.bind(Ns,Ln)}}return Ln}function im(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function sm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,H,K){let j=ht.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ht.get(C.texture).__webglTexture=H,ht.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let K=ht.get(C);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let rm=P.createFramebuffer();this.setRenderTarget=function(C,H=0,K=0){w=C,A=H,b=K;let j=!0,X=null,gt=!1,Dt=!1;if(C){let Nt=ht.get(C);if(Nt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(Nt.__webglFramebuffer===void 0)Z.setupRenderTarget(C);else if(Nt.__hasExternalTextures)Z.rebindTextures(C,ht.get(C.texture).__webglTexture,ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ee=C.depthTexture;if(Nt.__boundDepthTexture!==ee){if(ee!==null&&ht.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(C)}}let le=C.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Dt=!0);let ue=ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ue[H])?X=ue[H][K]:X=ue[H],gt=!0):C.samples>0&&Z.useMultisampledRTT(C)===!1?X=ht.get(C).__webglMultisampledFramebuffer:Array.isArray(ue)?X=ue[K]:X=ue,R.copy(C.viewport),L.copy(C.scissor),D=C.scissorTest}else R.copy(ot).multiplyScalar(k).floor(),L.copy(ut).multiplyScalar(k).floor(),D=At;if(K!==0&&(X=rm),$.bindFramebuffer(P.FRAMEBUFFER,X)&&j&&$.drawBuffers(C,X),$.viewport(R),$.scissor(L),$.setScissorTest(D),gt){let Nt=ht.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Nt.__webglTexture,K)}else if(Dt){let Nt=H;for(let le=0;le<C.textures.length;le++){let ue=ht.get(C.textures[le]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+le,ue.__webglTexture,K,Nt)}}else if(C!==null&&K!==0){let Nt=ht.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Nt.__webglTexture,K)}v=-1},this.readRenderTargetPixels=function(C,H,K,j,X,gt,Dt,Ht=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Nt=Nt[Dt]),Nt){$.bindFramebuffer(P.FRAMEBUFFER,Nt);try{let le=C.textures[Ht],ue=le.format,ee=le.type;if(!W.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-j&&K>=0&&K<=C.height-X&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ht),P.readPixels(H,K,j,X,Jt.convert(ue),Jt.convert(ee),gt))}finally{let le=w!==null?ht.get(w).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(C,H,K,j,X,gt,Dt,Ht=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Nt=Nt[Dt]),Nt)if(H>=0&&H<=C.width-j&&K>=0&&K<=C.height-X){$.bindFramebuffer(P.FRAMEBUFFER,Nt);let le=C.textures[Ht],ue=le.format,ee=le.type;if(!W.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.bufferData(P.PIXEL_PACK_BUFFER,gt.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ht),P.readPixels(H,K,j,X,Jt.convert(ue),Jt.convert(ee),0);let Oe=w!==null?ht.get(w).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,Oe);let Ke=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await jd(P,Ke,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,gt),P.deleteBuffer(Te),P.deleteSync(Ke),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,K=0){let j=Math.pow(2,-K),X=Math.floor(C.image.width*j),gt=Math.floor(C.image.height*j),Dt=H!==null?H.x:0,Ht=H!==null?H.y:0;Z.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,Dt,Ht,X,gt),$.unbindTexture()};let om=P.createFramebuffer(),am=P.createFramebuffer();this.copyTextureToTexture=function(C,H,K=null,j=null,X=0,gt=null){gt===null&&(X!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=X,X=0):gt=0);let Dt,Ht,Nt,le,ue,ee,Te,Oe,Ke,He=C.isCompressedTexture?C.mipmaps[gt]:C.image;if(K!==null)Dt=K.max.x-K.min.x,Ht=K.max.y-K.min.y,Nt=K.isBox3?K.max.z-K.min.z:1,le=K.min.x,ue=K.min.y,ee=K.isBox3?K.min.z:0;else{let $n=Math.pow(2,-X);Dt=Math.floor(He.width*$n),Ht=Math.floor(He.height*$n),C.isDataArrayTexture?Nt=He.depth:C.isData3DTexture?Nt=Math.floor(He.depth*$n):Nt=1,le=0,ue=0,ee=0}j!==null?(Te=j.x,Oe=j.y,Ke=j.z):(Te=0,Oe=0,Ke=0);let Ve=Jt.convert(H.format),re=Jt.convert(H.type),Ye;H.isData3DTexture?(Z.setTexture3D(H,0),Ye=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Z.setTexture2DArray(H,0),Ye=P.TEXTURE_2D_ARRAY):(Z.setTexture2D(H,0),Ye=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);let Ce=P.getParameter(P.UNPACK_ROW_LENGTH),Ln=P.getParameter(P.UNPACK_IMAGE_HEIGHT),xr=P.getParameter(P.UNPACK_SKIP_PIXELS),Dn=P.getParameter(P.UNPACK_SKIP_ROWS),wo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,He.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,He.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,le),P.pixelStorei(P.UNPACK_SKIP_ROWS,ue),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ee);let Ze=C.isDataArrayTexture||C.isData3DTexture,Jn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let $n=ht.get(C),Sn=ht.get(H),Rn=ht.get($n.__renderTarget),Sh=ht.get(Sn.__renderTarget);$.bindFramebuffer(P.READ_FRAMEBUFFER,Rn.__webglFramebuffer),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,Sh.__webglFramebuffer);for(let Ns=0;Ns<Nt;Ns++)Ze&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ht.get(C).__webglTexture,X,ee+Ns),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ht.get(H).__webglTexture,gt,Ke+Ns)),P.blitFramebuffer(le,ue,Dt,Ht,Te,Oe,Dt,Ht,P.DEPTH_BUFFER_BIT,P.NEAREST);$.bindFramebuffer(P.READ_FRAMEBUFFER,null),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||ht.has(C)){let $n=ht.get(C),Sn=ht.get(H);$.bindFramebuffer(P.READ_FRAMEBUFFER,om),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,am);for(let Rn=0;Rn<Nt;Rn++)Ze?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$n.__webglTexture,X,ee+Rn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$n.__webglTexture,X),Jn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Sn.__webglTexture,gt,Ke+Rn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Sn.__webglTexture,gt),X!==0?P.blitFramebuffer(le,ue,Dt,Ht,Te,Oe,Dt,Ht,P.COLOR_BUFFER_BIT,P.NEAREST):Jn?P.copyTexSubImage3D(Ye,gt,Te,Oe,Ke+Rn,le,ue,Dt,Ht):P.copyTexSubImage2D(Ye,gt,Te,Oe,le,ue,Dt,Ht);$.bindFramebuffer(P.READ_FRAMEBUFFER,null),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Jn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Ye,gt,Te,Oe,Ke,Dt,Ht,Nt,Ve,re,He.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(Ye,gt,Te,Oe,Ke,Dt,Ht,Nt,Ve,He.data):P.texSubImage3D(Ye,gt,Te,Oe,Ke,Dt,Ht,Nt,Ve,re,He):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,gt,Te,Oe,Dt,Ht,Ve,re,He.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,gt,Te,Oe,He.width,He.height,Ve,He.data):P.texSubImage2D(P.TEXTURE_2D,gt,Te,Oe,Dt,Ht,Ve,re,He);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ce),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ln),P.pixelStorei(P.UNPACK_SKIP_PIXELS,xr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Dn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wo),gt===0&&H.generateMipmaps&&P.generateMipmap(Ye),$.unbindTexture()},this.initRenderTarget=function(C){ht.get(C).__webglFramebuffer===void 0&&Z.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Z.setTextureCube(C,0):C.isData3DTexture?Z.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Z.setTexture2DArray(C,0):Z.setTexture2D(C,0),$.unbindTexture()},this.resetState=function(){A=0,b=0,w=null,$.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Yc=6438.2322,tr=[322054,322082,322110,322138,322166,322195,322225,322256,322288,322320,322352,322383,322412,322439,322465,322489,322511,322532,322551,322570,322587,322603,322618,322633,322647,322661,322675,322690,322705,322720,322736,322752,322767,322782,322797,322810,322824,322836,322847,322858,322869,322880,322890,322900,322911,322922,322934,322945,322957,322970,322982,322995,323007,323019,323031,323041,323051,323060,323068,323075,323081,323087,323091,323095,323098,323100,323102,323103,323103,323103,323103,323102,323101,323100,323099,323098,323098,323097,323097,323096,323096,323096,323097,323097,323098,323099,323099,323099,323098,323096,323093,323088,323083,323075,323066,323056,323044,323031,323017,323003,322987,322971,322955,322939,322922,322904,322886,322869,322852,322834,322818,322801,322783,322766,322748,322729,322709,322690,322670,322649,322629,322608,322587,322567,322547,322527,322508,322490,322472,322455,322438,322422,322407,322392,322377,322362,322347,322332,322318,322303,322289,322276,322263,322250,322239,322228,322217,322207,322197,322188,322179,322171,322163,322156,322151,322146,322143,322141,322139,322139,322139,322140,322141,322143,322146,322149,322152,322156,322161,322166,322172,322179,322187,322195,322203,322211,322220,322227,322234,322241,322248,322254,322261,322267,322274,322281,322287,322294,322299,322304,322308,322311,322313,322315,322317,322319,322321,322323,322324,322325,322324,322323,322321,322319,322318,322317,322316,322317,322318,322320,322322,322324,322326,322328,322329,322330,322331,322332,322333,322333,322334,322335,322337,322339,322341,322345,322349,322355,322361,322367,322375,322382,322390,322397,322404,322411,322417,322422,322427,322430,322432,322432,322432,322430,322427,322424,322422,322419,322418,322417,322417,322418,322418,322419,322420,322421,322420,322419,322417,322412,322407,322400,322391,322380,322368,322354,322339,322322,322305,322286,322267,322246,322226,322205,322184,322162,322141,322118,322095,322071,322046,322020,321992,321963,321933,321902,321870,321836,321802,321766,321729,321691,321653,321615,321577,321540,321504,321471,321440,321411,321385,321361,321338,321316,321295,321274,321254,321235,321216,321199,321183,321167,321153,321139,321127,321115,321104,321094,321084,321075,321066,321059,321052,321046,321041,321036,321031,321027,321023,321019,321016,321013,321011,321008,321005,321002,320999,320996,320994,320992,320992,320992,320993,320996,321e3,321005,321013,321021,321030,321039,321049,321059,321069,321080,321091,321104,321117,321132,321149,321167,321187,321208,321230,321252,321274,321294,321313,321330,321346,321360,321374,321386,321397,321406,321414,321420,321424,321427,321427,321426,321423,321419,321413,321405,321395,321384,321370,321354,321336,321316,321294,321270,321244,321216,321186,321154,321121,321085,321048,321008,320967,320923,320878,320831,320782,320731,320677,320621,320562,320500,320436,320369,320299,320226,320150,320071,319987,319900,319809,319714,319615,319513,319407,319298,319187,319073,318958,318841,318722,318603,318484,318363,318242,318120,317997,317873,317747,317620,317491,317362,317232,317102,316972,316841,316710,316579,316449,316318,316187,316057,315927,315798,315670,315543,315418,315294,315171,315050,314930,314812,314695,314580,314466,314353,314241,314130,314020,313910,313801,313692,313583,313474,313366,313258,313150,313042,312934,312827,312721,312615,312510,312406,312303,312202,312102,312004,311907,311812,311719,311626,311535,311445,311354,311264,311173,311082,310990,310898,310806,310715,310624,310533,310444,310356,310269,310184,310100,310018,309937,309857,309778,309699,309621,309543,309464,309385,309304,309221,309137,309052,308966,308879,308792,308705,308618,308532,308446,308361,308276,308192,308109,308028,307949,307871,307796,307723,307654,307588,307525,307467,307412,307362,307316,307273,307234,307199,307167,307138,307114,307093,307076,307063,307053,307046,307040,307036,307033,307031,307029,307028,307028,307027,307026,307024,307022,307018,307013,307008,307001,306993,306983,306971,306957,306942,306924,306906,306887,306868,306849,306831,306813,306795,306779,306764,306750,306738,306727,306719,306713,306709,306707,306706,306707,306709,306712,306716,306720,306725,306730,306735,306740,306745,306750,306754,306759,306762,306766,306769,306772,306775,306777,306778,306779,306780,306781,306782,306783,306784,306786,306787,306789,306792,306795,306798,306803,306808,306815,306822,306831,306842,306853,306866,306880,306895,306911,306929,306947,306966,306985,307005,307024,307043,307062,307081,307099,307118,307137,307156,307176,307198,307220,307243,307267,307292,307317,307343,307369,307395,307422,307449,307477,307506,307535,307565,307596,307627,307658,307690,307721,307753,307785,307817,307850,307883,307915,307948,307981,308014,308046,308078,308109,308139,308169,308198,308227,308256,308284,308312,308340,308367,308394,308420,308445,308469,308494,308518,308541,308564,308587,308609,308632,308654,308675,308697,308719,308741,308763,308786,308810,308834,308858,308884,308909,308935,308961,308987,309012,309037,309061,309083,309103,309122,309140,309155,309170,309183,309195,309206,309216,309225,309233,309239,309244,309247,309249,309251,309251,309251,309250,309248,309245,309240,309235,309228,309221,309212,309202,309191,309179,309166,309153,309139,309125,309110,309095,309081,309066,309051,309036,309020,309004,308987,308970,308954,308937,308921,308905,308890,308876,308863,308850,308838,308826,308814,308802,308790,308778,308765,308751,308737,308722,308706,308690,308672,308654,308634,308613,308591,308568,308545,308524,308505,308490,308478,308468,308461,308453,308446,308437,308426,308413,308400,308385,308370,308355,308339,308324,308308,308292,308276,308260,308244,308228,308213,308197,308180,308164,308147,308129,308111,308092,308073,308054,308034,308015,307996,307977,307958,307940,307924,307908,307893,307879,307866,307853,307841,307829,307817,307805,307793,307780,307768,307754,307741,307726,307712,307698,307684,307670,307657,307644,307631,307617,307603,307589,307573,307556,307539,307521,307503,307485,307466,307448,307431,307413,307395,307377,307359,307340,307321,307300,307280,307259,307239,307218,307199,307179,307161,307144,307127,307112,307098,307084,307070,307057,307043,307029,307015,307001,306986,306970,306955,306939,306923,306907,306891,306875,306859,306842,306826,306810,306793,306776,306759,306741,306723,306705,306687,306669,306651,306634,306617,306600,306583,306568,306553,306538,306524,306510,306496,306482,306468,306454,306439,306424,306409,306394,306380,306365,306350,306336,306322,306308,306293,306280,306266,306253,306241,306229,306218,306207,306196,306184,306173,306161,306148,306134,306119,306102,306084,306064,306044,306023,306003,305982,305962,305942,305921,305901,305880,305857,305834,305810,305785,305760,305734,305707,305681,305655,305628,305602,305576,305550,305524,305498,305472,305446,305421,305395,305369,305342,305316,305290,305264,305239,305214,305189,305165,305141,305117,305093,305069,305045,305021,304997,304973,304950,304927,304905,304883,304861,304839,304815,304791,304765,304738,304709,304678,304646,304613,304579,304545,304510,304476,304441,304406,304372,304337,304301,304265,304229,304193,304155,304117,304078,304039,303998,303955,303912,303866,303819,303770,303720,303668,303615,303561,303505,303448,303391,303332,303272,303212,303151,303089,303026,302963,302898,302833,302766,302698,302629,302559,302489,302419,302348,302277,302207,302136,302064,301992,301918,301843,301766,301687,301606,301524,301440,301355,301268,301181,301092,301002,300910,300818,300724,300628,300532,300434,300335,300235,300134,300032,299931,299829,299727,299625,299523,299421,299319,299216,299112,299008,298903,298798,298692,298586,298481,298375,298270,298166,298062,297959,297856,297754,297653,297552,297452,297352,297253,297154,297057,296961,296867,296774,296683,296594,296507,296421,296338,296257,296178,296101,296027,295955,295886,295821,295759,295702,295649,295602,295558,295519,295485,295454,295427,295403,295380,295360,295340,295320,295299,295278,295255,295232,295208,295183,295157,295130,295103,295075,295047,295021,294996,294974,294955,294938,294924,294912,294901,294892,294885,294879,294874,294871,294870,294871,294874,294879,294886,294896,294908,294922,294938,294957,294977,295e3,295024,295050,295077,295106,295136,295169,295204,295242,295283,295327,295376,295427,295482,295541,295603,295669,295739,295811,295887,295967,296050,296136,296226,296321,296419,296521,296627,296737,296851,296969,297091,297216,297346,297479,297617,297759,297906,298057,298213,298373,298538,298708,298882,299060,299242,299427,299614,299804,299996,300189,300385,300581,300779,300978,301178,301379,301581,301784,301988,302193,302399,302605,302812,303018,303225,303431,303636,303840,304043,304244,304444,304642,304839,305033,305224,305413,305599,305781,305958,306131,306298,306459,306612,306757,306895,307024,307146,307260,307368,307471,307569,307662,307752,307837,307918,307995,308066,308132,308193,308248,308298,308344,308384,308421,308454,308483,308509,308532,308553,308570,308584,308595,308603,308609,308611,308611,308608,308602,308592,308579,308561,308540,308515,308486,308454,308418,308379,308337,308293,308245,308195,308142,308088,308032,307975,307917,307860,307803,307748,307694,307641,307589,307539,307490,307441,307394,307348,307303,307260,307218,307178,307139,307102,307066,307031,306997,306963,306930,306898,306867,306837,306808,306780,306754,306729,306705,306681,306659,306636,306614,306591,306568,306544,306521,306497,306473,306448,306424,306399,306374,306349,306324,306298,306272,306244,306216,306186,306154,306121,306087,306052,306016,305980,305942,305904,305865,305826,305785,305743,305700,305656,305611,305565,305519,305472,305424,305377,305329,305281,305233,305183,305133,305082,305030,304977,304925,304872,304821,304770,304721,304672,304625,304579,304533,304488,304443,304399,304354,304309,304264,304218,304172,304126,304080,304035,303989,303944,303898,303852,303806,303758,303709,303658,303605,303548,303489,303426,303361,303293,303222,303150,303077,303004,302930,302856,302784,302712,302642,302572,302504,302438,302372,302308,302245,302182,302120,302059,301998,301937,301876,301815,301754,301692,301630,301568,301505,301441,301377,301312,301246,301180,301114,301047,300979,300910,300841,300770,300699,300627,300554,300480,300406,300331,300256,300180,300105,300030,299954,299879,299803,299727,299651,299574,299498,299421,299344,299267,299190,299113,299036,298960,298884,298807,298731,298655,298578,298502,298424,298346,298268,298189,298109,298029,297949,297868,297787,297706,297625,297544,297462,297380,297299,297217,297135,297052,296969,296886,296802,296717,296632,296546,296460,296374,296286,296198,296110,296021,295932,295842,295753,295663,295574,295484,295394,295304,295214,295123,295031,294939,294847,294754,294660,294566,294471,294376,294279,294182,294084,293985,293884,293782,293678,293573,293468,293362,293256,293150,293044,292938,292832,292725,292619,292512,292406,292301,292196,292091,291987,291884,291781,291678,291577,291476,291375,291276,291177,291080,290983,290888,290794,290701,290611,290522,290437,290353,290272,290194,290119,290046,289976,289908,289841,289777,289714,289653,289594,289536,289481,289428,289377,289328,289281,289236,289192,289150,289108,289066,289026,288985,288945,288905,288866,288828,288791,288755,288722,288692,288664,288640,288618,288600,288584,288570,288557,288546,288536,288526,288517,288507,288497,288486,288475,288463,288449,288434,288418,288402,288385,288368,288351,288336,288321,288307,288294,288281,288269,288257,288246,288236,288227,288218,288211,288205,288200,288195,288192,288190,288190,288190,288193,288197,288204,288212,288223,288235,288248,288263,288278,288293,288308,288322,288337,288350,288364,288378,288391,288404,288416,288429,288441,288453,288466,288478,288490,288501,288513,288523,288534,288544,288554,288564,288575,288585,288596,288608,288619,288630,288642,288653,288665,288677,288688,288699,288709,288717,288724,288730,288736,288744,288755,288768,288785,288802,288819,288835,288849,288860,288869,288877,288882,288886,288887,288887,288884,288880,288873,288865,288855,288844,288832,288818,288805,288791,288777,288762,288749,288735,288722,288710,288699,288690,288683,288677,288673,288671,288670,288671,288673,288677,288681,288685,288690,288694,288698,288701,288703,288704,288704,288704,288703,288703,288702,288702,288703,288704,288705,288708,288710,288713,288717,288721,288726,288729,288732,288732,288730,288726,288720,288712,288701,288689,288673,288656,288635,288611,288585,288555,288523,288488,288451,288414,288376,288337,288299,288261,288223,288185,288146,288106,288065,288023,287979,287933,287886,287837,287786,287734,287681,287627,287571,287514,287454,287392,287327,287258,287187,287113,287037,286958,286876,286793,286707,286619,286529,286438,286344,286250,286153,286055,285956,285855,285753,285650,285546,285442,285338,285235,285133,285032,284931,284831,284730,284629,284528,284426,284324,284220,284116,284011,283904,283796,283687,283577,283466,283354,283240,283125,283009,282892,282774,282654,282534,282413,282292,282171,282051,281933,281817,281703,281591,281482,281375,281270,281168,281068,280971,280876,280782,280691,280602,280514,280427,280343,280261,280182,280105,280032,279960,279891,279824,279758,279692,279627,279561,279495,279427,279358,279288,279216,279145,279072,278999,278925,278851,278778,278705,278633,278563,278494,278428,278364,278303,278246,278192,278143,278099,278059,278024,277993,277965,277940,277917,277895,277875,277856,277838,277822,277806,277791,277777,277763,277748,277733,277718,277701,277685,277668,277651,277633,277615,277596,277577,277558,277538,277517,277497,277475,277454,277432,277409,277385,277360,277334,277307,277279,277250,277220,277190,277159,277128,277096,277064,277031,276997,276962,276925,276887,276848,276808,276767,276726,276684,276643,276601,276560,276519,276479,276439,276400,276361,276322,276284,276245,276206,276168,276129,276089,276050,276010,275971,275932,275893,275854,275816,275779,275741,275704,275667,275629,275590,275550,275510,275468,275427,275385,275342,275298,275253,275207,275160,275113,275065,275016,274968,274920,274872,274823,274775,274726,274677,274628,274578,274529,274479,274430,274381,274333,274283,274234,274184,274132,274080,274027,273972,273917,273860,273802,273744,273686,273628,273571,273515,273459,273405,273352,273300,273248,273197,273145,273094,273043,272991,272938,272885,272831,272776,272720,272663,272604,272543,272482,272420,272357,272294,272232,272169,272107,272045,271984,271923,271863,271804,271746,271691,271637,271585,271535,271488,271444,271403,271365,271331,271299,271269,271242,271217,271193,271170,271148,271127,271108,271090,271073,271058,271043,271030,271017,271005,270993,270982,270971,270961,270952,270943,270935,270927,270920,270914,270909,270904,270899,270894,270889,270882,270874,270865,270854,270843,270830,270815,270800,270784,270768,270751,270735,270719,270704,270690,270677,270664,270652,270642,270632,270623,270615,270606,270597,270588,270578,270569,270561,270553,270546,270539,270533,270528,270522,270517,270511,270504,270496,270487,270476,270465,270452,270438,270423,270407,270390,270372,270354,270334,270315,270295,270275,270256,270237,270219,270203,270188,270174,270162,270152,270143,270135,270129,270123,270118,270114,270111,270108,270106,270105,270104,270104,270104,270105,270106,270108,270109,270111,270112,270113,270115,270116,270117,270117,270118,270119,270119,270119,270120,270120,270121,270121,270122,270123,270124,270124,270125,270125,270126,270127,270129,270132,270135,270140,270146,270152,270159,270167,270174,270180,270186,270191,270194,270196,270197,270197,270196,270194,270191,270188,270184,270179,270175,270169,270164,270159,270154,270149,270145,270140,270136,270132,270128,270124,270120,270116,270112,270108,270103,270099,270094,270088,270082,270074,270066,270057,270047,270036,270025,270012,269999,269986,269971,269957,269942,269927,269912,269898,269883,269869,269856,269843,269830,269818,269805,269792,269780,269767,269755,269744,269734,269724,269716,269708,269702,269696,269691,269687,269682,269678,269674,269670,269667,269665,269664,269665,269667,269671,269676,269681,269687,269693,269699,269706,269714,269721,269729,269737,269744,269752,269759,269767,269774,269781,269788,269796,269804,269812,269820,269829,269838,269847,269856,269864,269871,269877,269883,269887,269891,269894,269896,269897,269898,269899,269899,269898,269898,269898,269897,269897,269897,269897,269897,269896,269896,269895,269894,269894,269893,269892,269891,269890,269888,269887,269885,269883,269881,269878,269875,269871,269867,269863,269858,269852,269847,269841,269836,269831,269827,269823,269819,269815,269812,269809,269807,269805,269803,269802,269802,269802,269802,269803,269804,269806,269809,269812,269818,269825,269833,269843,269854,269867,269880,269895,269909,269924,269939,269954,269969,269984,269998,270011,270024,270037,270049,270061,270072,270083,270093,270103,270112,270121,270129,270137,270144,270151,270158,270164,270171,270178,270186,270195,270205,270216,270228,270241,270254,270268,270282,270296,270311,270326,270342,270358,270373,270389,270403,270417,270429,270440,270450,270459,270467,270475,270483,270491,270498,270505,270511,270517,270522,270526,270530,270533,270536,270538,270541,270543,270546,270549,270553,270558,270565,270573,270583,270594,270607,270622,270637,270653,270670,270688,270706,270725,270744,270764,270783,270802,270820,270837,270852,270867,270881,270894,270906,270918,270929,270940,270951,270962,270972,270982,270992,271002,271012,271022,271032,271042,271053,271064,271075,271087,271100,271114,271128,271144,271160,271176,271193,271211,271228,271246,271263,271281,271298,271315,271332,271350,271368,271386,271405,271424,271445,271466,271488,271512,271537,271563,271591,271619,271649,271680,271713,271746,271781,271817,271853,271891,271929,271968,272008,272050,272094,272140,272188,272238,272291,272345,272402,272462,272524,272588,272655,272724,272794,272866,272938,273010,273083,273155,273228,273301,273373,273446,273519,273591,273665,273738,273813,273889,273966,274046,274127,274209,274293,274378,274464,274552,274640,274728,274817,274907,274996,275085,275175,275265,275355,275445,275536,275627,275718,275810,275902,275994,276087,276181,276274,276368,276460,276552,276643,276732,276820,276907,276992,277076,277159,277241,277322,277402,277481,277559,277637,277714,277792,277871,277950,278031,278113,278196,278281,278366,278453,278540,278629,278719,278810,278901,278993,279086,279180,279274,279369,279465,279561,279657,279754,279850,279947,280044,280140,280236,280332,280427,280522,280617,280713,280808,280905,281003,281101,281201,281303,281405,281507,281610,281714,281818,281924,282031,282139,282250,282364,282479,282596,282714,282832,282951,283070,283189,283308,283428,283548,283670,283793,283918,284045,284174,284304,284437,284571,284705,284840,284974,285107,285239,285370,285500,285629,285758,285888,286018,286149,286281,286416,286552,286690,286829,286969,287109,287249,287388,287527,287665,287802,287937,288070,288201,288328,288453,288575,288693,288807,288918,289026,289130,289231,289330,289426,289519,289611,289701,289790,289878,289965,290052,290138,290225,290311,290396,290482,290569,290655,290741,290827,290913,290999,291085,291172,291258,291345,291431,291516,291600,291684,291766,291847,291927,292006,292083,292159,292233,292304,292373,292439,292503,292564,292622,292678,292731,292783,292832,292879,292924,292969,293012,293054,293096,293137,293178,293218,293258,293297,293335,293371,293408,293443,293476,293509,293540,293568,293595,293618,293639,293657,293672,293686,293697,293708,293717,293724,293731,293735,293739,293741,293742,293741,293739,293736,293733,293729,293725,293722,293719,293717,293716,293716,293717,293718,293719,293721,293724,293729,293735,293742,293750,293758,293766,293774,293781,293788,293795,293802,293808,293814,293819,293823,293826,293829,293832,293835,293839,293843,293848,293853,293859,293865,293871,293877,293883,293888,293893,293898,293902,293905,293908,293911,293913,293914,293915,293916,293916,293914,293912,293909,293904,293898,293891,293882,293871,293859,293846,293831,293816,293800,293784,293769,293754,293740,293727,293713,293700,293687,293673,293660,293647,293635,293623,293612,293602,293594,293586,293579,293573,293568,293564,293560,293557,293555,293554,293553,293553,293553,293553,293552,293551,293549,293547,293545,293544,293544,293545,293547,293552,293558,293566,293577,293590,293606,293623,293643,293663,293685,293707,293731,293755,293782,293809,293839,293870,293903,293939,293976,294014,294054,294095,294138,294182,294228,294274,294322,294370,294419,294467,294515,294563,294610,294656,294701,294746,294789,294831,294873,294913,294952,294992,295030,295069,295108,295147,295186,295224,295262,295299,295335,295371,295407,295442,295479,295515,295554,295594,295635,295678,295723,295768,295814,295860,295905,295948,295991,296032,296072,296110,296147,296184,296219,296255,296290,296325,296360,296396,296432,296468,296506,296544,296583,296624,296666,296709,296754,296800,296847,296896,296946,296998,297051,297106,297163,297223,297285,297349,297417,297488,297562,297640,297723,297810,297902,297999,298101,298208,298321,298438,298561,298690,298824,298964,299109,299261,299418,299582,299752,299928,300111,300298,300491,300690,300893,301100,301312,301528,301748,301972,302200,302431,302665,302902,303141,303382,303625,303869,304113,304359,304605,304851,305097,305342,305585,305828,306068,306307,306543,306777,307008,307236,307462,307684,307905,308123,308339,308553,308765,308975,309182,309387,309590,309790,309986,310180,310370,310558,310743,310924,311103,311279,311451,311620,311786,311949,312109,312266,312419,312569,312715,312857,312996,313131,313263,313392,313518,313642,313763,313882,313998,314112,314224,314334,314441,314545,314647,314746,314843,314938,315030,315120,315209,315295,315379,315461,315541,315619,315695,315771,315845,315918,315991,316064,316136,316208,316280,316351,316423,316495,316566,316638,316711,316783,316857,316930,317004,317079,317153,317227,317301,317373,317445,317516,317587,317657,317726,317796,317865,317934,318004,318074,318144,318215,318286,318356,318427,318498,318567,318636,318704,318771,318836,318901,318965,319029,319091,319153,319214,319274,319333,319392,319449,319506,319563,319619,319675,319731,319786,319840,319892,319944,319994,320044,320092,320139,320186,320232,320278,320323,320370,320417,320465,320514,320565,320616,320669,320723,320778,320834,320890,320946,321001,321056,321110,321163,321215,321266,321317,321368,321419,321469,321518,321566,321613,321659,321704,321747,321788,321828,321865,321901,321934,321966,321996,322025];function N0(n,t){let e=s=>n[s-1].s,i=[[0,0],[e(1),660],[e(3),1107],[e(5),2300],[e(6)-200,2391],[e(6),2591],[e(7),2839],[e(8),3248],[e(11),4262],[e(12),5098],[e(14),5743],[t-520,Yc-520],[t,Yc]];return s=>{let r=1;for(;s>i[r][0];)r++;let[o,a]=i[r-1],[l,c]=i[r],h=(s-o)/(l-o),u=h*h*(3-2*h);return s+(a-o)*(1-u)+(c-l)*u}}function F0(n,t,e){let i=tr.length,s=Math.min(...tr);n.forEach((r,o)=>{let l=t(o*e/n.length)*i/Yc,c=Math.floor(l),h=l-c,u=tr[(c+i-1)%i],f=tr[c],d=tr[(c+1)%i],m=tr[(c+2)%i],x=(u*(1-h)**3+f*(4-6*h*h+3*h**3)+d*(1+3*h+3*h*h-3*h**3)+m*h**3)/6;r.y=(x-s)/1e3})}var we=4048*1.609344,cn=n=>(n%we+we)%we,se=(n,t,e)=>Math.max(t,Math.min(n,e)),ni=(n,t,e)=>n+(t-n)*e,r_=[[630,944],[320,944],[112,944],[78,936],[52,913],[39,878],[18,723],[11,650],[11,578],[17,552],[36,535],[65,531],[300,565],[386,584],[477,618],[758,717],[910,760],[957,764],[977,757],[985,740],[977,543],[974,525],[960,507],[941,503],[810,504],[778,498],[753,482],[567,246],[550,234],[534,235],[518,245],[455,298],[420,316],[379,323],[341,314],[305,292],[282,258],[274,212],[282,170],[307,133],[348,108],[409,93],[614,55],[665,50],[693,55],[726,74],[913,243],[965,283],[1087,353],[1167,381],[1249,405],[1270,416],[1280,439],[1274,466],[1235,562],[1176,628],[1162,663],[1162,707],[1193,813],[1198,878],[1190,915],[1163,940],[1126,947],[883,946]],qu=new yi(r_.map(([n,t])=>new N(n-630,0,t-944)),!0);qu.arcLengthDivisions=12e3;var ro=we/qu.getLength(),Ts=6500,Zc=Array.from({length:Ts},(n,t)=>qu.getPointAt(t/Ts).multiplyScalar(ro)),Ra=n=>Zc[(n+Ts)%Ts],Si=[[55,915,"Turn One"],[15,710,"Turn Two"],[25,542,"Turn Three"],[394,585,"Moraine Sweep"],[978,756,"Turn Five"],[965,511,"Turn Six"],[764,490,"Hurry Downs"],[548,233,"Turn Eight"],[434,311,"Carousel"],[302,136,"Carousel Exit"],[691,55,"The Kink"],[1275,422,"Canada Corner"],[1161,686,"Bill Mitchell Bend"],[1185,924,"Turn Fourteen"]].map(([n,t,e],i)=>{let s=new N(n-630,0,t-944).multiplyScalar(ro);return{s:Zc.reduce((o,a,l)=>a.distanceToSquared(s)<Ra(o).distanceToSquared(s)?l:o,0)*we/Ts,name:e,n:i+1}}),O0=N0(Si,we);F0(Zc,O0,we);var Xu=[[0,9.4],[130,9.55],[420,9.55],[515,8.9],[590,8.9],[655,9.3],[720,9],[830,8.9],[1040,9.05],[1107,9.45],[1160,9.4],[1220,8.95],[1350,8.85],[1610,9],[1870,8.8],[2050,8.8],[2130,9],[2240,8.9],[2300,9.35],[2350,9.05],[2470,8.85],[2540,9],[2591,9.4],[2660,9],[2760,8.9],[2839,9.2],[2920,8.9],[3060,8.8],[3170,9],[3248,9.3],[3320,8.9],[3410,9.1],[3580,8.9],[3700,9.05],[3860,9.1],[4040,8.95],[4170,8.95],[4250,9.2],[4350,9.1],[4430,8.85],[4590,8.95],[4670,8.85],[4800,8.95],[4950,8.8],[5050,9.1],[5098,9.35],[5170,9.2],[5250,9],[5400,8.9],[5550,9],[5660,9.15],[5743,9.35],[5830,8.95],[6060,8.85],[6190,9.25],[6300,9.25],[6439,9.4]];function er(n){let t=O0(cn(n)),e=Xu.findIndex(l=>l[0]>t),[i,s]=Xu[e-1],[r,o]=Xu[e],a=(t-i)/(r-i);return ni(s,o,a*a*(3-2*a))/2}var ii=n=>er(n)+.12,nr=2.3,B0=Zc.map((n,t)=>{let e=Ra(t+3).clone().sub(Ra(t-3)).normalize(),i=new N(-e.z,0,e.x).normalize(),s=Ra(t+12).clone().add(Ra(t-12)).addScaledVector(n,-2).dot(i)/(12*we/Ts)**2;return{p:n,dir:e,right:i,k:s}});function de(n,t=0){let e=cn(n)*Ts/we,i=Math.floor(e),s=e-i,r=B0[i],o=B0[(i+1)%Ts],a=r.right.clone().lerp(o.right,s).normalize();return{p:r.p.clone().lerp(o.p,s).addScaledVector(a,t),dir:r.dir.clone().lerp(o.dir,s).normalize(),right:a,k:ni(r.k,o.k,s)}}function z0(n){return Si.find(t=>t.s>cn(n)-27)||Si[0]}function Ca(n){let{x:t,z:e}=de(n).p;return[+(t/ro+630).toFixed(1),+(e/ro+944).toFixed(1)]}var k0=n=>[n.x/ro+630,n.z/ro+944];function Jc(n,t,e,i,s,r){let o=se((n.v-5)/10,0,1),a=i?.48:e?.66:1,l=se((Math.abs(t)-a)/(1.04-a),0,1),c=Math.max(0,-Math.sign(n.slip)*n.steer),h=Math.sign(t)*l*o*s*(i?.33:.24),u=(h*n.slip>=0&&Math.abs(h)>Math.abs(n.slip)?5:3.3)+c*10;n.slip+=(h-n.slip)*(1-Math.exp(-u*r)),n.skid=o*se(Math.max((Math.abs(n.slip)-.035)*6,i?.24+.65*l:0),0,1)}var rs=[[64,-63],[64,34],[57,39],[30,39],[30,65],[-70,121],[-74,48],[-77,49],[-77,119],[-91,141],[-128,141],[-135,130],[-135,78],[-113,73],[-113,54],[-230,54],[-230,37],[-222,37],[-222,-46],[-230,-46],[-230,-65],[-78,-65]],Ia=[[-158,35,114,5],[-181,-49,70,4],[-73,80,4,66],[42,17,10,25],[30,24,6,6],[-64,13,7,3]],Yu=[[21,8,0,2634564],[-18,8,2,15000542],[11,34,4,7876648],[-31,52,1,3424593],[-102.5,-24.75,3,12174027],[-180.5,-1.25,5,2573147]],Pa=[];for(let n of[-10,-46])for(let t of[34,70])(n!==-10||t<65)&&Pa.push([n,t]);for(let n of[-106,-151,-198])for(let t of[-37,14])Pa.push([n,t]);var Zu=[9,13,17,21,25,29],ir=[{x:0,z:.65,nx:0,nz:1,panels:4},{x:-72.3,z:-17,nx:-1,nz:0,panels:10},{x:45.8,z:-17,nx:1,nz:0,panels:10}],Ju=[[-11,-38,114,28],[-61,-39,23,30],[-61,-5,23,10],[-31.25,-7,36.5,6],[29.5,-7,33,6],...[-1,1].flatMap(n=>[[n*9,-4.25,8,.5],[n*3.82,-2,2.36,5]])],o_=[...Ju,[0,-22,16,4],...ir.slice(1).flatMap(({x:n})=>[[n,-10.2,.4,.4],[n,-23.8,.4,.4]]),[24,-3,20,4],[-24,-3,20,4],...[-1,1].flatMap(n=>[[n*24,-.25,13,.8],[n*5.6,5,.38,.38],[n*4,1.6,1.1,1.1],...Zu.map(t=>[n*t,3.7,.12,.12])]),...Yu.map(([n,t])=>[n,t,1.95,5,t>20?-.31:0]),...Pa.map(([n,t])=>[n,t,.65,.65])],a_=rs.map(([n,t],e)=>{let[i,s]=rs[(e+1)%rs.length];return[n,t,i-n,s-t]});function V0(n,t,e){for(let[i,s,r,o,a=0]of o_){let l=Math.cos(a),c=Math.sin(a),h=Math.max(0,Math.abs((n-i)*l-(t-s)*c)-r/2),u=Math.max(0,Math.abs((t-s)*l+(n-i)*c)-o/2);if(h*h+u*u<e*e)return!0}return!1}function G0(n,t,e){for(let i=.5;i<=e;i+=.2)if(V0(n.x-t.x*i,n.z-t.z*i,.38))return Math.max(.45,i-.25);return e}function Kc(n,t){let e=!1,i=1/0;for(let[s,r,o,a]of a_){let l=se(((n-s)*o+(t-r)*a)/(o*o+a*a),0,1);i=Math.min(i,(n-s-o*l)**2+(t-r-a*l)**2),r>t!=r+a>t&&n<s+o*(t-r)/a&&(e=!e)}return Math.sqrt(i)*(e?-1:1)}function $u(n,t){if(t>=-24&&t<=-10&&n>=-72.5&&n<=46||t>=-10&&t<=-4&&Math.abs(n)<13||Math.abs(n)<2.65&&t>=-4&&t<=1)return .13;let e=Kc(n,t),i=.15*se(1-Math.abs(e)/.49,0,1)-.075*se(e/.49,0,1);for(let[s,r,o,a]of l_){let l=Math.min(o/2-Math.abs(s-n),a/2-Math.abs(r-t));i=Math.max(i,.17*se(.5+l/.64,0,1))}return i}var l_=[...Ia,[0,3,16,6],[-21,1.7,26,5],[21,1.7,26,5]];function jc({x:n,z:t,yaw:e},i){let s=Math.sin(e),r=-Math.cos(e),o=i.base,a=i.width*.84,l=(x,p)=>$u(n+(x*s*o-p*r*a)/2,t+(x*r*o+p*s*a)/2),c=l(1,-1),h=l(1,1),u=l(-1,-1),f=l(-1,1),d=new N(s,(c+h-u-f)/(2*o),r).normalize(),m=new N(-r,(h+f-c-u)/(2*a),s);return m.addScaledVector(d,-d.dot(m)).normalize(),{p:new N(n,(c+h+u+f)/4,t),dir:d,right:m,k:0}}var $c=class{free=!0;doors=ir.map(()=>({age:null,direction:1}));brokenCount=0;bots=[];player={x:0,z:41,yaw:0,slip:0,skid:0,v:0,steer:0,cooldown:0,reverse:!1};constructor(t){this.spec=t}update(t,{gas:e,brake:i,steer:s}){let r=this.player,o=this.spec;for(let _ of this.doors)_.age!==null&&(_.age=Math.min(2,_.age+t));r.cooldown=Math.max(0,r.cooldown-t),r.steer+=(s-r.steer)*(1-Math.exp(-t*8)),r.v||(r.reverse=i&&!e),r.braking=r.reverse?e:i;let a=r.reverse?i:e,l=r.braking?-12*o.braking:a?r.reverse?3:o.power:-1.1-.03*r.v;r.v=se(r.v+t*l,0,r.reverse?7:o.top);let c=r.yaw-r.slip,h=r.reverse?0:r.steer*Math.min(1,r.v*r.v*.59/(o.base*11*o.grip));Jc(r,h,a,r.braking,.8,t),r.v*=1-t*Math.abs(r.slip)*.35;let u=t*r.v*(r.reverse?-1:1),f=c+u*r.steer*Math.min(.59/o.base,11*o.grip/Math.max(1,r.v*r.v)),d=f+r.slip,m=Math.sin(d),x=-Math.cos(d),p=r.x+Math.sin(f)*u,g=r.z-Math.cos(f)*u;if(Kc(p,g)>8){r.v=0;return}let y=-1;for(let _=-2;_<=2;_++){let M=_*(o.length-o.width)/4,S=p+M*m,A=g+M*x;for(let b=0;b<ir.length;b++){if(this.doors[b].age!==null)continue;let{x:w,z:v,nx:T,nz:R,panels:L}=ir[b],D=(S-w)*T+(A-v)*R,U=(S-w)*R-(A-v)*T;Math.abs(U)<L*.66&&Math.abs(D)<o.width/2&&(y=b)}if(V0(S,A,o.width/2)){r.v>2&&(r.cooldown=1),r.v=0;return}}if(y!==-1){let _=ir[y],M=(r.x-_.x)*_.nx+(r.z-_.z)*_.nz;this.doors[y]={age:0,direction:M>0?-1:1},this.brokenCount++,r.v=Math.min(7,r.v*.72)}Object.assign(r,{x:p,z:g,yaw:d})}};var H0={type:"Open-wheel",length:5.3,width:2.06,height:1.33,base:3.33,radius:.37,top:93,power:16,grip:1,braking:1},dn={...H0,id:"formula",name:"McLaren MCL40",team:"McLaren",driver:"Oscar Piastri",number:"81",paint:"Papaya",color:16740608},Qc={...H0,id:"redbull",name:"Red Bull RB22",team:"Red Bull Racing",driver:"Max Verstappen",number:"3",paint:"Racing blue",color:1193643},th=[dn,Qc,{id:"passat",name:"Volkswagen Passat",year:2013,paint:"Black",color:1382432,type:"Sedan",length:4.87,width:1.83,height:1.49,base:2.8,radius:.33,top:59,power:5.8,grip:.87,braking:.85},{id:"atlas",name:"Volkswagen Atlas",year:2018,paint:"White",color:15987953,type:"SUV",length:5.04,width:1.99,height:1.77,base:2.98,radius:.38,top:53,power:5.3,grip:.73,braking:.74},{id:"odyssey",name:"Honda Odyssey",year:2009,paint:"Light blue",color:8896229,type:"Minivan",length:5.13,width:1.96,height:1.75,base:3,radius:.35,top:51,power:5,grip:.71,braking:.72},{id:"element",name:"Honda Element",year:2003,paint:"Gray",color:9541275,type:"SUV",length:4.3,width:1.82,height:1.79,base:2.58,radius:.35,top:48,power:4.6,grip:.75,braking:.76},{id:"camry",name:"Toyota Camry",year:1999,paint:"Gray",color:8554643,type:"Sedan",length:4.79,width:1.78,height:1.41,base:2.67,radius:.31,top:55,power:5.1,grip:.82,braking:.8},{id:"tempo",name:"Ford Tempo",year:1992,paint:"White",color:16184812,type:"2-door coupe",length:4.49,width:1.73,height:1.34,base:2.54,radius:.3,top:49,power:4.6,grip:.81,braking:.76},{id:"prizm",name:"Geo Prizm",year:1992,paint:"Mauve",color:11829143,type:"4-door sedan",plate:"MIKYFOO",length:4.335,width:1.655,height:1.33,base:2.43,radius:.287,top:48,power:4.45,grip:.81,braking:.77},{id:"crown",plate:"GETOCRZR",name:"Ford Crown Victoria",year:1989,paint:"Light gray",color:12501444,type:"Sedan",length:5.36,width:1.97,height:1.41,base:2.9,radius:.34,top:54,power:4.9,grip:.7,braking:.7}],Ku=th.filter(n=>n.year);function oo(n,t){let e=Ku[n%Ku.length];return e.id===t?.id?Ku.at(-1):e}function sr(n){let t={passat:.26,atlas:.32,odyssey:.36,element:.34,camry:.25,tempo:.235,prizm:.23,crown:.24};return[-n.width*.202,n.height-t[n.id],n.id==="odyssey"?-.21:n.id==="atlas"?-.07:.035]}function X0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Re,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=W0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=W0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function W0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new rn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function kt(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");e(s,n,t);let r=new Qo(i);return r.colorSpace=wn,r.anisotropy=4,r}function Ft(n,t,e,i=0,s=0,r=0){let o=new je(t,e);return o.position.set(i,s,r),n.add(o),o}var ju=new Map;function Ti(n){return n.isMaterial?n:(ju.has(n)||ju.set(n,new On({color:n,roughness:.63})),ju.get(n))}var c_=new yn,h_=new ts(1,20,14);function B(n,t,e,i,s,r,o,a){let l=Ft(n,c_,Ti(t),e,i,s);return l.scale.set(r,o,a),l}function qt(n,t,e,i,s,r,o,a){let l=Ft(n,h_,Ti(t),e,i,s);return l.scale.set(r,o,a),l}var u_=new _i(1,1,1,10);function Ut(n,t,e,i,s){let r=new N(...e),o=new N(...i),a=o.clone().sub(r),l=Ft(n,u_,Ti(t),...r.lerp(o,.5).toArray());return l.scale.set(s,a.length(),s),l.quaternion.setFromUnitVectors(new N(0,1,0),a.normalize()),l}function pe(n,t,e,i,s,r,o,a,l){let c=kt(768,Math.max(64,Math.round(768*l/a)),(h,u,f)=>{h.fillStyle=i,h.fillRect(0,0,u,f),h.fillStyle=e,h.textAlign="center",h.textBaseline="middle",h.font="italic 900 "+f*.78+"px Arial",h.fillText(t,u/2,f*.54,u*.92)});return Ft(n,new Me(a,l),new $t({map:c,transparent:i==="transparent"}),s,r,o)}function Wt(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.material.transparent)continue;e.updateMatrix();let i=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();i.applyMatrix4(e.matrix),e.material.map||i.deleteAttribute("uv"),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(i),n.remove(e)}for(let[e,i]of t)Ft(n,X0(i),e)}function rr(n,t){n.position.copy(t.p),n.quaternion.setFromRotationMatrix(new Le().makeBasis(t.right,t.right.clone().cross(t.dir),t.dir.clone().negate()))}function qe(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var hn=5.85,Qu=[[0,13,hn],[310,17,hn],[440,16,13],[530,18,21],[625,25,31],[720,49,38],[800,30,27],[920,14,19],[1080,16,25],[1160,46,38],[1240,26,28],[1370,17,28],[1530,13,13],[1640,15,16],[1800,14,12],[2050,13,12],[2250,14,17],[2300,20,22],[2360,17,54],[2430,19,27],[2550,14,17],[2600,12,12],[2660,16,38],[2720,18,28],[2820,19,23],[2930,36,31],[3040,22,24],[3230,16,17],[3315,17,43],[3380,15,27],[3430,12,13],[3510,29,23],[3660,41,32],[3840,39,32],[3980,18,22],[4140,14,14],[4340,23,27],[4450,13,14],[4650,10,11],[4960,11,12],[5100,13,12],[5190,44,16],[5280,22,12],[5420,12,16],[5550,16,34],[5640,20,32],[5750,19,25],[5840,43,30],[5920,22,17],[6030,15,14],[6160,12,hn],[6300,12,hn],[we,13,hn]];function Mn(n,t){if(t>0&&ef(Vn(n)))return hn;let e=cn(n),i=Qu.findIndex(a=>a[0]>e),s=t<0?1:2,r=Qu[i-1],o=Qu[i];return ni(r[s],o[s],(e-r[0])/(o[0]-r[0]))}var Vn=n=>cn(n+we/2)-we/2,Ie=n=>(n=se(n,0,1),n*n*(3-2*n)),J0=n=>3+11*Ie((n+545)/146)*Ie((531-n)/170),ef=n=>n>=-398&&n<=348,La=n=>n>=-541&&n<=520;function os(n){let t=ii(n);return ni(t,20.56,Ie((n+545)/146)*Ie((529-n)/180))}var kn=5,ae=521,Oi=-1300,zi=-1800,Qe=new Float32Array(ae*ae),or=new Float32Array(ae*ae).fill(9999),tf=new Float32Array(ae*ae),$0=(n,t)=>Math.round((t-zi)/kn)*ae+Math.round((n-Oi)/kn),q0=(n,t,e,i,s,r)=>Math.exp(-(((n-e)/s)**2+((t-i)/r)**2)),Y0=!1;function f_(){if(Y0)return;Y0=!0;for(let e=0;e<we;e+=4){let{p:i,right:s}=de(e),r=$0(i.x,i.z);for(let o=-38;o<=38;o++)for(let a=-38;a<=38;a++){let l=r+o*ae+a,c=Oi+l%ae*kn-i.x,h=zi+(l/ae|0)*kn-i.z,u=c*c+h*h;if(u>=or[l]**2)continue;let f=Math.sqrt(u),d=Math.sign(c*s.x+h*s.z);or[l]=f,tf[l]=e;let m=Mn(e,d)+6,x=Ie((f-m)/37)*3.2;e>2170&&e<2640&&d>0&&(x+=10*Ie((f-m)/47)),e>4340&&e<5290&&d>0&&(x+=15*Ie((f-m)/60)),e>3400&&e<4e3&&d<0&&(x+=6*Ie((f-m)/45)),Math.abs(Vn(e))<520&&d>0&&(x=0),e>2750&&e<3390&&d>0&&(x*=.25),Qe[l]=i.y+x}}let n=new Float32Array(ae*ae),t=Qe.slice();for(let e=0;e<ae*ae;e++){let i=Oi+e%ae*kn,s=zi+(e/ae|0)*kn,o=24+(7*Math.sin(i*.021+s*.009)+5*Math.cos(i*.033-s*.018)+7*Math.sin(s*.035))+14*q0(i,s,-420,-65,450,280)-20*q0(i,s,350,-896,720,420);Qe[e]=ni(Qe[e],o,Ie((or[e]-72)/115)),n[e]=Qe[e]}for(let e=0;e<56;e++){for(let i=ae+1;i<ae*(ae-1)-1;i++){let s=Ie((or[i]-9)/38);s&&(n[i]=ni(Qe[i],(Qe[i-1]+Qe[i+1]+Qe[i+ae]+Qe[i-ae])*.25,s))}Qe.set(n)}for(let e=0;e<ae*ae;e++){if(or[e]<70){let s=tf[e],r=de(s),o=Oi+e%ae*kn-r.p.x,a=zi+(e/ae|0)*kn-r.p.z,l=Math.sign(o*r.right.x+a*r.right.z),c=l>0&&La(Vn(s))?Math.max(22,Mn(s,l)):Mn(s,l),h=Ie((or[e]-c-3)/14);Qe[e]=ni(t[e]-.37,Qe[e]-.12,h)}let i=Math.min(e%ae,ae-e%ae-1,e/ae|0,ae-1-(e/ae|0));Qe[e]=ni(-23,Qe[e],Ie(i/34))}}function Gn(n,t){let e=se((n-Oi)/kn,0,ae-1.001),i=se((t-zi)/kn,0,ae-1.001),s=Math.floor(e),r=Math.floor(i),o=r*ae+s,a=e-s,l=i-r;return a+l<=1?Qe[o]*(1-a-l)+Qe[o+1]*a+Qe[o+ae]*l:Qe[o+ae+1]*(a+l-1)+Qe[o+ae]*(1-a)+Qe[o+1]*(1-l)}var K0=[[[720,-950],[885,-720],[917,-386],[905,100],[858,216],[522,274],[0,283],[-820,278],[-960,162]],[[-980,180],[-954,-390],[-919,-651],[-900,-1240]],[[870,117],[630,113],[378,122],[300,54],[285,-117],[370,-150],[502,-178],[570,-271],[554,-438],[493,-511],[440,-524],[425,-646],[354,-695]],[[-880,-538],[-648,-590],[-423,-564],[-236,-516],[-212,-400],[-188,-268],[-121,-196],[0,-139],[285,-117]],[[-746,-278],[-584,-268],[-432,-211],[-386,-99],[-258,-92],[-60,-123],[160,-145],[283,-201],[318,-295],[372,-330],[418,-450]],[[-236,-516],[-192,-670],[-195,-779],[-193,-913],[-174,-1046],[-193,-1181]],[[-361,-902],[-308,-830],[-194,-854],[-44,-933],[26,-901],[92,-799]],[[-800,88],[-551,114],[-250,126],[-213,57],[-8,64],[124,75],[287,54]],[[-453,95],[-524,27],[-560,-160],[-581,-265]],[[-328,-27],[-329,-121],[-210,-132],[-210,-21]],[[476,-63],[639,-102],[775,-90],[873,29]]],Z0=[[-300,-127,495,102],[-238,-176,235,55],[-57,-203,92,38],[161,-105,101,80],[471,-107,103,68],[511,-302,36,38],[13,-708,145,50]],eh=[[42,-846],[10,-875],[-24,-900],[-51,-918],[-62,-901],[-22,-851],[37,-793],[66,-757],[102,-739],[147,-737],[171,-755],[157,-775],[109,-775],[81,-788],[85,-810],[103,-827],[121,-807],[155,-794],[187,-789],[207,-811],[184,-834],[142,-863],[113,-878],[87,-870],[71,-885],[86,-907],[68,-923],[44,-917],[53,-882],[63,-858],[46,-839],[10,-820]];function d_(n,t){for(let e of K0)for(let i=1;i<e.length;i++){let[s,r]=e[i-1],o=e[i][0]-s,a=e[i][1]-r,l=se(((n-s)*o+(t-r)*a)/(o*o+a*a),0,1);if((s+l*o-n)**2+(r+l*a-t)**2<81)return!0}return!1}function j0(n){f_();let t=qe(1839),e=[];for(let l=-1430;l<400;l+=9)for(let c=-1070;c<1070;c+=9){let h=c+t()*8,u=l+t()*8,f=$0(h,u),d=or[f],m=tf[f],x=t();if(d<Mn(m,1)&&d<Mn(m,-1))continue;let p=de(m),g=(h-p.p.x)*p.right.x+(u-p.p.z)*p.right.z>0?1:-1;if(d<Mn(m,g)+7||h>-490&&h<306&&u>-240&&u<72||h>260&&h<750&&u>-432&&u<145||h>-160&&h<290&&u<-541&&u>-962||h<-472&&u<-65&&u>-436&&h>-723&&t()>.08||Z0.some(([S,A,b,w])=>h>S-8&&h<S+b+8&&u>A-8&&u<A+w+8))continue;let y=m>4370&&m<5360||m>3490&&m<4230&&g<0||m>1690&&m<2190&&g>0,_=Math.sin(h*.029+u*.018)+Math.sin(u*.047)+Math.cos(h*.056-u*.008),M=d<82&&(m<850||m>5550||m>1040&&m<1630||m>2190&&m<3530||m>3540&&m<4050&&g>0);x>(y&&d<146?.9:M?.035:_>.1?.77:.065)||d_(h,u)||d<62&&[702,1165,2358,2908,3314,5839].some(S=>Math.abs(S-m)<80)||m>5050&&m<5350&&d<Mn(m,g)+22||e.push({x:h,z:u,h:10+t()*12,tint:.65+t()*.49})}let i=(ae-1)*kn,s=kt(3072,3072,(l,c)=>{l.scale(c/i,c/i),l.translate(-Oi,-zi),l.fillStyle="#849846",l.fillRect(Oi,zi,i,i);for(let u=0;u<36e3;u++)l.fillStyle=t()<.5?"#62713924":"#b5b96920",l.beginPath(),l.ellipse(Oi+t()*i,zi+t()*i,5+t()*23,5+t()*18,0,0,6.29),l.fill();l.lineJoin="round",l.lineCap="round";function h(u,f,d){l.lineWidth=f,l.strokeStyle=d,l.beginPath(),u.forEach(([m,x])=>l.lineTo(m,x)),l.stroke()}for(let u of K0)h(u,9,"#a7a28b"),h(u,6.5,"#797973");for(let[u,f,d,m]of Z0){l.fillStyle="#818182",l.fillRect(u,f,d,m);for(let x=u+5;x<u+d;x+=6)l.fillStyle="#cccac1",l.fillRect(x,f+2,.55,11),l.fillRect(x,f+m-13,.55,11)}h([...eh,eh[0]],10,"#c7baa3"),h([...eh,eh[0]],7,"#545553");for(let{x:u,z:f,h:d}of e)l.fillStyle="#19241169",l.beginPath(),l.ellipse(u+4,f+3,d*.52,d*.37,.5,0,6.29),l.fill()});s.flipY=!1;let r=new Me(i,i,ae-1,ae-1);r.rotateX(-Math.PI/2),r.translate(Oi+i/2,0,zi+i/2);for(let l=0;l<ae*ae;l++)r.attributes.position.setY(l,Qe[l]),r.attributes.uv.setY(l,(l/ae|0)/(ae-1));r.computeVertexNormals();let o=new ti({map:s});for(let l=0;l<ae-1;l+=65)for(let c=0;c<ae-1;c+=65){let h=new Re,u=[];for(let f of["position","normal","uv"])h.setAttribute(f,r.attributes[f]);for(let f=l;f<l+65;f++)for(let d=c;d<c+65;d++){let m=f*ae+d;u.push(m,m+ae,m+1,m+ae,m+ae+1,m+1)}h.setIndex(u),h.boundingSphere=new Di(new N(Oi+(c+32.5)*kn,20,zi+(l+32.5)*kn),241),Ft(n,h,o)}let a=Ft(n,new Me(16e3,16e3),new $t({color:7439180}),0,-23,0);return a.rotation.x=-Math.PI/2,a.userData.ground=!0,e}var ao=(n,t)=>[[645,810,-1],[1115,1243,-1],[2298,2416,1],[2614,2724,1],[2890,3e3,-1],[3260,3371,1],[3500,3912,-1],[5140,5260,-1],[5794,5930,-1]].some(([e,i,s])=>s===t&&n>=e&&n<i);function ar(n){return Math.asin(se(n.side/Math.max(1,n.v),-.95,.95))+(n.slip??0)}function Q0({player:n,inPit:t,spec:e,free:i},s,r){if(i){let{p:m,dir:x}=jc(n,e),p=s?0:G0(n,x,r<1?9:7.5),g=m.clone().addScaledVector(x,-p);g.y=m.y+(s?1.15:Math.min(3.16,e.height+1.85));let y=m.addScaledVector(x,12);return y.y=g.y-(s?1.15-6*x.y:2.25+Math.max(0,6-p)*1.25),{pos:g,aim:y,fov:(s?69:55)+(r<1?12:0)}}let o=de(n.s,n.x),a=r<1.17,l=!!e?.year,c;if(s){let m=o.right.clone().cross(o.dir),[x,p,g]=l?sr(e):[0,1.098,-.035];c=o.p.addScaledVector(m,p).addScaledVector(o.dir,-g).addScaledVector(o.right,x)}else{let m=(a?8.6:6.85)+(l?e.height-.76:0);c=de(n.s-m,n.x*(t?1:.95)).p,c.y+=l?e.height+1.65:2.52}let h=de(n.s+(s?13:7.8),n.x*(t?1:.91)).p;if(t)h.addScaledVector(o.right,n.side*.058+(l&&s?sr(e)[0]:0));else{let m=ar(n);s?h.copy(o.p).addScaledVector(o.dir,13*Math.cos(m)).addScaledVector(o.right,13*Math.sin(m)):h.addScaledVector(o.right,7*Math.sin(m))}let u=(de(n.s+21).p.y-de(n.s-15).p.y)/36,f=(s?-.095:l?-.193:-.143)+u*(s?.45:.32);h.y=c.y+Math.hypot(h.x-c.x,h.z-c.z)*f;let d=(s?69:51)+(a?10:0)+n.v*.052;return{pos:c,aim:h,fov:d}}function p_(n,t){let e=Vn(n);return Math.abs(t)<=ii(n)||t>0&&La(e)&&t<=os(e)?"rubber":ao(cn(n),Math.sign(t))?Math.abs(t)>=11?"gravel":"rubber":"grass"}function m_(n,t){let{player:e,spec:i,free:s}=n,r=s?e.yaw:ar(e),o=Math.sin(r),a=Math.cos(r),l=i.base/2,c=t*i.width*.41,h=c*a-l*o,u=l*a+c*o,f,d,m;if(s){let g=e.x+h,y=e.z+u;f=new N(g,$u(g,y),y),d=new N(a,0,o),m=Kc(g,y)>0||Ia.some(([_,M,S,A])=>Math.abs(g-_)<S/2&&Math.abs(y-M)<A/2)?"grass":"rubber"}else{let g=e.s-u,y=e.x+h,_=de(g,y);f=_.p,d=_.right.multiplyScalar(a).addScaledVector(_.dir,-o),m=p_(g,y)}f.y+=.026;let x=m!=="rubber",p=x?.78:e.crash?.92:e.skid;return d.multiplyScalar((i.year?.127:.195)*(x?1.22:1)),{point:f,right:d,kind:m,strength:p}}function tp(n){let e=new Re;function i(_,M){let S=new rn(new Float32Array(16384*M),M);return S.setUsage(vu),e.setAttribute(_,S),S}let s=i("position",3),r=i("color",4),o=i("uv",2),a=[];for(let _=0;_<4096*4;_+=4)a.push(_,_+1,_+2,_+2,_+1,_+3);e.setIndex(a),e.setDrawRange(0,0);let l=kt(64,128,_=>{for(let M=0;M<64;M++)for(let S=0;S<128;S++){let A=Math.min(M,63-M),b=Math.abs(M-17)<2||Math.abs(M-46)<2;_.fillStyle="rgba(255,255,255,"+Math.min(1,A/6)*(b?.36:.64+Math.random()*.36)+")",_.fillRect(M,S,1,1)}});l.wrapT=_n;let c=new je(e,new $t({map:l,vertexColors:!0,transparent:!0,depthWrite:!1,side:ze,forceSinglePass:!0}));c.frustumCulled=!1,n.add(c);let h={rubber:new oe(1118223),grass:new oe(4795927),gravel:new oe(7886905)},u=0;function f(_,M,S){let A=u*4;for(let b=0;b<4;b++){let w=b<2?_:M,v=A+b,T=h[w.kind],R=w.point.clone().addScaledVector(w.right,b%2?1:-1);s.setXYZ(v,R.x,R.y,R.z),r.setXYZW(v,T.r,T.g,T.b,w.strength),o.setXY(v,b%2,b<2?0:S)}for(let b of[s,r,o])b.addUpdateRange(A*b.itemSize,4*b.itemSize),b.needsUpdate=!0;e.setDrawRange(0,Math.max(e.drawRange.count,(u+1)*6)),u=(u+1)%4096}let d=kt(64,64,_=>{let M=_.createRadialGradient(32,32,0,32,32,32);M.addColorStop(0,"white"),M.addColorStop(1,"#ffffff00"),_.fillStyle=M,_.fillRect(0,0,64,64)}),m=Array.from({length:64},()=>{let _=new Ws(new ys({map:d,depthWrite:!1}));return n.add(_),_.visible=!1,_}),x=0;function p(_,M){let S=m[x++%m.length];S.position.copy(_.point),S.position.y+=.16,S.material.color.set(_.kind==="grass"?11898974:14599324),S.visible=!0,S.userData={age:0,drift:Math.random()*2-1,lift:.6+Math.random(),power:se(M/28,.2,1)}}let g,y=[];return(_,M)=>{if(g!==_){g=_,y=[],e.setDrawRange(0,0),u=0;for(let A of m)A.visible=!1}let{player:S}=_;if(_.inPit||!S||S.v<.5)y=[];else for(let A of[-1,1]){let b=m_(_,A),w=y[(A+1)/2],v=w?.point.distanceTo(b.point)??1/0;v<.32||(y[(A+1)/2]=b,!(v>12||!w.strength&&!b.strength)&&(f(w,b,v),b.kind!=="rubber"&&S.v>2&&p(b,S.v)))}for(let A of m)if(A.visible){let b=A.userData;b.age+=M,A.position.y+=M*b.lift,A.position.x+=M*b.drift,A.scale.setScalar(.52+b.power*(.52+3.1*b.age)),A.material.opacity=.42*b.power*Math.max(0,1-b.age)**2,A.visible=b.age<1}}}var nh=1381920,g_=3158075,lo=16775921,ep=9966901,np=15382880,ip=[15049849,10838850,15777685,8472367,13009235],sp=[3351068,1512730,12351804,2693404,7223075],rp=[3708322,14983225,5667504,12276064,5862732,9794988],x_=new ts(1,10,8),__=new _i(.225,.176,.47,12),y_=new _i(.19,.185,.135,16),v_=new _i(.116,.085,.19,12),tn=(n,t,e,i,s,r,o,a)=>{let l=Ft(n,x_,Ti(t),e,i,s);return l.scale.set(r,o,a),l};function M_(n,t,e){let i=t==="usher",s=t!=="guest",r=ip[e%ip.length],o=sp[e%sp.length],a=i?nh:s?lo:rp[(e+Math.floor(e/6))%rp.length],l=s?nh:e%2?2701133:4473680,c=!s&&e%2===0;tn(n,2167583,0,.005,0,.36,.009,.24);for(let h of[-1,1]){let u=h*.106,f=h*.045;Ut(n,l,[u,.88,0],[u,.48,f+.025],.088),Ut(n,l,[u,.49,f+.025],[u*1.2,.087,f],.076),tn(n,s?1184279:14866892,u*1.2,.061,f+.048,.082,.061,.146);let d=[h*.208,1.379,0],m=[h*.262,1.111,.048],x=c?[h*.133,1.19,.285]:t==="counter"?[h*.18,1.13,.286]:i?[h*.214,.87,.132]:[h*.269,.857,.054];Ut(n,a,d,m,.073),tn(n,a,...d,.08,.077,.086),tn(n,a,...m,.073,.074,.07),Ut(n,a,m,x,.061),i&&tn(n,lo,...x,.056,.041,.052),tn(n,r,x[0],x[1]-.048,x[2]+.016,.047,.079,.053)}if(tn(n,l,0,.89,0,.194,.14,.132),Ft(n,__,Ti(a),0,1.172,0).scale.z=.69,tn(n,a,0,1.373,0,.241,.092,.151),Ut(n,r,[0,1.4,0],[0,1.58,0],.077),s){B(n,lo,0,1.249,.134,.225,.388,.042);for(let h=0;h<4;h++)tn(n,nh,0,1.105+h*.067,.16,.009,.009,.006);for(let h of[-1,1])B(n,lo,h*.063,1.414,.132,.115,.073,.055).rotation.z=h*.39,i&&(B(n,nh,h*.145,1.216,.124,.121,.46,.054).rotation.z=-h*.21,B(n,g_,h*.092,1.257,.16,.055,.387,.02).rotation.z=-h*.4),tn(n,ep,h*.047,1.388,.18,.049,.044,.027).rotation.z=h*.21;if(tn(n,6426666,0,1.388,.199,.023,.026,.021),B(n,np,.157,1.301,.161,.083,.035,.013),i){Ft(n,y_,Ti(ep),0,1.014,.015).scale.z=.85;for(let h of[.982,1.017,1.052])B(n,7212841,0,h,.178,.249,.008,.01)}}tn(n,r,0,1.619,.011,.121,.156,.124),tn(n,o,0,1.719,-.01,.135,.099,.137),tn(n,o,0,1.647,-.067,.129,.134,.083),e%3===0&&tn(n,o,0,1.707,-.158,.088,.085,.099),e%3===1&&(tn(n,o,-.051,1.73,.071,.084,.052,.067).rotation.z=.32),e%3===2&&tn(n,o,0,1.56,-.093,.143,.192,.065);for(let h of[-1,1])tn(n,r,h*.118,1.61,0,.023,.038,.022),tn(n,2562081,h*.048,1.632,.124,.011,.014,.009),B(n,o,h*.049,1.661,.123,.042,.008,.007);if(tn(n,r,0,1.602,.133,.017,.025,.019),tn(n,8994363,0,1.563,.126,.029,.006,.005),c){Ft(n,v_,Ti(13313071),0,1.197,.294);for(let h=-2;h<=2;h++)B(n,lo,h*.037,1.197,.401-.009*h*h,.016,.174,.009);for(let h=0;h<12;h++)tn(n,h%2?np:lo,.072*Math.cos(h*2.4),1.3+.019*(h%3),.294+.063*Math.sin(h*2.4),.035,.033,.034)}}function op(n){let t=new fe;n.add(t);let e=new Map,i=0;function s(o,a,l,c,h=1){let u=new fe;M_(u,o,i++),u.position.set(a,o==="counter"?.245:.132,l),u.rotation.y=c,u.scale.setScalar(h),u.updateMatrixWorld();for(let f of u.children)e.has(f.geometry)||e.set(f.geometry,[]),e.get(f.geometry).push(f)}for(let o of[-3.68,-1.22,1.22,3.68])s("counter",o,-21.51,-o*.046,1.02);for(let o of[-1,1])s("usher",o*8.86,-20.45,-o*.44,1.05),s("usher",o*6.2,-6.1,-o*.92),s("guest",o*10.3,-7.3,-o*1.92,.97),s("guest",o*9.3,-7.6,o*1.23,1.04),s("guest",o*5.3,-18.78,-o*2.81,o<0?1.04:.95),o<0?s("guest",-4.26,-18.95,-2.34,.94):s("guest",6.31,-18.17,-1.81,1.02),s("usher",o*15,-21.93,-o*.81),s("guest",o*20,-11.66,-o*2.18),s("guest",o*18.88,-12.03,o*1.59,1.04),s("guest",o*26,-21.98,-o*.6,.97),s("usher",o*34,-11.57,-o*1.95,1.03),s("guest",o*37,-21.9,o*.85);s("guest",-49,-11.52,-2.08),s("guest",-50,-12.01,1.2,.95),s("usher",-60,-22.47,.8);let r=new On({roughness:.8});for(let[o,a]of e){let l=new xi(o,r,a.length);a.forEach((c,h)=>{l.setMatrixAt(h,c.matrixWorld),l.setColorAt(h,c.material.color)}),t.add(l)}}var ws=2300197,nf=10165042,As=15381088,co=new $t({color:16769956});function ap(n){let t=ir.map(e=>b_(n,e));return e=>t.forEach((i,s)=>i(e.doors[s]))}function b_(n,{x:t,z:e,nx:i,nz:s,panels:r}){let o=new fe;o.position.set(t,0,e),o.rotation.y=Math.atan2(i,s),n.add(o);let a=new fe,l=new fe,c=qe(42);o.add(a,l);let h=new On({color:2638928,transparent:!0,opacity:.76,roughness:.19});for(let x=0;x<r;x++){let p=(x-(r-1)/2)*1.32;B(a,h,p,1.88,0,1.29,3.5,.065);for(let g of[-1,1])B(a,15326672,p+g*.63,1.89,0,.06,3.6,.16),B(a,15326672,p,1.89+g*1.7,0,1.32,.21,.16);B(a,As,p,1.41,0,1.3,.076,.19)}Wt(a);let u=new Re;u.setAttribute("position",new ce([-.6,-.5,0,.6,-.35,0,.2,.7,0],3));let f=new xi(u,new $t({side:ze,color:13890815,transparent:!0,opacity:.78}),r*38);l.add(f);let d=Array.from({length:f.count},()=>({x:(c()-.5)*r*1.32,y:.3+c()*3.25,vx:(c()-.5)*r*1.32,vy:c()*4,vz:1+c()*8,spin:c()*18,size:.05+c()*.34})),m=new en;return({age:x,direction:p})=>{a.visible=x===null,l.visible=x!==null&&x<1.65,l.visible&&(d.forEach(({x:g,y,vx:_,vy:M,vz:S,spin:A,size:b},w)=>{m.position.set(g+x*_,y+M*x-6*x*x,p*x*S),m.rotation.set(x*A,w+x*7,x*13),m.scale.setScalar(m.position.y<.15?0:b),m.updateMatrix(),f.setMatrixAt(w,m.matrix)}),f.instanceMatrix.needsUpdate=!0,f.computeBoundingSphere())}}function S_(n){B(n,ws,0,2.72,-23.8,17,5.4,.35),B(n,nf,0,.59,-20.61,16,.93,1.2),B(n,ws,0,1.11,-20.6,16.2,.16,1.4);for(let i of[.3,.97])B(n,As,0,i,-19.99,16,.066,.06);for(let i=-7;i<=7;i++)B(n,As,i,.63,-19.98,.028,.64,.04);B(n,nf,0,4.64,-21.65,17,1.18,4);for(let i of[4.09,5.18])B(n,co,0,i,-19.62,17,.07,.07);pe(n,"C O N C E S S I O N S","#fff3d2","#97172c",0,4.62,-19.61,9.7,.91);for(let i of[-1,1]){for(let s=0;s<6;s++)qt(n,co,i*(5.35+s*.5),4.62,-19.59,.085,.085,.085);B(n,5707562,i*10.75,2.7,-23.94,4.5,5.22,.12);for(let s of[.39,3.52,4.95])B(n,As,i*10.75,s,-23.84,4.5,.09,.1);pe(n,i<0?"\u2190  THEATERS  1 \u2013 8":"THEATERS  9 \u2013 14  \u2192","#ffda87","#351e28",i*12.3,2.74,-23.78,5.65,.78)}["POPCORN","CANDY","COMBOS","DRINKS","PIZZA"].forEach((i,s)=>{let r=(s-2)*3.12,o=kt(512,288,(a,l,c)=>{a.fillStyle=["#ad2733","#0a5c68","#b64718","#186483","#a32136"][s],a.fillRect(0,0,l,c),a.fillStyle="#fff1c6",a.font="900 64px Arial",a.fillText(i,26,76),a.font="bold 34px Arial",[["Classic","Caramel","Kettle"],["Chocolate","Gummies","Licorice"],["Matinee","Double feature","Family"],["Soda","Lemonade","Iced tea"],["Cheese","Pepperoni","Deluxe"]][s].forEach((u,f)=>{a.fillText(u,28,143+f*54),a.fillText("$"+([5,3,9,3,6][s]+f)+".00",382,143+f*54)})});Ft(n,new Me(2.98,1.68),new $t({map:o}),r,3.04,-22.6)});let e=qe(8);for(let i of[-1,1]){let s=i*6.65;B(n,nf,s,2.87,-20.61,1.9,.37,1),pe(n,"POPCORN","#ffe393","#aa1725",s,2.88,-20.09,1.72,.3);for(let r of[-1,1])B(n,As,s+r*.85,2.12,-20.17,.065,1.35,.065);B(n,16760130,s,1.47,-20.55,1.62,.58,.78);for(let r=0;r<65;r++)qt(n,r%3?16768118:16773301,s+e()*1.48-.74,1.74+e()*.25,-20.8+e()*.52,.11,.11,.11);for(let r of[2,4.5])B(n,ws,r*i,1.31,-20.6,.18,.3,.22),B(n,ws,r*i,1.55,-20.6,.67,.4,.12),B(n,2716548,r*i,1.55,-20.52,.57,.3,.05)}}function lp(n,t){let e=kt(256,256,(r,o,a)=>{r.fillStyle="#361d32",r.fillRect(0,0,o,a);for(let l=0;l<4;l++)for(let c=0;c<4;c++)r.save(),r.translate(32+64*l,32+64*c),r.rotate(Math.PI/4),r.strokeStyle=(l+c)%2?"#793742":"#592b47",r.lineWidth=4,r.strokeRect(-20,-20,40,40),r.fillStyle="#c07e50",r.fillRect(-3,-3,6,6),r.restore()});e.wrapS=e.wrapT=_n;let i=new $t({map:e});function s(r,o,a,l){let c=new Me(a,l),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*a/3,h.getY(u)*l/3);Ft(n,c,i,r,.131,o).rotation.x=-Math.PI/2,B(n,ws,r,5.38,o,a,.2,l)}s(-13.25,-17,118.5,14),s(0,-7.25,26,5.5),s(0,-2,5.28,5);for(let r=-70;r<=44;r+=4)for(let o of[-12,-17,-22])B(n,co,r,5.24,o,1.65,.09,.42);for(let r of[-1,-4,-7])B(n,co,0,3.65,r,3,.05,.15);for(let r of[-1,1]){let o=r<0?-72.5:46,a=Math.abs(o)-13,l=r*(13+a/2);for(let c of[-10,-24]){let h=c===-10?-1:1;B(n,5707562,l,2.7,c+h*.04,a,5.22,.08);for(let u of[.39,3.52,4.95])B(n,As,l,u,c+h*.11,a,.09,.09);B(n,co,l,4.81,c+h*.11,a,.045,.1)}B(n,ws,o-r*.2,4.57,-17,.42,1.8,14);for(let c of[-10.2,-23.8])B(n,ws,o-r*.2,1.85,c,.42,3.7,.4);pe(n,"EXIT","#fff","#0a704c",o-r*.46,4.58,-17,3.3,1).rotation.y=-r*Math.PI/2;for(let c=0;c<(r<0?8:6);c++){let h=r*(18+Math.floor(c/2)*(r<0?15:11)),u=c%2?-1:1,f=u>0?-24:-10;B(n,ws,h,1.79,f+u*.17,3.8,3.32,.18);for(let p of[-1,1])B(n,8790585,h+p*.83,1.68,f+u*.28,1.6,3.04,.09),B(n,As,h+p*.83,1.48,f+u*.37,1.43,.095,.12),B(n,co,h+p*2.35,2.34,f+u*.21,.17,1.4,.18);let d=(r<0?1:9)+c,m=h+r*3.65;B(n,As,m,1.91,f+u*.13,1.6,2.32,.16);let x=Ft(n,new Me(1.46,2.19),new $t({map:t[d-1]}),m,1.91,f+u*.23);x.rotation.y=u>0?0:Math.PI,pe(n,"THEATER  "+d,"#ffe3a4","#251621",h,4.15,f+u*.24,4.3,.96).rotation.y=u>0?0:Math.PI}}S_(n),op(n)}var T_=[["American History X","#ddd9ce","#fff"],["Fight Club","#250d24","#ffd7ec"],["The Matrix","#010e12","#aeffcd"],["Office Space","#fffaf0","#262222"],["A Night at the Roxbury","#180933","#64f9ff"],["Gladiator","#e8b361","#ffe8b0"],["There's Something About Mary","#fff6eb","#ab1536"],["Blade","#110e18","#ddd"],["Rush Hour","#f5251e","#ffe051"],["American Pie","#fff1cc","#492629"],["Eyes Wide Shut","#220d40","#ffda93"],["Mission: Impossible 2","#211619","#ffdeaf"],["American Psycho","#e6e5de","#1b2532"],["Snatch","#ffd321","#181716"]];function cp(n){let[t,e,i]=T_[n],s=qe(272+n),r=kt(400,600,o=>{o.scale(4/3,4/3);let a=(f,d,m,x,p,g=0)=>{o.fillStyle=f,o.beginPath(),o.roundRect(d,m,x,p,g),o.fill()},l=(f,d)=>{o.fillStyle=f,o.fill(new Path2D(d))},c=(f,d,m,x)=>{o.fillStyle=f,o.beginPath(),o.arc(d,m,x,0,Math.PI*2),o.fill()};function h(f,d,m,x=i,p="Arial",g=268){o.fillStyle=x,o.font="900 "+m+"px "+p,o.textAlign="center",o.fillText(f,150,d,g)}function u(f,d,m=195){o.save(),o.translate(150,m),o.rotate(f),o.translate(-150,-m),d(),o.restore()}switch(a(e,0,0,300,450),t){case"American History X":for(let f=0;f<12;f++)a("#66635e",0,20+f*24,300,1);l("#191919","M0 0H90L150 97 217 0H300L199 151 300 284H202L146 207 91 284H0L99 144Z"),a("#181818",0,284,300,166),h("AMERICAN",339,48),h("HISTORY",391,54,"#ece9df","Arial",196),u(-.12,()=>h("X",265,230,"#b4181d"));break;case"Fight Club":for(let f=0;f<120;f++){let d=s()*300,m=s()*450,x=s()*17;c("#ff8abe38",d,m,x),c(e,d+1,m+1,x*.87)}u(-.28,()=>{a("#9b245e",21,112,258,186,37),a("#fd61ad",21,94,258,182,37),a("#ff96cc",32,104,236,160,28),a("#ee509e",36,110,228,150,25),h("FIGHT",181,75,"#ffe1ee","Arial",202),h("CLUB",244,75,"#ffe1ee","Arial",202)});break;case"The Matrix":o.font="bold 14px monospace";for(let f=0;f<300;f+=13){let d=s()*260+36;for(let m=d;m>0;m-=14)o.fillStyle=m===d?"white":"rgba(35,253,134,"+s()+")",o.fillText(s()>.5?"1":"0",f,m)}h("T H E",313,24),h("MATRIX",384,74,i,"Georgia");break;case"Office Space":a("#222838",102,85,96,172,42);for(let f=0;f<43;f++){let d=81+s()*99,m=68+s()*190;u(s()*.4-.2,()=>{a("#241b1c33",d+2,m+4,43,43),a(f%2?"#ffdc27":"#ffed65",d,m,43,43),a("#a7752566",d+6,m+11,27,1)})}h("office",351,69,"#cb241c"),h("space",397,67);break;case"A Night at the Roxbury":for(let f=0;f<24;f++)u(f*Math.PI/12,()=>a("#c028912e",149,-90,13,285));c("#ff40b1",150,163,102);for(let f=-9;f<=9;f++)for(let d=-9;d<=9;d++)f*f+d*d<80&&a(["#70f5ff","#fbf7ff","#525dcf","#d42bad"][Math.floor(s()*4)],144+f*11,157+d*11,10,10);h("A NIGHT AT THE",319,29),h("ROXBURY",383,69,"#ff5cca");break;case"Gladiator":c("#fff0be",151,135,89),l("#995726","M0 160L300 82V450H0Z");for(let f=0;f<8;f++){let d=145-10*f;a("#492c1d",f*40,d+60,29,180,15),a("#492c1d",f*40,d+10,29,44,14)}l("#221d1a","M0 273L300 222V450H0Z"),h("GLADIATOR",359,48,i,"Georgia");break;case"There's Something About Mary":for(let f=0;f<12;f++)u(f*Math.PI/6,()=>a("#ffc527",132,29,36,108,18),160);c("#e94157",150,160,51),o.save(),o.translate(0,-35),l("#fff","M150 228C74 171 139 151 150 181C161 151 226 171 150 228"),o.restore(),h("there\u2019s something",304,29),h("about",333,30),h("Mary",399,83,"#eb324a","Georgia");break;case"Blade":c("#b21426",150,158,111);for(let f=0;f<4;f++)l(f%2?"#181520":"#fff3ec","M"+(f*60+80)+" 0l32 0 -127 316Z");h("B L A D E",377,65);break;case"Rush Hour":for(let f=0;f<17;f++)u(-.55,()=>a("#ffad28",-100,20+f*19,s()*420,5));o.save(),o.translate(0,-27),c("#191418",150,157,111),c("#ffdd42",150,157,99),l("#15151a","M141 73H159V151L223 180 216 196 141 165Z"),o.restore(),u(-.1,()=>{h("RUSH",324,78,"#15151a"),h("HOUR",392,83,"white")});break;case"American Pie":c("#774335",150,161,119),c("#eb9b37",150,155,117),c("#af3b22",150,155,99);for(let f of[-.72,.72])u(f,()=>{for(let d=-3;d<=3;d++){let m=Math.sqrt(1e4-(d*29)**2);a("#ffca6a",143+d*29,155-m,14,m*2,6)}},155);h("AMERICAN",331,46,"#234e89"),h("PIE",398,83,"#c62428");break;case"Eyes Wide Shut":for(let f=0;f<9;f++)c("#4f1d64",f*39,0,83);l("#e4ad54","M15 111Q105 98 150 150Q195 98 285 111Q274 223 186 204L150 244 114 204Q26 223 15 111");for(let f of[-1,1])u(f*.23,()=>a(e,150+f*69-38,151,76,33,17));h("EYES",294,51,i,"Georgia"),h("WIDE",345,51,i,"Georgia"),h("SHUT",395,51,i,"Georgia");break;case"Mission: Impossible 2":for(let f=0;f<165;f++)u(-.48,()=>a(f%2?"#ff4113":"#ff9d13",s()*330,s()*299,s()*164,s()*6));h("2",269,280,"#ff5411"),h("MISSION:",340,51),h("IMPOSSIBLE",387,47,"white");break;case"American Psycho":l("#202635","M0 36L150 283 300 36V450H0Z"),l("#ab1627","M117 54H183L162 94 182 239 150 286 118 239 138 94Z");for(let f=0;f<51;f++)c("#b01a29",s()*150,s()*172,s()**3*10);h("AMERICAN",333,47,"white","Georgia"),h("PSYCHO",384,55,"#ff393c","Georgia");break;case"Snatch":u(-.17,()=>{l(i,"M25 133L75 76H225L275 133 150 278Z"),l(e,"M53 126L78 95 103 126ZM119 126L150 94 181 126ZM197 126L222 95 247 126ZM54 142H101L131 233ZM117 142H183L150 249ZM199 142H246L169 233Z")}),h("snatch.",374,92)}for(let f=0;f<9500;f++)a(f%2?"#ffffff1a":"#00000015",s()*300,s()*450,1,1);for(let f=0;f<3;f++)for(let d=49;d<250;d+=4)a(i,d,417+f*5,s()*3,3)});return r.name=t,r}var ho=1.55,ih=1.67,sh=[];for(let n of[0,2,4,5,7,10,11,13]){let t=Si[n],e=-Math.sign(de(t.s).k);for(let i=1;i<=(n===5?3:5);i++){let s=t.s-42-i*30.48;sh.push({number:i,s,x:e*(ii(s)+.75+ho/2)})}}function hp({player:n,spec:t,time:e,brokenMarkers:i}){if(!n.v||Math.abs(n.x)<2)return;let s=cn(n.s),r=ho/2,o=t.length/2,a=t.width/2;for(let l of sh){let c=l.s-s,h=l.x-n.x;if(Math.abs(c)>o+a||Math.abs(h)>r+o+a||i.has(l))continue;let u=ar(n),f=Math.cos(u),d=Math.sin(u);Math.abs(c)>o*Math.abs(f)+a*Math.abs(d)||Math.abs(h*f-c*d)>a+r*Math.abs(f)||Math.abs(c*f+h*d)>o+r*Math.abs(d)||i.set(l,{time:e,speed:n.v,side:n.side})}}function w_(){let n=new Me(ho,ih,3,4),{position:t,uv:e}=n.attributes,i=qe(836);for(let o=0;o<t.count;o++)o%4!==0&&o%4!==3&&t.setX(o,t.getX(o)+(i()-.5)*.29),o>=4&&o<16&&t.setY(o,t.getY(o)+(i()-.5)*.28),e.setXY(o,.5+t.getX(o)/ho,.5+t.getY(o)/ih);let s=[];for(let o=0;o<n.index.count;o+=3){let a=[],l=[];for(let u=0;u<3;u++){let f=n.index.getX(o+u);a.push(new N().fromBufferAttribute(t,f)),l.push(e.getX(f),e.getY(f))}let c=a[0].clone().add(a[1]).add(a[2]).divideScalar(3),h=new Re().setFromPoints(a.map(u=>u.sub(c)));h.setAttribute("uv",new ce(l,2)),s.push({geo:h,center:c.setY(c.y+1.46)})}let r=new yn(.12,.25,.12);for(let o=0;o<3;o++)s.push({geo:r,center:new N(0,.125+.25*o,-.1),post:!0});return s}function up(n){let t=w_(),e=new Map,i=new N,s=sh.map((r,o)=>{let a=n(r.s),{x:l,number:c}=r,h=B(a,7435897,l,.375,-.1,.12,.75,.12),u=e.get(c)?.clone();u?a.add(u):(u=pe(a,String(c),"#111318","#fffdf1",l,1.46,0,ho,ih),u.material.side=ze,e.set(c,u)),u.position.x=l;let f;return(d,m)=>{let x=d.brokenMarkers?.get(r);u.visible=h.visible=!x;let p=x?d.time-x.time:1/0;if(p>1.8){f&&(f.visible=!1);return}if(!f){f=new fe,a.add(f),f.position.x=l;let _=qe(o+784);for(let M of t){let S=new je(M.geo,M.post?h.material:u.material);S.userData={part:M,dx:M.center.x*6+_()*9-4.5,up:2+_()*6,forward:.48+_()*.65,spin:new N(_()-.5,_()-.5,_()-.5).multiplyScalar(31)},f.add(S)}}f.visible=!0,f.worldToLocal(i.copy(m.position));let g=(1-Math.exp(-2*p))/2,y=Math.min(1,(1.8-p)*3);for(let _ of f.children){let{part:M,dx:S,up:A,forward:b,spin:w}=_.userData,v=M.center,T=A*Math.min(1,.45+x.speed/50),R=Math.sqrt(T*T+19.62*v.y),L=p-(T+R)/9.81,D=L<0?v.y+T*p-4.905*p*p:L*(R*.34-4.905*L);_.position.set((S+x.side*.6)*g+v.x,Math.max(.05,D),v.z-(3+x.speed*b)*g),_.rotation.set(w.x*p,w.y*p,w.z*p),_.scale.setScalar(y*Su.smoothstep(_.position.distanceTo(i),.7,2.8))}}});return(r,o)=>{for(let a of s)a(r,o)}}var Hn=-106,sf=16.35,rf=4.2,A_=22.352;function fp(n,t){let e=n.player;if(n.inPit||e.crash>0||t<-629||t>-480)return;let i=t>=-540&&e.x>er(e.s)&&e.steer>.35;!n.pitRequested&&!i||(n.inPit=!0,n.pitRequested=!1,n.entryX=e.x,n.entryAt=t,n.pitShift=0,n.serviced=!1,n.service=0)}function dp(n,t,e){let i=n.player,s=i.v;t<348&&(i.v=Math.min(i.v,Math.sqrt(A_**2+Math.max(0,-398-t)*46)));let r=Hn-t;n.serviced||(i.v=Math.min(i.v,Math.sqrt(20*Math.max(0,r))),r<=i.v*e+.001&&(i.s+=r,i.v=0,n.service+=e,n.service>=rf&&(n.serviced=!0,n.service=0,i.wear=0,i.damage=0,n.stops++))),i.braking=i.braking||s>i.v||n.service>0;let o=Ie((t-n.entryAt)/(-420-n.entryAt)),a=Ie((t-Hn+43)/39)*Ie((Hn+42-t)/38);n.pitShift=se(n.pitShift+i.steer*e*Math.min(4,i.v*.24),-3.4,2.6);let l=J0(t)+n.pitShift*Ie((t+399)/46)*Ie((355-t)/46),c=i.x;i.x=ni(n.entryX,ni(l,sf,a),o),i.side=(i.x-c)/e,i.steer*=1-a,t>=533&&(n.inPit=!1)}var E_=[[521,-34,86,13,6],[558,-370,32,23,8],[524,-331,20,12,5,3234627],[22,-81,34,21,7],[-45,-74,21,14,4,9258289],[-218,-165,32,49,7],[-278,-48,37,14,5],[367,-415,27,16,6,4812359],[722,-181,27,14,5],[714,-272,28,19,6],...Array.from({length:8},(n,t)=>[-99-t*11,48,8,11,4,8869698])];function pp(n,t){let e=qe(12321),i=6383218,s=12105390,r=2703442,o=15790061,a=2303530,l=[16119016,3164795,13055521,15963928,3749697,4355444,15263713],c=()=>l[Math.floor(e()*l.length)],h=new Map,u=new en;function f(b,w,v,T,R,L,D,U=0){let V=Math.floor(b/190)+":"+Math.floor(v/190);h.has(V)||h.set(V,[]),u.position.set(b,w,v),u.rotation.y=U,u.scale.set(T,R,L),u.updateMatrix(),h.get(V).push([u.matrix.clone(),D])}function d(b,w,v,T,R,L,D){let{p:U,right:V}=de(b,w);f(U.x,U.y+v,U.z,T,R,L,D,Math.atan2(-V.z,V.x))}function m(b,w,v,T,R=27,L=!1){let D=t(b);for(let U of[-1,1]){let V=U*R*.5;B(D,s,V,3,0,2.2,7,8),B(D,s,V+U*3.6,2.68,0,6,7,7.4),B(D,6717753,V+U*8,2.4,0,11,6,10).rotation.z=-U*.4}B(D,i,0,6.66,0,R+7,2.55,8),B(D,o,0,8,0,R+7,.18,8.4);for(let U of[-1,1]){pe(D,w,T,v,0,6.67,U*4.03,R+6.98,2.58).rotation.y=U===1?0:Math.PI,B(D,i,0,8.9,3.6*U,R+7,.11,.1);for(let V=-R/2;V<R/2;V+=3)B(D,i,V,8.5,3.6*U,.1,.9,.1)}if(L){B(D,16300580,-1,10.74,0,16,3.52,2.65),pe(D,"SARGENTO","#fff0a8","#291710",-1,10.7,1.36,10,2.5),B(D,15381287,8.6,10,0,3.12,3,2.65),B(D,r,9.14,10.64,0,2.11,1.16,2.72);for(let U of[-7.9,-6.6,5.6,6.8,9.52])Ut(D,a,[U,8.68,-1.3],[U,8.68,1.3],.65)}Wt(D)}m(1530,"WE\u2019RE REAL CHEESE PEOPLE","#251c13","#ffda52",30,!0),m(2594,"C O R V E T T E","#19202a","#ffffff",26),m(3432,"ROAD  AMERICA    /    CAROUSEL","#1d4634","#ffffff",27),m(4145,"M I S S I O N","#af2220","#fff3dc",30);let x=t(we-292);for(let b of[-12,hn+.22,24])B(x,s,b,3,0,b===hn+.22?.42:1.8,7,6);B(x,i,6,6.82,0,39,2.47,6),B(x,o,6,8.12,0,40,.17,6.1);for(let b of[-1,1])pe(x,"ROAD AMERICA","#191b20","#ffffff",-2.3,6.82,3.02*b,20,2.48).rotation.y=b===1?0:Math.PI,pe(x,"RA   /   ELKHART LAKE","#fff","#151619",16,6.82,3.02*b,16.5,2.48).rotation.y=b===1?0:Math.PI;Wt(x);let p=t(-28);B(p,s,-23,5,0,13,11,59);for(let b=0;b<3;b++){B(p,r,-22,4.5+3.7*b,0,15,2.7,61),B(p,14802648,-22,6+3.7*b,0,16,.73,62);for(let w=-29;w<31;w+=4)B(p,i,-14.44,4.5+3.7*b,w,.25,2.7,.16)}B(p,11777459,-22,14,0,17,.53,63),pe(p,"ROAD AMERICA","#fafafa","#26262b",-22,9.2,31.14,14,2.4),Wt(p);let g=t(0);for(let b of[-1.5,1.5])B(g,a,-13,4,b,.56,8,.52),Ut(g,i,[-13,2.3,b],[-6.5,6.25,b],.2);B(g,o,-9.4,6.6,0,10,1.53,4),pe(g,"ROAD AMERICA","#222","#eee",-9.4,6.6,2.02,10,1.53),B(g,i,-9.4,8.26,0,10,.08,4.1);for(let b=0;b<=6;b++)B(g,i,-14+b*1.54,7.8,1.99,.082,1,.092);Wt(g);for(let b=-202;b<=265;b+=12){let w=b===Hn?16740352:c();if(b!==Hn)for(let v=0;v<3;v++){let T=b-2+v*1.8,R=19.35+e()*.3;for(let L of[-1,1])d(T+L*.13,R,.43,.21,.78,.18,w),d(T+L*.13,R-.062,.09,.33,.18,.205,a),d(T+L*.31,R-.04,1.2,.19,.48,.14,w),d(T+L*.31,R-.16,.99,.26,.16,.14,a);d(T,R,1.13,.33,.69,.49,w),d(T,R,1.31,.346,.066,.505,o),d(T,R,1.656,.31,.35,.307,a),d(T,R-.155,1.666,.037,.108,.28,r)}if(b===Hn){let v=t(b),T=pe(v,"81   /   PIASTRI","#151515","#ff7800",19.14,3.02,0,7.6,.53);T.rotation.y=-Math.PI/2,n.userData.pitBoard=T.material.map;for(let R of[-1,1])B(v,16741888,16,.032,R*3.17,5.7,.025,.14)}d(b,19.42,.015,2.18,.015,8.47,4737358),d(b,23,1.38,4.2,2.82,9.7,a),d(b,22,2.98,5.6,.32,10.46,w),d(b,22.4,1.86,3.55,1.32,8.86,r),d(b,20.51,2.59,.08,.34,9.1,w),d(b+4,20.5,2.16,.1,4.42,.1,i),d(b+4,19.84,4.22,1.58,.61,.18,w);for(let v of[-1,1]){let T=t(b+4*v);for(let R=0;R<3;R++)Ut(T,a,[18.71,R*.295,0],[18.71,R*.295+.28,0],.37),Ut(T,i,[18.71,R*.295+.28,0],[18.71,R*.295+.29,0],.208);Wt(T)}}for(let b of[-397,346]){let w=t(b);B(w,16222481,hn+.22,.59,0,.74,1.18,2.5),B(w,i,20.8,1.9,0,.22,3.8,.22),pe(w,b<0?"PIT IN    50":"PIT OUT","#fff","#00653b",20.8,3.24,.2,4.4,1.38),Wt(w)}let y=t(-541);B(y,i,10.7,1,0,.16,2,.16),pe(y,"PIT  \u2197","#fff","#167040",10.7,1.97,.15,3.75,1.42),Wt(y);for(let b=-175;b<220;b+=24)d(b,28,5.38,.16,11,.16,i),d(b,28,11,.94,.51,1.05,o);function _(b,w,v,T,R,L=i){let D=Gn(b,w);f(b,D+R/2-1,w,v,R+2,T,s),f(b,D+R-.99,w,v+.12,1.2,T+.16,r),f(b,D+R,w,v+1,.58,T+1,L);for(let U=0;U<v-5;U+=9)f(b-v/2+U+4,D+1.47,w+T*.5,5.8,3.2,.22,i)}for(let b of E_)_(...b);function M(b,w,v){let T=Gn(b,w);for(let R of[-2.4,2.4])for(let L of[-2.4,2.4])f(b+R,T+1.02,w+L,.09,3.35,.09,i);for(let R=0;R<5;R++)f(b,T+2.65+R*.23,w,5.45-R,.24,5.45-R,v);f(b,T+.46,w,1.6,.18,3,i)}for(let[b,w,v,T]of[[70,-1,34,8],[660,1,44,7],[1150,-1,65,6],[2354,1,83,3],[2440,1,49,7],[3320,1,61,6],[5770,-1,64,7]])for(let R=0;R<T;R++){let L=de(b+10*R,w*(v+e()*3)).p;M(L.x,L.z,e()>.42?o:c())}for(let[b,w,v]of[[2405,-1,7],[2410,1,31],[604,1,7],[220,-1,17]])for(let T=0;T<160;T++){let R=b+e()*95,{p:L}=de(R,w*(Mn(R,w)+v+e()*15)),D=Gn(L.x,L.z),U=c();for(let V of[-1,1])f(L.x+.123*V,D+.355,L.z,.17,.71,.24,4278617);f(L.x,D+1.054,L.z,.526,.742,.331,U),f(L.x,D+1.55,L.z,.265,.29,.27,12883829),f(L.x,D+1.708,L.z,.29,.094,.32,U)}for(let[b,w,v]of[[-290,-34,78],[-176,-118,58],[-236,-167,26],[166,-71,19],[479,-73,20],[-291,72,44],[154,78,37]])for(let T=0;T<v;T++){if(e()<.33)continue;let R=b+3.57*T,L=w+e(),D=Gn(R,L),U=c();f(R,D+.5,L,1.94,1.04,4.62,U),f(R,D+1.21,L,1.81,.53,2.64,r),f(R,D+1.52,L,1.8,.1,2.45,U)}function S(b,w,v=o){let T=Gn(b,w);f(b,T+1.32,w,3.25,3,9,v),f(b,T+1.94,w,3.33,.86,8.79,r),f(b,T+2.98,w,2,.45,2.2,12172472),f(b+2.86,T+2.35,w,2.9,.18,6.35,c())}for(let b=-288;b<186;b+=10)for(let w of[-110,-87,-54])b>-66&&b<49||b<-249&&w===-54||e()<.22||S(b,w,e()<.6?o:c());for(let[b,w,v,T]of[[100,-1,40,13],[610,1,62,10],[1220,-1,56,9],[1420,-1,36,12],[1860,-1,31,13],[2970,1,63,8],[3330,1,78,7],[5870,-1,75,5]])for(let R=0;R<T;R++){let L=de(b+R*13,w*v).p;S(L.x,L.z)}function A(b,w,v,T,R=8,L=!1){for(let D=0;D<v;D++){let U=b+(D-(v-1)/2)*23,V=Mn(U,w)+R,O=de(U,w*V),F=Math.atan2(-O.right.z,O.right.x),k=Gn(O.p.x,O.p.z);for(let Y=0;Y<T;Y++){let it=O.p.clone().addScaledVector(O.right,w*Y*.91),ot=Math.max(k+Y*.54,Gn(it.x,it.z)+Y*.25)+.55;f(it.x,ot-.12,it.z,.94,.27,21.4,L?12036504:12830406,F);for(let ut=-10;ut<=10;ut+=2.5)f(it.x+ut*O.dir.x,ot/2+k/2-1,it.z+ut*O.dir.z,.2,ot-k+2,.16,i,F);for(let ut=-10;ut<10;ut+=.65)if(e()<.73){let At=it.x+O.dir.x*ut,Bt=it.z+O.dir.z*ut;f(At,ot+.34,Bt,.38,.69,.43,c(),F),f(At,ot+.794,Bt,.24,.24,.23,e()<.6?12552553:8805446,F)}}}}A(103,-1,5,7,5),A(229,-1,4,6,6),A(641,-1,2,8,9),A(726,1,2,5,7),A(1112,-1,2,6),A(2279,1,3,10,6),A(2360,1,3,11,9),A(2490,1,4,6,14,!0),A(2884,-1,2,6,7),A(3520,1,2,5,5),A(5127,1,2,7,7,!0),A(5250,1,2,7,6,!0);for(let[b,w]of[[675,-1],[1170,-1],[2352,1],[2488,1],[2930,1],[5184,-1]]){let v=de(b,w*(Mn(b,w)+15)).p,T=new fe;T.position.set(v.x,Gn(v.x,v.z),v.z),n.add(T);let R=de(b-62).p;T.rotation.y=Math.atan2(R.x-v.x,R.z-v.z),B(T,i,0,3,0,.73,14,.73),B(T,a,0,9.9,0,10,6,.5),pe(T,"RA","#fff","#263846",0,9.9,.26,9.5,5.52),Wt(T)}for(let b of h.values()){let w=new xi(new yn,new ti,b.length);b.forEach(([v,T],R)=>{w.setMatrixAt(R,v),w.setColorAt(R,new oe(T))}),n.add(w)}}function R_(){let n=qe(712);function t(i){let s=kt(512,512,(r,o,a)=>{let l=r.createImageData(o,a);for(let c=0;c<o*a;c++){let h=c%o/o,u=(c/o|0)/a,f=n()*17+n()*17-17;i?f+=(h<.5?8:0)+Math.sin(u*80+h*40)*3:f+=10*Math.abs(2*h-1)+Math.sin(h*84)*1.5-14*(Math.exp(-((h-.36)**2)/.002)+Math.exp(-((h-.64)**2)/.002));let d=i?[127,148,67]:[98,98,101];l.data.set([...d.map(m=>m+f),255],c*4)}if(r.putImageData(l,0,0),!i)for(let c=0;c<2200;c++)r.fillStyle="rgba(10,11,13,"+n()*.12+")",r.fillRect(n()*512,n()*512,n()*2,n()*45)});return s.wrapT=s.wrapS=_n,new ti({map:s,side:ze})}let e=kt(128,128,(i,s,r)=>{i.strokeStyle="#46474b",i.lineWidth=1.2,i.beginPath();for(let o=-128;o<=256;o+=16)i.moveTo(o,0),i.lineTo(o+128,128),i.moveTo(o,0),i.lineTo(o-128,128);i.stroke(),i.fillStyle="#646569",i.fillRect(0,0,4,r),i.fillRect(0,0,s,3)});return e.wrapT=e.wrapS=_n,{grass:t(!0),road:t(!1),fence:new $t({map:e,side:ze,transparent:!0,opacity:.69,depthWrite:!1})}}function C_(n){let t=qe(n);return kt(384,512,(e,i,s)=>{let r=["#20352a","#26452b","#325830","#416635","#547837","#708f3e","#819e45","#a7b951"];function o(l,c,h,u){e.fillStyle=u,e.beginPath(),e.arc(l,c,h,0,Math.PI*2),e.fill()}e.fillStyle="#473b2b",e.fillRect(184,180,16,332);let a=[];for(let l=0;l<250;l++){let c=t()*6.28,h=Math.sqrt(t()),u=192+Math.sin(c)*h*134,f=202+Math.cos(c)*h*148;a.push({x:u,y:f}),e.strokeStyle="#332e24",e.lineWidth=4,e.beginPath(),e.moveTo(192,240+t()*155),e.lineTo(u,f),e.stroke()}a.sort((l,c)=>c.y-l.y);for(let{x:l,y:c}of a){let h=(1-c/400)*3+l/170+t()*2;for(let u=0;u<105;u++){let f=t()*6.28,d=t()*39,m=Math.sin(f)*d,x=r[se(Math.floor(h-m/17+t()*2-2.5),0,7)];o(l+Math.cos(f)*d,c+m,1.3+t()*5,x)}}})}function of(n,t,e=Gn){let i=[[],[],[]];for(let{x:s,z:r,h:o,tint:a}of t){let l=new N(s,e(s,r)+o*.5-.55,r);i[Math.floor(o*13)%3].push({p:l,h:o,tint:a})}i.forEach((s,r)=>{let o=new $t({map:C_(409+r),alphaTest:.38,side:ze});o.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <project_vertex>",`
       vec3 center = instanceMatrix[3].xyz;
       vec3 side = vec3(viewMatrix[0].x, 0., viewMatrix[2].x);
       vec3 pos = center + side * position.x * instanceMatrix[0].x +
         mix(vec3(0.,1.,0.), vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y),
           smoothstep(.26,.86,viewMatrix[1].z)) * position.y * instanceMatrix[1].y;
       vec4 mvPosition = viewMatrix * vec4(pos,1.);
       gl_Position = projectionMatrix * mvPosition;
     `)};let a=new xi(new Me,o,s.length);s.forEach(({p:l,h:c,tint:h},u)=>{a.setMatrixAt(u,new Le().makeScale(c*.79,c,1).setPosition(l)),a.setColorAt(u,new oe(h,h,h))}),n.add(a)})}function I_(n){let{road:t,grass:e,fence:i}=R_(),s=p=>new ti({color:p,side:ze}),r=s(16775403),o=s(14166814),a=s(16761895),l=s(12303034),c=s(7501688),h=s(12821115),u=3240,f=we/u,d=[we-292,1530,2594,3432,4145],m=kt(512,512,(p,g,y)=>{let _=qe(662);p.fillStyle="white",p.fillRect(0,0,g,y);for(let M=0;M<80;M++){let S=_()*512,A=_()*512;for(let b=0;b<180;b++){let w=_()*6.28,v=_()*44,T=S+Math.cos(w)*v,R=A+Math.sin(w)*v;p.fillStyle="rgba(70,85,116,.26)",p.beginPath(),p.arc(T,R,2+_()*6,0,6.29),p.fill()}}});m.wrapS=m.wrapT=_n;for(let p of[t,e,r,o,a,l,c,h])p.vertexColors=!0,p.onBeforeCompile=g=>{g.uniforms.dapple={value:m},g.vertexShader=`varying vec2 groundPos;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPos=position.xz;`),g.fragmentShader=`varying vec2 groundPos; uniform sampler2D dapple;
`+g.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 d = texture2D(dapple,groundPos*.014).rgb;
      float scale = smoothstep(.2,.8,sin(groundPos.x*.032)+cos(groundPos.y*.071));
      diffuseColor.rgb *= mix(vec3(1.),d,scale*.42);`)};let x=p=>d.some(g=>Math.abs(p-g-3)<3.8)?.52:1;for(let p=0;p<u;p+=81){let g=new Map;for(let y=p;y<p+81;y++){let w=function(F,k,Y,it,ot,ut=12,At=1,Bt=k,Yt=it){g.has(F)||g.set(F,{p:[],tex:[],idx:[],rgb:[]});let{p:nt,tex:rt,idx:Et,rgb:jt}=g.get(F),Rt=nt.length/3;for(let[Qt,ke,P]of[[M,k,Y],[M,it,ot],[S,Bt,Y],[S,Yt,ot]]){let q=(Qt===M?A:b)*(F===l&&y%3===0?.91:1);jt.push(q,q,q);let et=Qt.p.x+Qt.right.x*ke,W=Qt.p.z+Qt.right.z*ke;nt.push(et,Qt.p.y+P,W)}rt.push(0,_/ut,At,_/ut,0,(_+f)/ut,At,(_+f)/ut),Et.push(Rt,Rt+1,Rt+2,Rt+1,Rt+3,Rt+2)},_=y*f,M=de(_),S=de((y+1)*f),A=x(_),b=x(_+f),v=Vn(_),T=La(v),R=ef(v),L=y%4<2?o:a,D=ii(_),U=ii(_+f),V=er(_),O=er(_+f);if(w(t,-D,0,D,0,12,1,-U,U),T){let F=os(v),k=os(v+f);if(w(t,D-.02,.002,F,.002,12,1,U-.02,k),w(r,F-.26,.025,F-.08,.025,12,1,k-.26,k-.08),v>-451&&v<-397){let Y=hn-.6+Math.min(3.5,(v+451)*.06);w(e,D,.018,Y,.018,12,1,U,Y+f*.06)}if(R&&(w(l,hn,0,hn,1.05),w(l,hn+.44,0,hn+.44,1.05),w(r,hn,1.05,hn+.44,1.05),w(r,9,.027,9.14,.027),w(r,16,.025,16.16,.025),v>-210&&v<275&&y%6===0)){let Y=g.get(r);w(r,16,.024,20.45,.024);for(let it=Y.p.length-6;it<Y.p.length;it++)Y.p[it]=Y.p[it-6]+(Y.p[it]-Y.p[it-6])*.073}}for(let F of[-1,1]){let k=F*M.k>.004||de(_-64).k*F<-.007&&Math.abs(M.k)<.006;w(F>0&&T&&!R?a:r,(V-.09)*F,.022,(V+.09)*F,.022,12,1,(O-.09)*F,(O+.09)*F),k&&!(T&&F>0)&&w(L,F*D,.044,F*(D+.92),.09,12,1,F*U,F*(U+.92));let Y=T&&F>0,it=Mn(_,F),ot=Mn(_+f,F),ut=F*(Y?os(v):D-.01),At=F*(Y?os(v+f):U-.01),Bt=F*(Y?Math.max(it,os(v)+.26):it),Yt=F*(Y?Math.max(ot,os(v+f)+.26):ot),nt=!Y&&ao(_,F);nt?(w(t,ut,-.009,F*11,-.01,12,1,At,F*11),w(h,F*11,-.01,Bt,0,12,1,F*11,Yt)):w(e,ut,-.01,Bt,0,14,Math.abs(Bt-ut)/12,At,Yt),w(e,Bt,0,Bt,-1.45,12,1,Yt,Yt),!(Y&&!R)&&(w(l,Bt,-1.06,Bt,1,12,1,Yt,Yt),w(r,Bt,1,Bt+F*.33,1,12,1,Yt,Yt+F*.33),w(l,Bt+F*.33,-.56,Bt+F*.33,1,12,1,Yt+F*.33,Yt+F*.33),w(c,Bt-F*.02,0,Bt-F*.02,.16,12,1,Yt-F*.02,Yt-F*.02),!Y&&(_>1730&&_<2390||_>3080&&_<3320&&F>0||_>5190&&_<5580||_<330&&F<0||nt)&&w(i,Bt,1,Bt,3.7,2.7,1,Yt,Yt))}}for(let[y,{p:_,tex:M,idx:S,rgb:A}]of g){let b=new Re;b.setAttribute("position",new ce(_,3)),b.setAttribute("color",new ce(A,3)),b.setAttribute("uv",new ce(M,2)),b.setIndex(S),b.computeVertexNormals(),Ft(n,b,y)}}}function af(n){n.background=new oe(14280428),n.fog=new $o(14280169,.0026),n.add(new xa(16775935,11971993,1.85));let t=new ya(16772306,2.09);return t.position.set(-100,120,-60),n.add(t),Ft(n,new ts(5500,48,24),new Fn({side:fn,depthWrite:!1,vertexShader:"varying vec3 d;void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d;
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
   }`}))}function mp(n){let t=af(n);of(n,j0(n)),I_(n);function e(r){let o=new fe;return rr(o,de(r)),n.add(o),o}pp(n,e),n.userData.updateMarkers=up(e);for(let r=0;r<14;r++){let o=Si[r],a=e(o.s-12);B(a,7040613,-Math.sign(de(o.s).k)*9.6,.62,-.1,.1,1.3,.1),pe(a,"T"+o.n,"white","#006345",-Math.sign(de(o.s).k)*9.6,1.42,0,2.12,1.16)}let i=e(0),s=er(0)/12;for(let r=0;r<3;r++)for(let o=0;o<24;o++)B(i,(r+o)%2?16777215:1579290,(o-11.5)*s,.019,s*r,s,.019,s);for(let r=1;r<=18;r++){let o=r%2?-nr:nr,a=e(-r*8);B(a,16777215,o,.023,-2.9,3,.02,.14);for(let l of[-1,1])B(a,16777215,o+1.44*l,.023,-2.24,.12,.02,1.23);Wt(a)}return Wt(i),t}var Da=new N;function si(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Da.copy(t),Da[i]=0,Da.normalize();let c=.5*o/(o+a),h=1-Da.angleTo(n)/l;return Math.sign(Da[e])===1?h*c:a/(o+a)+c+c*(1-h)}var uo=class n extends yn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new N,p=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),d[y+0]=si(x,c,"z","y",r,i),d[y+1]=1-si(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-si(x,c,"z","y",r,i),d[y+1]=1-si(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-si(x,c,"x","z",r,t),d[y+1]=si(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[y+0]=1-si(x,c,"x","z",r,t),d[y+1]=1-si(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[y+0]=1-si(x,c,"x","y",r,t),d[y+1]=1-si(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=si(x,c,"x","y",r,t),d[y+1]=1-si(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var ye=(n,t,e)=>n+(t-n)*e,te=(n,t)=>Array.from({length:n+1},(e,i)=>t(i/n)),wt=[-1,1];function he(n,t,e,i=0,s={}){let r=new pa({color:t,roughness:e,metalness:i,side:ze,...s});return r.name=n,r}var pt=he("Brightwork",15002095,.17,.89),xe=he("Satin aluminium",13883097,.3,.62),ct=he("Black ABS",1184793,.48),ft=he("Rubber",526603,.76),Es=he("Piano black",1053465,.18,.25,{clearcoat:1}),Fe=he("Reflector",13884390,.14,.64,{clearcoat:1}),ri=he("Running lights",14741247,.21,.3,{emissive:12244731}),Wn=he("Red lens",8979220,.19,.27,{clearcoat:1,emissive:3538945}),lr=he("Tinted safety glass",4546677,.085,.24,{transparent:!0,opacity:.44,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04});function wi(n,t,e){let i=qe(301),s=kt(256,256,(r,o,a)=>{let l=r.createImageData(o,a);for(let c=0;c<o*a;c++){let h=208+i()*47;l.data.set([h,h,h,255],4*c)}r.putImageData(l,0,0)});return s.wrapS=s.wrapT=_n,he(n,t,e,0,{map:s,bumpMap:s,bumpScale:19e-5})}var Be=wi("Anthracite leatherette",2631985,.61),oi=wi("Soft touch dash",3158326,.76);function ne(n,t){let e=new fe;return e.name=t,n.add(e),e}function tt(n,t,e,i,s,r,o,a,l){return Ft(n,new uo(r,o,a,2,l),t,e,i,s)}function Kt(n,t,e){let i=new Re,s=e[0].length,r=[],o=[];for(let a=0;a<e.length;a++)for(let l=0;l<s;l++){let c=a*s+l;o.push(l/(s-1),a/(e.length-1)),a&&l&&r.push(c-s-1,c-s,c,c,c-1,c-s-1)}return i.setAttribute("position",new ce(e.flat(2),3)),i.setAttribute("uv",new ce(o,2)),i.setIndex(r),i.computeVertexNormals(),Ft(n,i,t)}function yt(n,t,e,i,s=e.length*2){let r=new yi(e.map(o=>new N(...o)));return Ft(n,new da(r,s,i,6),t)}function Se(n,t,e,i,s,r,o){return Ft(n,new es(r,o,8,56),t,e,i,s)}function It(n,t,e,i,s,r,o){let a=Ft(n,new _i(r,r,o,48),t,e,i,s);return a.rotation.x=Math.PI/2,a}function ai(n,t,e,i,s,r,o){return Ft(n,new Me(r,o),new $t({map:t,transparent:!0}),e,i,s)}function as(n,t,e,i,s,r=0){let o=ne(n,"Volkswagen roundel");o.position.set(t,e,i),o.rotation.y=r,It(o,Es,0,0,0,s,.13*s),Se(o,pt,0,0,.09*s,.93*s,.075*s);for(let a of wt)for(let[l,c,h,u]of[[.45,.79,.045,.08],[.02,-.1,.34,-.8],[.34,-.8,.84,.27]]){let f=tt(o,pt,a*(l+h)*s/2,(c+u)*s/2,.119*s,.13*s,Math.hypot(h-l,u-c)*s,.088*s,.02*s);f.rotation.z=-a*Math.atan2(h-l,u-c)}return o}var Ai=he("Textured graphite",4540753,.62,.09),Rs=wi("Burgundy vinyl",7610668,.62),fo=he("Light gray vinyl",11249826,.64),po=he("Slate blue",3163738,.65),mo=he("Walnut",16777215,.32,.07,{clearcoat:.75,map:kt(512,128,n=>{let t=qe(66);n.fillStyle="#733d22",n.fillRect(0,0,512,128);for(let e=0;e<500;e++){let i=t()*148-10;n.beginPath(),n.moveTo(0,i),n.bezierCurveTo(143,i-9,328,i+17,512,i-2),n.strokeStyle=e%3?"#32160533":"#f4994d42",n.stroke()}})});function Ei(n,t,e,i,s,r,o=!1){let a=o?Math.PI:0;if(t==="atlas")return as(n,e,i,s,r,a);let l=ne(n,"Emblem");if(l.position.set(e,i,s),l.rotation.y=a,l.scale.setScalar(r),t==="prizm"){let c=kt(320,132,h=>{h.fillStyle="#e2e5ed",h.font="italic bold 128px Arial",h.textAlign="center",h.fillText("Ge",107,111,182),h.strokeStyle=h.fillStyle,h.lineWidth=8,h.beginPath(),h.arc(246,71,45,0,Math.PI*2),h.stroke(),h.lineWidth=4,h.beginPath(),h.ellipse(246,71,20,45,0,0,Math.PI*2),h.stroke(),h.fillRect(203,68,86,6),h.fillRect(208,49,76,4),h.fillRect(208,90,76,4)});Ft(l,new Me(2,.825),new $t({map:c,transparent:!0}),0,0,.1)}else if(t==="camry"){qt(l,ft,0,0,0,1,.666,.093);for(let[c,h,u]of[[.944,.61,0],[.32,.56,-.018],[.804,.293,.238]])Se(l,pt,0,u,.097,1,.081).scale.set(c,h,1)}else if(t==="crown"||t==="tempo"){qt(l,pt,0,0,0,1,.441,.132),qt(l,468311,0,0,.049,.919,.373,.11);let c=kt(256,108,h=>{h.font="italic bold 83px Georgia",h.textAlign="center",h.fillStyle="white",h.fillText("Ford",128,83,203)});Ft(l,new Me(1.66,.68),new $t({map:c,transparent:!0}),0,0,.17)}else{tt(l,pt,0,0,0,2,1.645,.19,.09),tt(l,ft,0,0,.084,1.78,1.45,.094,.045);for(let c of wt)yt(l,pt,[[c*.607,.736,.143],[c*.48,.54,.143],[c*.332,-.016,.143],[c*.443,-.695,.143]],.129);B(l,pt,0,0,.137,.713,.258,.229)}return l}var P_=he("Touring tire",1513242,.83),Ua=he("Turned steel",8685195,.39,.69);function gp(n,t,e,i){let{id:s,radius:r,width:o}=i,a=s==="crown",l=s==="atlas",c=ne(n,(t<0?"Left":"Right")+(e<0?" front":" rear")),h=s==="prizm",u=h||s==="tempo",f=s==="camry",d=l?.123:u?.091:f?.098:.106,m=o/2-d-.018,x=l?.241:h?.17:u?.178:a||f?.191:.203;c.position.set(t*m,r,e);let p=ne(c,"Rim and tire");p.rotation.y=t*Math.PI/2;let g=[[x,-d],[r*.84,-d],[r*.973,-d*.86],[r,-d*.7]];for(let _ of[-.5,-.18,.18,.5])g.push([r,_*d-.004],[r-.007,_*d-.002],[r-.007,_*d+.002],[r,_*d+.004]);g.push([r,d*.7],[r*.98,d*.863],[r*.921,d],[r*.81,d+.005],[x,d],[x,-d]),Ft(p,new vi(g.map(([_,M])=>new _t(_,M)),64),P_).rotation.x=Math.PI/2;for(let _ of[.76,.79,.879])Se(p,ft,0,0,d+.004,r*_,.0016);It(p,ft,0,0,0,x,.064),It(p,Ua,0,0,.041,x*.753,.014);for(let _ of[.53,.64,.72])Se(p,ct,0,0,.049,x*_,.0011);Se(p,xe,0,0,d-.012,x-.01,.014),Se(p,pt,0,0,d+.001,x,.004);let y=a?30:h?16:u?12:f?8:l?5:s==="odyssey"?7:5;u&&(It(p,xe,0,0,d-.009,x-.014,.013),Se(p,pt,0,0,d,.089,.004)),It(p,a?pt:xe,0,0,d-.019,a?.106:.072,.029);for(let _=0;_<y;_++){let M=_*Math.PI*2/y,S=(A,b,w)=>[A*Math.sin(M)+b*Math.cos(M),A*Math.cos(M)-b*Math.sin(M),w];if(u){let[A,b]=S(.128,0,0);if(qt(p,ct,A,b,d-.002,.019,.026,.006).rotation.z=-M,_%(y/4)===0){let[w,v]=S(.054,0,0);It(p,Ua,w,v,d,.009,.009)}}else if(a)for(let A of wt)yt(p,pt,[S(.065,0,d),S(.129,A*.024,d-.021),S(.179,A*.039,d-.006)],.003,4);else{for(let w of l?wt:[0])Kt(p,xe,[[.058,.021],[.102,.03],[x*.84,.023],[x-.009,.028]].map(([v,T])=>{let R=w*(v-.043)*.247,L=d+.014*Math.sin(Math.PI*v/x);return[S(v,R-T,L-.036),S(v,R-T,L-.005),S(v,R-T*.75,L),S(v,R+T*.75,L),S(v,R+T,L-.005),S(v,R+T,L-.036)]}));let[A,b]=S(.052,0,0);It(p,ft,A,b,d,.01,.006),It(p,Ua,A,b,d+.005,.006,.005)}}if(f)for(let _=0;_<5;_++){let M=_*2*Math.PI/5;It(p,Ua,.052*Math.sin(M),.052*Math.cos(M),d,.008,.011)}return a&&Se(p,pt,0,0,d+.002,.097,.008),Wt(p),Wt(Ei(p,s,0,0,d+.007,a?.061:.032)),tt(n,Ua,t*(m+.056),r,e+.127,.035,.117,.055,.012),c}var Cs=he("Amber reflector",16746260,.23,.17,{clearcoat:1});function L_(n){let t=kt(1024,512,(e,i,s)=>{e.fillStyle="#fafaf6",e.fillRect(0,0,i,s),e.strokeStyle="#acafb2",e.lineWidth=5,e.beginPath(),e.roundRect(5,5,i-10,s-10,26),e.stroke(),e.textAlign="center",e.fillStyle="#be2229",e.font="bold 78px Arial",e.fillText("WISCONSIN",512,98,484),e.font="bold 48px Arial",e.fillText("America\u2019s Dairyland",512,475),e.fillStyle="#ca302a",e.fillRect(112,69,80,39),e.fillRect(81,52,23,56),e.fill(new Path2D("M104 70 L132 45 L166 45 L201 70 Z M81 52 Q92 28 104 52 Z")),e.fillStyle="white",e.fillRect(143,83,19,25),e.fillStyle="#f2b631",e.beginPath(),e.arc(868,69,30,0,2*Math.PI),e.fill(),e.strokeStyle="#183863",e.lineWidth=5,e.stroke(new Path2D("M794 55 Q807 51 817 63 Q822 49 838 47 M897 77 Q910 71 919 84 Q928 72 942 74")),e.fillStyle="#183863",e.fillRect(41,109,942,6),e.fillRect(41,120,942,3),e.font="bold 281px Arial",e.fillStyle="#101216",e.fillText(n,512,374,936);for(let r of[194,830])for(let o of[28,484])e.fillStyle="#55595e",e.beginPath(),e.arc(r,o,11,0,2*Math.PI),e.fill(),e.fillStyle="#c1c3c5",e.fillRect(r-7,o-2,14,4)});return t.name="Wisconsin "+n,t}function lf(n,t,e,i){tt(n,ft,0,e,i,.352,.185,.021,.01),tt(n,pt,0,e,i+.011,.326,.166,.011,.005);let s=t.plate?L_(t.plate):kt(512,256,(r,o,a)=>{r.fillStyle="#f6f6ed",r.fillRect(0,0,o,a),r.textAlign="center",r.fillStyle="#a62d27",r.font="bold 38px Arial",r.fillText("WISCONSIN",256,49),r.fillStyle="#1e2736",r.font="bold 111px Arial",r.fillText("WI \u2022 "+t.year,256,174,472),r.font="bold 25px Arial",r.fillText("America\u2019s Dairyland",256,222)});Ft(n,new Me(.315,.156),new $t({map:s}),0,e,i+.018)}function xp(n,t,e,i,{edge:s,span:r,bow:o,belt:a,pillar:l,base:c}){let{id:h,length:u}=t,f=h==="atlas",d=h==="odyssey",m=h==="element",x=h==="crown",p=u/2-.065,g=r(s);for(let y of wt){let _=y>0,M=y*s,S=a(M),A=D=>(p-s)*Math.sqrt(Math.max(0,1-Math.abs(D)**(x?9:d?3.6:5))),b=(D,U,V=0)=>{let O=.059*Math.max(0,Math.min(1,(U-S+.091)/.091))**2+.02*Math.max(0,1-(U-c)/.106);return[D*(g-O+V*.36),U,M+y*(A(D)+V)]},w=(D,U,V,O,F,k)=>Kt(n,D,te(40,Y=>{let it=ye(U,V,Y);return[b(it,O,k),b(it,F,k)]})),v=te(60,D=>Math.sin((D-.5)*Math.PI)),T=(D,U)=>[D*(g-.059),S+o(D)-.019*U*U,M+y*U*A(D)];Kt(n,e,v.map(D=>[c,c+.09,c+.18,S-.129,S-.086,S-.035,S].map(U=>b(D,U)))),Kt(n,e,v.map(D=>te(8,U=>T(D,U)))),Kt(n,e,v.map(D=>[T(D,1),b(D,S)])),w(ft,-.994,.994,c-.012,c+.051,.007);let R=x?.38:c+.134,L=x?pt:m?Ai:e;Kt(n,L,v.map(D=>[[R-.109,.005],[R-.091,.037],[R-.075,.046],[R+.072,.046],[R+.104,.026],[R+.12,.001]].map(([U,V])=>b(D,U,V)))),(x||m)&&w(ct,-.999,.999,R-.031,R+.031,.051),f&&(w(ct,-.986,.986,c+.028,R+.068,.049),w(xe,-.691,.691,c+.035,c+.106,.054));for(let D of wt){let U=te(20,V=>ye(s,t.base/2+t.radius+.045,V));Kt(n,L,U.map((V,O)=>[[R-.109,.005],[R-.091,.037],[R-.075,.046],[R+.072,.046],[R+.104,.026],[R+.12,.001]].map(([F,k])=>{let Y=Math.min(1,O/5);return[D*(r(V)+k*.36-.02*Math.max(0,1-(F-c)/.106)),F,y*(V+k*(1-Y))]}))),(x||m)&&Kt(n,ct,U.map((V,O)=>[R-.031,R+.031].map(F=>[D*(r(V)+.019),F,y*(V+.051*Math.max(0,1-O/5))]))),f&&Kt(n,ct,U.map((V,O)=>[c+.028,R+.068].map(F=>[D*(r(V)+.019),F,y*(V+.049*Math.max(0,1-O/5))])))}if(h==="prizm"){U_(n,t,i,{face:b,strip:w,rear:_,d:S,l:p,y:R});continue}if(h==="camry"||h==="tempo"){D_(n,t,e,i,{face:b,strip:w,rear:_,d:S,l:p,y:R,w:g});continue}if(_){let D=f?.986:d?.936:x?.748:.835;for(let V of wt){if(m){let O=F=>{let[k,Y,it]=l(V,!0,F);return[k,Y,it+.027]};for(let[F,k,Y]of[[-.14,.95,ft],[-.127,.275,i],[.28,.433,Fe],[.44,.94,i]])yt(n,Y,te(12,it=>{let[ot,ut,At]=O(ye(F,k,it));return[ot,ut,At+(Y===ft?0:.025)]}),Y===ft?.083:.073)}else{let O=x?.431:d?.37:.333,F=(k,Y,it,ot,ut,At)=>Kt(n,k,te(36,Bt=>{let Yt=ye(Y,it,Bt),nt=d?.083*Yt:f?.021*Yt:0;return[ot,ut].map(rt=>b(V*ye(O,1,Yt),D+nt+rt*(d?.235:.19),At))}));if(F(x?pt:ft,0,1,-.57,.557,.015),F(Wn,.014,.984,-.5,.5,.021),F(i,.026,.968,-.402,.421,.025),x){for(let k=1;k<=6;k++)F(pt,k/7-.009,k/7+.009,-.493,.497,.029);F(Fe,.02,.137,-.412,.416,.031)}else{F(Fe,.041,.565,d?.025:-.253,d?.383:-.086,.03),F(ft,.501,.511,-.51,.512,.034);for(let k of[0,1,2])F(Wn,.592,.959,-.33+.23*k,-.271+.23*k,.031)}}x||w(Wn,V*.689,V*.884,R+.084,R+.119,.046),f&&tt(n,pt,V*.706,R,p-.018,.233,.081,.138,.035),f&&tt(n,ft,V*.706,R,p+.039,.202,.063,.041,.02),V<0&&!f&&(It(n,pt,V*.597,c,p-.048,.042,.162),It(n,ft,V*.597,c,p+.035,.035,.005))}x||w(m?Ai:pt,-.748,.748,D-.101,D-.063,.034),m&&w(ft,-.946,.946,.675,.689,.023),Ei(n,h,0,D+.019,p+.031,f?.077:x?.052:.058),pe(n,f?"A T L A S":d?"ODYSSEY":x?"LTD CROWN VICTORIA":"ELEMENT","#f2f2f2","transparent",-.485,D-.166,p+.034,x?.362:.219,.032),lf(n,t,D-.228,p+.048)}else{let D=f?.6:d?.418:x?.441:.498,U=f?.851:d?.651:x?.628:.724,V=f?.269:d?.151:x?.263:.203;if(w(ft,-D,D,U-V/2,U+V/2,.011),x){for(let O=-15;O<=15;O++)w(pt,O*.027-.005,O*.027+.005,U-.127,U+.127,.022);for(let O of wt)w(pt,-D,D,U+O*.131-.01,U+O*.131+.01,.029),w(pt,O*D-.014,O*D+.014,U-.14,U+.14,.03);yt(n,pt,[[0,S,-p+.093],[0,S+.106,-p+.093]],.009),Se(n,pt,0,S+.107,-p+.093,.027,.004)}else{for(let F=-4;F<=4;F++)w(ct,-D,D,U+F*V/10-.005,U+F*V/10+.005,.017);let O=f?[-.116,-.009,.107]:d?[.054]:[-.088,.092];for(let F of O)w(m?Ai:pt,-D,D,U+F-.017,U+F+.017,.027);w(ft,-.798,.798,R-.049,R+.071,.056);for(let F=-1;F<=1;F++)w(ct,-.593,.593,R+F*.033,R+F*.033+.008,.06);for(let F of wt){w(m?Ai:e,F*.538,F*.622,R-.053,R+.076,.061);let k=ne(n,"Lower lamp");k.position.set(...b(F*.714,R+.013,.064)),k.rotation.y=Math.PI-F*.254,f?tt(k,Fe,0,0,0,.141,.043,.018,.009):(It(k,Fe,0,0,0,.042,.015),Se(k,pt,0,0,.009,.045,.006))}}Ei(n,h,0,U,-p-.039,f?.103:x?.058:.074,!0);for(let O of wt){let F=f?.981:d?.746:x?.739:.848,k=f?.769:d?.574:x?.548:.615,Y=(ot,ut,At)=>b(O*ye(D,1,ot),ye(k,F,ut)+(d?.067:f?.028:0)*ot,At),it=(ot,ut,At,Bt,Yt,nt)=>Kt(n,ot,te(36,rt=>[Bt,Yt].map(Et=>Y(ye(ut,At,rt),Et,nt))));it(ft,0,1,-.047,1.037,.014),it(Fe,.012,.995,0,1,.019),it(ct,.043,.87,.106,.897,.022);for(let ot of[.243,.638]){let ut=ne(n,"Headlamp");if(ut.position.set(...Y(ot,.507,.029)),ut.rotation.y=Math.PI-O*(x?.049:ot<.5?.084:.311),x||f){let At=(1-D)*g*.359;if(tt(ut,pt,0,0,0,At,.145,.028,.013),tt(ut,x?Fe:ct,0,0,.013,At-.017,.127,.014,.007),x)for(let Bt=-6;Bt<=6;Bt++)B(ut,Bt%2?xe:Fe,Bt*At/15,0,.022,.005,.114,.004);else{It(ut,Fe,0,0,.024,.052,.016),It(ut,ct,0,0,.032,.038,.008),It(ut,ri,0,0,.039,.022,.007);for(let Bt of wt)B(ut,ri,Bt*(At-.026)/2,-.017,.036,.008,.096,.006);B(ut,ri,0,-.063,.036,At-.018,.008,.006)}}else{let At=m?.082:.067;It(ut,Fe,0,0,0,At,.018),Se(ut,pt,0,0,.013,At,.006),It(ut,xe,0,0,.013,At*.69,.009),It(ut,ri,0,0,.021,At*.43,.008)}}it(Cs,.858,.996,.073,.897,.032),it(f?ri:pt,.016,.87,.021,.095,.033),m&&it(Cs,.034,.86,.793,.944,.034)}}}}function D_(n,t,e,i,{face:s,strip:r,rear:o,d:a,l,y:c,w:h}){let u=t.id==="tempo",f=(p,g,y,_,M,S,A)=>{Kt(n,g,te(32,b=>{let w=ye(y,_,b),v=(u?.019:o?.026:.065)*w*w;return[s(p*w,M+v,A),s(p*w,S+v,A)]}))};if(u&&r(ct,-.993,.993,.389,.433,.021),!o){let p=u?.434:.393,g=a-.098,y=u?.037:.061;r(ft,-p,p,g-y,g+y,.019);for(let _=-1;_<=1;_++)r(u?ct:xe,-p,p,g+_*y*.56-.004,g+_*y*.56+.004,.023);if(!u)for(let _ of wt)r(pt,-p,p,g+_*y-.005,g+_*y+.005,.021);Ei(n,t.id,0,g,-l-.033,u?.061:.067,!0),r(ft,-.65,.65,c-.044,c+.061,.052);for(let _ of[-.023,.004,.031])r(ct,-.641,.641,c+_,c+_+.008,.058);for(let _ of wt){let M=g-(u?.079:.093),S=g+.06;f(_,ft,p,1,M-.008,S+.006,.013),f(_,Fe,p+.007,.996,M,S,.019);for(let A of[p+.113,p+.329]){let b=ne(n,"Halogen reflector");b.position.set(...s(A*_,g+(u?.008:.063)*A*A-.016,.023)),b.rotation.y=Math.PI-_*(A<.65?.086:u?.239:.403);let w=h*.194;tt(b,xe,0,0,0,w,.109,.024,.011),It(b,Fe,0,0,.013,.049,.009),It(b,ri,0,0,.019,.022,.006);for(let v=-5;v<=5;v++)B(b,Fe,v*w/12,0,.023,.003,.092,.003)}f(_,Cs,u?.855:.921,.995,M+.007,S-.009,.027),u?(f(_,ri,p,.854,M,M+.02,.031),r(Cs,_*.69,_*.896,c-.013,c+.031,.057)):(f(_,pt,p,.921,S-.011,S,.028),r(ct,_*.68,_*.816,c-.035,c+.052,.055),r(Fe,_*.701,_*.797,c-.018,c+.034,.06))}return}let d=a-(u?.13:.144),m=u?.413:.391;r(u?ct:Wn,-m,m,d-.073,d+.061,.013),r(Wn,-m,m,d-.017,d+.046,.017),u||r(pt,-.477,.477,d-.089,d-.08,.019);for(let p of wt){f(p,ft,m,1,d-.094,d+.084,.014),f(p,Wn,m+.004,.996,d-.085,d+.078,.019),f(p,i,m+.026,.971,d-.072,d+.05,.025),f(p,u?Cs:Fe,u?.803:m+.029,u?.989:.644,d-.067,d-.012,.029),u&&f(p,Fe,m+.011,.527,d-.061,d+.025,.03);for(let g of[-.048,-.024,0,.024,.048])f(p,Wn,u?.537:.642,.986,d+g,d+g+.004,.032);f(p,ft,.627,.635,d-.088,d+.082,.034),yt(n,ft,[s(p*.63,a-.038,.007),s(p*.632,d-.081,.008),s(p*.567,d-.13,.007),s(p*.533,d-.296,.008),s(p*.401,d-.31,.008),s(0,d-.314,.008)],.003)}let x=u?.252:0;Ei(n,t.id,x,d+.002,l+.034,u?.066:.064),pe(n,u?"TEMPO GL":"CAMRY","#f5f5f5","transparent",-.487,d-.147,l+.031,.167,.031),lf(n,t,d-.205,l+.047),It(n,pt,-.478,.158,l-.031,.038,.109),It(n,ft,-.478,.158,l+.026,.031,.007)}function U_(n,t,e,{face:i,strip:s,rear:r,d:o,l:a,y:l}){if(s(ct,-.998,.998,.379,.41,.033),!r){let h=o-.087;s(ft,-.361,.361,h-.047,h+.049,.015);for(let u of[-.026,0,.026])s(ct,-.36,.36,h+u,h+u+.008,.022);Ei(n,t.id,0,h,-a-.029,.062,!0),s(ft,-.577,.577,l-.05,l+.046,.051);for(let u of[-.031,-.004,.023])s(ct,-.574,.574,l+u,l+u+.008,.057);for(let u of wt){let f=(d,m,x,p,g,y)=>s(d,u*m,u*x,h+p,h+g,y);f(ct,.361,.997,-.078,.064,.014),f(Fe,.372,.865,-.067,.055,.02),f(Cs,.87,.992,-.064,.053,.021);for(let d of[.48,.719]){let m=ne(n,"Halogen reflector");m.position.set(...i(u*d,h-.006,.024)),m.rotation.y=Math.PI-u*(d<.6?.037:.19),It(m,pt,0,0,0,.052,.011),It(m,ri,0,0,.008,.026,.005)}for(let d=0;d<24;d++)f(Fe,.38+d*.02,.384+d*.02,-.061,.05,.038);s(ft,u*.655,u*.916,l-.036,l+.038,.052),s(Cs,u*.667,u*.907,l-.026,l+.029,.057)}return}let c=o-.128;s(ct,-.994,.994,c-.087,c+.077,.012);for(let h of wt){s(e,h*.409,h*.987,c-.078,c+.068,.02),s(Cs,h*.69,h*.986,c+.005,c+.067,.025),s(Fe,h*.416,h*.565,c-.073,c-.018,.026);for(let u=-3;u<=3;u++)s(ft,h*.406,h*.989,c+u*.02,c+u*.02+.002,.029);yt(n,ft,[i(h*.664,o-.014,.007),i(h*.664,c-.091,.031),i(h*.567,c-.287,.009),i(0,c-.29,.009)],.003)}Ei(n,t.id,-.236,c,a+.023,.064),pe(n,"P R I Z M","#ededee","transparent",.17,c,a+.024,.204,.035),lf(n,t,c-.19,a+.016),It(n,pt,-.47,.153,a-.027,.032,.093),It(n,ft,-.47,.153,a+.021,.027,.005)}var N_=new $t({color:16449535}),F_=new $t({color:16724e3}),cf=n=>Math.PI*(.737+1.526*n);function B_(n){return kt(768,768,(t,e,i)=>{t.translate(e/2,i/2);let s=t.createRadialGradient(0,0,10,0,0,380);s.addColorStop(0,"#2d3137"),s.addColorStop(.7,"#171b21"),s.addColorStop(1,"#030609"),t.fillStyle=s,t.fillRect(-384,-384,e,i),t.textAlign="center",t.textBaseline="middle";for(let r=0;r<=40;r++){let o=cf(r/40),a=r%5===0;t.fillStyle=n&&r>=32?"#ff3724":"#fcfcff",t.save(),t.rotate(o),t.fillRect(a?300:332,-5,a?56:23,a?13:7),t.restore(),a&&(t.font="bold 60px Arial",t.fillText(r/5*(n?1:20),244*Math.cos(o),244*Math.sin(o)))}t.fillStyle="#e1e4ea",t.font="bold 31px Arial",t.fillText(n?"1/min x1000":"mph",0,-113),t.translate(0,209),t.fillStyle="#111418",t.beginPath(),t.arc(0,0,132,0,Math.PI*2),t.fill(),t.lineWidth=5,t.strokeStyle="#777f89",t.stroke();for(let r=0;r<=8;r++)t.save(),t.rotate(Math.PI*(1+r/8)),t.fillStyle=r===0&&!n?"#f32212":"#eee",t.fillRect(88,-3,25,6),t.restore();t.font="bold 27px Arial",t.fillText(n?"\xB0F":"FUEL",0,55),t.rotate(n?-1.57:-.72),t.fillStyle="#ff2812",t.fillRect(-9,-5,111,10)})}function rh(n,t="PASSAT"){let e=ne(n,"Instruments");e.position.set(0,-.271,-.755),tt(e,ct,0,0,-.023,.409,.204,.041,.02);let i=wt.map(o=>{let a=o*.112;It(e,ft,a,0,0,.081,.021),Se(e,pt,a,0,.014,.077,.003),Ft(e,new Ni(.074,64),new $t({map:B_(o<0)}),a,0,.013);let l=ne(e,"Needle");l.position.set(a,0,.016);let c=B(l,F_,.029,0,0,.078,.003,.002);return c.name=o<0?"Tachometer":"Speedometer",It(e,xe,a,0,.018,.013,.005),It(e,ft,a,0,.022,.01,.004),l}),s=kt(320,448,()=>{});ai(e,s,0,0,.014,.074,.104),Wt(e);let r="";return(o,a,l)=>{if(i[0].rotation.z=-cf((.8+5.7*l)/8),i[1].rotation.z=-cf(Math.min(1,a/160)),r===o+" "+a)return;r=o+" "+a;let c=s.image.getContext("2d");c.fillStyle="#0c1016",c.fillRect(0,0,320,448),c.textAlign="center",c.fillStyle="#f3f6ff",c.font="bold 46px Arial",c.fillText("D"+o,160,57);for(let h of[80,353])c.fillRect(13,h,294,4);c.font="bold 116px Arial",c.fillText(a,160,233),c.font="bold 43px Arial",c.fillText("mph",160,303),c.font="34px Arial",c.fillText(t,160,412),s.needsUpdate=!0}}function oh(n){let t=ne(n,"Steering column");t.position.set(0,-.306,-.568),t.rotation.x=-.235;let e=ne(t,"Steering wheel");It(t,ct,0,-.022,-.097,.038,.133),Se(e,Be,0,0,0,.18,.019),Se(e,ct,0,0,.01,.165,.0015);for(let s of wt){qt(e,Be,s*.163,.044,.002,.021,.037,.02);let r=tt(e,Be,s*.12,.005,0,.109,.065,.045,.021);r.rotation.z=s*.139;let o=tt(e,Es,s*.122,.007,.021,.068,.047,.011,.005);o.rotation.z=s*.139;let a=kt(320,224,l=>{l.fillStyle="#151619",l.fillRect(0,0,320,224),l.textAlign="center",l.font="bold 51px Arial",l.fillStyle="#f6f6fa",l.fillText(s<0?"+":"\u25B2",160,55),l.fillText(s<0?"\u2212":"\u25BC",160,209),l.fillText(s<0?"\u25C0  \u266A  \u25B6":"\u25C0 OK \u25B6",160,131),l.strokeStyle="#696971",l.lineWidth=4,l.strokeRect(98,72,124,76)});ai(e,a,s*.122,.007,.027,.06,.042).rotation.z=s*.139,yt(e,pt,[[s*.165,-.01,.019],[s*.092,-.028,.024],[s*.061,-.072,.022],[s*.027,-.162,.016]],.0045),yt(e,Be,[[s*.055,-.049,0],[s*.037,-.098,0],[s*.016,-.17,0]],.021),yt(e,xe,[[s*.057,-.059,.019],[s*.037,-.104,.02],[s*.014,-.159,.02]],.007),yt(t,ct,[[s*.064,.009,-.094],[s*.154,.028,-.09],[s*.209,.046,-.072]],.009),tt(t,ct,s*.193,.044,-.077,.062,.022,.027,.01).rotation.z=s*.23;for(let l=0;l<4;l++)B(t,N_,s*(.185+l*.006),.044,-.062,.003,.004,.001)}tt(e,Be,0,-.007,.009,.18,.127,.05,.025),as(e,0,.001,.036,.035);let i=kt(256,48,s=>{s.fillStyle="#797a7e",s.font="bold 36px Arial",s.textAlign="center",s.fillText("AIRBAG",128,38)});return ai(e,i,0,-.048,.035,.047,.008),Wt(e),Wt(t),e}function O_(n,t){let e=ne(n,"Seating and door cards");B(e,ft,0,.251,.07,1.62,.067,3.24),tt(e,Be,0,.483,.986,1.473,.182,.483,.088),tt(e,Be,0,.728,1.246,1.457,.601,.207,.082).rotation.x=.22,tt(e,ct,0,.933,1.468,1.445,.078,.498,.037),tt(e,t,0,.999,1.578,.336,.035,.039,.014),tt(e,Be,0,.541,.031,.23,.158,.494,.069),tt(e,ct,0,.427,-.343,.249,.192,.63,.046),tt(e,xe,0,.524,-.386,.183,.013,.264,.006),tt(e,Es,0,.533,-.386,.157,.013,.232,.006),Ut(e,pt,[0,.54,-.427],[0,.647,-.441],.019),tt(e,Be,0,.66,-.441,.071,.067,.092,.027),tt(e,pt,0,.686,-.441,.059,.013,.063,.006);for(let i of wt){let s=i*.377;tt(e,Be,s,.448,-.068,.512,.157,.514,.067),tt(e,Be,s,.773,.214,.472,.659,.163,.079).rotation.x=.19;for(let r of wt)qt(e,Be,s+r*.203,.772,.156,.064,.321,.102).rotation.x=.19,Ut(e,pt,[s+r*.074,1.03,.271],[s+r*.074,1.181,.286],.008),yt(e,ct,[[s+r*.154,.561,.08],[s+r*.16,.75,.103],[s+r*.123,1.044,.185]],.004);tt(e,Be,s,1.168,.285,.277,.196,.17,.067).rotation.x=-.109,tt(e,Be,i*.481,1.058,1.288,.251,.181,.143,.061),tt(e,oi,i*.818,.612,.113,.125,.565,2.45,.058),tt(e,Be,i*.78,.633,-.026,.139,.114,1.72,.042);for(let r of[-.469,.683])tt(e,xe,i*.753,.787,r,.018,.044,.931,.008),tt(e,ct,i*.745,.746,r-.21,.038,.093,.214,.018),tt(e,pt,i*.719,.76,r-.21,.031,.024,.16,.011);yt(e,ct,[[i*.819,.782,.154],[i*.779,1.031,.127],[i*.69,1.387,.081]],.051)}Wt(e)}function go(n,t,e,i,s){tt(n,pt,t,e,i,s,.083,.034,.014),tt(n,ft,t,e,i+.006,s-.007,.076,.031,.013);for(let r=-3;r<=3;r++)B(n,ct,t,e+r*.009,i+.022,s-.021,.004,.012),B(n,4211012,t,e+r*.009+.002,i+.028,s-.022,.001,.001);for(let r of wt)B(n,ft,t+r*.031,e,i+.023,.004,.063,.006);tt(n,xe,t,e,i+.03,.029,.006,.006,.003)}function z_(n){let t=ne(n,"Centre stack");t.position.set(.37,-.318,-.645),tt(t,Es,0,-.118,0,.328,.385,.068,.028);for(let s of wt)go(t,s*.098,.015,.042,.135),yt(t,pt,[[s*.167,.052,.03],[s*.157,-.139,.034],[s*.141,-.307,.031]],.003);let e=kt(256,256,s=>{s.translate(128,128),s.fillStyle="#07090a",s.fillRect(-128,-128,256,256),s.fillStyle="#fff";for(let r=0;r<12;r++)s.fillRect(-4,-113,8,21),s.rotate(Math.PI/6);s.rotate(-1.03),s.fillRect(-5,-66,10,68),s.rotate(2.1),s.fillRect(-4,-96,8,98)});Se(t,pt,0,.014,.067,.026,.003),Ft(t,new Ni(.024,48),new $t({map:e}),0,.014,.067);let i=kt(640,360,(s,r,o)=>{s.fillStyle="#0f131a",s.fillRect(0,0,r,o),s.fillStyle="#9f1b19",s.fillRect(0,0,r,55),s.fillStyle="#fff",s.font="bold 32px Arial",s.fillText("FM",21,41),s.font="bold 61px Arial",s.textAlign="center",s.fillText("98.5 MHz",320,179),s.font="27px Arial",s.fillText("Band      Stations      Seek      Setup",320,334)});ai(t,i,0,-.122,.037,.193,.109);for(let s of wt){It(t,pt,s*.123,-.161,.042,.021,.018),It(t,ct,s*.123,-.161,.047,.019,.018);for(let r=0;r<3;r++)tt(t,ct,s*.123,-.064-r*.026,.037,.044,.023,.006,.003)}for(let s of[-.09,0,.09])It(t,xe,s,-.247,.041,.037,.02),It(t,ft,s,-.247,.05,.033,.025),B(t,16316671,s,-.221,.063,.003,.011,.003);Wt(t)}function _p(n,t,e,i){O_(n,i);let s=ne(n,"Cockpit"),r=new N(...sr(t));s.position.copy(r);let o=-r.x;if(!e){tt(s,ct,o,-.438,-.889,1.547,.266,.526,.092),Se(s,Be,0,-.297,-.568,.18,.019),Wt(s);return}let a=he("Headliner",7236968,.86),l=te(32,u=>{let f=1.64*u-.82,d=.116*Math.exp(-(((f-o)/.238)**4));return[[f+o,-.308,-1.235],[f+o,-.284,-1.036],[f+o,-.31+d*.52,-.897],[f+o,-.319+d,-.796],[f+o,-.336+d,-.723],[f+o,-.371+d,-.689],[f+o,-.469,-.666],[f+o,-.737,-.723]]});for(let u of l)if(Math.abs(u[0][0])<.237)for(let f of u)f[2]=Math.min(f[2],-.796);Kt(s,oi,l),tt(s,oi,0,-.301,-.819,.473,.237,.133,.065),tt(s,ft,0,-.293,-.779,.427,.208,.046,.022);for(let u of wt){let f=[o+u*.829,-.337,-1.227],d=[o+u*.673,.139,-.329];yt(s,ct,[f,[o+u*.77,-.042,-.789],d],.037),yt(s,ct,[[f[0],-.282,-1.19],[o+u*.747,-.033,-.765],d],.029),yt(s,ct,[[o+u*.812,-.331,-1.206],[o+u*.813,-.307,-.329],[o+u*.812,-.283,.106]],.043)}tt(s,a,o,.134,.218,1.321,.039,1.065,.018),yt(s,ct,[[o-.68,.137,-.326],[o,.169,-.351],[o+.68,.137,-.326]],.026);for(let u of wt){let f=o+u*.367;yt(s,ft,[[f-.262,-.289,-1.071],[f,-.28,-1.075],[f+.278,-.286,-1.08]],.007)}tt(s,ct,o,-.566,-.692,1.573,.349,.148,.061),tt(s,xe,o+.427,-.346,-.657,.491,.069,.054,.013),tt(s,xe,-.316,-.346,-.65,.213,.071,.053,.012),go(s,-.301,-.337,-.61,.166),go(s,1.017,-.337,-.61,.153),It(s,pt,-.299,-.453,-.604,.043,.024),It(s,ct,-.299,-.453,-.585,.039,.022),tt(s,xe,-.299,-.453,-.567,.015,.055,.016,.005).rotation.z=.47,z_(s);let c=rh(s),h=oh(s);return hf(n,s,r,c,h)}function hf(n,t,e,i,s,r=-.335,o=.166){let a=-e.x,l=ne(t,"Rear view mirror");l.position.set(a,.108,Math.min(-.574,r-.043)),l.rotation.y=-.265,tt(l,ct,0,0,0,.264,.081,.03,.014),yt(l,ct,[[0,.019,-.016],[0,.051,-.033],[0,.059,.064],[0,(o-.122)/.865,(r-l.position.z)/.865]],.009),l.scale.setScalar(.865);let c=he("Mirror glass",8753301,.1,.85),h=tt(l,c,0,0,.014,.246,.066,.005,.002);Wt(t);let u=ne(n,"Driver view"),f=kt(16,256,(x,p,g)=>{let y=x.createLinearGradient(0,0,0,g);y.addColorStop(0,"#122838aa"),y.addColorStop(.22,"#34506510"),y.addColorStop(1,"#50607900"),x.fillStyle=y,x.fillRect(0,0,p,g)}),d=ai(u,f,a,.011,-.549,1.46,.291);d.material.depthWrite=!1,u.visible=!1;let m=l.position.x;return i(1,0,0),{group:u,eye:e,screen:h,update(x,p,g,y,_){l.position.x=Math.min(m,Math.max(0,.434*_-.129)),l.rotation.y=-l.position.x*.62,s.rotation.z=-y*1.05,i(x,p,g)}}}var ah=new $t({color:16733994}),Na=n=>Math.PI*(.754+1.492*n);function uf(n,t,e,i,s){let r=s==="speed",o=s==="fuel",a=o?4:r?i?120:140:8,l=r?20:1,c=kt(512,512,(u,f,d)=>{u.translate(f/2,d/2);let m=u.createRadialGradient(0,0,12,0,0,251);m.addColorStop(0,i?"#ebece7":"#182339"),m.addColorStop(.88,i?"#bbbdb2":"#0b101d"),m.addColorStop(1,i?"#686864":"#3c6db3"),u.fillStyle=m,u.fillRect(-256,-256,512,512),u.textAlign="center",u.textBaseline="middle";let x=i?"#1a1c1e":"#f0f7ff";for(let p=0;p<=a/l*5;p++){let g=p*l/(5*a),y=Na(g),_=p%5===0;if(u.fillStyle=s==="tach"&&g>.79?"#e73816":x,u.save(),u.rotate(y),u.fillRect(_?196:214,-3,_?36:16,_?7:4),u.restore(),_){u.font="bold "+(r?39:45)+"px Arial";let M=o?["E","","\xBD","","F"][p/5]:p*l/5;u.fillText(M,153*Math.cos(y),153*Math.sin(y))}}u.font="bold 25px Arial",u.fillStyle=x,u.fillText(r?"MPH":o?"FUEL":"\xD71000",0,-66),r&&(u.fillStyle="#0e1a1f",u.fillRect(-96,91,192,52),u.fillStyle=i?"#ffc850":"#c4eaff",u.font="bold 32px monospace",u.fillText("P R N D",0,118))});It(n,ft,t,0,0,e+.007,.02),Se(n,i?xe:pt,t,0,.011,e+.002,.0036),Ft(n,new Ni(e,64),new $t({map:c}),t,0,.012);let h=ne(n,r?"Speedometer":o?"Fuel":"Tachometer");return h.position.set(t,0,.016),B(h,ah,e*.373,0,0,e*.953,.0032,.002),It(n,ft,t,0,.02,.01,.006),h.rotation.z=-Na(.78),u=>h.rotation.z=-Na(Math.min(1,u/a))}function k_(n){let t=ne(n,"Horizontal speedometer");t.position.set(0,-.28,-.74),tt(t,mo,0,0,-.026,.51,.178,.052,.012),tt(t,pt,0,0,.001,.456,.142,.008,.004);let e=kt(1100,320,(s,r,o)=>{s.fillStyle="#10151a",s.fillRect(0,0,r,o),s.textAlign="center",s.fillStyle="#e9e7d0",s.font="bold 42px Arial";for(let a=0;a<=85;a++){let l=80+a*11;s.fillRect(l-1,105,a%5?2:4,a%5?12:27),a%10===0&&s.fillText(a,l,84)}s.fillStyle="#c4b16d",s.fillRect(66,139,964,4),s.font="27px Arial";for(let a=0;a<=130;a+=10)s.fillText(a,80+11*a/1.609,174);s.fillText("km/h",1015,174),s.font="bold 28px Arial",s.fillStyle="#e9e7d0",s.fillText("MPH",550,37),s.fillText("E   \u25B0\u25B0\u25B0\u25B0   F",196,255),s.fillText("P   R   N   D   2   1",546,255),s.fillText("C   \u25B0\u25B0   H",904,255)});ai(t,e,0,0,.007,.361,.132);let i=B(t,ah,0,.02,.011,.004,.054,.003);return i.name="Speedometer",B(t,ah,.009,-.045,.011,.014,.003,.002),(s,r)=>{i.position.x=(80+11*Math.min(85,r)-550)*.361/1100}}function yp(n,t){if(t==="atlas")return{update:rh(n,"ATLAS"),wheel:oh(n)};if(t==="prizm"||t==="camry"||t==="tempo")return V_(n,t);let e=t==="crown",i=t==="element",s;if(e)s=k_(n);else{let l=ne(n,"Instruments");l.position.set(0,-.269,-.756);let c=uf(l,0,.082,i,"speed"),h=uf(l,-.145,.054,i,"tach");uf(l,.145,.054,i,"fuel"),Wt(l),s=(u,f,d)=>{c(f),h(.72+5.71*d)}}let r=ne(n,"Column"),o=ne(r,"Steering wheel");r.position.set(0,-.308,-.563),r.rotation.x=-.21;let a=e?fo:Be;Se(o,a,0,0,0,e?.19:.181,e?.014:.019),Se(o,e?fo:ft,0,0,.009,e?.182:.165,.0015),It(r,ct,0,-.023,-.083,.046,.114);for(let l of wt)if(Ut(r,ct,[0,0,-.091],[l*.197,.023,-.087],.01),tt(r,ct,l*.189,.023,-.087,.059,.025,.026,.011),e)tt(o,a,l*.125,.011,0,.138,.048,.033,.012).rotation.z=l*.17,tt(o,a,l*.091,-.098,0,.039,.137,.031,.012).rotation.z=l*.49;else{tt(o,Be,l*.128,0,0,.113,.066,.041,.019).rotation.z=l*.12,tt(o,i?po:xe,l*.126,.004,.021,.069,.045,.013,.006);for(let c=-1;c<=1;c++)tt(o,ct,l*(.121+c*.016),.006,.028,.013,.019,.006,.002);yt(o,Be,[[l*.045,-.018,0],[l*(i?.041:.069),-.103,.002],[l*(i?.024:.093),i?-.173:-.149,0]],.022),yt(o,xe,[[l*.052,-.041,.02],[l*(i?.038:.073),-.101,.021],[l*(i?.023:.088),i?-.154:-.139,.018]],.005)}return e&&(yt(r,pt,[[.041,0,-.137],[.144,.016,-.109],[.237,.052,-.097]],.007),tt(r,pt,.237,.052,-.097,.062,.028,.033,.013).rotation.z=.48),tt(o,a,0,-.008,.012,e?.207:.169,e?.12:.132,.056,.027),e&&(tt(o,he("Horn pad piping",8947329,.64),0,-.006,.04,.176,.088,.009,.004),tt(o,a,0,-.006,.044,.172,.084,.009,.004)),Ei(o,t,0,0,e?.05:.047,e?.023:.026),Wt(r),Wt(o),{wheel:o,update:s}}function V_(n,t){let e=t==="tempo"?Rs:Be,i=t==="prizm",s=i||t==="tempo",r=i?"#ffefd4":s?"#c2f6db":"#eff4e6",o=ne(n,"Analog instruments");o.position.set(0,-.266,-.754);let a=(f,d,m,x,p)=>{let g=f==="Speedometer",y=f==="Tachometer",_=kt(512,512,S=>{S.translate(256,256),S.textAlign="center",S.textBaseline="middle",S.fillStyle=s?"#101619":"#111216",S.fillRect(-256,-256,512,512);let A=5*x/p;for(let b=0;b<=A;b++){let w=Na(b/A),v=b%5===0;if(S.fillStyle=y&&b/A>=.8?"#ed5427":r,S.save(),S.rotate(w),S.fillRect(v?199:219,-2,v?39:17,v?6:4),S.restore(),v){let T=b/5*p,R=g||y?T:T===0?f==="Fuel"?"E":"C":T===x?f==="Fuel"?"F":"H":"";S.font="bold "+(g?36:41)+"px Arial",S.fillText(R,157*Math.cos(w),157*Math.sin(w))}}S.font="bold 26px Arial",S.fillStyle=r,S.fillText(g?"MPH":y?"\xD71000 r/min":f.toUpperCase(),0,g&&!s?57:-68),g&&(s||(S.strokeStyle=r,S.lineWidth=4,S.beginPath(),S.arc(0,-45,51,Math.PI,2*Math.PI),S.stroke(),S.fillText("E",-65,-49),S.fillText("F",65,-49),S.strokeStyle="#ff6930",S.lineWidth=6,S.beginPath(),S.moveTo(0,-45),S.lineTo(32,-75),S.stroke()),S.fillStyle="#040505",S.fillRect(-105,87,210,49),S.font="bold 35px monospace",S.fillStyle=r,S.fillText(s?"0 1 9 9 2":"0 1 9 9 9",0,112))});It(o,ft,d,0,0,m+.005,.015),Se(o,s?ct:Be,d,0,.009,m+.001,.003),Ft(o,new Ni(m,64),new $t({map:_}),d,0,.011);let M=ne(o,f);return M.position.set(d,0,.016),B(M,ah,m*.38,0,0,m*.985,.003,.002),It(o,ct,d,0,.018,.009,.005),S=>M.rotation.z=-Na(Math.min(1,S/x))},l=a("Speedometer",s?0:.069,s?.084:.072,i?110:s?100:140,s?10:20),c=s?null:a("Tachometer",-.084,.066,8,1);s&&a("Fuel",.138,.041,4,1)(3),s&&a("Temp",-.138,.041,4,1)(1.9),Wt(o);let h=ne(n,"Column"),u=ne(h,"Steering wheel");h.position.set(0,-.307,-.566),h.rotation.x=-.205,Se(u,e,0,0,0,.184,s?.015:.018),Se(u,ft,0,0,.009,.17,.0017),It(h,ct,0,-.023,-.089,.047,.125);for(let f of wt)if(Ut(h,ct,[0,0,-.089],[f*.206,.032,-.079],.009),tt(h,ct,f*.193,.031,-.079,.066,.024,.026,.01).rotation.z=f*.151,tt(u,e,f*.126,.002,0,.119,s?.059:.048,.042,.018).rotation.z=f*(s?.065:.173),s){tt(u,ct,f*.134,.001,.019,.048,.039,.009,.004);for(let d of[-.009,.009])B(u,e,f*.134,d,.024,.041,.014,.005)}else yt(u,e,[[f*.053,-.046,0],[f*.048,-.099,.002],[f*.026,-.173,0]],.02);return tt(u,e,0,-.007,.01,s?.211:.181,s?.122:.137,.059,s?.015:.029),tt(u,ct,0,-.005,.04,s?.182:.166,s?.099:.111,.009,.004),tt(u,e,0,-.005,.044,s?.178:.162,s?.095:.107,.009,.004),Ei(u,t,0,0,.052,s?.036:.029),Wt(u),Wt(h),{wheel:u,update(f,d,m){l(d),c&&c(.78+5.65*m)}}}var G_=wi("Gray upholstery",7501435,.81),ff=wi("Burgundy cloth",9513784,.86),Fa=wi("Dark red dash pad",6035490,.79),xo=wi("Graphite cloth",4343892,.83),df=wi("Light gray velour",12368308,.85),pf=wi("Warm gray dash pad",10000016,.78);function H_(n,t,e,i){let{id:s,width:r}=t,o=s==="crown",a=s==="odyssey",l=s==="element",c=s==="camry"||s==="prizm"||s==="tempo",h=s==="tempo",u=ne(n,"Upholstery"),f=o?df:h?ff:c||l||a?G_:Be,d=r/2-.107,m=i.y-1.23,x=c?[.205,s==="prizm"?.91:h?.957:1.026]:o?[.206,1.136]:l?[.186,1.111]:a?[.011,.927,1.826]:[.191,1.097,1.91];B(u,h?Fa:ft,0,.274,.274,d*2,.072,3.44);for(let[p,g]of x.entries()){let y=m+.466+(p?.026:0),_=o||c&&p===1||p===2||p===1&&s==="atlas";_&&(tt(u,f,0,y,g-.252,Math.min(1.471,2*d),.183,.51,.081),tt(u,f,0,y+.291,g,Math.min(1.471,2*d),.624,.197,.073).rotation.x=.148);for(let M of wt){let S=M*(p===2?.447:-i.x);if(o){for(let A=-3;A<=3;A++){let b=S+A*.068;yt(u,pf,[[b,y+.109,g-.128],[b,y+.326,g-.095],[b,y+.531,g-.064]],.002),yt(u,pf,[[b,y+.085,g-.446],[b,y+.092,g-.352],[b,y+.092,g-.128]],.002)}!p&&M===1&&tt(u,df,0,y+.156,g-.24,.209,.135,.408,.052)}if(!_){tt(u,f,S,y,g-.246,.507,.166,.511,.073),tt(u,f,S,y+.301,g,.487,.671,.179,.076).rotation.x=.167;for(let A of wt)qt(u,l?po:f,S+A*.21,y+.314,g-.067,.059,.314,.101).rotation.x=.164,yt(u,ct,[[S+A*.161,y+.056,g-.118],[S+A*.141,y+.471,g-.067],[S+A*.114,y+.578,g-.021]],.003);tt(u,ft,S,y-.122,g-.152,.338,.166,.36,.042)}if(c)for(let A=-2;A<=2;A++){let b=S+A*.057;yt(u,h?Fa:oi,[[b,y+.101,g-.122],[b,y+.4,g-.071],[b,y+.539,g-.053]],.0026)}if(!((o||h)&&p)){for(let A of wt)Ut(u,pt,[S+A*.069,y+.574,g+.052],[S+A*.069,y+.696,g+.052],.008);tt(u,f,S,y+.703,g+.054,.277,.179,.154,.055)}}}for(let p of wt){tt(u,o?fo:h?Rs:oi,p*d,e.cowl-.322,.125,.096,.632,2.48,.046),tt(u,f,p*(d-.036),e.cowl-.289,.108,.147,.098,1.914,.041);for(let g of h?[-.34]:[-.5,.715])tt(u,o?mo:h?Fa:c?xo:xe,p*(d-.053),e.cowl-.099,g,.026,.054,.954,.01),tt(u,ft,p*(d-.069),e.cowl-.151,g-.146,.027,.068,.221,.012),tt(u,pt,p*(d-.089),e.cowl-.146,g-.146,.021,.024,.149,.01)}if(c){let p=e.tail-.04;tt(u,h?ff:oi,0,p,1.323,1.287,.047,.43,.022);for(let g of wt)It(u,ct,g*.465,p+.026,1.332,.083,.008).rotation.x=0}!o&&!l&&(tt(u,h?Rs:Be,0,.484+m,.053,.243,.233,.52,.054),tt(u,h?Fa:ct,0,.481+m,-.421,.254,.193,.524,.039),a||(tt(u,xe,0,.586+m,-.389,.173,.022,.206,.011),Ut(u,pt,[0,.592+m,-.377],[0,.699+m,-.391],.018),tt(u,h?Rs:Be,0,.711+m,-.391,.072,.071,.092,.035))),Wt(u)}function vp(n,t,e,i){It(n,xe,t,e,i,.063,.026),It(n,ft,t,e,i+.013,.056,.014),Se(n,pt,t,e,i+.022,.054,.003);for(let s=-3;s<=3;s++)B(n,oi,t,e+s*.013,i+.023,.101-s*s*.004,.005,.01);tt(n,xe,t,e,i+.029,.029,.008,.006,.003)}function W_(n,t,e){let i=ne(n,"Radio and climate controls"),s=t==="atlas",r=t==="odyssey",o=t==="crown",a=t==="element";if(i.position.set(e,-.322,-.64),t==="tempo"||t==="camry"||t==="prizm"){let u=t==="tempo";tt(i,u?Rs:oi,0,-.108,0,.325,.359,.079,u?.012:.032);for(let d of wt){let m=d*.078;tt(i,ft,m,.006,.041,.137,.07,.017,.008);for(let x=-3;x<=3;x++)B(i,xo,m,.006+x*.009,.053,.129,.004,.014);B(i,ct,m,.006,.065,.025,.01,.007)}let f=kt(800,244,(d,m,x)=>{d.fillStyle="#121416",d.fillRect(0,0,m,x),d.fillStyle="#081914",d.fillRect(52,22,m-104,82),d.font="bold 55px monospace",d.textAlign="center",d.fillStyle=u?"#76e7bd":"#b5eda1",d.fillText("FM  98.5   ST",400,81),d.fillStyle="#030303",d.fillRect(165,119,470,31),d.font="bold 25px Arial",d.fillStyle="#d7d8d7",d.fillText("AM   FM    1    2    3    4    5    6    TAPE",400,212)});tt(i,ct,0,-.093,.045,.292,.111,.032,.008),ai(i,f,0,-.093,.063,.237,.093);for(let d of wt)It(i,ft,d*.126,-.103,.067,.018,.019),B(i,xe,d*.126,-.092,.078,.002,.009,.003);if(u)for(let d=0;d<2;d++){let m=-.188-d*.04;tt(i,ct,0,m,.048,.252,.033,.014,.004);for(let x=-6;x<=6;x++)B(i,d?xe:x<0?4492484:13455418,x*.018,m+.009,.056,.013,.003,.002);tt(i,xo,d?.04:-.04,m,.065,.026,.031,.024,.005)}else for(let d of[-.085,0,.085])It(i,ft,d,-.209,.046,.034,.023),Se(i,u?ct:xo,d,-.209,.064,.034,.004),B(i,xe,d,-.185,.063,.004,.012,.003);Wt(i);return}if(tt(i,o?mo:s?Es:a?po:xe,0,-.092,0,o?.396:.362,.369,.076,o?.009:.03),a)for(let u of wt)vp(i,u*.145,.005,.046);else if(s)for(let u of wt){tt(i,pt,u*.165,-.065,.049,.061,.158,.021,.009),B(i,ft,u*.165,-.065,.062,.053,.151,.012);for(let f=-5;f<=5;f++)B(i,oi,u*.165,-.065+f*.012,.071,.046,.004,.006)}else for(let u of wt)go(i,u*.087,.009,.042,.154);let c=kt(600,288,(u,f,d)=>{u.fillStyle=s?"#101c30":o?"#0c1616":"#18212b",u.fillRect(0,0,f,d),u.textAlign="center",u.font="bold 88px monospace",u.fillStyle=o?"#74db9a":a?"#ff9844":r?"#95d3ec":"#ecf5ff",u.fillText(o?"FM  98.5":"98.5 MHz",300,143),u.font="bold 32px Arial",u.fillText(s?"Radio        Media        Setup":o?"AM     FM     TAPE":"FM1    1    2    3    4    5    6",300,244)}),h=s?-.06:a?.006:-.094;tt(i,ft,0,h,.049,a?.163:.253,s?.149:.096,.026,.009),ai(i,c,0,h,.064,a?.137:.199,s?.121:.077);for(let u of wt)It(i,pt,u*(a?.065:.114),h-.039,.071,.016,.016),It(i,ct,u*(a?.065:.114),h-.039,.081,.014,.017);for(let u of[-.083,0,.083]){let f=a?-.116:-.199;It(i,pt,u,f,.045,.032,.021),It(i,ct,u,f,.057,.029,.022),B(i,14870255,u,f+.021,.07,.004,.011,.003)}if(r||a){let u=r?-.134:0,f=r?-.132:-.213;Ut(i,pt,[u,f,.023],[u,f+.054,.132],.012),tt(i,Be,u,f+.051,.149,.049,.078,.061,.022)}Wt(i)}function Mp(n,t,e){let{id:i,width:s,height:r}=t,o=i==="crown",a=i==="element",l=new N(...sr(t)),c=-l.x,h=s/2,u=e.a-l.z,f=l.z-e.front,d=r-l.y-(o?.054:.093),m=ne(n,"Cockpit");m.position.copy(l),H_(n,t,e,l);let x=i==="tempo"||i==="camry"||i==="prizm",p=o?pf:i==="tempo"?Fa:oi,g=i==="tempo"?Rs:x?xo:o?mo:a?po:xe;Kt(m,p,te(44,S=>{let A=h*(S*2-1)+c,b=.112*Math.exp(-((A/.241)**6));return[[A,e.cowl-l.y+.032,-f-.019],[A,-.286,-f*.86],[A,-.277+b*.62,-.921],[A,-.329+b,-.802],[A,-.376,-.788],[A,-.434,-.671]]})),tt(m,o?fo:p,c,-.549,-.696,s-.151,.324,.173,.05);let y=o?.243:.209;for(let S of wt){let A=c+S*(h-.085),b=S*y;tt(m,g,(b+A)/2,-.346,-.67,Math.abs(A-b),o?.145:.088,.061,.018)}tt(m,p,0,-.295,-.862,o?.538:.474,.233,.158,o||i==="tempo"?.021:.066),tt(m,ft,0,-.277,-.818,.434,.207,.047,.016);for(let S of wt){let A=[c+S*(h-.068),e.cowl-l.y,-f],b=[c+S*(h*e.roof-.012),d,u],w=A.map((T,R)=>(T+b[R])/2);w[0]+=S*.02,w[2]-=.04,yt(m,p,[A,w,b],o?.03:.041),yt(m,ct,[A,[c+S*(h-.095),e.cowl-l.y,.158]],.031);let v=c+S*h*.43;yt(m,ft,[[v-.238,-.273,-f*.89],[v,-.269,-f*.89],[v+.238,-.273,-f*.89]],.006)}if(tt(m,o?df:i==="tempo"?ff:ft,c,d+.007,(u+e.b-l.z)/2,h*e.roof*1.96,.034,e.b-e.a,.016),yt(m,p,[[c-h*e.roof,d,u],[c,d+.018,u],[c+h*e.roof,d,u]],.027),a)vp(m,-.308,-.324,-.604);else if(x){tt(m,ft,-.294,-.331,-.616,.121,.076,.026,.009);for(let S=-3;S<=3;S++)B(m,xo,-.294,-.331+S*.009,-.599,.112,.004,.012);tt(m,ct,-.294,-.331,-.59,.028,.012,.009,.004)}else go(m,-.319,-.334,-.623,.142);It(m,pt,-.315,-.452,-.601,.036,.027),It(m,ct,-.315,-.452,-.584,.032,.02),W_(m,i,c);let{wheel:_,update:M}=yp(m,i);return hf(n,m,l,M,_,u,x?d+.024:d)}var X_={prizm:{nose:.624,cowl:.77,tail:.84,front:-1.013,back:1.44,a:-.384,b:.725,roof:.784,corner:.211,split:.117,post:.969,base:.149},camry:{nose:.675,cowl:.828,tail:.912,front:-1.162,back:1.638,a:-.323,b:.818,roof:.763,corner:.292,split:.154,post:1.113,base:.152},tempo:{nose:.642,cowl:.794,tail:.869,front:-1.039,back:1.521,a:-.368,b:.743,roof:.779,corner:.218,split:.477,base:.159},atlas:{nose:1.026,cowl:1.104,tail:1.147,front:-1.293,back:2.307,a:-.542,b:2.019,roof:.852,corner:.185,split:.236,post:1.304,base:.226},element:{nose:.892,cowl:1.012,tail:1.048,front:-1.118,back:2.004,a:-.602,b:1.89,roof:.893,corner:.126,split:.398,post:1.09,base:.222},odyssey:{nose:.781,cowl:1.012,tail:1.103,front:-1.674,back:2.29,a:-.646,b:2.079,roof:.81,corner:.248,split:.093,post:1.316,base:.185},crown:{nose:.799,cowl:.849,tail:.894,front:-1.103,back:1.481,a:-.567,b:.973,roof:.84,corner:.124,split:.181,post:.815,base:.176}},q_=new $t({transparent:!0,depthWrite:!1,map:kt(128,256,n=>{n.filter="blur(6px)",n.fillStyle="#000c",n.fillRect(11,14,106,228)})});function bp(n){let t=new fe,e=ne(t,"Coachwork"),i=ne(t,"Windshields"),{id:s,width:r,length:o,height:a,radius:l}=n;t.name=n.year+" "+n.name;let c=X_[s],{front:h,back:u,a:f,b:d,roof:m,split:x,post:p,corner:g,base:y,cowl:_,tail:M,nose:S}=c,A=s==="atlas",b=s==="element",w=s==="odyssey",v=s==="crown",T=s==="camry",R=s==="tempo",L=s==="prizm",D=T||R||L,U=r/2,V=o/2,O=V-g,F=n.base/2,k=l+(A?.054:.046),Y=he(n.paint+" enamel",n.color,v?.286:.236,A?.19:.39,{clearcoat:1,clearcoatRoughness:.116}),it=he("Brake lamp",10093841,.177,.18,{emissive:4259841,clearcoat:1}),ot=P=>P<h?ye(_,S,((h-P)/(h+O))**(v?1.18:1.79)):ye(_,M,(P-h)/(O-h)),ut=P=>U-.014+.015*Math.exp(-((Math.abs(P)-F)**2)/.165)-(T?.092:L?.073:R?.065:w?.074:v?.019:.041)*Math.max(0,(Math.abs(P)-O+.45)/.45)**2,At=P=>(1-P*P)*(v?.022:.042)+.011*Math.sin(P*Math.PI)**2,Bt=P=>Math.abs(Math.abs(P)-F)<=k+1e-5?l+Math.sqrt(Math.max(0,k**2-(Math.abs(P)-F)**2)):y,Yt=[],nt=new Set([...te(72,P=>ye(-O,O,P)),h,u,-O,O]);for(let P of[-F,F]){for(let q of te(36,et=>Math.cos(Math.PI*et)))nt.add(P+k*q);for(let q of wt)nt.add(P+q*(k+.006))}let rt=[...nt].sort((P,q)=>P-q),Et=Ft(t,new Me(r+.71,o+1.02),q_,0,.022,0);Et.name="Ground shadow",Et.rotation.x=-Math.PI/2,B(e,ft,0,y+.021,0,r-.473,.064,o-.31);for(let P of wt){let q=(Z,Vt,vt=0)=>[P*(ut(Z)-vt),Vt,Z],et=rt.map(Z=>{let Vt=Bt(Z),vt=ot(Z),I=vt-(v?.055:D?.073:.105);return[[.229,Vt],[.021,Vt],[.008,y+.067],[.017,y+.152],[.012,b?.685:y+.265],[.002,I-.046],[0,I],[.014,I+.016],[.016,vt-.028],[.033,vt-.009],[.059,vt]].map(([E,G],J)=>q(Z,J<2?G:Math.max(Vt+J*5e-4,G),E))});Kt(e,ft,et.map(Z=>Z.slice(0,2))),Kt(e,ft,rt.map(Z=>[q(Z,y,.229),q(Z,Bt(Z),.229)])),Kt(e,b?Ai:Y,et.map(Z=>Z.slice(1,5))),Kt(e,Y,et.map(Z=>Z.slice(4,7))),Kt(e,Y,et.map(Z=>Z.slice(6)));for(let Z of[-F,F]){let Vt=b?.114:A?.063:.029;Kt(e,b?Ai:A?ct:Y,te(44,vt=>{let I=vt*Math.PI;return[[0,.021],[.09,-.005],[.53,-.014],[.91,-.006],[1,.012]].map(([E,G])=>q(Z+(k+E*Vt)*Math.cos(I),l+(k+E*Vt)*Math.sin(I),G))})),Yt.push(gp(t,P,Z,n))}let W=F-k;if(yt(e,A?ct:b?Ai:Y,[-W,0,W].map(Z=>q(Z,y+.044,.011)),.043),(A||w)&&yt(e,pt,[-W,0,W].map(Z=>q(Z,y+.083,-.012)),.008),v||D)for(let[Z,Vt]of[[-O,-F-k],[-W,W],[F+k,O]]){let vt=te(18,I=>ye(Z,Vt,I));if(D){let I=L?.397:R?.413:.449;Kt(e,R||L?ct:Y,vt.map(E=>[q(E,I-.032,.009),q(E,I-.022,-.005),q(E,I+.019,-.006),q(E,I+.028,.008)])),R&&yt(e,Y,vt.map(E=>q(E,.583,-.004)),.003);continue}Kt(e,ct,vt.map(I=>[q(I,.437,-.009),q(I,.505,-.008)]));for(let I of[.433,.51])yt(e,pt,vt.map(E=>q(E,I,-.012)),.006)}for(let Z of[-W+.048,x,...R?[]:[b?.93:p]]){let Vt=Z>W-.011;yt(e,ft,[q(Z,ot(Z),.057),q(Z,ot(Z)-.038,.012),q(Z,ot(Z)-.105,-.003),...Vt?[q(Z-.048,T||L?.669:.777,-.004),q(W-.012,T||L?.514:.609,-.004)]:[],q(Vt?W-.025:Z,y+.209,-.001),q(Vt?W-.025:Z,y+.071,.005)],.004)}for(let Z of b||R?[x-.151]:[x-.142,w?x+.17:p-.151]){let Vt=ot(Z)-.139;qt(e,ft,P*ut(Z),Vt,Z,.014,.037,.102),tt(e,b||R||L?ct:v||w?pt:Y,P*(ut(Z)+.014),Vt+.005,Z,.042,.033,.181,.014),A&&B(e,pt,P*(ut(Z)+.036),Vt+.01,Z,.004,.006,.149)}if(w&&yt(e,ft,te(16,Z=>q(1.206+Z*.977,.958,-.007)),.012),b)for(let Z of wt)Kt(e,Ai,te(20,Vt=>{let vt=Z*ye(F-.52,O,Vt);return[q(vt,Math.max(.68,Bt(vt)),-.007),q(vt,.824+.055*Math.sin(Math.PI*Vt),-.006)]}));let $=h+(w?.627:.312),Ct=ot($)+.087,ht=U+.094;yt(e,ct,[[P*(U-.091),Ct-.104,$],[P*U,Ct-.043,$],[P*ht,Ct,$]],.031),tt(e,v?pt:R||L?ct:b?Ai:Y,P*ht,Ct,$,.251,A||b?.175:.138,.163,.06),tt(e,ct,P*ht,Ct,$+.076,.228,A||b?.152:.119,.029,.014),qt(e,pt,P*ht,Ct,$+.086,.106,A||b?.069:.054,.017),(A||w)&&tt(e,Fe,P*ht,Ct-.014,$-.082,.18,.014,.012,.006)}for(let P of[!1,!0]){let q=rt.filter(W=>P?W>=u:W<=h),et=(W,$)=>[$*(ut(W)-.059),ot(W)+At($),W];if(Kt(e,Y,q.map(W=>te(36,$=>et(W,$*2-1)))),!P||v||D)for(let W of wt)yt(e,ft,q.map($=>et($,W*(P?.78:ye(.68,.9,($+O)/(h+O))))),.003),P||yt(e,Y,q.map($=>et($,W*(v?.042:.546))),.006)}let jt=a-(v?.061:.078),Rt=(P,q)=>[P*(U*m+.012*Math.sin(Math.PI*q)),jt+.032*Math.sin(Math.PI*q),ye(f,d,q)],Qt=(P,q,et)=>{let W=q?u:h,[$,Ct,ht]=Rt(P,+q),Z=Math.sin(et*Math.PI);return[ye(P*(ut(W)-.059),$,et)+P*.018*Z,ye(ot(W),Ct,et)+.018*Z,ye(W,ht,et)+(q?1:-1)*Z*(D?.076:v?.027:.039)]};Kt(e,Y,te(32,P=>te(32,q=>{let[et,W,$]=Rt(1,P);return[(2*q-1)*et,W+At(2*q-1),$]})));for(let P of[!1,!0]){let q=(et,W)=>{let[$,Ct,ht]=Qt(1,P,et);return[W*$,Ct+At(W),ht+(P?1:-1)*.054*(1-W*W)*Math.sin(Math.PI*et)]};for(let[et,W,$]of[[0,.067,ft],[.067,.941,lr],[.941,1,ft]])Kt($===lr?i:e,$,te(14,Ct=>te(28,ht=>q(ye(et,W,Ct),ht*2-1))));if(P){for(let et=1;et<=10;et++)yt(e,ct,te(16,W=>q(.084*et,1.77*W-.885)),9e-4);D?(tt(e,ct,0,M+.028,u-.154,.341,.061,.16,.028),tt(e,it,0,M+.033,u-.073,.293,.026,.009,.004)):v||(tt(e,Y,0,jt+.014,d+.066,U*m*2,.06,.179,.029),tt(e,it,0,jt+.009,d+.156,.37,.024,.011,.005),yt(e,ct,[q(.101,0),q(.153,.31),q(.193,.652)],.012))}else for(let et of[-.42,.41])yt(e,ct,te(9,W=>q(.084+.021*W,et+W*.746-.373)),.008)}for(let P of wt){let q=te(24,W=>{let[$,Ct,ht]=Qt(P,!1,W),[Z,Vt,vt]=Qt(P,!0,W),I=J=>{let st=(J-ht)/(vt-ht);return[ye($,Z,st)+P*.011*Math.sin(Math.PI*st),ye(Ct,Vt,st),J]},E=vt-(D?ye(R?.291:.346,.137,W):v?.189:b?.151:.203)-.061*W**8-.047*(1-W)**10;if(D){let J=x-W*(R?.107:.066),st=ht+.069+.051*W**7+.034*(1-W)**7,Q=[ht,st,J-.051,J+.051];return(T||L)&&Q.push(E-.215*(1-W)-.056,E-.215*(1-W)-.026),[...Q,E,vt].map(I)}let G=v?ye(.884,.639,W):p-.045*W;return[ht,ht+.075+.047*W**8+.048*(1-W)**10,x-.054-.062*W,x+.054-.062*W,G-.051,G+.051,E,vt].map(I)}),et=q[0].length-1;for(let W=0;W<et;W++)Kt(e,W===0||W===et-1?Y:W%2?lr:ct,q.map($=>$.slice(W,W+2)));for(let W of[0,et])yt(e,Y,q.map($=>$[W]),.021);for(let W of[1,et-1])yt(e,v?pt:ft,q.map($=>$[W]),.013);yt(e,Y,te(22,W=>Rt(P,W)),.023);for(let W of[q[0],q.at(-1)])yt(e,ft,W.slice(1,-1),.015),(v||A||T)&&yt(e,pt,W.slice(1,-1).map(([$,Ct,ht])=>[$+P*.014,Ct,ht]),.007);if(w||A){yt(e,A?pt:ct,te(22,W=>{let[$,Ct,ht]=Rt(P,W);return[$-P*.089,Ct+.063-.042*(2*W-1)**10,ht]}),.024);for(let W of[.085,.51,.915]){let[$,Ct,ht]=Rt(P,W);tt(e,ct,$-P*.089,Ct+.029,ht,.062,.064,.117,.026)}}}xp(e,n,Y,it,{edge:O,span:ut,bow:At,belt:ot,pillar:Qt,base:y});for(let P of e.children)P.isGroup&&Wt(P);Wt(e);let ke=Mp(t,n,c);return{root:t,wheels:Yt,dash:ke,hide:[i],brake(P){it.emissive.setHex(P?16717842:4259841)}}}var Y_=he("Touring tire",1513242,.81),mf=he("Brushed steel",8488074,.39,.68);function Sp(n,t,e){let i=ne(n,(t<0?"Left":"Right")+(e<0?" front":" rear"));i.position.set(t*.789,.333,e);let s=ne(i,"215/55 R17");s.rotation.y=t*Math.PI/2;let r=[[.214,-.09],[.26,-.106],[.296,-.107],[.322,-.096],[.332,-.08]];for(let a of[-.062,-.024,.024,.062])r.push([.333,a-.004],[.326,a-.003],[.326,a+.003],[.333,a+.004]);r.push([.332,.08],[.322,.096],[.296,.107],[.26,.11],[.222,.102],[.214,.09]),Ft(s,new vi(r.map(([a,l])=>new _t(a,l)),64),Y_).rotation.x=Math.PI/2;for(let a of[.232,.238,.303])Se(s,ft,0,0,.106,a,.0019);It(s,ct,0,0,-.012,.216,.087),It(s,mf,0,0,.037,.164,.012);for(let a of[.122,.135,.157])Se(s,ct,0,0,.043,a,.001);It(s,ct,0,0,.056,.081,.024),Se(s,xe,0,0,.087,.208,.012),Se(s,pt,0,0,.097,.213,.004),It(s,xe,0,0,.078,.075,.024);for(let a=0;a<5;a++){let l=a*Math.PI*.4,c=(f,d,m)=>[f*Math.sin(l)+d*Math.cos(l),f*Math.cos(l)-d*Math.sin(l),m];for(let f of wt)Kt(s,xe,[[.052,.018,.017,.09],[.097,.023,.02,.105],[.17,.035,.015,.11],[.207,.047,.018,.096]].map(([m,x,p,g])=>[c(m,f*x-p,g-.031),c(m,f*x-p,g-.004),c(m,f*x-p*.75,g),c(m,f*x+p*.76,g),c(m,f*x+p,g-.005),c(m,f*x+p,g-.031)]));let[h,u]=c(.054,0,0);It(s,ft,h,u,.092,.012,.005),It(s,mf,h,u,.095,.007,.004)}Wt(s);let o=as(s,0,0,.101,.034);return Wt(o),tt(n,mf,t*.838,.333,e+.132,.037,.124,.057,.014),i}var Z_=he("Amber side marker",16085268,.24,.22,{clearcoat:1}),J_=new $t({transparent:!0,depthWrite:!1,map:kt(128,256,n=>{n.filter="blur(6px)",n.fillStyle="#000d",n.fillRect(12,15,104,226)})}),Ba=-1.19,gf=1.73,cr=2.13,_o=.373,ch=n=>Math.min(1,Math.max(0,n)),Xn=n=>.917+.029*n-.1*ch((Ba-n)/.94)**1.7,ki=n=>.905+.011*Math.exp(-((Math.abs(n)-1.4)**2)/.15)-.057*ch((Math.abs(n)-1.65)/.48)**2,lh=n=>Math.abs(Math.abs(n)-1.4)<=_o+1e-5?.333+Math.sqrt(Math.max(0,_o**2-(Math.abs(n)-1.4)**2)):.158,hh=n=>.046*(1-n*n)+.015*Math.sin(Math.PI*n)**2,xf=n=>ki(n)-.067;function $_(n,t){let e=new Set([...te(76,r=>ye(-cr,cr,r)),Ba,gf,-cr,cr]);for(let r of[-1.4,1.4]){for(let o of te(32,a=>Math.cos(Math.PI*a)))e.add(r+_o*o);for(let o of wt)e.add(r+o*(_o+.008))}let i=[...e].sort((r,o)=>r-o),s=(r,o)=>[[.205,lh(r)],[.023,lh(r)],[.009,.22],[.019,.315],[.004,.52],[.001,.7],[0,Xn(r)-.101],[.013,Xn(r)-.082],[.018,Xn(r)-.043],[.037,Xn(r)-.014],[.067,Xn(r)]].map(([a,l],c)=>[o*(ki(r)-a),c<2?l:Math.max(lh(r)+.001*c,l),r]);for(let r of wt){let o=i.map(l=>s(l,r));Kt(n,ft,o.map(l=>l.slice(0,2))),Kt(n,t,o.map(l=>l.slice(1,7))),Kt(n,t,o.map(l=>l.slice(6))),Kt(n,ft,i.map(l=>[[r*(ki(l)-.205),.15,l],[r*(ki(l)-.205),lh(l),l]]));for(let l of[-1.4,1.4])Kt(n,t,te(40,c=>[[0,.023],[.004,.001],[.019,-.003],[.032,.005]].map(([h,u])=>{let f=l+(_o+h)*Math.cos(Math.PI*c);return[r*(ki(f)-u),.333+(_o+h)*Math.sin(Math.PI*c),f]})));let a=(l,c,h)=>[r*(ki(l)-h),c,l];for(let[l,c]of[[-.982,-.976],[.153,.124],[1.178,.974]]){let h=l>1;yt(n,ft,[a(l,Xn(l),.064),a(l,Xn(l)-.035,.018),a(l,Xn(l)-.1,-.002),...h?[a(1.132,.644,-.003),a(1.034,.53,-.003)]:[],a(c,.38,.008),a(c,.22,.008)],.004)}for(let l of[-.021,1.012]){let c=Xn(l)-.11;qt(n,ft,r*(ki(l)-.004),c,l,.009,.033,.093),tt(n,t,r*(ki(l)+.012),c,l,.039,.032,.185,.014),tt(n,pt,r*(ki(l)+.031),c+.006,l,.004,.006,.158,.002)}yt(n,t,[a(-1.046,.196,.022),a(-.92,.187,-.006),a(.94,.187,-.006),a(1.054,.196,.024)],.027),yt(n,pt,[a(-1.01,.224,.002),a(0,.217,.003),a(1.01,.224,.002)],.005)}for(let r of wt){let o=i.filter(a=>r<0?a<=Ba:a>=gf);Kt(n,t,o.map(a=>te(32,l=>{let c=l*2-1;return[c*xf(a),Xn(a)+hh(c),a]})));for(let a of wt)yt(n,ft,o.map(l=>{let c=a*(r<0?ye(.65,.885,(l+cr)/(Ba+cr)):.71);return[xf(l)*c,Xn(l)+hh(c)+.001,l]}),.0032)}B(n,ft,0,.157,0,1.4,.035,4.31)}function K_(n,t,e){let i=o=>[.699+.016*Math.sin(Math.PI*o),1.396+.048*Math.sin(Math.PI*o)-.018*o,ye(-.305,.786,o)],s=(o,a,l)=>{let c=a?gf:Ba,[h,u,f]=i(+a),d=Math.sin(Math.PI*l);return[o*(ye(xf(c),h,l)+.027*d),ye(Xn(c),u,l)+.037*d,ye(c,f,l)+(a?.055:-.039)*d]},r=(o,a)=>[a*o[0],o[1]+hh(a),o[2]];Kt(n,e,te(24,o=>te(32,a=>r(i(o),a*2-1))));for(let o of[!1,!0]){let a=(l,c)=>{let h=r(s(1,o,c),l);return h[2]+=(o?1:-1)*.072*(1-l*l)*Math.sin(Math.PI*c),h};Kt(t,lr,te(16,l=>te(32,c=>a(c*2-1,ye(.057,.956,l)))));for(let[l,c]of[[0,.057],[.956,1]])Kt(n,ct,[l,c].map(h=>te(32,u=>a(u*2-1,h))));if(o)for(let l=1;l<12;l++)yt(n,ct,te(12,c=>a(c*1.8-.9,l/13)),9e-4);else for(let l of[-.36,.35])yt(n,ct,[[l-.322,.931,-1.15],[l,.946,-1.162],[l+.301,.946,-1.151]],.008)}for(let o of wt){let a=te(24,c=>{let[h,u,f]=s(o,!1,c),[d,m,x]=s(o,!0,c),p=M=>{let S=(M-f)/(x-f);return[ye(h,d,S)+o*.013*Math.sin(S*Math.PI),ye(u,m,S)+.016*Math.sin(S*Math.PI)*Math.sin(c*Math.PI),M]},g=f+.07+.044*c**6+.048*(1-c)**12,y=x-.32+.089*c-.09*c**6-.064*(1-c)**9,_=.156-.078*c;return[p(f),p(g),p(_-.063),p(_+.063),p(y-.237*(1-c)-.029),p(y-.237*(1-c)),p(y),p(x)]});for(let c=0;c<7;c++)Kt(n,c===0||c===6?e:c===2||c===4?ct:lr,a.map(u=>u.slice(c,c+2)));for(let c of[0,7])yt(n,e,a.map(h=>h[c]),c?.024:.018);for(let c of[1,6])yt(n,ct,a.map(h=>h[c]),.016),yt(n,pt,a.map(h=>[h[c][0]+o*.014,...h[c].slice(1)]),.007);let l=te(16,c=>{let[h,u,f]=i(c);return[o*h,u,f]});yt(n,e,l,.023);for(let c of[a[0].slice(1,7),a.at(-1).slice(1,7)])yt(n,ct,c,.016),yt(n,pt,c.map(([h,u,f])=>[h+o*.014,u,f]),.007);yt(n,ct,[[o*.815,.917,-.845],[o*.886,.954,-.849],[o*.989,.973,-.85]],.03),qt(n,ct,o*.982,.993,-.85,.13,.066,.091),qt(n,e,o*.982,1.009,-.859,.129,.061,.088),yt(n,Fe,[[o*.923,.989,-.936],[o*1.038,.987,-.938],[o*1.101,.989,-.893]],.008),qt(n,pt,o*.982,.993,-.785,.106,.052,.024)}}function j_(n,t,e,i){let s=e>0,r=cr*e,o=Xn(r),a=ki(r),l=d=>.289*Math.sqrt(Math.max(0,1-Math.abs(d)**4)),c=(d,m,x=0)=>{let g=.067*ch((m-o+.098)/.098)**2+.022*ch((.32-m)/.16);return[(a-g+x)*d,m,r+e*(l(d)*(1-.045*Math.cos(m*13))+x)]},h=te(56,d=>Math.sin((d-.5)*Math.PI));Kt(n,t,h.map(d=>[.16,.192,.218,.27,.322,.391,.427,.476,o-.097,o-.066,o-.036,o].map(m=>c(d,m))));let u=(d,m)=>[d*(a-.067),o+hh(d)-.034*m*m,r+e*l(d)*m*(1-.045*Math.cos(o*13))];Kt(n,t,h.map(d=>te(10,m=>u(d,m)))),Kt(n,t,h.map(d=>[u(d,1),c(d,o)]));let f=(d,m,x,p,g,y)=>Kt(n,d,te(30,_=>{let M=ye(m,x,_);return[c(M,p,y),c(M,g,y)]}));if(f(ft,-.987,.987,.151,.203,.005),s){f(pt,-.539,.539,.645,.658,.02),f(pt,-.922,.922,.272,.283,.014);for(let d of wt)f(Wn,d*.597,d*.875,.345,.382,.022);as(n,0,.791,2.446,.064),pe(n,"P A S S A T","#eceff3","transparent",-.501,.625,2.423,.198,.032),tt(n,ft,0,.526,2.432,.355,.185,.031,.014),tt(n,pt,0,.526,2.449,.319,.161,.009,.004),Ft(n,new Me(.315,.156),new $t({map:Q_()}),0,.526,2.454);for(let d of[-.648,-.547])It(n,pt,d,.178,2.345,.046,.142),It(n,ft,d,.178,2.419,.037,.006);yt(n,ft,[c(-.584,.94,.007),c(-.57,.703,.009),c(-.519,.438,.011),c(-.412,.419,.01),c(0,.418,.01),c(.412,.419,.01),c(.519,.438,.011),c(.57,.703,.009),c(.584,.94,.007)],.004,48)}else{f(ct,-.564,.564,.549,.765,.009);for(let d=0;d<10;d++)f(ft,-.56,.56,.558+d*.021,.566+d*.021,.014);for(let d of[.554,.627,.697,.758])f(pt,-.566,.566,d,d+.015,.021);f(ft,-.864,.864,.231,.403,.013);for(let d=0;d<5;d++)f(ct,-.848,.848,.249+d*.031,.258+d*.031,.018);f(pt,-.845,.845,.391,.401,.026);for(let d of wt){f(t,d*.504,d*.569,.224,.408,.03);let[m,x,p]=c(d*.711,.315,.023),g=ne(n,"Fog lamp");g.position.set(m,x,p),g.rotation.y=Math.PI-d*.323,It(g,ct,0,0,0,.076,.025),It(g,Fe,0,0,.013,.046,.008),Tp(g)}as(n,0,.659,-2.453,.092,Math.PI)}for(let d of wt){let x=function(p,g,y,_,M,S){Kt(n,p,te(28,A=>[_,M].map(b=>m(ye(g,y,A),b,S))))},m=(p,g,y)=>{let _=s?.376+.624*p:.55+.45*p,M=s?.903-.043*p+.014*Math.sin(Math.PI*p):.766+.013*Math.sin(p*Math.PI)-.025*p,S=s?.745-.061*Math.sin(p*Math.PI)+.009*p:.554+.084*p**1.7;return c(d*_,ye(S,M,g),y)};if(x(ft,0,1,-.05,1.04,.015),x(s?Wn:Fe,.008,.995,0,1,.019),s){x(i,.025,.974,.54,.925,.022),x(Fe,.033,.531,.18,.428,.023),x(Wn,.04,.49,.27,.29,.025),x(ft,.303,.311,.01,.99,.026);for(let p=0;p<3;p++)x(Wn,.038,.943,.58+p*.119,.61+p*.119,.026)}else{x(ct,.024,.855,.115,.88,.023);for(let p of[.195,.563]){let g=m(p,.495,.029),y=ne(n,"Headlamp");y.position.set(...g),y.rotation.y=Math.PI-d*(p<.3?.206:.44);let _=p<.3?.065:.061;It(y,Fe,0,0,0,_,.022),It(y,xe,0,0,.012,_*.83,.004);for(let M=0;M<18;M++){let S=M*Math.PI/9;B(y,Fe,Math.sin(S)*_*.574,Math.cos(S)*_*.574,.015,_*.134,_*.609,.003).rotation.set(.17,.12,-S)}It(y,ct,0,0,.018,_*.338,.006),qt(y,ri,0,0,.023,_*.25,_*.25,.012),Tp(y,_)}x(Z_,.837,.994,.095,.76,.025),x(ri,.018,.855,.045,.113,.031),x(pt,0,.994,.926,1,.028)}}}function Q_(){let n=kt(1024,512,(t,e,i)=>{let s=t.createLinearGradient(0,0,e,i);s.addColorStop(0,"#050609"),s.addColorStop(.76,"#202124"),s.addColorStop(1,"#101113"),t.fillStyle=s,t.fillRect(0,0,e,i),t.lineWidth=5,t.strokeStyle="#adb2b4",t.beginPath(),t.roundRect(4,4,e-8,i-8,21),t.stroke(),t.beginPath();for(let o=0;o<700;o++){let[a,l]=Ca(we*o/700);t.lineTo(35+l*.221,111+(1280-a)*.221)}t.closePath(),t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#ffffff",t.stroke();function r(o,a,l,c,h){t.save(),t.font="bold 160px Arial",t.textAlign="center";let u=t.measureText(o);t.translate(a,l),t.scale(c/u.width,h/u.actualBoundingBoxAscent),t.fillStyle="#030407",t.fillText(o,-4,4),t.fillStyle="#abafb3",t.fillText(o,1,2),t.fillStyle="#ffffff",t.fillText(o,0,0),t.restore()}r("WISCONSIN",512,94,528,63),r("HURYDW",629,373,708,243),r("ROAD AMERICA",512,478,492,47);for(let o of[210,814])for(let a of[54,458]){let l=t.createRadialGradient(o-4,a-6,2,o,a,17);l.addColorStop(0,"#f1f1ef"),l.addColorStop(.62,"#93969a"),l.addColorStop(1,"#0b0d10"),t.fillStyle=l,t.beginPath(),t.arc(o,a,17,0,Math.PI*2),t.fill(),t.fillStyle="#575757",t.fillRect(o-7,a-2,14,4)}});return n.name="Wisconsin Road America HURYDW",n}function Tp(n,t=.053){Ft(n,new es(t,.005,6,32),pt,0,0,.016)}function wp(n,t=!0){let e=new fe;e.name="2013 Passat SE";let i=ne(e,"Bodywork"),s=ne(e,"Glass"),r=he("Black pearl",n.color,.255,.69,{clearcoat:1,clearcoatRoughness:.107}),o=he("Stop lamps",11337744,.17,.23,{emissive:5701893,clearcoat:1}),a=Ft(e,new Me(2.57,5.92),J_,0,.02,0);a.name="Ground shadow",a.rotation.x=-Math.PI/2,$_(i,r),K_(i,s,r);for(let h of wt)j_(i,r,h,o);let l=wt.flatMap(h=>wt.map(u=>Sp(e,h,u*n.base/2)));for(let h of i.children)h.isGroup&&Wt(h);Wt(i);let c=_p(e,n,t,o);return{root:e,wheels:l,hide:[s],dash:c,brake(h){o.emissive.setHex(h?16715792:5701893)}}}var bn=1382432,In=12174282,Ep=4211530,Ap=new On({color:2308425,roughness:.21,metalness:.22,side:ze}),ty=new $t({transparent:!0,depthWrite:!1,map:kt(128,256,n=>{n.filter="blur(7px)",n.fillStyle="#000c",n.fillRect(14,19,100,218)})});function Is(n,t,e,i,s,r,o,a,l){return Ft(n,new uo(r,o,a,2,l),Ti(t),e,i,s)}function ey(n,t,e,i,s){let r=new fe,o=Math.sign(t);n.add(r),r.position.set(t,i,e);let a=(c,h,u,f)=>Ut(r,c,[o*f,0,0],[o*(f+u),0,0],h),l=Ft(r,new vi([[0,-.11],[i*.86,-.11],[i,-.086],[i,.086],[i*.93,.108],[i*.75,.116],[0,.11]].map(([c,h])=>new _t(c,h)),40),Ti(1250328));l.rotation.z=Math.PI/2,a(In,i*.69,.014,.108),a(bn,i*.6,.01,.122),a(In,i*.18,.025,.132);for(let c=0;c<s;c++){let h=c*2*Math.PI/s;B(r,In,o*.14,Math.cos(h)*i*.34,Math.sin(h)*i*.34,.018,i*.56,.042).rotation.x=h}return Wt(r),r}var ny={passat:[.76,.91,1.01,-1.17,1.72,-.31,.88,.772,.155,.22],atlas:[1.02,1.13,1.17,-1.26,2.37,-.5,2.04,.865,.108,.32],odyssey:[.78,1.01,1.11,-1.68,2.46,-.62,2.12,.846,.185,.16],element:[.89,1.02,1.02,-1.1,2.08,-.62,1.95,.914,.103,.42],camry:[.65,.84,.93,-1.15,1.62,-.33,.79,.761,.202,.16],tempo:[.63,.79,.85,-1.07,1.54,-.38,.78,.795,.165,.52],prizm:[.624,.77,.84,-1.013,1.44,-.384,.725,.784,.146,.117],crown:[.81,.86,.89,-1.07,1.43,-.55,.97,.873,.068,.18]},qn=(n,t,e)=>n+(t-n)*e;function En(n,t,e){let i=new Re,s=[],r=e[0].length;for(let o=1;o<e.length;o++)for(let a=1;a<r;a++){let l=o*r+a;s.push(l-r-1,l-r,l,l,l-1,l-r-1)}return i.setAttribute("position",new ce(e.flat(2),3)),i.setIndex(s),i.computeVertexNormals(),Ft(n,i,t)}var ls=(n,t)=>Array.from({length:n+1},(e,i)=>t(i/n));function Oa(n,t=.42,e=.12){return new On({color:n,roughness:t,metalness:e,side:ze})}var hr=Oa(bn),uh=Oa(Ep),iy=Oa(12109520,.16,.4),sy=Oa(16418074),ur=new $t({color:16120575,side:ze});function za(n,t=!0){if(n.id==="passat")return wp(n,t);if(t)return bp(n);let{id:e,name:i,width:s,height:r,base:o,radius:a}=n,l=s/2,c=n.length/2,h=e==="element",u=e==="atlas",f=e==="odyssey",d=e==="camry",m=e==="tempo",x=e==="crown",p=m||x,g=e==="passat",y=r>1.6,_=Oa(n.color,.24,.31),M=new fe,S=new fe,A=new fe,b=[];M.add(S,A);let[w,v,T,R,L,D,U,V,O,F]=ny[e],k=l*V,Y=y?.237:.164,it=q=>qn(v,T,(q-R)/(c-R)),ot=q=>q<R?qn(v,w,((R-q)/(R+c))**(x?1.2:1.8)):it(q),ut=q=>l-O*Math.max(0,1-(c-Math.abs(q))/(x?.23:.52))**2,At=a+.049,Bt=q=>Math.sqrt(Math.max(0,At**2-(Math.abs(q)-o/2)**2)),Yt=q=>Math.abs(Math.abs(q)-o/2)>At?Y:a+Bt(q);Ft(M,new Me(s+.63,n.length+.95),ty,0,.022,0).rotation.x=-Math.PI/2,B(S,bn,0,Y+.025,0,s-.56,.08,n.length-.14);let nt=new Set([...ls(44,q=>qn(-c,c,q)),R,L,-c,c]);for(let q of[-o/2,o/2]){for(let et of ls(24,W=>At*Math.cos(W*Math.PI)))nt.add(q+et);for(let et of[-1,1])nt.add(q+et*(At+.012))}let rt=[...nt].sort((q,et)=>q-et);for(let q of[-1,1]){let et=(Z,Vt,vt)=>[q*(ut(Z)-Vt),vt,Z],W=rt.map(Z=>{let Vt=Yt(Z),vt=ot(Z),I=vt-(x?.044:.083);return[et(Z,.25,Vt),et(Z,.017,Vt),et(Z,.006,qn(Vt,I,.17)),et(Z,.014,qn(Vt,I,.58)),et(Z,0,I),et(Z,.015,vt-.034),et(Z,.059,vt)]});En(S,hr,W.map(Z=>Z.slice(0,2))),En(S,h?uh:_,W.map(Z=>Z.slice(1,4))),En(S,_,W.map(Z=>Z.slice(3))),En(S,hr,rt.map(Z=>[et(Z,.25,Y),et(Z,.25,Yt(Z))]));for(let Z of[-o/2,o/2]){let Vt=h?.085:u?.047:.023;En(S,h?uh:u?hr:_,ls(28,vt=>{let I=vt*Math.PI;return[[0,.016],[.4,-.014],[1,.011]].map(([E,G])=>et(Z+(At+Vt*E)*Math.cos(I),G,a+(At+Vt*E)*Math.sin(I)))})),b.push(ey(M,q*(l-.125),Z,a,x?16:m?8:u?10:d?7:5))}let $=p?.54:y?.39:.32;En(S,h?uh:p||u?hr:_,rt.filter(Z=>Math.abs(Z)<o/2-At).map(Z=>[et(Z,.013,$-.04),et(Z,-.006,$),et(Z,.012,$+.032)]));for(let Z of[R+.23,F,...m?[]:[o/2-.32]]){let Vt=Math.abs(Z)>o/2-At?a+Bt(Z):Y+.07;En(S,hr,[[Z-.005,Z+.005].map(vt=>et(vt,-.002,Vt)),[Z-.005,Z+.005].map(vt=>et(vt,-.002,it(Z)-.061))])}for(let Z of m?[F-.16]:[F-.16,f?F+.17:o/2-.49])qt(S,bn,q*(l-.008),it(Z)-.135,Z,.017,.031,.102),Is(S,p||f?In:_,q*l,it(Z)-.126,Z,.039,.029,.169,.014);f&&B(S,bn,q*(l-.005),.952,1.61,.012,.026,.92);let Ct=R+(f?.59:.34),ht=it(Ct);Ut(S,bn,[q*(l-.088),ht,Ct],[q*(l+.075),ht+.094,Ct],.029),qt(S,h||p?bn:_,q*(l+.099),ht+.099,Ct,.134,.069,.092),qt(S,In,q*(l+.099),ht+.099,Ct+.057,.111,.051,.039)}let Et=q=>(1-q*q)*(x?.016:.038);for(let q of[-1,1]){let et=q>0;En(S,_,rt.filter(W=>et?W>=L:W<=R).map(W=>ls(16,$=>{let Ct=2*$-1;return[Ct*(ut(W)-.059),ot(W)+Et(Ct),W]})))}let jt=[0,.055,.27,.55,.78,.9,.96,1],Rt=r-.054,Qt=(q,et,W)=>{let $=qn(et?L:R,et?U:D,W)+(et?1:-1)*Math.sin(W*Math.PI)*(y?.044:.087);return[q*qn(ut(et?L:R)-.059,k,W),qn(it(et?L:R),Rt,W),$]};for(let q of[!1,!0]){let et=jt.map(W=>ls(16,$=>{let Ct=2*$-1,[ht,Z,Vt]=Qt(1,q,W);return[Ct*ht,Z+Et(Ct),Vt+(q?1:-1)*(1-Ct*Ct)*Math.sin(Math.PI*W)*.071]}));En(A,Ap,et),En(A,_,et.slice(-2).map(W=>W.map(([$,Ct,ht])=>[$,Ct,ht+(q?.003:-.003)])))}En(A,_,ls(12,q=>ls(16,et=>{let W=2*et-1;return[k*W,Rt+Et(W)+Math.sin(q*Math.PI)*(r-Rt-Et(0)),qn(D,U,q)]})));for(let q of[-1,1]){let et=jt.map($=>{let[Ct,ht,Z]=Qt(q,!1,$),[,Vt,vt]=Qt(q,!0,$),I=(st,Q=0)=>[Ct+q*Q,qn(ht,Vt,(st-Z)/(vt-Z)),st],E=F-.068*$,G=y?qn(L-.22,U-.13,$):qn(L-.46,U-.16,$),J=[I(Z),I(Z+.069),I(E-.048),I(E+.048)];if(y||x){let st=h?1.05:x?.71:1.27;J.push(I(st-.04),I(st+.04))}return J.push(I(Math.max(J.at(-1)[2]+.035,G)),I(vt)),J});for(let $=1;$<et[0].length;$++){let Ct=$===1||$===et[0].length-1;En(A,Ct?_:$%2?hr:Ap,et.map(ht=>ht.slice($-1,$+1)))}let W=h||m?bn:In;for(let $ of[et[0],et.at(-1)])Ut(A,W,$[0],$.at(-1),.012);for(let $=1;$<jt.length;$++)for(let Ct of[0,-1])Ut(A,_,et[$-1].at(Ct),et[$].at(Ct),.019);if(u||f){Ut(A,bn,[q*(k-.09),r+.037,D+.1],[q*(k-.09),r+.037,U-.11],.024);for(let $ of[D+.13,U-.14])B(A,bn,q*(k-.09),r,$,.058,.107,.085)}}let ke=new $t({color:9965852,side:ze});for(let q of[-1,1]){let et=q>0,W=et?T:w,$=ut(c),Ct=(vt,I,E=0)=>[vt,I,q*(c+E)];En(S,_,ls(16,vt=>{let I=2*vt-1;return[Ct(I*($-.017),Y),Ct(I*$,W-(x?.044:.083)),Ct(I*($-.015),W-.034),Ct(I*($-.059),W+Et(I))]}));let ht=Y+(x?.21:.134);if(!x)for(let vt of[-1,1])En(S,h?uh:_,ls(10,I=>{let E=c-.38*I,G=ut(E),J=ht;return[[vt*(G-.012),J-.115,q*E],[vt*(G+.012),J-.079,q*E],[vt*(G+.013),J+.082,q*E],[vt*(G-.008),J+.129,q*E]]}));if(Is(S,x?In:h?Ep:_,0,ht,q*(c-.112),s-O*.68,x?.141:.247,.327,Math.min(.119,O*.76)),(p||h)&&Is(S,bn,0,ht,q*(c-.062),s-O*.58,.052,.246,.024),!et){let vt=x?.258:u?.267:h?.205:m?.059:f?.118:.149,I=$*(x?.92:u?1.17:f?.86:d?.73:.98),E=W-.127;if(Is(S,bn,0,E,-c-.007,I,vt,.043,.02),x){for(let J=-10;J<=10;J++)B(S,In,J*.041,E,-c-.033,.012,vt,.015);Ut(S,In,[0,W,-c+.11],[0,W+.105,-c+.11],.01)}let G=x?2:u?3:g?4:1;for(let J=0;J<G;J++)B(S,In,0,E+vt*(G===1?.32:J/(G-1)-.5),-c-.035,I,u||f?.036:.014,.012);Is(S,bn,0,ht,-c-.05,s*(g?.79:d?.52:.64),u?.144:.088,.031,.015);for(let J of[-1,1])B(S,In,0,ht+J*.017,-c-.068,s*.46,.005,.01)}for(let vt of[-1,1]){let I=et?h?.83:d?.31:f?.38:u?.39:m?.32:.45:u?.585:d?.37:f?.435:.49,E=et?f?.22:m?.119:.165:u||h||x?.174:d?.104:.126,G=x||h||u||m?0:d||f?.065:.03,J=x?.075:g||d?.33:.218,st=(Q,zt,Mt,Gt)=>{let Zt=[[I*$,0,0],[$-.04,0,.75],[$+.009,.043,.87],[ut(c-J)+.004,J,1]];En(S,Q,Zt.map(([mt,Pt,ie])=>[zt,Mt].map(Jt=>[vt*(mt+Gt*ie),W-.054+G*(ie-.6)-E*Jt*(ie===1?.58:1),q*(c-Pt+Gt)])))};if(st(hr,-.069,1.07,.009),st(et?ke:iy,0,1,.014),et&&u?(st(ur,.24,.38,.018),st(ur,.62,.73,.018)):et&&f?st(ur,.14,.48,.018):!et&&g?st(ur,.72,.82,.018):st(et?ur:sy,et?.56:.88,et?.73:1,.018),et){if(h){let Q=Qt(vt,!0,.03),zt=Qt(vt,!0,.91);Ut(A,ke,Q,zt,.071),Ut(A,ur,Qt(vt,!0,.35),Qt(vt,!0,.48),.073)}if(x)for(let Q of[.55,.7,.85])B(S,In,vt*$*Q,W-.135,c+.024,.012,.171,.016);(u||vt<0)&&Ut(S,bn,[vt*l*.6,Y,.95*c],[vt*l*.6,Y,c+.052],.046),B(S,11733261,vt*l*.66,ht,c+.054,.16,.026,.013)}else for(let Q of[.24,.68]){let zt=vt*$*qn(I,.95,Q);Is(S,ur,zt,W-.109+G*(Q-.6),-c-.022,$*(1-I)*.344,E*.49,.025,.012)}}let Z=u||g?"VW":h||f?"H":p?"Ford":"T",Vt=W-.123;qt(S,In,0,Vt,q*(c+.046),.076,.055,.019),pe(S,Z,"#15171a","transparent",0,Vt,q*(c+.067),.108,.064).rotation.y=et?0:Math.PI}(u||f||g)&&Is(S,In,0,T-.202,c+.027,ut(c)*(u?1.84:.95),u?.035:.017,.023,.008),(m||d)&&B(S,ke,0,T-.11,c+.008,ut(c)*.94,.083,.037),y&&(Is(A,_,0,Rt+.009,U+.063,k*2,.059,.19,.025),Ut(A,bn,[0,T+.065,L+.047],[.47,T+.104,L+.033],.014)),B(A,ke,0,Rt-.021,U+.065,.35,.024,.026);let P=T-.314;return B(S,bn,0,P,c+.059,.395,.18,.025),pe(S,n.plate||"WI  "+n.year,"#18253c","#f5f5ef",0,P,c+.074,.36,.146),pe(S,i.split(" ").slice(1).join(" ").toUpperCase(),"#ffffff","transparent",-.46,T-.25,c+.018,x?.48:.259,.046),Wt(S),Wt(A),{root:M,wheels:b,hide:[A],brake(q){ke.color.setHex(q?16724004:8918048)}}}var Vi=14337706,Ri=11704448,cs=16772305,li=3157810,ka=15308089;function ry(n,t){let e=(i,s,r,o,a,l)=>B(n,l,i,a/2,s,r,a,o);for(let[i,s,r,o]of Ju)e(i,s,r,o,5.5,Math.abs(i)<5?Vi:Ri);B(n,Ri,-11,5.925,-28,114,.85,48),B(n,Ri,-11,7.275,-38,114,1.85,28);for(let i of[-1,1])for(let s=0;s<5;s++){if(s===1)continue;let r=i>0?46.05:-72.55,o=-6-s*10;B(n,Vi,r,i>0?3.15:5,o,.24,i>0?6.3:10,1.05),s!==0&&(B(n,li,r+i*.16,1.28,o-3,.15,2.55,2.35),B(n,cs,r+i*.34,2.73,o-3,.53,.14,2.66))}for(let i=0;i<8;i++){let s=40-i*13;B(n,Vi,s,4,-52.12,.73,8,.34),B(n,li,s-3,1.36,-52.08,2.5,2.72,.18),B(n,cs,s-3,2.86,-52.29,2.8,.18,.62)}B(n,11439475,-61,8.75,-27,23,6.5,54),B(n,Vi,-41,6.8,-27,14,2.6,44);for(let i=0;i<4;i++)B(n,Vi,0,4+i*.48,-3.96,29,.14,.1);B(n,Vi,0,7.65,-2,10,7.9,5),B(n,cs,0,11.62,-2,10.2,.22,5.2);for(let i of[-1,1]){let s=i*24;e(s,-3,20,4,8.1,Vi),B(n,cs,s,8.1,-3,20.2,.22,4.1);for(let o=-1;o<=1;o++){let a=s+o*6.4;B(n,9465689,a,4,-.94,5.45,6.3,.17),B(n,Vi,a,4,-.83,4.77,5.6,.14),B(n,13138754,a+2.98,4,-.89,.52,6.35,.24),B(n,cs,a+2.98,4,-.7,.2,1.2,.22)}pe(n,i<0?"Take Five":"ZAFFIRO\u2019S","#302f32","#ead4ac",s,5.3,.12,4,1.3),i<0&&pe(n,"SuperScreen DLX","#341c21","#d7bfa4",s,7.63,-.64,7,.84),B(n,9451564,s,.53,-.24,13,1,.7);for(let o=0;o<7;o++){let a=s+(o-3)*1.77;B(n,cs,a,2.2,-.28,1.72,2.5,.54),B(n,li,a,2.2,.01,1.43,2.09,.07);let l=t[(i<0?0:7)+o];Ft(n,new Me(1.32,1.98),new $t({map:l}),a,2.2,.06),Ut(n,li,[a,3.6,-.9],[a,3.8,.21],.045),qt(n,li,a,3.77,.21,.18,.09,.18)}for(let o=0;o<3;o++)B(n,Ri,i*4,7+o*1.4,.56,2,.28,.16);for(let o=0;o<6;o++)qt(n,o%2?6584631:4413483,i*(6+o*1.32),.62,-.9,.95,.48+o%3*.23,1);let r=i*5.6;Ut(n,li,[r,.12,5],[r,6,5],.09),Ut(n,li,[r,.12,5],[r,.94,5],.19),qt(n,cs,r,6.13,5,.35,.49,.35),qt(n,li,r,6.62,5,.1,.12,.1),Ut(n,Ri,[i*4,0,1.6],[i*4,.85,1.6],.56),qt(n,6320184,i*4,.98,1.6,.66,.4,.66),B(n,cs,i*3.65,2.55,.63,.3,1.2,.22);for(let o of Zu)Ut(n,li,[i*o,0,3.7],[i*o,3.1,3.7],.054),pe(n,"\u267F","white","#153675",i*o,2.72,3.79,.48,.68)}for(let i of[-1,1])for(let s=0;s<5;s++){let r=i*(6+s*1.56);B(n,3030336,r,1.69,-3.89,1.49,3.31,.12),B(n,Ri,r,1.44,-3.79,1.51,.065,.1)}B(n,cs,0,5.28,1.54,13.6,1.72,4.35),B(n,ka,0,5.28,3.75,13.4,1.49,.12);for(let[i,s,r,o,a]of[["MARCUS",10.21,.61,5.6,1.32],["SOUTH",8.78,.61,5.6,1.65],["SHORE",7.4,.61,5.6,1.65],["CINEMA",5.28,3.84,5.7,1.47]]){let l=kt(768,192,(c,h,u)=>{c.textAlign="center",c.font="900 167px Arial",c.shadowColor="#362222",c.shadowBlur=8,c.shadowOffsetY=10,c.shadowOffsetX=6,c.fillStyle=i==="CINEMA"?"#fff9e9":"#c52123",c.fillText(i,h/2,150,h-24)});Ft(n,new Me(o,a),new $t({map:l,transparent:!0}),0,s,r)}}function Rp(n){let t=af(n),e=new fe,i=qe(712);n.add(e),n.children.find(f=>f.isDirectionalLight).position.set(-85,120,80),B(e,7833670,0,-.3,0,1800,.45,1800);let s=kt(512,512,(f,d,m)=>{f.fillStyle="#898681",f.fillRect(0,0,d,m);for(let x=0;x<62e3;x++)f.fillStyle=x%2?"#241f2530":"#fff6e42a",f.fillRect(i()*d,i()*m,2,2);for(let x=0;x<13;x++){let p=i()*d,g=i()*m;f.strokeStyle="#39333088",f.lineWidth=1+i()*2,f.beginPath(),f.moveTo(p,g);for(let y=0;y<22;y++)f.lineTo(p+=i()*15-6,g+=i()*12-2);f.stroke()}});s.wrapS=s.wrapT=_n,s.repeat.set(1/18,1/18);let r=new Zr(rs.map(([f,d])=>new _t(f,-d)));Ft(e,new fa(r),new ti({map:s})).rotation.x=-Math.PI/2;let o=15657178,a=new $t({map:kt(256,128,f=>{f.filter="blur(7px)",f.fillStyle="#241e1acc",f.fillRect(9,9,238,110)}),transparent:!0,depthWrite:!1});function l(f,d,m,x,p){Ft(e,new Me(x,p),a,f,d,m).rotation.x=-Math.PI/2}l(.85,.137,1.68,15,4.4);for(let f of[-1,1])l(f*24,.122,.95,16,2.65),l(f*5.6,.136,5,1.02,.87),l(f*10,.122,0,9,3);for(let f=0;f<rs.length;f++){let[d,m]=rs[f],[x,p]=rs[(f+1)%rs.length];B(e,Ri,(d+x)/2,.06,(m+p)/2,Math.hypot(x-d,p-m),.18,.26).rotation.y=Math.atan2(m-p,x-d)}for(let[f,d,m,x]of Ia)B(e,Ri,f,.055,d,m,.18,x),B(e,8557133,f,.15,d,m-.45,.04,x-.45);for(let f of[-1,1]){B(e,Vi,f*21,.052,1.68,26,.13,5),B(e,ka,f*21,.09,4.22,26,.17,.14);for(let d=0;d<=6;d++)B(e,ka,f*(8+d*4),.006,7.5,.13,.012,6.3);for(let d=0;d<12;d++)B(e,ka,f*(8.83+d*.015),.008,4.8+d*.48,1.8,.012,.094).rotation.y=f*.6}B(e,Vi,0,.06,3,16,.14,6),B(e,ka,0,.07,6,16,.16,.17);for(let f=0;f<5;f++){let d=34+f*18;for(let m=-65.5;m<=26;m+=3)d+6>80-m*.56||Math.abs(m)<5||(B(e,o,m,.004,d,.098,.008,11).rotation.y=-.31)}for(let[f,d,m]of[[-215,-86,-40],[-215,-86,-22],[-215,-86,-4],[-215,-86,14],[-121,-86,76],[-121,-86,94],[-121,-86,112]]){for(let x=f;x<=d;x+=3)B(e,o,x,.004,m,.093,.008,11);B(e,o,(f+d)/2,.005,m,d-f,.01,.1)}for(let[f,d]of Pa){Ut(e,Ri,[f,0,d],[f,.92,d],.33),Ut(e,li,[f,.9,d],[f,11,d],.093),B(e,li,f,11,d,2.7,.1,.1);for(let m of[-1,1])B(e,li,f+m*1.18,11,d,.75,.27,.52);B(e,6512990,f+3.7,.009,d-3.45,10.1,.007,.13).rotation.y=.75}for(let[f,d,m,x]of Yu){let{root:p}=za({...oo(m),color:x},!1);p.position.set(f,0,d),p.rotation.y=(m%2?Math.PI:0)+(d>20?-.31:0),n.add(p)}let c=Array.from({length:14},(f,d)=>cp(d));ry(e,c),lp(e,c),n.userData.updateDoors=ap(n);let h=[];function u(f,d){h.push({x:f,z:d,h:6+i()*11,tint:.75+i()*.35})}for(let f=0;f<180;f++)u(i()*340-252,-73-i()*11),u(24-f*.55,78+f*.31+i()*14),u(129+i()*25,i()*360-180);for(let f=0;f<35;f++)u(71+i()*5,i()*102-62);for(let f=0;f<8;f++)u(-110-f*14,35);of(n,h,()=>0);for(let f of[96,116]){B(e,8618627,f,-.05,0,17,.12,850);for(let d=-200;d<200;d+=11)B(e,o,f,.02,d,.15,.02,4)}for(let f=0;f<4;f++)B(e,Ri,-170-f*38,4,101,32,8,43);return B(e,Ri,-256,5,0,36,10,135),Wt(e),t}var Cp=16740352,pn=1119519,_f=4212304;function Ip(n=!1,t=!1,e=16740352){let i=new fe,s=new fe,r=new fe;i.add(s,r);let o=n?.43:.92;for(let l of[-1,1]){let c=l*.135,h=[c,n?.13:.51,n?.25:.042],u=[c,.09,n?-.21:l*.08];Ut(s,pn,[c,o,0],h,.104),Ut(s,pn,h,u,.087),qt(s,_f,...h,.101,.107,.108),B(s,pn,c,.067,u[2]+.046,.17,.125,.31),B(s,e,c,.044,u[2]+.046,.176,.022,.317)}let a=new fe;a.position.y=o,i.add(a),a.rotation.x=n?.32:.015,qt(a,pn,0,.209,0,.245,.345,.162),qt(a,e,0,.36,0,.269,.214,.179),B(a,pn,0,.15,0,.436,.068,.31);for(let l of[-1,1]){let c=[l*.242,.418,0],h=[l*.307,.16,.107],u=[l*.127,.125,.27];if(n&&(h[1]=.237,h[2]=.23,u[1]=.13,u[2]=.44),t&&l===1){r.position.set(...c),a.add(r),Ut(r,e,[0,0,0],[.24,.08,0],.082),Ut(r,pn,[.24,.08,0],[.32,.375,.05],.065),qt(r,e,.32,.402,.05,.068,.105,.07);continue}Ut(a,e,c,h,.083),qt(a,e,...c,.089,.089,.092),Ut(a,pn,h,u,.071),qt(a,pn,...u,.073,.069,.09)}qt(a,pn,0,.561,0,.126,.12,.12),qt(a,e,0,.719,.014,.166,.192,.175),qt(a,pn,0,.724,.052,.17,.115,.168),qt(a,2576489,0,.743,.082,.151,.065,.145),qt(a,e,0,.623,.094,.137,.064,.111);for(let l of[-1,1])qt(a,pn,l*.16,.703,0,.037,.08,.073);return B(a,pn,0,.898,.018,.055,.024,.126),n&&(B(a,_f,0,.114,.5,.285,.13,.28),Ut(a,pn,[0,.11,.55],[0,.11,.79],.056)),Wt(s),Wt(a),Wt(r),{g:i,arm:r,body:a}}function Pp(n,t,e){let i=e.id==="redbull"?1061783:Cp,s=new fe;rr(s,de(Hn,sf)),n.add(s);let r=Ip(!1,!0,i);s.add(r.g);let o=new fe;s.add(o),Ut(o,pn,[0,.1,0],[0,2.16,0],.028),B(o,pn,0,2.22,0,1.17,.81,.07);let a=[(e.number||81)+"  PIT","STOP","GO"].map((u,f)=>pe(o,u,"#fff",["#dc5300","#c91319","#008e46"][f],0,2.22,.04,1.04,.65)),l=new fe;s.add(l),B(l,_f,0,.05,-2.82,.45,.09,.86),Ut(l,pn,[0,.075,-3.07],[.5,1.02,-4.23],.047);for(let u of[-.24,.24])Ut(l,pn,[u-.055,.104,-3],[u+.055,.104,-3],.106);let c=B(l,Cp,0,.08,-2.54,.38,.06,.24),h=t.wheels.map(u=>{let f=Ip(!0,!1,i),d=u.clone(),{x:m,z:x}=u.position,p=Math.sign(m);return f.g.rotation.y=-p*Math.PI/2,s.add(f.g,d),{crew:f,spare:d,wheel:u,x:m,z:x,side:p}});return u=>{if(u.flight){s.visible=!1;return}let f=u.player,d=Vn(f.s)-Hn,m=u.service;if(s.visible=u.inPit&&Math.abs(d)<175,!s.visible){for(let{wheel:y,x:_,z:M}of h)y.position.set(_,y.position.y,M);return}let x=u.serviced?Ie(d/5):0,p=u.serviced?1:Ie((m-3.15)/.85);r.g.position.set(.63+1.96*p,0,-4.4),r.arm.rotation.z=p?1.15:m?.64:Math.sin(u.time*7)*.85+.44,o.position.set(2.58*p,0,-4),a.forEach((y,_)=>y.visible=_===(p>.95?2:m?1:0));let g=Ie((m-.08)/.44)*(1-Ie((m-3.1)/.46));t.root.position.y+=g*.14,c.position.y=.08+g*.14,l.position.x=2.57*Ie((p-.32)/.68),l.position.z=(u.spec.year?2.54-u.spec.length/2:0)-.58*(1-Ie(m/.25)+Ie((m-3.41)/.25));for(let{crew:y,spare:_,wheel:M,x:S,z:A,side:b}of h){let w=Ie((m-.65)/.74),v=u.serviced?1:Ie((m-1.39)/.84),T=Ie((m-2.23)/.78),R=w-T;y.g.position.set(b*(1.64+.58*R+.66*p),0,A+.06),y.body.rotation.x=.32+.19*R-.24*p,M.position.x=S+b*.66*R;let L=1.02*Math.min(v,1-v);M.position.z=A+Math.sign(A)*(v<.5?L:-L),_.position.set(S+b*.66,M.position.y+.14*g,A+Math.sign(A)*(v<.5?L-1.02:1.02-L)),_.rotation.x=v*2.76,_.visible=x<.9}}}var fr=1800,yf=we/fr;function Dp(n,t,e){let i=Array.from({length:fr},(s,r)=>{let o=Math.abs(de(r*yf).k);return Math.min(n,Math.sqrt(t/(o+1e-4)))});for(let s=fr*2-1;s>=0;s--)i[s%fr]=Math.min(i[s%fr],Math.sqrt(i[(s+1)%fr]**2+yf*2*e));return s=>i[Math.floor(cn(s)/yf)%fr]}var oy=Dp(91,54,22),dr=n=>1+[22,32,43,53,63,74,84].filter(t=>n>t).length;function yo(n){let t=dr(n);return se((n-[0,22,32,43,53,63,74,84][t-1])/(t===1?22:10),0,1)}function Ps(n){let t=Math.floor(n*1e3);return Math.floor(t/6e4)+":"+String(Math.floor(t/1e3)%60).padStart(2,"0")+"."+String(t%1e3).padStart(3,"0")}function Lp(n,t,e){return{s:n,x:t,pace:e,v:0,side:0,skid:0,slip:0,steer:0,finish:0,braking:!1,wear:0,damage:0,crash:0,cooldown:0,surface:""}}function Up(n,t,e){n.cooldown>0||(n.impactSide=t,n.cooldown=1.6,n.damage=se(n.damage+e*.27,0,1),n.wear=se(n.wear+e*.07,0,1),n.v*=1-.66*e,n.side=-t*Math.min(n.v*.65,3+e*6),n.slip=n.skid=0,n.crash=e>.55?1.35:0)}var ay={easy:{follow:.9,stability:5,slide:.23},normal:{follow:.6,stability:4.5,slide:.65},hard:{follow:0,stability:0,slide:1}};function ly(n,t){let e=Math.abs(n.x),i=ii(n.s),s=a=>se(.5+(e-a)/t.width,0,1),r=s(i),o=r&&ao(cn(n.s),Math.sign(n.x))?s(11):0;return n.surface=o>.5?"Gravel":r>.5?"Grass":"",{loose:r,gravel:o,grip:1-.48*r-.18*o}}function cy(n,t,e,i,s,r,o,a,l){let{loose:c,gravel:h}=a,u=(1-.19*n.wear)*a.grip,f=!!r.year,d=n.v,m=(f?12*r.grip+9e-4*d*d:31+.009*d*d)*u,x=t*d*d*Math.cos(l)/se(1-n.x*t,.75,1.35),p=Math.min(d*d*.42/r.base,f?15:o.follow?37+.004*d*d:40+.009*d*d),g=o.follow*x-o.stability*n.side,y=se(n.steer*p+g,-p,p),_=m*(i?.92:1),M=se(y,-_,_),S=n.steer*Math.min(1,d*d*.42/(r.base*_));Jc(n,S,e,i,o.slide,s);let A=se(M+d*n.slip*.85,-m,m),b=Math.max(0,Math.abs(y)-_),w=(c*.35+h*.48)*Math.max(0,d-4);n.v=Math.max(0,d-s*(w+b*.09+Math.abs(n.slip)*d*.24));let v=se(l+(A-x)*s/Math.max(d,1),-1.24,1.24);n.side=n.v*Math.sin(v),n.x+=n.side*s,n.wear=Math.min(1,n.wear+n.v*s/we*(.115+.003*Math.abs(A)+.46*Math.abs(n.slip)+.014*b+c*.47));let T=Math.sign(n.x),R=Mn(n.s,T)-r.width/2-.12;if(Math.abs(n.x)>R){let L=se((Math.abs(n.side)+n.v*.23)/22,.09,1);Up(n,T,L),n.x=T*(R-.08),n.side*T>0&&(n.side=0)}}var fh=class{constructor(t,e=dn,i="normal"){this.brokenMarkers=new Map,this.difficulty=i,this.spec=e,this.target=e.year?Dp(e.top*.94,11*e.grip,11*e.braking):oy,this.race=t,this.pitRequested=!1,this.inPit=!1,this.service=0,this.serviced=!1,this.stops=0,this.player=Lp(t?-64:0,t?nr:0,1),this.bots=t?Array.from({length:7},(s,r)=>Lp(-(r+1)*8,r%2?nr:-nr,.962-r*.024)):[],this.time=0,this.splits=[],this.lapStart=0,this.last=0,this.flash=""}togglePit(){this.inPit||(this.pitRequested=!this.pitRequested)}get rank(){return this.bots.filter(t=>this.ended?t.finish&&t.finish<this.player.finish:t.s>this.player.s).length+1}get lap(){return this.splits.length+1}get ended(){return!!this.player.finish}update(t,e){if(this.ended)return;this.time+=t;let i=this.player,s=i.s,r=this.spec,o=!!r.year,{k:a,dir:l}=de(i.s),c=e.gas&&!e.brake,h=Vn(i.s);i.cooldown=Math.max(0,i.cooldown-t),i.crash=Math.max(0,i.crash-t),fp(this,h),i.braking=!!e.brake;let u=this.inPit?{grip:1}:ly(i,r),f=Math.asin(se(i.side/Math.max(i.v,.1),-.95,.95)),d=(.65+.35*u.grip)*r.power*(1-.79*(i.v/r.top)**2)*(1-.32*i.damage),m=u.grip*(o?13*r.braking:30+5*i.v/93)*(1-.22*i.wear),x=i.crash?-12:c?d:e.brake?-m:o?-1.15-i.v*.02:-3.7-i.v*.035;i.v=se(i.v+(x-l.y*10)*t,0,r.top*(1-.195*i.damage)),i.steer+=((i.crash?0:e.steer)-i.steer)*(1-Math.exp(-t*9)),this.inPit?(i.surface="",i.slip=i.skid=0,dp(this,h,t)):cy(i,a,c,e.brake,t,r,ay[this.difficulty],u,f);let p=this.inPit?i.v:Math.sqrt(Math.max(0,i.v*i.v-i.side*i.side));i.s+=p*t/se(1-i.x*a,.75,1.35),this.inPit||hp(this);for(let[g,y]of this.bots.entries()){let _=y.s-i.s,M=y.pace+se(-_*11e-5,-.045,.055),S=this.target(y.s)*M;y.braking=y.v>S+.1;let A=o?r.power*(.91-g*.014-.72*(y.v/r.top)**2):14.1-g*.26-.0012*y.v*y.v;y.v+=se(S-y.v,-(o?12*r.braking:26)*t,A*t);let b=o?oo(g,r):dn,w=ii(y.s)-b.width/2-.07,v=(g%2?2.25:-2.25)+Math.sin(y.s*.01+g*1.1)*.93;for(let D of[i,...this.bots]){if(D===y)continue;let U=D.s-y.s;U>0&&U<19&&Math.abs(D.x-y.x)<2.42&&(v=se(D.x+(y.x>=D.x?3:-3),-w,w),U<6&&(y.v=Math.min(y.v,D.v)))}y.x+=se(v-y.x,-3.8*t,3.8*t),y.s+=y.v*t,y.s>=3*we&&!y.finish&&(y.finish=this.time-(y.s-3*we)/y.v);let T=i.x-y.x,R=cn(i.s-y.s+we/2)-we/2,L=(r.width+b.width)/2+.04;if(!(this.inPit&&h>=-530&&h<=512)&&Math.abs(T)<L-.02&&Math.abs(R)<(r.length+b.length)/2-.16){let D=T<0?-1:1;!this.inPit&&Math.abs(i.v-y.v)>10&&Up(i,-D,Math.min(1,Math.abs(i.v-y.v)/34)),y.x=se(y.x-D*(L-Math.abs(T)),-w,w),i.x=y.x+D*L,R<0&&i.v>y.v&&(i.v=Math.max(y.v,i.v-4))}}if(s<0&&i.s>=0&&(this.lapStart=this.time-t*i.s/(i.s-s)),i.s>=this.lap*we){let g=this.time-t*(i.s-this.lap*we)/(i.s-s);this.last=g-this.lapStart,this.splits.push(this.last),this.lapStart=g,this.race&&this.splits.length===3&&(i.finish=g)}}};var De=he("Carbon composite",1579552,.37,.33),mn=he("Matte black",658449,.66),ci=he("Titanium",8422801,.27,.75),vo=he("Signal yellow",16763909,.23,.27),Ls=he("Racing red",15928370,.24,.25),vf=he("Carbon twill",16777215,.39,.36,{map:kt(256,256,n=>{for(let t=-1;t<65;t++)for(let e=-2;e<64;e++)n.fillStyle=(t+e)%4<2?"#18191e":"#2c3036",n.fillRect(t*4,e*4,4,4)})}),Np=he("Slick compound",2236967,.84,0,{map:kt(256,256,n=>{let t=qe(891);for(let e=0;e<256;e++){let i=188+38*t();n.fillStyle="rgb("+i+","+i+","+i+")",n.fillRect(0,e,256,1)}})});function Va(n,t,e,i,s){n.fillStyle=s,n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fill()}function Fp(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),Va(n,0,0,142,"#ffcb00");let s=new Path2D("M-264 7 Q-230 28 -201 -3 L-169 -20 Q-155 -70 -104 -74 L-38 -60 Q12 -78 67 -73 L119 -98 L174 -94 L224 -132 L207 -111 L149 -74 L106 -70 L149 -55 L195 -68 L247 -110 Q298 -104 322 -146 Q322 -106 255 -96 L212 -45 L138 -21 L93 14 L28 24 L-24 13 L-3 46 L-22 81 L-65 119 L-103 119 L-91 100 L-47 60 L-57 40 L-102 61 L-144 67 L-200 45 L-181 25 Q-230 49 -264 7 Z");n.lineWidth=8,n.strokeStyle="#ffd84d",n.stroke(s),n.fillStyle="#ed0035",n.fill(s),n.fillStyle="#ffdf55",n.fillRect(-168,12,14,6),n.restore()}function Mf(n,t,e){let i=n.id==="redbull",s=kt(1536,512,(r,o,a)=>{r.fillStyle=i?"#1032a0":t?"#ff7100":"#10131a",r.fillRect(0,0,o,a),r.save(),e>0&&(r.translate(o,0),r.scale(-1,1)),i?(r.fillStyle="#081952",r.fill(new Path2D("M0 400 Q430 435 1536 122 L1536 512 H0Z")),r.fillStyle="#ed0036",r.fill(new Path2D("M0 445 Q510 480 1536 137 Q568 506 0 497 Z")),t&&(r.save(),r.translate(608,221),r.scale(1.27,.73),Fp(r,0,0,1.33),r.restore())):(r.fillStyle=t?"#12151b":"#ff7100",r.fill(new Path2D(t?"M0 493 Q613 401 1536 52 V512 H0Z":"M0 0 H1536 V356 Q878 146 0 108Z")),r.strokeStyle="#31dfce",r.lineWidth=10,r.stroke(new Path2D(t?"M0 493 Q613 401 1536 52":"M0 108 Q878 146 1536 356")),t&&(r.save(),r.translate(0,69),r.scale(1,.64),Va(r,415,185,105,"#e81724"),Va(r,553,185,105,"#ffbe08"),r.fillStyle="#ff6711",r.beginPath(),r.arc(415,185,105,-.855,.855),r.arc(553,185,105,2.287,3.997),r.fill(),r.restore())),r.restore(),r.textAlign="center",r.textBaseline="middle",r.fillStyle="white",t?(r.font="italic 1000 166px Arial",r.fillStyle=i?"#ffffff":"#12151b",r.fillText(n.number,e<0?1017:519,123)):(r.font=i?"bold 171px Arial":"italic bold 156px Arial",r.fillText(i?"O R A C L E":"McLaren",e<0?542:994,254,749))});return he(n.team+" graphics",16777215,i?.235:.31,.29,{map:s,clearcoat:i?.98:.58,clearcoatRoughness:.14})}function Bp(){let n=kt(768,768,t=>{t.translate(384,384),t.strokeStyle="#ffcf16",t.lineWidth=6;for(let e of[276,338])t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke();t.fillStyle="#ffcf16",t.textAlign="center",t.font="italic bold 47px Arial";for(let e of["P I R E L L I","P   Z E R O"]){t.save(),t.rotate(-(e.length-1)*.057);for(let i of e)t.fillText(i,0,-291),t.rotate(.114);t.restore(),t.rotate(Math.PI)}});return new $t({map:n,transparent:!0,depthWrite:!1})}function Op(n){let t=n.id==="redbull",e=kt(384,1536,i=>{i.fillStyle=t?"#1235a8":"#ff7100",i.fillRect(0,0,384,1536),i.fillStyle=t?"#ffca00":"#181a23",i.fill(new Path2D("M0 0 H384 V412 L192 554 L0 412 Z")),i.textAlign="center",i.textBaseline="middle",i.fillStyle=t?"#e60132":"#ff7600",i.font="bold italic 96px Arial",i.fillText(t?"Red Bull":"McLaren",192,270,338),i.fillStyle=t?"#fff":"#13151d",i.font="italic bold 315px Arial",i.fillText(n.number,192,806,350),i.font="bold 96px Arial",i.fillText(t?"ORACLE":"OKX",192,1145,339),t?Fp(i,184,1360,.47):(Va(i,142,1366,73,"#ec1029"),Va(i,241,1366,73,"#ffcf11"))});return he("Nose graphics",16777215,.27,.22,{map:e,clearcoat:.65})}var hy=kt(64,64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ff3018bf"),t.addColorStop(1,"#ff000000"),n.fillStyle=t,n.fillRect(0,0,64,64)}),uy=new $t({map:kt(128,256,(n,t,e)=>{n.fillStyle="black",n.filter="blur(6px)",n.fillRect(15,22,98,212)}),transparent:!0,opacity:.68,depthWrite:!1});function dh(n,t,e,i=!1,s=null){let r=e.map(([c,h,u,f,d])=>new N(h,u,c)),o=new yi(r),a=new yi(e.map(([c,h,u,f,d])=>new N(f,d,c))),l=c=>Math.sign(c)*Math.abs(c)**.72;for(let c of wt){let h=te((e.length-1)*(i?4:1),x=>{let{x:p,y:g,z:y}=o.getPoint(x),_=a.getPoint(x);return te(i?18:7,M=>{let S=(M-.5)*Math.PI;return[p+c*_.x*l(Math.cos(S)),g+_.y*l(Math.sin(S)),y]})}),f=Kt(n,s?.(c)||t,h).geometry.attributes.uv,d=e[0][0],m=e.at(-1)[0]-d;for(let x=0;x<h.length;x++)for(let p=0;p<h[0].length;p++){let g=(h[x][p][2]-d)/m,y=p/(h[0].length-1);t.name==="Nose graphics"?f.setXY(x*h[0].length+p,.5-c*Math.min(.5,(1-y)*1.44),g):f.setXY(x*h[0].length+p,c<0?g:1-g,y)}}}var fy=Bp();function dy(n,t,e,i){let s=e>0,r=s?.411:.323,o=ne(n,(t<0?"Left":"Right")+(s?" rear":" front"));o.position.set(t*(1.003-r/2),.37,e);let a=[[0,-.5],[.241,-.5],[.293,-.516],[.334,-.501],[.361,-.449],[.369,-.389],[.37,-.31],[.37,.31],[.369,.389],[.361,.449],[.334,.501],[.293,.516],[.241,.5],[0,.5]];if(Ft(o,new vi(a.map(([l,c])=>new _t(l,c*r)),i?64:28),Np).rotation.z=Math.PI/2,i){let l=ne(o,"Wheel face");l.rotation.y=t*Math.PI/2,l.position.x=t*r*.5,Ft(l,new ua(.247,.337,64),fy,0,0,r*.021),Se(l,ci,0,0,.001,.232,.006),Se(l,De,0,0,.003,.213,.013),Ut(l,mn,[0,0,-.004],[0,0,.001],.21);for(let c=0;c<10;c++){let h=c*Math.PI/5;for(let u of[-.05,.05]){let f=B(l,De,.133*Math.cos(h+u),.133*Math.sin(h+u),.007,.164,.016,.013);f.rotation.z=h+u*2.8}}Ut(l,ci,[0,0,0],[0,0,.021],.063),Ut(l,t<0?Ls:vo,[0,0,.021],[0,0,.028],.042),Ut(l,mn,[0,0,.028],[0,0,.031],.026),Wt(l)}return o}function Mo(n,t,e,i,s,r,o,a,l){let c=[[0,0],[.04,.011],[.22,.015],[.58,.011],[1,.002],[.58,-.009],[.22,-.016],[.04,-.01],[0,0]];Kt(n,t,te(26,h=>{let u=2*h-1;return c.map(([f,d])=>[u*e,s+d+f*o+a*u*u,r+f*i+l*u*u])}))}function py(n,t,e,i,s,r){for(let o=0;o<3;o++)Mo(n,o===1?t:De,.965,.236-o*.022,.087+o*.062,-2.77+o*.156,.044+o*.017,.035+o*.02,.078);for(let o of wt){let a=te(13,l=>{let c=-2.688+l*.617,h=.166+.236*Math.sin(l*Math.PI*.56);return[[o*.969,.085,c],[o*.968,h-.018,c],[o*.956,h,c],[o*.92,h+.012,c]]});if(Kt(n,t,a),s){let l=pe(n,r.number,"#ffffff","transparent",o*.975,.213,-2.31,.215,.148);l.rotation.y=o*Math.PI/2}Kt(n,e,a.map(l=>l.slice(-2))),yt(n,De,[[o*.975,.09,-2.693],[o*.984,.077,-2.327],[o*1.012,.084,-2.07]],.015);for(let l=0;l<3;l++){let c=o*(.312+l*.235);yt(n,De,[[c,.12,-2.66],[c,.204,-2.47],[c,.296,-2.319]],.008)}Kt(n,De,te(16,l=>{let c=ye(-1.107,1.365,l),h=.706+.182*Math.sin(Math.PI*l)**.47;return[[o*.16,.103,c],[o*h,.104,c],[o*(h+.024),.118,c],[o*(h+.033),.153,c]]})),yt(n,e,[[o*.79,.147,-.96],[o*.902,.16,-.215],[o*.897,.162,.56],[o*.788,.131,1.246]],.009);for(let l=0;l<4;l++){let c=o*(.31+l*.143);yt(n,De,[[c,.114,-1.041],[c+.046*o,.209,-.75],[c+.104*o,.116,-.55]],.019)}for(let l of[-1.68,1.65]){for(let c of[.241,.503])for(let h of wt){let u=[o*.183,c+.041*h,l+.475*h],f=[o*.763,c-.034,l];Ut(n,De,u,f,.021),s&&Ut(n,De,[u[0],u[1],u[2]+.042],[f[0],f[1],l+.029],.016)}Ut(n,ci,[o*.188,.611,l+.12],[o*.762,.208,l],.016),Ut(n,mn,[o*.266,.365,l+.02],[o*.769,.36,l],.027),s&&tt(n,De,o*.615,.349,l,.098,.214,.239,.042)}if(Kt(n,t,te(18,l=>{let c=1.935+.565*l,h=.745+.314*l**.59;return[[o*.51,.544+.082*l,c],[o*.553,h-.09,c],[o*.55,h-.03,c],[o*.53,h,c],[o*.477,h+.018,c]]})),yt(n,De,[[o*.185,.399,1.973],[o*.176,.797,2.019],[o*.176,.881,2.212]],.025),s){let l=pe(n,i?"FORD":"OKX","#ffffff","transparent",o*.555,.81,2.332,.267,.099);l.rotation.y=o*Math.PI/2}}Mo(n,De,.527,.244,.494,2.018,.12,.023,.024),Mo(n,De,.53,.321,.756,1.959,.101,.017,.019),Mo(n,t,.53,.209,.859,2.187,.151,.008,.018),Mo(n,e,.535,.1,1.014,2.395,.038,.002,.007),tt(n,i?De:t,0,.957,2.434,1.055,.192,.061,.03),s&&(pe(n,i?"O R A C L E":"McLaren",i?"#ffffff":"#10131a","transparent",-.088,.958,2.466,.734,.148),pe(n,r.number,"#ffffff","transparent",.391,.958,2.467,.169,.143));for(let o=-4;o<=4;o++){let a=o*.126;Kt(n,De,[[[a,.07,1.55],[a,.14,1.55]],[[a,.066,2.349],[a,.278,2.349]]])}Mo(n,mn,.561,.73,.099,1.61,.145,0,0),tt(n,De,0,.317,2.13,.209,.322,.383,.039),Ut(n,ci,[0,.531,1.844],[0,.531,2.287],.073),Ut(n,mn,[0,.531,2.272],[0,.531,2.293],.061)}function my(n,t,e,i){let s=t.id==="redbull",r=i?Op(t):e;dh(n,r,[[-2.737,0,.164,.069,.056],[-2.686,0,.19,.106,.078],[-2.482,0,.245,.121,.102],[-2.169,0,.341,.146,.124],[-1.738,0,.434,.178,.159],[-1.302,0,.476,.204,.196],[-.996,0,.488,.254,.217],[-.735,0,.492,.326,.235]],i),qt(n,s?vo:De,0,.164,-2.736,.069,.057,.032),dh(n,e,[[-.74,0,.492,.326,.235],[-.322,0,.456,.36,.249],[.48,0,.397,.359,.238],[1.36,0,.33,.255,.183],[2.052,0,.312,.144,.121]],i);for(let o of wt){let a=s?-.552:-.467;if(dh(n,i?mn:e,[[a,.544*o,.572,.211,.087],[-.289,.563*o,.514,.295,.171],[.013,.57*o,.486,.308,.187],[.37,.565*o,.455,.289,.18],[.872,.501*o,s?.355:.396,.257,.158],[1.23,.387*o,.292,.22,.134],[1.603,.267*o,.262,.156,.087],[1.882,.224*o,.249,.058,.033]],i,i?()=>Mf(t,!1,o):null),qt(n,mn,o*.544,.569,a,.211,.088,.025),yt(n,s?Ls:e,[[o*.321,.581,a+.001],[o*.432,.649,a-.013],[o*.677,.645,a],[o*.778,.593,a+.007]],.016),yt(n,De,[[o*.35,.529,a-.01],[o*.549,.487,a-.043],[o*.754,.546,a-.013]],.015),i)for(let l=0;l<7;l++){let c=.282+l*.064;tt(n,mn,o*(.512-l*.008),.643-l*(s?.014:.01),c,.224,.013,.033,.006).rotation.y=-o*.24}}if(dh(n,e,[[.255,0,.827,.216,.324],[.378,0,.831,.264,.395],[.51,0,.809,.29,.432],[.824,0,.753,.268,.409],[1.205,0,.653,s?.218:.204,.347],[1.603,0,.534,.166,.259],[2.061,0,.448,.114,.103]],i,i?o=>Mf(t,!0,o):null),qt(n,De,0,1.108,.33,.157,.126,.102),qt(n,mn,0,1.114,.278,.131,.102,.069),Ut(n,ci,[0,1.014,.219],[0,1.207,.219],.009),tt(n,De,0,1.27,.463,.403,.063,.123,.029),tt(n,s?mn:vo,0,1.306,.463,.151,.026,.081,.012),i){let o=s?e:De,a=[[.595,1.182,1.231],[.941,1.039,1.214],[1.34,.855,1.168],[1.597,.764,.995],[1.758,.646,.714]];for(let l of wt)Kt(n,o,a.map(([c,h,u])=>[[l*.008,h,c],[l*.008,u,c]])),pe(n,t.number,"#ffffff","transparent",l*.013,1.097,1.256,.194,.123).rotation.y=l*Math.PI/2;yt(n,s?Ls:e,a.map(([l,c,h])=>[0,h,l]),.009)}}function gy(n,t,e,i,s){let r=i.id==="redbull",o=[],a=ne(n,"Helmet and seat");qt(a,mn,0,.713,-.05,.333,.115,.533),qt(a,r?16054010:vo,0,.954,.048,.177,.199,.207),qt(a,r?Ls:e,0,.994,.039,.181,.153,.213),qt(a,mn,0,.972,-.013,.183,.103,.196),qt(a,he("Visor",r?7815971:2317449,.097,.75),0,.977,-.046,.179,.073,.175),qt(a,r?e:De,0,1.13,.04,.107,.033,.123),Wt(a);let l=ne(n,"Halo post");Ut(l,De,[0,.701,-.699],[0,1.253,-.745],.022);for(let c of wt){let h=[[c*.345,.728,.349],[c*.315,1.173,.145],[c*.314,1.251,-.058],[c*.25,1.261,-.551],[0,1.253,-.745]];if(yt(t,De,h,.034,26),s&&yt(t,r?Ls:e,h.map(([u,f,d])=>[u,f+.03,d]),.008,26),yt(t,s?vf:De,[[c*.259,.731,.413],[c*.318,.753,.062],[c*.32,.751,-.387],[c*.222,.731,-.638],[0,.714,-.717]],.053,20),Ut(t,De,[c*.312,.654,-.444],[c*.53,.867,-.839],.018),Ut(t,e,[c*.316,.718,-.524],[c*.557,.889,-.841],.014),tt(t,r?Ls:e,c*.545,.899,-.854,.25,.093,.107,.042),s){tt(t,mn,c*.545,.9,-.803,.225,.077,.031,.014);let u=Ft(n,new Me(.206,.061),ci,c*.545,.9,-.785);o.push(u),yt(t,ci,[[c*.165,.724,-.792],[c*.152,.775,-.803],[c*.115,.782,-.82]],.004)}}return{hide:[a,l],screens:o}}function ph(n=dn,t=!1){let e=new fe,i=ne(e,"Aero and chassis"),s=[];e.name=n.name+" "+(n.number||"");let r=n.id==="redbull",o=he(n.paint||"Paint",n.color,r?.218:.304,.3,{clearcoat:r?.94:.64,clearcoatRoughness:.157}),a=r?Ls:o,l=Ft(e,new Me(2.95,6.5),uy,0,.037,0);l.name="Ground shadow",l.rotation.x=-Math.PI/2,B(i,De,0,.115,.18,.615,.084,3.25),my(i,n,o,t),py(i,o,a,r,t,n);for(let d of wt)for(let m of[-1.68,1.65])s.push(dy(e,d,m,t));let{hide:c,screens:h}=gy(e,i,o,n,t),u=new $t({color:6489364}),f=ne(e,"Brake glow");for(let d of[-1,0,1]){let m=new Ws(new ys({map:hy,transparent:!0,depthWrite:!1,blending:va}));m.position.set(d*.538,d?.826:.32,d?2.544:2.399),m.scale.set(d?.32:.64,.68,1),f.add(m);let x=t?7:1;for(let p=0;p<x;p++)B(i,u,d*.538,(d?.826:.32)+.029*(p-(x-1)/2),d?2.512:2.33,d?.025:.127,t?.024:.19,.013)}return f.visible=!1,Wt(i),{root:e,wheels:s,hide:c,screens:h,brake(d){f.visible=d,u.color.setHex(d?16718598:6489364)}}}function zp(n=dn){let t=n.id==="redbull",e=t?vo:he("Papaya controls",16742400,.32),i=new fe;i.name="Formula steering wheel",tt(i,vf,0,0,0,.365,.164,.044,.018);for(let l of wt){tt(i,ci,l*.135,.011,-.035,.136,.099,.012,.006).rotation.z=l*.181,yt(i,e,[[l*.15,.083,.012],[l*.177,.092,.013],[l*.199,.065,.025]],.005);for(let c=0;c<5;c++)B(i,De,l*.209,.023-c*.02,.014,.02,.006,.038).rotation.z=l*.157}for(let l of[-1,1]){qt(i,mn,l*.185,-.013,0,.039,.112,.045),B(i,De,l*.147,.004,.022,.067,.155,.026);for(let c=0;c<3;c++){let h=(l===1?[2744784,13962260,16772120]:[2386413,16744960,6610259])[c],u=.057-.049*c;Ut(i,mn,[l*.15,u,.034],[l*.15,u,.042],.019),Ft(i,new es(.015,.002,6,24),ci,l*.15,u,.042),qt(i,h,l*.15,u,.043,.013,.013,.006),pe(i,(l===1?["N","P","R"]:["D","+","\u2212"])[c],"#fff","transparent",l*.15,u,.05,.016,.014)}}for(let l of[-.086,0,.086])Ut(i,ci,[l,-.078,.021],[l,-.078,.033],.022),Ut(i,mn,[l,-.078,.033],[l,-.078,.046],.017),B(i,e,l,-.069,.047,.004,.012,.003);B(i,ci,0,.002,.022,.235,.122,.005),Wt(i);let s=kt(512,256,()=>{}),r=s.image.getContext("2d");Ft(i,new Me(.228,.115),new $t({map:s}),0,.002,.026),i.position.set(0,.854,-.49),i.rotation.x=-.27;let o="";function a(l,c,h,u){i.rotation.z=-u*.36;let f=Math.round(h*14),d=[l,c,f].join();if(d!==o){o=d,r.fillStyle=t?"#061e5a":"#101421",r.fillRect(0,0,512,256);for(let m=0;m<14;m++)r.fillStyle=m>f?"#242939":m<5?"#2cff88":m<10?"#ff2245":"#69d7ff",r.beginPath(),r.arc(22+m*36,21,12,0,6.29),r.fill();r.fillStyle=t?"#ffd100":"#fa800a",r.fillRect(185,52,142,167),r.fillStyle="#111217",r.textAlign="center",r.font="bold 158px Arial",r.fillText(l,256,192),r.fillStyle="#9badba",r.font="bold 29px Arial",r.fillText("MPH",88,107),r.fillText("CAR",418,107),r.fillStyle="#fefeff",r.font="bold 68px Arial",r.fillText(c,88,179),r.fillText(n.number,418,179),r.fillStyle=t?"#ffd100":"#fa800a",r.font="bold 24px Arial",r.fillText(n.name.toUpperCase(),256,248),s.needsUpdate=!0}}return a(1,0,0,0),{group:i,eye:new N(0,1.098,-.035),update:a}}function Vp(n){let t=new Xc({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),e,i;return(s,r,o)=>{(s.free?i??=kp(t,!0):e??=kp(t,!1))(s,r,o)}}function kp(n,t){let e=new Ko,i=new un(63,1,.08,5800),s=t?Rp(e):mp(e),r=[14555172,1853343,43407,15592947,7288521,1477329,13902905],o=new Map,a=new Map,l=[],c,h,u,f;function d(w){if(f===w)return;for(let L of l)L.root.visible=!1;u&&u({flight:!0}),f=w;let v=!!w.year;if(!t){let L=e.userData.pitBoard,D=L.image.getContext("2d"),U=w===Qc,{width:V,height:O}=L.image;D.fillStyle=U?"#1032a0":"#ff7800",D.fillRect(0,0,V,O),D.fillStyle=U?"white":"#151515",D.fillText(v?"DRIVERA   /   PIT":w.number+"   /   "+w.driver.split(" ")[1].toUpperCase(),V/2,O*.54,V*.92),L.needsUpdate=!0}if(!o.has(w)){let L=v?za(w):ph(w,!0),D=v?L.dash:zp(w);v||L.root.add(D.group),e.add(L.root),o.set(w,{car:L,dash:D,team:!t&&Pp(e,L,w)})}let T=o.get(w);if(c=T.car,h=T.dash,u=T.team,t){l=[c];return}if(v){let L=r.map((D,U)=>{let V=oo(U,w);if(!a.has(V)){let O=za({...V,color:V.id==="prizm"?V.color:D},!1);e.add(O.root),a.set(V,O)}return a.get(V)});l=[c,...L];return}if(!a.has(r)){let L=r.slice(1).map(D=>ph({color:D}));L.forEach(D=>e.add(D.root)),a.set(r,L)}let R=w===dn?Qc:dn;if(!a.has(R)){let L=ph(R,!0);e.add(L.root),a.set(R,L)}l=[c,a.get(R),...a.get(r)]}let m=t?[]:e.children.filter(w=>w.isGroup||w.isMesh&&!w.isInstancedMesh&&w!==s).filter(w=>!w.userData.ground).map(w=>{let v=w.position.clone();return w.isMesh&&(w.geometry.boundingSphere||w.geometry.computeBoundingSphere(),v.copy(w.geometry.boundingSphere.center)),{child:w,center:v}}),x=tp(e),p=new fe;e.add(p);for(let w=0;w<24;w++){let v=new je(new yn(.033,.033,.19),new $t({color:w%3?16761166:16775899}));p.add(v)}let g,y,_=-1;function M(w){if(!g){let v=new Gr(128),T=new Vr(.1,5800,v);T.position.copy(w.position),T.position.y+=1.43,w.visible=!1,T.update(n,e),w.visible=!0;let R=new io(n);g=R.fromCubemap(v.texture),R.dispose(),v.dispose()}w.traverse(v=>{v.material?.isMeshPhysicalMaterial&&(v.material.envMap=g.texture,v.material.envMapIntensity=.81,v.material.needsUpdate=!0)}),w.userData.lit=!0}function S(){if(!y){let R=new jn(384,104);R.texture.repeat.x=-1,R.texture.offset.x=1,y={rt:R,cam:new un(19,384/104,.22,5800)}}if(!h.mirrorBound){let R=h.screen?[h.screen]:c.screens;for(let L of R)if(L.material=new $t({map:y.rt.texture}),R.length===2){let D=L.geometry.attributes.uv;for(let U=0;U<D.count;U++)D.setX(U,D.getX(U)*.61+(L.position.x>0?.39:0));D.needsUpdate=!0}h.mirrorBound=!0}let w=performance.now();if(w-_<67&&_>=0)return;_=w;let{rt:v,cam:T}=y;T.aspect=h.screen?384/104:5.55,T.updateProjectionMatrix(),T.position.copy(c.root.localToWorld(new N(0,h.screen?h.eye.y+.06:.91,.1))),T.lookAt(c.root.localToWorld(new N(0,.77,11))),c.root.visible=!1,n.setRenderTarget(v),n.render(e,T),n.setRenderTarget(null),c.root.visible=!0}let A,b;return(w,v,T)=>{(A!==innerWidth||b!==innerHeight)&&(A=innerWidth,b=innerHeight,n.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((matchMedia("(pointer:coarse)").matches?105e4:21e5)/A/b))),n.setSize(A,b,!1),i.aspect=A/b);let R=!!w.flight;if(x(w,T),R){e.userData.updateMarkers(w,i),u&&u(w),p.visible=!1;for(let F of l)F.root.visible=!1;i.position.copy(w.position),i.rotation.set(w.pitch,w.yaw,0,"YXZ"),i.fov=Math.max(62,w.overview?2*Math.atan(.78/i.aspect)*180/Math.PI:62),i.near=.36,i.updateProjectionMatrix(),e.fog.density=41e-5;for(let F of m)F.child.visible=!0;s.position.copy(i.position),n.render(e,i);return}t&&e.userData.updateDoors(w),d(w.spec),e.fog.density=.00245,i.near=v?.08:.22;let L=w.player,D=v&&!w.service&&!L.crash;if(l.forEach(({root:F,wheels:k,brake:Y},it)=>{let ot=it?w.bots[it-1]:L;if(F.visible=t||!!ot&&Math.abs(cn(ot.s-L.s+we/2)-we/2)<450,!F.visible)return;let ut=t?jc(ot,w.spec):de(ot.s,ot.x);rr(F,ut),Y(ot.braking),ot.crash?F.rotateY(ot.impactSide*Math.PI*2*Ie(ot.crash/1.35)):it||w.inPit?F.rotateY(-se(ot.side/(ot.v+10),-.16,.16)):t||F.rotateY(-ar(ot)),F.rotateZ(-se(ut.k*ot.v*ot.v*62e-5,-.055,.055));for(let At of k)At.rotation.order="YXZ",At.rotation.x-=T*(ot.reverse?-1:1)*ot.v/At.position.y,At.position.z<0&&(At.rotation.y=it||w.inPit?-ut.k*2.8:-ot.steer*Math.min(.42,65*w.spec.base/Math.max(1,ot.v*ot.v)))}),u&&u(w),p.visible=L.cooldown>1.02,p.visible){rr(p,de(L.s,L.x));let F=1.6-L.cooldown;p.children.forEach((k,Y)=>{k.position.set(L.impactSide*(.95-F*(Y%7)),.23+F*(1+Y%5)-5*F*F,F*(4+Y*.47)+Math.sin(Y)),k.rotation.x=.14*(Y%5)-F,k.scale.setScalar(1-F/.59)})}if(h.group.visible=D,v||h.screen){let F=h.screen?L.v*dn.top/w.spec.top:L.v;h.update(L.reverse?"R":dr(F),Math.round(L.v*2.23694),yo(F),L.steer,D?i.aspect:2)}c.hide.forEach(F=>F.visible=!D);let{pos:U,aim:V,fov:O}=Q0(w,D,i.aspect);if(D){let F=c.root.localToWorld(h.eye.clone()).sub(U);U.add(F),V.add(F)}if(w.service){let F=de(L.s,L.x);U=F.p.clone().addScaledVector(F.right,-6.55).addScaledVector(F.dir,-3.85),U.y+=3.75,V=F.p,V.y+=.65,O=Math.max(49,2*Math.atan(.56/i.aspect)*180/Math.PI)}else L.cooldown>1.2&&(U.y+=.12*(L.cooldown-1.2)*Math.sin(L.cooldown*78));i.position.copy(U),t||e.userData.updateMarkers(w,i);for(let F of m)F.child.visible=F.center.distanceToSquared(U)<660**2;i.lookAt(V),i.fov=O,i.updateProjectionMatrix(),s.position.copy(U),(!w.spec.year||h.screen)&&!c.root.userData.lit&&M(c.root),D&&(h.screen||c.screens)&&S(),n.render(e,i)}}var mh=class{constructor(){this.flight=!0,this.position=new N,this.jump("pits")}jump(t){if(this.overview=t==="overview",this.overview)this.position.set(0,1210,-543),this.yaw=0,this.pitch=-1.565;else{let e=t==="pits",i=e?0:Si[Number(t)-1].s,s=de(i-(e?144:90),e?68:-29);this.position.copy(s.p),this.position.y+=e?75:54;let r=de(i+(e?40:16)).p.sub(this.position);this.yaw=Math.atan2(-r.x,-r.z),this.pitch=Math.atan2(r.y,Math.hypot(r.x,r.z))}}look(t,e){this.yaw-=t,this.pitch=se(this.pitch-e,-1.565,1.55)}update(t,e,i,s){let r=(m,x)=>Number(e.has(m))-Number(e.has(x));this.look(r("ArrowRight","ArrowLeft")*t*1.6,r("ArrowDown","ArrowUp")*t*1.25);let o=se(r("KeyD","KeyA")+i.x,-1,1),a=se(r("KeyW","KeyS")-i.y,-1,1),l=t*(s||e.has("ShiftLeft")||e.has("ShiftRight")?165:40),{position:c,yaw:h}=this,u=Math.sin(h),f=Math.cos(h);c.x=se(c.x+(o*f-a*u)*l,-1060,1060),c.z=se(c.z-(a*f+o*u)*l,-1440,435);let d=Gn(c.x,c.z)+1.75;c.y=se(c.y+r("KeyE","KeyQ")*l*.8,d,1250),this.altitude=c.y-d+1.75}};var Ae,Ga,Gp,bf;function Sf(){if(window.AudioContext){if(!Ae){Ae=new AudioContext,Ga=Ae.createGain(),Ga.gain.value=0,Ga.connect(Ae.destination);let n=Ae.createBiquadFilter();n.type="lowpass",n.frequency.value=1280,n.connect(Ga),Gp=["sawtooth","triangle","sine"].map(e=>{let i=Ae.createOscillator();return i.type=e,i.connect(n),i.start(),i}),bf=Ae.createBuffer(1,Ae.sampleRate*.45,Ae.sampleRate);let t=bf.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}Ae.resume().catch(()=>{})}}function Tf(){if(!Ae)return;let n=Ae.createBufferSource(),t=Ae.createGain(),e=Ae.createBiquadFilter();n.buffer=bf,e.type="lowpass",e.frequency.setValueAtTime(2300,Ae.currentTime),e.frequency.exponentialRampToValueAtTime(95,Ae.currentTime+.35),t.gain.setValueAtTime(.38,Ae.currentTime),t.gain.exponentialRampToValueAtTime(.001,Ae.currentTime+.41),n.connect(e),e.connect(t),t.connect(Ae.destination),n.start()}function gh(n){if(!Ae)return;let t=Ae.createOscillator(),e=Ae.createGain();t.frequency.value=n?1e3:520,e.gain.setValueAtTime(.09,Ae.currentTime),e.gain.exponentialRampToValueAtTime(.001,Ae.currentTime+.21),t.connect(e),e.connect(Ae.destination),t.start(),t.stop(Ae.currentTime+.23)}function Ha(n,t,e){if(!Ae)return;let i=dr(n)===1?58+n*10:210+yo(n)*85;Gp.forEach((s,r)=>s.frequency.setTargetAtTime(i*[1,1.014,2.996][r],Ae.currentTime,.034)),Ga.gain.setTargetAtTime(e?t?.048:.021:0,Ae.currentTime,.028)}function Hp(){if(Ae){Tf();for(let n=0;n<18;n++){let t=Ae.currentTime+.015+n*n*.002,e=Ae.createOscillator(),i=Ae.createGain();e.frequency.value=1350+Math.random()*5100,i.gain.setValueAtTime(.038/(1+n*.2),t),i.gain.exponentialRampToValueAtTime(1e-4,t+.22),e.connect(i),i.connect(Ae.destination),e.start(t),e.stop(t+.23)}}}var at=n=>document.getElementById(n),xy=n=>'<svg><use href="#'+n+'"/></svg>',Yn=at("panel"),mr="race",Pn=!0,Gi=0,Xa=!1,xh,bt,sn="menu",hi=0,qa=0,_h=0,gr=new Set,Ya=new Map;function So(){gr.clear(),Ya.clear(),document.querySelectorAll(".pressed").forEach(n=>n.classList.remove("pressed"))}var wf={easy:"Strong steering help smooths out turns and catches slides.",normal:"Brake before turning for a clean line. Stay on the gas to slide, then countersteer to catch it.",hard:"No steering help. Unwind the wheel on exit and countersteer to catch slides."},Wa="normal",Zn=dn,Wp,Xp=()=>Zn===dn?"ra-best":"ra-best-"+Zn.id;try{let n=localStorage.getItem("ra-handling");Object.hasOwn(wf,n)&&(Wa=n);let t=localStorage.getItem("ra-car");Zn=th.find(e=>e.id===(t==="escort"?"tempo":t))||dn,Pn=localStorage.getItem("ra-audio")!=="off"}catch{}function qp(n){Zn=n,Gi=0;try{Gi=Number(localStorage.getItem(Xp()))||0}catch{}at("menu").dataset.car=n.id,at("modelYear").textContent=n.year||n.number,at("driverName").textContent=n.driver||n.name,at("driverInfo").textContent=n.year?n.paint+" \xB7 "+n.type:n.team+" \xB7 "+n.name.split(" ").at(-1),To()}function Yp(n){Wp=n,at("carPreview").dataset.car=n.id,at("carYear").textContent=n.year||"No. "+n.number,at("carName").textContent=n.name,at("carFinish").textContent=n.paint+"  \xB7  "+(n.driver||n.type);for(let t of at("carOptions").children)t.setAttribute("aria-pressed",t.dataset.id===n.id)}for(let n of th){let t=document.createElement("button");t.dataset.id=n.id,t.innerHTML="<i></i><span>"+n.name+"</span><small>"+(n.year||"#"+n.number)+"</small>",t.firstElementChild.style.backgroundColor="#"+n.color.toString(16).padStart(6,"0"),t.onclick=()=>Yp(n),at("carOptions").append(t)}at("garageBtn").onclick=()=>{Yp(Zn),at("garage").showModal(),at("carOptions").querySelector("[aria-pressed=true]").focus()};at("closeGarage").onclick=()=>at("garage").close();at("chooseCar").onclick=()=>{qp(Wp),yh("ra-car",Zn.id),at("garage").close()};function yh(n,t){try{localStorage.setItem(n,t)}catch{}}var hs=()=>at("venue").value==="cinema";at("venue").onchange=To;function To(){let n=hs();at("menu").classList.toggle("cinema",n),at("town").textContent=n?"Oak Creek, WI":"Elkhart Lake, WI",document.querySelector("h1").innerHTML=n?"South Shore<br><em>Cinema</em>":"Road<br><em>America</em>",document.querySelector(".stats").innerHTML=n?"Marcus Theatres<i></i>7261 S 13th St":"4.048 miles<i></i>14 turns<i></i>172 ft drop",document.querySelector(".modes").hidden=n,document.querySelector(".circuit").hidden=n,at("freeInfo").hidden=!n;for(let t of["race","trial","fly"])at(t).setAttribute("aria-pressed",mr===t);at("start").firstElementChild.textContent=n?"Start Free Drive":mr==="fly"?"Start Free Flight":mr==="race"?"Start Race":"Start Time Trial",at("pb").textContent=Gi?"Best "+Ps(Gi):"Unlimited laps",document.querySelectorAll(".sound").forEach(t=>{t.innerHTML=xy(Pn?"sound":"mute")+(t.closest("dialog")?"Sound "+(Pn?"on":"off"):""),t.title=Pn?"Mute audio":"Enable audio",t.setAttribute("aria-label",t.title)})}function Ef(){Pn=!Pn,yh("ra-audio",Pn?"on":"off"),Pn&&(Sf(),gh(!1)),To()}function Za(n,t,e){Yn.innerHTML="<h2>"+n+"</h2>"+t,e.forEach(([i,s,r])=>{let o=document.createElement("button");o.textContent=i,o.onclick=s,o.className=r||"",Yn.append(o)}),Yn.open||Yn.showModal(),Yn.scrollTop=0,To()}function Zp(){let n=document.createElement("fieldset");n.id="handling",n.innerHTML='<legend>Driving difficulty</legend><div></div><p aria-live="polite"></p>';let t=n.querySelector("div");function e(){for(let i of t.children)i.setAttribute("aria-pressed",i.value===Wa);n.querySelector("p").textContent=wf[Wa]}for(let i of Object.keys(wf)){let s=document.createElement("button");s.value=i,s.textContent=i[0].toUpperCase()+i.slice(1),s.onclick=()=>{Wa=i,sn==="paused"&&(bt.difficulty=i),yh("ra-handling",i),e()},t.append(s)}e(),Yn.querySelector("h2").after(n)}function Jp(){if(hs()){Za("Controls","<p>W / \u2191 accelerates. Hold S / \u2193 or the brake pedal to stop and reverse. A / D or \u2190 / \u2192 steers.</p><p>C switches cameras. P or Esc pauses. Restart returns you to the entrance aisle.</p>",[["Back",Af,"start"]]);return}Za("Controls",[["Accelerate","W &nbsp; / &nbsp; \u2191"],["Brake","S &nbsp; / &nbsp; \u2193"],["Steer","A D &nbsp; / &nbsp; \u2190 \u2192"],["Change camera","C"],["Request / cancel pit lane","B"],["Pause / resume","Esc &nbsp; / &nbsp; P"],["Sound","M"]].map(([n,t])=>'<div class="row">'+n+"<em>"+t+"</em></div>").join("")+'<p>Press B or tap Pit anytime to book the next stop. Or steer right into the marked lane after Turn 14. Keep accelerating. The crew guides you in, changes all four tires and repairs damage. Wait for the green board.</p><p>In Free Flight, use WASD to move, Q/E to descend or climb, and drag to look around. On touchscreens use the joystick and height arrows.</p><p>On touchscreens, hold the pedals and steering arrows together. Tap the camera to switch views.</p><p>Brake before turning. Grass and gravel reduce grip. Hard impacts cause spins and damage. Watch tire condition beside the speedometer. The numbered boards count down in 100-foot steps.</p><small>Track outline adapted from <a href="https://commons.wikimedia.org/wiki/File:Road_America.svg" target="_blank" rel="noopener">Will Pittenger</a> \xB7 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><br>Elevations from USGS 3DEP along a route by <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\xA9 OpenStreetMap contributors</a>.</small>',[["Back",Af,"start"]]),Zp()}function $p(){return bt.player.s<0?0:bt.time-bt.lapStart}function Af(){sn==="paused"?Kp():Yn.close()}function bo(){Yn.close(),So(),Cf(),sn="menu",at("flight").hidden=!0,at("hud").hidden=!0,at("menu").hidden=!1,Ha(0,!1,!1),To()}function vh(){sn!=="loading"&&(Yn.close(),So(),sn="loading",at("start").firstElementChild.textContent=hs()?"Loading cinema\u2026":"Preparing grid\u2026",Pn&&(hs()||mr!=="fly")&&Sf(),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{if(xh??=Vp(at("view")),!hs()&&mr==="fly"){bt=new mh,sn="flying",at("menu").hidden=!0,at("flight").hidden=!1,at("flight").classList.remove("clean"),at("boost").setAttribute("aria-pressed","false"),at("jump").value="",em(0),qa=performance.now();return}bt=hs()?new $c(Zn):new fh(mr==="race",Zn,Wa);for(let n of document.querySelectorAll(".readouts,#record,#map,#pit,#hint,#center,#condition"))n.hidden=hs();at("hud").querySelector('[data-key="ArrowDown"]').textContent=hs()?"Brake / R":"Brake",at("placeBox").hidden=!bt.race,at("dots").innerHTML=bt.bots.map(()=>'<circle r="30"/>').join(""),_h=1+Math.random()*1.8,hi=hs()?-1:bt.race?4.5+_h:3.2,sn="running",xh(bt,Xa,0),Qp(),at("menu").hidden=!0,at("hud").hidden=!1,qa=performance.now()}catch(n){console.error(n),bo(),Za("3D unavailable","<p>Enable WebGL 2 and hardware acceleration in your browser, then reload the game.</p>",[["Back",bo]])}})))}function Kp(){Za("Paused",bt.free?"<p>South Shore Cinema \xB7 Free Drive</p>":"<p>"+(bt.race?"Race":"Time Trial")+" &nbsp; / &nbsp; Lap "+bt.lap+" &nbsp; / &nbsp; "+Ps($p())+"</p>",[["Resume",Rf,"start"],["Restart",vh],["Controls",Jp],["Sound",Ef,"sound"],["Main menu",bo]]),bt.free||Zp()}function Mh(){sn==="running"&&(sn="paused",Ha(0,!1,!1),So(),Kp())}function Rf(){Yn.close(),sn="running",qa=performance.now(),So()}function _y(){sn="finished",Ha(0,!1,!1),So(),Za(bt.rank===1?"Race won":"Race complete",'<div class="row">Position<em>'+bt.rank+" / 8</em></div>"+bt.splits.map((n,t)=>'<div class="row">Lap '+(t+1)+"<span>"+Ps(n)+"</span></div>").join("")+'<div class="row">Race time<em>'+Ps(bt.player.finish)+"</em></div>",[["Race again",vh,"start"],["Main menu",bo]])}function jp(){Xa=!Xa}function Qp(){let n=bt.player;at("speed").textContent=Math.round(n.v*2.23694);let t=n.v*dn.top/Zn.top;if(at("gear").textContent=n.reverse?"R":dr(t),at("rpm").style.transform="scaleX("+yo(t)+")",at("hud").classList.toggle("openSeat",Xa&&!Zn.year&&!n.crash),bt.free){at("lights").hidden=!0,at("service").hidden=!0,at("hud").classList.remove("working");return}let e=z0(n.s),i=cn(e.s-n.s);at("place").innerHTML=bt.rank+"<em> / 8</em>",at("lap").innerHTML=(bt.ended?3:bt.lap)+(bt.race?"<em> / 3</em>":""),at("time").textContent=Ps($p()),at("record").textContent=(bt.last?"Last "+Ps(bt.last)+"  ":"")+(!bt.race&&Gi?"Best "+Ps(Gi):"");let s=de(e.s).k>0?"\u21B1":"\u21B0",r=s+"  "+(e.name.startsWith("Turn ")?e.name:"T"+e.n+" \xB7 "+e.name)+(i<we/2?"  /  "+Math.round(i*3.28084)+" ft":""),o=n.v>bt.target(n.s+15)*(1-.09*n.wear)+1||!!n.surface||n.cooldown>0;o&&(r=n.surface?n.surface+"  /  LOW GRIP":s+"  BRAKE   /   T"+e.n),n.cooldown>0&&(r=n.crash?"SPIN  /  Recovering":"Contact  /  "+Math.round(n.damage*100)+"% damage"),at("condition").textContent="Tires "+Math.round(100-n.wear*100)+"%"+(n.damage?"   DMG "+Math.round(n.damage*100)+"%":""),at("condition").classList.toggle("worn",n.wear>.6||n.damage>.2);let a=Vn(n.s),l=bt.inPit?"In pit":bt.pitRequested?"Pit \u2713":"Pit";at("pit").textContent=l,at("pit").setAttribute("aria-label",bt.inPit?"In pit lane":bt.pitRequested?"Cancel pit request":"Request pit lane"),at("pit").setAttribute("aria-pressed",bt.inPit||bt.pitRequested),at("pit").disabled=bt.inPit;let c=bt.service;bt.inPit?r=a<-398?"Pit entry":a>348?"Pit exit  /  Merge":bt.serviced?a<Hn+26?"GO  /  Fresh tires":"Pit lane  /  50 mph":c?"STOP  /  Hold":"Box "+(Zn.number||81)+"  /  "+Math.max(0,Math.round((Hn-a)*3.28084))+" ft":!o&&bt.pitRequested&&a<-480&&a>-900?r="Pit booked  /  Next entry":!o&&a>=-732&&a<-480&&(r="Pit lane  /  B or tap Pit"),at("hint").textContent=r,at("hint").classList.toggle("warn",o&&!bt.inPit),at("service").hidden=!c,at("hud").classList.toggle("working",!!c),c&&(at("task").textContent=c<.6?"Jacks up":c<1.7?"Wheels off":c<3?"New tires":c<3.7?"Tightening":"Clear",at("stopTime").textContent=c.toFixed(2)+" s",at("service").querySelector("i").style.transform="scaleX("+c/rf+")"),at("lights").hidden=!(bt.race&&hi>0),at("lights").hidden||Array.from(at("lights").children).forEach((u,f)=>u.classList.toggle("on",hi<=_h+4-f)),at("center").textContent=hi>0?bt.race?"":Math.min(3,Math.ceil(hi)):hi>-.82?"GO!":bt.flash&&bt.time-bt.lapStart<1.8?bt.flash:"";function h(u,f){let[d,m]=Ca(f.s);u.setAttribute("cx",d),u.setAttribute("cy",m)}h(at("me"),n),bt.bots.forEach((u,f)=>h(at("dots").children[f],u))}function tm(n){if(requestAnimationFrame(tm),sn!=="running"&&sn!=="flying")return;let t=Math.min(.1,Math.max(0,(n-qa)/1e3));if(qa=n,sn==="flying")return em(t);let e=(f,d)=>gr.has(f)||gr.has(d)||[...Ya.values()].includes(f),i={gas:e("ArrowUp","KeyW"),brake:e("ArrowDown","KeyS"),steer:+e("ArrowRight","KeyD")-e("ArrowLeft","KeyA")},s=hi;hi-=t;let r=f=>bt.race?Math.max(0,Math.ceil(f-_h)):Math.ceil(f);Pn&&s>0&&(hi<=0||r(s)!==r(hi))&&gh(hi<=0);let o=bt.brokenCount,a=bt.brokenMarkers?.size,l=bt.player.cooldown,c=bt.stops,h=bt.lap,u=Math.min(t,-hi);for(;u>0;){let f=Math.min(.01,u);bt.update(f,i),u-=f}if(!bt.free&&bt.lap>h&&!bt.race){let f=!Gi||bt.last<Gi;f&&(Gi=bt.last,yh(Xp(),Gi)),bt.flash=f?"New best!":"Lap "+h+" complete"}Pn&&bt.brokenCount>o&&Hp(),Pn&&(bt.player.cooldown>l||bt.brokenMarkers?.size>a)&&Tf(),Pn&&bt.stops>c&&gh(!0),Ha(bt.player.v*dn.top/Zn.top,(bt.player.reverse?i.brake:i.gas)&&!bt.player.braking&&!bt.service&&!bt.player.crash,Pn),Qp(),xh(bt,Xa,t),bt.ended&&_y()}at("track").setAttribute("d","M"+Array.from({length:1300},(n,t)=>Ca(t*we/1300)).join("L")+"Z");at("start").onclick=vh;at("controls").onclick=Jp;at("cam").onclick=jp;at("pauseBtn").onclick=Mh;document.querySelector(".sound").onclick=Ef;for(let n of["race","trial","fly"])at(n).onclick=()=>{mr=n,To()};document.fullscreenEnabled||(at("full").hidden=!0);at("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Yn.oncancel=n=>{n.preventDefault(),sn==="paused"&&Yn.querySelector(".sound")?Rf():sn!=="finished"&&Af()};window.addEventListener("keydown",n=>{if(!(at("garage").open||n.target===at("venue"))&&!(n.repeat||n.metaKey||n.altKey||n.ctrlKey)){if(sn==="flying"){if(n.code==="Escape")return bo();if(n.code==="KeyH"&&at("flight").classList.toggle("clean"),n.target===at("jump")||n.code==="Tab")return;n.code.startsWith("Arrow")&&n.preventDefault(),gr.add(n.code);return}if(n.code==="KeyM"&&Ef(),n.code==="KeyP"&&sn==="paused")return Rf();if(sn==="menu"&&!Yn.open&&n.code==="Enter"&&!n.target.closest("button"))return vh();sn==="running"&&(n.code==="Tab"||n.code==="Enter"&&n.target.closest("button")||(n.preventDefault(),n.code==="Escape"||n.code==="KeyP"?Mh():n.code==="KeyC"?jp():n.code==="KeyB"&&!bt.free?bt.togglePit():gr.add(n.code)))}});window.addEventListener("keyup",n=>gr.delete(n.code));window.addEventListener("blur",()=>{So(),Cf(),Mh()});document.addEventListener("visibilitychange",()=>{document.hidden&&Mh()});document.querySelectorAll("[data-key]").forEach(n=>{n.onpointerdown=t=>{t.preventDefault(),n.setPointerCapture(t.pointerId),Ya.set(t.pointerId,n.dataset.key),n.classList.add("pressed")},n.onpointerup=n.onpointercancel=n.onlostpointercapture=t=>{Ya.delete(t.pointerId),n.classList.remove("pressed")},n.oncontextmenu=t=>t.preventDefault()});at("pit").onclick=()=>bt.togglePit();at("exitFly").onclick=bo;at("boost").onclick=()=>at("boost").setAttribute("aria-pressed",at("boost").getAttribute("aria-pressed")!=="true");for(let n of Si)at("jump").add(new Option("T"+n.n+" \xB7 "+n.name,n.n));at("jump").onchange=()=>{bt.jump(at("jump").value),at("jump").value="",at("jump").blur()};var pr={x:0,y:0},Ds=null;function Cf(){pr.x=pr.y=0,Ds=null,at("stick").firstElementChild.style.transform=""}at("stick").onpointerdown=n=>{at("stick").setPointerCapture(n.pointerId),at("stick").onpointermove(n)};at("stick").onpointermove=n=>{if(!at("stick").hasPointerCapture(n.pointerId))return;let t=at("stick").getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.max(34,Math.hypot(e,i));pr.x=e/s,pr.y=i/s,at("stick").firstElementChild.style.transform="translate("+pr.x*34+"px,"+pr.y*34+"px)"};at("stick").onlostpointercapture=Cf;at("flight").onpointerdown=n=>{n.target.closest("button,select,#stick,.flightPanel")||(at("jump").blur(),at("flight").setPointerCapture(n.pointerId),Ds=n)};at("flight").onpointermove=n=>{if(Ds?.pointerId!==n.pointerId)return;let t=2.35/Math.max(460,Math.min(innerWidth,innerHeight));bt.look((n.clientX-Ds.clientX)*t,(n.clientY-Ds.clientY)*t),Ds=n};at("flight").onlostpointercapture=n=>{Ds?.pointerId===n.pointerId&&(Ds=null)};function em(n){let t=new Set([...gr,...Ya.values()]);bt.update(n,t,pr,at("boost").getAttribute("aria-pressed")==="true");let[e,i]=k0(bt.position);at("pointer").setAttribute("transform","translate("+e+","+i+") rotate("+-bt.yaw*180/Math.PI+")"),at("altitude").textContent=Math.round(bt.altitude*3.28084)+" ft AGL",xh(bt,!1,n)}qp(Zn);requestAnimationFrame(tm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
